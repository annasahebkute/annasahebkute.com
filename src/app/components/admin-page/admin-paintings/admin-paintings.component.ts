// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-admin-paintings',
//   templateUrl: './admin-paintings.component.html',
//   styleUrls: ['./admin-paintings.component.scss']
// })
// export class AdminPaintingsComponent {

// }


import { Component, OnInit, OnDestroy } from '@angular/core';
import { PaintingService, Painting } from './../../../shared/services/paintings.service';
import { AuthService } from '../../../shared/services/auth.service';
import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-admin-paintings',
  templateUrl: './admin-paintings.component.html',
  styleUrls: ['./admin-paintings.component.scss']
})
export class AdminPaintingsComponent  implements OnInit, OnDestroy {
paintings: Painting[] = [];
  form: Partial<Painting> = {
    title: '',
    description: '',
    link: '',
    order: 0
  };
  selectedImage: File | null = null;
  editingId: string | null = null;
  currentUser: any = null;
  isLoading = true;
  private userSubscription!: Subscription;

  constructor(
    private paintingService: PaintingService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.userSubscription = this.authService.user$.subscribe(user => {
      this.currentUser = user;
      this.isLoading = false;
      if (user) {
        this.loadPaintings();
      } else {
        this.paintings = [];
      }
    });
  }

  loadPaintings(): void {
    this.paintingService.getPaintings().subscribe({
      next: (paintings) => {
        this.paintings = paintings;
      },
      error: (err) => {
        console.error('Error loading paintings:', err);
        alert('Failed to load paintings');
      }
    });
  }

  onImageSelected(event: any): void {
    if (event.target.files && event.target.files[0]) {
      this.selectedImage = event.target.files[0];
    }
  }

  save(): void {
    if (!this.form.title || !this.form.link) {
      alert('Title and Link are required!');
      return;
    }

    if (this.editingId && this.selectedImage === null) {
      // Editing without new image
    } else if (!this.selectedImage && !this.editingId) {
      alert('Please select an image for new paintings!');
      return;
    }

    const paintingData: Painting = {
      ...this.form as Painting,
      id: this.editingId || undefined
    };

    const savePromise = this.editingId
      ? this.paintingService.updatePainting(paintingData, this.selectedImage || undefined)
      : this.paintingService.addPainting(this.form, this.selectedImage!);

    savePromise
      .then(() => {
        alert(this.editingId ? 'Painting updated!' : 'Painting added!');
        this.resetForm();
      })
      .catch(err => {
        console.error(err);
        alert('Save failed');
      });
  }

  edit(painting: Painting): void {
    this.form = {
      title: painting.title,
      description: painting.description,
      link: painting.link,
      order: painting.order
    };
    this.editingId = painting.id || null;
    this.selectedImage = null; // Keep existing image unless changed
  }

  delete(id: string): void {
    if (confirm('Are you sure you want to delete this painting?')) {
      this.paintingService.deletePainting(id)
        .then(() => alert('Painting deleted'))
        .catch(err => {
          console.error(err);
          alert('Delete failed');
        });
    }
  }

  resetForm(): void {
    this.form = { title: '', description: '', link: '', order: 0 };
    this.selectedImage = null;
    this.editingId = null;
  }

  // Drag & Drop Reordering
  drop(event: CdkDragDrop<Painting[]>): void {
    if (event.previousIndex === event.currentIndex) return;

    moveItemInArray(this.paintings, event.previousIndex, event.currentIndex);

    // Update order field and save
    this.paintings.forEach((painting, index) => {
      if (painting.order !== index) {
        painting.order = index;
        this.paintingService.updatePainting(painting); // Only updates order (no image)
      }
    });

    alert('Order updated successfully!');
  }

  ngOnDestroy(): void {
    this.userSubscription?.unsubscribe();
  }
}
