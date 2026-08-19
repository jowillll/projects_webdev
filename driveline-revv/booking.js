const form = document.getElementById('bookingForm');
const dateInput = document.getElementById('date');
const timeSelect = document.getElementById('time');
const modal = document.getElementById('confirmationModal');
const closeModal = document.getElementById('closeModal');
const whatsappLink = document.getElementById('whatsappLink');
const confirmationSummary = document.getElementById('confirmationSummary');
const copyButton = document.getElementById('copyBooking');
let currentMessage = '';

function localISODate(date = new Date()) {
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60000).toISOString().slice(0,10);
}

dateInput.min = localISODate();
dateInput.value = localISODate();

for (let minutes = 0; minutes < 24 * 60; minutes += 30) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  const display = `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}`;
  const option = document.createElement('option');
  option.value = display;
  option.textContent = display;
  timeSelect.appendChild(option);
}

const now = new Date();
const rounded = Math.ceil((now.getHours() * 60 + now.getMinutes() + 30) / 30) * 30 % (24 * 60);
timeSelect.value = `${String(Math.floor(rounded/60)).padStart(2,'0')}:${String(rounded%60).padStart(2,'0')}`;

function updatePackages() {
  document.querySelectorAll('.package-card').forEach(card => {
    const radio = card.querySelector('input');
    card.classList.toggle('selected', radio.checked);
  });
}
document.querySelectorAll('input[name="package"]').forEach(input => input.addEventListener('change', updatePackages));

function safe(v){ return (v || '').trim(); }

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const booking = {
    id: `DN-${Date.now().toString().slice(-6)}`,
    package: safe(data.get('package')),
    date: safe(data.get('date')),
    time: safe(data.get('time')),
    name: safe(data.get('name')),
    plate: safe(data.get('plate')).toUpperCase(),
    phone: safe(data.get('phone')),
    vehicle: safe(data.get('vehicle')) || 'Not specified'
  };

  localStorage.setItem('dayNightWashBooking', JSON.stringify(booking));

  currentMessage = `Hi Driveline, I'd like to plan a wash at REVV.\n\nBooking ref: ${booking.id}\nName: ${booking.name}\nVehicle plate: ${booking.plate}\nVehicle: ${booking.vehicle}\nWash: ${booking.package}\nPreferred arrival: ${booking.date}, ${booking.time}\nContact: ${booking.phone}\n\nPlease let me know if there is anything I should note before arriving. Thank you!`;

  const rows = [
    ['Reference', booking.id],
    ['Wash', booking.package],
    ['Arrival', `${booking.date} · ${booking.time}`],
    ['Vehicle', `${booking.plate} · ${booking.vehicle}`],
    ['Driver', booking.name]
  ];
  confirmationSummary.innerHTML = rows.map(([k,v]) => `<div><span>${k}</span><strong>${v}</strong></div>`).join('');
  whatsappLink.href = `https://wa.me/6580903726?text=${encodeURIComponent(currentMessage)}`;
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
});

function hideModal(){ modal.hidden = true; document.body.style.overflow = ''; }
closeModal.addEventListener('click', hideModal);
modal.addEventListener('click', e => { if (e.target === modal) hideModal(); });
window.addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) hideModal(); });
copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(currentMessage);
    copyButton.textContent = 'Copied ✓';
    setTimeout(() => copyButton.textContent = 'Copy booking details', 1800);
  } catch {
    copyButton.textContent = 'Copy manually from WhatsApp';
  }
});
