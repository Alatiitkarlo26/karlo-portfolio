import seentaDesktop from '../assets/projects/seenta-desktop.png';
import seentaMobile from '../assets/projects/seenta-mobile.png';
import solevaultsDesktop from '../assets/projects/solevaults-desktop.png';
import solevaultsMobile from '../assets/projects/solevaults-mobile.png';
import imcodeDesktop from '../assets/projects/imcode-desktop.png';

export const profile = {
  fullName: 'Jian Karlo Huertas Alatiit',
  shortName: 'Karlo Alatiit',
  brandMark: 'Personal Portfolio',
  role: 'BS Information Technology Student',
  school: 'Polytechnic University of the Philippines (PUP) – Biñan Campus',
  bio: "I'm Jian Karlo Alatiit—an IT student who loves turning ideas into working software. I'm always exploring better ways to design, structure, and ship projects that solve genuine problems.",
  education: [
    {
      id: 'pup-binan',
      school: 'Polytechnic University of the Philippines (PUP) – Biñan Campus',
      period: '2024 – Present',
      program: 'Bachelor of Science in Information Technology',
    },
    {
      id: 'bcshs-san-antonio',
      school: 'Biñan City Senior High School – San Antonio Campus',
      period: '2022 – 2024',
      program: 'Senior High School',
    },
  ],
  contacts: {
    email: 'karloalatiit0@gmail.com',
    phone: '09940914761',
    githubHandle: 'Alatiitkarlo26',
    githubUrl: 'https://github.com/Alatiitkarlo26',
    facebookLabel: 'Karlo Alatiit',
    facebookUrl: 'https://www.facebook.com/Jiannnnn10',
    instagramHandle: 'jiannnyouknow',
    instagramUrl: 'https://www.instagram.com/jiannnyouknow',
  },
};

export const credentials = [
  {
    id: 'presidents-lister',
    title: '1st & 2nd Year President’s Lister',
    category: 'Academic Honor',
    detail: 'Recognized for sustained academic excellence in BS Information Technology.',
    expandedDetail:
      'Maintained top academic standing across consecutive college years while shipping full-stack campus and systems projects alongside coursework.',
  },
  {
    id: 'high-honors-g12',
    title: 'Grade 12 — With High Honors',
    category: 'Academic Honor',
    detail: 'Graduated Senior High School with High Honors distinction.',
    expandedDetail:
      'Balanced graduating academic requirements with student leadership and early software programming projects.',
  },
  {
    id: 'high-honors-g11',
    title: 'Grade 11 — With High Honors',
    category: 'Academic Honor',
    detail: 'Maintained High Honors standing throughout Grade 11.',
    expandedDetail:
      'Consistent honor-roll performance across STEM/ICT foundational subjects.',
  },
  {
    id: 'student-president',
    title: 'Grade 11 – 12 Class President',
    category: 'Leadership',
    detail: 'Led student coordination, class initiatives, and extracurricular activities.',
    expandedDetail:
      'Acted as primary liaison between students and faculty, organizing schedules, events, and peer support.',
  },
  {
    id: 'dspc-journalism',
    title: 'DSPC Biñan City — Column Editorial Journalism Top 9',
    category: 'Editorial & Writing',
    detail: 'Placed Top 9 in Division Schools Press Conference editorial column writing.',
    expandedDetail:
      'Trained clear, persuasive technical and editorial writing—skills that directly carry over into documentation, UX copy, and project specs.',
  },
];

