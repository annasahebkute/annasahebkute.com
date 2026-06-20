import { Injectable } from '@angular/core';
import { AngularFirestore, AngularFirestoreCollection } from '@angular/fire/compat/firestore';
import { AngularFireStorage } from '@angular/fire/compat/storage';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

export interface Mobileapp {
  id?: string;
  title: string;
  subtitle: string;
  overview: string;
  description: string;
  imageUrl: string;
  link: string;
  order: number;  // ← Add this
}

@Injectable({
  providedIn: 'root'
})
export class MobileappService {
  private mobileappsCollection: AngularFirestoreCollection<Mobileapp>;

  constructor(
    private afs: AngularFirestore,
    private storage: AngularFireStorage
  ) {
    this.mobileappsCollection = this.afs.collection<Mobileapp>('mobileapp');
  }

  getMobileapps(): Observable<Mobileapp[]> {
    return this.mobileappsCollection.valueChanges({ idField: 'id' }).pipe(
      map(mobileapp => mobileapp.sort((a, b) => (a.order || 0) - (b.order || 0)))
    );
  }

  addMobileapp(mobileapp: Partial<Mobileapp>, image: File): Promise<void> {
  const id = this.afs.createId();
  const filePath = `mobileapp/${id}_${Date.now()}_${image.name}`;
  const fileRef = this.storage.ref(filePath);
  const task = this.storage.upload(filePath, image);

  return new Promise((resolve, reject) => {
    task.snapshotChanges().pipe(
      finalize(async () => {
        const imageUrl = await fileRef.getDownloadURL().toPromise();

        // Get current max order
        const snapshot = await this.mobileappsCollection.ref.get();
        const maxOrder = snapshot.docs.length > 0
          ? Math.max(...snapshot.docs.map(doc => doc.data()['order'] || 0))
          : -1;

        const fullMobileapp: Mobileapp = {
          id,
          title: mobileapp.title || '',
          subtitle: mobileapp.subtitle || '',
          overview: mobileapp.overview || '',
          description: mobileapp.description || '',
          imageUrl,
          link: mobileapp.link || '',
          order: maxOrder + 1
        };

        await this.mobileappsCollection.doc(id).set(fullMobileapp);
        resolve();
      })
    ).subscribe({ error: reject });
  });
}

  updateMobileapp(mobileapp: Mobileapp, image?: File): Promise<void> {
    if (image) {
      const filePath = `mobileapps/${mobileapp.id}_${Date.now()}_${image.name}`;
      const fileRef = this.storage.ref(filePath);
      const task = this.storage.upload(filePath, image);

      return new Promise((resolve, reject) => {
        task.snapshotChanges().pipe(
          finalize(async () => {
            const imageUrl = await fileRef.getDownloadURL().toPromise();
            await this.mobileappsCollection.doc(mobileapp.id).update({ ...mobileapp, imageUrl });
            resolve();
          })
        ).subscribe({
          error: reject
        });
      });
    }

    return this.mobileappsCollection.doc(mobileapp.id).update(mobileapp);
  }

  deleteMobileapp(id: string): Promise<void> {
    return this.mobileappsCollection.doc(id).delete();
  }
}