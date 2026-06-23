import { ProjectCard } from '../types';

export const portfolioProjects: ProjectCard[] = [
  {
    id: 'my-care-crm',
    title: 'My Care CRM',
    tagline: 'Design strategy and optimization for a complex healthcare SaaS CRM platform supporting active scheduling and clinical workflows.',
    category: 'Product Design',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    metricsSummary: '+25% Scheduling Efficiency',
    tags: ['Product Strategy', 'Design System', 'SaaS', 'Healthcare UX'],
    caseStudy: {
      id: 'my-care-crm',
      title: 'My Care CRM',
      subtitle: 'Building a scalable SaaS CRM that streamlines clinical workflows and scheduling operations for healthcare providers.',
      client: 'My Care CRM',
      role: 'Lead Product Designer',
      duration: 'Feb 2025 - Present',
      mainMetrics: [
        {
          value: '+25%',
          label: 'Scheduling Efficiency',
          description: 'Reduction in average time taken by clinics to book and confirm patient appointments.'
        },
        {
          value: '-35%',
          label: 'Onboarding Time',
          description: 'Decrease in the training time required for new clinical staff to use the CRM.'
        },
        {
          value: '94%',
          label: 'Task Completion',
          description: 'Success rate of users completing complex patient intake forms on their first attempt.'
        }
      ],
      context: 'My Care CRM is an enterprise SaaS platform tailored for healthcare operators. The system supports patient intake, scheduling, compliance tracking, and doctor-patient communication. Prior to the redesign, the interface was highly fragmented, causing significant cognitive fatigue among administrative staff and resulting in frequent booking errors.',
      challenge: 'Our objective was to design a unified, scalable design system, simplify the scheduling grid, and create an intuitive onboarding experience for non-technical medical assistants. We had to support complex workflows (such as recurring multi-doctor schedules) while keeping the visual layout clean and accessible.',
      research: {
        qualitative: [
          'Conducted contextual inquiries with 12 medical coordinators in active clinical environments.',
          'Identified serious navigation blocks in the patient profile creation flow.',
          'Discovered that administrators rely heavily on color-coding for priority status, which previously lacked uniform guidelines.'
        ],
        quantitative: [
          'Analytics revealed that 34% of coordinators abandoned the advanced booking modal before finishing.',
          'Heatmaps showed repeated search actions due to poor filtering options.'
        ],
        insights: [
          'Unified scheduling grids must display doctor availability, patient priority, and room assignment in a single, glanceable layout.',
          'Inline validations and progressive disclosures are critical for complex, error-prone clinical forms.',
          'Consistent design systems reduce front-end engineering hand-off iterations by over 40%.'
        ]
      },
      strategy: 'We developed a cohesive design system centered around accessibility, modernized the interactive scheduling matrix with fluid drag-and-drop actions, and optimized data-entry forms using progressive disclosure.',
      execution: [
        {
          title: 'Unified Scheduling Matrix',
          description: 'Designed an interactive grid that combines doctor shifts, patient types, and room bookings into a single, highly readable viewport with intelligent filters.',
          points: [
            'Implemented responsive sidebar filters.',
            'Introduced clear color-coded indicators for appointment statuses.',
            'Integrated real-time conflict-alert messaging.'
          ]
        },
        {
          title: "The 'Horizon' Design System",
          description: 'Created a modular token-based component library in Figma and React, emphasizing high-contrast readability and robust keyboard navigation.',
          points: [
            'Standardized typography and spacing systems.',
            'Built flexible, reusable UI components for modals, form fields, and status indicators.',
            'Established automated linting of color contrasts.'
          ]
        },
        {
          title: 'Optimized Patient Intake Flows',
          description: 'Re-engineered patient sign-up and intake documents into multi-step wizards with real-time feedback and postal code address lookups.',
          points: [
            'Reduced required input fields by 28%.',
            'Incorporated automatic saving of progress.',
            'Developed smart status-tracking widgets.'
          ]
        }
      ],
      results: {
        text: 'The upgraded platform dramatically reduced scheduling friction and was highly praised by clinical administrators. By uniting design and development under the same visual language, we accelerated overall feature velocity and delivered a much more modern product experience.',
        metrics: [
          {
            value: '+25%',
            label: 'Scheduling Speed',
            description: 'Drastic reduction in booking clicks and workflow duration.'
          },
          {
            value: '100%',
            label: 'Design Alignment',
            description: 'Consistent brand and UI elements across all dashboard modules.'
          },
          {
            value: '98.6%',
            label: 'Accuracy Rate',
            description: 'Reduction in double-bookings and input errors in patient profiles.'
          }
        ]
      },
      learning: 'In complex enterprise B2B software, clarity and visual density are vital. Medical staff do not want empty negative space; they want dense, easily readable, and highly interactive information layouts that help them make decisions in real-time.'
    }
  },
  {
    id: 'ground-check-app',
    title: 'Ground Check App',
    tagline: 'Offline-first mobile design for field technicians and soil sampling teams, maximizing operational speed in low-connectivity zones.',
    category: 'Product Design',
    imageUrl: 'https://images.unsplash.com/photo-1526253038957-b254effe1473?auto=format&fit=crop&w=800&q=80',
    metricsSummary: '-35% Report Latency',
    tags: ['Mobile App', 'Offline-First', 'Field Operations', 'Interaction Design'],
    caseStudy: {
      id: 'ground-check-app',
      title: 'Ground Check App',
      subtitle: 'How we designed a rugged, glove-friendly, offline-capable mobile tool for geological inspection and soil sampling.',
      client: 'AgroTech Solutions',
      role: 'Product Designer',
      duration: '6 months',
      mainMetrics: [
        {
          value: '-35%',
          label: 'Reporting Latency',
          description: 'Time saved between collecting a soil sample in the field and sync confirmation.'
        },
        {
          value: '+40%',
          label: 'Data Capture Accuracy',
          description: 'Direct reduction in mismatched coordinate logs and manual input errors.'
        },
        {
          value: '99.8%',
          label: 'Offline Reliability',
          description: 'Zero data loss across over 10,000 field audits with offline storage sync.'
        }
      ],
      context: 'Geological and agricultural field technicians spend days collecting soil, water, and vegetation samples in remote areas with extremely poor cellular connectivity. The original data entry process was highly manual—relying on paper notes that were later transcribed, leading to high transcription error rates, lost reports, and delayed decisions.',
      challenge: 'To design an offline-first mobile app that could operate without any internet access, using native device GPS. The UI had to be highly visible under direct sunlight (high-glare) and easy to operate while wearing protective field gloves.',
      research: {
        qualitative: [
          'Conducted field inquiries by shadow-testing with 6 technicians in various remote outdoor settings.',
          'Discovered that standard small touch targets are unusable when wearing gloves.',
          'Observed that bright colored cards wash out completely under midday sunlight.'
        ],
        quantitative: [
          'Identified that paper forms had a 14% transcription error rate upon office submission.',
          'Average time to process a sample from field collection to dashboard import was 8.5 days.'
        ],
        insights: [
          'High-contrast monochrome themes are critical for high-glare environments.',
          'Touch targets must be a minimum of 52px for glove-friendly operations.',
          'Auto-saving draft reports locally is essential to prevent data-loss anxiety.'
        ]
      },
      strategy: 'We built the UX around a linear audit wizard, designed a customized High-Contrast Sunlight theme, and incorporated proactive local database sync mechanisms.',
      execution: [
        {
          title: 'Glove-Friendly Interaction',
          description: 'Designed oversized, prominent tap-areas, tactile sliding confirmations, and robust haptic feedback for key operations.',
          points: [
            'Configured touch targets to 54px.',
            'Replaced tiny drop-down lists with clear visual card selections.',
            'Implemented side-swipe gestures to quickly toggle between fields.'
          ]
        },
        {
          title: 'High-Contrast Sunlight UI',
          description: 'Created a high-contrast visual interface using stark primary colors, clear typography, and simplified outlines that remain perfectly legible outdoors.',
          points: [
            'Stark black, white, and high-visibility yellow alerts.',
            'Enlarged numerical typography for coordinate screens.',
            'Bold icons for intuitive navigation.'
          ]
        },
        {
          title: 'Offline Queue & GPS Tracker',
          description: 'Designed a robust, automatic background sync manager that securely holds field reports in SQLite and pushes them immediately when a signal is detected.',
          points: [
            'Integrated background GPS logging.',
            'Added a transparent sync queue dashboard.',
            'Built smart local error recovery.'
          ]
        }
      ],
      results: {
        text: 'Ground Check App transformed field data collection. Transcription errors were completely eliminated, and reporting lag dropped from days to a matter of minutes. Technicians reported high levels of satisfaction, praising the legibility and reliability of the mobile app in rugged field settings.',
        metrics: [
          {
            value: '-35%',
            label: 'Reporting Lag',
            description: 'Immediate data sync upon cellular or Wi-Fi reconnect.'
          },
          {
            value: '100%',
            label: 'Form Completion',
            description: 'Guaranteed valid coordinate capture via mandatory GPS lock.'
          },
          {
            value: '0',
            label: 'Lost Reports',
            description: 'No lost files or coordinate mismatches since initial launch.'
          }
        ]
      },
      learning: 'Designing for the physical world requires getting out of the office. Our initial Figma mockups looked great on screens but were completely unreadable in the field. Iterating on-site under direct sunlight was critical to the project\'s success.'
    }
  },
  {
    id: 'methodist-ladies-college',
    title: 'Methodist Ladies College',
    tagline: 'Comprehensive information architecture redesign and content migration strategy for a leading enterprise education portal.',
    category: 'Information Architecture',
    imageUrl: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80',
    metricsSummary: '90+ Pages Unified',
    tags: ['UX Research', 'Information Architecture', 'Content Strategy', 'Education Portal'],
    caseStudy: {
      id: 'methodist-ladies-college',
      title: 'Methodist Ladies College',
      subtitle: 'Simplifying complex content directories and parent-teacher flows through systematic card sorting and structural overhaul.',
      client: 'Methodist Ladies College',
      role: 'Product Designer (Freelance)',
      duration: '2025 - 2026',
      mainMetrics: [
        {
          value: '90+',
          label: 'Pages Re-architected',
          description: 'Consolidated thousands of disparate files and sub-pages into a modern 3-tier hierarchy.'
        },
        {
          value: '+48%',
          label: 'Navigation Speed',
          description: 'Increase in user velocity when trying to locate school calendars, fees, or news.'
        },
        {
          value: '-60%',
          label: 'Parent Support Calls',
          description: 'Reduction in inquiries regarding lost log-ins or misplaced permission forms.'
        }
      ],
      context: 'Methodist Ladies College operates a large-scale, multi-user web portal that serves as the central hub for parents, students, teachers, and prospective enrollments. Over the course of a decade, the site accumulated more than 90 individual pages with a confusing navigation menu, making critical student resources nearly impossible to locate.',
      challenge: 'To audit, categorize, and restructure the platform\'s complete information architecture, draft an intuitive responsive navigation system, and establish a clear content migration strategy that minimized dead links.',
      research: {
        qualitative: [
          'Conducted tree-testing and online card sorting sessions with 30 active parents.',
          'Interviewed administrative heads to understand recurring inquiries.',
          'Identified that parent users access the portal primarily via mobile while on-the-go.'
        ],
        quantitative: [
          'Analytics proved that 73% of portal users relied on internal search rather than menus.',
          'Discovered that the average search fail rate was 44% due to unstructured tags.'
        ],
        insights: [
          'Parents want direct, single-click access to calendars, billing, and child reports.',
          'Consolidating similar resources into dynamic dashboard widgets prevents layout bloat.',
          'The enrollments process should be separate from the parent/teacher portal.'
        ]
      },
      strategy: 'We executed a systematic card-sorting audit, designed a mobile-first portal with deep navigation shortcuts, and planned a phased, secure content migration roadmap.',
      execution: [
        {
          title: 'Card Sorting & Sitemaps',
          description: 'Conducted remote workshops to group 120+ unique items. Designed a new 3-tier sitemap that dramatically reduced the primary navigation options.',
          points: [
            'Reduced main menu headers from 11 down to 4.',
            'Standardized taxonomy across grade cohorts.',
            'Built tree-testing models for validation.'
          ]
        },
        {
          title: 'Mobile-First Portal Layout',
          description: 'Designed a dashboard-style user interface that prioritizes personalized shortcuts based on the logged-in user profile (parent, teacher, or student).',
          points: [
            'Created one-tap quick action tiles.',
            'Implemented a persistent, accessible global search bar.',
            'Integrated responsive sliding menus.'
          ]
        },
        {
          title: 'Secure Migration Strategy',
          description: 'Drafted an extensive URL redirect map and content taxonomy guide, ensuring full SEO preservation and zero broken links during the transition.',
          points: [
            'Mapped 180+ legacy endpoints to new pages.',
            'Established strict UX writing guidelines for future page creators.',
            'Coordinated closely with front-end engineers.'
          ]
        }
      ],
      results: {
        text: 'The new information architecture transformed the MLC portal from an overwhelming document repository into an elegant, user-centric application. Parents reported rapid navigation times, and school administrative staff saw a substantial decline in support requests.',
        metrics: [
          {
            value: '100%',
            label: 'Navigation Clarity',
            description: 'Verified positive usability score across all user test cohorts.'
          },
          {
            value: '-60%',
            label: 'Support Queries',
            description: 'Immediate relief on internal help desks post-launch.'
          },
          {
            value: '48%',
            label: 'Faster Access',
            description: 'Reduced clicks required to access essential payment and calendar features.'
          }
        ]
      },
      learning: 'Information architecture is about organizing content for human search behaviors, not organizational org charts. Designing directories around parents\' daily needs rather than school departments was the key to unlocking true portal usability.'
    }
  },
  {
    id: 'abbvie',
    title: 'AbbVie',
    tagline: 'Redesigning a massive digital healthcare platform with strict accessibility and medical regulatory compliance across 90+ pages.',
    category: 'UX Design / Healthcare',
    imageUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80',
    metricsSummary: 'WCAG AA Compliant',
    tags: ['UX Design', 'Healthcare UI', 'Accessibility', 'Compliance'],
    caseStudy: {
      id: 'abbvie',
      title: 'AbbVie Portal Overhaul',
      subtitle: 'How we modernized a complex healthcare directory of 90+ pages while securing perfect medical compliance and accessibility.',
      client: 'AbbVie Inc',
      role: 'Product Designer',
      duration: '2022 - 2023',
      mainMetrics: [
        {
          value: '100%',
          label: 'Accessibility Compliance',
          description: 'Achieved comprehensive WCAG AA accessibility standards across all device screen layouts.'
        },
        {
          value: '90+',
          label: 'Pages Redesigned',
          description: 'Successfully modernized and migrated complex educational and diagnostic page directories.'
        },
        {
          value: '+30%',
          label: 'User Engagement',
          description: 'Increase in doctors and clinical professionals using the platform as a daily research resource.'
        }
      ],
      context: 'AbbVie is a global research-driven biopharmaceutical company. Its digital portal hosts extensive medical resources, dosing charts, and clinical trial results for healthcare professionals. The legacy portal was visually outdated, difficult to navigate, and did not meet WCAG accessibility requirements, posing legal and operational risks.',
      challenge: 'To redesign the platform to be fully accessible for users with visual, auditory, or motor impairments, simplify complex medical directories, and pass strict regulatory legal reviews with zero compliance issues.',
      research: {
        qualitative: [
          'Conducted usability interviews with 10 medical professionals, including those utilizing assistive technologies.',
          'Analyzed regulatory guidelines from pharmaceutical legal experts.'
        ],
        quantitative: [
          'Identified that 55% of users dropped off when attempting to read multi-column dosage charts.',
          'Over 40% of page layouts had insufficient contrast ratios.',
          'Average page load speeds were hindered by unoptimized legacy document archives.'
        ],
        insights: [
          'Doctors search for pharmaceutical dosages on mobile while in active clinic rounds—requiring responsive tables.',
          'Typographic hierarchies and screen-reader tags are legally and functionally critical.',
          'Complex clinical research requires a highly intuitive filter system.'
        ]
      },
      strategy: 'We designed with accessibility at the center, engineered responsive dosage charts, and established a modular, highly accessible UI toolkit.',
      execution: [
        {
          title: 'Accessibility-First Design',
          description: 'Built high-contrast interfaces, structured clear semantic HTML landmarks, and verified keyboard-only navigation across every single flow.',
          points: [
            'Ensured color contrast ratio of 4.5:1 minimum.',
            'Implemented custom screen reader descriptive text.',
            'Verified accessible focus rings for tab navigation.'
          ]
        },
        {
          title: 'Responsive Dosage Charts',
          description: 'Transformed dense, unreadable PDF tables into fully responsive, interactive data grids that adjust and filter seamlessly on mobile displays.',
          points: [
            'Added sticky column and row headers.',
            'Developed intuitive unit toggles (mg/mL).',
            'Created instant search within datasets.'
          ]
        },
        {
          title: 'Systematic Migration Blueprint',
          description: 'Coordinated a strict content audit to transfer thousands of medical articles and files safely into the newly designed architecture.',
          points: [
            'Built structural content mapping.',
            'Organized detailed legal review checkpoints.',
            'Maintained design consistency through a shared component system.'
          ]
        }
      ],
      results: {
        text: 'The portal successfully achieved full WCAG AA compliance and passed all rigorous medical regulatory reviews. Clinicians responded with overwhelmingly positive feedback, highlighting how much easier it is to access dosage calculators and research in their day-to-day workflow.',
        metrics: [
          {
            value: 'WCAG AA',
            label: 'Compliance Level',
            description: 'Passed independent third-party accessibility reviews.'
          },
          {
            value: '+30%',
            label: 'Active Engagement',
            description: 'Significant lift in returning medical professional traffic.'
          },
          {
            value: '100%',
            label: 'Audit Success',
            description: 'Zero regulatory infractions or legal compliance delays during rollout.'
          }
        ]
      },
      learning: 'Designing in highly regulated spaces like healthcare requires a patient, detail-oriented methodology. Design choices must be defensible by both user research and legal compliance guidelines. True accessibility is not a checkbox; it is a fundamental pillar of great UX.'
    }
  },
  {
    id: 'mosaic-brands',
    title: 'Mosaic Brands',
    tagline: 'Optimizing digital customer engagement and visual communication across major multi-brand retail commerce platforms.',
    category: 'Digital Design / E-Commerce',
    imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80',
    metricsSummary: 'Omnichannel Campaigns',
    tags: ['E-Commerce', 'Digital Design', 'Customer Engagement', 'Visual Strategy'],
    caseStudy: {
      id: 'mosaic-brands',
      title: 'Mosaic Brands Commerce Campaigning',
      subtitle: 'Boosting retail campaign engagement and commercial conversion rates through cohesive multi-channel visual designs.',
      client: 'Mosaic Brands Ltd',
      role: 'Senior Digital Designer',
      duration: '2023 - 2025',
      mainMetrics: [
        {
          value: '+18%',
          label: 'Click-Through Rate',
          description: 'Increase in digital marketing click-through rates across major commercial campaigns.'
        },
        {
          value: '9',
          label: 'Brands Supported',
          description: 'Successfully maintained brand consistency across a wide portfolio of retail apparel brands.'
        },
        {
          value: '+12%',
          label: 'Funnel Conversion',
          description: 'Growth in e-commerce purchase completions during peak Black Friday and Christmas campaign seasons.'
        }
      ],
      context: 'Mosaic Brands is one of the largest fashion retail conglomerates. As Senior Digital Designer, I worked to unify digital experiences and design high-impact visual campaigns across 9 separate apparel brands, reaching millions of active retail customers.',
      challenge: 'To deliver scalable, consistent digital assets supporting massive commercial operations (like Black Friday, Cyber Monday, and Boxing Day) while ensuring that each brand maintained its distinct visual voice and personality.',
      research: {
        qualitative: [
          'Conducted brand audit syncs across 9 unique marketing teams.',
          'Analyzed customer purchase behaviors during high-volume sales windows.'
        ],
        quantitative: [
          'Identified that campaign landing pages with prominent, clear product categories converted 22% better.',
          'Optimized mobile email templates to resolve clipping issues on iOS Mail.',
          'A/B tested button colors, placements, and micro-copy animations.'
        ],
        insights: [
          'Mobile users browse shopping campaigns on-the-go—pages must load in under 2 seconds.',
          'A cohesive visual link between the promotional email and the e-commerce landing page reduces funnel drop-off by 15%.',
          'Dynamic, scannable product carousels increase average order value.'
        ]
      },
      strategy: 'We designed an omnichannel campaign framework, developed high-performance responsive email systems, and built a cross-brand creative production guide.',
      execution: [
        {
          title: 'Omnichannel Campaign Framework',
          description: 'Created standardized, high-performance visual templates for social media, digital ads, e-commerce banners, and retail landing pages.',
          points: [
            'Built flexible grid layouts.',
            'Optimized graphics compression to improve load times.',
            'Ensured consistent visual cues across all touchpoints.'
          ]
        },
        {
          title: 'Responsive Email Design System',
          description: 'Redesigned email communication layouts to be fully responsive, lightweight, and compatible with all major email clients.',
          points: [
            'Reduced email sizes to prevent clipping.',
            'Designed high-contrast, clickable call-to-actions.',
            'A/B tested campaign header layouts.'
          ]
        },
        {
          title: 'Multi-Brand Asset Workflows',
          description: 'Streamlined production pipelines to quickly deploy tailored assets across all 9 brands during fast-paced commercial periods.',
          points: [
            'Created structured Figma master templates.',
            'Improved cross-team delivery speeds.',
            'Established visual quality checks.'
          ]
        }
      ],
      results: {
        text: 'Our digital optimization and cohesive visual campaigns drove outstanding engagement across Mosaic Brands\' e-commerce platforms. The collaborative workflows we established drastically reduced production turnaround times, enabling the marketing teams to launch agile, high-performing seasonal sales campaigns.',
        metrics: [
          {
            value: '+18%',
            label: 'Click-Through Rate',
            description: 'Improved CTR across email and social media ads.'
          },
          {
            value: '+12%',
            label: 'Purchase Lift',
            description: 'Higher conversion rate during peak commercial campaigns.'
          },
          {
            value: '-40%',
            label: 'Asset Production Time',
            description: 'Faster campaign deployment using structured master templates.'
          }
        ]
      },
      learning: 'High-velocity retail design requires both outstanding creative vision and bulletproof process efficiency. Creating adaptive master design systems allowed us to maintain excellent quality across multiple brands simultaneously, showing that structured design is key to scaling retail sales.'
    }
  }
];

