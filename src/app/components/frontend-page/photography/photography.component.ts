import { Component, Input, OnInit, OnDestroy, HostListener } from '@angular/core';
import { PhotographyService, Photography } from '../../../shared/services/photography.service';
import { BehaviorSubject, Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-photography',
  templateUrl: './photography.component.html',
  styleUrls: ['./photography.component.scss']
})
export class PhotographyComponent implements OnInit, OnDestroy {
  @Input() searchTerm$!: BehaviorSubject<string>;
  @Input() viewMode$!: BehaviorSubject<'card' | 'table'>;

  photographys: Photography[] = [];
  filteredPhotographys: Photography[] = [];
  currentViewMode: 'card' | 'table' = 'card';

  // ── Filter state ─────────────────────────────────────────────
  localSearchTerm: string = '';
  selectedCategory: string = '';
  selectedLocation: string = '';
  selectedTag: string = '';
  showFeaturedOnly: boolean = false;

  categories: string[] = [];
  locations: string[] = [];
  allTags: string[] = [];

  // ── Popup / Lightbox state ────────────────────────────────────
  isPopupOpen: boolean = false;
  selectedPhoto: Photography | null = null;
  currentPopupIndex: number = 0;

  private destroy$ = new Subject<void>();

  constructor(private photographyService: PhotographyService) {}

  ngOnInit(): void {
    if (this.viewMode$) {
      this.viewMode$.pipe(takeUntil(this.destroy$)).subscribe(mode => {
        this.currentViewMode = mode;
      });
    }

    if (this.searchTerm$) {
      this.searchTerm$.pipe(
        debounceTime(220),
        distinctUntilChanged(),
        takeUntil(this.destroy$)
      ).subscribe(term => {
        this.localSearchTerm = term?.trim() || '';
        this.onFilterChange();
      });
    }

    this.photographyService.getPhotographys()
      .pipe(takeUntil(this.destroy$))
      .subscribe(photos => {
        this.photographys = photos;
        this.buildFilterOptions(photos);
        this.onFilterChange();
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    this.restoreBodyScroll();
  }

  // ── Filter options ────────────────────────────────────────────
  private buildFilterOptions(photographys: Photography[]): void {
    this.categories = [...new Set(photographys.map(p => p.category || '').filter(Boolean))].sort();
    this.locations  = [...new Set(photographys.map(p => p.location  || '').filter(Boolean))].sort();
    this.allTags    = [...new Set(photographys.flatMap(p => p.tags || []))].sort();
  }

  onFilterChange(): void {
    const term = this.localSearchTerm.toLowerCase().trim();

    this.filteredPhotographys = this.photographys.filter(photo => {
      const matchesSearch = !term || [
        photo.title, photo.description, photo.overview, photo.subtitle,
        photo.location, photo.client, photo.camera, photo.lens,
        ...(photo.tags || [])
      ].some(field => field?.toLowerCase().includes(term));

      const matchesCategory = !this.selectedCategory || photo.category === this.selectedCategory;
      const matchesLocation = !this.selectedLocation || photo.location === this.selectedLocation;
      const matchesTag      = !this.selectedTag      || (photo.tags || []).includes(this.selectedTag);
      const matchesFeatured = !this.showFeaturedOnly || photo.isFeatured === true;

      return matchesSearch && matchesCategory && matchesLocation && matchesTag && matchesFeatured;
    });

    // Keep popup index in sync if popup is open
    if (this.isPopupOpen && this.selectedPhoto) {
      const newIndex = this.filteredPhotographys.findIndex(p => p.id === this.selectedPhoto!.id);
      if (newIndex === -1) {
        this.closePopup();
      } else {
        this.currentPopupIndex = newIndex;
      }
    }
  }

  resetFilters(): void {
    this.localSearchTerm  = '';
    this.selectedCategory = '';
    this.selectedLocation = '';
    this.selectedTag      = '';
    this.showFeaturedOnly = false;
    this.onFilterChange();
  }

  toggleViewMode(mode: 'card' | 'table'): void {
    this.currentViewMode = mode;
    if (this.viewMode$) this.viewMode$.next(mode);
  }

  getGradientClass(title?: string): string {
    if (!title) return 'default-gradient';
    return title.toLowerCase().replace(/\s+/g, '-') + '-gradient';
  }

  get hasActiveFilters(): boolean {
    return !!(this.localSearchTerm || this.selectedCategory ||
      this.selectedLocation || this.selectedTag || this.showFeaturedOnly);
  }

  // ── Popup methods ─────────────────────────────────────────────

  openPopup(photo: Photography): void {
    const idx = this.filteredPhotographys.findIndex(p => p.id === photo.id);
    this.currentPopupIndex = idx !== -1 ? idx : 0;
    this.selectedPhoto = photo;
    this.isPopupOpen = true;
    document.body.style.overflow = 'hidden';  // prevent background scroll
  }

  closePopup(): void {
    this.isPopupOpen = false;
    this.selectedPhoto = null;
    this.restoreBodyScroll();
  }

  /** Navigate popup to previous (-1) or next (+1) photo */
  navigatePopup(direction: -1 | 1): void {
    const len = this.filteredPhotographys.length;
    if (len === 0) return;
    this.currentPopupIndex = (this.currentPopupIndex + direction + len) % len;
    this.selectedPhoto = this.filteredPhotographys[this.currentPopupIndex];
  }

  /** Close popup when clicking the dark overlay (not the dialog itself) */
  onOverlayClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('photo-popup-overlay')) {
      this.closePopup();
    }
  }

  /** Close popup on Escape key */
  @HostListener('document:keydown', ['$event'])
  onKeydown(event: KeyboardEvent): void {
    if (!this.isPopupOpen) return;
    if (event.key === 'Escape')      this.closePopup();
    if (event.key === 'ArrowRight')  this.navigatePopup(1);
    if (event.key === 'ArrowLeft')   this.navigatePopup(-1);
  }

  private restoreBodyScroll(): void {
    document.body.style.overflow = '';
  }
}