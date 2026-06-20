// src/app/components/admin/admin-projects/admin-projects.component.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
import { ProjectService, Project } from './../../../shared/services/project.service';
import { AuthService } from '../../../shared/services/auth.service';
import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { Subscription } from 'rxjs';

declare var bootstrap: any;   // For Bootstrap Modal

@Component({
  selector: 'app-admin-projects',
  templateUrl: './admin-projects.component.html',
  styleUrls: ['./admin-projects.component.scss']
})
export class AdminProjectsComponent implements OnInit, OnDestroy {
  projects: Project[] = [];
  form: Partial<Project> = {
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
    private projectService: ProjectService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.userSubscription = this.authService.user$.subscribe(user => {
      this.currentUser = user;
      this.isLoading = false;
      if (user) {
        this.loadProjects();
      }
    });
  }

  ngAfterViewInit(): void {
    // Initialize Bootstrap modal
    const modalElement = document.getElementById('projectModal');
    if (modalElement) {
      this.modal = new bootstrap.Modal(modalElement);
    }
  }

  loadProjects(): void {
    this.projectService.getProjects().subscribe({
      next: (projects) => this.projects = projects,
      error: (err) => {
        console.error('Error loading projects:', err);
        alert('Failed to load projects');
      }
    });
  }

  // Open modal for new project
  openAddModal(): void {
    this.resetForm();
    this.modal?.show();
  }

  // Open modal for editing
  edit(project: Project): void {
    this.form = {
      title: project.title,
      subtitle: project.subtitle || '',
      overview: project.overview || '',
      description: project.description || '',
      link: project.link,
      order: project.order
    };
    this.editingId = project.id || null;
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
      alert('Please select an image for new projects!');
      return;
    }

    const projectData: Project = {
      ...this.form as Project,
      id: this.editingId || undefined
    };

    const savePromise = this.editingId
      ? this.projectService.updateProject(projectData, this.selectedImage || undefined)
      : this.projectService.addProject(this.form, this.selectedImage!);

    savePromise
      .then(() => {
        alert(this.editingId ? 'Project updated successfully!' : 'Project added successfully!');
        this.modal?.hide();
        this.resetForm();
        this.loadProjects(); // Refresh list
      })
      .catch(err => {
        console.error(err);
        alert('Save failed. Please try again.');
      });
  }

  delete(id: string): void {
    if (confirm('Are you sure you want to delete this project?')) {
      this.projectService.deleteProject(id)
        .then(() => {
          alert('Project deleted');
          this.loadProjects();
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

  drop(event: CdkDragDrop<Project[]>): void {
    if (event.previousIndex === event.currentIndex) return;

    moveItemInArray(this.projects, event.previousIndex, event.currentIndex);

    this.projects.forEach((project, index) => {
      if (project.order !== index) {
        project.order = index;
        this.projectService.updateProject(project); // Update only order
      }
    });

    alert('Order updated successfully!');
  }

  ngOnDestroy(): void {
    this.userSubscription?.unsubscribe();
  }
}