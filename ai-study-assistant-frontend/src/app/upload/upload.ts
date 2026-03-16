// Import Component decorator from Angular core
// This is used to create an Angular component
import { Component } from '@angular/core';

// Import HttpClient which allows Angular to send HTTP requests
// We will use this to send the uploaded file to our FastAPI backend
import { HttpClient } from '@angular/common/http';


@Component({
  // selector is the HTML tag used to display this component
  // Example: <app-upload></app-upload>
  selector: 'app-upload',

  // standalone: true means this component does not need a module
  // Angular 15+ allows standalone components
  standalone: true,

  // templateUrl points to the HTML UI file of this component
  // This file contains the buttons and input fields
  templateUrl: './upload.html',

  // styleUrls contains CSS styling for this component
  styleUrls: ['./upload.css']
})


// Define the UploadComponent class
export class UploadComponent {

  // This variable will store the file selected by the user
  // File | null means it can either hold a File object or be empty
  selectedFile: File | null = null;

  // This variable stores a message to display to the user
  // Example: "Upload successful"
  message = "";

  // Constructor is automatically called when the component starts
  // HttpClient is injected here so we can make API calls
  constructor(private http: HttpClient) {}


  // This function runs when the user selects a file
  // It receives the browser event from the file input
  onFileSelected(event: any) {

    // event.target.files contains the selected files
    // We take the first file because we allow only one file
    this.selectedFile = event.target.files[0];
  }


  // This function runs when the user clicks the Upload button
  upload() {

    // If no file is selected, show an error message
    if(!this.selectedFile){
      this.message = "Please select a file";
      return;
    }

    // Create FormData object
    // FormData is used to send files through HTTP requests
    const formData = new FormData();

    // Append the selected file into FormData
    // "file" must match the parameter name expected by FastAPI
    formData.append("file", this.selectedFile);

    // Send POST request to FastAPI backend
    // URL: http://127.0.0.1:8000/upload
    this.http.post("http://127.0.0.1:8000/upload", formData)

      // subscribe() waits for the server response
      .subscribe((res:any)=>{

        // After backend processes the file
        // it sends a message like:
        // { "message": "File uploaded successfully" }

        // We display that message in the UI
        this.message = res.message;
      });

  }
}