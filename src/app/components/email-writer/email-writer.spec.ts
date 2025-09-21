import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmailWriter } from './email-writer';

describe('EmailWriter', () => {
  let component: EmailWriter;
  let fixture: ComponentFixture<EmailWriter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmailWriter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmailWriter);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
