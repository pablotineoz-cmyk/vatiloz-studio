export type Language = 'en' | 'es';

export interface TranslationDictionary {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    work: string;
    services: string;
    lab: string;
    universe: string;
    about: string;
    contact: string;
    startProject: string;
    studioTag: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    eyebrow: string;
    line1: string;
    line2: string;
    line3: string;
    disciplines: string;
    subcopy: string;
    ctaPrimary: string;
    ctaSecondary: string;
    telemetryLeft: string;
    telemetryEngine: string;
    scroll: string;
  };
  showreel: {
    index: string;
    title: string;
    subtitle: string;
    play: string;
    pause: string;
    fullscreen: string;
    demoNoticeTitle: string;
    demoNoticeDesc: string;
    reelLabel: string;
  };
  portfolio: {
    index: string;
    title: string;
    subtitle: string;
    allFilter: string;
    exploreAll: string;
    showLess: string;
    viewCase: string;
    closeModal: string;
    objective: string;
    contribution: string;
    approach: string;
    deliverable: string;
    ctaWithSimilar: string;
    badgeConcept: string;
    badgeSpeculative: string;
    badgeExperiment: string;
    badgeConceptualDemo: string;
    showcase: {
      backToWork: string;
      overviewLabel: string;
      conceptLabel: string;
      galleryTitle: string;
      beforeAfterTitle: string;
      conceptStage: string;
      finalStage: string;
      sliderHint: string;
      mediaTitle: string;
      mediaPlaceholderNote: string;
      processTitle: string;
      toolsTitle: string;
      deliverablesTitle: string;
      nextProject: string;
      startWithVatiloZ: string;
    };
  };
  services: {
    index: string;
    title: string;
    subtitle: string;
    deliverablesLabel: string;
    items: Array<{
      id: string;
      num: string;
      projectTypeValue: string;
      title: string;
      description: string;
      deliverables: string[];
      cta: string;
    }>;
  };
  packages: {
    index: string;
    title: string;
    subtitle: string;
    audienceLabel: string;
    servicesLabel: string;
    deliverablesLabel: string;
    pricingLabel: string;
    cta: string;
    items: Array<{
      id: string;
      num: string;
      title: string;
      projectTypeValue: string;
      description: string;
      idealFor: string;
      services: string[];
      deliverables: string[];
    }>;
  };
  process: {
    index: string;
    title: string;
    subtitle: string;
    steps: Array<{
      num: string;
      title: string;
      description: string;
    }>;
  };
  lab: {
    index: string;
    title: string;
    subtitle: string;
    badge: string;
    enterUniverse: string;
    enterUniverseDesc: string;
    items: Array<{
      id: string;
      code: string;
      title: string;
      discipline: string;
      description: string;
      stack: string;
    }>;
  };
  universe: {
    title: string;
    subtitle: string;
    returnToStudio: string;
    overview: string;
    skipIntro: string;
    exhibitLabel: string;
    selectHint: string;
    openCase: string;
    commission: string;
    prev: string;
    next: string;
    webglUnavailable: string;
  };
  about: {
    index: string;
    titleLine1: string;
    titleLine2: string;
    p1: string;
    p2: string;
    p3: string;
    roleLabel: string;
    roleValue: string;
    focusLabel: string;
    focusValue: string;
  };
  agency: {
    index: string;
    title: string;
    description: string;
    offers: string[];
    cta: string;
  };
  trust: {
    index: string;
    title: string;
    pillars: Array<{
      num: string;
      title: string;
      description: string;
    }>;
  };
  faq: {
    index: string;
    title: string;
    subtitle: string;
    items: Array<{
      num: string;
      tag: string;
      question: string;
      answer: string;
    }>;
  };
  contact: {
    index: string;
    title: string;
    subtitle: string;
    ctaStart: string;
    ctaQuote: string;
    directTitle: string;
    emailLabel: string;
    instagramLabel: string;
    youtubeLabel: string;
    tiktokLabel: string;
    whatsappLabel: string;
    form: {
      name: string;
      namePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      company: string;
      companyPlaceholder: string;
      country: string;
      countryPlaceholder: string;
      projectType: string;
      budget: string;
      budgetOptional: string;
      website: string;
      websitePlaceholder: string;
      selectedSolutionLabel: string;
      description: string;
      descriptionPlaceholder: string;
      submit: string;
      submitting: string;
      mailtoFallback: string;
      successTitle: string;
      successMessage: string;
      errorTitle: string;
      errorNotConfigured: string;
      errorNetwork: string;
      validationName: string;
      validationEmail: string;
      validationProjectType: string;
      validationDescription: string;
      projectTypes: Array<{ value: string; label: string }>;
    };
  };
  footer: {
    brandName: string;
    statement: string;
    backToTop: string;
    exploreTitle: string;
    exploreLinks: {
      home: string;
      services: string;
      solutions: string;
      portfolio: string;
      universe: string;
      faq: string;
      contact: string;
    };
    servicesTitle: string;
    servicesList: string[];
    connectTitle: string;
    availabilityTitle: string;
    availabilityLines: string[];
    legalTitle: string;
    privacy: string;
    terms: string;
    legalPending: string;
    rights: string;
    tagline: string;
  };
}

