// Insira o WhatsApp oficial com DDI e DDD, somente números.
const WHATSAPP = '5519998729444';
const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');
menu?.addEventListener('click', () => {const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open));});
const number = WHATSAPP.replace(/\D/g,'');
if(number){document.querySelectorAll('[data-whatsapp]').forEach(a=>{a.href='https://wa.me/'+number+'?text='+encodeURIComponent('Olá! Gostaria de conhecer as modalidades do Criart Play.');a.target='_blank';a.rel='noopener';});}else{const note=document.querySelector('#whatsapp-note'); if(note){note.hidden=false;document.querySelectorAll('[data-whatsapp]').forEach(a=>{a.href='https://www.instagram.com/criart_play/';a.textContent='Fale com o CRIART pelo Instagram';});}}
document.querySelector('#year').textContent = new Date().getFullYear();