export interface Role {
  title: string;
  company: string;
  start: string;
  end: string;
  /** Short paragraph shown under the company; use for roles without bullet lists. */
  summary?: string;
  responsibilities?: string[];
  accomplishments?: string[];
}

export const roles: Role[] = [
  {
    title: 'Senior Manager of Digital Marketing',
    company: 'BST Global',
    start: 'August 2024',
    end: 'Present',
    summary:
      "Leading digital marketing and marketing operations for BST Global's innovative line of ERP and AI-enabled solutions for the AEC industry.",
  },
  {
    title: 'AVP, Marketing - Product & Brand',
    company: 'Bisk Education',
    start: 'April 2020',
    end: 'August 2024',
    responsibilities: [
      'Responsible for the internal marketing agency supporting enrollment growth for higher-education partners',
      'Manage teams specializing in strategy, SEO, paid media, marketing automation and creative development to drive effective full-funnel engagement and lead generation',
      'Recommend, manage and optimize technology and talent investments while realizing cost savings and ROI from paid media and marketing tech-stack expenses',
      'Develop and optimize marketing assets within Marketo, WordPress, paid media and social platforms through the implementation of dashboard reporting, scalable design systems, landing page and email templates, and custom enhancements',
      'Maintain and build collaboration with partners and clients',
      'Support new business initiatives and expedite new partner onboarding',
    ],
    accomplishments: [
      'Optimized paid advertising resulting in 40% media cost savings YoY and conversion rate improvement of up to 3X.',
      'Streamlined processes and workflows resulting in 50% faster time to market for new partnerships.',
      'Restaffed 60% of the team and restructured key areas within the first 12 months.',
      'Managed transition to remote workforce while expanding outsourcing partnerships.',
    ],
  },
  {
    title: 'Vice President of Digital Marketing',
    company: 'Integrated Supply Network',
    start: 'November 2018',
    end: 'April 2020',
    responsibilities: [
      'Responsible for expanding enterprise marketing capabilities and scaling digital distribution of automotive equipment and tools for B2B and B2C customers',
      'Evolve the user experience, customer journey and media performance across the portfolio of digital ecommerce platforms',
      'Scale internal capability to develop, optimize and syndicate product content and information to various systems',
      'Introduce new digital products and touchpoints',
      'Collaborate with Sales to generate customer insights and identify growth opportunities',
    ],
    accomplishments: [
      'Onboarded and published 150+ new product listings on Amazon within 2 weeks, followed by strategic media, content and product data optimizations driving immediate short-term revenue growth.',
      'Completed a full redesign and migration of the B2B ecommerce site from NetSuite to Magento Enterprise in 4 months.',
      'Developed the Marketplace Management Solutions service offering, expanding ecommerce distribution and listing optimization services to suppliers through key marketplace partners like Amazon (1P and 3P), Lowes and Walmart.',
      'Formed the Master Data Management team and onboarded Stibo Systems as the Product Information Management (PIM) solution, enabling more scalable distribution of the product catalog to multiple endpoints like Amazon and Home Depot.',
      'Implemented Teikametrics to optimize Amazon media management and HubSpot CRM to enhance sales collaboration and performance.',
    ],
  },
  {
    title: 'Senior Vice President of Creative & Content',
    company: 'Triad Retail Media',
    start: 'October 2008',
    end: 'October 2018',
    responsibilities: [
      'Manage the design and content teams responsible for delivering the creative strategy and execution of premium digital experiences for retail media advertisers and our retail partners',
      'Guide and inspire the team to constantly be innovating, learning, and advancing the quality and efficacy of our custom campaigns',
      'Hands-on experience in a fast-paced production environment delivering video and interactive content, dynamic landing pages, mobile apps, personalized rich-media display ads, native and social creative',
      'Support new business development efforts and RFP responses responsible for securing incremental business with clients like Walmart, Sam’s Club, CVS, eBay, Kohl’s, Staples, GameStop, and ASDA',
      'Key advisor in priority company initiatives spanning process improvement, technology, analytics, sales & account management, business process management, product development and marketing',
    ],
    accomplishments: [
      'Scaled the creative team from 45 to 100+ amazing team members, including the development of new specialized groups to support UX strategy, advanced interactive, mobile development and in-house video production capabilities, resulting in increased innovation, expanded capabilities and revenue growth.',
      'Pitched, developed, and executed new business initiatives for the Walmart Online Media Program, Sam’s Club In-Store Digital Signage network and ASDA content experience projects, resulting in Triad’s first international client in the UK.',
      'Led the strategy, creative and interactive development of ADDY Award-winning multi-year campaigns for Pepsi/FritoLay “Be Snack Ready”, Purina “Pet Park” and SC Johnson “Right@Home” on Walmart.com, resulting in increased shopper engagement and in-store / online sales growth.',
    ],
  },
  {
    title: 'Head of Creative, Co-Founder',
    company: 'Blue Reef Digital',
    start: 'September 2001',
    end: 'October 2008',
    responsibilities: [
      'Manage operations, creative staff, vendor partners and new business development efforts for a startup creative agency focused on tourism, retail, healthcare, and lifestyle',
      'Lead creative strategy and execution of video production, post-production and 360-degree video, 3D animation, interactive application design, live event production and web experiences for luxury, tourism, retail, healthcare, and tech startup clients',
      'Develop the innovation roadmap and strategy for the development and testing of new creative offerings',
    ],
    accomplishments: [
      'Recognized as “Small Business of the Year” in 2004 by the St. Petersburg Chamber of Commerce.',
      'Awarded ADDY Best of the Bay for Interactive/Web, Telly Award for video and motion graphics, Flagler Award for Outstanding Tourism Marketing, Summit Creative Awards, and the Award of Excellence from the International Association of Business Communicators.',
      'Developed and productized interactive 360º/VR and video content for multiple clients through the adoption of emerging technologies from Apple and Adobe.',
    ],
  },
];

export interface Practice {
  title: string;
  text: string;
}

/** "AI in practice" section at the bottom of the experience page. */
export const learning: Practice[] = [
  {
    title: 'AI-assisted web development',
    text: 'Designing and building custom websites with Claude, from content migration and front-end code to deployment. This site is one of them.',
  },
  {
    title: 'Creative workflow automation',
    text: 'Connecting AI tools with the design stack, including Figma and Claude integrations, to cut repetitive production work and speed up the path from concept to finished asset.',
  },
  {
    title: 'AI avatars for product video',
    text: 'Developing AI presenters for product demo videos, so teams can produce and update polished walkthroughs without a studio shoot.',
  },
  {
    title: 'Marketing operations and reporting',
    text: 'Using AI to automate marketing systems and reporting, from pulling campaign and pipeline data together to turning it into clear dashboards and insights, so the team spends less time compiling numbers and more time acting on them.',
  },
  {
    title: 'AI-powered web apps',
    text: 'Building web apps that use image recognition and power interactive digital presentations.',
  },
];
