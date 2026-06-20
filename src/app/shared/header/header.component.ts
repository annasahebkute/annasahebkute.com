// header.component.ts
import { Component, HostListener, OnInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit, OnDestroy {

  isScrolled = false;
  isCreativeMenuOpen = false;        // New: Controls dropdown visibility
  private scrollThreshold = 20;

  ngOnInit(): void {
    this.checkScroll();
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.checkScroll();
  }

  private checkScroll(): void {
    const scrollY = window.scrollY || document.documentElement.scrollTop;
    this.isScrolled = scrollY > this.scrollThreshold;
  }

  // Toggle dropdown menu
  toggleCreativeMenu(event: Event): void {
    event.stopPropagation();           // Prevent click from closing immediately
    this.isCreativeMenuOpen = !this.isCreativeMenuOpen;
  }

  // Close menu when clicking anywhere outside
  @HostListener('document:click')
  onDocumentClick(): void {
    this.isCreativeMenuOpen = false;
  }

  ngOnDestroy(): void { }
}