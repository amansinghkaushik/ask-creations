// Limits for files sent with the contact form, shared by the form and api/send.js.
// Vercel refuses requests over 4.5 MB, and files grow by a third when sent as text, so 3 MB is the safe total.
export const MAX_FILES = 3
export const MAX_TOTAL_BYTES = 3 * 1024 * 1024
export const FILE_TYPES = ['pdf', 'doc', 'docx', 'ppt', 'pptx', 'jpg', 'jpeg', 'png', 'webp']

export const isAllowedFile = (name) => FILE_TYPES.includes(name.split('.').pop().toLowerCase()) && name.includes('.')

// Returns what is wrong with a list of { name, size }, or an empty string.
export function attachmentProblem(files) {
  if (files.length > MAX_FILES) return `Please attach up to ${MAX_FILES} files.`
  if (!files.every(({ name }) => isAllowedFile(name))) return 'Please attach a PDF, Word, PowerPoint, JPG, PNG or WebP file.'
  if (files.some(({ size }) => size === 0)) return 'One of your files is empty. Please choose it again.'
  if (files.reduce((total, { size }) => total + size, 0) > MAX_TOTAL_BYTES) {
    return 'Your files are over 3 MB in total. Please paste a link to them in your message instead.'
  }
  return ''
}
