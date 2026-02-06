document.getElementById('contentForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const topic = document.getElementById('topic').value.trim();
  const type = document.getElementById('type').value;

  if (!topic || !type) {
    showError('Please fill in all fields.');
    return;
  }

  // Hide output and error, show loading
  document.getElementById('output').classList.add('hidden');
  document.getElementById('error').classList.add('hidden');
  document.getElementById('loading').classList.remove('hidden');

  try {
    const response = await fetch('http://localhost:3000/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ topic, type }),
    });

    const data = await response.json();

    if (response.ok) {
      document.getElementById('contentDisplay').textContent = data.content;
      document.getElementById('output').classList.remove('hidden');
    } else {
      showError(data.error || 'An error occurred.');
    }
  } catch (error) {
    showError('Failed to connect to the server. Make sure the server is running.');
  } finally {
    document.getElementById('loading').classList.add('hidden');
  }
});

function showError(message) {
  document.getElementById('errorMessage').textContent = message;
  document.getElementById('error').classList.remove('hidden');
  document.getElementById('output').classList.add('hidden');
}
