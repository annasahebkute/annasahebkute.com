// src/app/shared/components/breadcrumb/breadcrumb.component.ts

import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router, NavigationEnd, Event } from '@angular/router';
import { filter, takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';

interface Breadcrumb {
  label: string;
  url: string;
}

@Component({
  selector: 'app-breadcrumb',
  templateUrl: './breadcrumb.component.html',
  styleUrls: ['./breadcrumb.component.scss']
})
export class BreadcrumbComponent implements OnInit, OnDestroy {
  breadcrumbs: Breadcrumb[] = [];
  private destroy$ = new Subject<void>();

  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute
  ) {}

ngOnInit(): void {
  // Build breadcrumb on initial load
  this.updateBreadcrumbs();

  // Update on every navigation
  this.router.events.pipe(
    filter((event: Event) => event instanceof NavigationEnd),
    takeUntil(this.destroy$)
  ).subscribe(() => {
    this.updateBreadcrumbs();
  });
}

private updateBreadcrumbs(): void {
  const hideOnRoutes = ['/home', '/'];  // Hide on home page
  const currentUrl = this.router.url;

  if (hideOnRoutes.includes(currentUrl)) {
    this.breadcrumbs = [];
  } else {
    this.breadcrumbs = this.buildBreadcrumb(this.activatedRoute.root);
  }
}

private buildBreadcrumb(route: ActivatedRoute, url: string = '', breadcrumbs: Breadcrumb[] = []): Breadcrumb[] {
  const children: ActivatedRoute[] = route.children;

  if (children.length === 0) {
    return breadcrumbs;
  }

  for (const child of children) {
    const routeURL: string = child.snapshot.url.map(segment => segment.path).join('/');
    if (routeURL !== '') {
      url += `/${routeURL}`;
    }

    const label = child.snapshot.data['breadcrumb'];
    if (label) {
      breadcrumbs.push({ label, url: url || '/' });
    }

    // Recurse
    return this.buildBreadcrumb(child, url, breadcrumbs);
  }

  return breadcrumbs;
}

  private capitalize(text: string): string {
    if (!text) return 'Home';
    return text.charAt(0).toUpperCase() + text.slice(1).replace(/-/g, ' ');
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}