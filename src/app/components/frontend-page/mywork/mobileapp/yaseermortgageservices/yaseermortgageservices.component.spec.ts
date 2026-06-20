import { ComponentFixture, TestBed } from '@angular/core/testing';

import { YaseermortgageservicesComponent } from './yaseermortgageservices.component';

describe('YaseermortgageservicesComponent', () => {
  let component: YaseermortgageservicesComponent;
  let fixture: ComponentFixture<YaseermortgageservicesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [YaseermortgageservicesComponent]
    });
    fixture = TestBed.createComponent(YaseermortgageservicesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
