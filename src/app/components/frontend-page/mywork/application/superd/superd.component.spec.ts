import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SuperdComponent } from './superd.component';

describe('SuperdComponent', () => {
  let component: SuperdComponent;
  let fixture: ComponentFixture<SuperdComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SuperdComponent]
    });
    fixture = TestBed.createComponent(SuperdComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