export const projects = [
  {
    id: 'project-seentaa',
    title: 'Project SEENta',
    subtitle: 'Peer-to-Peer Lost & Found Management System',
    category: 'Full-Stack Web',
    featured: true,
    summary:
      'A campus-wide property recovery platform built for PUP Biñan (Main & CITE Campuses) featuring challenge-response ownership verification, safe-exchange zone coordination, and a mutual turnover ledger.',
    architecture: [
      'Two-way automated matching engine pairing newly reported lost and found items',
      'Challenge-response ownership verification with proof attachments',
      'Direct in-app messaging & mutual SHA-256 turnover confirmation',
    ],
    flowNodes: [
      {
        id: 'intake',
        label: 'Report & Intake',
        layer: 'React + Vite UI',
        detail:
          'Students submit lost reports or found item posts with campus zone tags and photo uploads stored in Supabase buckets.',
      },
      {
        id: 'matcher',
        label: 'Two-Way Matcher',
        layer: 'Node.js Engine',
        detail:
          'Cross-references newly posted found items against unresolved lost reports and dispatches instant notifications and digests.',
      },
      {
        id: 'verify',
        label: 'Challenge-Response',
        layer: 'Verification Layer',
        detail:
          'Claimants provide private identifying details or serial proof under an Academic Honesty declaration before unlocking safe-zone chat.',
      },
      {
        id: 'ledger',
        label: 'SHA-256 Turnover',
        layer: 'Supabase Ledger',
        detail:
          'Both finder and claimant confirm physical handover in person to record an immutable SHA-256 transaction signature.',
      },
    ],
    stack: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Supabase', 'Vercel', 'Render'],
    repoUrl: 'https://github.com/Alatiitkarlo26/Project-SEENtaa',
    liveUrl: 'https://seenta.vercel.app',
    preview: {
      desktop: seentaDesktop,
      mobile: seentaMobile,
      urlLabel: 'seenta.vercel.app',
      alt: 'Project SEENta live web portal showing the PUP Biñan Lost & Found sign-in screen',
      caption: 'Live deployment captured from seenta.vercel.app',
    },
    screenshotStatus: 'Live capture from seenta.vercel.app (Desktop & Mobile)',
    year: 'College Project',
  },
  {
    id: 'solevaults',
    title: 'Solevaults',
    subtitle: 'Footwear E-Commerce Web Application',
    category: 'Web Apps',
    featured: false,
    summary:
      'A full-stack storefront with catalog browsing, user authentication, shopping cart, checkout processing, profile management, and an administration panel.',
    architecture: [
      'PHP server-rendered views paired with modular REST-style API endpoints',
      'Session-based authentication, user profiles, and order submission flow',
      'Admin management dashboard backed by MySQL relational tables',
    ],
    flowNodes: [
      {
        id: 'catalog',
        label: 'Catalog & Cart',
        layer: 'HTML / CSS / JS',
        detail:
          'Shoppers browse footwear listings in products.php and manage active cart items before checkout.',
      },
      {
        id: 'auth',
        label: 'Session Auth',
        layer: 'api/login.php',
        detail:
          'Handles login, registration, and profile updates with server-validated PHP sessions.',
      },
      {
        id: 'checkout',
        label: 'Order Submission',
        layer: 'api/submit_order.php',
        detail:
          'Validates cart totals and customer shipping details before writing order records to MySQL.',
      },
      {
        id: 'admin',
        label: 'Admin Panel',
        layer: 'admin.php + MySQL',
        detail:
          'Allows administrators to monitor inventory, inspect orders, and manage customer inquiries.',
      },
    ],
    stack: ['PHP', 'MySQL', 'HTML/CSS', 'JavaScript'],
    repoUrl: 'https://github.com/Alatiitkarlo26/Solevaults',
    liveUrl: null,
    preview: {
      desktop: solevaultsDesktop,
      mobile: solevaultsMobile,
      urlLabel: 'localhost/Solevaults/products.php',
      alt: 'Solevaults Sneaker Vault Collection catalog with category filters and footwear listings',
      caption: 'Captured live from local PHP/MySQL build (Sneaker Vault Collection)',
    },
    screenshotStatus: 'Live PHP/MySQL capture (Desktop & Mobile)',
    year: 'Web Systems',
  },
  {
    id: 'im-code',
    title: 'IM-CODE',
    subtitle: 'Guitar Inventory Management & Staff Terminal',
    category: 'Web Apps',
    featured: false,
    summary:
      'An inventory tracking dashboard and staff terminal for managing guitar stock, authentication, and store transactions against a MySQL database.',
    architecture: [
      'Authenticated staff terminal and inventory dashboard interface',
      'Server-side action processing and stock updates in PHP',
      'Structured MySQL database schema (guitarinventory_db.sql)',
    ],
    flowNodes: [
      {
        id: 'login',
        label: 'Staff Gate',
        layer: 'ui/authenticate.php',
        detail:
          'Authenticates store staff sessions before granting access to stock controls and point-of-sale actions.',
      },
      {
        id: 'terminal',
        label: 'Staff Terminal',
        layer: 'ui/staff-terminal.php',
        detail:
          'Streamlined terminal interface for fast inventory lookup, stock adjustments, and sales logging.',
      },
      {
        id: 'processor',
        label: 'Action Handler',
        layer: 'ui/process_actions.php',
        detail:
          'Processes create, update, and stock deduction requests securely on the PHP backend.',
      },
      {
        id: 'db',
        label: 'Inventory Schema',
        layer: 'guitarinventory_db.sql',
        detail:
          'MySQL relational database preserving guitar models, stock counts, and transaction history.',
      },
    ],
    stack: ['PHP', 'MySQL', 'HTML/CSS', 'JavaScript'],
    repoUrl: 'https://github.com/Alatiitkarlo26/IM-CODE',
    liveUrl: null,
    preview: {
      desktop: imcodeDesktop,
      mobile: null,
      urlLabel: 'localhost/IM-CODE/ui/dashboard.php',
      alt: 'IM-CODE Fretboard Enterprise Admin Console showing live MySQL guitar inventory matrix',
      caption: 'Captured live from local PHP/MySQL build (Fretboard Admin Console)',
    },
    screenshotStatus: 'Live PHP/MySQL capture (Desktop Console)',
    year: 'Inventory System',
  },
  {
    id: 'order-status',
    title: 'Gadget Store Order & Status',
    subtitle: 'Multi-Layer C# Order Processing System',
    category: 'Systems & C#',
    featured: false,
    summary:
      'A multi-project .NET application separating models, data persistence, and application services to manage gadget orders, transaction records, and email notifications.',
    architecture: [
      'Clean layered solution: Models, DataService, AppService, and Console UI',
      'Dual persistence support across JSON records and SQL transactions',
      'Integrated SMTP EmailService for order status notifications',
    ],
    flowNodes: [
      {
        id: 'models',
        label: 'Domain Models',
        layer: 'GadgetStoreModels',
        detail:
          'Defines strongly typed entities for products, customer orders, statuses, and transaction logs.',
      },
      {
        id: 'data',
        label: 'Data Service',
        layer: 'GadgetStoreDataService',
        detail:
          'Supports both JSON file persistence (Products.json, Transactions.json) and SQL storage (transactions.sql).',
      },
      {
        id: 'engine',
        label: 'Store Engine',
        layer: 'GadgetStoreAppService',
        detail:
          'Executes core order validation, status transitions, and business rules independently of the UI.',
      },
      {
        id: 'notify',
        label: 'Email Dispatch',
        layer: 'EmailService.cs',
        detail:
          'Reads SMTP configuration from appsettings.json to send automated order status updates.',
      },
    ],
    stack: ['C#', '.NET', 'SQL', 'JSON'],
    repoUrl: 'https://github.com/Alatiitkarlo26/Alatiit_OrderAndOrderStatus',
    liveUrl: null,
    preview: null,
    consoleReplay: true,
    screenshotStatus: 'Interactive C# console replay available in Preview Frame',
    year: 'OOP / Systems',
  },
];

