
import type { Project } from './types';

export const projects: Project[] = [
  {
    id: 'calm-london-branding',
    title: 'Calm London',
    type: 'Branding',
    shortDescription: 'A serene and minimalist brand identity created for Calm London, reflecting tranquility and modern elegance.',
    imageUrl: '/calm.jpg', // Changed from /project-calm-london.jpg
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
    shortDescription: 'Specialist web design for therapists in the UK, creating secure, calming, and professional online spaces that build trust from the first click.',
    imageUrl: '/Firststep/1.jpg',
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
        { url: '/Firststep/2.jpg', alt: 'Example of a calming website design for therapists by First Step Digital', hint: 'therapy website homepage' },
        { url: '/Firststep/3.jpg', alt: 'Secure contact form example on a First Step Digital therapist website', hint: 'secure contact form' },
        { url: '/Firststep/4.jpg', alt: 'Mobile responsive view of a therapist website', hint: 'mobile responsive' },
      ],
    },
  },
  {
    id: 'tech-startup-branding',
    title: 'Tech Startup Branding',
    type: 'Branding',
    shortDescription: 'A complete branding identity for an innovative tech startup.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageAlt: 'Tech startup logo and brand elements',
    aiHint: 'tech logo',
    keywords: ['branding', 'logo design', 'identity', 'tech', 'startup'],
    caseStudy: {
      problem: 'A new AI-driven analytics startup needed a strong brand identity to stand out in a competitive market and communicate its innovative value proposition.',
      solution: 'We developed a comprehensive brand strategy, including a memorable logo, a vibrant color palette, modern typography, and a set of versatile brand guidelines. The identity was designed to convey intelligence, dynamism, and trustworthiness.',
      process: [
        'Held discovery workshops with the client to understand their vision, target audience, and competitive landscape.',
        'Explored multiple visual concepts, iterating based on client feedback.',
        'Designed a full suite of brand assets, including business cards, presentation templates, and social media graphics.',
        'Created detailed brand guidelines to ensure consistent application across all touchpoints.'
      ],
      impact: 'The new branding helped the startup secure initial funding, attract top talent, and generate significant buzz at industry events. It provided a professional and cohesive image that resonated with investors and early adopters.',
       images: [
        { url: 'https://placehold.co/800x600.png', alt: 'Logo variations', hint: 'logo variations' },
        { url: 'https://placehold.co/800x600.png', alt: 'Brand guidelines document', hint: 'brand guidelines' },
      ],
    },
  },
  {
    id: 'eco-friendly-packaging',
    title: 'Eco-Friendly Packaging Design',
    type: 'Branding',
    shortDescription: 'Sustainable and attractive packaging for an organic food company.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageAlt: 'Eco-friendly packaging design',
    aiHint: 'eco packaging',
    keywords: ['packaging', 'sustainable design', 'organic', 'branding', ' FMCG'],
    caseStudy: {
      problem: 'An organic food company wanted to refresh its packaging to better reflect its commitment to sustainability and appeal to environmentally-conscious consumers, without compromising on shelf appeal.',
      solution: 'We designed a new line of packaging using recycled materials and minimalist aesthetics. The design emphasized natural textures and earthy tones, with clear communication of a product\'s organic and eco-friendly attributes.',
      process: [
        'Researched sustainable materials and printing techniques.',
        'Developed concepts that balanced eco-friendliness with brand visibility.',
        'Created die-lines and 3D mockups for client approval.',
        'Worked with printers to ensure the final product met quality and sustainability standards.'
      ],
      impact: 'The new packaging was well-received by consumers, leading to a 15% increase in sales. The company also received positive media coverage for its commitment to sustainable practices.',
    },
  },
];

export const getProjectById = (id: string): Project | undefined => {
  return projects.find(p => p.id === id);
};
