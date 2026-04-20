const express = require('express');
const path = require('path');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Fallback dictionaries for basic translations
const phraseDictionary = {
  'ನಮಸ್ಕಾರ': 'Hello',
  'ಹೇಗಿದ್ದೀಯಾ': 'How are you?',
  'ಧನ್ಯವಾದಗಳು': 'Thank you',
  'ದಯವಿಟ್ಟು': 'Please',
  'ನನಗೆ ಸಹಾಯ ಬೇಕು': 'I need help',
  'ನಾನು ಕನ್ನಡ ಮಾತನಾಡುತ್ತೇನೆ': 'I speak Kannada',
  'ನೀವು ಹೇಗಿದ್ದೀರಿ': 'How are you?',
  'ನಿಮ್ಮ ಹೆಸರು ಏನು': 'What is your name?',
  'ನನ್ನ ಹೆಸರು': 'My name is',
  'ಶುಭ ರಾತ್ರಿ': 'Good night',
  'ಶುಭೋದಯ': 'Good morning',
  'ಶುಭ ಸಂಜೆ': 'Good evening',
  'ನಾನು ಚೆನ್ನಾಗಿದ್ದೇನೆ': 'I am fine',
  'ನಾನು ಇದನ್ನು ಇಷ್ಟಪಡುತ್ತೇನೆ': 'I like this'
};

function normalizeText(text) {
  return text.trim().replace(/\s+/g, ' ');
}

async function translateText(input) {
  const normalized = normalizeText(input);
  if (!normalized) return '';

  try {
    // Use MyMemory Translate API for translation
    const response = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(normalized)}&langpair=kn|en`);

    if (!response.ok) {
      throw new Error('MyMemory API error');
    }

    const data = await response.json();
    return data.responseData.translatedText;
  } catch (error) {
    console.error('Translation error:', error);
    // Fallback to dictionary-based translation if API fails
    if (phraseDictionary[normalized]) {
      return phraseDictionary[normalized];
    }
    return 'Translation service temporarily unavailable. Please try again later.';
  }
}

app.post('/api/translate', async (req, res) => {
  const { text } = req.body;
  if (typeof text !== 'string') {
    return res.status(400).json({ error: 'Invalid request body. Expected { text: string }.' });
  }

  try {
    const translation = await translateText(text);
    res.json({ original: text, translation });
  } catch (error) {
    console.error('Translation API error:', error);
    res.status(500).json({ error: 'Translation service temporarily unavailable.' });
  }
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(port, () => {
  console.log(`Kannada-English translator running on http://localhost:${port}`);
});
