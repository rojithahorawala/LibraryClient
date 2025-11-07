import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Audiobook } from './audiobook';

describe('Audiobook', () => {
  let component: Audiobook;
  let fixture: ComponentFixture<Audiobook>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Audiobook]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Audiobook);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
