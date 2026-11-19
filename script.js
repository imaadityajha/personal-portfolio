const skills = [
  {
    title: 'HTML and CSS',
    description: 'Strong foundation in layout, responsive design, visual hierarchy, and clean interface structure.',
    level: '90%'
  },
  {
    title: 'Responsive UI Design',
    description: 'Building well-aligned interfaces that stay clean and usable across desktop and mobile screens.',
    level: '88%'
  },
  {
    title: 'JavaScript',
    description: 'Adding interactivity, DOM rendering, smooth user flows, and client-side feature logic.',
    level: '80%'
  },
  {
    title: 'MySQL and Data Handling',
    description: 'Working with structured data, queries, and database-backed application features.',
    level: '76%'
  },
  {
    title: 'Security and System Thinking',
    description: 'Approaching projects with attention to secure workflows, logic validation, and reliability.',
    level: '72%'
  },
  {
    title: 'Problem Solving and Engineering Practice',
    description: 'Learning fast, debugging carefully, and improving systems through hands-on iteration.',
    level: '84%'
  },
  {
    title: 'Excel',
    description: 'Working confidently with spreadsheets, structured data, analysis, and practical Excel-based tasks.',
    level: '98%'
  }
];

const projects = [
  {
    title: 'Currency Converter',
    status: 'Live Project',
    description: 'Built a real-time currency converter using live exchange rate APIs.Focused on clean UI, responsiveness, and accurate data handling.',
    tags: ['Web Application', 'Full- Stack', 'API Integration'],
    url: 'https://currenzo.vercel.app/',
    links: [
      { label: 'Live Demo', href: 'https://currenzo.vercel.app/' },
      { label: 'GitHub Profile', href: 'https://github.com/imaadityajha' }
    ]
  },
  {
    title: 'Fitness Website',
    status: 'Live Project',
    description: 'Set up JWT-based authentication to provide secure, role-based access for users and trainers to fitness-related features.',
    tags: ['Fitness System', 'Web App', 'Tracking'],
    url: 'https://fitness-website-azure-pi.vercel.app/',
    links: [
      { label: 'Live Demo', href: 'https://fitness-website-azure-pi.vercel.app/' },
      { label: 'GitHub Profile', href: 'https://github.com/imaadityajha' }
    ]
  },
  {
    title: 'Portfolio Website',
    status: 'Refined',
    description: 'A refactored personal portfolio with separate files, smoother project interactions, better alignment, and improved maintainability.',
    tags: ['Responsive Design', 'Performance', 'UI Polish'],
    url: '#home',
    links: [
      { label: 'Resume', href: 'Resume.pdf' },
      { label: 'Hire Me', href: '#contact' }
    ]
  },
  {
    title: 'Personal AI Assistant',
    status: 'Live Project',
    description: 'A live AI assistant web project focused on fast interactions, modern UI flow, and practical assistant-style user experience.',
    tags: ['AI Assistant', 'Web App', 'Interactive UI'],
    url: 'https://personal-ai-assistant-sepia.vercel.app/',
    links: [
      { label: 'Live Demo', href: 'https://personal-ai-assistant-sepia.vercel.app/' },
      { label: 'GitHub Profile', href: 'https://github.com/PoluSuraj' }
    ]
  },
];

