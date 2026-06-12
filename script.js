const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
const chatbot = document.getElementById('chatbot');
const closeChat = document.getElementById('closeChat');
const leadForm = document.getElementById('leadForm');
const formResult = document.getElementById('formResult');
const playVideo = document.getElementById('playVideo');
const videoModal = document.getElementById('videoModal');
const closeVideoModal = document.getElementById('closeVideoModal');
const minimizeVideo = document.getElementById('minimizeVideo');
const floatingVideo = document.getElementById('floatingVideo');
const whatsappInfo = 'https://chat.whatsapp.com/HelA1FynrLhLWORpuvw5wO?s=sw&p=i&ilr=1';
const whatsappAcademia = 'https://chat.whatsapp.com/JFOYPe0Yi8QGyKgT1nrt4G?s=sw&p=i&ilr=1';

if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
}

document.querySelectorAll('[data-open-chat]').forEach((button) => {
  button.addEventListener('click', () => chatbot?.classList.add('open'));
});

closeChat?.addEventListener('click', () => chatbot.classList.remove('open'));

document.querySelectorAll('[data-course]').forEach((button) => {
  button.addEventListener('click', () => {
    chatbot?.classList.add('open');
    const select = leadForm?.querySelector('select[name="curso"]');
    if (!select) return;
    const level = button.dataset.course;
    [...select.options].forEach((option) => {
      option.selected = option.textContent.includes(level);
    });
  });
});

leadForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(leadForm).entries());
  const lead = {
    ...data,
    fecha: new Date().toLocaleString('es-CL'),
    origen: 'Sitio Web Cursos Academia Inmobiliaria IA'
  };
  const leads = JSON.parse(localStorage.getItem('academiaInmobiliariaIALeads') || '[]');
  leads.push(lead);
  localStorage.setItem('academiaInmobiliariaIALeads', JSON.stringify(leads));

  formResult.hidden = false;
  formResult.textContent = 'Datos recibidos. Ahora serás dirigido al WhatsApp de Agente Academia Inmobiliaria IA.';

  setTimeout(() => {
    window.open(whatsappAcademia, '_blank', 'noopener');
  }, 700);
});

playVideo?.addEventListener('click', () => videoModal?.classList.add('open'));
closeVideoModal?.addEventListener('click', () => videoModal?.classList.remove('open'));
videoModal?.addEventListener('click', (event) => {
  if (event.target === videoModal) videoModal.classList.remove('open');
});
minimizeVideo?.addEventListener('click', () => {
  if (floatingVideo) floatingVideo.style.display = 'none';
});

let slideIndex = 0;
const slides = [...document.querySelectorAll('.commercial-slide')];
setInterval(() => {
  if (!slides.length) return;
  slides[slideIndex].classList.remove('active');
  slideIndex = (slideIndex + 1) % slides.length;
  slides[slideIndex].classList.add('active');
}, 3200);

// Botón de ayuda rápida: muestra automáticamente el chatbot después de unos segundos.
setTimeout(() => {
  if (!sessionStorage.getItem('chatbotAcademiaMostrado')) {
    chatbot?.classList.add('open');
    sessionStorage.setItem('chatbotAcademiaMostrado', '1');
  }
}, 6500);
