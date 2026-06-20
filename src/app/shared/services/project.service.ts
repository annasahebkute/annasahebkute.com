import { Injectable } from '@angular/core';
import { AngularFirestore, AngularFirestoreCollection } from '@angular/fire/compat/firestore';
import { AngularFireStorage } from '@angular/fire/compat/storage';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

export interface Project {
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
export class ProjectService {
  private projectsCollection: AngularFirestoreCollection<Project>;

  constructor(
    private afs: AngularFirestore,
    private storage: AngularFireStorage
  ) {
    this.projectsCollection = this.afs.collection<Project>('projects');
  }

  getProjects(): Observable<Project[]> {
    return this.projectsCollection.valueChanges({ idField: 'id' }).pipe(
      map(projects => projects.sort((a, b) => (a.order || 0) - (b.order || 0)))
    );
  }

  addProject(project: Partial<Project>, image: File): Promise<void> {
  const id = this.afs.createId();
  const filePath = `projects/${id}_${Date.now()}_${image.name}`;
  const fileRef = this.storage.ref(filePath);
  const task = this.storage.upload(filePath, image);

  return new Promise((resolve, reject) => {
    task.snapshotChanges().pipe(
      finalize(async () => {
        const imageUrl = await fileRef.getDownloadURL().toPromise();

        // Get current max order
        const snapshot = await this.projectsCollection.ref.get();
        const maxOrder = snapshot.docs.length > 0
          ? Math.max(...snapshot.docs.map(doc => doc.data()['order'] || 0))
          : -1;

        const fullProject: Project = {
          id,
          title: project.title || '',
          subtitle: project.subtitle || '',
          overview: project.overview || '',
          description: project.description || '',
          imageUrl,
          link: project.link || '',
          order: maxOrder + 1
        };

        await this.projectsCollection.doc(id).set(fullProject);
        resolve();
      })
    ).subscribe({ error: reject });
  });
}

  updateProject(project: Project, image?: File): Promise<void> {
    if (image) {
      const filePath = `projects/${project.id}_${Date.now()}_${image.name}`;
      const fileRef = this.storage.ref(filePath);
      const task = this.storage.upload(filePath, image);

      return new Promise((resolve, reject) => {
        task.snapshotChanges().pipe(
          finalize(async () => {
            const imageUrl = await fileRef.getDownloadURL().toPromise();
            await this.projectsCollection.doc(project.id).update({ ...project, imageUrl });
            resolve();
          })
        ).subscribe({
          error: reject
        });
      });
    }

    return this.projectsCollection.doc(project.id).update(project);
  }

  deleteProject(id: string): Promise<void> {
    return this.projectsCollection.doc(id).delete();
  }
}