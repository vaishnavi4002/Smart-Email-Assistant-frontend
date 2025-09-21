import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EmailWriter } from "./components/email-writer/email-writer";
import { provideHttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, EmailWriter],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('frontend');
}
