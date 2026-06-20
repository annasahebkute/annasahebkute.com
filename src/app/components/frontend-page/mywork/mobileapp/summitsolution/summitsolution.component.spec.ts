import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SummitsolutionComponent } from './summitsolution.component';

describe('SummitsolutionComponent', () => {
  let component: SummitsolutionComponent;
  let fixture: ComponentFixture<SummitsolutionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SummitsolutionComponent]
    });
    fixture = TestBed.createComponent(SummitsolutionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
