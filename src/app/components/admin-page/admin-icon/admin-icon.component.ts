import { Component, OnInit, OnDestroy, AfterViewInit } from '@angular/core';
import { IconService, Icon } from './../../../shared/services/icon.service';
import { AuthService } from '../../../shared/services/auth.service';
import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { Subscription } from 'rxjs';

declare var bootstrap: any;   // For Bootstrap Modal

@Component({
  selector: 'app-admin-icon',
  templateUrl: './admin-icon.component.html',
  styleUrls: ['./admin-icon.component.scss']
})
export class AdminIconComponent implements OnInit, OnDestroy, AfterViewInit {

  icons: Icon[] = [];
  form: Partial<Icon> = {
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
  private modal: any;

  constructor(
    private iconService: IconService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.userSubscription = this.authService.user$.subscribe(user => {
      this.currentUser = user;
      this.isLoading = false;
      if (user) {
        this.loadIcons();
      }
    });
  }

  ngAfterViewInit(): void {
    const modalElement = document.getElementById('iconModal');
    if (modalElement) {
      this.modal = new bootstrap.Modal(modalElement);
    }
  }

  loadIcons(): void {
    this.iconService.getIcons().subscribe({
      next: (icons) => {
        this.icons = icons;
      },
      error: (err) => {
        console.error('Error loading icons:', err);
        alert('Failed to load icons');
      }
    });
  }

  openAddModal(): void {
    this.resetForm();
    this.modal?.show();
  }

  edit(icon: Icon): void {
    this.form = {
      title: icon.title,
      description: icon.description || '',
      link: icon.link,
      order: icon.order
    };
    this.editingId = icon.id || null;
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
      alert('Please select an image for new icons!');
      return;
    }

    const iconData: Icon = {
      ...this.form as Icon,
      id: this.editingId || undefined
    };

    const savePromise = this.editingId
      ? this.iconService.updateIcon(iconData, this.selectedImage || undefined)
      : this.iconService.addIcon(this.form, this.selectedImage!);

    savePromise
      .then(() => {
        alert(this.editingId ? 'Icon updated successfully!' : 'Icon added successfully!');
        this.modal?.hide();
        this.resetForm();
        this.loadIcons();   // Refresh list
      })
      .catch(err => {
        console.error(err);
        alert('Save failed. Please try again.');
      });
  }

  delete(id: string): void {
    if (confirm('Are you sure you want to delete this icon?')) {
      this.iconService.deleteIcon(id)
        .then(() => {
          alert('Icon deleted');
          this.loadIcons();
        })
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

  drop(event: CdkDragDrop<Icon[]>): void {
    if (event.previousIndex === event.currentIndex) return;

    moveItemInArray(this.icons, event.previousIndex, event.currentIndex);

    this.icons.forEach((icon, index) => {
      if (icon.order !== index) {
        icon.order = index;
        this.iconService.updateIcon(icon);
      }
    });

    alert('Order updated successfully!');
  }

  ngOnDestroy(): void {
    this.userSubscription?.unsubscribe();
  }
}