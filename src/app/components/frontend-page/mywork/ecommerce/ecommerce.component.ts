import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { EcommerceService, Ecommerce } from '../../../../shared/services/ecommerce.service';
import { BehaviorSubject, combineLatest, Subject } from 'rxjs';
import { map, takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-ecommerce',
  templateUrl: './ecommerce.component.html',
  styleUrls: ['./ecommerce.component.scss']
})
export class EcommerceComponent implements OnInit, OnDestroy {
  @Input() searchTerm$!: BehaviorSubject<string>;
  @Input() viewMode$!: BehaviorSubject<'card' | 'table'>;
  
  ecommerces: Ecommerce[] = [];
  filteredEcommerces: Ecommerce[] = [];
  currentViewMode: 'card' | 'table' = 'card';
  private destroy$ = new Subject<void>();

  constructor(private ecommerceService: EcommerceService) {}

  ngOnInit(): void {

    // Subscribe to view mode changes
    if (this.viewMode$) {
      this.viewMode$.pipe(takeUntil(this.destroy$)).subscribe(mode => {
        this.currentViewMode = mode;
      });
    }

    // Combine ecommerce data from service with search term
    combineLatest([
      this.ecommerceService.getEcommerces(),
      this.searchTerm$ || new BehaviorSubject<string>('')
    ]).pipe(
      map(([ecommerces, searchTerm]) => {
        this.ecommerces = ecommerces;
        return this.filterEcommerces(ecommerces, searchTerm);
      }),
      takeUntil(this.destroy$)
    ).subscribe(filtered => {
      this.filteredEcommerces = filtered;
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private filterEcommerces(ecommerces: Ecommerce[], searchTerm: string): Ecommerce[] {
    if (!searchTerm || searchTerm.trim() === '') {
      return ecommerces;
    }

    const term = searchTerm.toLowerCase().trim();
    
    return ecommerces.filter(ecommerce => 
      ecommerce.title?.toLowerCase().includes(term) ||
      ecommerce.subtitle?.toLowerCase().includes(term) ||
      ecommerce.overview?.toLowerCase().includes(term) ||
      ecommerce.description?.toLowerCase().includes(term)
    );
  }

  getGradientClass(title: string): string {
    return title.toLowerCase().replace(/\s+/g, '') + '-gradient';
  }
}