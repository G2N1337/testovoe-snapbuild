const EMAIL_PATTERN = /^\S+@\S+\.\S+$/

export function isLeadFormValid(formData: FormData) {
  const name = formData.get('name')
  const email = formData.get('email')

  return typeof name === 'string' && name.trim().length > 0
    && typeof email === 'string' && EMAIL_PATTERN.test(email)
}
