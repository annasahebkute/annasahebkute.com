import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CallaldaleelComponent } from './callaldaleel.component';

describe('CallaldaleelComponent', () => {
  let component: CallaldaleelComponent;
  let fixture: ComponentFixture<CallaldaleelComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CallaldaleelComponent]
    });
    fixture = TestBed.createComponent(CallaldaleelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
