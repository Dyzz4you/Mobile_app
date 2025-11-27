import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PatrolFormPage } from './patrol-form.page';

describe('PatrolFormPage', () => {
  let component: PatrolFormPage;
  let fixture: ComponentFixture<PatrolFormPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PatrolFormPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
