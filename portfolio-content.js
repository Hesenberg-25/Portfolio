(() => {
  const storageKey = "durvesh-portfolio-content-v1";
  const visualTypes = ["auto", "fintech", "ai", "data", "backend", "robotics", "default"];
  const maxProjectImageDataLength = 1200000;
  const maxTotalImageDataLength = 2500000;
  const defaults = window.PORTFOLIO_DEPLOYED_CONTENT || {
    about: {
      eyebrow: "ECE undergraduate · PICT Pune",
      headline: "Backend systems that scale with data.",
      description: "I'm Durvesh Patil, an ECE undergraduate at PICT building reliable APIs, SQL pipelines, and fintech tools. Engineered for clarity, speed, and real-world impact."
    },
    focusIntro: {
      eyebrow: "03 — Core focus & capabilities",
      headline: ".What I build",
      description: "Systems are better when the pieces fit together. I work across services, data, finance, and the physical world."
    },
    profileLinks: [
      { label: "GitHub", url: "https://github.com/Hesenberg-25" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/durvesh-patil-h5385dsp/" },
      { label: "Resume on request", url: "mailto:durveshspatil5@gmail.com?subject=Resume%20request" }
    ],
    projects: [
      {
        title: "TrueBalance",
        category: "FINTECH / API",
        tags: ["FINTECH", "PYTHON", "FASTAPI", "SQL"],
        description: "Expense-tracking API and live app for clearer day-to-day money decisions.",
        link: "https://github.com/Hesenberg25/TrueBalance",
        visualType: "auto",
        image: "",
        imageData: "",
        slug: "truebalance",
        year: ""
      },
      {
        title: "AI Cash-Flow Copilot",
        category: "HACKATHON / FINTECH",
        tags: ["TECHFIESTA FT-05", "FASTAPI", "FIRESTORE"],
        description: "Personal financial health, forecasting, and natural-language queries, built for Techfiesta.",
        link: "",
        visualType: "auto",
        image: "",
        imageData: "",
        slug: "ai-cash-flow-copilot",
        year: ""
      },
      {
        title: "Personal Spending Dashboard",
        category: "DATA / ANALYSIS",
        tags: ["PYTHON", "SQL", "PANDAS", "NUMPY"],
        description: "A financial modeling notebook exploring spending data with a Python and SQL toolkit.",
        link: "https://github.com/Hesenberg-25/FinTech_Projects_Phase2",
        visualType: "auto",
        image: "",
        imageData: "",
        slug: "personal-spending-dashboard",
        year: ""
      },
      {
        title: "PICT Robotics Club",
        category: "ROBOTICS / DESIGN",
        tags: ["MECHANICAL CAD", "ROBOTICS"],
        description: "Mechanical chassis design and intelligent control systems with the PICT Robotics Club.",
        link: "",
        visualType: "auto",
        image: "",
        imageData: "",
        slug: "pict-robotics-club",
        year: ""
      },
      {
        title: "Market Direction ML Predictor",
        category: "MACHINE LEARNING",
        tags: ["PYTHON", "NUMPY", "SCIKIT-LEARN"],
        description: "A linear-regression pipeline exploring feature scaling and gradient descent.",
        link: "",
        visualType: "auto",
        image: "",
        imageData: "",
        slug: "market-direction-ml-predictor",
        year: ""
      },
      {
        title: "Carbon Footprint Platform",
        category: "CLOUD / CLIMATE",
        tags: ["PROMPTWARS", "PYTHON", "CLOUD RUN"],
        description: "Cloud Run backend and prompt-engineering workflow, built for PromptWars.",
        link: "",
        visualType: "auto",
        image: "",
        imageData: "",
        slug: "carbon-footprint-platform",
        year: ""
      }
    ],
    focusAreas: [
      {
        category: "APPLICATIONS",
        title: "Backend & REST APIs",
        description: "Clear interfaces and dependable service logic, with an eye on how the system behaves in production.",
        skills: ["FastAPI", "Core Java", "Spring Boot"]
      },
      {
        category: "DATA SYSTEMS",
        title: "Data Engineering & SQL",
        description: "Structured data workflows that are legible, useful, and ready to support better decisions.",
        skills: ["PostgreSQL", "SQL modeling", "ETL pipelines"]
      },
      {
        category: "QUANTITATIVE",
        title: "Quantitative & ML Foundations",
        description: "Hands-on fundamentals for turning data into measurable analysis and useful models.",
        skills: ["Pandas", "NumPy", "Gradient descent"]
      },
      {
        category: "FINANCIAL TOOLS",
        title: "Fintech Architecture",
        description: "Exploring the systems behind financial health, cash flow, and trustworthy ledger-style APIs.",
        skills: ["Cash-flow engines", "Ledger APIs", "Finnhub API"]
      },
      {
        category: "PHYSICAL SYSTEMS",
        title: "Robotics & Embedded Systems",
        description: "Connecting mechanical design, control systems, and engineering through hands-on club work.",
        skills: ["PICT Robotics Club", "Mechanical CAD", "Control systems"]
      },
      {
        category: "BUILD IN PUBLIC",
        title: "Open Source & Cloud",
        description: "Learning by shipping, contributing, and deploying useful projects to the web.",
        skills: ["GSoC 2027 prep", "Docker", "Vercel / Render"]
      }
    ],
    achievements: [
      { title: "MindSpark '26", detail: "Team Leader · Code Runners · COEP Tech" },
      { title: "Techfiesta", detail: "Fintech Hackathon · AI Cash-Flow Copilot" },
      { title: "PromptWars Virtual", detail: "Google for Developers" },
      { title: "SWAYAM–NPTEL", detail: "Intelligent Control of Robotic Systems · Quantum Computation · German I" }
    ],
    credentialProofText: "View LinkedIn for credential details and verification."
  };
  const isAllowedLink = (value) => {
    try {
      return ["http:", "https:", "mailto:"].includes(new URL(value, window.location.href).protocol);
    } catch (error) {
      return false;
    }
  };
  defaults.credentialProofText = typeof defaults.credentialProofText === "string"
    ? defaults.credentialProofText
    : "View LinkedIn for credential details and verification.";

  const clone = (value) => JSON.parse(JSON.stringify(value));
  const isObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
  const slugify = (value) => typeof value === "string"
    ? value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "project"
    : "project";
  const isImageUrl = (value) => {
    if (!value) return true;
    try {
      return ["http:", "https:"].includes(new URL(value, window.location.href).protocol);
    } catch (error) {
      return false;
    }
  };
  const isImageData = (value) => !value ||
    (value.length <= maxProjectImageDataLength &&
      /^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(value));
  const isValidContent = (content) =>
    isObject(content) &&
    isObject(content.about) &&
    ["eyebrow", "headline", "description"].every((key) => typeof content.about[key] === "string") &&
    isObject(content.focusIntro) &&
    ["eyebrow", "headline", "description"].every((key) => typeof content.focusIntro[key] === "string") &&
    Array.isArray(content.profileLinks) &&
    content.profileLinks.every((item) => item && typeof item.label === "string" && typeof item.url === "string") &&
    Array.isArray(content.projects) &&
    content.projects.every((item) =>
      item && ["title", "category", "description", "link", "image", "imageData", "slug", "year"].every((key) => typeof item[key] === "string") &&
      Array.isArray(item.tags) && item.tags.every((tag) => typeof tag === "string") &&
      Array.isArray(item.links) && item.links.every((link) =>
        link && typeof link.label === "string" && link.label.trim().length > 0 &&
        typeof link.url === "string" && isAllowedLink(link.url)
      ) &&
      typeof item.inProgress === "boolean" &&
      visualTypes.includes(item.visualType) && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.slug) &&
      isImageUrl(item.image) && isImageData(item.imageData)
    ) &&
    content.projects.reduce((total, item) => total + item.imageData.length, 0) <= maxTotalImageDataLength &&
    Array.isArray(content.focusAreas) &&
    content.focusAreas.every((item) =>
      item && ["category", "title", "description"].every((key) => typeof item[key] === "string") &&
      Array.isArray(item.skills) && item.skills.length > 0 && item.skills.length <= 6 &&
      item.skills.every((skill) => typeof skill === "string")
    ) &&
    Array.isArray(content.achievements) &&
    content.achievements.every((item) =>
      item && typeof item.title === "string" && typeof item.detail === "string"
    ) &&
    typeof content.credentialProofText === "string" &&
    content.credentialProofText.length <= 180 &&
    content.credentialProofText.trim().length > 0;

  const migrate = (saved) => {
    if (!isObject(saved) || !Array.isArray(saved.projects) || !Array.isArray(saved.achievements)) {
      throw new Error("Saved portfolio data has an unexpected format.");
    }
    const about = isObject(saved.about) ? saved.about : {};
    const legacyVisualTypes = {
      ledger: "fintech",
      assistant: "ai",
      analytics: "data",
      robotics: "robotics",
      model: "ai",
      cloud: "backend"
    };
    const projects = saved.projects.map((project, index) => {
      if (!isObject(project)) throw new Error("Saved project data has an unexpected format.");
      const { visual: legacyVisual, ...savedProject } = project;
      if (project.links !== undefined && !Array.isArray(project.links)) {
        throw new Error("Saved project links have an unexpected format.");
      }
      if (project.inProgress !== undefined && typeof project.inProgress !== "boolean") {
        throw new Error("Saved project status has an unexpected format.");
      }
      const links = Array.isArray(project.links)
        ? project.links
        : typeof project.link === "string" && project.link.trim()
          ? [{ label: "View project", url: project.link }]
          : [];
      const tags = Array.isArray(project.tags)
        ? project.tags
        : typeof project.tags === "string"
          ? project.tags.split(/[,·\n]+/).map((tag) => tag.trim()).filter(Boolean)
          : [];
      return {
        ...clone(defaults.projects[index % defaults.projects.length]),
        ...savedProject,
        tags,
        links,
        link: links[0] ? links[0].url : "",
        inProgress: project.inProgress === true,
        visualType: visualTypes.includes(project.visualType)
          ? project.visualType
          : legacyVisualTypes[legacyVisual] || "auto",
        image: typeof project.image === "string" ? project.image : "",
        imageData: typeof project.imageData === "string" ? project.imageData : "",
        slug: typeof project.slug === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.slug)
          ? project.slug
          : slugify(project.title),
        year: typeof project.year === "string" ? project.year : ""
      };
    });
    const content = {
      ...clone(defaults),
      ...saved,
      about: { ...defaults.about, ...about },
      focusIntro: { ...defaults.focusIntro, ...(isObject(saved.focusIntro) ? saved.focusIntro : {}) },
      profileLinks: Array.isArray(saved.profileLinks) ? saved.profileLinks : clone(defaults.profileLinks),
      focusAreas: Array.isArray(saved.focusAreas) ? saved.focusAreas : clone(defaults.focusAreas),
      projects
    };
    if (!isValidContent(content)) throw new Error("Saved portfolio data has an unexpected format.");
    return content;
  };

  window.PortfolioContent = {
    storageKey,
    defaults,
    visualTypes,
    readDefaults() { return migrate(defaults); },
    read() {
      const saved = localStorage.getItem(storageKey);
      if (saved === null) return migrate(defaults);
      return migrate(JSON.parse(saved));
    },
    write(content) {
      if (!isValidContent(content)) throw new Error("Portfolio data is incomplete or invalid.");
      localStorage.setItem(storageKey, JSON.stringify(content));
    },
    reset() {
      localStorage.removeItem(storageKey);
    }
  };

  const themeStorageKey = "durvesh-portfolio-theme";
  const applyTheme = (theme) => {
    const isDark = theme === "dark";
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
    document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
      button.setAttribute("aria-pressed", String(isDark));
      button.title = isDark ? "Switch to light mode" : "Switch to dark mode";
      const icon = button.querySelector("[data-theme-icon]");
      if (icon) icon.textContent = isDark ? "☼" : "☾";
    });
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.content = isDark ? "#171715" : "#f3f2ee";
  };

  applyTheme(localStorage.getItem(themeStorageKey) === "dark" ? "dark" : "light");
  document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
      const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      localStorage.setItem(themeStorageKey, nextTheme);
      applyTheme(nextTheme);
    });
  });
  window.addEventListener("storage", (event) => {
    if (event.key === themeStorageKey) {
      applyTheme(event.newValue === "dark" ? "dark" : "light");
    }
  });
})();
