const EMAIL_PATTERN = /^\S+@\S+\.\S+$/

export function isLeadFormValid(formData) {
  return Boolean(formData.get('name') && EMAIL_PATTERN.test(formData.get('email')))
}
