import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { MobileappService, Mobileapp } from '../../../../shared/services/mobileapp.service';
import { BehaviorSubject, combineLatest, Subject } from 'rxjs';
import { map, takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-mobileapp',
  templateUrl: './mobileapp.component.html',
  styleUrls: ['./mobileapp.component.scss']
})
export class MobileappComponent implements OnInit, OnDestroy {
  @Input() searchTerm$!: BehaviorSubject<string>;
  @Input() viewMode$!: BehaviorSubject<'card' | 'table'>;
  
  mobileapps: Mobileapp[] = [];
  filteredMobileapps: Mobileapp[] = [];
  currentViewMode: 'card' | 'table' = 'card';
  private destroy$ = new Subject<void>();

  constructor(private mobileappService: MobileappService) {}

  ngOnInit(): void {
    
    // Subscribe to view mode changes
    if (this.viewMode$) {
      this.viewMode$.pipe(takeUntil(this.destroy$)).subscribe(mode => {
        this.currentViewMode = mode;
      });
    }

    // Combine mobile app data from service with search term
    combineLatest([
      this.mobileappService.getMobileapps(),
      this.searchTerm$ || new BehaviorSubject<string>('')
    ]).pipe(
      map(([mobileapps, searchTerm]) => {
        this.mobileapps = mobileapps;
        return this.filterMobileapps(mobileapps, searchTerm);
      }),
      takeUntil(this.destroy$)
    ).subscribe(filtered => {
      this.filteredMobileapps = filtered;
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private filterMobileapps(mobileapps: Mobileapp[], searchTerm: string): Mobileapp[] {
    if (!searchTerm || searchTerm.trim() === '') {
      return mobileapps;
    }

    const term = searchTerm.toLowerCase().trim();
    
    return mobileapps.filter(app => 
      app.title?.toLowerCase().includes(term) ||
      app.subtitle?.toLowerCase().includes(term) ||
      app.overview?.toLowerCase().includes(term) ||
      app.description?.toLowerCase().includes(term)
    );
  }

  getGradientClass(title: string): string {
    return title.toLowerCase().replace(/\s+/g, '') + '-gradient';
  }
}