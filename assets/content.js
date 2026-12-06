export const profile = {
  name: 'Shivam Dwivedi',
  role: 'Automation & Integration Engineer',
  location: 'Delhi NCR, India',
  email: 'dwivedishivam828734@gmail.com',
  github: 'https://github.com/Antagonist01',
  linkedin: 'https://www.linkedin.com/in/shivamdwivedi0',
};

export const themes = ['violet', 'ember', 'nocturne'];
export const themeNames = { violet: 'Violet / Solar', ember: 'Black / Ember', nocturne: 'Muted / Nocturne' };
export const validTheme = value => themes.includes(value) ? value : 'violet';

export const projects = [
  {
    screenshot: 'assets/screenshots/paisa.webp', alt: 'Paisa welcome screen, captured without an account',
    id: 'paisa', title: 'Paisa', category: 'web', label: 'Personal product',
    summary: 'Everyday expenses, with room to see the bigger picture.',
    stack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL'],
    source: null,
    live: 'https://expense-tracker-dun-iota-50.vercel.app',
    intro: 'An expense app built around a simple idea: capturing spending should be quick, and reviewing it should make sense.',
    challenge: 'Support several ways to capture an expense while keeping drafts, saved records, budgets and currencies separate.',
    approach: 'Type, voice and receipt-assisted entry feed a reviewable draft workflow. Saved expenses power the history, budgets and spending summaries. Guest exploration lets people try the interface before saving their own records.',
    decisions: ['Review before persistence: assisted entries become editable drafts.', 'Account-scoped records and budgets, with separate totals for each currency.', 'Meaningful recovery messages and manual entry when assisted capture is unavailable.', 'Responsive web UI and an Android WebView wrapper.'],
    note: 'The repository documents email sender/domain setup as pending. The Android build wraps the web app; this is not a native iOS app.',
    outcome: 'A practical personal product with a queue-based capture flow and dev, stage and production release checks.',
  },
  {
    screenshot: 'assets/screenshots/drift-sign-in.webp', alt: 'Digital Drift redesigned sign-in page with a pink and blue editorial panel', screenshotCaption: 'Redesigned sign-in preview',
    id: 'drift', title: 'Digital Drift', category: 'web', label: 'Publishing platform',
    summary: 'A place for passing thoughts to become published stories.',
    stack: ['Node.js', 'Express', 'EJS', 'PostgreSQL'],
    source: 'https://github.com/Antagonist01/DigitalDrift_V1.000.0',
    live: 'https://digitaldrift-mu.vercel.app/auth/login',
    intro: 'A blogging application with Google and email/password sign-in, persistent sessions, and author-owned posts.',
    challenge: 'Keep a returning author connected to their work and make ownership explicit when editing or deleting posts.',
    approach: 'Server-rendered pages use PostgreSQL-backed sessions and ownership guards. The interface pairs a small publishing workflow with an editorial visual language.',
    decisions: ['Persistent sessions keep authentication separate from page rendering.', 'Edit and delete routes check the signed-in author against the post owner.', 'Post titles, content and author names are escaped in the templates.', 'The sign-in and editor design refresh lives in a separate preview branch.'],
    note: 'The current live home route requires sign-in. The refreshed design is available in the repository’s design pull request.',
    outcome: 'A small full-stack application focused on identity, publishing and keeping post ownership intact.',
  },
  {
    id: 'ops-review', title: 'Ops Review', category: 'data', label: 'Cloud automation',
    screenshot: 'assets/screenshots/ops-review.webp',
    alt: 'Ops Review matching ticket CSV columns and displaying validation results for a synthetic batch',
    screenshotCaption: 'Live demo · synthetic work log',
    summary: 'Upload a work log, find issues, and export the rows you need.',
    stack: ['Python', 'FastAPI', 'Azure Functions', 'GitHub Actions'],
    source: 'https://github.com/Antagonist01/azure-ops-review',
    live: 'https://ops-review-dev-antagonist-ghafgfdxesddgrbn.centralindia-01.azurewebsites.net/',
    intro: 'Upload a work log, find issues, and export the rows you need.',
    challenge: 'Give teams a way to check spreadsheets with different column names before handing the data off.',
    approach: 'A Python API on Azure Functions validates the uploaded CSV and returns results that users can filter and download. GitHub Actions tests changes and deploys updates from main.',
    decisions: [
      'Match spreadsheet headers to four required fields without editing the original file.',
      'Flag duplicate IDs, invalid dates, and missing values before export.',
      'Include the original row number and the reason in exports for rows that need review.',
    ],
    note: 'The public demo includes a synthetic work log to try.',
    outcome: 'A working CSV intake and validation tool with a repeatable cloud deployment.',
  },
  {
    id: 'carbon', title: 'Personal Carbon Calculator', category: 'data', label: 'Python prototype',
    summary: 'Exploring everyday footprint inputs through a visual interface.',
    stack: ['Python', 'Streamlit', 'Pandas'],
    source: 'https://github.com/Antagonist01/Personal-Carbon-Emission-Calculator',
    live: null,
    intro: 'A Streamlit prototype for exploring how transport, energy, diet and waste inputs contribute to a personal footprint estimate.',
    challenge: 'Turn several kinds of everyday inputs and country-specific units into a readable breakdown.',
    approach: 'Python calculations feed a Streamlit interface with country/unit choices, category breakdowns and session-based calculation history.',
    decisions: ['Group inputs by the activities a visitor can recognise.', 'Expose country and unit choices alongside the input fields.', 'Use a visual breakdown to explain the composition of an estimate.'],
    note: 'The hosted demo was unavailable during verification; the source remains available. An estimation prototype, not a certified emissions report. Calculation history is kept within the Streamlit session; it is not an account-backed ledger.',
    outcome: 'A hands-on exploration of Python, interactive data inputs and sustainability communication.',
  },
  {
    id: 'sales', title: 'Amazon Sales Dashboard', category: 'data', label: 'Business intelligence',
    summary: 'Sales reporting shaped around questions a business can act on.',
    stack: ['Power BI', 'DAX', 'Power Query'],
    source: 'https://github.com/Antagonist01/PowerBI-Projects',
    intro: 'A Power BI workbook exploring Amazon sales and seller performance, supported by the project’s reporting documentation.',
    challenge: 'Make regional sales, revenue and performance patterns easier to examine in a single reporting view.',
    approach: 'The repository contains an Amazon sales dashboard workbook. Its documented workflow uses data modelling, Power Query transformations and DAX measures.',
    decisions: ['Start with business questions rather than a collection of charts.', 'Model the reporting data before writing measures.', 'Use regional and seller-oriented views to organise the analysis.'],
    note: 'The public repository contains one Amazon dashboard workbook. No underlying business records are reproduced in this portfolio.',
    outcome: 'A concrete example of the data modelling and reporting side of my work.',
  },
  {
    id: 'records', title: 'Carbon Records Manager', category: 'data', label: 'Desktop prototype',
    summary: 'A structured home for emissions records and supporting documents.',
    stack: ['Python', 'Tkinter', 'JSON', 'openpyxl'],
    source: 'https://github.com/Antagonist01/Carbon-Emission-Tracking-System',
    intro: 'A public desktop prototype for entering, managing and exporting carbon-emission records with related document functions.',
    challenge: 'Replace scattered record handling with a consistent entry, editing, filtering and export workflow.',
    approach: 'A Tkinter interface works with JSON-backed records and Excel export. The repository also includes document-storage functions and a PyInstaller build specification.',
    decisions: ['Separate record management from supporting-document handling.', 'Keep common editing and filtering actions in the desktop workflow.', 'Provide Excel export for further reporting.'],
    note: 'This public JSON-backed prototype is separate from the employer MS SQL system described in my professional experience.',
    outcome: 'A practical desktop exploration of structured records, documents and reporting handoffs.',
  },
];

