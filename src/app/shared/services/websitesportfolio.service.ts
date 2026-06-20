import { Injectable } from '@angular/core';
import { AngularFirestore, AngularFirestoreCollection } from '@angular/fire/compat/firestore';
import { AngularFireStorage } from '@angular/fire/compat/storage';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

export interface Websitesportfolio {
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
export class WebsitesportfolioService {
  private websitesportfoliosCollection: AngularFirestoreCollection<Websitesportfolio>;

  constructor(
    private afs: AngularFirestore,
    private storage: AngularFireStorage
  ) {
    this.websitesportfoliosCollection = this.afs.collection<Websitesportfolio>('websitesportfolio');
  }

  getWebsitesportfolios(): Observable<Websitesportfolio[]> {
    return this.websitesportfoliosCollection.valueChanges({ idField: 'id' }).pipe(
      map(websitesportfolio => websitesportfolio.sort((a, b) => (a.order || 0) - (b.order || 0)))
    );
  }

  addWebsitesportfolio(websitesportfolio: Partial<Websitesportfolio>, image: File): Promise<void> {
  const id = this.afs.createId();
  const filePath = `websitesportfolio/${id}_${Date.now()}_${image.name}`;
  const fileRef = this.storage.ref(filePath);
  const task = this.storage.upload(filePath, image);

  return new Promise((resolve, reject) => {
    task.snapshotChanges().pipe(
      finalize(async () => {
        const imageUrl = await fileRef.getDownloadURL().toPromise();

        // Get current max order
        const snapshot = await this.websitesportfoliosCollection.ref.get();
        const maxOrder = snapshot.docs.length > 0
          ? Math.max(...snapshot.docs.map(doc => doc.data()['order'] || 0))
          : -1;

        const fullWebsitesportfolio: Websitesportfolio = {
          id,
          title: websitesportfolio.title || '',
          subtitle: websitesportfolio.subtitle || '',
          overview: websitesportfolio.overview || '',
          description: websitesportfolio.description || '',
          imageUrl,
          link: websitesportfolio.link || '',
          order: maxOrder + 1
        };

        await this.websitesportfoliosCollection.doc(id).set(fullWebsitesportfolio);
        resolve();
      })
    ).subscribe({ error: reject });
  });
}

  updateWebsitesportfolio(websitesportfolio: Websitesportfolio, image?: File): Promise<void> {
    if (image) {
      const filePath = `websitesportfolios/${websitesportfolio.id}_${Date.now()}_${image.name}`;
      const fileRef = this.storage.ref(filePath);
      const task = this.storage.upload(filePath, image);

      return new Promise((resolve, reject) => {
        task.snapshotChanges().pipe(
          finalize(async () => {
            const imageUrl = await fileRef.getDownloadURL().toPromise();
            await this.websitesportfoliosCollection.doc(websitesportfolio.id).update({ ...websitesportfolio, imageUrl });
            resolve();
          })
        ).subscribe({
          error: reject
        });
      });
    }

    return this.websitesportfoliosCollection.doc(websitesportfolio.id).update(websitesportfolio);
  }

  deleteWebsitesportfolio(id: string): Promise<void> {
    return this.websitesportfoliosCollection.doc(id).delete();
  }
}