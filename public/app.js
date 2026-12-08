const chatInput = document.getElementById('chat');
const toneSelect = document.getElementById('tone');
const languageSelect = document.getElementById('language');
const goButton = document.getElementById('go');
const statusBox = document.getElementById('status');
const resultsBox = document.getElementById('results');

goButton.addEventListener('click', async () => {
  const chat = chatInput.value.trim();
  resultsBox.innerHTML = '';
  statusBox.hidden = false;
  statusBox.className = 'status';

  if (!chat) {
    statusBox.textContent = 'Paste the chat first.';
    return;
  }

  goButton.disabled = true;
  goButton.textContent = 'Thinking...';
  statusBox.textContent = 'Writing your replies...';

  try {
    const response = await fetch('/api/suggest', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat,
        tone: toneSelect.value,
        language: languageSelect.value,
      }),
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || 'Something went wrong.');
    }

    statusBox.textContent =
      data.source === 'demo'
        ? 'Demo mode: no API key set, so these are sample replies.'
        : 'Here are your replies. Tap one to copy it.';
    if (data.source === 'demo') statusBox.classList.add('demo');

    (data.replies || []).forEach((reply) => {
      const card = document.createElement('div');
      card.className = 'reply-card';

      const text = document.createElement('p');
      text.textContent = reply;

      const copyBtn = document.createElement('button');
      copyBtn.className = 'copy-btn';
      copyBtn.textContent = 'Copy';
      copyBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(reply);
          copyBtn.textContent = 'Copied';
          copyBtn.classList.add('copied');
          setTimeout(() => {
            copyBtn.textContent = 'Copy';
            copyBtn.classList.remove('copied');
          }, 1500);
        } catch {
          copyBtn.textContent = 'Select text';
        }
      });

      card.appendChild(text);
      card.appendChild(copyBtn);
      resultsBox.appendChild(card);
    });
  } catch (err) {
    statusBox.textContent = err.message || 'Something went wrong. Try again.';
  } finally {
    goButton.disabled = false;
    goButton.textContent = 'Suggest replies';
  }
});
