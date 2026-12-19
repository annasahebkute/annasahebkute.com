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
  for (const child of route.children) {
    const segments = child.snapshot.url;
    let childUrl = url;

    segments.forEach((segment, index) => {
      childUrl += `/${segment.path}`;
      const isLastSegment = index === segments.length - 1;
      const label = isLastSegment && child.snapshot.data['breadcrumb']
        ? child.snapshot.data['breadcrumb']
        : this.labelForSegment(segment.path);

      const breadcrumbUrl = childUrl === '/mywork/application' ? '/mywork' : childUrl;
      breadcrumbs.push({ label, url: breadcrumbUrl });
    });

    this.buildBreadcrumb(child, childUrl, breadcrumbs);
  }

  return breadcrumbs;
}

private labelForSegment(segment: string): string {
  const labels: { [key: string]: string } = {
    mywork: 'My Work'
  };

  return labels[segment] || this.capitalize(segment);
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