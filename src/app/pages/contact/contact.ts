import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ScrollAnimateDirective } from '../../shared/directives/scroll-animate.directive';

@Component({
  selector: 'app-contact-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ScrollAnimateDirective],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class ContactPage {
  form: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      company: [''],
      message: ['', Validators.required],
    });
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { name, email, company, message } = this.form.value;
    const to = 'takuma.hayashi@orbee.company';
    const subject = encodeURIComponent(`【お問い合わせ】${company ? company + ' ' : ''}${name}様`);
    const body = encodeURIComponent(
      `お名前: ${name}\nメールアドレス: ${email}\n会社名: ${company || '(未記入)'}\n\nお問い合わせ内容:\n${message}`,
    );

    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
    this.submitted = true;
  }
}
