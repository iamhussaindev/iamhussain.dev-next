import {
  IconSparkles,
  IconDatabase,
  IconBrandGit,
  IconBrandHtml5,
  IconBrandVite,
  IconBrandCss3,
  IconBrandNextjs,
  IconBrandReact,
  IconBrandTailwind,
  IconBrandFramer,
  IconBrandReactNative,
  IconBrandTypescript,
  IconBrandNodejs,
  IconBrandMysql,
  IconBrandMongodb,
  IconBrandJavascript,
  IconApiApp,
  IconBrandGraphql,
  IconBrandNordVpn,
  IconWebhook,
  IconDatabaseStar,
  IconShieldCheck,
  IconLayoutGrid,
  IconClockBolt,
  IconPaint,
} from '@tabler/icons-react'

export const skillIcons = [
  {
    name: 'Next.js',
    icon: <IconBrandNextjs className="w-6 h-6 md:w-8 md:h-8" />,
  },
  {
    name: 'React',
    icon: <IconBrandReact className="w-6 h-6 md:w-8 md:h-8" />,
  },
  {
    name: 'Tailwind CSS',
    icon: <IconBrandTailwind className="w-6 h-6 md:w-8 md:h-8" />,
  },
  {
    name: 'Nest.js',
    icon: <IconBrandNordVpn className="w-6 h-6 md:w-8 md:h-8" />,
  },
  {
    name: 'GSAP',
    icon: <IconSparkles className="w-6 h-6 md:w-8 md:h-8" />,
  },
  {
    name: 'Framer Motion',
    icon: <IconBrandFramer className="w-6 h-6 md:w-8 md:h-8" />,
  },
  {
    name: 'React Native',
    icon: <IconBrandReactNative className="w-6 h-6 md:w-8 md:h-8" />,
  },
  {
    name: 'TypeScript',
    icon: <IconBrandTypescript className="w-6 h-6 md:w-8 md:h-8" />,
  },
  {
    name: 'JavaScript',
    icon: <IconBrandJavascript className="w-6 h-6 md:w-8 md:h-8" />,
  },
  {
    name: 'Web3.JS',
    icon: <IconWebhook className="w-6 h-6 md:w-8 md:h-8" />,
  },
  {
    name: 'GraphQL',
    icon: <IconBrandGraphql className="w-6 h-6 md:w-8 md:h-8" />,
  },
  {
    name: 'Node.js',
    icon: <IconBrandNodejs className="w-6 h-6 md:w-8 md:h-8" />,
  },
  {
    name: 'MySQL',
    icon: <IconBrandMysql className="w-6 h-6 md:w-8 md:h-8" />,
  },
  {
    name: 'Swagger',
    icon: <IconApiApp className="w-6 h-6 md:w-8 md:h-8" />,
  },
  {
    name: 'MongoDB',
    icon: <IconBrandMongodb className="w-6 h-6 md:w-8 md:h-8" />,
  },
  {
    name: 'PostgreSQL',
    icon: <IconDatabase className="w-6 h-6 md:w-8 md:h-8" />,
  },
  {
    name: 'Git',
    icon: <IconBrandGit className="w-6 h-6 md:w-8 md:h-8" />,
  },
  {
    name: 'HTML',
    icon: <IconBrandHtml5 className="w-6 h-6 md:w-8 md:h-8" />,
  },
  {
    name: 'CSS',
    icon: <IconBrandCss3 className="w-6 h-6 md:w-8 md:h-8" />,
  },
  {
    name: 'Vite.js',
    icon: <IconBrandVite className="w-6 h-6 md:w-8 md:h-8" />,
  },
  {
    name: 'TypeORM',
    icon: <IconDatabaseStar className="w-6 h-6 md:w-8 md:h-8" />,
  },
]

type Skill = {
  tag: string
  categories: string[]
}

