import type { Dictionary } from "../types";

/**
 * English dictionary.
 *
 * Written as native editorial copy rather than a literal translation: the
 * French voice is direct and understated, and the English keeps that register.
 */

const en = {
  meta: {
    siteName: "Mattéo Padalino",
    title: "Mattéo Padalino — Digital solutions and automation consultant",
    titleTemplate: "%s — Mattéo Padalino",
    description:
      "Full-stack developer and digital solutions consultant. Designing SaaS products, integrations and process automation.",
    pages: {
      projects: {
        title: "Projects",
        description:
          "Case studies of SaaS products, platforms and visual experiments: Nashra, Siraj Orient, Ukhtakaful, Mathwa, GEO CINEMA and NEXUS.",
      },
      expertise: {
        title: "Expertise",
        description:
          "Digital product design, full-stack development, SaaS, automation, applied AI and creative direction. Discover the method and skills of Mattéo Padalino.",
      },
      about: {
        title: "About",
        description:
          "Full-stack developer and builder of digital systems. How I reason, what guides my decisions and the fields I keep exploring.",
      },
      contact: {
        title: "Contact",
        description:
          "A few questions are enough to start the conversation. Describe your project and get a first exchange shaped around your needs.",
      },
    },
  },

  a11y: {
    skipToContent: "Skip to content",
    mainNavigation: "Main navigation",
    languageSelector: "Choose a language",
    currentLanguage: "Current language",
  },

  nav: {
    home: "Home",
    projects: "Projects",
    expertise: "Expertise",
    about: "About",
    contact: "Contact",
    partners: "Partners",
  },

  loader: {
    loading: "Loading",
    fallback: "Portfolio",
    home: "Home",
    projects: "Projects",
    expertise: "Expertise",
    about: "About",
    contact: "Contact",
    partners: "Partners",
  },

  hero: {
    firstName: "Mattéo",
    lastName: "Padalino",
    role: ["Creative development.", "Digital engineering."],
    description: "Web applications, SaaS products and automated systems.",
    cta: "See my work",
    contact: "Let’s talk about your project",
  },

  manifesto: {
    words: ["Imagine", "Design", "Build"],
    copy:
      "From the idea to real use. I connect design, development and automation to build solutions that make sense.",
  },

  studio: {
    playground: {
      title: "Playground",
      lead: "Several disciplines, one tool: code.",
      domainsLabel: "Fields explored",
    },
    domains: {
      web: {
        label: "Web development",
        description: "From the interface to the server architecture, everything is designed as one coherent system.",
      },
      ai: {
        label: "Artificial intelligence",
        description:
          "Exploring what AI makes possible and bringing its tools in when they add concrete value.",
      },
      automation: {
        label: "Automation",
        description: "Connecting tools, orchestrating flows and taking the weight out of repetitive work.",
      },
      motion: {
        label: "Motion design",
        description: "Giving information its rhythm and putting code at the service of movement.",
      },
      three: {
        label: "3D & WebGL",
        description: "Experimenting with volume, light and materials generated in real time.",
      },
      saas: {
        label: "SaaS products",
        description: "Building products that bring interface, business logic and deployment together.",
      },
    },
    process: {
      title: ["From concept", "to reality"],
      steps: [
        { title: "Idea", body: "Understanding the need and setting a clear direction." },
        { title: "Architecture", body: "Structuring the data, the interfaces and the flows." },
        { title: "Development", body: "Building, experimenting and validating the interactions." },
        { title: "Production", body: "Deploying, testing and keeping the system maintainable." },
      ],
    },
    lab: {
      title: "Laboratory",
      lead: "Code as raw material. Visual experiments generated in real time.",
      label: "Visual experiments",
      experiments: [
        { title: "Matter", detail: "Reflections and distortions across a digital surface" },
        { title: "Field", detail: "Fractal noise mapping and contour lines" },
        { title: "Signal", detail: "Optical interference and chromatic pulses" },
      ],
    },
    invitation: {
      label: "Contact",
      title: ["What if we", "built", "something", "together?"],
      cta: "Let’s talk about your project",
    },
  },

  expertise: {
    hero: {
      eyebrow: "Expertise · Creative development & digital engineering",
      title: ["FROM CONCEPT", "TO SYSTEM"],
      lead: "I design digital products end to end. From the first question through to the experience, the architecture and the release.",
      link: "Explore my expertise",
      layers: {
        data: "Data / states",
        logic: "Logic / services",
        surface: "Interface / experience",
      },
      caption: "A visible interface, a system designed as a whole.",
      footerLeft: "Design — build — evolve",
      footerRight: "Scroll",
    },
    domainsSection: {
      title: ["MORE THAN ONE", "SKILL"],
      lead: "The fields I connect to turn a need into a real product. Select a field to explore its role.",
      label: "Fields of expertise",
      previewAlt: "Preview of the project",
      caseAria: "Open the case study",
    },
    domains: [
      {
        label: "Product design",
        title: "The problem before the interface.",
        lead: "A product starts with a question: what is the user actually trying to do?",
        detail:
          "I turn real usage, constraints and goals into concrete journeys. Every screen has to earn its place, every action has to be understandable.",
        skills: ["Functional scoping", "Information architecture", "User journeys", "Interface design"],
        evidence: "Making the search for housing in Medina more direct, with listings and a WhatsApp contact.",
      },
      {
        label: "Full-stack engineering",
        title: "An interface is only the surface.",
        lead: "I build the foundations that let a product keep working beyond its first version.",
        detail:
          "Data modelling, business logic, authentication, integrations and deployment. I tie technical decisions back to what the user needs, without making the system more complex than it has to be.",
        skills: ["Next.js · React · TypeScript", "Supabase · PostgreSQL", "Authentication and access", "API · Webhooks · Vercel"],
        evidence: "Connecting booking, payment, tracking and handover within a single shipping journey.",
      },
      {
        label: "SaaS products",
        title: "Think in products, not features.",
        lead: "A SaaS has to stay coherent from sign-up through to everyday use.",
        detail:
          "I structure workspaces, roles, plans, subscription mechanics and control screens. The goal is a product that is usable and able to grow, not a pile of functions.",
        skills: ["Multi-user systems", "Subscriptions and access", "Stripe · Workspaces", "Application distribution"],
        evidence: "Turning repetitive Telegram posting into a product built around campaigns.",
      },
      {
        label: "Automation & integrations",
        title: "Remove the work, not the control.",
        lead: "Automating repetitive actions while keeping the user able to see and steer what happens.",
        detail:
          "I break processes into explicit steps: triggers, rules, states, services and feedback. I favour flows that are understandable, observable and easy to evolve.",
        skills: ["API · Webhooks", "n8n · Workflows", "Scheduling and triggers", "Syncing and state tracking"],
        evidence: "Separating a post, its target groups and its publishing schedule.",
      },
      {
        "label": "Applied AI & MCP",
        "title": "Agents built around business needs.",
        "lead": "Connect AI models to business data and tools while retaining control over actions.",
        "detail": "I design agents that discover MCP tools, read structured data and make their calls observable. Permissions and human approval govern proposed actions.",
        "skills": [
          "Python · FastAPI",
          "Model Context Protocol",
          "Ollama · Tool calling",
          "RBAC · Audit · SSE"
        ],
        "evidence": "NEXUS — a local agent connected to PostgreSQL through MCP, with an audit log and human approval."
      },
      {
        label: "Creative direction & motion",
        title: "An experience with a character of its own.",
        lead: "I use movement, typography and 3D to give an idea a presence of its own.",
        detail:
          "I compose transitions and interactions as narration: guiding attention, revealing complexity at the right moment and building a visual world that fits the product.",
        skills: ["GSAP · ScrollTrigger", "Three.js · WebGL", "Remotion · Blender", "Motion design · Shaders"],
        evidence:
          "Exploring a geographic narrative through a city in 3D, a camera move and an analogue aesthetic.",
      },
    ],
    systemSection: {
      title: ["BEHIND", "THE INTERFACE"],
      lead: "A product is a chain of states, rules and decisions. Explore the logic behind three real journeys.",
      selectorLabel: "Choose a journey",
      stepsLabel: "Journey steps",
      play: "Animate the flow",
      replay: "Replay the flow",
      idle: "Interactive visualisation of the journey.",
      complete: "Full journey — from the first action to the user’s feedback.",
      stepStatus: "Step {current} of {total} — {name}",
    },
    flows: [
      {
        label: "Publishing",
        title: "A post becomes a campaign.",
        intro:
          "Content and destinations stay independent: changing one does not mean rebuilding every publication.",
        steps: [
          { name: "Compose", type: "Input", body: "Content to publish is kept as a reusable object." },
          { name: "Configure", type: "Rules", body: "Groups, cadence and date define a campaign." },
          { name: "Schedule", type: "Processing", body: "The system organises the tasks according to the publishing rules." },
          { name: "Track", type: "Feedback", body: "The user finds the states and the history of each publication." },
        ],
      },
      {
        label: "Booking",
        title: "A booking becomes a traceable shipment.",
        intro: "Booking, payment and tracking share one reference that keeps the journey legible.",
        steps: [
          { name: "Select", type: "Input", body: "The departure and the desired weight define the booking." },
          { name: "Pay", type: "Transaction", body: "The Stripe payment confirms the order and updates its state." },
          { name: "Identify", type: "Data", body: "A tracking reference and a QR code tie the order to the shipment." },
          { name: "Track", type: "Feedback", body: "Delivery states give visibility over the journey." },
        ],
      },
      {
        label: "Content access",
        title: "A purchase becomes organised access.",
        intro: "The catalogue, the order and the access rights are treated as distinct but connected systems.",
        steps: [
          { name: "Discover", type: "Input", body: "Courses and resources are organised in a catalogue." },
          { name: "Order", type: "Transaction", body: "The cart and the payment make the purchase concrete." },
          { name: "Authorise", type: "Rights", body: "Access rights link the purchased content to its owner." },
          { name: "Consult", type: "Feedback", body: "The member area opens up the content that is available." },
        ],
      },
    ],
    methodSection: {
      title: ["MY WORKING", "PRINCIPLES"],
      lead: "A technology can change. The reasons for building stay the same.",
    },
    principles: [
      {
        title: "Understand before building",
        body: "Map real usage, identify the actual problem and define what the product has to make possible. The technical choice comes after.",
        output: "Scoping · journeys · priorities",
      },
      {
        title: "Make complexity legible",
        body: "Separate responsibilities, data and decisions. Give states and errors a structure instead of hiding the complexity away.",
        output: "Architecture · models · rules",
      },
      {
        title: "Create a coherent experience",
        body: "Design the interface as a shared language: navigation, typography, interactions, feedback, behaviour on mobile.",
        output: "Interface · motion · accessibility",
      },
      {
        title: "Build for what comes next",
        body: "Think about integrations, changes and deployment from the start. Make change possible without rebuilding everything.",
        output: "Delivery · documentation · evolution",
      },
    ],
    toolkit: {
      title: ["THE TOOLS.", "NOT THE LIMIT"],
      lead: "I choose technologies according to the product, its constraints and where it is going.",
      items: [
        { term: "Web applications", value: "Next.js · React · TypeScript · Tailwind CSS" },
        { term: "Data & services", value: "Supabase · PostgreSQL · REST API · Webhooks" },
        { term: "Products & payment", value: "Stripe · Authentication · Desktop distribution" },
        { term: "Automation", value: "n8n · Scheduling · Service integrations" },
        { term: "Applied AI", value: "Python · MCP · FastAPI · Ollama · SSE" },
        { term: "Motion & 3D", value: "GSAP · Three.js · Remotion · Blender" },
      ],
    },
    final: {
      lead: "An idea, a need, a system to take further?",
      title: ["LET’S BUILD", "WHAT’S NEXT"],
      secondary: "See the case studies",
      primary: "Let’s talk about the project",
    },
  },

  about: {
    hero: {
      metaLeft: "Portrait / 01",
      metaRight: "Independent by nature · Digital & creation",
      kicker: "About / Mattéo Padalino",
      title: ["Understand.", "Build."],
      role: ["Full-stack developer.", "Builder of digital systems."],
      lead: "What interests me is what sits behind interfaces: the logic, the real usage and the ideas a product grows from.",
      link: "Step into my world",
      footerLeft: "Development · Automation · Image",
      footerRight: "Scroll",
    },
    vision: {
      kicker: "02 / Vision",
      title: ["Technology", "is not", "an end."],
      body: [
        "What drives me is the moment an abstract idea turns into something real. A tool that makes a day simpler, a system that makes a process more dependable, an image that lets you understand things differently.",
        "I have no interest in setting engineering against creation. Technical rigour gives imagination room to move. And a visual sensibility gives the technique its meaning.",
      ],
    },
    path: {
      kicker: "03 / Path — no artificial timeline",
      title: ["Learn.", "Connect.", "Create."],
      cards: [
        {
          title: "From code to product",
          body: "Full-stack development pushed me to think past the interface: data, business logic, access and user experience.",
        },
        {
          title: "From product to system",
          body: "With Nashra and Siraj Orient, I became interested in how several services can form one coherent journey.",
        },
        {
          title: "From system to image",
          body: "Remotion and Blender open another field to experiment in: writing movement, composing volumes and telling a story through image.",
        },
      ],
    },
    reasoning: {
      kicker: "04 / Anatomy of an idea",
      title: ["How", "I", "reason."],
      stepsLabel: "Steps of the reasoning",
      stepIndicator: "STEP {current} / {total}",
      chapters: [
        {
          title: "Observe",
          question: "What could work better?",
          body: "I start from real usage and friction. Before choosing a technology, I try to understand what makes a task hard, repetitive or needlessly complex.",
          example: "Nashra — rethinking how content is published on Telegram.",
        },
        {
          title: "Break down",
          question: "What is the problem actually made of?",
          body: "I separate responsibilities, data and interactions. An idea becomes a set of decisions I can explain, test and challenge.",
          example: "Siraj Orient — connecting booking, payment and tracking.",
        },
        {
          title: "Build",
          question: "How do I make this idea tangible?",
          body: "I move from reasoning to an interface, then to a working system. I would rather confront an idea with real use early than leave it as a concept.",
          example: "Mathwa — making the search for housing more direct.",
        },
        {
          title: "Refine",
          question: "What can still be removed or improved?",
          body: "I come back to the details, the transitions and the legibility. Finishing is not about adding more, it is about finding what makes the whole hold together.",
          example: "GEO CINEMA — working on movement, light and rhythm.",
        },
      ],
    },
    values: {
      kicker: "05 / Convictions",
      title: ["What guides", "my decisions."],
      items: [
        {
          title: "Autonomy",
          body: "Understanding the tools I use rather than depending blindly on their abstractions.",
        },
        { title: "Rigour", body: "Giving as much attention to what stays hidden as to what shows up on screen." },
        { title: "Curiosity", body: "Exploring different disciplines and looking for the links between them." },
        { title: "Clarity", body: "Keeping a complex idea understandable for the person who has to use it." },
      ],
    },
    lab: {
      kicker: "06 / Personal laboratory",
      title: ["Another look", "at", "the real."],
      visuals: [
        { name: "GEO CINEMA", description: "Geography, volumes, light and narration." },
        { name: "KODACHROME", description: "Analogue texture, composition and movement." },
      ],
      link: "Explore the project",
    },
    curiosity: {
      kicker: "07 / Beyond the code",
      title: ["Staying", "curious."],
      body: [
        "I am as interested in how a city organises itself as in how a piece of software works. Artificial intelligence, cartography, cinema and digital systems are all ways of exploring the world.",
        "I like learning by making. A project becomes a chance to discover a new tool, question a habit or push an idea further.",
      ],
    },
    ambition: {
      kicker: "08 / Horizon",
      title: ["Build", "what", "lasts."],
      body: "My ambition is to develop products that are useful, self-sufficient and carefully made, while continuing to explore the edges between engineering and creation.",
    },
    end: {
      kicker: "09 / What’s next",
      title: ["An idea.", "A conversation."],
      primary: "Let’s talk",
      secondary: "Discover my expertise",
    },
  },

  projects: {
    gallery: {
      title: "PROJECTS",
      lead: "Every project tells a way of thinking, searching and building.",
      metaLeft: "Products & experiments",
      metaRight: "{count} case studies",
      ariaLabel: "Case studies",
      cardOpen: "Open the project",
      endTitle: ["The next", "project"],
      endMark: "?",
      endCta: "Let’s talk",
    },
    story: {
      back: "All projects",
      watchVideo: "Watch the video",
      challengeMeta: "The starting point",
      challengeTitle: ["Understand before", "building"],
      decisionsMeta: "Design decisions",
      decisionsTitle: "Inside my head",
      diagramLabel: "System logic",
      decisionSelect: "Decision {index}",
      flowTitle: ["Designing", "the journey"],
      flowLead: "The essential steps, from the first gesture through to the result.",
      flowLabel: "Journey steps",
      mediaLabel: "Project media",
      renderCaption: "Original render · {title}",
      outcomeMeta: "What I built",
      outcomeTitle: ["From concept", "to reality"],
      stackLabel: "Technologies and tools",
      visitSite: "Visit the site",
      lessonMeta: "What this project says about me",
      nextMeta: "Next project",
      notFound: "Project not found",
    },
  },

  cases: {
    nexus: {
      "title": "NEXUS",
      "kind": "Applied AI · Business Intelligence",
      "headline": "Agents connected to data. Decisions kept under control.",
      "summary": "A business intelligence platform connecting a local AI model to financial data through the Model Context Protocol (MCP).",
      "imageAlt": "NEXUS — financial dashboard powered by PostgreSQL and MCP",
      "videoTitle": "",
      "secondaryAlt": "",
      "challenge": "A conversational model does not inherently know a company's invoices, expenses or collections. The challenge is giving it structured access to business data without granting irreversible actions or treating its conclusions as verified facts.",
      "intention": "I built a working end-to-end prototype: a Python MCP server, a FastAPI orchestration service and a Next.js control interface. Financial data is synthetic and commercial actions are simulated; local model inference and MCP calls actually run.",
      "stack": [
        "Python",
        "MCP",
        "FastAPI",
        "PostgreSQL",
        "SQLAlchemy",
        "Docker",
        "Ollama",
        "Qwen3 8B",
        "Next.js",
        "TypeScript",
        "SSE",
        "JWT / RBAC"
      ],
      "decisions": [
        {
          "question": "How can a model access business data?",
          "response": "Expose explicit MCP capabilities.",
          "detail": "The Python server exposes 10 read-only tools, 4 resources and 4 prompts. Schemas define the expected inputs; financial queries use SQLAlchemy and PostgreSQL rather than free-form SQL generated by the model.",
          "nodes": [
            "FastAPI agent",
            "MCP server · Python",
            "PostgreSQL"
          ]
        },
        {
          "question": "How can agent execution be inspected?",
          "response": "Make each call observable.",
          "detail": "Qwen3 8B runs locally through Ollama and selects available tools. The agent retrieves their results and streams events over SSE. Runs, tool calls and conversations are persisted so answers can be checked.",
          "nodes": [
            "Qwen3 · Ollama",
            "MCP calls",
            "SSE trace · Audit"
          ]
        },
        {
          "question": "How can actions remain under control?",
          "response": "Separate proposal, decision and execution.",
          "detail": "Viewer, analyst and admin roles determine access. A proposed action waits for an explicit administrator decision before simulated execution; decisions and results are recorded. No external payment or message is sent.",
          "nodes": [
            "Proposal",
            "Human approval",
            "Simulated execution"
          ]
        }
      ],
      "flow": [
        {
          "label": "Ask",
          "description": "The user asks a financial question in the Next.js interface."
        },
        {
          "label": "Discover",
          "description": "The FastAPI agent discovers MCP tools and provides their schemas to the local model."
        },
        {
          "label": "Analyse",
          "description": "Tools query PostgreSQL; the model synthesises results that must be checked against source data."
        },
        {
          "label": "Review",
          "description": "The answer and its trace are stored; a proposed action can be submitted for human approval."
        }
      ],
      "outcome": "A working prototype with a financial dashboard, a local conversational agent, an MCP explorer, an approval centre and an audit log. Integration tests covered MCP discovery, data access, conversation continuity, permissions and the approval lifecycle.",
      "lesson": "Connecting AI to data is not enough. We also need to explain what it accessed, verify its claims and control what it is allowed to do.",
      "screenshots": [
        "Intelligence — agent interface and execution state",
        "MCP Explorer — 10 tools, 4 resources and 4 prompts",
        "Approval Center — human decisions and simulated actions",
        "Agent Audit — execution history and traceability"
      ]
    },
    nashra: {
      title: "Nashra",
      kind: "SaaS · Automation",
      headline: "Post less. Reach further.",
      summary: "A workspace that turns repetitive Telegram posting into organised campaigns.",
      imageAlt: "Screenshot of the Nashra home page",
      videoTitle: "Nashra walkthrough",
      secondaryAlt: "",
      challenge:
        "Posting the same announcement across different groups, at different times, costs time and attention. The problem is not only the number of clicks: you need to be able to plan ahead, change things and keep track of what has gone out.",
      intention:
        "I started from the user’s everyday work, not from a feature list. My aim was to give them a place to steer from, rather than a button that sends messages.",
      stack: ["Next.js", "TypeScript", "Telegram", "Desktop distribution"],
      decisions: [
        {
          question: "How do you turn a post into a campaign?",
          response: "Separate the content from its delivery.",
          detail:
            "A post becomes a reusable object; the group selection and the schedule then define the campaign. That separation removes the need to recreate content for every publication.",
          nodes: ["Post", "Campaign", "Groups"],
        },
        {
          question: "How do you stay in charge of the automation?",
          response: "Make every step visible.",
          detail:
            "Schedules, intervals and history make it clear what is meant to happen. Automation has to stay legible and respect the platform’s rules.",
          nodes: ["Schedule", "Delivery", "History"],
        },
        {
          question: "How do you make it a lasting product?",
          response: "Think about access, limits and distribution.",
          detail:
            "I worked on the sign-up journey, the distinction between plans and how the app is distributed. A SaaS needs a coherent experience beyond its core feature.",
          nodes: ["Account", "Plan", "Application"],
        },
      ],
      flow: [
        { label: "Compose", description: "Write and keep a post." },
        { label: "Select", description: "Choose the groups it goes to." },
        { label: "Schedule", description: "Set a date or a repetition." },
        { label: "Track", description: "Find the campaigns and their history." },
      ],
      outcome:
        "A product organised around posts, groups, campaigns and history. The work on Nashra also extends to how it is sold and distributed.",
      lesson:
        "For me, automating is not about taking control away from the user. It is about giving them time back while leaving them in charge of their work.",
    },
    "siraj-orient": {
      title: "Siraj Orient",
      kind: "Platform · Logistics",
      headline: "Connecting digital to a real journey.",
      summary:
        "A platform for booking transport capacity between travellers and senders, with payment, tracking and handover.",
      imageAlt: "Screenshot of the Siraj Orient home page",
      videoTitle: "",
      secondaryAlt: "",
      challenge:
        "A route and a number of available kilos are not enough to make a transport service. You have to organise availability, payment, status changes and the physical handover without ever losing track of the order.",
      intention:
        "I approached Siraj Orient as an operational system. Every event on the customer side needs an understandable counterpart on the admin side, tied to the parcel’s real journey.",
      stack: ["Next.js", "Supabase", "Stripe", "QR", "Mapping"],
      decisions: [
        {
          question: "How do you tie capacity to a booking?",
          response: "Build around the flight and the order.",
          detail:
            "Departures and their availability feed the booking journey. Payment is not an isolated action: it has to match a coherent order and state.",
          nodes: ["Departure", "Booking", "Payment"],
        },
        {
          question: "How do you ease the handover without multiplying accounts?",
          response: "Create a dedicated QR journey.",
          detail:
            "The QR code is how you retrieve the handover voucher. Scanning alone does not confirm the operation: the server checks the conditions and whether the voucher has been used. A separate public tracking view limits what is exposed.",
          nodes: ["Voucher", "Verification", "Confirmation"],
        },
        {
          question: "How do you prepare for real operations?",
          response: "Handle the edge cases before widening the service.",
          detail:
            "The improvements went into Supabase permissions, the consistency of Stripe confirmations, the admin interfaces, public tracking and the landing pages for search.",
          nodes: ["Access rules", "States", "Administration"],
        },
      ],
      flow: [
        { label: "Choose", description: "Find a departure and available capacity." },
        { label: "Book", description: "Create the order and confirm the payment." },
        { label: "Hand over", description: "Present the QR code at the agreed time." },
        { label: "Track", description: "Check the transport information." },
      ],
      outcome:
        "Distinct journeys for departures, the order, payment, administration and tracking, all tied back to one operational model.",
      lesson:
        "A good digital product has to account for what happens after the screen. I design interactions with their consequences in the real world in mind.",
    },
    ukhtakaful: {
      title: "Ukhtakaful",
      kind: "E-commerce · Knowledge sharing",
      headline: "From knowledge to experience.",
      summary:
        "A platform for courses, resources and books that makes content easy to share and its access easy to manage.",
      imageAlt: "Screenshot of the Ukhtakaful home page",
      videoTitle: "",
      secondaryAlt: "Visual from the Poser Bébé course",
      challenge:
        "A consulting and teaching practice evolves: one-to-one support becomes audio content, then courses, then a catalogue and a resource library. The site has to follow that evolution without forcing its creator to start over.",
      intention:
        "I wanted to build a self-sufficient working tool rather than a showcase. Presenting the content, buying it and accessing it had to feel like one single experience.",
      stack: ["Next.js", "Supabase", "Stripe", "GSAP", "SEO"],
      decisions: [
        {
          question: "How do you make expertise accessible?",
          response: "Structure the knowledge into content.",
          detail:
            "Courses, their modules, the resources and the blog each have a role. The catalogue helps you choose; the member area helps you find and work through what you bought.",
          nodes: ["Resource", "Course", "Module"],
        },
        {
          question: "How do you avoid a fragmented experience?",
          response: "Tie the payment to the access right.",
          detail:
            "The work covered creating the payment, confirming it, granting access to courses and handling refunds. Private files and rights are handled separately from the interface itself.",
          nodes: ["Stripe", "Access right", "Content"],
        },
        {
          question: "How do you support a growing practice?",
          response: "Turn the catalogue into an editorial system.",
          detail:
            "Adding the blog, the resources and the maktaba extends the platform beyond its first set of courses. The journeys and search visibility were adapted step by step.",
          nodes: ["Blog", "Catalogue", "Member area"],
        },
      ],
      flow: [
        { label: "Discover", description: "Explore the subjects and resources." },
        { label: "Choose", description: "Find the right course or book." },
        { label: "Buy", description: "Go through the cart and the payment." },
        { label: "Access", description: "Find the content in your account." },
      ],
      outcome:
        "A space that combines editorial content, a catalogue, a sales journey and a member area. The technical work makes that base able to grow.",
      lesson:
        "Technology has to serve the person using it and the person working behind it. I think as much about the business’s autonomy as about its customers’ experience.",
    },
    mathwa: {
      title: "Mathwa",
      kind: "Real estate · Multilingual",
      headline: "Making a city legible.",
      summary:
        "A real-estate project dedicated to long-term rentals in Medina, built around listings, neighbourhoods and the map.",
      imageAlt: "Screenshot of the Mathwa home page",
      videoTitle: "",
      secondaryAlt: "",
      challenge:
        "Looking for a home in a city you barely know, sometimes in a language you do not speak, means understanding far more than a price and a few photos. The neighbourhood and the location are part of the decision.",
      intention:
        "My approach was to bring geographic information, the listings and the search journey closer together, in an interface able to adapt to several audiences.",
      stack: ["Next.js", "Supabase", "Leaflet", "next-intl", "Capacitor"],
      decisions: [
        {
          question: "How do you go beyond a plain list of listings?",
          response: "Make location a search tool.",
          detail:
            "Presenting listings both as a list and on a map, alongside neighbourhood pages, brings each home closer to its geographic context.",
          nodes: ["Neighbourhood", "Map", "Listing"],
        },
        {
          question: "How do you welcome several languages?",
          response: "Design internationalisation into the structure.",
          detail:
            "Localised routes and translations are kept separate from the rendering; Arabic also calls for right-to-left reading. French, English and Russian complete the planned languages.",
          nodes: ["Language", "Translations", "Direction"],
        },
        {
          question: "How do you connect search to work on the ground?",
          response: "Plan for a publishing and follow-up tool.",
          detail:
            "The admin, listing and lead routes extend the public search. The project also includes mobile application work with Capacitor.",
          nodes: ["Listing", "Lead", "Management"],
        },
      ],
      flow: [
        { label: "Explore", description: "Discover the districts." },
        { label: "Compare", description: "Move between map and list." },
        { label: "Consult", description: "Open a listing in detail." },
        { label: "Contact", description: "Carry on with the move." },
      ],
      outcome:
        "A multilingual base that brings together listings, neighbourhoods, map-based search and the management tools.",
      lesson:
        "Starting from the user’s real situation changes the way you design an interface entirely. What I look for is making a complex decision clearer.",
    },
    "geo-cinema": {
      title: "GEO CINEMA",
      kind: "Laboratory · 3D motion",
      headline: "Data becomes an image.",
      summary: "A documentary experiment where cartography, 3D and generative editing meet.",
      imageAlt: "4K render of the GEO CINEMA 3D map",
      videoTitle: "KODACHROME — Chapter II: Al Khalidiyah",
      secondaryAlt: "Visual from the KODACHROME documentary preset",
      challenge:
        "A map can inform without telling a story. To make the way Medina is organised understandable, I had to build a visual language able to guide the eye and turn geography into a documentary sequence.",
      intention:
        "I experimented with a chain running from map data through Blender models to Remotion sequences. The aim was to use code as a directing tool, not only as a web technique.",
      stack: ["OpenStreetMap", "Blender", "Remotion", "TypeScript", "Motion design"],
      decisions: [
        {
          question: "How do you build a space you can read?",
          response: "Simplify the geography without losing its structure.",
          detail:
            "Buildings and roads make up the scene; the visual hierarchy guides the eye. Details that pull attention away from the narrative are cut back.",
          nodes: ["Map", "Volumes", "Composition"],
        },
        {
          question: "How do you give a map a character?",
          response: "Treat movement, light and material together.",
          detail:
            "The tests favoured light volumes, a dark background, a touch of colour and analogue grain. Animated shots and routes help tell the space.",
          nodes: ["Camera", "Light", "Texture"],
        },
        {
          question: "How do you reuse a documentary style?",
          response: "Think in presets and sequences.",
          detail:
            "Remotion makes it possible to compose chapters and parametric animations; the KODACHROME experiments explore titles, texture and documentary staging.",
          nodes: ["Preset", "Composition", "Render"],
        },
      ],
      flow: [
        { label: "Collect", description: "Gather the geographic data." },
        { label: "Model", description: "Build the scene in Blender." },
        { label: "Animate", description: "Compose the movements and the titles." },
        { label: "Render", description: "Export a documentary sequence." },
      ],
      outcome:
        "Experimental renders and presets connecting geography, 3D, graphic design and generative animation. The laboratory stays a place to explore.",
      lesson:
        "I like working at the border between software and visual creation. A piece of data, a function or a model can become the raw material of a story.",
    },
  },

  contact: {
    metaLeft: "Contact / Interactive brief",
    metaRight: "01 — First exchange",
    title: ["Let’s build", "something", "together."],
    lead: "An idea, a problem to solve, a product to imagine. A few questions are enough to start the conversation.",
    formLabel: "Project questionnaire",
    projectMeta: "Your project",
    progressLabel: "Progress",
    completed: "{completed} / 06 answered",
    stepsLabel: "Questionnaire steps",
    stepAria: "Step {index}: {title}",
    questionLabel: "QUESTION / {index}",
    previous: "Previous",
    next: "Continue",
    reveal: "See my message",
    fields: {
      name: "Full name",
      namePlaceholder: "Your name",
      company: "Company (optional)",
      companyPlaceholder: "Your company",
      description: "Description",
      descriptionPlaceholder: "I’d like to build…",
    },
    questions: [
      { title: "Let’s get acquainted.", hint: "Who do I have the pleasure of speaking with?" },
      { title: "What would you like to build?", hint: "Pick the kind of project that matches yours." },
      { title: "Where are you right now?", hint: "Every project has its own starting point." },
      { title: "What is your budget?", hint: "A rough estimate is enough to guide our exchange." },
      { title: "What is your timeline?", hint: "Let me know your ideal timing." },
      {
        title: "Tell me about your project.",
        hint: "Goals, features, references: every detail helps.",
      },
    ],
    choices: {
      project: {
        showcase: "Showcase website",
        ecommerce: "E-commerce",
        saas: "SaaS",
        webapp: "Web application",
        automation: "Automation",
        ai: "Artificial intelligence",
        other: "Something else",
      },
      stage: {
        idea: "An idea",
        defined: "A defined project",
        existing: "An existing product",
        redesign: "A redesign",
      },
      budget: {
        under500: "Under €500",
        from500: "€500 – €1,500",
        from1500: "€1,500 – €5,000",
        over5000: "Over €5,000",
        open: "To define together",
      },
      timing: {
        asap: "As soon as possible",
        month: "Within a month",
        quarter: "In 2 to 3 months",
        flexible: "Flexible",
      },
    },
    preview: {
      live: "Live preview",
      channel: "WhatsApp",
      title: "Your brief",
      copy: "Copy the message",
      send: "Send on WhatsApp",
      ready: "WhatsApp will open with your message. You can read it over before sending.",
      incomplete: "Complete the six steps to send your brief.",
      copied: "Message copied.",
      copyFailed: "Select the preview text to copy it.",
    },
    footer: {
      label: "Contact",
      direct: "Write directly on WhatsApp",
    },
    message: {
      greeting: "Hello Mattéo,",
      intro: "I’m getting in touch about {project}{company}.",
      company: " for {name}",
      projectFallback: "a project I’d like to bring to life",
      project: {
        showcase: "building a showcase website",
        ecommerce: "an online store project",
        saas: "developing a SaaS solution",
        webapp: "building a web application",
        automation: "an automation project",
        ai: "a project involving artificial intelligence",
        other: "a digital project",
      },
      stage: {
        idea: "My project is still at the idea stage and I’d like to talk it through with you to give it shape.",
        defined: "I’ve already outlined the project and I’d like to discuss how to build it.",
        existing: "I already have a product and I’d like to look at how it could evolve with you.",
        redesign: "I’d like to rethink an existing solution and discuss the improvements with you.",
      },
      budget: {
        under500: "My budget is under €500.",
        from500: "My indicative budget is between €500 and €1,500.",
        from1500: "My indicative budget is between €1,500 and €5,000.",
        over5000: "I’m planning a budget above €5,000.",
        open: "On the budget, I’d rather define it with you according to what the project needs.",
      },
      timing: {
        asap: "I’d like to move forward on this as soon as possible.",
        month: "Ideally, I’d like to get this project going within the next month.",
        quarter: "Ideally, I’d like to get this project going within the next two to three months.",
        flexible: "I’m flexible on timing and open to a schedule that suits the project.",
      },
      details: "Here are a few details about my project:\n{description}",
      availability: "Would you be available for a conversation about it?",
      closing: "Looking forward to speaking with you.",
    },
  },

  notFound: {
    code: "404",
    title: ["Page", "not found."],
    lead: "This address does not match any page on the site. It may have changed, or the link may be incomplete.",
    home: "Back to home",
    projects: "See the projects",
  },
} satisfies Dictionary;

export default en;
