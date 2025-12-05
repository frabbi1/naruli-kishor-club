export const VALIDATION_CONSTANTS = {
  ERROR_MESSAGES: {
    NAME_REQUIRED: 'Full name is required',
    CONTACT_REQUIRED: 'Contact number is required',
    ADDRESS_REQUIRED: 'Address is required',
    REASON_REQUIRED: 'Please tell us why you want to join',
    FORM_INCOMPLETE: 'Please fill in all required fields',
    SUBMISSION_ERROR: 'An error occurred. Please try again.'
  },
  FIELD_NAMES: {
    NAME: 'name',
    CONTACT_NUMBER: 'contactNumber',
    ADDRESS: 'address',
    REASON: 'reason'
  }
} as const;

