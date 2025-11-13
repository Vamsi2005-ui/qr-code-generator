const generateBtn = document.getElementById('generateBtn');
const qrText = document.getElementById('qrText');
const qrImage = document.getElementById('qrImage');

generateBtn.addEventListener('click', () => {
  const text = qrText.value.trim();

  if (!text) {
    alert('Please enter some text or a URL!');
    return;
  }

  QRCode.toDataURL(text, { width: 200, margin: 2 }, (err, url) => {
    if (err) {
      console.error(err);
      return;
    }
    qrImage.src = url;
  });
});
