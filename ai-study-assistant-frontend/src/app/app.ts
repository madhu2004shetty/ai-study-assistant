import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UploadComponent } from './upload/upload';
import { ChatComponent } from './chat/chat';

@Component({
  selector: 'app-root',
  standalone:true,
  imports: [RouterOutlet,UploadComponent,ChatComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ai-study-assistant-frontend');
}
