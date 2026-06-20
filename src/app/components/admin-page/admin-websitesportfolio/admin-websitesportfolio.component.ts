import { Component, OnInit, OnDestroy, AfterViewInit } from '@angular/core';
import { WebsitesportfolioService, Websitesportfolio } from './../../../shared/services/websitesportfolio.service';
import { AuthService } from '../../../shared/services/auth.service';
import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { Subscription } from 'rxjs';

declare var bootstrap: any;   // For Bootstrap Modal

@Component({
  selector: 'app-admin-websitesportfolio',
  templateUrl: './admin-websitesportfolio.component.html',
  styleUrls: ['./admin-websitesportfolio.component.scss']
})
export class AdminWebsitesportfolioComponent implements OnInit, OnDestroy, AfterViewInit {

  websitesportfolios: Websitesportfolio[] = [];
  form: Partial<Websitesportfolio> = {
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
    private websitesportfolioService: WebsitesportfolioService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.userSubscription = this.authService.user$.subscribe(user => {
      this.currentUser = user;
      this.isLoading = false;
      if (user) {
        this.loadWebsitesportfolios();
      }
    });
  }

  ngAfterViewInit(): void {
    const modalElement = document.getElementById('websitesportfolioModal');
    if (modalElement) {
      this.modal = new bootstrap.Modal(modalElement);
    }
  }

  loadWebsitesportfolios(): void {
    this.websitesportfolioService.getWebsitesportfolios().subscribe({
      next: (websitesportfolios) => {
        this.websitesportfolios = websitesportfolios;
      },
      error: (err) => {
        console.error('Error loading websitesportfolios:', err);
        alert('Failed to load websitesportfolios');
      }
    });
  }

  openAddModal(): void {
    this.resetForm();
    this.modal?.show();
  }

  edit(websitesportfolio: Websitesportfolio): void {
    this.form = {
      title: websitesportfolio.title,
      subtitle: websitesportfolio.subtitle || '',
      overview: websitesportfolio.overview || '',
      description: websitesportfolio.description || '',
      link: websitesportfolio.link,
      order: websitesportfolio.order
    };
    this.editingId = websitesportfolio.id || null;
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
      alert('Please select an image for new websitesportfolios!');
      return;
    }

    const websitesportfolioData: Websitesportfolio = {
      ...this.form as Websitesportfolio,
      id: this.editingId || undefined
    };

    const savePromise = this.editingId
      ? this.websitesportfolioService.updateWebsitesportfolio(websitesportfolioData, this.selectedImage || undefined)
      : this.websitesportfolioService.addWebsitesportfolio(this.form, this.selectedImage!);

    savePromise
      .then(() => {
        alert(this.editingId ? 'Websitesportfolio updated successfully!' : 'Websitesportfolio added successfully!');
        this.modal?.hide();
        this.resetForm();
        this.loadWebsitesportfolios(); // Refresh list
      })
      .catch(err => {
        console.error(err);
        alert('Save failed. Please try again.');
      });
  }

  delete(id: string): void {
    if (confirm('Are you sure you want to delete this websitesportfolio?')) {
      this.websitesportfolioService.deleteWebsitesportfolio(id)
        .then(() => {
          alert('Websitesportfolio deleted');
          this.loadWebsitesportfolios();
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

  drop(event: CdkDragDrop<Websitesportfolio[]>): void {
    if (event.previousIndex === event.currentIndex) return;

    moveItemInArray(this.websitesportfolios, event.previousIndex, event.currentIndex);

    this.websitesportfolios.forEach((websitesportfolio, index) => {
      if (websitesportfolio.order !== index) {
        websitesportfolio.order = index;
        this.websitesportfolioService.updateWebsitesportfolio(websitesportfolio);
      }
    });

    alert('Order updated successfully!');
  }

  ngOnDestroy(): void {
    this.userSubscription?.unsubscribe();
  }
}