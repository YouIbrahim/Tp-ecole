import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Playercard } from './playercard';

describe('Playercard', () => {
  let component: Playercard;
  let fixture: ComponentFixture<Playercard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Playercard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Playercard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