export const translations: Record<Language, TranslationDictionary> = {
  en: {
    meta: {
      title: 'VatiloZ Creative Studio — AI Video, Motion Design, 3D & Web Experiences',
      description:
        'Independent creative studio crafting AI-driven video production, commercial editing, UGC ads, motion design, 3D/CGI visuals, and interactive WebGL experiences.',
    },
    nav: {
      home: 'HOME',
      work: 'WORK',
      services: 'SERVICES',
      lab: 'DIGITAL LAB',
      universe: 'UNIVERSE 3D',
      about: 'STUDIO',
      contact: 'CONTACT',
      startProject: 'START A PROJECT',
      studioTag: 'INDEPENDENT STUDIO // GLOBAL',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      eyebrow: '01 / FUTURISTIC CREATIVE STUDIO',
      line1: "WE DON'T JUST CREATE.",
      line2: 'WE MAKE YOU',
      line3: 'IMPOSSIBLE TO IGNORE.',
      disciplines: 'AI FILM • CREATIVE ADS • UGC • 3D/CGI • WEB EXPERIENCES',
      subcopy:
        'Creative studio crafting high-impact visual content and interactive digital experiences for brands, companies, and agencies.',
      ctaPrimary: 'START A PROJECT',
      ctaSecondary: 'WATCH SHOWREEL',
      telemetryLeft: 'VATILOZ // CREATIVE PRODUCTION & DIGITAL ART',
      telemetryEngine: 'RENDER',
      scroll: 'SCROLL',
    },
    showreel: {
      index: '02 / SHOWREEL',
      title: 'A DIFFERENT KIND OF CREATIVE ENERGY.',
      subtitle:
        'From cinematic storytelling to bold commercial content, we transform ideas into unforgettable visual experiences.',
      play: 'PLAY SHOWREEL',
      pause: 'PAUSE REEL',
      fullscreen: 'FULLSCREEN',
      demoNoticeTitle: 'INTERACTIVE REEL PREVIEW',
      demoNoticeDesc:
        'Real-time procedural preview active. Configure SHOWREEL_CONFIG.videoUrl in src/data/studioData.ts to stream your MP4 showreel.',
      reelLabel: 'VATILOZ // MOTION & VISUAL REEL',
    },
    portfolio: {
      index: '03 / SELECTED WORK',
      title: 'COMMERCIAL & CONCEPT SHOWCASE',
      subtitle:
        'Curated visual systems, commercial formats, and speculative concepts demonstrating our production range.',
      allFilter: 'ALL',
      exploreAll: 'EXPLORE ALL PROJECTS',
      showLess: 'SHOW LESS',
      viewCase: 'INSPECT CASE',
      closeModal: 'CLOSE',
      objective: 'CREATIVE OBJECTIVE',
      contribution: 'VATILOZ CONTRIBUTION',
      approach: 'TOOLS & APPROACH',
      deliverable: 'FINAL DELIVERABLE',
      ctaWithSimilar: 'START A SIMILAR PROJECT',
      badgeConcept: 'CONCEPT PROJECT',
      badgeSpeculative: 'SPECULATIVE WORK',
      badgeExperiment: 'CREATIVE EXPERIMENT',
      badgeConceptualDemo: 'CONCEPTUAL DEMONSTRATION',
      showcase: {
        backToWork: '← BACK TO WORK',
        overviewLabel: 'PROJECT OVERVIEW',
        conceptLabel: 'CREATIVE CONCEPT',
        galleryTitle: 'INTERACTIVE VISUAL GALLERY',
        beforeAfterTitle: 'CONCEPT TO FINAL',
        conceptStage: 'CONCEPT / WIREFRAME',
        finalStage: 'FINAL DIRECTION',
        sliderHint: 'Drag slider to compare early concept structure vs. final art direction',
        mediaTitle: 'MOTION & VIDEO PREVIEW',
        mediaPlaceholderNote:
          'Replaceable media slot: drop an MP4 into public/media/ and set videoUrl in src/data/studioData.ts.',
        processTitle: 'CREATIVE PROCESS',
        toolsTitle: 'TOOLS & APPROACH',
        deliverablesTitle: 'DELIVERABLES',
        nextProject: 'NEXT PROJECT',
        startWithVatiloZ: 'START A PROJECT WITH VATILOZ',
      },
    },
    services: {
      index: '04 / SERVICES',
      title: 'BUILT FOR BRANDS READY TO STAND OUT',
      subtitle:
        'Commercial clarity backed by cinematic direction, AI-native workflows, and modern web engineering.',
      deliverablesLabel: 'KEY DELIVERABLES',
      items: [
        {
          id: 'ai-video',
          num: '01',
          projectTypeValue: 'AI Video',
          title: 'AI VIDEO PRODUCTION',
          description:
            'Creative AI-powered video production for brands, products and campaigns. Cinematic storytelling, visual concepts, AI-generated environments and high-impact promotional content.',
          deliverables: [
            'AI commercial videos',
            'Cinematic AI sequences',
            'Product storytelling',
            'Brand visual concepts',
            'Social media creatives',
            'Short promotional films',
          ],
          cta: 'CREATE WITH AI',
        },
        {
          id: 'video-editing',
          num: '02',
          projectTypeValue: 'Video Editing',
          title: 'VIDEO EDITING & MOTION DESIGN',
          description:
            'Professional editing and motion design designed to transform raw footage into polished, compelling and visually distinctive content.',
          deliverables: [
            'YouTube videos',
            'Reels & TikTok videos',
            'Shorts & promotional videos',
            'Motion graphics',
            'Visual transitions',
            'Editing and finishing',
          ],
          cta: 'EDIT MY PROJECT',
        },
        {
          id: 'ugc-ads',
          num: '03',
          projectTypeValue: 'UGC / Social Ads',
          title: 'UGC & PERFORMANCE CREATIVES',
          description:
            'Attention-grabbing vertical content and product advertising designed for social platforms and digital campaigns.',
          deliverables: [
            'TikTok Shop videos',
            'UGC-style advertisements',
            'AI-assisted product ads',
            'Instagram Reels',
            'Product creatives',
            'Short-form promotional campaigns',
          ],
          cta: 'CREATE MY ADS',
        },
        {
          id: 'web-design',
          num: '04',
          projectTypeValue: 'Web Design',
          title: 'WEB DESIGN & LANDING PAGES',
          description:
            'Premium web design combining visual identity, user experience, custom layouts, interactive details and modern technology.',
          deliverables: [
            'Landing pages',
            'Brand websites',
            'Creative portfolios',
            'Business websites',
            'Premium digital presentations',
            'Interactive web experiences',
          ],
          cta: 'BUILD MY WEBSITE',
        },
        {
          id: 'web-apps',
          num: '05',
          projectTypeValue: 'Web App',
          title: 'WEB APPS & DIGITAL PRODUCTS',
          description:
            'Custom web interfaces, interactive applications and digital tools built with modern web technology and a focus on design, functionality and user experience.',
          deliverables: [
            'Web applications',
            'Interactive dashboards',
            'Digital tools',
            'Custom interfaces',
            'Creative software concepts',
            'Modern business applications',
          ],
          cta: 'DEVELOP MY IDEA',
        },
        {
          id: '3d-cgi',
          num: '06',
          projectTypeValue: '3D / CGI',
          title: '3D / CGI / DIGITAL VISUALS',
          description:
            'High-impact digital imagery, CGI concepts and futuristic 3D visuals for products, brands and creative campaigns.',
          deliverables: [
            'CGI product visuals',
            '3D scenes',
            'Digital sculptures',
            'Abstract visuals',
            'Motion visuals',
            'Futuristic visual concepts',
          ],
          cta: 'CREATE A VISUAL EXPERIENCE',
        },
      ],
    },
    packages: {
      index: '05 / SOLUTIONS & PACKAGES',
      title: 'COMMERCIAL SOLUTIONS BUILT AROUND YOUR GOALS',
      subtitle:
        'Structured creative scopes designed for brands, founders, and agencies ready to launch standout visual campaigns and digital products.',
      audienceLabel: 'DESIGNED FOR',
      servicesLabel: 'INCLUDED CAPABILITIES',
      deliverablesLabel: 'POSSIBLE DELIVERABLES',
      pricingLabel: 'CUSTOM QUOTE — TAILORED TO YOUR PROJECT',
      cta: 'REQUEST A QUOTE',
      items: [
        {
          id: 'social-performance',
          num: '01',
          title: 'SOCIAL PERFORMANCE',
          projectTypeValue: 'UGC / Social Ads',
          description:
            'High-impact vertical creative systems engineered to capture attention quickly across social feeds and product campaigns.',
          idealFor: 'E-commerce brands, TikTok Shop sellers, and consumer products scaling paid or organic social.',
          services: [
            'UGC video production',
            'TikTok Shop creatives',
            'Short-form video editing',
            'Social media advertising',
            'Product-focused creative content',
          ],
          deliverables: [
            '9:16 vertical ad edits',
            'Modular opening hook variations',
            'Kinetic captions & visual callouts',
            'Platform-ready social exports',
          ],
        },
        {
          id: 'ai-cinema-ads',
          num: '02',
          title: 'AI CINEMA & CREATIVE ADS',
          projectTypeValue: 'AI Video',
          description:
            'Cinematic AI-assisted commercial production blending visual storytelling, motion graphics, and bold product direction.',
          idealFor: 'Ambitious brands and product launches seeking cinema-grade concepts without traditional production limits.',
          services: [
            'AI-powered commercial production',
            'Cinematic product advertising',
            'Creative direction',
            'Motion graphics',
            'Visual storytelling',
            'Product campaign concepts',
          ],
          deliverables: [
            'Hero campaign film (16:9)',
            'AI-generated environment & lighting variations',
            'Motion title & transition package',
            'Social cutdowns for multi-channel rollout',
          ],
        },
        {
          id: 'digital-experiences',
          num: '03',
          title: 'DIGITAL EXPERIENCES',
          projectTypeValue: 'Web Design',
          description:
            'Custom-crafted websites, interactive 3D stages, and futuristic digital presentations built to position your brand at the top.',
          idealFor: 'Tech startups, luxury concepts, and creative brands needing a flagship web presence.',
          services: [
            'Premium landing pages',
            'Creative web design',
            'Interactive 3D experiences',
            'WebGL experiences',
            'Digital presentations',
            'Immersive brand experiences',
          ],
          deliverables: [
            'Responsive React & TypeScript web build',
            'Interactive 3D / WebGL hero or product stage',
            'GSAP scroll & micro-interaction choreography',
            'Bilingual & SEO-ready frontend architecture',
          ],
        },
        {
          id: 'white-label-partnership',
          num: '04',
          title: 'WHITE-LABEL PARTNERSHIP',
          projectTypeValue: 'Agency Partnership',
          description:
            'Reliable behind-the-scenes creative production, video editing, AI content, and web execution under your agency’s brand.',
          idealFor: 'Creative agencies, marketing teams, and production studios expanding execution capacity.',
          services: [
            'Agency video editing support',
            'AI content production',
            'Creative advertising',
            'Motion graphics',
            'Design and digital production',
            'Ongoing creative collaboration',
          ],
          deliverables: [
            'Unbranded client-ready final exports',
            'Organized project & asset handoffs',
            'Flexible campaign & web support',
            'NDA-aligned external production workflow',
          ],
        },
      ],
    },
    process: {
      index: '05 / PROCESS',
      title: 'FROM IDEA TO IMPACT.',
      subtitle: 'A clear, structured workflow designed for international brands and creative teams.',
      steps: [
        {
          num: '01',
          title: 'DISCOVER',
          description: 'We understand your brand, audience, objectives and creative direction.',
        },
        {
          num: '02',
          title: 'CONCEPT',
          description: 'We develop the visual approach, creative strategy and production plan.',
        },
        {
          num: '03',
          title: 'CREATE',
          description: 'We produce, design, edit, animate or develop your project.',
        },
        {
          num: '04',
          title: 'DELIVER',
          description:
            'We provide polished final assets, ready for publication, presentation or deployment.',
        },
      ],
    },
    lab: {
      index: '06 / DIGITAL LAB',
      title: 'EXPERIMENTAL R&D',
      subtitle:
        'Separate from our commercial deliverables, the Digital Lab is where we test real-time WebGL shaders, AI visual pipelines, and sculptural 3D forms.',
      badge: 'CREATIVE EXPERIMENT',
      enterUniverse: 'ENTER DIGITAL UNIVERSE →',
      enterUniverseDesc:
        'Explore our monumental 3D architectural museum showcasing every VatiloZ discipline in spatial WebGL.',
      items: [
        {
          id: 'lab-01',
          code: 'EXP // 01',
          title: 'LIQUID CHROME ENGINE',
          discipline: 'WebGL2 & Custom GLSL',
          description:
            'Real-time procedural metallic displacement with studio PMREM reflections and electric-blue Fresnel edge scattering.',
          stack: 'Three.js · React Three Fiber · GLSL',
        },
        {
          id: 'lab-02',
          code: 'EXP // 02',
          title: 'SYNTHETIC CINEMA PIPELINE',
          discipline: 'AI Visual Direction',
          description:
            'Consistent character, lighting, and camera-motion workflows combining generative video models with editorial finishing.',
          stack: 'Generative Video · Color Grading · Sound Design',
        },
        {
          id: 'lab-03',
          code: 'EXP // 03',
          title: 'KINETIC TYPOGRAPHY SYSTEMS',
          discipline: 'Procedural Motion',
          description:
            'Scroll-choreographed editorial type systems and audio-reactive shaders engineered for 60fps browser playback.',
          stack: 'GSAP · ScrollTrigger · Canvas 2D',
        },
        {
          id: 'lab-04',
          code: 'EXP // 04',
          title: 'SPATIAL PRODUCT STAGE',
          discipline: '3D / CGI Concept',
          description:
            'Interactive dark-studio lighting rigs for futuristic hardware, wearables, and digital product launches.',
          stack: 'PBR Materials · HDRI Studio · Post-Processing',
        },
      ],
    },
    universe: {
      title: 'VATILOZ DIGITAL UNIVERSE',
      subtitle: 'MONUMENTAL 3D ARCHITECTURAL PORTFOLIO',
      returnToStudio: '← RETURN TO STUDIO',
      overview: 'MUSEUM OVERVIEW',
      skipIntro: 'SKIP INTRO',
      exhibitLabel: 'EXHIBIT',
      selectHint: 'Click any floating platform or use the rail below to navigate exhibits.',
      openCase: 'OPEN CASE STUDY',
      commission: 'START A PROJECT',
      prev: 'PREV',
      next: 'NEXT',
      webglUnavailable:
        'WebGL is unavailable on this device. You can still browse all 6 architectural exhibits below.',
    },
    about: {
      index: '07 / ABOUT VATILOZ',
      titleLine1: 'WE THINK DIFFERENT.',
      titleLine2: 'WE CREATE DIFFERENT.',
      p1: 'VatiloZ Creative Studio is an independent creative studio focused on visual storytelling, AI-powered content, motion design and premium digital experiences.',
      p2: 'We combine creativity, technology and design to transform ideas into powerful visual experiences.',
      p3: 'From commercial content to experimental digital worlds, our goal is to create work that makes brands impossible to ignore.',
      roleLabel: 'STRUCTURE',
      roleValue: 'Independent studio led by a multidisciplinary creative professional',
      focusLabel: 'AVAILABILITY',
      focusValue: 'Remote worldwide — English & Spanish',
    },
    agency: {
      index: '08 / FOR AGENCIES & TEAMS',
      title: 'YOUR CREATIVE PARTNER BEHIND THE SCENES.',
      description:
        'VatiloZ works with creative agencies, marketing teams and production studios that need reliable external creative support, video editing, AI-powered content and digital production. We can support your team with flexible creative production while your agency remains the client-facing partner.',
      offers: [
        'White-label video editing',
        'Creative production support',
        'Short-form content batches',
        'AI video production',
        'Motion design',
        'Campaign assets',
        'Web and landing page development',
      ],
      cta: "LET'S PARTNER",
    },
    trust: {
      index: '09 / PRINCIPLES',
      title: 'WHAT WE BRING TO EVERY PROJECT.',
      pillars: [
        {
          num: '01',
          title: 'CREATIVE THINKING',
          description: 'Original visual angles built around your brand positioning rather than recycled templates.',
        },
        {
          num: '02',
          title: 'ATTENTION TO DETAIL',
          description: 'Precision in pacing, typography, lighting, transitions, and responsive layout across every screen.',
        },
        {
          num: '03',
          title: 'MODERN PRODUCTION',
          description: 'AI-assisted workflows, real-time 3D, and modern web engineering combined under one roof.',
        },
        {
          num: '04',
          title: 'CLEAR COMMUNICATION',
          description: 'Direct collaboration in English or Spanish, transparent milestones, and reliable delivery.',
        },
      ],
    },
    faq: {
      index: '10 / FAQ',
      title: 'FREQUENTLY ASKED QUESTIONS',
      subtitle:
        'Clear answers on how we collaborate internationally, manage AI-assisted production, and structure project agreements.',
      items: [
        {
          num: '01',
          tag: 'INTERNATIONAL CLIENTS',
          question: 'Do you work with international clients?',
          answer:
            'Yes. VatiloZ Creative Studio operates remotely and collaborates with brands, founders, and agencies across different countries and time zones.',
        },
        {
          num: '02',
          tag: 'LANGUAGES',
          question: 'Which languages can we communicate in?',
          answer:
            'All communication, creative direction, and project support are available in both English and Spanish.',
        },
        {
          num: '03',
          tag: 'AI PRODUCTION',
          question: 'How does your AI-assisted production process work?',
          answer:
            'We combine creative direction, specialized AI tools, human video editing, compositing, and visual finishing. AI is used as a production instrument guided by human art direction rather than an automated one-click output.',
        },
        {
          num: '04',
          tag: 'REVISIONS',
          question: 'Can we request revisions or adjustments?',
          answer:
            'Yes. Revision rounds and their exact scope are defined and agreed upon before starting each project so expectations remain clear for both sides.',
        },
        {
          num: '05',
          tag: 'CONTENT OWNERSHIP',
          question: 'Who holds the rights to the final deliverables?',
          answer:
            'Usage rights, licensing, and commercial terms for final deliverables are established in each project agreement, taking into account the applicable terms of any third-party tools or assets involved.',
        },
        {
          num: '06',
          tag: 'CONFIDENTIALITY',
          question: 'Can you work under a Non-Disclosure Agreement (NDA)?',
          answer:
            'Yes. We can review and agree on an NDA whenever a project, unreleased product, or agency partnership requires confidentiality.',
        },
        {
          num: '07',
          tag: 'WHITE-LABEL',
          question: 'Do you offer white-label services for other agencies?',
          answer:
            'Yes. We provide confidential white-label creative production, video editing, AI content, motion design, and web execution under the terms agreed with your agency.',
        },
        {
          num: '08',
          tag: 'PROJECT TIMELINE',
          question: 'How long does a project take?',
          answer:
            'Timelines depend on the project complexity, scope, available source materials, and review cycles. Once we review your brief, we define a realistic schedule before starting.',
        },
      ],
    },
    contact: {
      index: '10 / INITIATE',
      title: 'YOUR NEXT PROJECT STARTS HERE.',
      subtitle:
        "Whether you need a powerful video, a creative campaign or a premium digital experience, let's build something that makes your brand stand out.",
      ctaStart: 'START A PROJECT',
      ctaQuote: 'GET A QUOTE',
      directTitle: 'DIRECT CHANNELS',
      emailLabel: 'EMAIL',
      instagramLabel: 'INSTAGRAM',
      youtubeLabel: 'YOUTUBE',
      tiktokLabel: 'TIKTOK',
      whatsappLabel: 'WHATSAPP',
      form: {
        name: 'Name *',
        namePlaceholder: 'Your full name',
        email: 'Email *',
        emailPlaceholder: 'you@brand.com',
        company: 'Company or Brand',
        companyPlaceholder: 'Studio, brand, or agency',
        country: 'Country',
        countryPlaceholder: 'United States, Spain, Mexico...',
        projectType: 'Project Type *',
        budget: 'Budget Range (Optional)',
        budgetOptional: 'Select an optional range',
        website: 'Website or Social Media Link',
        websitePlaceholder: 'https://...',
        selectedSolutionLabel: 'SELECTED SOLUTION',
        description: 'Project Description *',
        descriptionPlaceholder:
          'Tell us about your project, goals, timeline, and what you want to create...',
        submit: 'SEND PROJECT INQUIRY',
        submitting: 'SENDING INQUIRY...',
        mailtoFallback: 'OPEN IN EMAIL CLIENT',
        successTitle: 'INQUIRY RECEIVED',
        successMessage:
          'Thank you. Your project brief has been sent successfully. We will review it and reply shortly.',
        errorTitle: 'SUBMISSION ISSUE',
        errorNotConfigured:
          'Direct form submission is temporarily unavailable. Please send your inquiry using the "OPEN IN EMAIL CLIENT" button below or email us directly.',
        errorNetwork:
          'Could not reach the form endpoint. Please try again or use your email client directly.',
        validationName: 'Please enter your name.',
        validationEmail: 'Please enter a valid email address.',
        validationProjectType: 'Please select a project type.',
        validationDescription: 'Please describe your project (at least 15 characters).',
        projectTypes: [
          { value: 'Video Editing', label: 'Video Editing' },
          { value: 'AI Video', label: 'AI Video' },
          { value: 'UGC / Social Ads', label: 'UGC / Social Ads' },
          { value: 'Motion Design', label: 'Motion Design' },
          { value: 'Web Design', label: 'Web Design' },
          { value: 'Landing Page', label: 'Landing Page' },
          { value: 'Web App', label: 'Web App' },
          { value: '3D / CGI', label: '3D / CGI' },
          { value: 'Digital Art', label: 'Digital Art' },
          { value: 'Agency Partnership', label: 'Agency Partnership (White-Label)' },
          { value: 'Other', label: 'Other' },
        ],
      },
    },
    footer: {
      brandName: 'VATILOZ CREATIVE STUDIO',
      statement: 'We create visual experiences where creativity meets technology.',
      backToTop: 'BACK TO TOP ↑',
      exploreTitle: 'EXPLORE',
      exploreLinks: {
        home: 'Home',
        services: 'Services',
        solutions: 'Solutions',
        portfolio: 'Portfolio',
        universe: 'Digital Universe',
        faq: 'FAQ',
        contact: 'Contact',
      },
      servicesTitle: 'SERVICES',
      servicesList: [
        'AI Film & Video Production',
        'Creative Advertising',
        '3D & CGI',
        'Web Design & Interactive Experiences',
        'Branding & Motion Graphics',
        'Social Media Content',
      ],
      connectTitle: 'CONNECT',
      availabilityTitle: 'GLOBAL AVAILABILITY',
      availabilityLines: [
        'GLOBAL REMOTE COLLABORATION',
        'ENGLISH / SPANISH',
        'US & EUROPE TIME-ZONE OVERLAP',
      ],
      legalTitle: 'LEGAL',
      privacy: 'Privacy Policy',
      terms: 'Terms & Conditions',
      legalPending: 'Documentation available upon formal project agreement.',
      rights: '© 2026 VATILOZ CREATIVE STUDIO. ALL RIGHTS RESERVED.',
      tagline: 'AI CINEMA · MOTION · WEBGL · 3D ART',
    },
  },
  es: {
    meta: {
      title: 'VatiloZ Creative Studio — Video con IA, Motion Design, 3D y Experiencias Web',
      description:
        'Estudio creativo independiente especializado en producción audiovisual con IA, edición comercial, anuncios UGC, motion design, visuales 3D/CGI y experiencias web interactivas.',
    },
    nav: {
      home: 'INICIO',
      work: 'PORTAFOLIO',
      services: 'SERVICIOS',
      lab: 'DIGITAL LAB',
      universe: 'UNIVERSO 3D',
      about: 'ESTUDIO',
      contact: 'CONTACTO',
      startProject: 'INICIAR PROYECTO',
      studioTag: 'ESTUDIO INDEPENDIENTE // GLOBAL',
      openMenu: 'Abrir menú de navegación',
      closeMenu: 'Cerrar menú de navegación',
    },
    hero: {
      eyebrow: '01 / ESTUDIO CREATIVO FUTURISTA',
      line1: 'NO SOLO CREAMOS.',
      line2: 'TE HACEMOS',
      line3: 'IMPOSIBLE DE IGNORAR.',
      disciplines: 'CINE IA • ANUNCIOS CREATIVOS • UGC • 3D/CGI • EXPERIENCIAS WEB',
      subcopy:
        'Estudio creativo que produce contenido visual de alto impacto y experiencias digitales interactivas para marcas, empresas y agencias.',
      ctaPrimary: 'INICIAR PROYECTO',
      ctaSecondary: 'VER SHOWREEL',
      telemetryLeft: 'VATILOZ // PRODUCCIÓN CREATIVA Y ARTE DIGITAL',
      telemetryEngine: 'MOTOR',
      scroll: 'DESLIZA',
    },
    showreel: {
      index: '02 / SHOWREEL',
      title: 'OTRO NIVEL DE ENERGÍA CREATIVA.',
      subtitle:
        'Desde narrativa cinematográfica hasta contenido comercial audaz, transformamos ideas en experiencias visuales inolvidables.',
      play: 'REPRODUCIR SHOWREEL',
      pause: 'PAUSAR REEL',
      fullscreen: 'PANTALLA COMPLETA',
      demoNoticeTitle: 'VISTA PREVIA INTERACTIVA',
      demoNoticeDesc:
        'Vista previa procedural activa. Configura SHOWREEL_CONFIG.videoUrl en src/data/studioData.ts para reproducir tu video MP4.',
      reelLabel: 'VATILOZ // REEL VISUAL Y MOTION',
    },
    portfolio: {
      index: '03 / PORTAFOLIO',
      title: 'OBRAS COMERCIALES Y CONCEPTOS',
      subtitle:
        'Sistemas visuales, formatos comerciales y piezas conceptuales que muestran el alcance de producción del estudio.',
      allFilter: 'TODOS',
      exploreAll: 'EXPLORAR TODOS LOS PROYECTOS',
      showLess: 'MOSTRAR MENOS',
      viewCase: 'VER DETALLE',
      closeModal: 'CERRAR',
      objective: 'OBJETIVO CREATIVO',
      contribution: 'APORTE DE VATILOZ',
      approach: 'HERRAMIENTAS Y ENFOQUE',
      deliverable: 'ENTREGABLE FINAL',
      ctaWithSimilar: 'CREAR UN PROYECTO SIMILAR',
      badgeConcept: 'PROYECTO CONCEPTUAL',
      badgeSpeculative: 'PIEZA ESPECULATIVA',
      badgeExperiment: 'EXPERIMENTO CREATIVO',
      badgeConceptualDemo: 'DEMOSTRACIÓN CONCEPTUAL',
      showcase: {
        backToWork: '← VOLVER AL PORTAFOLIO',
        overviewLabel: 'RESUMEN DEL PROYECTO',
        conceptLabel: 'CONCEPTO CREATIVO',
        galleryTitle: 'GALERÍA VISUAL INTERACTIVA',
        beforeAfterTitle: 'CONCEPTO A FINAL',
        conceptStage: 'CONCEPTO / WIREFRAME',
        finalStage: 'DIRECCIÓN FINAL',
        sliderHint: 'Desliza para comparar la estructura conceptual frente al acabado final',
        mediaTitle: 'VISTA PREVIA DE VIDEO Y MOTION',
        mediaPlaceholderNote:
          'Espacio multimedia reemplazable: coloca un MP4 en public/media/ y asigna videoUrl en src/data/studioData.ts.',
        processTitle: 'PROCESO CREATIVO',
        toolsTitle: 'HERRAMIENTAS Y ENFOQUE',
        deliverablesTitle: 'ENTREGABLES',
        nextProject: 'SIGUIENTE PROYECTO',
        startWithVatiloZ: 'INICIAR UN PROYECTO CON VATILOZ',
      },
    },
    services: {
      index: '04 / SERVICIOS',
      title: 'DISEÑADO PARA MARCAS QUE QUIEREN DESTACAR',
      subtitle:
        'Claridad comercial respaldada por dirección cinematográfica, flujos nativos con IA e ingeniería web moderna.',
      deliverablesLabel: 'ENTREGABLES PRINCIPALES',
      items: [
        {
          id: 'ai-video',
          num: '01',
          projectTypeValue: 'AI Video',
          title: 'PRODUCCIÓN DE VIDEO CON IA',
          description:
            'Producción audiovisual con inteligencia artificial para marcas, productos y campañas. Narrativa cinematográfica, conceptos visuales, entornos generados con IA y piezas promocionales de alto impacto.',
          deliverables: [
            'Videos comerciales con IA',
            'Secuencias cinematográficas con IA',
            'Storytelling de producto',
            'Conceptos visuales de marca',
            'Creatividades para redes sociales',
            'Micro-films promocionales',
          ],
          cta: 'CREAR CON IA',
        },
        {
          id: 'video-editing',
          num: '02',
          projectTypeValue: 'Video Editing',
          title: 'EDICIÓN DE VIDEO Y MOTION DESIGN',
          description:
            'Edición profesional y diseño en movimiento pensados para transformar material en bruto en contenido pulido, envolvente y visualmente distintivo.',
          deliverables: [
            'Videos para YouTube',
            'Reels y videos para TikTok',
            'Shorts y videos promocionales',
            'Motion graphics',
            'Transiciones visuales',
            'Edición y acabado final',
          ],
          cta: 'EDITAR MI PROYECTO',
        },
        {
          id: 'ugc-ads',
          num: '03',
          projectTypeValue: 'UGC / Social Ads',
          title: 'UGC Y CREATIVIDADES DE RENDIMIENTO',
          description:
            'Contenido vertical diseñado para captar atención inmediata y publicidad de producto optimizada para plataformas sociales y campañas digitales.',
          deliverables: [
            'Videos para TikTok Shop',
            'Anuncios estilo UGC',
            'Anuncios de producto asistidos por IA',
            'Instagram Reels',
            'Creatividades de producto',
            'Campañas promocionales en formato corto',
          ],
          cta: 'CREAR MIS ANUNCIOS',
        },
        {
          id: 'web-design',
          num: '04',
          projectTypeValue: 'Web Design',
          title: 'DISEÑO WEB Y LANDING PAGES',
          description:
            'Diseño web premium que combina identidad visual, experiencia de usuario, estructuras a medida, detalles interactivos y tecnología moderna.',
          deliverables: [
            'Landing pages',
            'Sitios web de marca',
            'Portafolios creativos',
            'Webs corporativas',
            'Presentaciones digitales premium',
            'Experiencias web interactivas',
          ],
          cta: 'CREAR MI SITIO WEB',
        },
        {
          id: 'web-apps',
          num: '05',
          projectTypeValue: 'Web App',
          title: 'APLICACIONES WEB Y PRODUCTOS DIGITALES',
          description:
            'Interfaces web a medida, aplicaciones interactivas y herramientas digitales construidas con tecnología moderna y foco en diseño, funcionalidad y experiencia.',
          deliverables: [
            'Aplicaciones web',
            'Dashboards interactivos',
            'Herramientas digitales',
            'Interfaces personalizadas',
            'Conceptos de software creativo',
            'Aplicaciones modernas de negocio',
          ],
          cta: 'DESARROLLAR MI IDEA',
        },
        {
          id: '3d-cgi',
          num: '06',
          projectTypeValue: '3D / CGI',
          title: '3D / CGI / VISUALES DIGITALES',
          description:
            'Imágenes digitales de alto impacto, conceptos CGI y visuales 3D futuristas para productos, marcas y campañas creativas.',
          deliverables: [
            'Visuales CGI de producto',
            'Escenas 3D',
            'Esculturas digitales',
            'Visuales abstractos',
            'Motion visuals',
            'Conceptos visuales futuristas',
          ],
          cta: 'CREAR EXPERIENCIA VISUAL',
        },
      ],
    },
    packages: {
      index: '05 / SOLUCIONES Y PAQUETES',
      title: 'SOLUCIONES COMERCIALES ADAPTADAS A TUS OBJETIVOS',
      subtitle:
        'Estructuras de producción pensadas para marcas, fundadores y agencias listas para lanzar campañas visuales y productos digitales memorables.',
      audienceLabel: 'IDEAL PARA',
      servicesLabel: 'SERVICIOS INCLUIDOS',
      deliverablesLabel: 'ENTREGABLES POSIBLES',
      pricingLabel: 'COTIZACIÓN A MEDIDA — ADAPTADA A TU PROYECTO',
      cta: 'SOLICITAR COTIZACIÓN',
      items: [
        {
          id: 'social-performance',
          num: '01',
          title: 'SOCIAL PERFORMANCE',
          projectTypeValue: 'UGC / Social Ads',
          description:
            'Sistemas creativos verticales de alto impacto diseñados para captar atención inmediata en redes sociales y campañas de producto.',
          idealFor: 'Marcas e-commerce, vendedores en TikTok Shop y productos de consumo en crecimiento.',
          services: [
            'Producción de video UGC',
            'Creatividades para TikTok Shop',
            'Edición de video en formato corto',
            'Publicidad para redes sociales',
            'Contenido creativo centrado en producto',
          ],
          deliverables: [
            'Ediciones verticales 9:16 para anuncios',
            'Variaciones modulares de hooks iniciales',
            'Subtítulos cinéticos y callouts visuales',
            'Exportaciones optimizadas para cada plataforma',
          ],
        },
        {
          id: 'ai-cinema-ads',
          num: '02',
          title: 'AI CINEMA & CREATIVE ADS',
          projectTypeValue: 'AI Video',
          description:
            'Producción comercial cinematográfica asistida por IA que combina narrativa visual, motion graphics y dirección audaz de producto.',
          idealFor: 'Marcas ambiciosas y lanzamientos que buscan estética cinematográfica sin límites tradicionales.',
          services: [
            'Producción comercial con IA',
            'Publicidad cinematográfica de producto',
            'Dirección creativa',
            'Motion graphics',
            'Narrativa visual',
            'Conceptos de campaña de producto',
          ],
          deliverables: [
            'Pieza principal de campaña (16:9)',
            'Variaciones de entorno e iluminación con IA',
            'Paquete de títulos y transiciones en motion',
            'Adaptaciones cortas para despliegue multicanal',
          ],
        },
        {
          id: 'digital-experiences',
          num: '03',
          title: 'DIGITAL EXPERIENCES',
          projectTypeValue: 'Web Design',
          description:
            'Sitios web a medida, escenarios 3D interactivos y presentaciones digitales futuristas diseñadas para posicionar tu marca al más alto nivel.',
          idealFor: 'Startups tecnológicas, conceptos de lujo y marcas que necesitan una presencia web insignia.',
          services: [
            'Landing pages premium',
            'Diseño web creativo',
            'Experiencias 3D interactivas',
            'Experiencias WebGL',
            'Presentaciones digitales',
            'Experiencias inmersivas de marca',
          ],
          deliverables: [
            'Desarrollo web responsivo en React y TypeScript',
            'Escenario hero o de producto en 3D / WebGL',
            'Coreografía de scroll y microinteracciones GSAP',
            'Arquitectura bilingüe lista para SEO',
          ],
        },
        {
          id: 'white-label-partnership',
          num: '04',
          title: 'WHITE-LABEL PARTNERSHIP',
          projectTypeValue: 'Agency Partnership',
          description:
            'Soporte confiable detrás de escena en producción creativa, edición de video, contenido con IA y desarrollo digital bajo la marca de tu agencia.',
          idealFor: 'Agencias creativas, equipos de marketing y productoras que amplían su capacidad de ejecución.',
          services: [
            'Soporte de edición de video para agencias',
            'Producción de contenido con IA',
            'Publicidad creativa',
            'Motion graphics',
            'Diseño y producción digital',
            'Colaboración creativa continua',
          ],
          deliverables: [
            'Entregas finales limpias listas para tu cliente',
            'Entrega ordenada de proyectos y recursos',
            'Soporte flexible de campañas y desarrollo web',
            'Flujo externo alineado con confidencialidad NDA',
          ],
        },
      ],
    },
    process: {
      index: '05 / PROCESO',
      title: 'DE LA IDEA AL IMPACTO.',
      subtitle: 'Un flujo claro y estructurado para marcas internacionales y equipos creativos.',
      steps: [
        {
          num: '01',
          title: 'DESCUBRIMIENTO',
          description: 'Comprendemos tu marca, audiencia, objetivos y dirección creativa.',
        },
        {
          num: '02',
          title: 'CONCEPTO',
          description: 'Definimos el enfoque visual, la estrategia creativa y el plan de producción.',
        },
        {
          num: '03',
          title: 'CREACIÓN',
          description: 'Producimos, diseñamos, editamos, animamos o desarrollamos tu proyecto.',
        },
        {
          num: '04',
          title: 'ENTREGA',
          description:
            'Entregamos piezas finales pulidas, listas para publicar, presentar o desplegar.',
        },
      ],
    },
    lab: {
      index: '06 / DIGITAL LAB',
      title: 'I+D EXPERIMENTAL',
      subtitle:
        'Separado de los entregables comerciales, el Digital Lab es nuestro espacio para explorar shaders WebGL en tiempo real, pipelines visuales con IA y escultura 3D.',
      badge: 'EXPERIMENTO CREATIVO',
      enterUniverse: 'ENTRAR AL UNIVERSO DIGITAL →',
      enterUniverseDesc:
        'Explora nuestro museo arquitectónico 3D monumental con cada disciplina de VatiloZ en WebGL espacial.',
      items: [
        {
          id: 'lab-01',
          code: 'EXP // 01',
          title: 'MOTOR DE CROMO LÍQUIDO',
          discipline: 'WebGL2 y GLSL a medida',
          description:
            'Desplazamiento metálico procedural en tiempo real con reflejos PMREM de estudio y borde Fresnel en azul eléctrico.',
          stack: 'Three.js · React Three Fiber · GLSL',
        },
        {
          id: 'lab-02',
          code: 'EXP // 02',
          title: 'PIPELINE DE CINE SINTÉTICO',
          discipline: 'Dirección Visual con IA',
          description:
            'Flujos de consistencia de personajes, iluminación y movimiento de cámara combinando video generativo con acabado editorial.',
          stack: 'Video Generativo · Color Grading · Diseño Sonoro',
        },
        {
          id: 'lab-03',
          code: 'EXP // 03',
          title: 'SISTEMAS DE TIPOGRAFÍA CINÉTICA',
          discipline: 'Motion Procedural',
          description:
            'Sistemas tipográficos coreografiados con el scroll y shaders reactivos optimizados a 60fps en navegador.',
          stack: 'GSAP · ScrollTrigger · Canvas 2D',
        },
        {
          id: 'lab-04',
          code: 'EXP // 04',
          title: 'ESCENARIO ESPACIAL DE PRODUCTO',
          discipline: 'Concepto 3D / CGI',
          description:
            'Esquemas interactivos de iluminación oscura para lanzamientos de hardware futurista y productos digitales.',
          stack: 'Materiales PBR · HDRI Estudio · Post-Procesado',
        },
      ],
    },
    universe: {
      title: 'VATILOZ DIGITAL UNIVERSE',
      subtitle: 'PORTAFOLIO ARQUITECTÓNICO 3D MONUMENTAL',
      returnToStudio: '← VOLVER AL ESTUDIO',
      overview: 'VISTA GENERAL',
      skipIntro: 'OMITIR INTRO',
      exhibitLabel: 'EXHIBICIÓN',
      selectHint: 'Haz clic en cualquier plataforma flotante o usa la barra inferior para recorrer el museo.',
      openCase: 'VER CASO DE ESTUDIO',
      commission: 'INICIAR PROYECTO',
      prev: 'ANTERIOR',
      next: 'SIGUIENTE',
      webglUnavailable:
        'WebGL no está disponible en este dispositivo. Puedes explorar las 6 exhibiciones arquitectónicas desde aquí.',
    },
    about: {
      index: '07 / SOBRE VATILOZ',
      titleLine1: 'PENSAMOS DIFERENTE.',
      titleLine2: 'CREAMOS DIFERENTE.',
      p1: 'VatiloZ Creative Studio es un estudio creativo independiente especializado en narrativa visual, contenido generado con IA, motion design y experiencias digitales premium.',
      p2: 'Combinamos creatividad, tecnología y diseño para transformar ideas en experiencias visuales de alto impacto.',
      p3: 'Desde contenido comercial hasta mundos digitales experimentales, nuestro objetivo es crear piezas que hagan que las marcas sean imposibles de ignorar.',
      roleLabel: 'ESTRUCTURA',
      roleValue: 'Estudio independiente dirigido por un perfil creativo multidisciplinar',
      focusLabel: 'DISPONIBILIDAD',
      focusValue: 'Colaboración remota global — Español e Inglés',
    },
    agency: {
      index: '08 / AGENCIAS Y EQUIPOS',
      title: 'TU SOCIO CREATIVO DETRÁS DE ESCENA.',
      description:
        'VatiloZ colabora con agencias creativas, equipos de marketing y productoras que necesitan soporte externo confiable en edición de video, contenido con IA y producción digital. Apoyamos a tu equipo con producción flexible mientras tu agencia mantiene la relación directa con el cliente.',
      offers: [
        'Edición de video marca blanca',
        'Soporte de producción creativa',
        'Lotes de contenido en formato corto',
        'Producción de video con IA',
        'Motion design',
        'Activos para campañas',
        'Desarrollo web y landing pages',
      ],
      cta: 'COLABORAR JUNTOS',
    },
    trust: {
      index: '09 / PRINCIPIOS',
      title: 'LO QUE APORTAMOS A CADA PROYECTO.',
      pillars: [
        {
          num: '01',
          title: 'PENSAMIENTO CREATIVO',
          description: 'Enfoques visuales originales alineados con tu marca en lugar de plantillas repetidas.',
        },
        {
          num: '02',
          title: 'ATENCIÓN AL DETALLE',
          description: 'Precisión en ritmo, tipografía, iluminación, transiciones y adaptación en cada pantalla.',
        },
        {
          num: '03',
          title: 'PRODUCCIÓN MODERNA',
          description: 'Flujos asistidos por IA, 3D en tiempo real e ingeniería web moderna integrados.',
        },
        {
          num: '04',
          title: 'COMUNICACIÓN CLARA',
          description: 'Trato directo en español o inglés, hitos transparentes y entrega profesional.',
        },
      ],
    },
    faq: {
      index: '10 / PREGUNTAS FRECUENTES',
      title: 'PREGUNTAS FRECUENTES',
      subtitle:
        'Respuestas claras sobre cómo colaboramos a nivel internacional, nuestro proceso con IA y las condiciones de cada proyecto.',
      items: [
        {
          num: '01',
          tag: 'CLIENTES INTERNACIONALES',
          question: '¿Trabajáis con clientes internacionales?',
          answer:
            'Sí. VatiloZ Creative Studio trabaja de forma remota con marcas, fundadores y agencias de distintos países y zonas horarias.',
        },
        {
          num: '02',
          tag: 'IDIOMAS',
          question: '¿En qué idiomas podemos comunicarnos?',
          answer:
            'Tanto la comunicación como la dirección creativa y el seguimiento del proyecto están disponibles en inglés y en español.',
        },
        {
          num: '03',
          tag: 'PRODUCCIÓN CON IA',
          question: '¿Cómo funciona vuestro proceso de producción con inteligencia artificial?',
          answer:
            'Combinamos dirección creativa, herramientas de IA, edición humana, composición y acabado visual. La IA se utiliza como herramienta de producción dirigida por criterio humano, no como un proceso automático sin supervisión.',
        },
        {
          num: '04',
          tag: 'REVISIONES',
          question: '¿Se pueden solicitar modificaciones?',
          answer:
            'Sí. Las rondas de revisión y su alcance se acuerdan claramente antes de comenzar cada proyecto.',
        },
        {
          num: '05',
          tag: 'DERECHOS DEL CONTENIDO',
          question: '¿Quién tiene los derechos del contenido final?',
          answer:
            'Los derechos, licencias y condiciones de uso comercial del material final se establecen en el acuerdo de cada proyecto, respetando las condiciones aplicables de herramientas o recursos de terceros.',
        },
        {
          num: '06',
          tag: 'CONFIDENCIALIDAD',
          question: '¿Podéis trabajar bajo acuerdos de confidencialidad?',
          answer:
            'Sí. Podemos revisar y acordar un NDA cuando el proyecto, un lanzamiento privado o la colaboración con una agencia lo requiera.',
        },
        {
          num: '07',
          tag: 'MARCA BLANCA',
          question: '¿Ofrecéis servicios para otras agencias?',
          answer:
            'Sí. Ofrecemos colaboración white-label y soporte creativo confidencial en edición, contenido con IA, motion y web según las condiciones acordadas con tu agencia.',
        },
        {
          num: '08',
          tag: 'TIEMPOS DE PROYECTO',
          question: '¿Cuánto tiempo tarda un proyecto?',
          answer:
            'El tiempo depende de la complejidad, el alcance, los materiales disponibles y los ciclos de revisión. Al revisar tu brief definimos un calendario realista antes de empezar.',
        },
      ],
    },
    contact: {
      index: '10 / CONTACTO',
      title: 'TU PRÓXIMO PROYECTO EMPIEZA AQUÍ.',
      subtitle:
        'Ya sea que necesites un video de alto impacto, una campaña creativa o una experiencia digital premium, construyamos algo que haga destacar a tu marca.',
      ctaStart: 'INICIAR PROYECTO',
      ctaQuote: 'SOLICITAR COTIZACIÓN',
      directTitle: 'CANALES DIRECTOS',
      emailLabel: 'CORREO',
      instagramLabel: 'INSTAGRAM',
      youtubeLabel: 'YOUTUBE',
      tiktokLabel: 'TIKTOK',
      whatsappLabel: 'WHATSAPP',
      form: {
        name: 'Nombre *',
        namePlaceholder: 'Tu nombre completo',
        email: 'Correo electrónico *',
        emailPlaceholder: 'tu@marca.com',
        company: 'Empresa o Marca',
        companyPlaceholder: 'Estudio, marca o agencia',
        country: 'País',
        countryPlaceholder: 'España, México, EE. UU....',
        projectType: 'Tipo de proyecto *',
        budget: 'Rango de presupuesto (Opcional)',
        budgetOptional: 'Selecciona un rango opcional',
        website: 'Sitio web o Red social',
        websitePlaceholder: 'https://...',
        selectedSolutionLabel: 'SOLUCIÓN SELECCIONADA',
        description: 'Descripción del proyecto *',
        descriptionPlaceholder:
          'Cuéntanos sobre tu proyecto, objetivos, plazos y lo que quieres crear...',
        submit: 'ENVIAR SOLICITUD',
        submitting: 'ENVIANDO SOLICITUD...',
        mailtoFallback: 'ABRIR EN CORREO',
        successTitle: 'SOLICITUD ENVIADA',
        successMessage:
          'Gracias. Tu solicitud de proyecto se ha enviado correctamente. La revisaremos y responderemos pronto.',
        errorTitle: 'ERROR AL ENVIAR',
        errorNotConfigured:
          'El envío directo no está disponible en este momento. Por favor utiliza el botón "ABRIR EN CORREO" de abajo o escríbenos directamente.',
        errorNetwork:
          'No se pudo conectar con el servidor de envío. Inténtalo de nuevo o usa tu cliente de correo.',
        validationName: 'Por favor ingresa tu nombre.',
        validationEmail: 'Por favor ingresa un correo electrónico válido.',
        validationProjectType: 'Por favor selecciona un tipo de proyecto.',
        validationDescription: 'Por favor describe tu proyecto (mínimo 15 caracteres).',
        projectTypes: [
          { value: 'Video Editing', label: 'Edición de Video' },
          { value: 'AI Video', label: 'Video con IA' },
          { value: 'UGC / Social Ads', label: 'UGC / Anuncios Sociales' },
          { value: 'Motion Design', label: 'Motion Design' },
          { value: 'Web Design', label: 'Diseño Web' },
          { value: 'Landing Page', label: 'Landing Page' },
          { value: 'Web App', label: 'Aplicación Web' },
          { value: '3D / CGI', label: '3D / CGI' },
          { value: 'Digital Art', label: 'Arte Digital' },
          { value: 'Agency Partnership', label: 'Alianza con Agencia (Marca Blanca)' },
          { value: 'Other', label: 'Otro' },
        ],
      },
    },
    footer: {
      brandName: 'VATILOZ CREATIVE STUDIO',
      statement: 'Creamos experiencias visuales donde la creatividad se une con la tecnología.',
      backToTop: 'VOLVER ARRIBA ↑',
      exploreTitle: 'EXPLORAR',
      exploreLinks: {
        home: 'Inicio',
        services: 'Servicios',
        solutions: 'Soluciones',
        portfolio: 'Portafolio',
        universe: 'Digital Universe',
        faq: 'Preguntas frecuentes',
        contact: 'Contacto',
      },
      servicesTitle: 'SERVICIOS',
      servicesList: [
        'Producción de Cine y Video con IA',
        'Publicidad Creativa',
        '3D y CGI',
        'Diseño Web y Experiencias Interactivas',
        'Branding y Motion Graphics',
        'Contenido para Redes Sociales',
      ],
      connectTitle: 'CONECTAR',
      availabilityTitle: 'DISPONIBILIDAD GLOBAL',
      availabilityLines: [
        'COLABORACIÓN REMOTA GLOBAL',
        'INGLÉS / ESPAÑOL',
        'COBERTURA HORARIA EE. UU. Y EUROPA',
      ],
      legalTitle: 'LEGAL',
      privacy: 'Política de Privacidad',
      terms: 'Términos y Condiciones',
      legalPending: 'Documentación disponible en el acuerdo formal de cada proyecto.',
      rights: '© 2026 VATILOZ CREATIVE STUDIO. TODOS LOS DERECHOS RESERVADOS.',
      tagline: 'CINE IA · MOTION · WEBGL · ARTE 3D',
    },
  },
};
