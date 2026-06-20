import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WorxmeetComponent } from './worxmeet.component';

describe('WorxmeetComponent', () => {
  let component: WorxmeetComponent;
  let fixture: ComponentFixture<WorxmeetComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [WorxmeetComponent]
    });
    fixture = TestBed.createComponent(WorxmeetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