export const skillGroups = [
  {
    id: 'languages',
    title: 'Languages',
    description: 'Core programming and query languages across web and systems coursework.',
    items: [
      {
        name: 'Java',
        summary: 'Object-oriented programming, data structures, and desktop coursework in Apache NetBeans.',
        projects: [],
      },
      {
        name: 'HTML / CSS / JavaScript',
        summary: 'Semantic markup, modern CSS layout, and client-side interactivity across all web builds.',
        projects: ['Project SEENta', 'Solevaults', 'IM-CODE'],
      },
      {
        name: 'C#',
        summary: 'Multi-layered .NET architecture separating domain models, data services, and app logic.',
        projects: ['Gadget Store Order & Status'],
      },
      {
        name: 'C++',
        summary: 'Foundational algorithms, memory logic, and structured programming exercises.',
        projects: [],
      },
      {
        name: 'SQL',
        summary: 'Relational schema design, joins, and transaction queries across MySQL and Postgres.',
        projects: ['Project SEENta', 'Solevaults', 'IM-CODE', 'Gadget Store Order & Status'],
      },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Component-driven interfaces with responsive layout and modern CSS.',
    items: [
      {
        name: 'JavaScript',
        summary: 'Asynchronous client logic, API integration, state management, and DOM workflows.',
        projects: ['Project SEENta', 'Solevaults', 'IM-CODE'],
      },
      {
        name: 'React',
        summary: 'Modular UI components, hooks, accessibility patterns, and multi-view applications.',
        projects: ['Project SEENta'],
      },
      {
        name: 'Vite',
        summary: 'Fast HMR development environment and optimized production asset bundling.',
        projects: ['Project SEENta'],
      },
      {
        name: 'Tailwind CSS',
        summary: 'Design-token styling, responsive grids, and consistent spacing hierarchies.',
        projects: ['Project SEENta'],
      },
    ],
  },
  {
    id: 'backend-db',
    title: 'Backend & Data',
    description: 'Server logic, authentication, and relational data modeling.',
    items: [
      {
        name: 'Node.js',
        summary: 'REST API services, email digests, storage migration scripts, and server workflows.',
        projects: ['Project SEENta'],
      },
      {
        name: 'Supabase',
        summary: 'PostgreSQL hosting, Row-Level Security policies, auth, and media storage buckets.',
        projects: ['Project SEENta'],
      },
      {
        name: 'Neon',
        summary: 'Serverless PostgreSQL branching and cloud database experimentation.',
        projects: [],
      },
      {
        name: 'MySQL',
        summary: 'Relational tables for e-commerce orders, inventory stock, and user accounts.',
        projects: ['Solevaults', 'IM-CODE'],
      },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    description: 'Design, IDE, database administration, and deployment workflow.',
    items: [
      {
        name: 'GitHub',
        summary: 'Version control, repository collaboration, and GitHub Actions automation.',
        projects: ['Project SEENta', 'Solevaults', 'IM-CODE', 'Gadget Store Order & Status'],
      },
      {
        name: 'Figma',
        summary: 'Interface wireframing, visual hierarchy exploration, and component planning.',
        projects: ['Project SEENta'],
      },
      {
        name: 'Vercel',
        summary: 'Zero-config frontend deployments and preview environments for React apps.',
        projects: ['Project SEENta'],
      },
      {
        name: 'Render',
        summary: 'Cloud deployment for live Node.js backend APIs and status endpoints.',
        projects: ['Project SEENta'],
      },
      {
        name: 'VS Code',
        summary: 'Primary daily editor for JavaScript, React, PHP, and SQL development.',
        projects: ['Project SEENta', 'Solevaults', 'IM-CODE'],
      },
      {
        name: 'Visual Studio',
        summary: 'Solution management, debugging, and multi-project C# / .NET builds.',
        projects: ['Gadget Store Order & Status'],
      },
      {
        name: 'MySQL Workbench',
        summary: 'Visual ER schema design, query testing, and local SQL administration.',
        projects: ['Solevaults', 'IM-CODE'],
      },
      {
        name: 'Apache NetBeans',
        summary: 'Java IDE used for object-oriented coursework and desktop project builds.',
        projects: [],
      },
    ],
  },
];

export const typingSnippets = [
  {
    id: 'react',
    label: 'React / JS',
    source: 'Project SEENta — Matching Filter',
    code: `const matches = items.filter((item) => item.campus === zone && !item.claimed);`,
  },
  {
    id: 'csharp',
    label: 'C# / .NET',
    source: 'Gadget Store — Order Engine',
    code: `public bool UpdateStatus(int orderId, OrderState next) => _repo.Save(orderId, next);`,
  },
  {
    id: 'sql',
    label: 'SQL',
    source: 'Supabase — Contact Inbox',
    code: `SELECT sender_name, subject FROM contact_messages ORDER BY created_at DESC LIMIT 10;`,
  },
  {
    id: 'php',
    label: 'PHP / MySQL',
    source: 'IM-CODE — Stock Update',
    code: `$stmt = $pdo->prepare("UPDATE guitars SET stock = stock - ? WHERE id = ?");`,
  },
];
