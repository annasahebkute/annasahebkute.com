import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WebsitesportfolioComponent } from './websitesportfolio.component';

describe('WebsitesportfolioComponent', () => {
  let component: WebsitesportfolioComponent;
  let fixture: ComponentFixture<WebsitesportfolioComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [WebsitesportfolioComponent]
    });
    fixture = TestBed.createComponent(WebsitesportfolioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