const certifications = [
  {
    title: 'Problem Solving (Basic)',
    issuer: 'HackerRank',
    description: 'Focused on logic building and coding fundamentals.',
    tags: ['Algorithms', 'Logic'],
    href: 'https://www.hackerrank.com/certificates/b521cc89aa48'
  },
  {
    title: 'Problem Solving (Intermediate)',
    issuer: 'HackerRank',
    description: 'Applied coding skills to more structured problem patterns.',
    tags: ['Intermediate', 'Coding'],
    href: 'https://www.hackerrank.com/certificates/319e959f6ea3'
  },
  {
    title: 'CSS (Basic)',
    issuer: 'HackerRank',
    description: 'Validated styling fundamentals for responsive and structured UIs.',
    tags: ['CSS', 'Styling'],
    href: 'https://www.hackerrank.com/certificates/ae4a59ad334f'
  },
  {
    title: 'JavaScript (Basic)',
    issuer: 'HackerRank',
    description: 'Verified JavaScript fundamentals for web programming.',
    tags: ['JavaScript', 'Basics'],
    href: 'https://www.hackerrank.com/certificates/01ffb8532db6'
  },
  {
    title: 'SQL (Basic)',
    issuer: 'HackerRank',
    description: 'Validated foundational SQL knowledge and querying skills.',
    tags: ['SQL', 'Database'],
    href: 'https://www.hackerrank.com/certificates/9b9a838e1329'
  },
  {
    title: 'R (Intermediate)',
    issuer: 'HackerRank',
    description: 'Demonstrated intermediate analytical programming skills using R.',
    tags: ['R', 'Analytics'],
    href: 'https://www.hackerrank.com/certificates/856825ab5854'
  },
  {
    title: 'Introduction to Internet Of Things (IoT)',
    issuer: 'NPTEL',
    description: 'An introductory course offered by NPTEL covering foundational concepts, architecture, sensors, and applications of the Internet of Things (IoT).',
    tags: ['IoT', 'Sensors'],
    href: 'https://archive.nptel.ac.in/content/noc/NOC25/SEM1/Ecertificates/106/noc25-cs44/Course/NPTEL25CS44S25750013204348101.pdf'
  },
  {
    title: 'Cloud Computing',
    issuer: 'NPTEL',
    description: 'Showed stronger ability in service models (IaaS, PaaS, SaaS) of cloud computin.',
    tags: ['CloudArchitecture', 'CloudServices'],
    href: 'https://archive.nptel.ac.in/content/noc/NOC24/SEM2/Ecertificates/106/noc24-cs118/Course/NPTEL24CS118S105680020503886433.pdf'
  },
  {
    title: 'CPA: Programming Essentials in C++',
    issuer: 'C++ Institute',
    description: 'coding tasks related to the basics of programming in the C++ language',
    tags: ['C++', 'Programming'],
    href: 'https://drive.google.com/file/d/1g6vmybiHKWV5awnvmCN3avQmDpthSkFk/view?usp=sharing'
  },
  
];

const licenses = [
  {
    title: 'Integrating Generative AI into Business Strategy',
    issuer: 'LinkedIn Learning',
    description: 'This course explores how to effectively leverage generative artificial intelligence to drive organizational growth, innovation, and competitive advantage.',
    tags: ['GenerativeAI', 'Strategy'],
    href: 'https://www.linkedin.com/learning/certificates/45be3faa8ee1fb4e2923c46c4b76832fe34cc757b723ff1bc00b7736bec1e9f6?trk=share_certificate'
  },
   {
    title: 'Data-Backed Decision Making',
    issuer: 'LinkedIn Learning',
    description: 'Learned deeply about Data Collection & Aggregation, Analysis & Interpretation & Implementation & Measurement.',
    tags: ['Analytics', 'BusinessIntelligence'],
    href: 'https://www.linkedin.com/learning/certificates/a0c847c63926ffc027af1a414c276cabe7adea75032083a639d522a6c7ee5ce5?trk=share_certificate'
  },
  {
    title: 'Progra001: Java Programming Fundamentals',
    issuer: 'edX - Universidad Galileo',
    description: 'Built understanding of Java Fundamentals , OOPs Principles, and problem solving.',
    tags: ['Java', 'Programming'],
    href: 'https://courses.edx.org/certificates/1a274e038efd427685c02148d10d4475'
  },
  {
    title: 'NDG Linux Essentials',
    issuer: 'Network Development Group',
    description: 'Explored Linux operating system, Have demonstrated the ability to navigate a Linux system, and Linux security and file permissions.',
    tags: ['Engineering', 'Operating System'],
    href: 'https://drive.google.com/file/d/15MZXiI7RDFY0ZsHwNQB7dTAhj8MZ6VgU/view?usp=sharing'
  },
  {
    title: 'Cryptography',
    issuer: 'Coursera',
    description: 'Explored core concepts behind secure systems and encrypted communication.',
    tags: ['Security', 'Theory'],
    href: 'https://www.coursera.org/account/accomplishments/verify/L8O1UVX9PJQB'
  },
  {
    title: 'Validate HTML Forms with JavaScript and HTML',
    issuer: 'Coursera Project Network',
    description: 'Hands-on practice building more reliable and user-friendly web forms.',
    tags: ['Forms', 'Validation'],
    href: 'http://coursera.org/account/accomplishments/verify/6YU5MGNOXKYG'
  }
];

