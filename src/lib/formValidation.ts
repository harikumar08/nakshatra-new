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
