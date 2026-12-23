document.querySelector('form').addEventListener('submit', event => {
  event.preventDefault();
  event.currentTarget.reset();
  document.querySelector('output').textContent = 'Valid sample. Fields cleared.';
});
