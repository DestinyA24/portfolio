/* Progressive enhancement: navigation, sample brief and email copy.
   No external APIs, personal data storage, analytics or tracking. */
document.body.classList.add('js');

const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
menu.hidden = false;
function closeMenu() {
  nav.classList.remove('is-open');
  menu.setAttribute('aria-expanded', 'false');
}
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  menu.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('is-open')) {
    closeMenu();
    menu.focus();
  }
});
const desktop = window.matchMedia('(min-width: 801px)');
desktop.addEventListener('change', () => { if (desktop.matches) closeMenu(); });

// Illustrative, fictional cases—not live government information.
const examples = {
  cleaning: {
    title:'Municipal office cleaning',
    scope:'Routine cleaning of administrative offices and shared facilities.',
    requirements:['Verify cleaning schedule and building access requirements.', 'Check insurance documentation and staffing capacity.', 'Review any mandatory site visit and reference requirements.'],
    next:'Confirm scope and walkthrough details before estimating labor and supplies.'
  },
  landscaping: {
    title:'Park landscape maintenance',
    scope:'Regular mowing, trimming and maintenance of public green spaces.',
    requirements:['Verify acreage, service frequency and seasonal scope.', 'Check equipment, staffing and insurance requirements.', 'Review disposal rules and required attachments.'],
    next:'Confirm site conditions and equipment availability before preparing a quote.'
  },
  hvac: {
    title:'School HVAC maintenance',
    scope:'Preventive maintenance and inspection of school heating and cooling systems.',
    requirements:['Verify applicable licensing and service qualifications.', 'Review equipment list, service frequency and response expectations.', 'Check insurance, references and access requirements.'],
    next:'Confirm equipment inventory and service capacity before determining eligibility.'
  }
};
const select = document.querySelector('#opportunity');
const output = document.querySelector('#brief');
function element(tag, content) {
  const node = document.createElement(tag);
  node.textContent = content;
  return node;
}
function renderBrief() {
  const sample = examples[select.value];
  if (!sample) return;
  const list = document.createElement('ul');
  sample.requirements.forEach(item => list.append(element('li', item)));
  output.replaceChildren(
    element('h3', sample.title),
    element('p', 'Fictional example · owner review required'),
    element('h4', 'Scope of work'),
    element('p', sample.scope),
    element('h4', 'Review checklist'),
    list,
    element('h4', 'Next step'),
    element('p', sample.next)
  );
}
document.querySelector('#generate-brief').addEventListener('click', renderBrief);
select.addEventListener('change', () => {
  output.replaceChildren(element('p','Select Generate sample brief to review this opportunity.'));
});

const copyButton = document.querySelector('#copy-email');
const status = document.querySelector('#copy-status');
copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('scaledbydes@gmail.com');
    status.textContent = 'Email copied.';
  } catch {
    status.textContent = 'Copy is unavailable here. Select the email address to copy it manually.';
  }
});
