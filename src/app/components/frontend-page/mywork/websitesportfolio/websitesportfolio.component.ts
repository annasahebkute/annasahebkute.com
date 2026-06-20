import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { WebsitesportfolioService, Websitesportfolio } from '../../../../shared/services/websitesportfolio.service';
import { BehaviorSubject, combineLatest, Subject } from 'rxjs';
import { map, takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-websitesportfolio',
  templateUrl: './websitesportfolio.component.html',
  styleUrls: ['./websitesportfolio.component.scss']
})
export class WebsitesportfolioComponent implements OnInit, OnDestroy {
  @Input() searchTerm$!: BehaviorSubject<string>;
  @Input() viewMode$!: BehaviorSubject<'card' | 'table'>;
  
  websitesportfolios: Websitesportfolio[] = [];
  filteredWebsitesportfolios: Websitesportfolio[] = [];
  currentViewMode: 'card' | 'table' = 'card';
  private destroy$ = new Subject<void>();

  constructor(private websitesportfolioService: WebsitesportfolioService) {}

  ngOnInit(): void {
    
    // Subscribe to view mode changes
    if (this.viewMode$) {
      this.viewMode$.pipe(takeUntil(this.destroy$)).subscribe(mode => {
        this.currentViewMode = mode;
      });
    }

    // Combine website portfolio data from service with search term
    combineLatest([
      this.websitesportfolioService.getWebsitesportfolios(),
      this.searchTerm$ || new BehaviorSubject<string>('')
    ]).pipe(
      map(([websitesportfolios, searchTerm]) => {
        this.websitesportfolios = websitesportfolios;
        return this.filterWebsitesportfolios(websitesportfolios, searchTerm);
      }),
      takeUntil(this.destroy$)
    ).subscribe(filtered => {
      this.filteredWebsitesportfolios = filtered;
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private filterWebsitesportfolios(websites: Websitesportfolio[], searchTerm: string): Websitesportfolio[] {
    if (!searchTerm || searchTerm.trim() === '') {
      return websites;
    }

    const term = searchTerm.toLowerCase().trim();
    
    return websites.filter(website => 
      website.title?.toLowerCase().includes(term) ||
      website.subtitle?.toLowerCase().includes(term) ||
      website.overview?.toLowerCase().includes(term) ||
      website.description?.toLowerCase().includes(term)
    );
  }

  getGradientClass(title: string): string {
    return title.toLowerCase().replace(/\s+/g, '') + '-gradient';
  }
}