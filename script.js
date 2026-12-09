// WhatsApp oficial do Criart Play — DDI + DDD.
const WHATSAPP = '5519998729444';
const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');
menu?.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); });
const page = location.pathname.split('/').pop() || 'index.html';
const topics = {
  'index.html': 'conhecer o Criart Play e suas modalidades de atendimento',
  'quem-somos.html': 'conhecer melhor o Criart Play e sua proposta pedagógica',
  'atividades.html': 'saber mais sobre as atividades e oficinas oferecidas',
  'contratacao.html': 'solicitar um orçamento e conhecer as opções de pacotes, dias e horários',
  'duvidas.html': 'esclarecer algumas dúvidas sobre o atendimento e a contratação',
  'galeria.html': 'saber mais sobre as experiências e atividades que vi na galeria',
  'contato.html': 'receber informações e conhecer as opções de atendimento'
};
const number = WHATSAPP.replace(/\D/g,'');
document.querySelectorAll('[data-whatsapp]').forEach(a => {
  const interest = a.getAttribute('data-whatsapp') || (a.textContent.toLowerCase().includes('orçamento') ? topics['contratacao.html'] : topics[page]) || topics['index.html'];
  const message = 'Olá, equipe do Criart Play! Acessei o site e gostaria de ' + interest + '. Poderiam me passar mais informações, por favor?';
  a.href = 'https://wa.me/' + number + '?text=' + encodeURIComponent(message);
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
});
const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
