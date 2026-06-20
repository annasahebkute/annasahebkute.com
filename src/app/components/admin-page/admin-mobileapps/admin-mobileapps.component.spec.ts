import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminMobileappsComponent } from './admin-mobileapps.component';

describe('AdminMobileappsComponent', () => {
  let component: AdminMobileappsComponent;
  let fixture: ComponentFixture<AdminMobileappsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AdminMobileappsComponent]
    });
    fixture = TestBed.createComponent(AdminMobileappsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
