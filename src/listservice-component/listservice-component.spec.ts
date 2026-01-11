import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListserviceComponent } from './listservice-component';

describe('ListserviceComponent', () => {
  let component: ListserviceComponent;
  let fixture: ComponentFixture<ListserviceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListserviceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListserviceComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
