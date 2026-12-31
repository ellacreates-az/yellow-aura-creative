// Fill these in. Nothing else in this file needs to change.
const SETTINGS = {
  email: 'ellapatterson25031@gmail.com', // where messages go; shown on the site
  instagram: '',     // the full link to your Instagram profile
  formAddress: ''    // optional: from a form service, sends messages straight from the page
};

for (const el of document.querySelectorAll('[data-email]')) {
  if (!SETTINGS.email) continue;
  const a = document.createElement('a');
  a.href = 'mailto:' + SETTINGS.email;
  a.textContent = SETTINGS.email;
  el.append('Email: ', a);
}
for (const el of document.querySelectorAll('[data-instagram]')) {
  if (!SETTINGS.instagram) continue;
  const a = document.createElement('a');
  a.href = SETTINGS.instagram;
  a.textContent = el.textContent;
  el.replaceChildren(a);
}

const form = document.querySelector('#contact-form');
if (form) {
  const status = document.querySelector('#status');
  const button = form.querySelector('button');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!SETTINGS.formAddress) {
      const d = new FormData(form);
      const body = [d.get('message'), '', 'Name: ' + d.get('name'), 'Business: ' + d.get('business'),
        'Email: ' + d.get('email'), 'Needs: ' + d.get('need')].join('\n');
      status.textContent = 'Your email app should open with your message ready. Press send there. If it doesn’t open, write to ' + SETTINGS.email + '.';
      location.href = 'mailto:' + SETTINGS.email + '?subject=' + encodeURIComponent('Website message from ' + d.get('name')) + '&body=' + encodeURIComponent(body);
      return;
    }
    button.disabled = true;
    status.textContent = 'Sending…';
    try {
      const reply = await fetch(SETTINGS.formAddress, {
        method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' }
      });
      if (!reply.ok) throw new Error(reply.status);
      form.reset();
      status.textContent = 'Got it, thank you! I’ll write back soon.';
    } catch {
      status.textContent = 'That didn’t go through. Please try again, or write to ' + SETTINGS.email + '.';
    }
    button.disabled = false;
  });
}
