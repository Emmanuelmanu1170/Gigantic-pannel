function submitOrder(event) {
  event.preventDefault();

  const platform = document.getElementById('platform').value;
  const service = document.getElementById('service').value;
  const quantity = document.getElementById('quantity').value;
  const link = document.getElementById('link').value;

  const message = `Hello Gigantic Digital Parnell,%0a%0aNew Order Details:%0aPlatform: ${platform}%0aService: ${service}%0aQuantity: ${quantity}%0aLink: ${link}%0a%0aThanks!`;
  const whatsappURL = `https://wa.me/233554263293?text=${message}`;

  window.open(whatsappURL, '_blank');
}