export const galleryProjects = [
  {
    "id": "tindog",
    "title": "TinDog",
    "summary": "A playful responsive landing page exploring Bootstrap layouts, pricing cards and a small-screen navigation.",
    "intro": "A playful responsive landing page exploring Bootstrap layouts, pricing cards and a small-screen navigation.",
    "stack": [
      "HTML",
      "CSS",
      "Bootstrap"
    ],
    "source": "https://github.com/Antagonist01/TinDog",
    "live": "https://antagonist01.github.io/TinDog/",
    "label": "Front-end exercise",
    "group": "lab",
    "screenshot": "assets/screenshots/tindog.webp",
    "alt": "TinDog public website screenshot",
    "note": "An earlier learning project. The screenshot shows its public interface, not a production customer service."
  },
  {
    "id": "move-it",
    "title": "Move It",
    "summary": "A moving-service landing page with navigation, feature sections and a carousel. A Bootstrap interface exercise.",
    "intro": "A moving-service landing page with navigation, feature sections and a carousel. A Bootstrap interface exercise.",
    "stack": [
      "HTML",
      "CSS",
      "Bootstrap"
    ],
    "source": "https://github.com/Antagonist01/Move-IT",
    "live": "https://antagonist01.github.io/Move-IT/",
    "label": "Front-end exercise",
    "group": "lab",
    "screenshot": "assets/screenshots/move-it.webp",
    "alt": "Move It public website screenshot",
    "note": "An earlier learning project. The screenshot shows its public interface, not a production customer service."
  },
  {
    "id": "drum-kit",
    "title": "Drum Kit",
    "summary": "Click a drum or use the keyboard to play sounds. A small experiment in browser events and audio feedback.",
    "intro": "Click a drum or use the keyboard to play sounds. A small experiment in browser events and audio feedback.",
    "stack": [
      "JavaScript",
      "HTML",
      "CSS"
    ],
    "source": "https://github.com/Antagonist01/DrumKit",
    "live": "https://antagonist01.github.io/DrumKit/",
    "label": "Browser interaction",
    "group": "lab",
    "screenshot": "assets/screenshots/drum-kit.webp",
    "alt": "Drum Kit public website screenshot",
    "note": "An earlier learning project. The screenshot shows its public interface, not a production customer service."
  },
  {
    "id": "dice-game",
    "title": "Dice Game",
    "summary": "A two-player browser game with animated dice and a scoreboard for repeat rounds.",
    "intro": "Roll two dice on one device. The higher die wins the round, and a draw keeps both scores the same.",
    "stack": [
      "JavaScript",
      "HTML",
      "CSS"
    ],
    "source": "https://github.com/Antagonist01/Dice-Game",
    "live": "https://antagonist01.github.io/Dice-Game/",
    "label": "Browser game",
    "group": "lab",
    "screenshot": "assets/screenshots/dice-game.webp",
    "alt": "Two dice on a green tabletop showing Player 1 winning a round",
    "note": "The redesigned game opens directly from its public link and supports keyboard play and reduced motion."
  },
  {
    "id": "temperature",
    "title": "Temperature Converter",
    "summary": "A compact browser tool for converting Celsius and Fahrenheit, made during a web-development internship.",
    "intro": "A compact browser tool for converting Celsius and Fahrenheit, made during a web-development internship.",
    "stack": [
      "JavaScript",
      "HTML",
      "CSS"
    ],
    "source": "https://github.com/Antagonist01/Task2-Bharat-Intern",
    "live": "https://antagonist01.github.io/Task2-Bharat-Intern/",
    "label": "Small utility",
    "group": "lab",
    "screenshot": "assets/screenshots/temperature.webp",
    "alt": "Temperature Converter public website screenshot",
    "note": "An earlier learning project. The screenshot shows its public interface, not a production customer service."
  },
  {
    "id": "shadow",
    "title": "Shadow",
    "summary": "A character-inspired fan page experimenting with an illustrated masthead, light surfaces and typography.",
    "intro": "A character-inspired fan page experimenting with an illustrated masthead, light surfaces and typography.",
    "stack": [
      "HTML",
      "CSS"
    ],
    "source": "https://github.com/Antagonist01/Shadow",
    "live": "https://antagonist01.github.io/Shadow/",
    "label": "Fan-site exercise",
    "group": "lab",
    "screenshot": "assets/screenshots/shadow.webp",
    "alt": "Shadow public website screenshot",
    "note": "An unofficial fan-site exercise. Fictional character details are not professional or biographical claims about Shivam."
  },
  {
    "id": "jinwoo",
    "title": "Sung Jinwoo",
    "summary": "An early character-portfolio experiment using a fictional persona to explore a personal-site layout.",
    "intro": "An early character-portfolio experiment using a fictional persona to explore a personal-site layout.",
    "stack": [
      "HTML",
      "CSS"
    ],
    "source": "https://github.com/Antagonist01/SungJinwoo",
    "live": "https://antagonist01.github.io/SungJinwoo/",
    "label": "Character-site exercise",
    "group": "lab",
    "screenshot": "assets/screenshots/jinwoo.webp",
    "alt": "Sung Jinwoo public website screenshot",
    "note": "An unofficial fictional-character exercise. Its character biography and claims are not Shivam’s résumé."
  },
  {
    "id": "drift-early",
    "title": "Digital Drift · early version",
    "summary": "An earlier iteration of the blog application, with a simple post editor and server-rendered pages.",
    "intro": "An earlier iteration of the blog application, with a simple post editor and server-rendered pages.",
    "stack": [
      "Node.js",
      "Express",
      "EJS"
    ],
    "source": "https://github.com/Antagonist01/DigitalDrift",
    "live": "https://digital-drift-omega.vercel.app/new",
    "label": "Earlier web project",
    "group": "lab",
    "screenshot": "assets/screenshots/drift-sign-in.webp",
    "alt": "Digital Drift redesigned sign-in page with a pink and blue editorial panel",
    "screenshotCaption": "Later sign-in redesign",
    "note": "An earlier public version of Digital Drift. The preview shows the later sign-in redesign."
  },
  {
    "id": "retro-portfolio",
    "title": "First portfolio experiments",
    "summary": "An early personal-site experiment with a character-led layout, preserved as part of the design journey.",
    "intro": "An early personal-site experiment with a character-led layout, preserved as part of the design journey.",
    "stack": [
      "HTML",
      "CSS"
    ],
    "source": "https://github.com/Antagonist01/Portfolio",
    "live": "https://antagonist01.github.io/Portfolio/",
    "label": "Design archive",
    "group": "lab",
    "screenshot": "assets/screenshots/retro-portfolio.webp",
    "alt": "First portfolio experiments public website screenshot",
    "note": "An earlier design experiment using a fictional persona. Refer to the current portfolio and résumé for current professional information."
  },
  {
    "id": "temp-portfolio",
    "title": "The temporary portfolio",
    "summary": "The earlier portfolio that supplied the starting reference for this site: a record of the layout and content before the rebuild.",
    "intro": "The earlier portfolio that supplied the starting reference for this site: a record of the layout and content before the rebuild.",
    "stack": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "source": "https://github.com/Antagonist01/tempPort",
    "live": "https://antagonist01.github.io/tempPort/",
    "label": "Design archive",
    "group": "lab",
    "screenshot": "assets/screenshots/temp-portfolio.webp",
    "alt": "The temporary portfolio public website screenshot",
    "note": "An earlier personal portfolio, preserved as an archive. The current site and résumé carry the updated professional information."
  },
  {
    "id": "portfolio1",
    "title": "Portfolio 1",
    "summary": "A code-window hero, a split layout and a blue-to-purple visual direction.",
    "intro": "A code-window hero, a split layout and a blue-to-purple visual direction.",
    "stack": [
      "React",
      "TypeScript",
      "Vite"
    ],
    "source": "https://github.com/Antagonist01/Portfolio1",
    "live": "https://antagonist01.github.io/Portfolio1/",
    "label": "Earlier portfolio",
    "group": "portfolio",
    "screenshot": "assets/screenshots/portfolio1.webp",
    "alt": "Portfolio 1 public website screenshot",
    "note": "An earlier design, republished with accurate résumé details, real project links and a contact form that opens an email draft. No backend or database is required to explore it."
  },
  {
    "id": "portfolio2",
    "title": "Portfolio 2",
    "summary": "Pastel gradients, a compact hero and a timeline-led experience section.",
    "intro": "Pastel gradients, a compact hero and a timeline-led experience section.",
    "stack": [
      "React",
      "TypeScript",
      "Vite"
    ],
    "source": "https://github.com/Antagonist01/Portfolio2",
    "live": "https://antagonist01.github.io/Portfolio2/",
    "label": "Earlier portfolio",
    "group": "portfolio",
    "screenshot": "assets/screenshots/portfolio2.webp",
    "alt": "Portfolio 2 public website screenshot",
    "note": "An earlier design, republished with accurate résumé details, real project links and a contact form that opens an email draft. No backend or database is required to explore it."
  },
  {
    "id": "portfolio3",
    "title": "Portfolio 3",
    "summary": "A code-panel introduction, interactive skill categories and animated particle connections.",
    "intro": "A code-panel introduction, interactive skill categories and animated particle connections.",
    "stack": [
      "React",
      "TypeScript",
      "Vite"
    ],
    "source": "https://github.com/Antagonist01/Portfolio3",
    "live": "https://antagonist01.github.io/Portfolio3/",
    "label": "Earlier portfolio",
    "group": "portfolio",
    "screenshot": "assets/screenshots/portfolio3.webp",
    "alt": "Portfolio 3 public website screenshot",
    "note": "An earlier design, republished with accurate résumé details, real project links and a contact form that opens an email draft. No backend or database is required to explore it."
  },
  {
    "id": "portfolio4",
    "title": "Portfolio 4",
    "summary": "A spacious layout, responsive project previews and a blue/cyan light-and-dark direction.",
    "intro": "A spacious layout, responsive project previews and a blue/cyan light-and-dark direction.",
    "stack": [
      "React",
      "TypeScript",
      "Vite"
    ],
    "source": "https://github.com/Antagonist01/Portfolio4",
    "live": "https://antagonist01.github.io/Portfolio4/",
    "label": "Earlier portfolio",
    "group": "portfolio",
    "screenshot": "assets/screenshots/portfolio4.webp",
    "alt": "Portfolio 4 public website screenshot",
    "note": "An earlier design, republished with accurate résumé details, real project links and a contact form that opens an email draft. No backend or database is required to explore it."
  }
];

