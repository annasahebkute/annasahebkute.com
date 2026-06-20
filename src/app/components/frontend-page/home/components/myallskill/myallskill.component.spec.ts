import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyallskillComponent } from './myallskill.component';

describe('MyallskillComponent', () => {
  let component: MyallskillComponent;
  let fixture: ComponentFixture<MyallskillComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MyallskillComponent]
    });
    fixture = TestBed.createComponent(MyallskillComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
