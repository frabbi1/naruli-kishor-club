import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data.service';
import { JoinRequest } from '../../models/join-request.model';
import { JoinPageContent } from '../../models/page-content.model';
import { InputComponent, TextareaComponent, ButtonComponent, CardComponent } from '../../ui-core';
import { WhatToExpectComponent } from './what-to-expect.component';
import { VALIDATION_CONSTANTS } from '../../core';

@Component({
  selector: 'app-join',
  imports: [FormsModule, InputComponent, TextareaComponent, ButtonComponent, CardComponent, WhatToExpectComponent],
  templateUrl: './join.component.html',
  styleUrls: []
})
export class JoinComponent implements OnInit {
  private dataService = inject(DataService);
  
  pageContent: JoinPageContent | null = null;
  formData: JoinRequest = {
    name: '',
    nameBengali: '',
    contactNumber: '',
    email: '',
    address: '',
    addressBengali: '',
    reason: '',
    reasonBengali: ''
  };

  submitted = false;
  isSubmitting = false;
  errorMessage = '';
  errors: { [key: string]: string } = {};

  ngOnInit(): void {
    this.dataService.getPageContent().subscribe(content => {
      this.pageContent = content.join || null;
    });
  }

  validateForm(): boolean {
    this.errors = {};
    this.errorMessage = '';

    if (!this.formData.name.trim()) {
      this.errors[VALIDATION_CONSTANTS.FIELD_NAMES.NAME] = VALIDATION_CONSTANTS.ERROR_MESSAGES.NAME_REQUIRED;
    }

    if (!this.formData.contactNumber.trim()) {
      this.errors[VALIDATION_CONSTANTS.FIELD_NAMES.CONTACT_NUMBER] = VALIDATION_CONSTANTS.ERROR_MESSAGES.CONTACT_REQUIRED;
    }

    if (!this.formData.address.trim()) {
      this.errors[VALIDATION_CONSTANTS.FIELD_NAMES.ADDRESS] = VALIDATION_CONSTANTS.ERROR_MESSAGES.ADDRESS_REQUIRED;
    }

    if (!this.formData.reason.trim()) {
      this.errors[VALIDATION_CONSTANTS.FIELD_NAMES.REASON] = VALIDATION_CONSTANTS.ERROR_MESSAGES.REASON_REQUIRED;
    }

    return Object.keys(this.errors).length === 0;
  }

  getFieldError(field: string): string {
    return this.errors[field] || '';
  }

  onSubmit(): void {
    if (!this.validateForm()) {
      this.errorMessage = VALIDATION_CONSTANTS.ERROR_MESSAGES.FORM_INCOMPLETE;
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';

    this.dataService.submitJoinRequest(this.formData).subscribe({
      next: () => {
        this.submitted = true;
        this.isSubmitting = false;
      },
      error: (error) => {
        this.errorMessage = VALIDATION_CONSTANTS.ERROR_MESSAGES.SUBMISSION_ERROR;
        this.isSubmitting = false;
        console.error('Submit error:', error);
      }
    });
  }

  resetForm(): void {
    this.formData = {
      name: '',
      nameBengali: '',
      contactNumber: '',
      email: '',
      address: '',
      addressBengali: '',
      reason: '',
      reasonBengali: ''
    };
    this.submitted = false;
    this.errors = {};
    this.errorMessage = '';
  }
}

