export type AuthFormData = {
  name: string;
  email: string;
  password: string;
  phone: string;
  city: string;
  country: string;
  acceptedTerms: boolean;
};

export type AuthErrors = {
  name?: string;
  email?: string;
  password?: string;
  phone?: string;
  city?: string;
  country?: string;
  acceptedTerms?: string;
};


const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


export const validateSignIn = (form: Partial<AuthFormData>): AuthErrors => {
  const errors: AuthErrors = {};

  if (!form.email?.trim()) {
    errors.email = 'Enter your email address.';
  } else if (!EMAIL_REGEX.test(form.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }
  
  if (!form.password) {
    errors.password = 'Enter your password.';
  }
  return errors;
};



export const validateStep1 = (form: Partial<AuthFormData>): AuthErrors => {
  const errors: AuthErrors = {};
  if (!form.name?.trim()) {
    errors.name = 'Enter your full name.';
  }

  if (!form.email?.trim()) {
    errors.email = 'Enter your email address.';
  } else if (!EMAIL_REGEX.test(form.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }

  if (!form.password) {
    errors.password = 'Create a password.';
  } else if (form.password.length < 8) {
    errors.password = 'Password must be at least 8 characters.';
  }

  return errors;
};


export const validateStep4 = (form: Partial<AuthFormData>): AuthErrors => {
  const errors: AuthErrors = {};
  if (!form.acceptedTerms) {
    errors.acceptedTerms = 'You must accept the terms and conditions to proceed.';
  }
  return errors;
};
