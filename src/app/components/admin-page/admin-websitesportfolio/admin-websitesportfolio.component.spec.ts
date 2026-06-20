import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminWebsitesportfolioComponent } from './admin-websitesportfolio.component';

describe('AdminWebsitesportfolioComponent', () => {
  let component: AdminWebsitesportfolioComponent;
  let fixture: ComponentFixture<AdminWebsitesportfolioComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AdminWebsitesportfolioComponent]
    });
    fixture = TestBed.createComponent(AdminWebsitesportfolioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
