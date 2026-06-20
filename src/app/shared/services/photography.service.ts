import { Injectable } from '@angular/core';
import { AngularFirestore, AngularFirestoreCollection } from '@angular/fire/compat/firestore';
import { AngularFireStorage } from '@angular/fire/compat/storage';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

export interface Photography {
  id?: string;
  title: string;
  subtitle?: string;
  overview?: string;
  description?: string;
  imageUrl: string;
  link: string;           // used as slug / route
  order: number;

  // ── New / Suggested fields ─────────────────────────────────────
  category?: string;      // "Wedding", "Portrait", "Commercial", "Landscape", ...
  tags?: string[];        // ["studio", "outdoor", "cinematic", "2025"]
  dateTaken?: string;     // "2025-06-15" or ISO string
  location?: string;
  camera?: string;
  lens?: string;
  client?: string;        // e.g. "Nike", "Wedding of Anna & Tom"
  isFeatured?: boolean;   // show in featured carousel / home
}

@Injectable({
  providedIn: 'root'
})
export class PhotographyService {
  private photographysCollection: AngularFirestoreCollection<Photography>;

  constructor(
    private afs: AngularFirestore,
    private storage: AngularFireStorage
  ) {
    this.photographysCollection = this.afs.collection<Photography>('photography');
  }

  getPhotographys(): Observable<Photography[]> {
    return this.photographysCollection.valueChanges({ idField: 'id' }).pipe(
      map(photos => photos.sort((a, b) => (a.order || 0) - (b.order || 0)))
    );
  }

  // Optional: get by category
  getPhotographysByCategory(category: string): Observable<Photography[]> {
    return this.afs.collection<Photography>('photography', ref =>
      ref.where('category', '==', category).orderBy('order')
    ).valueChanges({ idField: 'id' });
  }

  addPhotography(photography: Partial<Photography>, image: File): Promise<void> {
    const id = this.afs.createId();
    const filePath = `photography/${id}_${Date.now()}_${image.name}`;
    const fileRef = this.storage.ref(filePath);
    const task = this.storage.upload(filePath, image);

    return new Promise((resolve, reject) => {
      task.snapshotChanges().pipe(
        finalize(async () => {
          const imageUrl = await fileRef.getDownloadURL().toPromise();

          // Get current max order
          const snapshot = await this.photographysCollection.ref.get();
          const maxOrder = snapshot.docs.length > 0
            ? Math.max(...snapshot.docs.map(doc => doc.data()['order'] || 0))
            : -1;

          const fullPhotography: Photography = {
            id,
            title: photography.title || '',
            subtitle: photography.subtitle || '',
            overview: photography.overview || '',
            description: photography.description || '',
            imageUrl,
            link: photography.link || '',
            order: maxOrder + 1,

            // New fields (optional)
            category: photography.category || '',
            tags: photography.tags || [],
            dateTaken: photography.dateTaken || '',
            location: photography.location || '',
            camera: photography.camera || '',
            lens: photography.lens || '',
            client: photography.client || '',
            isFeatured: photography.isFeatured || false
          };

          await this.photographysCollection.doc(id).set(fullPhotography);
          resolve();
        })
      ).subscribe({ error: reject });
    });
  }

  updatePhotography(photography: Photography, image?: File): Promise<void> {
    if (image) {
      const filePath = `photography/${photography.id}_${Date.now()}_${image.name}`;
      const fileRef = this.storage.ref(filePath);
      const task = this.storage.upload(filePath, image);

      return new Promise((resolve, reject) => {
        task.snapshotChanges().pipe(
          finalize(async () => {
            const imageUrl = await fileRef.getDownloadURL().toPromise();
            await this.photographysCollection.doc(photography.id).update({
              ...photography,
              imageUrl
            });
            resolve();
          })
        ).subscribe({ error: reject });
      });
    }

    // No new image → just metadata
    return this.photographysCollection.doc(photography.id).update(photography);
  }

  deletePhotography(id: string): Promise<void> {
    return this.photographysCollection.doc(id).delete();
    // Tip: you can also delete the image from Storage if you store filePath
  }
}