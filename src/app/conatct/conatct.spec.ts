import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Conatct } from './conatct';

describe('Conatct', () => {
  let component: Conatct;
  let fixture: ComponentFixture<Conatct>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Conatct]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Conatct);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
