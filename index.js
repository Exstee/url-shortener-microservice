require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const dns = require('dns');
const app = express();

const urls = []; // In-memory store: [{ original_url, short_url }]

// Middleware
app.use(cors());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static('public'));

// Serve HTML page
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/views/index.html');
});

// POST endpoint for shortening URLs
app.post('/api/shorturl', (req, res) => {
  const url = req.body.url;

  try {
    const validUrl = new URL(url);

    // Check DNS to verify if the host exists
    dns.lookup(validUrl.hostname, (err) => {
      if (err) return res.json({ error: 'invalid url' });

      const existing = urls.find((entry) => entry.original_url === url);
      if (existing) {
        return res.json(existing);
      }

      const short_url = urls.length + 1;
      const entry = { original_url: url, short_url };
      urls.push(entry);

      res.json(entry);
    });
  } catch (e) {
    return res.json({ error: 'invalid url' });
  }
});

// Redirect endpoint
app.get('/api/shorturl/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const entry = urls.find((entry) => entry.short_url === id);

  if (entry) {
    return res.redirect(entry.original_url);
  } else {
    return res.json({ error: 'No short URL found for given input' });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
