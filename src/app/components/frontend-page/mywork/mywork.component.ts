import { Component, OnInit, OnDestroy } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-mywork',
  templateUrl: './mywork.component.html',
  styleUrls: ['./mywork.component.scss']
})
export class MyworkComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  // Search functionality
  searchValue: string = '';
  searchTerm$ = new BehaviorSubject<string>('');

  // Category filter
  selectedCategory: string = 'all';
  categories = [
    { id: 'all',        label: 'All' },
    { id: 'application',label: 'Web Apps'},
    { id: 'mobileapp',  label: 'Mobile Apps' },
    { id: 'ecommerce',  label: 'E-commerce' },
    { id: 'website',    label: 'Websites' }
  ];

  // View mode toggle (card or table)
  currentViewMode: 'card' | 'table' = 'card';
  viewMode$ = new BehaviorSubject<'card' | 'table'>('card');

  ngOnInit(): void {
    // Optional: debounce search if needed (currently instant)
    // this.searchTerm$.pipe(
    //   debounceTime(300),
    //   distinctUntilChanged(),
    //   takeUntil(this.destroy$)
    // ).subscribe();
  }

  onSearchChange(event: Event): void {
    const value = (event.target as HTMLInputElement).value.trim();
    this.searchValue = value;
    this.searchTerm$.next(value);
  }

  clearSearch(): void {
    this.searchValue = '';
    this.searchTerm$.next('');
  }

  selectCategory(categoryId: string): void {
    this.selectedCategory = categoryId;
  }

  shouldShowComponent(componentType: string): boolean {
    return this.selectedCategory === 'all' || this.selectedCategory === componentType;
  }

  toggleView(mode: 'card' | 'table'): void {
    this.currentViewMode = mode;
    this.viewMode$.next(mode);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}