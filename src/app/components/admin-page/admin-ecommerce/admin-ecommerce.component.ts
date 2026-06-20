import { Component, OnInit, OnDestroy, AfterViewInit } from '@angular/core';
import { EcommerceService, Ecommerce } from './../../../shared/services/ecommerce.service';
import { AuthService } from '../../../shared/services/auth.service';
import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { Subscription } from 'rxjs';

declare var bootstrap: any;   // For Bootstrap Modal

@Component({
  selector: 'app-admin-ecommerce',
  templateUrl: './admin-ecommerce.component.html',
  styleUrls: ['./admin-ecommerce.component.scss']
})
export class AdminEcommerceComponent implements OnInit, OnDestroy, AfterViewInit {

  ecommerces: Ecommerce[] = [];
  form: Partial<Ecommerce> = {
    title: '',
    subtitle: '',
    overview: '',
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
    private ecommerceService: EcommerceService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.userSubscription = this.authService.user$.subscribe(user => {
      this.currentUser = user;
      this.isLoading = false;
      if (user) {
        this.loadEcommerces();
      }
    });
  }

  ngAfterViewInit(): void {
    const modalElement = document.getElementById('ecommerceModal');
    if (modalElement) {
      this.modal = new bootstrap.Modal(modalElement);
    }
  }

  loadEcommerces(): void {
    this.ecommerceService.getEcommerces().subscribe({
      next: (ecommerces) => {
        this.ecommerces = ecommerces;
      },
      error: (err) => {
        console.error('Error loading ecommerces:', err);
        alert('Failed to load ecommerces');
      }
    });
  }

  // Open modal for new ecommerce
  openAddModal(): void {
    this.resetForm();
    this.modal?.show();
  }

  edit(ecommerce: Ecommerce): void {
    this.form = {
      title: ecommerce.title,
      subtitle: ecommerce.subtitle || '',
      overview: ecommerce.overview || '',
      description: ecommerce.description || '',
      link: ecommerce.link,
      order: ecommerce.order
    };
    this.editingId = ecommerce.id || null;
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
      alert('Please select an image for new ecommerces!');
      return;
    }

    const ecommerceData: Ecommerce = {
      ...this.form as Ecommerce,
      id: this.editingId || undefined
    };

    const savePromise = this.editingId
      ? this.ecommerceService.updateEcommerce(ecommerceData, this.selectedImage || undefined)
      : this.ecommerceService.addEcommerce(this.form, this.selectedImage!);

    savePromise
      .then(() => {
        alert(this.editingId ? 'Ecommerce updated successfully!' : 'Ecommerce added successfully!');
        this.modal?.hide();
        this.resetForm();
        this.loadEcommerces();   // Refresh list
      })
      .catch(err => {
        console.error(err);
        alert('Save failed. Please try again.');
      });
  }

  delete(id: string): void {
    if (confirm('Are you sure you want to delete this ecommerce?')) {
      this.ecommerceService.deleteEcommerce(id)
        .then(() => {
          alert('Ecommerce deleted');
          this.loadEcommerces();
        })
        .catch(err => {
          console.error(err);
          alert('Delete failed');
        });
    }
  }

  resetForm(): void {
    this.form = { title: '', subtitle: '', overview: '', description: '', link: '', order: 0 };
    this.selectedImage = null;
    this.editingId = null;
  }

  drop(event: CdkDragDrop<Ecommerce[]>): void {
    if (event.previousIndex === event.currentIndex) return;

    moveItemInArray(this.ecommerces, event.previousIndex, event.currentIndex);

    this.ecommerces.forEach((ecommerce, index) => {
      if (ecommerce.order !== index) {
        ecommerce.order = index;
        this.ecommerceService.updateEcommerce(ecommerce);
      }
    });

    alert('Order updated successfully!');
  }

  ngOnDestroy(): void {
    this.userSubscription?.unsubscribe();
  }
}