import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectiveWorkComponent } from './selective-work.component';

describe('SelectiveWorkComponent', () => {
  let component: SelectiveWorkComponent;
  let fixture: ComponentFixture<SelectiveWorkComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SelectiveWorkComponent]
    });
    fixture = TestBed.createComponent(SelectiveWorkComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
