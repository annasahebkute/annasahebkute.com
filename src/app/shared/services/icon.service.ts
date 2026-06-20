import { Injectable } from '@angular/core';
import { AngularFirestore, AngularFirestoreCollection } from '@angular/fire/compat/firestore';
import { AngularFireStorage } from '@angular/fire/compat/storage';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

export interface Icon {
  id?: string;
  title: string;
  description: string;
  imageUrl: string;
  link: string;
  order: number;  // ← Add this
}

@Injectable({
  providedIn: 'root'
})
export class IconService {
  private iconsCollection: AngularFirestoreCollection<Icon>;

  constructor(
    private afs: AngularFirestore,
    private storage: AngularFireStorage
  ) {
    this.iconsCollection = this.afs.collection<Icon>('icon');
  }

  getIcons(): Observable<Icon[]> {
    return this.iconsCollection.valueChanges({ idField: 'id' }).pipe(
      map(icon => icon.sort((a, b) => (a.order || 0) - (b.order || 0)))
    );
  }

  addIcon(icon: Partial<Icon>, image: File): Promise<void> {
  const id = this.afs.createId();
  const filePath = `icon/${id}_${Date.now()}_${image.name}`;
  const fileRef = this.storage.ref(filePath);
  const task = this.storage.upload(filePath, image);

  return new Promise((resolve, reject) => {
    task.snapshotChanges().pipe(
      finalize(async () => {
        const imageUrl = await fileRef.getDownloadURL().toPromise();

        // Get current max order
        const snapshot = await this.iconsCollection.ref.get();
        const maxOrder = snapshot.docs.length > 0
          ? Math.max(...snapshot.docs.map(doc => doc.data()['order'] || 0))
          : -1;

        const fullIcon: Icon = {
          id,
          title: icon.title || '',
          description: icon.description || '',
          imageUrl,
          link: icon.link || '',
          order: maxOrder + 1
        };

        await this.iconsCollection.doc(id).set(fullIcon);
        resolve();
      })
    ).subscribe({ error: reject });
  });
}

  updateIcon(icon: Icon, image?: File): Promise<void> {
    if (image) {
      const filePath = `icons/${icon.id}_${Date.now()}_${image.name}`;
      const fileRef = this.storage.ref(filePath);
      const task = this.storage.upload(filePath, image);

      return new Promise((resolve, reject) => {
        task.snapshotChanges().pipe(
          finalize(async () => {
            const imageUrl = await fileRef.getDownloadURL().toPromise();
            await this.iconsCollection.doc(icon.id).update({ ...icon, imageUrl });
            resolve();
          })
        ).subscribe({
          error: reject
        });
      });
    }

    return this.iconsCollection.doc(icon.id).update(icon);
  }

  deleteIcon(id: string): Promise<void> {
    return this.iconsCollection.doc(id).delete();
  }
}