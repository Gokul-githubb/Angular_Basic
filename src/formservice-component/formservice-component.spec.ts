import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormserviceComponent } from './formservice-component';

describe('FormserviceComponent', () => {
  let component: FormserviceComponent;
  let fixture: ComponentFixture<FormserviceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormserviceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormserviceComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
