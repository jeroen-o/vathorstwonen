const nav = document.getElementById('nav');
const onScroll = () => {
  if(window.scrollY > 30) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');
};
window.addEventListener('scroll', onScroll, { passive:true });
onScroll();

const toggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
toggle.setAttribute('aria-expanded', 'false');
toggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { navLinks.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }));

document.getElementById('year').textContent = new Date().getFullYear();

// Aanvraagformulier: zet de ingevulde gegevens klaar in WhatsApp of e-mail. Er wordt niets opgeslagen.
const aanvraag = document.getElementById('aanvraagForm');
if (aanvraag) {
  // Onderwerp vooraf kiezen via ?onderwerp=... in de link
  const gekozen = new URLSearchParams(window.location.search).get('onderwerp');
  if (gekozen) {
    Array.from(aanvraag.elements.soort).forEach((r) => { if (r.value === gekozen) r.checked = true; });
  }
  aanvraag.addEventListener('submit', (e) => {
    e.preventDefault();
    const kanaal = (e.submitter && e.submitter.dataset.kanaal) || 'whatsapp';
    const veld = (naam) => aanvraag.elements[naam];
    const waarde = (naam) => veld(naam).value.trim();
    const fout = document.getElementById('aanvraagFout');
    let eersteLeeg = null;
    ['naam', 'telefoon'].forEach((naam) => {
      const leeg = !waarde(naam);
      veld(naam).classList.toggle('is-invalid', leeg);
      veld(naam).setAttribute('aria-invalid', String(leeg));
      if (leeg && !eersteLeeg) eersteLeeg = veld(naam);
    });
    fout.hidden = !eersteLeeg;
    if (eersteLeeg) { eersteLeeg.focus(); return; }

    const soort = aanvraag.elements.soort.value;
    const adres = [waarde('straat'), waarde('postcode').toUpperCase()].filter(Boolean).join(', ');
    const regels = [
      'Ik wil graag een vrijblijvend adviesgesprek aanvragen.',
      '',
      'Onderwerp: ' + soort,
      'Naam: ' + waarde('naam'),
      'Telefoon: ' + waarde('telefoon'),
    ];
    if (adres) regels.push('Adres huidige woning: ' + adres);
    if (waarde('bericht')) regels.push('', 'Toelichting: ' + waarde('bericht'));
    const tekst = regels.join('\n');

    if (kanaal === 'mail') {
      window.open('mailto:info@vathorstmakelaars.nl?subject=' +
        encodeURIComponent('Aanvraag adviesgesprek: ' + soort) + '&body=' + encodeURIComponent(tekst), '_blank');
    } else {
      window.open('https://wa.me/31634389384?text=' + encodeURIComponent(tekst), '_blank', 'noopener');
    }
  });
}
