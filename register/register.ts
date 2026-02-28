import { CommonModule, DatePipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSliderModule } from '@angular/material/slider';
import { MatSelectModule } from '@angular/material/select';
import { MatChipsModule } from '@angular/material/chips';

@Component({
  selector: 'app-register',
  imports: [
    CommonModule,
    MatButtonModule,
    MatCheckboxModule,
    MatFormFieldModule,
    MatInputModule,
    MatSliderModule,
    MatRadioModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSelectModule,
    MatChipsModule,
    ReactiveFormsModule,
    FormsModule
  ],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  userName: string = '';
  email: string = '';
  password: string = '';
  gender: string = '';
  birthdate!: Date;
  address: string = '';
  country: string = '';
  interests: string[] = [];
  agreeToTerms: boolean = false;
  angularSkillLevel: number = 5;
  javaSkillLevel = false;
  minSkillLevel = 1;
  maxSkillLevel = 10;
  submitted = false;

  countries = [
    'United States',
    'Canada',
    'United Kingdom',
    'Germany',
    'France',
    'Spain',
    'Italy',
    'Japan',
    'Australia',
    'Brazil',
    'India',
    'China',
    'Philippines'
  ];

  availableInterests = [
    'Angular',
    'React',
    'Vue.js',
    'Node.js',
    'TypeScript',
    'JavaScript',
    'Python',
    'Java'
  ];

  formdata: FormGroup = new FormGroup({
    userName: new FormControl(''),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(8)]),
    gender: new FormControl('', [Validators.required]),
    birthDate: new FormControl(null, [Validators.required]),
    address: new FormControl(''),
    country: new FormControl('', [Validators.required]),
    interests: new FormControl([] as string[]),
    agreeToTerms: new FormControl(false, [Validators.requiredTrue]),
    angularSkillLevel: new FormControl(5)
  });

  onClickSubmit(data: {
    userName: string;
    email: string;
    password: string;
    gender: string;
    address: string;
    birthDate: Date;
    country: string;
    interests: string[];
    agreeToTerms: boolean;
    angularSkillLevel: number;
  }) {
    this.submitted = true;
    this.userName = data.userName;
    this.email = data.email;
    this.password = data.password;
    this.gender = data.gender;
    this.birthdate = data.birthDate;
    this.address = data.address;
    this.country = data.country;
    this.interests = data.interests;
    this.agreeToTerms = data.agreeToTerms;
    this.angularSkillLevel = data.angularSkillLevel;
  }

  toggleInterest(interest: string) {
    const currentInterests = this.formdata.get('interests')?.value || [];
    const index = currentInterests.indexOf(interest);
    
    if (index >= 0) {
      currentInterests.splice(index, 1);
    } else {
      currentInterests.push(interest);
    }
    
    this.formdata.patchValue({ interests: currentInterests });
  }

  isInterestSelected(interest: string): boolean {
    const currentInterests = this.formdata.get('interests')?.value || [];
    return currentInterests.includes(interest);
  }
}
