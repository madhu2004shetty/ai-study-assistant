import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './chat.html',
  styleUrls: ['./chat.css']
})

export class ChatComponent{
  question="";
  answer=""
  messages: any[] = [];

  loading = false;
constructor(private http:HttpClient){}
ask(){
  const body={
    question:this.question
  }
  // show user message
    this.messages.push({
      role: "user",
      text: this.question
    });

    this.loading = true;
  this.http.post("http://127.0.0.1:8000/ask",body).subscribe((res:any)=>{
 this.messages.push({
          role: "ai",
          text: res.answer
        });

        this.loading = false;
        });

    this.question = "";
}
}