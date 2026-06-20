import { Injectable } from '@angular/core';
import { AngularFirestore, AngularFirestoreCollection } from '@angular/fire/compat/firestore';
import { AngularFireStorage } from '@angular/fire/compat/storage';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

export interface Painting {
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
export class PaintingService {
  private paintingsCollection: AngularFirestoreCollection<Painting>;

  constructor(
    private afs: AngularFirestore,
    private storage: AngularFireStorage
  ) {
    this.paintingsCollection = this.afs.collection<Painting>('painting');
  }

  getPaintings(): Observable<Painting[]> {
    return this.paintingsCollection.valueChanges({ idField: 'id' }).pipe(
      map(painting => painting.sort((a, b) => (a.order || 0) - (b.order || 0)))
    );
  }

  addPainting(painting: Partial<Painting>, image: File): Promise<void> {
  const id = this.afs.createId();
  const filePath = `painting/${id}_${Date.now()}_${image.name}`;
  const fileRef = this.storage.ref(filePath);
  const task = this.storage.upload(filePath, image);

  return new Promise((resolve, reject) => {
    task.snapshotChanges().pipe(
      finalize(async () => {
        const imageUrl = await fileRef.getDownloadURL().toPromise();

        // Get current max order
        const snapshot = await this.paintingsCollection.ref.get();
        const maxOrder = snapshot.docs.length > 0
          ? Math.max(...snapshot.docs.map(doc => doc.data()['order'] || 0))
          : -1;

        const fullPainting: Painting = {
          id,
          title: painting.title || '',
          description: painting.description || '',
          imageUrl,
          link: painting.link || '',
          order: maxOrder + 1
        };

        await this.paintingsCollection.doc(id).set(fullPainting);
        resolve();
      })
    ).subscribe({ error: reject });
  });
}

  updatePainting(painting: Painting, image?: File): Promise<void> {
    if (image) {
      const filePath = `paintings/${painting.id}_${Date.now()}_${image.name}`;
      const fileRef = this.storage.ref(filePath);
      const task = this.storage.upload(filePath, image);

      return new Promise((resolve, reject) => {
        task.snapshotChanges().pipe(
          finalize(async () => {
            const imageUrl = await fileRef.getDownloadURL().toPromise();
            await this.paintingsCollection.doc(painting.id).update({ ...painting, imageUrl });
            resolve();
          })
        ).subscribe({
          error: reject
        });
      });
    }

    return this.paintingsCollection.doc(painting.id).update(painting);
  }

  deletePainting(id: string): Promise<void> {
    return this.paintingsCollection.doc(id).delete();
  }
}