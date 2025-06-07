
import type { Project } from './types';

export const projects: Project[] = [
  {
    id: 'calm-london-branding',
    title: 'Calm London',
    type: 'Branding',
    shortDescription: 'A serene and minimalist brand identity created for Calm London, reflecting tranquility and modern elegance.',
    imageUrl: '/calm.jpg', // Using the direct public path
    imageAlt: 'Calm London branding and logo',
    aiHint: 'minimalist logo wellness',
    keywords: ['branding', 'logo design', 'minimalist', 'wellness', 'identity design', 'london'],
    externalUrl: 'https://calm.london', // Added external URL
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
      images: [ // These are now for the non-carousel gallery if needed, or can be removed if not used
        { url: 'https://placehold.co/800x600.png', alt: 'Calm London logo detail', hint: 'logo detail' },
        { url: 'https://placehold.co/800x600.png', alt: 'Calm London brand stationery', hint: 'brand stationery' },
      ],
    },
  },
  {
    id: 'modern-ecommerce-platform',
    title: 'Modern E-commerce Platform',
    type: 'Website Design',
    shortDescription: 'A sleek and user-friendly e-commerce platform for a fashion brand.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageAlt: 'E-commerce platform interface',
    aiHint: 'fashion website',
    keywords: ['e-commerce', 'fashion', 'ux', 'ui', 'responsive design'],
    caseStudy: {
      problem: 'The client, a growing fashion retailer, had an outdated online store that was difficult to navigate and not mobile-friendly, leading to low conversion rates.',
      solution: 'We designed and developed a new e-commerce platform with a modern aesthetic, intuitive navigation, and a seamless mobile experience. Key features included advanced product filtering, a streamlined checkout process, and personalized recommendations.',
      process: [
        'Conducted user research and competitor analysis to identify pain points and opportunities.',
        'Created wireframes and interactive prototypes to visualize the user flow and gather feedback.',
        'Developed a custom Shopify theme with a focus on performance and scalability.',
        'Integrated third-party APIs for payment processing, shipping, and inventory management.',
        'Performed rigorous testing across multiple devices and browsers to ensure a flawless user experience.'
      ],
      impact: 'The new platform resulted in a 40% increase in conversion rates, a 25% decrease in bounce rates, and significantly improved customer satisfaction. Mobile sales also saw a 60% uplift.',
      images: [
        { url: 'https://placehold.co/800x600.png', alt: 'Product page design', hint: 'product page' },
        { url: 'https://placehold.co/800x600.png', alt: 'Mobile checkout screen', hint: 'mobile checkout' },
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