export const processTimeline = [
  {
    phase: 'discover' as const,
    title: '1. Discover & Immerse',
    description: 'Understand the user\'s ecosystem and align deep business objectives from day one.',
    activities: [
      'Deep-dive user and stakeholder interviews',
      'Heuristic usability audits and accessibility checks',
      'Competitor analysis and market benchmarking',
      'Analytics extraction (Amplitude, Hotjar, Google Analytics)'
    ],
    deliverables: [
      'Empathy maps and authentic user personas',
      'User Journey Mapping (User Journey Maps)',
      'CSD Matrix (Certainties, Suppositions, and Doubts)',
      'Diagnostic report highlighting mapped opportunities'
    ]
  },
  {
    phase: 'define' as const,
    title: '2. Define & Strategize',
    description: 'Synthesize mountains of raw research data into actionable user problems and strategic priorities.',
    activities: [
      'Co-creation sessions and design thinking workshops (e.g., Crazy Eights)',
      'Information architecture maps and sitemaps',
      'Task Flows and User Journey Flows',
      'Alignment of core success metrics (KPIs and product OKRs)'
    ],
    deliverables: [
      'UX-centered User Stories',
      'Navigation flows validated with engineering squads',
      'Design hypotheses structured for subsequent validation',
      'Clear project success metrics dashboard definition'
    ]
  },
  {
    phase: 'develop' as const,
    title: '3. Develop & Design',
    description: 'Materialize concepts through high-fidelity interactive prototypes and elegant visual layouts.',
    activities: [
      'Low-fidelity wireframing for rapid concept exploration',
      'Pixel-perfect interface design applying the product Design System',
      'High-fidelity interactive prototyping in Figma',
      'Moderated and unmoderated usability testing with interactive prototypes'
    ],
    deliverables: [
      'Refined high-fidelity layouts across multiple viewports',
      'Fully prototyped and interactive screen flows',
      'Layout adjustments guided by user testing feedback loops',
      'UI specifications ready for developer hand-off'
    ]
  },
  {
    phase: 'deliver' as const,
    title: '4. Deliver, Track & Evolve',
    description: 'Ensure flawless engineering hand-off and monitor post-launch metrics to drive product growth.',
    activities: [
      'Detailed hand-off walkthroughs covering flows, tokens, and states',
      'Design Quality Assurance (Design QA) reviews in the front-end codebase',
      'Structured live A/B test tracking and data monitoring',
      'Continuous tracking of engagement, conversion, and retention metrics'
    ],
    deliverables: [
      'Hand-off documentation integrated with tokens and layout specifications',
      'Post-launch result reports and analysis dashboards',
      'Micro-optimizations based on authentic user session behaviors',
      'New feature iterations mapped out for the product roadmap backlog'
    ]
  }
];

