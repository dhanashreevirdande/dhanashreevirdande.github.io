/**
 * Portfolio Data Configuration for Dhanashree Irdande
 * ---------------------------------------------------
 * Update CURRENT_INTERNSHIP and NEXUS_PROJECT below whenever you want
 * to replace placeholder text with your exact company name, role, and Nexus details.
 */

const CURRENT_INTERNSHIP = {
  role: "Software Developer Intern", // e.g., Full-Stack Intern / Java Developer Intern
  company: "SenseLive Technologies", // Replace with your internship company name
  duration: "Ongoing · 6 Months",
  location: "Nagpur",
  isCurrent: true,
  isPlaceholder: false,
  bullets: [
    "Working as a Software Developer Intern, gaining hands-on experience in software development and Industrial IoT solutions through dashboard development, data visualization, and software-based monitoring systems.",
    "Working with industrial IoT-based software solutions, dashboard development, and customization.",
    "Understanding device data communication, monitoring, and practical software development workflows with team collaboration."
  ],
  technologies: ["Industrial IoT", "Dashboard Development", "Data Visualization", "Monitoring Systems", "Team Collaboration"]
};

const NEXUS_PROJECT = {
  id: "nexus",
  title: "Nexus",
  type: "Group Project",
  date: "2026",
  category: "web",
  isFeatured: true,
  isPlaceholder: false,
  shortDescription:
    "AI assistant built on the Model Context Protocol (FastMCP) that decouples reasoning from execution across modular tool servers with dual-LLM failover and Human-in-the-Loop safeguards.",
  highlights: [
    "Problem Solved: Addresses single-provider API downtime, integration overhead across fragmented tools, and unsafe execution over local files and databases.",
    "Modular FastMCP Tool Servers: Decouples reasoning from execution across SQLite Tasks/Memory, Filesystem, Web Search, and WhatsApp.",
    "Dual-LLM Failover: Automatically switches from Google Gemini to Groq (Llama 3.3 70B) during API outages for zero-downtime reliability.",
    "Human-in-the-Loop (HITL) Control: Pauses all state-changing actions for explicit user approval, backed by local audit logs and undo support."
  ],
  technologies: ["Python", "FastMCP", "Gemini API", "Groq (Llama 3.3 70B)", "SQLite", "Streamlit", "WhatsApp API"],
  repoUrl: "https://github.com/dhanashreevirdande",
  liveUrl: ""
};

