import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { ProjectService, Project } from '../../../../shared/services/project.service';
import { BehaviorSubject, combineLatest, Subject } from 'rxjs';
import { map, takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-application',
  templateUrl: './application.component.html',
  styleUrls: ['./application.component.scss']
})
export class ApplicationComponent implements OnInit, OnDestroy {
  @Input() searchTerm$!: BehaviorSubject<string>;
  @Input() viewMode$!: BehaviorSubject<'card' | 'table'>;
  
  projects: Project[] = [];
  filteredProjects: Project[] = [];
  currentViewMode: 'card' | 'table' = 'card';
  private destroy$ = new Subject<void>();

  constructor(private projectService: ProjectService) {}

  ngOnInit(): void {
    // Subscribe to view mode changes
    if (this.viewMode$) {
      this.viewMode$.pipe(takeUntil(this.destroy$)).subscribe(mode => {
        this.currentViewMode = mode;
      });
    }

    // Combine projects from service with search term
    combineLatest([
      this.projectService.getProjects(),
      this.searchTerm$ || new BehaviorSubject<string>('')
    ]).pipe(
      map(([projects, searchTerm]) => {
        this.projects = projects;
        return this.filterProjects(projects, searchTerm);
      }),
      takeUntil(this.destroy$)
    ).subscribe(filtered => {
      this.filteredProjects = filtered;
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private filterProjects(projects: Project[], searchTerm: string): Project[] {
    if (!searchTerm || searchTerm.trim() === '') {
      return projects;
    }

    const term = searchTerm.toLowerCase().trim();
    
    return projects.filter(project => 
      project.title.toLowerCase().includes(term) ||
      project.subtitle.toLowerCase().includes(term) ||
      project.overview.toLowerCase().includes(term) ||
      project.description.toLowerCase().includes(term)
    );
  }

  getGradientClass(title: string): string {
    return title.toLowerCase().replace(/\s+/g, '') + '-gradient';
  }
}