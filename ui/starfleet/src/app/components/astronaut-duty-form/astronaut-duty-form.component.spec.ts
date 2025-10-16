import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AstronautDutyFormComponent } from './astronaut-duty-form.component';

describe('AstronautDutyFormComponent', () => {
  let component: AstronautDutyFormComponent;
  let fixture: ComponentFixture<AstronautDutyFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AstronautDutyFormComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AstronautDutyFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
