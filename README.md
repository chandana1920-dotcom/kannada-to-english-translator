# Kannada to English Translator

A simple full-stack web app that translates Kannada text into English using Google Translate API.

## Features

- Kannada text input
- English translation output using Google Translate
- Express API endpoint
- Static frontend with HTML/CSS/JavaScript
- Fallback to local dictionary if API is unavailable

## Getting started

1. Install dependencies:

```bash
npm install
```

2. Run the app:

```bash
npm start
```

3. Open the app in your browser:

```bash
http://localhost:3000
```

## How it works

The app now uses the Google Translate API through the `translate` npm package to provide accurate, context-aware translations similar to Google Translate. It handles:

- Full sentence translation with proper grammar
- Complex phrases and idiomatic expressions
- Kannada script recognition and conversion
- Fallback to local dictionary for basic translations if the API is unavailable

## Project structure

- `server.js` - Express backend with Google Translate API integration
- `public/index.html` - Frontend page
- `public/styles.css` - App styling
- `public/app.js` - Browser logic for translation requests

## API Usage

The app uses Google Translate's free tier. For production use with high traffic, consider:

- Getting a Google Cloud Translation API key for higher limits
- Using alternative translation services
- Implementing rate limiting and caching

## Extend the translator

You can modify the fallback dictionaries in `server.js` for offline functionality, or integrate with other translation APIs for different language pairs.
