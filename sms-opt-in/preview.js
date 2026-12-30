(() => {
  const form = document.getElementById('booking-preview');
  if (!form) return;
  const receipt = document.getElementById('preview-receipt');
  form.addEventListener('submit', event => event.preventDefault());
  form.addEventListener('input', () => { receipt.hidden = true; });
  document.getElementById('preview-submit').addEventListener('click', () => {
    if (!form.reportValidity()) return;
    document.getElementById('preview-acknowledgement').textContent =
      document.getElementById('preview-sms').checked
        ? 'You opted in to Beauty Bliss appointment texts for this booking. Message frequency varies with your booking. Message and data rates may apply. Reply STOP to opt out or HELP for help.'
        : "SMS confirmations weren't requested.";
    receipt.hidden = false;
    document.getElementById('preview-receipt-heading').focus();
  });
})();