export const skillCloud: Skill[] = [
  {
    tag: 'HTML',
    categories: ['Frontend'],
  },
  {
    tag: 'CSS',
    categories: ['Frontend'],
  },
  {
    tag: 'JavaScript',
    categories: ['Frontend'],
  },
  {
    tag: 'TypeScript',
    categories: ['Frontend'],
  },
  {
    tag: 'React',
    categories: ['Frontend'],
  },
  {
    tag: 'Next.js',
    categories: ['Frontend'],
  },
  {
    tag: 'Tailwind CSS',
    categories: ['Frontend'],
  },

  {
    tag: 'Nest.js',
    categories: ['Backend'],
  },
  {
    tag: 'GSAP',
    categories: ['Frontend'],
  },
  {
    tag: 'Framer Motion',
    categories: ['Frontend'],
  },
  {
    tag: 'React Native',
    categories: ['Mobile'],
  },
  {
    tag: 'AWS Ec2',
    categories: ['Cloud'],
  },
  {
    tag: 'AWS S3',
    categories: ['Cloud'],
  },
  {
    tag: 'AWS Lambda',
    categories: ['Cloud'],
  },
  {
    tag: 'AWS CloudFront',
    categories: ['Cloud'],
  },
  {
    tag: 'AWS CloudWatch',
    categories: ['Cloud'],
  },
  {
    tag: 'AWS CloudTrail',
    categories: ['Cloud'],
  },
  {
    tag: 'AWS Route53',
    categories: ['Cloud'],
  },
  {
    tag: 'CodeGen',
    categories: ['Utilities'],
  },
  {
    tag: 'CI/CD Pipeline',
    categories: ['DevOps'],
  },
  {
    tag: 'Github Workflows',
    categories: ['DevOps'],
  },
  {
    tag: 'D3.js',
    categories: ['Frontend'],
  },
  {
    tag: 'Chart.js',
    categories: ['Frontend'],
  },
  {
    tag: 'Dribble',
    categories: ['Design'],
  },
  {
    tag: '2FA',
    categories: ['Security'],
  },
  {
    tag: 'Code Splitting',
    categories: ['Optimization'],
  },
  {
    tag: 'Code Optimization',
    categories: ['Optimization'],
  },
  {
    tag: 'TypeORM',
    categories: ['ORM', 'Database'],
  },
  {
    tag: 'Postgres',
    categories: ['Database', 'SQL', 'PostgreSQL', 'SQL Server', 'API'],
  },
  {
    tag: 'Redis',
    categories: ['Database', 'Caching'],
  },
  {
    tag: 'QR Code',
    categories: ['Utilities', 'QR Code', 'QR Code Generator', 'QR Code Reader'],
  },
  {
    tag: 'Stripe',
    categories: ['Payments', 'Payment Processing', 'Payment Gateway'],
  },
  {
    tag: 'Swagger',
    categories: ['API', 'Testing', 'API Testing', 'API Documentation'],
  },
  {
    tag: 'Postman',
    categories: ['API', 'Testing', 'API Testing', 'API Documentation'],
  },
  {
    tag: 'GraphQL API',
    categories: ['Backend'],
  },
  {
    tag: 'JWT',
    categories: ['Backend'],
  },
  {
    tag: 'OAuth',
    categories: ['Backend', 'Security', 'Authentication', 'OAuth', 'JWT'],
  },
  {
    tag: 'Passport.js',
    categories: ['Backend', 'API', 'Authentication', 'OAuth', 'JWT'],
  },
  {
    tag: 'Socket.io',
    categories: ['Backend', 'API', 'Socket.io'],
  },
  {
    tag: 'Workspace Management',
    categories: ['Backend', 'Utilities', 'Workspace Management'],
  },
  {
    tag: 'Socket.io Client',
    categories: ['Backend', 'API', 'Socket.io'],
  },
  {
    tag: 'Single Sign On',
    categories: ['Backend', 'Security', 'Authentication', 'OAuth', 'JWT'],
  },
  {
    tag: 'Figma',
    categories: ['Design', 'Graphics', 'Figma', 'Design'],
  },
  {
    tag: 'Wallet Connect',
    categories: ['Web3', 'Wallet Connect', 'Ethereum', 'Blockchain', 'Wallet'],
  },
  {
    tag: 'Metamask',
    categories: ['Web3', 'Wallet Connect', 'Ethereum', 'Blockchain', 'Wallet'],
  },
  {
    tag: 'Web3.js',
    categories: ['Web3', 'Smart Contracts', 'Blockchain', 'Ethereum', 'Wallet Connect'],
  },
  {
    tag: 'Cron Jobs',
    categories: ['Backend', 'Utilities', 'Scheduling', 'Cron'],
  },
  {
    tag: 'Redux',
    categories: ['Frontend', 'State Management', 'Redux'],
  },
  {
    tag: 'Redux Toolkit',
    categories: ['Frontend', 'State Management', 'Redux'],
  },
  {
    tag: 'NFT Tokens',
    categories: ['Web3', 'Smart Contracts', 'Blockchain', 'Ethereum'],
  },
  {
    tag: 'ERC20 Tokens',
    categories: ['Web3', 'Smart Contracts', 'Blockchain', 'Ethereum'],
  },
  {
    tag: 'ERC721 Tokens',
    categories: ['Web3', 'Smart Contracts', 'Blockchain', 'Ethereum'],
  },
  {
    tag: 'Smart Contracts',
    categories: ['Web3', 'Smart Contracts', 'Blockchain', 'Ethereum'],
  },
  {
    tag: 'Solidity',
    categories: ['Web3', 'Smart Contracts', 'Blockchain', 'Ethereum', 'Blockchain'],
  },
  {
    tag: 'Adobe Photoshop',
    categories: ['Design', 'Graphics', 'Photoshop', 'Photo Editing'],
  },
  {
    tag: 'Adobe Illustrator',
    categories: ['Design', 'Graphics', 'Illustrator', 'Design'],
  },
  {
    tag: 'Github Actions',
    categories: ['DevOps', 'CI/CD Pipeline'],
  },
  {
    tag: 'GraphQL',
    categories: ['Backend', 'API', 'GraphQL', 'GraphQL API'],
  },
  {
    tag: 'Node.js',
    categories: ['Backend', 'API'],
  },
  {
    tag: 'Express.js',
    categories: ['Backend', 'API'],
  },
  {
    tag: 'Less',
    categories: ['Frontend', 'CSS', 'Styling'],
  },
  {
    tag: 'Github',
    categories: ['DevOps'],
  },
  {
    tag: 'Gitlab',
    categories: ['DevOps'],
  },
  {
    tag: 'Docker',
    categories: ['DevOps'],
  },
  {
    tag: 'AWS',
    categories: ['Cloud'],
  },
  {
    tag: 'MySQL',
    categories: ['Database'],
  },
  {
    tag: 'MongoDB',
    categories: ['Database'],
  },
  {
    tag: 'PostgreSQL',
    categories: ['Database'],
  },
  {
    tag: 'Git',
    categories: ['DevOps'],
  },
  {
    tag: 'ChatGPT',
    categories: ['Utilities'],
  },
  {
    tag: 'OpenAI',
    categories: ['Utilities'],
  },
  {
    tag: 'Vercel',
    categories: ['Cloud'],
  },
  {
    tag: 'Lenis.JS',
    categories: ['Frontend', 'Animation'],
  },
  {
    tag: 'React Query',
    categories: ['Frontend'],
  },
  {
    tag: 'React Hooks',
    categories: ['Frontend', 'Forms', 'Logic'],
  },
  {
    tag: 'React Router',
    categories: ['Frontend', 'Routing'],
  },
  {
    tag: 'Cursor',
    categories: ['Utilities', 'AI', 'Code Editor'],
  },
  {
    tag: 'VS Code',
    categories: ['Utilities', 'Code Editor'],
  },
  {
    tag: 'Command Line',
    categories: ['Utilities', 'CLI'],
  },
  {
    tag: 'Linux',
    categories: ['Utilities', 'CLI'],
  },
  {
    tag: 'Gitlab',
    categories: ['DevOps'],
  },
  {
    tag: 'Docker',
    categories: ['DevOps'],
  },
  {
    tag: 'Google Webmaster',
    categories: ['SEO'],
  },
  {
    tag: 'Google Analytics',
    categories: ['SEO'],
  },
  {
    tag: 'Google Search Console',
    categories: ['SEO'],
  },
  {
    tag: 'Google Ads',
    categories: ['SEO'],
  },
]

export const chooseMe = [
  {
    icon: <IconPaint className="w-8 h-8" />,
    title: 'Pixel-Perfect Execution',
    description:
      'Every detail matters. I craft interfaces that are not just functional — they look and feel right. From spacing to interactions, I deliver clean, modern UI with a designer’s eye and a developer’s precision.',
  },
  {
    icon: <IconClockBolt className="w-8 h-8" />,
    title: 'Lightning-Fast Delivery',
    description:
      'I work fast — not sloppy. Years of experience help me skip the fluff and get straight to shipping high-quality, production-ready code under tight timelines without compromising quality.',
  },
  {
    icon: <IconLayoutGrid className="w-8 h-8" />,
    title: 'Methodical, Not Messy',
    description: 'I bring structure to chaos. Clean architecture, thoughtful componentization, and scalable systems are my default. I don’t just write code — I build foundations.',
  },
  {
    icon: <IconShieldCheck className="w-8 h-8" />,
    title: 'I Take on the Hard Stuff',
    description: 'Ambiguous ideas? Half-baked briefs? Tight deadlines? Bring it on. I thrive in challenging environments where others hesitate — and I make it work, beautifully.',
  },
]
