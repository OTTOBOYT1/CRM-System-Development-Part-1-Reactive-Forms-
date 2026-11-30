import { Component } from '@angular/core';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Company } from '../../models/Company';

// +370 and 6–8 digits: total length 10–12 characters.
const phonePattern = /^\+370[0-9]{6,8}$/;

function createContact() {
  return new FormGroup({
    firstName: new FormControl('', { nonNullable: true }),
    lastName: new FormControl('', { nonNullable: true }),
    position: new FormControl('', { nonNullable: true }),
    phone: new FormControl('', {
      nonNullable: true, validators: [Validators.pattern(phonePattern)]
    })
  });
}

@Component({
  selector: 'app-company-new',
  imports: [ReactiveFormsModule],
  templateUrl: './company-new.html',
  styleUrl: './company-new.css'
})
export class CompanyNew {
  public companyForm = new FormGroup({
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(2), Validators.maxLength(30)]
    }),
    companyCode: new FormControl('', {
      nonNullable: true, validators: [Validators.pattern(/^[0-9]+$/)]
    }),
    vatCode: new FormControl('', {
      nonNullable: true, validators: [Validators.pattern(/^(LT)?[0-9]+$/)]
    }),
    address: new FormControl('', { nonNullable: true }),
    email: new FormControl('', {
      nonNullable: true, validators: [Validators.required, Validators.email]
    }),
    phone: new FormControl('', {
      nonNullable: true, validators: [Validators.pattern(phonePattern)]
    }),
    contacts: new FormArray([createContact()])
  });

  public submitted = false;

  get contacts() {
    return this.companyForm.controls.contacts;
  }

  public addContact() {
    this.contacts.push(createContact());
  }

  public removeContact(index: number) {
    this.contacts.removeAt(index);
  }

  public register() {
    this.submitted = false;
    if (this.companyForm.invalid) {
      this.companyForm.markAllAsTouched();
      return;
    }

    const company: Company = this.companyForm.getRawValue();
    console.log(company);
    this.submitted = true;
  }
}
