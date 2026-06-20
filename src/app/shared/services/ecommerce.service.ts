import { Injectable } from '@angular/core';
import { AngularFirestore, AngularFirestoreCollection } from '@angular/fire/compat/firestore';
import { AngularFireStorage } from '@angular/fire/compat/storage';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

export interface Ecommerce {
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
export class EcommerceService {
  private ecommercesCollection: AngularFirestoreCollection<Ecommerce>;

  constructor(
    private afs: AngularFirestore,
    private storage: AngularFireStorage
  ) {
    this.ecommercesCollection = this.afs.collection<Ecommerce>('ecommerce');
  }

  getEcommerces(): Observable<Ecommerce[]> {
    return this.ecommercesCollection.valueChanges({ idField: 'id' }).pipe(
      map(ecommerce => ecommerce.sort((a, b) => (a.order || 0) - (b.order || 0)))
    );
  }

  addEcommerce(ecommerce: Partial<Ecommerce>, image: File): Promise<void> {
  const id = this.afs.createId();
  const filePath = `ecommerce/${id}_${Date.now()}_${image.name}`;
  const fileRef = this.storage.ref(filePath);
  const task = this.storage.upload(filePath, image);

  return new Promise((resolve, reject) => {
    task.snapshotChanges().pipe(
      finalize(async () => {
        const imageUrl = await fileRef.getDownloadURL().toPromise();

        // Get current max order
        const snapshot = await this.ecommercesCollection.ref.get();
        const maxOrder = snapshot.docs.length > 0
          ? Math.max(...snapshot.docs.map(doc => doc.data()['order'] || 0))
          : -1;

        const fullEcommerce: Ecommerce = {
          id,
          title: ecommerce.title || '',
          subtitle: ecommerce.subtitle || '',
          overview: ecommerce.overview || '',
          description: ecommerce.description || '',
          imageUrl,
          link: ecommerce.link || '',
          order: maxOrder + 1
        };

        await this.ecommercesCollection.doc(id).set(fullEcommerce);
        resolve();
      })
    ).subscribe({ error: reject });
  });
}

  updateEcommerce(ecommerce: Ecommerce, image?: File): Promise<void> {
    if (image) {
      const filePath = `ecommerces/${ecommerce.id}_${Date.now()}_${image.name}`;
      const fileRef = this.storage.ref(filePath);
      const task = this.storage.upload(filePath, image);

      return new Promise((resolve, reject) => {
        task.snapshotChanges().pipe(
          finalize(async () => {
            const imageUrl = await fileRef.getDownloadURL().toPromise();
            await this.ecommercesCollection.doc(ecommerce.id).update({ ...ecommerce, imageUrl });
            resolve();
          })
        ).subscribe({
          error: reject
        });
      });
    }

    return this.ecommercesCollection.doc(ecommerce.id).update(ecommerce);
  }

  deleteEcommerce(id: string): Promise<void> {
    return this.ecommercesCollection.doc(id).delete();
  }
}