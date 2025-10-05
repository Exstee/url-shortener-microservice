# 🔗 URL Shortener Microservice

[![Node.js Version](https://img.shields.io/badge/node.js-18.x+-green?logo=node.js)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/express.js-4.x-blue?logo=express)](https://expressjs.com/)
[![freeCodeCamp](https://img.shields.io/badge/freeCodeCamp-Project-yellow)](https://www.freecodecamp.org/)

A lightweight URL shortener microservice built with Node.js and Express. Transform long URLs into short, easy-to-share links.

## 🚀 Features

- **URL Shortening**: Convert long URLs into short numeric codes
- **Automatic Redirection**: Short links redirect to original destinations
- **URL Validation**: Ensures only valid, accessible URLs are shortened
- **Simple API**: Easy-to-use REST endpoints
- **Clean Interface**: User-friendly web interface for non-technical users

## 📋 Quick Start

### Prerequisites
- Node.js 18.x or higher
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/<your-username>/url-shortener.git

# Navigate to project directory
cd url-shortener

# Install dependencies
npm install

# Start the server
npm start
```

The application will be available at `http://localhost:3000`

## 🛠️ API Usage

### Shorten a URL

**Endpoint:** `POST /api/shorturl`

**Content-Type:** `application/x-www-form-urlencoded`

**Body:**
```
url=https://example.com
```

**Response:**
```json
{
  "original_url": "https://example.com",
  "short_url": 1
}
```

### Redirect to Original URL

**Endpoint:** `GET /api/shorturl/:id`

Visiting this endpoint will redirect you to the original URL.

**Example:** `GET /api/shorturl/1` → Redirects to `https://example.com`

## 🌐 Web Interface

Access the web interface at `http://localhost:3000` to:

- Shorten URLs through a simple form
- View your shortened URLs with clickable links
- See examples of how to use the service

## 🏗️ How It Works

1. **Submission**: User provides a URL through the web form or API
2. **Validation**: Server validates URL format and checks if domain exists
3. **Storage**: URL is stored with a unique numeric ID
4. **Redirection**: Short URL redirects to original destination

## 📁 Project Structure

```
url-shortener/
├── server.js          # Main server file with API routes
├── package.json       # Dependencies and scripts
├── .env.example       # Environment variables template
├── public/
│   └── index.html     # Frontend interface
└── README.md          # This file
```

## 🔧 Technical Details

- **Backend**: Node.js with Express.js
- **Validation**: Built-in URL validation + DNS lookup
- **Storage**: In-memory storage (resets on server restart)
- **Frontend**: Vanilla HTML, CSS, and JavaScript

## ✅ FreeCodeCamp Requirements

This project satisfies all certification requirements:

- [x] POST a URL to `/api/shorturl` and receive JSON response
- [x] Redirect from `/api/shorturl/:id` to original URL
- [x] Handle invalid URLs with error response
- [x] Validate URL format and domain existence

## 🚨 Limitations

- **In-memory storage**: URLs are lost when server restarts
- **No analytics**: No tracking of click statistics
- **Basic validation**: Limited to HTTP/HTTPS URLs

## 🛣️ Roadmap

Potential enhancements for production use:
- [ ] Database integration for persistent storage
- [ ] Custom short codes instead of numeric IDs
- [ ] Click analytics and statistics
- [ ] URL expiration dates
- [ ] User authentication and URL management

## 📄 License

This project is part of the freeCodeCamp curriculum and is for educational purposes.

## 🙏 Acknowledgments

Built as part of the [freeCodeCamp Back End Development and APIs Certification](https://www.freecodecamp.org/learn/back-end-development-and-apis/).
```
