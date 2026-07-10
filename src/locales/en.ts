const en = {
  siteTitle: 'Portfolio',
  navigation: {
    '/': 'Home',
    '/projects': 'Portfolio',
    '/about': 'About',
    '/skills': 'Skills',
    '/#contact': 'Contact',
  },
  home: {
    heroSubtitle: 'Kasetsart Sriracha University , Computer Engineering',
    heroTitlePrefix: 'Hello, My name is',
    heroTitleHighlight: ' Supawit Hirunchai',
    heroParagraph:
      'This website was developed as a portfolio to showcase my projects, experience, and software development , Full Stack , Frontend skills',
    ctaPrimary: 'View Projects',
    ctaSecondary: 'Visit GitHub',
    techStackLabel: 'Tools and technologies I use regularly',
  },
  projects: {
    featuredTitle: 'Featured Portfolio Items',
    allTitle: 'All Projects',
    featuredDescription: 'A collection of projects developed during my university studies and internship, driven by a passion for Front-end and Web Application development. I focus strongly on creating exceptional user experiences (UX/UI). These works reflect the practical application of my skills, ranging from prototype design to Web and Mobile App development, as I continuously expand my expertise to become a Full-Stack Developer.',
    viewAll: 'View all portfolio items',
    noProjects: 'No projects in this category',
  },
  contact: {
    title: 'Ready to Build Success Together',
    description: 'I am ready to bring my skills, experience, and dedication to create valuable work that meets your organization\'s goals. If you are looking for a developer who is eager to learn and grow with your team, please contact me to discuss potential opportunities.',
    copyEmail: 'Copy Email',
    copied: 'Copied!',
    githubDesc: 'View Open Source Projects',
    visitProfile: 'Visit Profile',
    copyPhone: 'Copy Phone',
    resumeTh: 'Resume (Thai)',
    resumeEn: 'Resume (English)',
  },
  about: {
    title: 'About Me',
    missionTitle: 'Career Objective',
    journeyTitle: 'Professional Journey',
    subtitle: '\tHello! I\'m \'Phone\' (Supawit Hirunchai), a 22-year-old Computer Engineering graduate from Kasetsart University Sriracha Campus. I have a strong passion for Web Application development. During my studies, I built various real-world projects, including a Sports Field Booking App, a Petshop platform, and several others, gaining hands-on experience in the full software lifecycle.\n\tDuring my internship, I specialized in Frontend development, contributing to an internal Web Map Service. While my primary focus is creating intuitive user interfaces, I also took the initiative to learn and assist with Backend tasks. Today, I am highly motivated to bring my technical skills and teamwork experience to create impactful solutions with your team.',
    bio: 'I am seeking an opportunity to work in Computer Engineering to apply my knowledge, develop professional skills, and gain practical experience in a corporate environment. I am committed to learning from experts, continuously improving my potential, and delivering valuable work to support the long-term success of the organization.',
    educationTitle: 'Education',
    eduSubtitle: 'Academic background',
    educationList: [
      {
        year: '2022 - 2025',
        degree: 'Bachelor of Engineering in Computer Engineering',
        school: 'Kasetsart University Sriracha Campus',
      },
      {
        year: '2019 - 2022',
        degree: 'High School (Science-Math)',
        school: 'Sena "Senaprasit" School',
      },
      {
        year: '2016 - 2019',
        degree: 'Middle School',
        school: 'Radbumroongsilp School',
      }
    ],

    activitiesTitle: 'Activities',
    actSubtitle: 'Extracurriculars & Competitions',
    activity1: 'Participated in Code Battle at university. Practiced solving various problems, learned new problem-solving techniques, and teamwork.',
    activity2: 'Completed online web development training via freeCodeCamp.',
    activity3: 'Participated in the Gosoft Rookie Program Workshop, brainstorming and designing a prototype for the Gosoft Retail Tech Hackathon.',

    experienceTitle: 'Experience',
    expSubtitle: 'Professional work & projects',
    exp1: 'Interned as a Front-end Developer at GOSOFT (THAILAND) COMPANY LIMITED. Worked on a Web map API used internally to store, search, analyze, and display spatial data (Both Front-end and Back-end).',
    exp2: 'Calendar & To-do List Application - Developed Front-end and integrated with Back-end APIs.',
    exp3: 'PetShop Web Application - Front-end Development.',
    exp4: 'Sports Court Reservation System - UI/UX Design using Figma and Front-end Development.',
    exp5: 'Smart Door Project - Embedded systems development using ESP32.',

    qualitiesTitle: 'Personal Qualities',
    qualSubtitle: 'Personal traits & strengths',
    quality1: 'Responsible for assigned tasks.',
    quality2: 'Honest and with high integrity.',
    quality3: 'Positive attitude, open to feedback, and always ready to improve.',
    quality4: 'Good interpersonal skills, able to work smoothly with others.',

    skillsTitle: 'Skills',
    contactPrompt: 'I am always open to new opportunities and projects. If you are interested in working together, feel free to contact me.',
    contactButton: 'Get In Touch',
    skillProgramming: 'Programming: C, C++, Python',
    skillWebDev: 'Web Dev: HTML, CSS, React, React Native, JavaScript, TypeScript, Node.js, DaisyUI',
    skillDatabase: 'Database: MongoDB, MySQL, PostgreSQL',
    skillTools: 'Tools: VS Code, Postman, Figma, DBeaver, Sourcetree',
    skillOffice: 'MS Excel, MS Word',

    resumeButton: 'Download Resume',
  },
  skills: {
    pageTitle: 'Skills & Expertise',
    pageSubtitle: 'A collection of tools and technologies I have utilized in various projects throughout my university studies and internship. From designing beautiful, user-friendly interfaces to managing databases and writing robust backend code for efficient system operations. I always enjoy learning new technologies and am fully prepared to apply these skills in a real-world professional environment.',
    webDevTitle: 'Web Development',
    frontendDesc: 'Core technologies and frameworks for building modern User Interfaces.',
    backendDesc: 'Server-side development and building robust backend architectures (RESTful APIs).',
    coreDbTitle: 'Core & Database',
    programmingDesc: 'Fundamental programming languages for designing logical structures and algorithms.',
    databaseDesc: 'Database management and design for both Relational and NoSQL systems.',
    toolsTitle: 'Tools & Software',
  },
  projectsData: {

    'trade-area-management': {
      category: 'Web Application',
      title: 'Web Map Service Project (internship)',
      description: 'Web Map Service system for managing and analyzing spatial data and POIs.',
      fullDescription: 'Web Map Service system for managing and analyzing spatial data and POIs.\nThis project presents the development of a "Web Map Service System for Spatial Data Management and Analysis", a web application that helps users effectively display, draw areas, search, and manage Point of Interest (POI) data on an online map. The system is designed to support spatial data management using OpenLayers for frontend map rendering and interaction, and PostGIS on a PostgreSQL database for backend spatial data analysis and storage. It connects via RESTful APIs for fast and secure data exchange.\nKey features include map display from OpenStreetMap, drawing and editing areas (Polygon, Circle, Rectangle), spatial data search and analysis (e.g., finding points within a specified area or near a POI), and managing POI data via web forms. The system validates data, such as checking area overlaps via API and verifying coordinates before saving to the database, to prevent duplicate or incorrect data.\n**Internship Experience & Key Takeaways**\n- Gained hands-on experience using professional development tools such as Sourcetree, DBeaver, and PostgreSQL in a real-world environment.\n- Experienced working closely with a professional software development team, including regular meetings, progress updates, and continuous communication.\n- Developed practical problem-solving skills by dealing with real-world issues, particularly learning to systematically trace and fix bugs after receiving Defect reports from the QC team.',
    },
    'court-reservation-mobile': {
      category: 'Mobile Application',
      title: 'Court Reservation Mobile App',
      description: 'Real-time sports court reservation application.',
      fullDescription: 'A real-time sports court reservation application that supports searching, booking, and managing court statuses. It includes a notification system for booking changes and a secure payment gateway.\n\nThis was a major, full-semester team project built in collaboration with my classmates. The project was divided into three main components: a **Web Admin** for central administration, a **Web Owner** portal for court owners to manage their businesses, and a **Mobile Application** for customers to search and book courts.\n\nI was assigned to take the lead on the **Mobile Application (Front-end)**. We built everything from scratch—starting from brainstorming our target audience and identifying pain points in traditional court booking, to drafting initial prototypes. We then collaboratively designed detailed UI/UX wireframes on Figma before diving into the actual coding and development phase.\n\nThis project significantly enhanced my teamwork skills, long-term project planning, UX/UI design thinking, and practical experience in building React Native applications that seamlessly integrate with complex backend systems.',
    },
    'certificate-gosoft': {
      category: 'Certificate',
      title: 'Certificate GOSOFT (THAILAND) COMPANY LIMITED',
      description: 'Graduated internship from GOSOFT (THAILAND) COMPANY LIMITED',
      fullDescription: 'Graduated internship from GOSOFT (THAILAND) COMPANY LIMITED',
    },
    'coding': {
      category: 'Competition',
      title: 'Cyber Geek Club Sriracha',
      description: 'Competitive programming and problem-solving.',
      fullDescription: 'Participated in a university code battle. Practiced solving various programming problems, learned new problem-solving techniques, and improved teamwork skills. The competition included easy, medium, and hard problems with different point values and a strict 3-hour time limit to solve all problems.',
    },
    'auto-door': {
      category: 'IoT & Hardware',
      title: 'Smart Door',
      description: 'Automatic door system that detects when an authorized key is nearby.',
      fullDescription: 'An automatic door system that detects when a key is nearby and opens the door automatically. The door unlocks when the user approaches, requiring the user to have the physical key, or it can be unlocked via a keypad password. Permissions can be set for each key to determine which doors it can unlock. When approaching the door, an ultrasonic sensor detects the user, allowing the door to receive the password from the key and verify its correctness, while also checking the key\'s permissions for that specific door.',
    },
    'project-planner': {
      category: 'Mobile Application',
      title: 'Project Planner',
      description: 'A daily planner and to-do list application.',
      fullDescription: 'A daily planner and to-do list application. Images 1-3 show the Figma Prototype, while 4-6 show the actual app interface.\n**Objectives**\n1. Helps schedule daily life efficiently, reduces planning confusion, and provides an overview of daily activities.\n2. Improves time management and maximizes work efficiency.\n3. Users can add activities, schedules, prioritize tasks, and track their progress.\n4. Designed to be user-friendly and highly flexible, allowing customizable plans according to user needs.\n5. Meets the needs of a target audience looking to organize their schedules more effectively.\n**Application Features**\n- Login and Create Account.\n- Select and view specific months.\n- Select and view specific weeks.\n- Reset password or email.\n- Add activities with start/end dates, start/end times, and priority levels.\n- View the list of added activities.',
    },
    'pet-shop': {
      category: 'Web Application',
      title: 'Project Pet Shop',
      description: 'Pet Shop Web Application',
      fullDescription: 'This is my **"very first serious web development project"** in my programming journey!\n\nThe starting point of the Pet Shop project came from my intention to apply all the basic knowledge I had learned—whether it was HTML, CSS, JavaScript, or Python—to create a functional and practical application. I chose to build a "Pet Shop Web Application" because it was an interesting challenge that allowed me to practice a wide range of skills, from designing an attractive and user-friendly interface (UI) to building the backend system.\n\nOne of the most important lessons from this project was getting hands-on experience and truly understanding the **CRUD (Create, Read, Update, Delete)** system. I learned how to manage pet and product data, whether it was adding new products (Create), fetching data to display on the web (Read), editing details (Update), or deleting data (Delete), which is the core of most general web applications today.\n\nEven though the technologies used at that time were fundamental, this project served as a very important first step that gave me a clear overview of web development and ignited my passion for building web applications, leading me to learn and adopt more complex technologies in subsequent projects.',
    }
  },
  notFound: {
    title: '404',
    subtitle: 'Page Not Found',
    description: 'The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.',
    backHome: 'Back to Home',
  },
  projectDetails: {
    notFound: 'Project Not Found',
    backToProjects: 'Back to Projects',
    back: 'Back to Portfolio',
    technologies: 'Languages, Technologies & Tools',
    relatedProjects: 'Other Projects',
  }
};

export default en;
