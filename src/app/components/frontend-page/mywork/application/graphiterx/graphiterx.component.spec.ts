import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GraphiterxComponent } from './graphiterx.component';

describe('GraphiterxComponent', () => {
  let component: GraphiterxComponent;
  let fixture: ComponentFixture<GraphiterxComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GraphiterxComponent]
    });
    fixture = TestBed.createComponent(GraphiterxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
