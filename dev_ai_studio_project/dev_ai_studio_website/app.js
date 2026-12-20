const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
$('#year').textContent = new Date().getFullYear();

$$('.mode-tab').forEach(tab => tab.addEventListener('click', () => {
  $$('.mode-tab').forEach(t => t.classList.remove('active'));
  tab.classList.add('active');
  $('#modeNote').textContent = `${tab.dataset.mode} selected · Demo only`;
}));
$('#generateBtn').addEventListener('click', () => {
  const prompt = $('#prompt').value.trim();
  const notice = $('#notice');
  notice.textContent = prompt
    ? 'Your prompt is ready. Real video generation is not connected yet; this button is currently a frontend demo.'
    : 'Please enter a prompt first. Real video generation will be connected after the backend and AI model are configured.';
  notice.classList.add('show');
});
function openModal(plan) {
  $('#modalTitle').textContent = `${plan} plan checkout`;
  $('#modalText').textContent = `You selected the ${plan} plan. The owner’s official UPI QR will be configured here before paid checkout goes live.`;
  $('#modal').classList.add('open');
  $('#modal').setAttribute('aria-hidden', 'false');
}
$$('.buyBtn').forEach(btn => btn.addEventListener('click', () => openModal(btn.dataset.plan)));
$('#closeModal').addEventListener('click', closeModal);
$('#modalOkay').addEventListener('click', closeModal);
$('#modal').addEventListener('click', e => { if (e.target === $('#modal')) closeModal(); });
function closeModal() { $('#modal').classList.remove('open'); $('#modal').setAttribute('aria-hidden', 'true'); }
$('#loginBtn').addEventListener('click', () => {
  $('#modalTitle').textContent = 'Sign in is coming next';
  $('#modalText').textContent = 'Secure customer login and account creation will be implemented with the backend. This preview does not collect passwords.';
  $('#modal').classList.add('open');
});
$$('[data-demo]').forEach(btn => btn.addEventListener('click', () => {
  $('#notice').textContent = `${btn.dataset.demo} workspace section is planned and will be connected in the next build step.`;
  $('#notice').classList.add('show');
}));
$('#mobileMenu').addEventListener('click', () => {
  const nav = $('.nav-links');
  nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
  nav.style.position = 'absolute'; nav.style.top = '68px'; nav.style.left = '0'; nav.style.right = '0';
  nav.style.padding = '20px'; nav.style.background = '#111729'; nav.style.flexDirection = 'column';
});