const PORTFOLIO_DATA = {
  profile: {
    name: "Dhanashree Irdande",
    photo: "assets/passport.png",
    email: "dhanashreevirdande@gmail.com",
    phone: "+91 7219620374",
    location: "Nagpur, Open to relocation",
    linkedin: "https://www.linkedin.com/in/dhanashree-irdande",
    linkedinLabel: "linkedin.com/in/dhanashree-irdande",
    github: "https://github.com/dhanashreevirdande",
    githubLabel: "github.com/dhanashreevirdande",
    summary:
      "B.Tech Final Year Computer Science student with hands-on experience through projects, hackathons, and internships, along with strong working knowledge of AI tools including Claude.ai for research, content, and productivity workflows. Seeking an opportunity to contribute to real-world software development, enhance technical skills, and grow professionally in a collaborative environment."
  },

  education: [
    {
      degree: "B.Tech, Computer Science Engineering",
      institution: "GH Raisoni College of Engineering and Management, Nagpur",
      score: "CGPA: 9.07",
      year: "2027"
    },
    {
      degree: "Diploma, Computer Engineering",
      institution: "Government Polytechnic, Yavatmal (MSBTE)",
      score: "84.57%",
      year: "2024"
    },
    {
      degree: "SSC",
      institution: "Saraswati Vidyalay, Saikheda (SSC)",
      score: "95.20%",
      year: "2021"
    }
  ],

  experience: [
    CURRENT_INTERNSHIP,
    {
      role: "Java Application Developer Intern",
      company: "IT-NetworkZ Infosystems Pvt. Ltd., Nagpur",
      duration: "June 2023 – July 2023",
      location: "Nagpur",
      isCurrent: false,
      isPlaceholder: false,
      bullets: [
        "Developed a fullstack Java-based food delivery application.",
        "Built dynamic server-side modules and relational database persistence using Servlets, JDBC, and MySQL deployed on Apache Tomcat."
      ],
      technologies: ["Java", "Servlets", "JDBC", "MySQL", "HTML", "CSS", "JavaScript", "Apache Tomcat"]
    }
  ],

  projects: [
    NEXUS_PROJECT,
    {
      id: "planetary-health",
      title: "Planetary Health Dashboard",
      type: "Group Project",
      date: "April 2025",
      category: "web",
      isFeatured: false,
      isPlaceholder: false,
      shortDescription:
        "Interactive dashboard concept to visualize and track planetary health indicators including air quality, climate, forests, and biodiversity.",
      highlights: [
        "Designed responsive UI components to present multi-indicator environmental metrics clearly.",
        "Structured static environmental JSON datasets for fast client-side filtering and exploration.",
        "Collaborated in a team workflow using GitHub and Vite + React + TypeScript."
      ],
      technologies: ["React.js", "TypeScript", "JavaScript", "Vite", "Static JSON Data", "GitHub"],
      repoUrl: "https://github.com/dhanashreevirdande",
      liveUrl: ""
    },
    {
      id: "learnify-uiux",
      title: "Learnify — Study Application UI/UX",
      type: "Solo Project",
      date: "Jan 2025",
      category: "design",
      isFeatured: false,
      isPlaceholder: false,
      shortDescription:
        "End-to-end UI/UX design for a student study application introducing a Resource Centre and Group Study experience in Figma.",
      highlights: [
        "Mapped end-to-end student user flows and low-to-high-fidelity wireframes.",
        "Designed dedicated Resource Centre and collaborative Group Study modules.",
        "Created an interactive clickable prototype in Figma to validate usability."
      ],
      technologies: ["Figma", "Wireframing", "Prototyping", "User Flow"],
      repoUrl: "",
      liveUrl: ""
    },
    {
      id: "product-scraping",
      title: "Online Product Scraping System",
      type: "Group Project",
      date: "Jan 2024 – Apr 2024",
      category: "data",
      isFeatured: false,
      isPlaceholder: false,
      shortDescription:
        "Web-scraping based e-commerce product comparison system built with Django, Beautiful Soup, and MySQL.",
      highlights: [
        "Automated extraction of product pricing and metadata from e-commerce pages using Beautiful Soup.",
        "Integrated scraped data and APIs into a Django web backend backed by MySQL.",
        "Enabled side-by-side comparison to help users evaluate products quickly."
      ],
      technologies: ["Python", "Django", "JavaScript", "MySQL", "Beautiful Soup", "Web Scraping", "API Integration"],
      repoUrl: "https://github.com/dhanashreevirdande",
      liveUrl: ""
    }
  ],

  skills: [
    {
      title: "Programming Languages",
      items: ["Java", "Python", "C", "C++", "JavaScript", "TypeScript", "SQL", "PHP"]
    },
    {
      title: "Web, Backend & Frameworks",
      items: ["React.js", "Vite", "Django", "HTML5", "CSS3", "Servlets & JDBC", "MySQL", "Apache Tomcat", "Beautiful Soup", "REST APIs"]
    },
    {
      title: "AI & Productivity Tools",
      items: ["Claude.ai", "ChatGPT", "Gemini AI", "Figma", "Power BI", "Miro", "VS Code", "GitHub"]
    },
    {
      title: "Core Computer Science & Soft Skills",
      items: ["Data Structures", "Web Development", "Software Testing", "Problem Solving", "Leadership", "Teamwork", "Communication"]
    }
  ],

  milestones: [
    {
      category: "Achievement",
      title: 'Winner — "Kaun Banega Techmaster"',
      description: "Secured 1st place in the technical competition held at GHRCEMN."
    },
    {
      category: "Certification",
      title: "Java Development & C++ Programming",
      description: "Completed hands-on programming certification from MindSpace Computers."
    },
    {
      category: "Certification",
      title: "Infosys Springboard Courses",
      description: "Completed multiple programming and software development courses on Infosys Springboard."
    },
    {
      category: "Sports · Leadership",
      title: "2nd Place — Women’s Zonal Basketball",
      description: "Earned runner-up finish at the Women’s Zonal Basketball Tournament, Yavatmal."
    },
    {
      category: "Event Leadership",
      title: "TEDx Event Coordinator",
      description: "Managed on-ground logistics and led promotional campaigns to drive audience engagement."
    },
    {
      category: "Availability",
      title: "Nagpur · Open to Relocation",
      description: "Final-year B.Tech CSE student (Class of 2027) ready for full-time roles and impactful engineering teams."
    }
  ]
};
