import { Component, Input, OnInit, OnDestroy, HostListener } from '@angular/core';
import { PaintingService, Painting } from '../../../shared/services/paintings.service';
import { BehaviorSubject, Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-paintings',
  templateUrl: './paintings.component.html',
  styleUrls: ['./paintings.component.scss']
})
export class PaintingsComponent implements OnInit, OnDestroy {
  @Input() searchTerm$!: BehaviorSubject<string>;
  @Input() viewMode$!: BehaviorSubject<'card' | 'table'>;

  paintings: Painting[] = [];
  filteredPaintings: Painting[] = [];
  currentViewMode: 'card' | 'table' = 'card';

  // Filter state (simplified)
  localSearchTerm: string = '';

  // Popup / Lightbox state
  isPopupOpen: boolean = false;
  selectedPhoto: Painting | null = null;
  currentPopupIndex: number = 0;

  private destroy$ = new Subject<void>();

  constructor(private paintingService: PaintingService) {}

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
        this.applyFilter();
      });
    }

    this.paintingService.getPaintings()
      .pipe(takeUntil(this.destroy$))
      .subscribe(photos => {
        this.paintings = photos;
        this.applyFilter();           // initial filter
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    this.restoreBodyScroll();
  }

  // ── Make this public so template can call it ───────────────────
  applyFilter(): void {
    const term = this.localSearchTerm.toLowerCase().trim();

    if (!term) {
      this.filteredPaintings = [...this.paintings];
    } else {
      this.filteredPaintings = this.paintings.filter(photo => {
        return (
          (photo.title?.toLowerCase().includes(term) ?? false) ||
          (photo.description?.toLowerCase().includes(term) ?? false)
        );
      });
    }

    // Keep popup index in sync if open
    if (this.isPopupOpen && this.selectedPhoto) {
      const newIndex = this.filteredPaintings.findIndex(p => p.id === this.selectedPhoto!.id);
      if (newIndex === -1) {
        this.closePopup();
      } else {
        this.currentPopupIndex = newIndex;
      }
    }
  }

  clearSearch(): void {
    this.localSearchTerm = '';
    this.applyFilter();
  }

  toggleViewMode(mode: 'card' | 'table'): void {
    this.currentViewMode = mode;
    if (this.viewMode$) this.viewMode$.next(mode);
  }

  getGradientClass(title?: string): string {
    if (!title) return 'default-gradient';
    return title.toLowerCase().replace(/\s+/g, '-') + '-gradient';
  }

  get hasActiveSearch(): boolean {
    return !!this.localSearchTerm.trim();
  }

  // ── Popup methods ─────────────────────────────────────────────

  openPopup(photo: Painting): void {
    const idx = this.filteredPaintings.findIndex(p => p.id === photo.id);
    this.currentPopupIndex = idx !== -1 ? idx : 0;
    this.selectedPhoto = photo;
    this.isPopupOpen = true;
    document.body.style.overflow = 'hidden';
  }

  closePopup(): void {
    this.isPopupOpen = false;
    this.selectedPhoto = null;
    this.restoreBodyScroll();
  }

  navigatePopup(direction: -1 | 1): void {
    const len = this.filteredPaintings.length;
    if (len === 0) return;
    this.currentPopupIndex = (this.currentPopupIndex + direction + len) % len;
    this.selectedPhoto = this.filteredPaintings[this.currentPopupIndex];
  }

  onOverlayClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('photo-popup-overlay')) {
      this.closePopup();
    }
  }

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