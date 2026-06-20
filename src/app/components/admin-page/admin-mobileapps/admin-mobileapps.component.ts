import { Component, OnInit, OnDestroy, AfterViewInit } from '@angular/core';
import { MobileappService, Mobileapp } from './../../../shared/services/mobileapp.service';
import { AuthService } from '../../../shared/services/auth.service';
import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { Subscription } from 'rxjs';

declare var bootstrap: any;   // For Bootstrap Modal

@Component({
  selector: 'app-admin-mobileapps',
  templateUrl: './admin-mobileapps.component.html',
  styleUrls: ['./admin-mobileapps.component.scss']
})
export class AdminMobileappsComponent implements OnInit, OnDestroy, AfterViewInit {

  mobileapps: Mobileapp[] = [];
  form: Partial<Mobileapp> = {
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
    private mobileappService: MobileappService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.userSubscription = this.authService.user$.subscribe(user => {
      this.currentUser = user;
      this.isLoading = false;
      if (user) {
        this.loadMobileapps();
      }
    });
  }

  ngAfterViewInit(): void {
    const modalElement = document.getElementById('mobileappModal');
    if (modalElement) {
      this.modal = new bootstrap.Modal(modalElement);
    }
  }

  loadMobileapps(): void {
    this.mobileappService.getMobileapps().subscribe({
      next: (mobileapps) => {
        this.mobileapps = mobileapps;
      },
      error: (err) => {
        console.error('Error loading mobileapps:', err);
        alert('Failed to load mobileapps');
      }
    });
  }

  // Open modal for new mobileapp
  openAddModal(): void {
    this.resetForm();
    this.modal?.show();
  }

  edit(mobileapp: Mobileapp): void {
    this.form = {
      title: mobileapp.title,
      subtitle: mobileapp.subtitle || '',
      overview: mobileapp.overview || '',
      description: mobileapp.description || '',
      link: mobileapp.link,
      order: mobileapp.order
    };
    this.editingId = mobileapp.id || null;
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
      alert('Please select an image for new mobileapps!');
      return;
    }

    const mobileappData: Mobileapp = {
      ...this.form as Mobileapp,
      id: this.editingId || undefined
    };

    const savePromise = this.editingId
      ? this.mobileappService.updateMobileapp(mobileappData, this.selectedImage || undefined)
      : this.mobileappService.addMobileapp(this.form, this.selectedImage!);

    savePromise
      .then(() => {
        alert(this.editingId ? 'Mobileapp updated successfully!' : 'Mobileapp added successfully!');
        this.modal?.hide();
        this.resetForm();
        this.loadMobileapps();   // Refresh list
      })
      .catch(err => {
        console.error(err);
        alert('Save failed. Please try again.');
      });
  }

  delete(id: string): void {
    if (confirm('Are you sure you want to delete this mobileapp?')) {
      this.mobileappService.deleteMobileapp(id)
        .then(() => {
          alert('Mobileapp deleted');
          this.loadMobileapps();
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

  drop(event: CdkDragDrop<Mobileapp[]>): void {
    if (event.previousIndex === event.currentIndex) return;

    moveItemInArray(this.mobileapps, event.previousIndex, event.currentIndex);

    this.mobileapps.forEach((mobileapp, index) => {
      if (mobileapp.order !== index) {
        mobileapp.order = index;
        this.mobileappService.updateMobileapp(mobileapp);
      }
    });

    alert('Order updated successfully!');
  }

  ngOnDestroy(): void {
    this.userSubscription?.unsubscribe();
  }
}