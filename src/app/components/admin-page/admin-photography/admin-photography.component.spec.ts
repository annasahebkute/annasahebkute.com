import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminPhotographyComponent } from './admin-photography.component';

describe('AdminPhotographyComponent', () => {
  let component: AdminPhotographyComponent;
  let fixture: ComponentFixture<AdminPhotographyComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AdminPhotographyComponent]
    });
    fixture = TestBed.createComponent(AdminPhotographyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
