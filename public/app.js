const form = document.getElementById('translateForm');
const kannadaText = document.getElementById('kannadaText');
const translationOutput = document.getElementById('translationOutput');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const text = kannadaText.value.trim();
  if (!text) {
    translationOutput.textContent = 'Please enter Kannada text to translate.';
    return;
  }

  translationOutput.textContent = 'Translating...';
  await translateText(text);
});

async function translateText(text) {
  try {
    const response = await fetch('/api/translate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ text }),
    });

    if (!response.ok) {
      throw new Error('Translation failed.');
    }

    const data = await response.json();
    translationOutput.textContent = data.translation || 'No translation available.';
  } catch (error) {
    console.error(error);
    translationOutput.textContent = 'Unable to translate right now. Please try again.';
  }
}
