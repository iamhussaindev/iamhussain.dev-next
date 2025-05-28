import { IconLink } from '@tabler/icons-react'
import Link from 'next/link'

export const projects = [
  {
    title: 'D3 App',
    images: ['/images/projects/d3-1.png'],
    screenshots: ['/images/projects/d3-1.png', '/images/projects/d3-2.png', '/images/projects/d3-3.png', '/images/projects/d3-4.png'],
    description: 'D3 App is a platform for tokenizing domains as real-world assets',
    content:
      "The world’s first DomainFi network to tokenize 362M+ existing and future domains as real-world assets. I've been part of this project for over 2 years and have been working on the frontend and backend of the project. Including Dashboard, App, and API.",
    color: '#ffa69e',
    gradient: 'linear-gradient(120deg, #f6d365 0%, #fda085 100%)',
    slug: 'd3-app',
    highlight: true,
    client: 'D3 Inc',
    duration: '2 years',
    techStack: [
      'Next.js',
      'Styled Components',
      'TypeScript',
      'Nest.js',
      'PostgreSQL',
      'Docker',
      'AWS',
      'CI/CD',
      'TypeORM',
      'GraphQL',
      'Swagger Docs',
      'Stripe',
      'SendGrid',
      'Metabase',
      'React Hook Form',
      'React Query',
      'React Router',
      'Web3',
    ],
    year: 2024,
    about: () => (
      <div>
        <div className="flex gap-2 mb-8">
          <IconLink />
          <Link href="https://d3.app" target="_blank">
            Check d3.app
          </Link>
        </div>
        <p className="text-md space-y-2 leading-8 text-secondary mb-8">
          This project was built with Next.js, Styled Components, TypeScript, and Nest.js. I&apos;ve been working on the frontend and backend of the project. Including Dashboard, App, and API.
        </p>
        <p className="text-md space-y-2 leading-8 text-secondary mb-8">
          Over a 2–3-year engagement, I architected and delivered end-to-end functionality for the D3 app, driving both backend and frontend excellence. You collaborated closely with designers,
          product managers, and engineers to build a scalable, feature-rich platform that empowers internal teams and external partners alike.
        </p>
        <p className="text-lg space-y-2 leading-8 primary mb-8">
          <b>Key Features & Deliverables</b>
        </p>
        <ol className="list-decimal list-inside text-md space-y-8 leading-8 text-secondary mb-12">
          <li className="mb-4">
            <b className="text-lg">Robust Authentication & Security:</b>
            <ul className="list-disc list-inside text-secondary ml-4">
              <li>
                <b>Wallet Connect Modules</b>: Integrated Web3 wallet connectivity to enable seamless, secure user sign-on and transaction signing.
              </li>
              <li>
                <b>Social Media Authentication</b>: Implemented OAuth flows for Google, Facebook, and Twitter, accelerating user onboarding and reducing friction.
              </li>
            </ul>
          </li>
          <li className="mb-4">
            <b className="text-lg">Dynamic Campaign & Profile Management</b>
            <ul className="list-disc list-inside text-secondary ml-4">
              <li>
                <b>Campaign Modules</b>: Developed rich campaign creation and management interfaces, empowering marketing teams to launch targeted initiatives.
              </li>
              <li>
                <b>Profile Management</b>: Devised a full-lifecycle user profile system with granular permission controls, ensuring data integrity and user privacy.
              </li>
            </ul>
          </li>
          <li className="mb-4">
            <b className="text-lg">Next-Gen Dashboard & Administrative Portal</b>
            <ul className="list-disc list-inside text-secondary ml-4">
              <li>
                <b>Customizable Workspaces</b>: Architected multi-tenant dashboards with role-based access, enabling partners to configure their own views and KPIs.
              </li>
              <li>
                <b>Entity Control Center</b>: Led the design of the core dashboard to orchestrate domains, registries, and partner onboarding flows.
              </li>
            </ul>
          </li>
          <li className="mb-4">
            <b className="text-lg">Enterprise-Grade Developer Portal</b>
            <ul className="list-disc list-inside text-secondary ml-4">
              <li>
                <b>API Key Management</b>: Built a self-service portal for external developers to provision API keys, monitor usage, and access interactive API docs.
              </li>
              <li>
                <b>API Documentation</b>: Created comprehensive API documentation with Swagger UI, enabling developers to understand and integrate with the platform easily.
              </li>
              <li>
                <b>API Key Management</b>: Built a self-service portal for external developers to provision API keys, monitor usage, and access interactive API docs.
              </li>
              <li>
                <b>Widget Marketplace</b>: Exposed reusable front-end components and widgets, driving ecosystem adoption and reducing time-to-market for integrations.
              </li>
            </ul>
          </li>
          <li className="mb-4">
            <b className="text-lg">Scalable Backend Architecture</b>
            <ul className="list-disc list-inside text-secondary ml-4">
              <li>
                <b>NestJS Microservices</b>: Implemented indexers, background workers, and schedulers to process asynchronous tasks reliably at scale.
              </li>
              <li>
                <b>GraphQL & RESTful APIs</b>: Leveraged TypeORM query builders to author performant GraphQL resolvers and REST endpoints.
              </li>
              <li>
                <b>Database Optimization</b>: Implemented caching strategies, index optimizations, and query improvements to ensure high-performance data retrieval and storage.
              </li>
            </ul>
          </li>
          <li className="mb-4">
            <b className="text-lg">Automated Email & Notification Systems</b>
            <ul className="list-disc list-inside text-secondary ml-4">
              <li>
                <b>SendGrid Integration</b>: Embedded customizable email templates within the admin dashboard, enabling real-time transactional and marketing communications.
              </li>
            </ul>
          </li>
          <li className="mb-4">
            <b className="text-lg">Data Visualization & Analytics</b>
            <ul className="list-disc list-inside text-secondary ml-4">
              <li>
                <b>Real-Time Analytics</b>: Implemented real-time analytics dashboards to track user engagement, campaign performance, and platform health.
              </li>
              <li>
                <b>Metabase Charts</b>: Embedded interactive charts directly into partner dashboards, delivering actionable insights without context switching.
              </li>
              <li>
                <b>Custom Reporting</b>: Designed bespoke analytics modules to track usage metrics, transaction volumes, and partner performance.
              </li>
            </ul>
          </li>
          <li className="mb-4">
            <b className="text-lg">Payment & Monetization Flows</b>
            <ul className="list-disc list-inside text-secondary ml-4">
              <li>
                <b>Stripe Integration</b>: Seamlessly incorporated Stripe checkout and subscription management, streamlining payment processing across the platform.
              </li>
            </ul>
          </li>
        </ol>
      </div>
    ),
  },
  {
    done: true,
    title: 'D3 Dashboard',
    description: 'High quality dashboard for a platform or online web3 domains',
    images: ['/images/projects/dashboard.png'],
    content: 'High quality dashboard for a platform or online web3 domains, with a focus on user experience and design. Built to manage domains, registries, and partner onboarding flows.',
    color: '#b8f2e6',
    gradient: 'radial-gradient(circle 248px at center, #16d9e3 0%, #30c7ec 47%, #46aef7 100%)',
    slug: 'd3-dashboard',
    highlight: true,
    headerImage: '/images/projects/dashboard-header.png',
    screenshots: [
      '/images/projects/dashboard.png',
      '/images/projects/dashboard-1.png',
      '/images/projects/dashboard-2.png',
      '/images/projects/dashboard-3.png',
      '/images/projects/dashboard-4.png',
      '/images/projects/dashboard-5.png',
      '/images/projects/dashboard-6.png',
      '/images/projects/dashboard-7.png',
      '/images/projects/dashboard-8.png',
    ],
    role: 'Full Stack Developer',
    client: 'D3 Inc',
    techStack: ['React', 'Vite.js', 'Tailwind CSS', 'TypeScript', 'NodeJS', 'GraphQL', 'PostgreSQL', 'Docker', 'AWS', 'CI/CD'],
    duration: '6 months',
    about: () => (
      <ul className="list-disc list-inside text-md space-y-2 leading-8 text-secondary">
        <li>
          <b>Authentication System</b>: 2FA, Google SSO, email‐code login flow and standard email/password authentication for robust security.
        </li>
        <li>
          <b>User &amp; Registry Management</b>: Dynamic, paginated lists and filters for Users, Registries, Registrars, Wallets and more, with front‐end workspace customization per role.
        </li>
        <li>
          <b>Full CRUD Operations</b>: Create, Read, Update and Delete workflows implemented across all database entities via REST &amp; GraphQL endpoints.
        </li>
        <li>
          <b>Custom React Hooks</b>: Encapsulated data‐fetching, caching and mutation logic into reusable hooks for cleaner component code and faster iteration.
        </li>
        <li>
          <b>GraphQL Codegen Integration</b>: CI/CD–driven code generation of TypeScript types and query/mutation builders directly from backend schemas, ensuring end‐to‐end type safety.
        </li>
        <li>
          <b>Admin Panel Architecture</b>: Engineered from scratch with React, TypeScript and Tailwind CSS—modular, responsive and optimized for large‐scale data management.
        </li>
        <li>
          <b>CI/CD Automation</b>: GitHub Actions pipeline running linting, Jest &amp; Cypress tests, GraphQL codegen and Docker builds, auto‐deploying to AWS ECS.
        </li>
        <li>
          <b>Web3 Integration</b>: Seamless connection to blockchain services for on‐chain token registry, order tracking and transaction log display within the dashboard.
        </li>
        <li>
          <b>Performance &amp; Observability</b>: Lazy‐loaded routes, memoized hooks, and integrated monitoring (Prometheus &amp; Grafana) to maintain sub‐200 ms page loads under heavy load.
        </li>
      </ul>
    ),
  },
  {
    title: 'NFT Generator',
    images: ['/images/projects/ngen.png'],
    description: 'A tool developed to generate NFTs',
    content: 'Tool to generate NFT Collection using trait images and attributes and publish them on popular NFT marketplace for trading NFTs is OpenSea.',
    color: '#392f5a',
    slug: 'nft-generator',
    client: 'Opsjet (Fred Hsu)',
    year: 2021,
    duration: '2 months',
    screenshots: ['/images/projects/ngen-1.png', '/images/projects/ngen-3.png'],
    techStack: ['Next.js', 'RestAPI', 'Node Canvas', 'Tailwind CSS', 'Sharp'],
    about: () => (
      <div>
        <p className="text-md space-y-2 leading-8 text-secondary mb-12">
          This app was developed for a web3 client to generate NFT collections using trait images and attributes. The app is built with Next.js and RestAPI. It was developed in 2022. The main features
          of the app was to generate NFTs with different traits and attributes and render them in High-quality images in the backend using Image Canvas Library. It autogenerated metadata for each NFT
          as JSON file packed with a data ready to be uploaded on popular NFT marketplaces like OpenSea, Xverse, etc.
        </p>
        <Link href="https://opensea.io/collection/ganzevilcorp" target="_blank" className="text-primary mt-12 flex items-center gap-2">
          <IconLink />
          <b>Ganz Evil Corp</b>: One of the Collection published on OpenSea using this tool
        </Link>
        <ul className="list-disc list-inside text-md space-y-2 leading-8 text-secondary mt-12">
          <li>The tool had feature to generate images specified for with different trait proportions.</li>
          <li>
            <b>Next.js</b> - A React framework for building server-side rendered (SSR) web applications.
          </li>
          <li>
            <b>RestAPI</b> - A lightweight API for generating NFTs.
          </li>
          <li>
            <b>Image Canvas Library</b> - A library for generating high-quality images in the backend.
          </li>
          <li>Tool was completely designed and developed by me.</li>
        </ul>
      </div>
    ),
  },
  {
    title: 'Reel8',
    images: ['/images/projects/reel8-1.png'],
    screenshots: ['/images/projects/reel8-1.png', '/images/projects/reel8-2.png', '/images/projects/reel8-3.png'],
    description: 'A video based NFT marketplace',
    highlight: true,
    content:
      'Reel8 is a video based NFT marketplace where content creators can sell premium videos as NFTs. The app was built to share exclusive content with their audience, and to create a new revenue stream for content creators. Video like BTS of a movie, or a behind the scenes of a music video, etc.',
    color: '#dd2d4a',
    gradient: 'linear-gradient(120deg, #f6d365 0%, #fda085 100%)',
    about: () => (
      <div>
        <p className="text-md space-y-2 leading-8 text-[var(--text-secondary)] mb-12">
          My Major role in this project was to build the backend for the app. I was responsible for the database design, and the API design. I also built the admin panel for the app.I developed the
          critical features of the front-end like user authentication, purchasing NFT token using ETH, and viewing the secure video content with Cloudflare Security.
        </p>

        <ul className="list-disc list-inside text-md space-y-2 leading-8 text-[var(--text-secondary)] mt-12">
          <li>
            <b>Built on Next.js</b> - A React framework for building server-side rendered (SSR) web applications.
          </li>
          <li>
            <b>PostgreSQL</b> - A relational database management system.
          </li>
          <li>
            <b>Node Canvas</b> - A library for generating images in the backend.
          </li>
          <li>
            <b>Tailwind CSS</b> - A utility-first CSS framework for rapidly building custom designs.
          </li>
          <li>
            <b>Cloudflare Security</b> - A security platform for securing the app.
          </li>
          <li>
            <b>Cloudflare Secured Video</b> - A video streaming platform for securely streaming video content.
          </li>
        </ul>
      </div>
    ),
    slug: 'reel8',
    year: 2023,
    techStack: ['Next.js', 'React', 'RestAPI', 'PostgreSQL', 'Node Canvas', 'Tailwind CSS', 'Sharp'],
    role: 'Full Stack Developer',
    duration: '6 months',
    client: 'Opsjet (Fred Hsu)',
    headerImage: '/images/projects/reel8-header.png',
  },
  {
    title: 'Building Bazaar App',
    images: ['/images/projects/bb/project-image.png'],
    description: 'A platform for buying and selling construction materials, services and more',
    content:
      'Building Bazaar App is a platform for buying and selling construction materials, services and more. It was built to help construction companies and individuals to find the best materials and services for their projects. It was built using ReactJS, NodeJS, ExpressJS, MongoDB, and custom styled components.',
    color: '#ffa69e',
    gradient: 'linear-gradient(120deg, #f6d365 0%, #fda085 100%)',
    slug: 'building-bazaar-app',
    year: 2019,
    screenshots: [
      '/images/projects/bb/1.png',
      '/images/projects/bb/2.png',
      '/images/projects/bb/3.png',
      '/images/projects/bb/4.png',
      '/images/projects/bb/5.png',
      '/images/projects/bb/6.png',
      '/images/projects/bb/7.png',
      '/images/projects/bb/8.png',
      '/images/projects/bb/9.png',
      '/images/projects/bb/10.png',
      '/images/projects/bb/11.png',
      '/images/projects/bb/12.png',
      '/images/projects/bb/13.png',
      '/images/projects/bb/14.png',
      '/images/projects/bb/15.png',
      '/images/projects/bb/16.png',
      '/images/projects/bb/17.png',
      '/images/projects/bb/18.png',
      '/images/projects/bb/19.png',
      '/images/projects/bb/20.png',
      '/images/projects/bb/21.png',
      '/images/projects/bb/22.png',
      '/images/projects/bb/23.png',
      '/images/projects/bb/24.png',
      '/images/projects/bb/25.png',
      '/images/projects/bb/26.png',
      '/images/projects/bb/28.png',
      '/images/projects/bb/29.png',
      '/images/projects/bb/30.png',
      '/images/projects/bb/31.png',
      '/images/projects/bb/32.png',
      '/images/projects/bb/33.png',
      '/images/projects/bb/34.png',
    ],
    techStack: ['React', 'Next.js', 'Tailwind CSS', 'TypeScript', 'Node.js', 'Express', 'MongoDB'],
    role: 'Full Stack Developer',
    duration: '6 months',
    client: 'Building Bazaar',
    screenShotColumn: 4,
    headerImage: '/images/projects/bb/project-image.png',
    highlight: false,
    about: () => (
      <div>
        <p className="text-md space-y-2 leading-8 text-secondary">Building Bazaar App is a platform for buying and selling construction materials, services and more.</p>
        <p className="text-md space-y-2 leading-8 text-secondary mt-2">Features</p>
        <ul className="list-disc list-inside text-md space-y-2 leading-8 text-secondary mt-2">
          <li>
            <b>User Authentication</b> - User can sign up, login using email, password, phone number etc
          </li>
          <li>
            <b>User Profile</b> - User can view their profile and edit their profile.
          </li>
          <li>Sellers can create their business profile and list their products and services.</li>
          <li>Buyers can search for products and services by name, category, location, price, etc.</li>
          <li>Custom search engine for products and services based on nearest location.</li>
          <li>
            <b>Admin Panel</b> - Admin can manage users, products, services, orders, etc.
          </li>
          <li>
            <b>Payment Gateway</b> - Integrated with Razorpay for secure payments.
          </li>
          <li>
            <b>Analytics</b> - Integrated with Google Analytics for tracking user behavior.
          </li>
          <li>
            <b>SEO</b> - Optimized for SEO.
          </li>
          <li></li>
        </ul>
        <ul className="list-disc list-inside text-md space-y-2 leading-8 text-secondary mt-2">
          <li>
            <b>ReactJS</b> - A JavaScript library for building user interfaces.
          </li>
          <li>
            <b>NodeJS</b> - A JavaScript runtime built on Chrome&apos;s V8 JavaScript engine.
          </li>
          <li>
            <b>ExpressJS</b> - A fast, unopinionated, minimalist web framework for Node.js.
          </li>
          <li>
            <b>MongoDB</b> - A NoSQL database for storing construction materials and services.
          </li>
          <li>
            <b>Styled Components</b> - A library for building custom styled components.
          </li>
        </ul>
      </div>
    ),
  },
  {
    title: 'Web3 Poker Game',
    images: ['/images/projects/poker.png'],
    description: 'A poker game built using Next.js, TypeScript, Framer Motion, and Tailwind CSS',
    content:
      'A poker game built using Next.js, TypeScript, Framer Motion, and Tailwind CSS. It was built to use and earn crypto currency named CBC coins. It was played using NFT Tokens as Poker Cards',
    slug: 'web3-poker-game',
    color: '#deb900',
    client: 'CBC.network (Opsjet)',
    techStack: ['Next.js', 'TypeScript', 'Framer Motion', 'Tailwind CSS'],
    role: 'Front Developer',
    duration: '3 month',
    highlight: false,
    about: () => (
      <div>
        <p className="text-md space-y-2 leading-8 text-secondary">
          A poker game built using Next.js, TypeScript, Framer Motion, and Tailwind CSS. It was built to use and earn crypto currency named CBC coins. It was played using NFT Tokens as Poker Cards
        </p>
        <ul className="list-disc list-inside text-md space-y-2 leading-8 text-secondary mt-2">
          <li>
            <b>Next.js</b> - A React framework for building server-side rendered (SSR) web applications.
          </li>
          <li>
            <b>TypeScript</b> - A superset of JavaScript that adds static typing.
          </li>
          <li>
            <b>Framer Motion</b> - A library for animating React components.
          </li>
          <li>
            <b>Tailwind CSS</b> - A utility-first CSS framework for rapidly building custom designs.
          </li>
          <li>
            <b>CBC Coins</b> - A crypto currency used to play the poker game.
          </li>
        </ul>
      </div>
    ),
  },
  {
    title: 'Islamic Calendar',
    description: 'Islamic / Hijri Calendar, a calendar app for the Dawoodi Bohra Community',
    content:
      'Calendar made for islamic community to find the Hijri dates. It follows a different algorithm which is based on sunrise and sunset. It also also integrated events on specific dates related to islamic culture, specifically for Dawoodi Bohra community.',
    color: '#cc2f5c',
    gradient: 'linear-gradient(120deg, #f6d365 0%, #fda085 100%)',
    slug: 'hijri-calendar',
    screenshots: ['/images/projects/hijri-1.png', '/images/projects/hijri-2.png', '/images/projects/hijri-3.png'],
    images: ['/images/projects/hijri-1.png'],
    year: 2023,
    techStack: ['React', 'Next.js', 'Tailwind CSS', 'TypeScript'],
    role: 'Full Stack Developer',
    client: 'Community Project',
    duration: '1 Week',
  },

  {
    title: 'Netflix Redesign',
    description: 'Redesigned Netflix with a new UI/UX',
    content:
      'I reimagined the Netflix homepage as a high-performance, SEO-optimized experience by architecting a React and Next.js foundation that consistently delivers sub-200ms initial renders. Utilizing Tailwind’s utility-first framework—augmented with bespoke SCSS modules—I crafted a unified visual language and fully responsive layout that scales seamlessly across devices. Advanced scroll fluidity powered by Lenis and context-aware micro-animations with Framer Motion breathe life into each content section, transforming passive browsing into an engaging journey. A component-driven structure and custom React hooks ensure rapid iteration cycles, maintainable codebases, and effortless scalability for future feature rollouts',
    images: ['/images/netflix.png'],
    color: '#ffa69e',
    gradient: 'linear-gradient(120deg, #f6d365 0%, #fda085 100%)',
    slug: 'netflix-redesign',
    highlight: true,
    headerImage: '/images/projects/netflix-redesign-1.png',
    role: 'Full Stack Developer',
    client: 'Personal Project',
    techStack: ['React', 'Next.js', 'Tailwind CSS', 'TypeScript', 'Node.js', 'Express', 'MongoDB'],
    screenshots: ['/images/netflix.png', '/images/projects/netflix-redesign-2.png'],
    duration: '2 weeks',
    about: () => (
      <ul className="list-disc list-inside text-md space-y-2 leading-8 text-secondary">
        <li>
          <b>Server-Side Rendering & SEO Optimization:</b> Fast, sub-200 ms initial load with Next.js SSR and metadata management for improved discoverability.
        </li>
        <li>
          <b>Responsive, Utility-First Design:</b> Tailwind CSS–driven layouts supplemented with SCSS modules for pixel-perfect consistency across breakpoints.
        </li>
        <li>
          <b>Hero Content Carousel:</b> Dynamic, autoplaying carousel with pause-on-hover controls and animated transitions to showcase featured titles.
        </li>
        <li>
          <b>Personalized Recommendations Grid:</b> Algorithm-powered rows of suggested titles with hover-triggered previews and smooth lazy loading.
        </li>
        <li>
          <b>Micro-Animations & Transitions:</b> Framer Motion-fueled hover effects, section reveals, and context-aware page transitions that enhance user engagement.
        </li>
        <li>
          <b>Component-Driven Architecture:</b> Reusable, self-contained React components and custom hooks underpinning rapid feature development and maintainable code.
        </li>
        <li>
          <b>Optimized Media Loading:</b> Next.js with automatic resizing, format negotiation, and priority prefetching for hero assets.
        </li>
        <li>
          <b>Accessibility & Theming:</b> ARIA-compliant markup, keyboard navigation support, and a dark-mode toggle for inclusive, on-brand user experiences.
        </li>
      </ul>
    ),
  },
  {
    title: 'Mumino',
    description: 'An app for a islamic community with useful features for Namaz',
    color: '#ff0844',
    gradient: 'linear-gradient(to top, #ff0844 0%, #ffb199 100%)',
    images: ['/images/projects/mumino.png'],
    screenShotColumn: 5,
    screenshots: [
      '/images/projects/mumino/screenshot_1.png',
      '/images/projects/mumino/screenshot_2.png',
      '/images/projects/mumino/screenshot_3.png',
      '/images/projects/mumino/screenshot_4.png',
      '/images/projects/mumino/screenshot_5.png',
      '/images/projects/mumino/screenshot_6.png',
      '/images/projects/mumino/screenshot_7.png',
      '/images/projects/mumino/screenshot_8.png',
      '/images/projects/mumino/screenshot_9.png',
      '/images/projects/mumino/screenshot_10.png',
      '/images/projects/mumino/screenshot_11.png',
      '/images/projects/mumino/screenshot_12.png',
      '/images/projects/mumino/screenshot_13.png',
      '/images/projects/mumino/screenshot_14.png',
      '/images/projects/mumino/screenshot_15.png',
      '/images/projects/mumino/screenshot_16.png',
      '/images/projects/mumino/screenshot_17.png',
      '/images/projects/mumino/screenshot_18.png',
    ],
    isMobile: true,
    slug: 'mumino',
    client: 'Mumino Team',
    content:
      'This was an app made for the Dawoodi Bohra Community People who are sub-sect of Shia Muslims. They are technically advanced community which gave me opportunity to develop an online presence through a app which can fullfil daily requirements like checking Hijri Calendar, Viewing Isalmic documents for reciting islamic verses from Quran and other content. It also has an audio player which streams islamic audios and tunes. It also had listings of various piligrim places and other important information',
    role: 'Full Stack Developer',
    duration: '1 year',
    techStack: ['React Native', 'Expo', 'Tailwind CSS', 'TypeScript'],
    highlight: true,
    about: () => (
      <div>
        <ul className="list-disc list-inside text-md space-y-2 leading-8 text-secondary">
          <li>This App was built using React Native and Styled Components</li>
          <li>It was built using Expo which is a framework for building React Native apps</li>
          <li>The backend of the app was built using NextJS with Rest API</li>
        </ul>
        <h2 className="text-2xl font-bold text-primary mt-12 mb-8">Features</h2>
        <ul className="list-disc list-inside space-y-2 leading-8 text-secondary">
          <li>
            <b>Hijri Calendar</b> - A calendar app for the Dawoodi Bohra Community
          </li>
          <li>
            <b>Audio Player</b> - A audio player for the Dawoodi Bohra Community with features like play, pause, next, previous, and seek, speed control.
          </li>
          <li>
            <b>Islamic PDF Reader</b> - A pdf reader for the Dawoodi Bohra Community
          </li>
          <li>
            <b>Namaz Time</b> - A namaz time app for the Dawoodi Bohra Community
          </li>
          <li>
            <b>Information Listings</b> - A list of information for the Islamic community
          </li>
        </ul>
      </div>
    ),
  },
  {
    title: 'Moxai',
    description: 'Landing page for a web development agency',
    images: ['/images/projects/moxai-1.png'],
    screenshots: ['/images/projects/moxai-1.png', '/images/projects/moxai-2.png', '/images/projects/moxai-3.png', '/images/projects/moxai-4.png', '/images/projects/moxai-5.png'],
    color: '#fdc5f5',
    gradient: 'linear-gradient(to top, #c471f5 0%, #fa71cd 100%)',
    slug: 'moxai',
    headerImage: '/images/projects/moxai-header.png',
    role: 'Full Stack Developer',
    client: 'Web development agency from Mexico',
    techStack: ['React', 'Next.js', 'Tailwind CSS', 'TypeScript', 'Lenis'],
    duration: '3 Weeks',
    highlight: true,
    content: 'Landing page for a web development agency, built with Next.js, Tailwind CSS, TypeScript, and Lenis. Project focused on SEO and performance.',
    about: () => (
      <ul className="list-disc list-inside text-md space-y-2 leading-8 text-secondary">
        <li>
          <b>Next.js Foundation</b>: Hybrid static & server-side rendering with Incremental Static Regeneration (ISR) for blazing performance and fresh content.
        </li>
        <li>
          <b>Modular React Components</b>: Atomic-design pattern using TypeScript + Tailwind CSS for reusable, maintainable UI modules and rapid iteration.
        </li>
        <li>
          <b>Smooth Scrolling (Lenis)</b>: Hardware-accelerated, jank-free scroll experiences orchestrated by Lenis for seamless user engagement.
        </li>
        <li>
          <b>Frame-Perfect Animations (GSAP)</b>: GSAP timelines &amp; ScrollTrigger to choreograph high-impact animations without sacrificing responsiveness.
        </li>
        <li>
          <b>SEO-First Strategy</b>: Dynamic meta tags, Open Graph, JSON-LD structured data, sitemap generation, and robots.txt for optimal crawlability.
        </li>
        <li>
          <b>Pixel-Perfect Design</b>: Figma → Tailwind CSS translation with strict design tokens and sub-pixel accuracy across all viewports.
        </li>
        <li>
          <b>Image Optimization &amp; CDN</b>: Next.js Image component with AVIF/WebP fallbacks, integrated with CloudFront CDN for minimal Time to Interactive.
        </li>
        <li>
          <b>TypeScript-Driven Quality</b>: End-to-end type safety to eliminate runtime errors and accelerate developer onboarding with self-documenting code.
        </li>
        <li>
          <b>Performance Monitoring</b>: Lighthouse CI in the CI/CD pipeline and Real User Monitoring probes to catch regressions and maintain 90+ Lighthouse scores.
        </li>
      </ul>
    ),
  },
  {
    title: 'Keep Redesign',
    description: 'Redesigned Keep with a new UI/UX',
    images: ['/images/projects/keep.png'],
    color: '#faf3dd',
    gradient: 'linear-gradient(to top, #ff0844 0%, #ffb199 100%)',
    slug: 'keep-redesign',
    highlight: false,
    headerImage: '/images/projects/keep-header.png',
    role: 'Full Stack Developer',
    client: 'Personal Project',
    techStack: ['React', 'Next.js', 'Tailwind CSS', 'TypeScript', 'Lenis'],
    duration: '3 Weeks',
    about: () => (
      <ul className="list-disc list-inside text-md space-y-2 leading-8 text-secondary">
        <li>
          <b>Next.js Foundation</b>: Hybrid static & server-side rendering with Incremental Static Regeneration (ISR) for blazing performance and fresh content.
        </li>
        <li>
          <b>Modular React Components</b>: Atomic-design pattern using TypeScript + Tailwind CSS for reusable, maintainable UI modules and rapid iteration.
        </li>
        <li>
          <b>Smooth Scrolling (Lenis)</b>: Hardware-accelerated, jank-free scroll experiences orchestrated by Lenis for seamless user engagement.
        </li>
        <li>
          <b>Frame-Perfect Animations (GSAP)</b>: GSAP timelines &amp; ScrollTrigger to choreograph high-impact animations without sacrificing responsiveness.
        </li>
        <li>
          <b>SEO-First Strategy</b>: Dynamic meta tags, Open Graph, JSON-LD structured data, sitemap generation, and robots.txt for optimal crawlability.
        </li>
        <li>
          <b>Pixel-Perfect Design</b>: Figma → Tailwind CSS translation with strict design tokens and sub-pixel accuracy across all viewports.
        </li>
        <li>
          <b>Image Optimization &amp; CDN</b>: Next.js Image component with AVIF/WebP fallbacks, integrated with CloudFront CDN for minimal Time to Interactive.
        </li>
        <li>
          <b>TypeScript-Driven Quality</b>: End-to-end type safety to eliminate runtime errors and accelerate developer onboarding with self-documenting code.
        </li>
        <li>
          <b>Performance Monitoring</b>: Lighthouse CI in the CI/CD pipeline and Real User Monitoring probes to catch regressions and maintain 90+ Lighthouse scores.
        </li>
      </ul>
    ),
  },
]

export const getProjectBySlug = (slug: string) => {
  return projects.find(project => project.slug === slug)
}

export const getHighlightProjects = () => {
  return projects.filter(project => project.highlight)
}
