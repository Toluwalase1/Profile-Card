const timeElement = document.querySelector('[data-testid="test-user-time"]');

function renderCurrentTime() {
  if (!timeElement) {
    return;
  }

  const now = Date.now();
  timeElement.textContent = String(now);
  timeElement.setAttribute('datetime', new Date(now).toISOString());
}

renderCurrentTime();                                                                                                                              
setInterval(renderCurrentTime, 1000);