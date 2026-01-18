import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import emailjs from '@emailjs/browser';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {

  sendEmail(form: any, event: Event) {
    if (form.invalid) {
      return;
    }

    const htmlForm = event.target as HTMLFormElement;

    emailjs.init('Zs5ASu59KOwc5FeAO');

    emailjs.sendForm(
      'service_oeq1nkd',
      'template_1akx87r',
      htmlForm
    )
    .then(() =>{
      alert('Message sent successfully!');
      form.resetForm();
    })
    .catch(err => console.error(err));
  }
}
