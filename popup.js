  document.addEventListener('DOMContentLoaded', async () => {
  const urlDiv = document.getElementById('url');
  const responseDiv = document.getElementById('response');
  const verifyBtn = document.getElementById('verifyBtn');


  // Get the current tab's URL
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    const currentUrl = tab.url || 'No URL found';
    urlDiv.textContent = `Current URL: ${currentUrl}`;

    // Handle button click to send POST request
    verifyBtn.addEventListener('click', async () => {
      responseDiv.textContent = 'Sending request...';

      try {
        const response = await fetch('https://undealt-hagiographic-larry.ngrok-free.dev/api/verify?Content-Type=application/json', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            videoURL: currentUrl
          })
        });

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        responseDiv.textContent = JSON.stringify(data, null, 2);
      } catch (error) {
        responseDiv.textContent = `Error: ${error.message}`;
      }
    });
  } catch (error) {
    urlDiv.textContent = `Error getting URL: ${error.message}`;
  }
});