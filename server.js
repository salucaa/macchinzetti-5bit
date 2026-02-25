import express from 'express'
import cors from 'cors'
import { config } from 'dotenv'
import { Resend } from 'resend'

config()

const app = express()
const resend = new Resend(process.env.RESEND_API_KEY)

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@example.com'
const FROM_EMAIL = process.env.FROM_EMAIL || 'noreply@example.com'

app.use(cors({ origin: 'http://localhost:5173' }))
app.use(express.json())

app.post('/api/send-email', async (req, res) => {
  const { nome, email, classe, richiestaProdotto, messaggio } = req.body

  if (!nome || !email || !classe || !richiestaProdotto || !messaggio) {
    return res.status(400).json({ error: 'Tutti i campi sono obbligatori.' })
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Indirizzo email non valido.' })
  }

  const messaggioSanitizzato = messaggio
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\n/g, '<br>')

  try {
    // Email all'admin con tutti i dettagli
    await resend.emails.send({
      from: FROM_EMAIL,
      to: ADMIN_EMAIL,
      subject: `[School4Life] Nuovo messaggio da ${nome} — ${classe}`,
      html: `<!DOCTYPE html>
<html lang="it">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background-color:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f1f5f9;padding:32px 16px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">

        <!-- Header -->
        <tr><td style="background:linear-gradient(135deg,#0a0a1a 0%,#1a1a3e 100%);border-radius:16px 16px 0 0;padding:32px 40px;text-align:center;">
          <p style="margin:0 0 4px;font-size:13px;color:#f0c000;letter-spacing:3px;text-transform:uppercase;font-weight:600;">School4Life</p>
          <h1 style="margin:0;font-size:22px;color:#ffffff;font-weight:700;">📬 Nuovo messaggio ricevuto</h1>
          <p style="margin:8px 0 0;font-size:13px;color:rgba(255,255,255,0.5);">Inviato tramite il form di contatto</p>
        </td></tr>

        <!-- Badge notifica -->
        <tr><td style="background:#0071ff;padding:12px 40px;text-align:center;">
          <p style="margin:0;font-size:13px;color:#ffffff;font-weight:600;">
            ⚡ Richiesta da <strong>${nome}</strong> &nbsp;·&nbsp; Classe <strong>${classe}</strong>
          </p>
        </td></tr>

        <!-- Body -->
        <tr><td style="background:#ffffff;padding:36px 40px;">

          <!-- Info cards -->
          <p style="margin:0 0 16px;font-size:12px;color:#94a3b8;text-transform:uppercase;letter-spacing:2px;font-weight:700;">Dettagli mittente</p>
          <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:28px;">
            <tr>
              <td width="50%" style="padding:0 8px 8px 0;vertical-align:top;">
                <table width="100%" cellpadding="0" cellspacing="0" style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:14px 16px;">
                  <tr><td><p style="margin:0 0 2px;font-size:11px;color:#94a3b8;text-transform:uppercase;letter-spacing:1px;">Nome</p><p style="margin:0;font-size:15px;color:#1e293b;font-weight:600;">${nome}</p></td></tr>
                </table>
              </td>
              <td width="50%" style="padding:0 0 8px 8px;vertical-align:top;">
                <table width="100%" cellpadding="0" cellspacing="0" style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:14px 16px;">
                  <tr><td><p style="margin:0 0 2px;font-size:11px;color:#94a3b8;text-transform:uppercase;letter-spacing:1px;">Classe</p><p style="margin:0;font-size:15px;color:#1e293b;font-weight:600;">${classe}</p></td></tr>
                </table>
              </td>
            </tr>
            <tr>
              <td width="50%" style="padding:0 8px 0 0;vertical-align:top;">
                <table width="100%" cellpadding="0" cellspacing="0" style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:14px 16px;">
                  <tr><td><p style="margin:0 0 2px;font-size:11px;color:#94a3b8;text-transform:uppercase;letter-spacing:1px;">Email</p><p style="margin:0;font-size:15px;color:#0071ff;font-weight:600;">${email}</p></td></tr>
                </table>
              </td>
              <td width="50%" style="padding:0 0 0 8px;vertical-align:top;">
                <table width="100%" cellpadding="0" cellspacing="0" style="background:#fff7ed;border:1px solid #fed7aa;border-radius:10px;padding:14px 16px;">
                  <tr><td><p style="margin:0 0 2px;font-size:11px;color:#f97316;text-transform:uppercase;letter-spacing:1px;">Prodotto richiesto</p><p style="margin:0;font-size:15px;color:#1e293b;font-weight:600;">${richiestaProdotto}</p></td></tr>
                </table>
              </td>
            </tr>
          </table>

          <!-- Messaggio -->
          <p style="margin:0 0 12px;font-size:12px;color:#94a3b8;text-transform:uppercase;letter-spacing:2px;font-weight:700;">Messaggio</p>
          <table width="100%" cellpadding="0" cellspacing="0">
            <tr><td style="background:#f8fafc;border-left:4px solid #0071ff;border-radius:0 10px 10px 0;padding:20px 24px;">
              <p style="margin:0;font-size:15px;color:#334155;line-height:1.7;">${messaggioSanitizzato}</p>
            </td></tr>
          </table>

          <!-- Reply button -->
          <table width="100%" cellpadding="0" cellspacing="0" style="margin-top:28px;">
            <tr><td align="center">
              <a href="mailto:${email}" style="display:inline-block;background:#0071ff;color:#ffffff;font-weight:700;font-size:14px;text-decoration:none;padding:14px 32px;border-radius:10px;letter-spacing:0.5px;">Rispondi a ${nome}</a>
            </td></tr>
          </table>

        </td></tr>

        <!-- Footer -->
        <tr><td style="background:#f8fafc;border-top:1px solid #e2e8f0;border-radius:0 0 16px 16px;padding:20px 40px;text-align:center;">
          <p style="margin:0;font-size:12px;color:#94a3b8;">Questo messaggio è stato inviato automaticamente da <strong>School4Life</strong> · Non rispondere direttamente a questa email.</p>
        </td></tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`,
    })

    // Email di conferma allo studente
    await resend.emails.send({
      from: FROM_EMAIL,
      to: email,
      subject: 'Abbiamo ricevuto il tuo messaggio — School4Life',
      html: `<!DOCTYPE html>
<html lang="it">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background-color:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f1f5f9;padding:32px 16px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">

        <!-- Header -->
        <tr><td style="background:linear-gradient(135deg,#0a0a1a 0%,#1a1a3e 100%);border-radius:16px 16px 0 0;padding:40px 40px 32px;text-align:center;">
          <p style="margin:0 0 16px;font-size:13px;color:#f0c000;letter-spacing:3px;text-transform:uppercase;font-weight:600;">School4Life</p>
          <table cellpadding="0" cellspacing="0" style="margin:0 auto 20px;">
            <tr><td style="background:rgba(0,209,102,0.15);border:2px solid rgba(0,209,102,0.4);border-radius:50%;width:64px;height:64px;text-align:center;vertical-align:middle;">
              <span style="font-size:32px;line-height:64px;">✓</span>
            </td></tr>
          </table>
          <h1 style="margin:0 0 8px;font-size:24px;color:#ffffff;font-weight:700;">Messaggio ricevuto!</h1>
          <p style="margin:0;font-size:15px;color:rgba(255,255,255,0.6);">Ciao <strong style="color:#ffffff;">${nome}</strong>, ti risponderemo il prima possibile.</p>
        </td></tr>

        <!-- Striscia verde successo -->
        <tr><td style="background:#00c853;padding:10px 40px;text-align:center;">
          <p style="margin:0;font-size:13px;color:#ffffff;font-weight:600;">Il tuo messaggio è stato inviato correttamente 🎉</p>
        </td></tr>

        <!-- Body -->
        <tr><td style="background:#ffffff;padding:36px 40px;">

          <p style="margin:0 0 24px;font-size:15px;color:#475569;line-height:1.6;">Abbiamo ricevuto la tua richiesta e la elaboreremo al più presto. Controlla questa casella email per la nostra risposta.</p>

          <!-- Riepilogo -->
          <p style="margin:0 0 14px;font-size:12px;color:#94a3b8;text-transform:uppercase;letter-spacing:2px;font-weight:700;">Riepilogo della tua richiesta</p>
          <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:28px;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">
            <tr style="background:#f8fafc;">
              <td width="40%" style="padding:14px 18px;font-size:13px;color:#64748b;font-weight:600;border-bottom:1px solid #e2e8f0;">Classe</td>
              <td width="60%" style="padding:14px 18px;font-size:14px;color:#1e293b;font-weight:700;border-bottom:1px solid #e2e8f0;">${classe}</td>
            </tr>
            <tr>
              <td style="padding:14px 18px;font-size:13px;color:#64748b;font-weight:600;">Prodotto richiesto</td>
              <td style="padding:14px 18px;font-size:14px;color:#1e293b;font-weight:700;">${richiestaProdotto}</td>
            </tr>
          </table>

          <!-- Messaggio inviato -->
          <p style="margin:0 0 12px;font-size:12px;color:#94a3b8;text-transform:uppercase;letter-spacing:2px;font-weight:700;">Il tuo messaggio</p>
          <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:32px;">
            <tr><td style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:18px 20px;">
              <p style="margin:0;font-size:14px;color:#475569;line-height:1.7;font-style:italic;">"${messaggioSanitizzato}"</p>
            </td></tr>
          </table>

          <!-- Info contatto -->
          <table width="100%" cellpadding="0" cellspacing="0" style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:10px;padding:16px 20px;">
            <tr>
              <td style="font-size:13px;color:#1d4ed8;line-height:1.6;">
                Puoi anche contattarci direttamente:<br>
                📧 <a href="mailto:school4lifes4l@gmail.com" style="color:#1d4ed8;font-weight:600;">school4lifes4l@gmail.com</a> &nbsp;·&nbsp;
                📞 <a href="tel:+393921400064" style="color:#1d4ed8;font-weight:600;">+39 392 140 0064</a>
              </td>
            </tr>
          </table>

        </td></tr>

        <!-- Footer -->
        <tr><td style="background:#f8fafc;border-top:1px solid #e2e8f0;border-radius:0 0 16px 16px;padding:24px 40px;text-align:center;">
          <p style="margin:0 0 6px;font-size:13px;color:#1e293b;font-weight:700;">School4Life</p>
          <p style="margin:0;font-size:12px;color:#94a3b8;">Hai ricevuto questa email perché hai compilato il nostro form di contatto.<br>Se non sei stato tu, ignora questa email.</p>
        </td></tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`,
    })

    res.json({ success: true })
  } catch (err) {
    console.error('Errore invio email:', err)
    res.status(500).json({ error: "Errore durante l'invio dell'email. Riprova più tardi." })
  }
})

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Server API in ascolto su http://localhost:${PORT}`)
})