export const careerExperience = [
  {
    period: 'Feb 2025 - Present',
    role: 'Lead Product Designer',
    company: 'My Care CRM',
    description: 'Led product strategy for a SaaS CRM platform supporting complex scheduling workflows, aligning business priorities with user needs across multiple product initiatives.',
    achievements: [
      'Built and scaled a comprehensive Design System that improved design consistency and accelerated collaboration between Design and Engineering.',
      'Partnered with Product Managers and developers to translate ambiguous business requirements into production-ready product experiences.',
      'Owned end-to-end product design across discovery, prototyping, validation, and implementation.'
    ]
  },
  {
    period: '2025 - 2026',
    role: 'Product Designer (Freelance)',
    company: 'Methodist Ladies College',
    description: 'Redesigned an enterprise information architecture spanning 90+ pages, simplifying navigation and improving content discoverability.',
    achievements: [
      'Created responsive UX solutions and interactive prototypes for desktop and mobile experiences.',
      'Planned complex content migration while maintaining design consistency across the platform.'
    ]
  },
  {
    period: '2023 - 2025',
    role: 'Senior Digital Designer',
    company: 'Mosaic Brands',
    description: 'Improved digital customer engagement through high-performing marketing experiences supporting seasonal retail campaigns.',
    achievements: [
      'Collaborated with Marketing, Product and Brand teams to deliver omnichannel customer experiences.',
      'Produced scalable digital assets supporting major commercial initiatives including Black Friday and Christmas.'
    ]
  },
  {
    period: '2022 - 2023',
    role: 'Product Designer',
    company: 'AbbVie',
    description: 'Redesigned a large-scale healthcare digital platform with more than 90 pages, simplifying navigation and improving user journeys.',
    achievements: [
      'Created high-fidelity prototypes to validate user flows before development.',
      'Worked closely with stakeholders to modernize the product experience while supporting a large-scale content migration.'
    ]
  },
  {
    period: 'Earlier Career',
    role: 'UI/UX & Graphic Designer',
    company: 'Various Agencies',
    description: 'Developed foundational skills in interaction design, visual communication, design thinking, and stakeholder collaboration.',
    achievements: [
      'Successfully delivered commercial branding, print layout, and digital design collateral.',
      'Applied user-centric principles to early web projects, facilitating client transitions into digital spaces.'
    ]
  }
];

export const corePhilosophy = [
  {
    title: 'Clarity Over Decoration',
    description: 'Aesthetics are vital to foster trust and pleasure, but the ultimate purpose of product design is to reduce cognitive load and solve authentic user problems with simplicity.'
  },
  {
    title: 'Outcome-Driven Iteration',
    description: 'Beautiful UI without positive business outcomes is just art. Design must act as a direct driver of business growth, measured by conversion, retention, and genuine user satisfaction.'
  },
  {
    title: 'Seamless Collaboration',
    description: 'Excellent products are built at the intersection of design, engineering, and business. A complete designer is one who understands development constraints and business goals.'
  }
];
