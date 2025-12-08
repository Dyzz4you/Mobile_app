import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PatrolListPage } from './patrol-list.page';

describe('PatrolListPage', () => {
  let component: PatrolListPage;
  let fixture: ComponentFixture<PatrolListPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PatrolListPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
