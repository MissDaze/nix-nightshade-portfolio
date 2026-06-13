import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
const PORT = process.env.PORT || 3001

app.use(express.json())
app.use(express.static(path.join(__dirname, 'client/dist')))

app.post('/api/contact', async (req, res) => {
  const { name, email, phone, query } = req.body

  if (!name?.trim() || !email?.trim() || !query?.trim()) {
    return res.status(400).json({ success: false, error: 'Name, email, and query are required.' })
  }

  const token = process.env.TELEGRAM_BOT_TOKEN
  const chatId = process.env.TELEGRAM_CHAT_ID

  if (!token || !chatId) {
    console.error('Telegram credentials not configured')
    return res.status(500).json({ success: false, error: 'Server configuration error.' })
  }

  const message = [
    'New enquiry via nixnightshade.com',
    '',
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone || 'Not provided'}`,
    '',
    'Query:',
    query,
  ].join('\n')

  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text: message }),
    })
    const data = await response.json()

    if (data.ok) {
      res.json({ success: true })
    } else {
      console.error('Telegram API error:', data)
      res.status(500).json({ success: false, error: 'Failed to send message.' })
    }
  } catch (err) {
    console.error('Telegram fetch error:', err)
    res.status(500).json({ success: false, error: 'Network error.' })
  }
})

app.get('/api/medium-articles', async (req, res) => {
  const rssUrl = process.env.MEDIUM_RSS_URL
  if (!rssUrl) {
    return res.json({ articles: [], configured: false })
  }

  try {
    const response = await fetch(
      `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}&count=6`
    )
    const data = await response.json()

    if (data.status === 'ok') {
      const articles = data.items.slice(0, 6).map(item => ({
        title: item.title,
        link: item.link,
        pubDate: item.pubDate,
        description: item.description
          ? item.description.replace(/<[^>]+>/g, '').slice(0, 200).trim() + '…'
          : '',
      }))
      res.json({ articles, configured: true })
    } else {
      res.json({ articles: [], configured: true, error: 'Feed unavailable' })
    }
  } catch (err) {
    console.error('Medium RSS fetch error:', err)
    res.json({ articles: [], configured: true, error: 'Fetch failed' })
  }
})

// React Router fallback — serve index.html for all non-API routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'client/dist', 'index.html'))
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
