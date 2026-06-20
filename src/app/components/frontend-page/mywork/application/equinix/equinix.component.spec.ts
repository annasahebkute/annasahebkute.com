import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EquinixComponent } from './equinix.component';

describe('EquinixComponent', () => {
  let component: EquinixComponent;
  let fixture: ComponentFixture<EquinixComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EquinixComponent]
    });
    fixture = TestBed.createComponent(EquinixComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
