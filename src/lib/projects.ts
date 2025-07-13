
import type { Project } from './types';

export const projects: Project[] = [
  {
    id: 'first-step-session',
    title: 'The First Step Session',
    type: 'Branding & Web Design',
    shortDescription: 'A co-creative session specifically for therapists and counsellors. You\'ll use our interactive form to build your brand blueprint, and together, we\'ll define your colors, fonts, and message. Once complete, your brand kit is sent to us, and we\'ll create a free, no-obligation demo homepage to bring your vision to life.',
    imageUrl: '/brandkit.png',
    imageAlt: 'The Brand Clarity AI tool interface showing brand kit creation',
    aiHint: 'ai branding tool',
    keywords: ['branding', 'web design', 'co-creation', 'interactive form', 'brand kit', 'therapists', 'free demo'],
    externalUrl: 'https://brandkit.madebyismail.com/',
    caseStudy: {
      problem: 'Potential clients, especially those in service-based industries like therapy, often struggle to articulate their brand vision. This uncertainty can make committing to a full web design project feel daunting and risky.',
      solution: 'The First Step Session is an interactive, AI-powered tool that empowers clients to co-create their brand blueprint. By answering a series of guided questions, users define their brand identity, including colors, typography, and core messaging. The tool then generates a comprehensive brand kit and a free, no-obligation demo homepage, providing a tangible preview of their future website. This de-risks the process and ensures the final product is perfectly aligned with their vision.',
      process: [
        'User accesses the Brand Clarity AI tool via the website.',
        'The user is guided through an interactive questionnaire about their practice, values, and aesthetic preferences.',
        'The AI analyzes the input and suggests a complete brand identity: color palettes, font pairings, and messaging tone.',
        'The user can customize and finalize their brand kit.',
        'Based on a final brand kit, a free demo homepage is instantly generated for the user to review.',
        'The user can then choose to move forward with a full website build, with the brand foundation already established.'
      ],
      impact: 'This tool transforms the client onboarding process from a passive consultation into an active, creative partnership. It empowers clients, builds confidence, and provides immense value upfront, leading to higher-quality leads and projects that are perfectly aligned from the very beginning.',
      images: [
         { url: 'https://placehold.co/800x600.png', alt: 'AI tool interface', hint: 'ai interface' },
      ]
    }
  },
  {
    id: 'calm-london-branding',
    title: 'Calm London',
    type: 'Branding',
    shortDescription: 'A serene and minimalist brand identity created for Calm London, reflecting tranquility and modern elegance.',
    imageUrl: '/calm/final-logo.jpg',
    imageAlt: 'Calm London branding and logo',
    aiHint: 'minimalist logo wellness',
    keywords: ['branding', 'logo design', 'minimalist', 'wellness', 'identity design', 'london'],
    externalUrl: 'https://calm.london',
    caseStudy: {
      problem: 'Calm London, a new wellness-focused venture, required a distinctive brand identity that could convey a sense of peace and sophistication to resonate with a discerning urban audience.',
      solution: 'A minimalist design approach was adopted, featuring a custom-designed logotype and a muted color palette. The identity aims to evoke a feeling of calm and clarity, aligning with the brand\'s core ethos and services.',
      process: [
        'Initial consultation to understand the brand values and target audience for Calm London.',
        'Exploration of various typographic styles and logo concepts focusing on simplicity and elegance.',
        'Development of a primary logo and supporting brand elements, including color palette and typography guidelines.',
        'Creation of mockups to visualize the brand in various applications (e.g., digital, print).',
        'Finalization of brand guidelines to ensure consistent usage.'
      ],
      impact: 'The new brand identity successfully positioned Calm London as a modern and serene presence in the wellness space, providing a strong foundation for its launch and marketing efforts.',
      images: [
        { url: 'https://placehold.co/800x600.png', alt: 'Calm London logo detail', hint: 'logo detail' },
        { url: 'https://placehold.co/800x600.png', alt: 'Calm London brand stationery', hint: 'brand stationery' },
      ],
    },
  },
  {
    id: 'first-step-digital',
    title: 'First Step Digital',
    type: 'Website Design',
    shortDescription: 'Specialist web design for UK counsellors and psychotherapists. We build secure, professional websites that attract your ideal clients. Simple process. No-risk guarantee.',
    imageUrl: '/Firststep/firststep1.png',
    imageAlt: 'First Step Digital - Professional websites for therapists',
    aiHint: 'therapy website design',
    keywords: ['web design', 'therapists', 'psychotherapists', 'counsellors', 'mental health', 'uk', 'professional websites', 'secure', 'calming'],
    // externalUrl: '', // No external URL provided for now
    caseStudy: {
      problem: 'Therapists and private practices in the UK often lack the time or technical expertise to create a professional, secure, and calming online presence that builds trust with potential clients from their very first interaction online.',
      solution: 'First Step Digital offers a specialized, stress-free web design service tailored to mental health professionals. We build custom, mobile-responsive websites with secure contact forms and professional content setup. Our design philosophy centers on creating empathetic, welcoming, and reassuring online environments that encourage potential clients to take that crucial first step.',
      process: [
        'The Conversation: We begin with a relaxed discovery call to deeply understand the therapist\'s vision, specific needs, target clientele, and the unique aspects of their practice.',
        'The Creation: Our dedicated team handles all aspects of the design and technical build. We focus on implementing robust security measures, ensuring confidentiality, and crafting an empathetic design that reflects professionalism and care.',
        'The Reveal: We present the completed website to the client for a comprehensive review and approval. Once satisfied, we manage a seamless and stress-free launch process.'
      ],
      impact: 'First Step Digital empowers therapists with a distinctive and professional online presence that instills confidence and trust in potential clients. This facilitates the crucial first step in their therapeutic journey, ultimately helping therapists to grow their practice and reach more individuals in need of support.',
      images: [
        { url: '/Firststep/Aboutme.png', alt: 'First Step Digital - About Me page section', hint: 'about page' },
        { url: '/Firststep/services.png', alt: 'First Step Digital - Services page section', hint: 'services section' },
        { url: '/Firststep/Resources.png', alt: 'First Step Digital - Resources page section', hint: 'resources page' },
        { url: '/Firststep/Contact.png', alt: 'First Step Digital - Contact page section', hint: 'contact form' },
        { url: '/Firststep/johndoe1.png', alt: 'First Step Digital - John Doe example 1', hint: 'therapist profile' },
        { url: '/Firststep/johndoe2.png', alt: 'First Step Digital - John Doe example 2', hint: 'therapist profile' },
        { url: '/Firststep/jdfaq.png', alt: 'First Step Digital - FAQ section', hint: 'faq page' },
        { url: '/Firststep/jdservices.png', alt: 'First Step Digital - Services detail', hint: 'services detail' }
      ],
    },
  },
];

export const getProjectById = (id: string): Project | undefined => {
  return projects.find(p => p.id === id);
};