const skillsGrid = document.getElementById('skillsGrid');
const projectsGrid = document.getElementById('projectsGrid');
const certificationsGrid = document.getElementById('certificationsGrid');
const licensesGrid = document.getElementById('licensesGrid');
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const navLinks = Array.from(document.querySelectorAll('.nav-link'));
const mobileLinks = Array.from(document.querySelectorAll('.mobile-link'));
const sections = Array.from(document.querySelectorAll('main .section[id]'));
const greeting = document.getElementById('greeting');
const liveDate = document.getElementById('liveDate');
const currentYear = document.getElementById('currentYear');
const dateTime = document.getElementById('dateTime');
const scrollTopButton = document.getElementById('scrollTop');
const hireModal = document.getElementById('hireModal');
const openHireModalButton = document.getElementById('openHireModal');
const jumpToContact = document.getElementById('jumpToContact');
const hireForm = document.getElementById('hireForm');
const formStatus = document.getElementById('formStatus');
const sendRequestButton = document.getElementById('sendRequestButton');
const certTabs = Array.from(document.querySelectorAll('[data-cert-tab]'));
const allNavLinks = navLinks.concat(mobileLinks);

function createTag(text) {
  const tag = document.createElement('span');
  tag.className = 'tag';
  tag.textContent = text;
  return tag;
}

function createProjectLink(link) {
  const anchor = document.createElement('a');
  anchor.className = 'project-link';
  anchor.href = link.href;
  anchor.textContent = link.label;

  if (link.href.startsWith('http')) {
    anchor.target = '_blank';
    anchor.rel = 'noreferrer';
  }

  return anchor;
}

function navigateProject(url) {
  if (!url) {
    return;
  }

  if (url.startsWith('#')) {
    const target = document.querySelector(url);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    return;
  }

  window.open(url, '_blank', 'noopener,noreferrer');
}

function renderSkills() {
  skills.forEach((skill) => {
    const card = document.createElement('article');
    card.className = 'skill-card reveal';

    const top = document.createElement('div');
    top.className = 'skill-top';

    const copy = document.createElement('div');
    const title = document.createElement('h3');
    const description = document.createElement('p');
    const level = document.createElement('strong');
    const meter = document.createElement('div');
    const fill = document.createElement('span');

    title.textContent = skill.title;
    description.textContent = skill.description;
    level.textContent = skill.level;
    meter.className = 'skill-meter';
    meter.style.setProperty('--level', skill.level);

    copy.append(title, description);
    top.append(copy, level);
    meter.append(fill);
    card.append(top, meter);
    skillsGrid.append(card);
  });
}

function renderProjects() {
  projects.forEach((project) => {
    const card = document.createElement('article');
    card.className = 'project-card project-card-clickable reveal';
    card.tabIndex = 0;
    card.setAttribute('role', 'link');
    card.setAttribute('aria-label', project.title + ' project');

    const top = document.createElement('div');
    top.className = 'project-top';

    const copy = document.createElement('div');
    const title = document.createElement('h3');
    const description = document.createElement('p');
    const status = document.createElement('span');
    const tags = document.createElement('div');
    const links = document.createElement('div');

    title.textContent = project.title;
    description.textContent = project.description;
    status.className = 'project-status';
    status.textContent = project.status;
    tags.className = 'project-tags';
    links.className = 'project-links';

    project.tags.forEach((tag) => tags.append(createTag(tag)));
    project.links.forEach((link) => links.append(createProjectLink(link)));

    copy.append(title, description);
    top.append(copy, status);
    card.append(top, tags, links);

    card.addEventListener('click', (event) => {
      if (event.target instanceof HTMLElement && event.target.closest('a')) {
        return;
      }
      navigateProject(project.url);
    });

    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        navigateProject(project.url);
      }
    });

    projectsGrid.append(card);
  });
}

function buildCredentialCard(item) {
  const card = document.createElement('article');
  card.className = 'cert-card reveal';

  const top = document.createElement('div');
  top.className = 'cert-top';

  const copy = document.createElement('div');
  const issuer = document.createElement('span');
  const title = document.createElement('h3');
  const description = document.createElement('p');
  const view = document.createElement('a');
  const tags = document.createElement('div');

  issuer.className = 'cert-issuer';
  issuer.textContent = item.issuer;
  title.textContent = item.title;
  description.textContent = item.description;
  view.className = 'project-link';
  view.href = item.href;
  view.target = '_blank';
  view.rel = 'noreferrer';
  view.textContent = 'View';
  tags.className = 'cert-tags';

  item.tags.forEach((tag) => tags.append(createTag(tag)));

  copy.append(issuer, title, description);
  top.append(copy, view);
  card.append(top, tags);
  return card;
}

function renderCertifications() {
  certifications.forEach((certification) => {
    certificationsGrid.append(buildCredentialCard(certification));
  });

  licenses.forEach((license) => {
    licensesGrid.append(buildCredentialCard(license));
  });
}

