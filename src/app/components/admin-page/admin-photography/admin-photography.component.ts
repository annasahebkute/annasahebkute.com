import { Component, OnInit, OnDestroy, AfterViewInit } from '@angular/core';
import { PhotographyService, Photography } from '../../../shared/services/photography.service';
import { AuthService } from '../../../shared/services/auth.service';
import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { Subscription } from 'rxjs';

declare var bootstrap: any;

@Component({
  selector: 'app-admin-photographys',
  templateUrl: './admin-photography.component.html',
  styleUrls: ['./admin-photography.component.scss']
})
export class AdminPhotographyComponent implements OnInit, OnDestroy, AfterViewInit {

  photographys: Photography[] = [];
  form: Partial<Photography> = {
    title: '',
    subtitle: '',
    overview: '',
    description: '',
    link: '',
    order: 0,
    category: '',
    tags: [],
    dateTaken: '',
    location: '',
    camera: '',
    lens: '',
    client: '',
    isFeatured: false
  };

  selectedImage: File | null = null;
  editingId: string | null = null;
  currentUser: any = null;
  isLoading = true;

  private userSubscription!: Subscription;
  private modal: any;

  categoryOptions = ['Festival', 'Insets', 'Animal', 'Flowers', 'Lamp', 'Birds', 'Other'];

  constructor(
    private photographyService: PhotographyService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.userSubscription = this.authService.user$.subscribe(user => {
      this.currentUser = user;
      this.isLoading = false;
      if (user) {
        this.loadPhotographys();
      }
    });
  }

  ngAfterViewInit(): void {
    const modalElement = document.getElementById('photographyModal');
    if (modalElement) {
      this.modal = new bootstrap.Modal(modalElement);
    }
  }

  loadPhotographys(): void {
    this.photographyService.getPhotographys().subscribe({
      next: (photographys) => this.photographys = photographys,
      error: (err) => {
        console.error('Error loading photographys:', err);
        alert('Failed to load photographys');
      }
    });
  }

  openAddModal(): void {
    this.resetForm();
    this.modal?.show();
  }

  edit(photography: Photography): void {
    this.form = { ...photography };
    this.editingId = photography.id || null;
    this.selectedImage = null;
    this.modal?.show();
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

    if (!this.editingId && !this.selectedImage) {
      alert('Please select an image for new photography!');
      return;
    }

    const photographyData: Photography = {
      ...this.form as Photography,
      id: this.editingId || undefined,
      tags: typeof this.form.tags === 'string' 
            ? (this.form.tags as string).split(',').map(t => t.trim()).filter(t => t)
            : this.form.tags || [],
      isFeatured: !!this.form.isFeatured
    };

    const savePromise = this.editingId
      ? this.photographyService.updatePhotography(photographyData, this.selectedImage || undefined)
      : this.photographyService.addPhotography(this.form, this.selectedImage!);

    savePromise
      .then(() => {
        alert(this.editingId ? 'Photography updated successfully!' : 'Photography added successfully!');
        this.modal?.hide();
        this.resetForm();
        this.loadPhotographys();
      })
      .catch(err => {
        console.error(err);
        alert('Save failed. Please try again.');
      });
  }

  delete(id: string): void {
    if (confirm('Are you sure you want to delete this photography?')) {
      this.photographyService.deletePhotography(id)
        .then(() => {
          alert('Photography deleted');
          this.loadPhotographys();
        })
        .catch(err => {
          console.error(err);
          alert('Delete failed');
        });
    }
  }

  resetForm(): void {
    this.form = {
      title: '', subtitle: '', overview: '', description: '', link: '', order: 0,
      category: '', tags: [], dateTaken: '', location: '', camera: '', 
      lens: '', client: '', isFeatured: false
    };
    this.selectedImage = null;
    this.editingId = null;
  }

  drop(event: CdkDragDrop<Photography[]>): void {
    if (event.previousIndex === event.currentIndex) return;

    moveItemInArray(this.photographys, event.previousIndex, event.currentIndex);

    this.photographys.forEach((photography, index) => {
      if (photography.order !== index) {
        photography.order = index;
        this.photographyService.updatePhotography(photography);
      }
    });

    alert('Order updated successfully!');
  }

  ngOnDestroy(): void {
    this.userSubscription?.unsubscribe();
  }
}