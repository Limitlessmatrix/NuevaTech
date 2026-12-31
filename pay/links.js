// Every payment link on the site comes from this one file.
// Paste the full link each app gives you between the quotes. Leave a line empty ('') to hide that method.
//   Stripe:   Dashboard > Payment Links > create > copy link (starts with https://buy.stripe.com/)
//   Venmo:    Me tab > share your profile          (https://venmo.com/u/YourName)
//   Cash App: profile > share your $cashtag        (https://cash.app/$YourTag)
//   Chime:    Pay Anyone > share your $ChimeSign link
//   PayPal:   paypal.me link                       (https://paypal.me/YourName)
window.PAY_LINKS = {
  stripeTutoring: 'https://buy.stripe.com/8x27sL7LgbRmgGv70Fc3m05', // $85, one tutoring hour
  stripeTeam: 'https://buy.stripe.com/dRm5kDc1w08EfCr2Kpc3m07',     // deposit for a team or private class
  stripeInvoice: 'https://buy.stripe.com/fZuaEX0iO3kQgGvgBfc3m06',  // Payment Link where the customer chooses the amount
  venmo: '',
  cashapp: '',
  chime: 'https://app.chime.com/link/qr?u=nuevatech',
  paypal: '',
};

// Shows every element marked data-pay="key" whose link is set, and every data-pay-any block that has one.
document.addEventListener('DOMContentLoaded', () => {
  const links = window.PAY_LINKS;
  const ok = (k) => /^https:\/\//.test(links[k] || '');
  document.querySelectorAll('[data-pay]').forEach((el) => {
    const k = el.dataset.pay;
    if (!ok(k)) return;
    if (el.tagName === 'A' && !el.dataset.payKeepHref) el.href = links[k];
    el.hidden = false;
  });
  document.querySelectorAll('[data-pay-any]').forEach((el) => {
    el.hidden = !el.dataset.payAny.split(' ').some(ok);
  });
  document.querySelectorAll('[data-pay-none]').forEach((el) => {
    el.hidden = el.dataset.payNone.split(' ').some(ok);
  });
});
