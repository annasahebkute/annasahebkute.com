import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Subject } from 'rxjs';

import { BreadcrumbComponent } from './breadcrumb.component';

describe('BreadcrumbComponent', () => {
  let component: BreadcrumbComponent;
  let fixture: ComponentFixture<BreadcrumbComponent>;

  beforeEach(() => {
    const route = {
      snapshot: {
        url: ['mywork', 'application', 'worxmeet'].map(path => ({ path })),
        data: { breadcrumb: 'WorxMeet App' }
      },
      children: []
    };

    TestBed.configureTestingModule({
      declarations: [BreadcrumbComponent],
      imports: [CommonModule, RouterModule],
      providers: [
        {
          provide: Router,
          useValue: { url: '/mywork/application/worxmeet', events: new Subject() }
        },
        {
          provide: ActivatedRoute,
          useValue: { root: { children: [route] } }
        }
      ]
    });
    fixture = TestBed.createComponent(BreadcrumbComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('builds a breadcrumb for every segment in a flat nested route', () => {
    expect(component.breadcrumbs).toEqual([
      { label: 'My Work', url: '/mywork' },
      { label: 'Application', url: '/mywork' },
      { label: 'WorxMeet App', url: '/mywork/application/worxmeet' }
    ]);
  });
});
