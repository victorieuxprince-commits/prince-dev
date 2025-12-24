const express = require('express')
const cors = require('cors')
const path = require('path')
const dotenv = require('dotenv')
const nodemailer = require('nodemailer')

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())

// Health check
app.get('/api/health', (_req, res) => {`
  res.json({ status: 'ok' })
})

app.post('/api/send-cv', async (req, res) => {
  try {
    const { toEmail } = req.body || {}
    if (!toEmail) {
      return res.status(400).send('Paramètre toEmail manquant')
    }

    const smtpHost = process.env.SMTP_HOST
    const smtpPort = parseInt(process.env.SMTP_PORT || '587', 10)
    const smtpUser = process.env.SMTP_USER
    const smtpPass = process.env.SMTP_PASS
    const fromEmail = process.env.FROM_EMAIL || smtpUser

    if (!smtpHost || !smtpUser || !smtpPass) {
      return res.status(500).send('Configuration SMTP manquante (SMTP_HOST, SMTP_USER, SMTP_PASS)')
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: { user: smtpUser, pass: smtpPass }
    })

    const cvPath = path.join(__dirname, '..', 'public', 'resume.pdf')

    await transporter.sendMail({
      from: fromEmail,
      to: toEmail,
      subject: 'CV de Prince BONGO - Développeur Fullstack',
      text: `Bonjour,\n\nVous trouverez ci-joint mon CV au format PDF.\n\nCordialement,\nPrince BONGO`,
      attachments: [
        {
          filename: 'CV_Prince_BONGO_Développeur_Fullstack.pdf',
          path: cvPath,
          contentType: 'application/pdf'
        }
      ]
    })

    res.json({ ok: true })
  } catch (err) {
    console.error(err)
    res.status(500).send('Erreur lors de l\'envoi de l\'email')
  }
})

const port = process.env.PORT || 3001
app.listen(port, () => {
  console.log(`Email server listening on http://localhost:${port}`)
})