function setupCertificationTabs() {
  certTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const showCertifications = tab.dataset.certTab === 'certifications';

      certTabs.forEach((button) => {
        button.classList.toggle('is-active', button === tab);
      });

      certificationsGrid.classList.toggle('hidden-grid', !showCertifications);
      licensesGrid.classList.toggle('hidden-grid', showCertifications);
    });
  });
}

function setGreeting() {
  const hour = new Date().getHours();
  let message = 'Welcome';

  if (hour < 12) {
    message = 'Good Morning';
  } else if (hour < 18) {
    message = 'Good Afternoon';
  } else {
    message = 'Good Evening';
  }

  greeting.textContent = message;
}

function updateTime() {
  const now = new Date();
  const dateFormatter = new Intl.DateTimeFormat(undefined, {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
  const timeFormatter = new Intl.DateTimeFormat(undefined, {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });

  if (liveDate) {
    liveDate.textContent = dateFormatter.format(now) + ' • ' + timeFormatter.format(now);
  }

  if (dateTime) {
    dateTime.textContent = 'Local time: ' + now.toLocaleString();
  }

  if (currentYear) {
    currentYear.textContent = now.getFullYear();
  }
}

function getHeaderOffset() {
  const header = document.querySelector('.site-header');
  return header ? header.offsetHeight + 2 : 74;
}

function setActiveLink(id) {
  allNavLinks.forEach((link) => {
    const isActive = link.getAttribute('href') === '#' + id;
    link.classList.toggle('active', isActive);
  });
}

function scrollToSection(hash) {
  const target = document.querySelector(hash);
  if (!target) {
    return;
  }

  const top = target.getBoundingClientRect().top + window.scrollY - getHeaderOffset();
  window.scrollTo({ top, behavior: 'smooth' });
  setActiveLink(hash.slice(1));
}

function updateActiveSectionOnScroll() {
  const offset = getHeaderOffset() + 2;
  const lastSection = sections[sections.length - 1];
  let currentId = sections[0] ? sections[0].id : 'home';

  if (lastSection) {
    const nearPageBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (nearPageBottom) {
      setActiveLink(lastSection.id);
      return;
    }
  }

  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - offset) {
      currentId = section.id;
    }
  });

  setActiveLink(currentId);
}

function closeMobileMenu() {
  menuToggle.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  mobileMenu.classList.remove('is-open');
}

function openModal() {
  hireModal.classList.add('is-open');
  hireModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  hireModal.classList.remove('is-open');
  hireModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function setupObservers() {
  const revealItems = Array.from(document.querySelectorAll('.reveal'));
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.18 });

  revealItems.forEach((item) => revealObserver.observe(item));
}

function setupNavigation() {
  allNavLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const hash = link.getAttribute('href');
      if (!hash || !hash.startsWith('#')) {
        return;
      }

      event.preventDefault();
      closeMobileMenu();
      scrollToSection(hash);
    });
  });

  updateActiveSectionOnScroll();
}

async function handleFormSubmit(event) {
  event.preventDefault();

  const formData = new FormData(hireForm);
  if (formData.get('botcheck')) {
    return;
  }

  sendRequestButton.disabled = true;
  sendRequestButton.textContent = 'Sending...';
  formStatus.textContent = 'Sending your request...';

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(Object.fromEntries(formData.entries()))
    });

    const result = await response.json();
    if (!response.ok || !result.success) {
      throw new Error(result.message || 'Request failed');
    }

    hireForm.reset();
    formStatus.textContent = 'Request sent successfully. I will get back to you soon.';
  } catch (error) {
    formStatus.textContent = 'Message failed to send. Please try again in a moment.';
  } finally {
    sendRequestButton.disabled = false;
    sendRequestButton.textContent = 'Send Request';
  }
}

renderSkills();
renderProjects();
renderCertifications();
setupCertificationTabs();
setGreeting();
updateTime();
setupObservers();
setupNavigation();
setInterval(updateTime, 1000);

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  mobileMenu.classList.toggle('is-open', isOpen);
});

window.addEventListener('scroll', () => {
  scrollTopButton.classList.toggle('is-visible', window.scrollY > 420);
  updateActiveSectionOnScroll();
});

window.addEventListener('resize', updateActiveSectionOnScroll);

scrollTopButton.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

openHireModalButton.addEventListener('click', openModal);

hireModal.addEventListener('click', (event) => {
  if (event.target instanceof HTMLElement && event.target.dataset.closeModal === 'true') {
    closeModal();
  }
});

jumpToContact.addEventListener('click', () => {
  closeModal();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && hireModal.classList.contains('is-open')) {
    closeModal();
  }
});

hireForm.addEventListener('submit', handleFormSubmit);
