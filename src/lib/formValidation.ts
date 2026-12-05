export type FieldErrors<T extends string> = Partial<Record<T, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_ALLOWED_CHARS_REGEX = /^[+\d\s()-]+$/;

export function validateRequiredText(
  value: string,
  label: string,
  minLength = 2,
  maxLength = 120
): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) {
    return `${label} is required.`;
  }
  if (trimmed.length < minLength) {
    return `${label} must be at least ${minLength} characters.`;
  }
  if (trimmed.length > maxLength) {
    return `${label} must be ${maxLength} characters or fewer.`;
  }
  return undefined;
}

export function validateEmail(value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) {
    return "Email address is required.";
  }
  if (!EMAIL_REGEX.test(trimmed)) {
    return "Please enter a valid email address (e.g., name@company.com).";
  }
  return undefined;
}

export function validatePhone(value: string, required: boolean): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) {
    return required ? "Phone number is required." : undefined;
  }
  if (!PHONE_ALLOWED_CHARS_REGEX.test(trimmed)) {
    return "Phone number can only contain digits, spaces, +, -, and parentheses.";
  }
  const digitCount = trimmed.replace(/\D/g, "").length;
  if (digitCount < 7 || digitCount > 15) {
    return "Please enter a valid phone number (7 to 15 digits).";
  }
  return undefined;
}

export function validateQuantity(value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) {
    return "Quantity is required.";
  }
  if (!/^\d+$/.test(trimmed)) {
    return "Quantity must be a whole number.";
  }
  const num = Number(trimmed);
  if (num < 1 || num > 10000) {
    return "Quantity must be between 1 and 10,000 units.";
  }
  return undefined;
}

export function validateOptionalText(
  value: string,
  label: string,
  maxLength = 1000
): string | undefined {
  if (value.trim().length > maxLength) {
    return `${label} must be ${maxLength} characters or fewer.`;
  }
  return undefined;
}

export type ContactField = "fullName" | "company" | "email" | "phone" | "subject" | "message";

export interface ContactFormState {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export function validateContactForm(data: ContactFormState): FieldErrors<ContactField> {
  const errors: FieldErrors<ContactField> = {};
  const fullNameErr = validateRequiredText(data.fullName, "Full Name", 2, 100);
  if (fullNameErr) errors.fullName = fullNameErr;

  const companyErr = validateRequiredText(data.company, "Company / Organization", 2, 120);
  if (companyErr) errors.company = companyErr;

  const emailErr = validateEmail(data.email);
  if (emailErr) errors.email = emailErr;

  const phoneErr = validatePhone(data.phone, false);
  if (phoneErr) errors.phone = phoneErr;

  const subjectErr = validateRequiredText(data.subject, "Product / Service Inquiry", 2, 120);
  if (subjectErr) errors.subject = subjectErr;

  const msgErr = validateRequiredText(data.message, "Requirement Details", 10, 1500);
  if (msgErr) errors.message = msgErr;

  return errors;
}

export type RfqField =
  | "selectedItem"
  | "rating"
  | "voltageClass"
  | "windingMaterial"
  | "quantity"
  | "company"
  | "contactName"
  | "email"
  | "phone"
  | "notes";

export interface RfqFormState {
  selectedItem: string;
  rating: string;
  voltageClass: string;
  windingMaterial: string;
  quantity: string;
  company: string;
  contactName: string;
  email: string;
  phone: string;
  notes: string;
}

export function validateRfqForm(data: RfqFormState): FieldErrors<RfqField> {
  const errors: FieldErrors<RfqField> = {};

  const itemErr = validateRequiredText(data.selectedItem, "Product or Service", 2, 100);
  if (itemErr) errors.selectedItem = itemErr;

  const ratingErr = validateRequiredText(data.rating, "Capacity / Current Rating", 2, 80);
  if (ratingErr) errors.rating = ratingErr;

  const voltageErr = validateRequiredText(data.voltageClass, "Voltage Class / Operational Voltage", 2, 80);
  if (voltageErr) errors.voltageClass = voltageErr;

  const windingErr = validateOptionalText(data.windingMaterial, "Winding / Protection Preference", 100);
  if (windingErr) errors.windingMaterial = windingErr;

  const qtyErr = validateQuantity(data.quantity);
  if (qtyErr) errors.quantity = qtyErr;

  const companyErr = validateRequiredText(data.company, "Company / Organization", 2, 120);
  if (companyErr) errors.company = companyErr;

  const contactErr = validateRequiredText(data.contactName, "Contact Name", 2, 100);
  if (contactErr) errors.contactName = contactErr;

  const emailErr = validateEmail(data.email);
  if (emailErr) errors.email = emailErr;

  const phoneErr = validatePhone(data.phone, true);
  if (phoneErr) errors.phone = phoneErr;

  const notesErr = validateOptionalText(data.notes, "Additional Technical Requirements", 1500);
  if (notesErr) errors.notes = notesErr;

  return errors;
}
