import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CloudeaonssbiaComponent } from './cloudeaonssbia.component';

describe('CloudeaonssbiaComponent', () => {
  let component: CloudeaonssbiaComponent;
  let fixture: ComponentFixture<CloudeaonssbiaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CloudeaonssbiaComponent]
    });
    fixture = TestBed.createComponent(CloudeaonssbiaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
