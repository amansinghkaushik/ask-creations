import { Resend } from 'resend'
import { attachmentProblem, MAX_FILES } from '../src/data/attachments.js'

// The key lives only in Vercel's environment variables, never in the code.
const apiKey = process.env.RESEND_API_KEY || process.env.VITE_RESEND_API_KEY
const resend = apiKey ? new Resend(apiKey) : null

// Visitor input goes into an HTML email, so escape it first.
const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

const SEND_FAILED = 'Your message could not be sent. Please email aman@askcreations.studio instead.'
const MAX_LENGTH = { name: 100, email: 200, message: 5000 }

// Turns the files from the form into email attachments, or returns null if they are not in the expected shape.
function readFiles(files) {
  if (!Array.isArray(files) || files.length > MAX_FILES) return null
  const valid = files.every(
    (file) => typeof file?.name === 'string' && typeof file.content === 'string' && /^[A-Za-z0-9+/]+={0,2}$/.test(file.content),
  )
  if (!valid) return null
  return files.map(({ name, content }) => ({
    // Keep the ending, so a long name still opens in the right app.
    filename: name.replace(/[\p{Cc}\p{Cf}/\\:*?"<>|]/gu, '_').slice(-100),
    content,
  }))
}

// At most 5 messages per visitor every 10 minutes. Kept in memory, so it slows bots down rather than stopping them all.
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
const recent = new Map()

function isRateLimited(ip) {
  const now = Date.now()
  for (const [key, times] of recent) {
    if (now - times[times.length - 1] > WINDOW_MS) recent.delete(key)
  }
  const times = (recent.get(ip) || []).filter((time) => now - time < WINDOW_MS)
  if (times.length >= MAX_PER_WINDOW) return true
  recent.set(ip, [...times, now])
  return false
}

// Browsers send Origin with every form request; only this site's own pages may use the endpoint.
function isSameSite(req) {
  try {
    return new URL(req.headers.origin).host === req.headers.host
  } catch {
    return false
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    if (!isSameSite(req)) {
      return res.status(403).json({ error: 'Request not allowed' })
    }

    const { name, email, message, website, files = [] } = req.body || {}

    // The hidden "website" field is a spam trap: answer normally, send nothing.
    if (website) {
      return res.status(200).json({ success: true })
    }

    const fields = { name, email, message }
    if (Object.values(fields).some((value) => typeof value !== 'string' || !value.trim())) {
      return res.status(400).json({ error: 'Please fill in your name, email and message.' })
    }
    if (Object.entries(fields).some(([key, value]) => value.length > MAX_LENGTH[key])) {
      return res.status(400).json({ error: 'Your message is too long. Please shorten it and try again.' })
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Please check your email address.' })
    }

    const attachments = readFiles(files)
    if (!attachments) {
      return res.status(400).json({ error: 'Your files could not be read. Please attach them again.' })
    }
    const problem = attachmentProblem(attachments.map(({ filename, content }) => ({ name: filename, size: Buffer.byteLength(content, 'base64') })))
    if (problem) {
      return res.status(400).json({ error: problem })
    }

    const ip = req.headers['x-real-ip'] || String(req.headers['x-forwarded-for'] || 'unknown').split(',')[0].trim()
    if (isRateLimited(ip)) {
      return res.status(429).json({ error: 'Too many messages. Please try again in a few minutes.' })
    }

    if (!resend) {
      return res.status(500).json({ error: SEND_FAILED })
    }

    const safeName = escapeHtml(name)
    const safeEmail = escapeHtml(email)
    const safeMessage = escapeHtml(message)

    const htmlContent = `
      <div style="font-family: Arial, sans-serif; padding: 20px; color: #111; max-width: 600px; margin: 0 auto; border: 1px solid #eee; border-radius: 8px;">
        <h2 style="color: #FF3D3D; font-size: 24px; margin-bottom: 16px;">New Contact Form Message</h2>
        <p style="margin: 8px 0;"><strong>Name:</strong> ${safeName}</p>
        <p style="margin: 8px 0;"><strong>Email:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
        <p style="margin: 16px 0 8px 0;"><strong>Message:</strong></p>
        <div style="background: #f8f8f8; padding: 16px; border-left: 4px solid #FF3D3D; font-size: 15px; line-height: 1.5; border-radius: 4px;">
          ${safeMessage.replace(/\n/g, '<br/>')}
        </div>
        ${attachments.length ? `<p style="margin: 16px 0 0 0;"><strong>Attached:</strong> ${attachments.map(({ filename }) => escapeHtml(filename)).join(', ')}</p>` : ''}
      </div>
    `

    const { error } = await resend.emails.send({
      from: 'ASK Creations Website <website@askcreations.studio>',
      to: 'aman@askcreations.studio',
      subject: `New Inquiry from ${name.replace(/\s+/g, ' ').slice(0, 80)}`,
      html: htmlContent,
      replyTo: email,
      ...(attachments.length && { attachments }),
    })

    if (error) {
      console.error('Resend error:', error)
      return res.status(502).json({ error: SEND_FAILED })
    }

    return res.status(200).json({ success: true })
  } catch (err) {
    console.error('Contact form error:', err)
    return res.status(500).json({ error: SEND_FAILED })
  }
}