export const flow = {
  brief: { title: 'Start with the actual work.', text: 'Understand the workflow, the people using it, and the manual steps that get in their way.', tools: 'Requirements · workflow mapping · operational context' },
  build: { title: 'Make the useful part work.', text: 'Build focused interfaces, connect the data, and give each part of the system a clear responsibility.', tools: 'Python · JavaScript · SQL · APIs' },
  verify: { title: 'Check more than the happy path.', text: 'Validate inputs, test ownership and data boundaries, and make failures understandable and recoverable.', tools: 'UAT · data validation · regression checks' },
  ship: { title: 'Carry it through delivery.', text: 'Verify the release in its target environment and keep the result maintainable after the first deployment.', tools: 'Git · release validation · dev / stage / prod' },
};

export function filterProjects(category = 'all') {
  return category === 'all' ? projects : projects.filter(project => project.category === category);
}

export function searchPortfolio(query = '') {
  const pages = [
    { type: 'section', id: 'playground', title: 'The playground', detail: 'Live experiments and earlier portfolios', keywords: 'archive designs demos portfolios' },
    { type: 'section', id: 'work', title: 'Selected work', detail: 'Projects and case studies', keywords: 'portfolio projects products' },
    { type: 'section', id: 'capabilities', title: 'Capabilities', detail: 'How I build and work with data', keywords: 'skills python javascript sql automation APIs' },
    { type: 'section', id: 'experience', title: 'Experience', detail: 'Professional work and outcomes', keywords: 'career jobs rmx gamerun' },
    { type: 'section', id: 'about', title: 'About Shivam', detail: 'Background and education', keywords: 'mca bca university delhi' },
    { type: 'section', id: 'contact', title: 'Get in touch', detail: profile.email, keywords: 'email contact linkedin hire' },
  ];
  const items = [...pages, ...[...projects, ...galleryProjects].map(project => ({ type: 'project', id: project.id, title: project.title, detail: project.stack.join(' · '), keywords: project.summary + ' ' + project.stack.join(' ') }))];
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return items.filter(item => terms.every(term => (item.title + ' ' + item.detail + ' ' + item.keywords).toLowerCase().includes(term)));
}

export function contactLink(name, message) {
  const cleanName = name.replace(/[\r\n]+/g, ' ').trim();
  return 'mailto:' + profile.email + '?subject=' + encodeURIComponent('Portfolio enquiry from ' + cleanName) + '&body=' + encodeURIComponent('Hi Shivam,\n\n' + message.trim() + '\n\nFrom: ' + cleanName);
}
