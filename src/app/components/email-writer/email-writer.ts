import { Component, signal } from '@angular/core';
import { EmailService } from '../../services/email';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-email-writer',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './email-writer.html',
  styleUrl: './email-writer.scss'
})
export class EmailWriter {
    content: string = '';
  tone: string = 'formal';
  generatedEmail = signal('');
  loading: boolean = false;

  constructor(private emailService: EmailService) {
     console.log("inside constructor!!");
     
  }

  onSubmit() {
    if (!this.content.trim()) return;

    this.loading = true;
    this.generatedEmail.set('')

    this.emailService.generateEmail(this.content, this.tone).subscribe({
      next: (res) => {
        this.generatedEmail.set(res);
        this.loading = false;
        
      },
      error: (err) => {
        console.error('Error generating email:', err);
        this.generatedEmail.set('Something went wrong. Please try again.') ;
        this.loading = false;
      }
      
    });

    
  }
}
