(() => {
  const { profile, education, experience, projects, skills, milestones } = PORTFOLIO_DATA;

  const escapeHtml = (value) =>
    String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const showToast = (message) => {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2600);
  };

  /* ------------------------------------------------------------------------
     Custom SVG Graphics & Icons
     ------------------------------------------------------------------------ */
  const PROJECT_VISUALS = {
    nexus: `
      <svg viewBox="0 0 400 205" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Nexus MCP architecture illustration">
        <defs>
          <linearGradient id="nxGrad" x1="0" y1="0" x2="400" y2="205" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#6366f1" stop-opacity="0.28"/>
            <stop offset="100%" stop-color="#22d3ee" stop-opacity="0.14"/>
          </linearGradient>
        </defs>
        <rect width="400" height="205" fill="url(#nxGrad)"/>
        <path d="M110 60 L200 102 L110 148 M290 60 L200 102 L290 148" stroke="#818cf8" stroke-width="2" stroke-dasharray="4 4" opacity="0.7"/>
        <rect x="34" y="38" width="94" height="42" rx="10" fill="rgba(15,23,42,0.82)" stroke="rgba(129,140,248,0.5)"/>
        <circle cx="52" cy="59" r="5" fill="#22d3ee"/>
        <text x="64" y="63" fill="#e2e8f0" font-family="JetBrains Mono, monospace" font-size="11">SQLite DB</text>
        <rect x="34" y="126" width="94" height="42" rx="10" fill="rgba(15,23,42,0.82)" stroke="rgba(129,140,248,0.5)"/>
        <circle cx="52" cy="147" r="5" fill="#10b981"/>
        <text x="64" y="151" fill="#e2e8f0" font-family="JetBrains Mono, monospace" font-size="11">Files / Web</text>
        <rect x="272" y="38" width="94" height="42" rx="10" fill="rgba(15,23,42,0.82)" stroke="rgba(34,211,238,0.5)"/>
        <circle cx="290" cy="59" r="5" fill="#6366f1"/>
        <text x="302" y="63" fill="#e2e8f0" font-family="JetBrains Mono, monospace" font-size="11">Gemini API</text>
        <rect x="272" y="126" width="94" height="42" rx="10" fill="rgba(15,23,42,0.82)" stroke="rgba(34,211,238,0.5)"/>
        <circle cx="290" cy="147" r="5" fill="#f59e0b"/>
        <text x="302" y="151" fill="#e2e8f0" font-family="JetBrains Mono, monospace" font-size="11">Groq 70B</text>
        <rect x="148" y="68" width="104" height="68" rx="16" fill="rgba(15,23,42,0.94)" stroke="#22d3ee" stroke-width="2"/>
        <text x="200" y="98" text-anchor="middle" fill="#ffffff" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="15">NEXUS</text>
        <text x="200" y="117" text-anchor="middle" fill="#22d3ee" font-family="JetBrains Mono, monospace" font-size="10">FastMCP + HITL</text>
        <rect x="146" y="156" width="108" height="22" rx="11" fill="rgba(16,185,129,0.2)" stroke="rgba(16,185,129,0.5)"/>
        <text x="200" y="170" text-anchor="middle" fill="#34d399" font-family="JetBrains Mono, monospace" font-size="9.5">Dual-LLM Failover</text>
      </svg>
    `,
    "planetary-health": `
      <svg viewBox="0 0 400 205" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Planetary Health Dashboard analytics illustration">
        <defs>
          <linearGradient id="phGrad" x1="0" y1="0" x2="400" y2="205" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#10b981" stop-opacity="0.22"/>
            <stop offset="100%" stop-color="#22d3ee" stop-opacity="0.14"/>
          </linearGradient>
        </defs>
        <rect width="400" height="205" fill="url(#phGrad)"/>
        <rect x="28" y="24" width="344" height="157" rx="14" fill="rgba(15,23,42,0.86)" stroke="rgba(148,163,184,0.25)"/>
        <rect x="44" y="40" width="96" height="44" rx="8" fill="rgba(16,185,129,0.14)" stroke="rgba(16,185,129,0.35)"/>
        <text x="54" y="57" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="9">AIR QUALITY</text>
        <text x="54" y="74" fill="#34d399" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="14">92 / 100</text>
        <rect x="152" y="40" width="96" height="44" rx="8" fill="rgba(34,211,238,0.12)" stroke="rgba(34,211,238,0.35)"/>
        <text x="162" y="57" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="9">FORESTS</text>
        <text x="162" y="74" fill="#22d3ee" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="14">+4.2%</text>
        <rect x="260" y="40" width="96" height="44" rx="8" fill="rgba(99,102,241,0.14)" stroke="rgba(99,102,241,0.35)"/>
        <text x="270" y="57" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="9">CLIMATE</text>
        <text x="270" y="74" fill="#a5b4fc" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="14">Tracked</text>
        <rect x="52" y="132" width="22" height="32" rx="4" fill="#334155"/>
        <rect x="84" y="118" width="22" height="46" rx="4" fill="#0891b2"/>
        <rect x="116" y="126" width="22" height="38" rx="4" fill="#334155"/>
        <rect x="148" y="106" width="22" height="58" rx="4" fill="#10b981"/>
        <rect x="180" y="112" width="22" height="52" rx="4" fill="#22d3ee"/>
        <path d="M222 150 C248 118, 272 138, 298 110 C318 92, 336 105, 352 94" stroke="#34d399" stroke-width="3" stroke-linecap="round"/>
        <circle cx="298" cy="110" r="4.5" fill="#22d3ee"/>
        <circle cx="352" cy="94" r="4.5" fill="#34d399"/>
      </svg>
    `,
    "learnify-uiux": `
      <svg viewBox="0 0 400 205" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Learnify UI/UX Figma wireframe illustration">
        <defs>
          <linearGradient id="lnGrad" x1="0" y1="0" x2="400" y2="205" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#a855f7" stop-opacity="0.24"/>
            <stop offset="100%" stop-color="#6366f1" stop-opacity="0.16"/>
          </linearGradient>
        </defs>
        <rect width="400" height="205" fill="url(#lnGrad)"/>
        <rect x="44" y="26" width="136" height="154" rx="16" fill="rgba(15,23,42,0.88)" stroke="rgba(168,85,247,0.55)"/>
        <rect x="58" y="42" width="76" height="10" rx="5" fill="#a855f7"/>
        <rect x="58" y="62" width="108" height="36" rx="8" fill="rgba(168,85,247,0.16)" stroke="rgba(168,85,247,0.4)"/>
        <text x="68" y="84" fill="#e9d5ff" font-family="Inter, sans-serif" font-weight="600" font-size="10.5">Resource Centre</text>
        <rect x="58" y="108" width="108" height="36" rx="8" fill="rgba(34,211,238,0.14)" stroke="rgba(34,211,238,0.4)"/>
        <text x="68" y="130" fill="#cffafe" font-family="Inter, sans-serif" font-weight="600" font-size="10.5">Group Study</text>
        <rect x="58" y="154" width="52" height="12" rx="6" fill="#334155"/>
        <path d="M180 80 C200 80, 200 105, 220 105" stroke="#22d3ee" stroke-width="2" stroke-dasharray="4 3"/>
        <circle cx="220" cy="105" r="4" fill="#22d3ee"/>
        <rect x="220" y="34" width="136" height="146" rx="16" fill="rgba(15,23,42,0.88)" stroke="rgba(34,211,238,0.5)"/>
        <circle cx="244" cy="60" r="12" fill="rgba(99,102,241,0.35)" stroke="#818cf8"/>
        <rect x="264" y="52" width="74" height="8" rx="4" fill="#e2e8f0"/>
        <rect x="264" y="65" width="50" height="6" rx="3" fill="#64748b"/>
        <rect x="234" y="86" width="108" height="32" rx="8" fill="rgba(255,255,255,0.06)"/>
        <rect x="234" y="126" width="108" height="36" rx="8" fill="rgba(99,102,241,0.22)" stroke="#6366f1"/>
        <text x="288" y="148" text-anchor="middle" fill="#c7d2fe" font-family="JetBrains Mono, monospace" font-size="10">Figma Prototype</text>
      </svg>
    `,
    "product-scraping": `
      <svg viewBox="0 0 400 205" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Online Product Scraping comparison system illustration">
        <defs>
          <linearGradient id="psGrad" x1="0" y1="0" x2="400" y2="205" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#f59e0b" stop-opacity="0.2"/>
            <stop offset="100%" stop-color="#6366f1" stop-opacity="0.2"/>
          </linearGradient>
        </defs>
        <rect width="400" height="205" fill="url(#psGrad)"/>
        <rect x="28" y="34" width="100" height="136" rx="12" fill="rgba(15,23,42,0.86)" stroke="rgba(245,158,11,0.45)"/>
        <text x="78" y="58" text-anchor="middle" fill="#fbbf24" font-family="JetBrains Mono, monospace" font-size="10">BeautifulSoup</text>
        <rect x="42" y="72" width="72" height="10" rx="4" fill="#334155"/>
        <rect x="42" y="90" width="58" height="10" rx="4" fill="#334155"/>
        <rect x="42" y="108" width="68" height="10" rx="4" fill="#334155"/>
        <rect x="42" y="132" width="72" height="22" rx="6" fill="rgba(245,158,11,0.2)"/>
        <text x="78" y="147" text-anchor="middle" fill="#fcd34d" font-family="JetBrains Mono, monospace" font-size="9.5">Django + SQL</text>
        <path d="M132 102 L160 102 M154 96 L161 102 L154 108" stroke="#22d3ee" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="166" y="34" width="96" height="136" rx="12" fill="rgba(15,23,42,0.88)" stroke="rgba(148,163,184,0.3)"/>
        <text x="214" y="58" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="10">STORE A</text>
        <rect x="182" y="72" width="64" height="44" rx="8" fill="rgba(255,255,255,0.05)"/>
        <text x="214" y="140" text-anchor="middle" fill="#e2e8f0" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="15">₹2,499</text>
        <rect x="276" y="34" width="96" height="136" rx="12" fill="rgba(15,23,42,0.92)" stroke="#10b981" stroke-width="1.8"/>
        <text x="324" y="58" text-anchor="middle" fill="#34d399" font-family="JetBrains Mono, monospace" font-size="10">BEST DEAL</text>
        <rect x="292" y="72" width="64" height="44" rx="8" fill="rgba(16,185,129,0.14)"/>
        <text x="324" y="140" text-anchor="middle" fill="#34d399" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="15">₹2,149</text>
      </svg>
    `
  };

  const getProjectVisual = (projectId) =>
    PROJECT_VISUALS[projectId] ||
    `
      <svg viewBox="0 0 400 205" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Project preview graphic">
        <rect width="400" height="205" fill="rgba(99,102,241,0.12)"/>
        <rect x="60" y="38" width="280" height="130" rx="14" fill="rgba(15,23,42,0.85)" stroke="rgba(129,140,248,0.4)"/>
        <circle cx="90" cy="64" r="6" fill="#ef4444"/><circle cx="110" cy="64" r="6" fill="#f59e0b"/><circle cx="130" cy="64" r="6" fill="#10b981"/>
        <rect x="84" y="88" width="180" height="14" rx="6" fill="rgba(99,102,241,0.4)"/>
        <rect x="84" y="114" width="220" height="10" rx="5" fill="rgba(148,163,184,0.28)"/>
        <rect x="84" y="134" width="140" height="10" rx="5" fill="rgba(34,211,238,0.35)"/>
      </svg>
    `;

  const SKILL_ICONS = {
    "Programming Languages": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`,
    "Web, Backend & Frameworks": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>`,
    "AI & Productivity Tools": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3z"></path></svg>`,
    "Core Computer Science & Soft Skills": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 3"></path></svg>`
  };

  const getMilestoneIcon = (category) => {
    const lower = String(category).toLowerCase();
    if (lower.includes("achievement")) {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path></svg>`;
    }
    if (lower.includes("certification")) {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="6"></circle><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"></path></svg>`;
    }
    if (lower.includes("sports")) {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"></circle><path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"></path></svg>`;
    }
    if (lower.includes("event")) {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="22"></line></svg>`;
    }
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg>`;
  };

  /* ------------------------------------------------------------------------
     Theme Toggle
     ------------------------------------------------------------------------ */
  const initTheme = () => {
    const saved = localStorage.getItem("portfolio-theme");
    const initial = saved === "light" || saved === "dark" ? saved : "dark";
    document.documentElement.setAttribute("data-theme", initial);

    const toggleBtn = document.getElementById("theme-toggle");
    toggleBtn?.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("portfolio-theme", next);
    });
  };

  /* ------------------------------------------------------------------------
     Render Static & Dynamic Content
     ------------------------------------------------------------------------ */
  const renderProfile = () => {
    const photoEl = document.getElementById("profile-photo");
    const avatarRing = photoEl?.closest(".avatar-ring");
    if (photoEl && avatarRing) {
      const candidates = [profile.photo, "passport.png"].filter(Boolean);
      let candidateIndex = 0;

      const tryNextPhoto = () => {
        candidateIndex += 1;
        if (candidateIndex < candidates.length) {
          photoEl.src = candidates[candidateIndex];
        } else {
          avatarRing.classList.add("is-fallback");
        }
      };

      photoEl.addEventListener("error", tryNextPhoto);
      photoEl.addEventListener("load", () => {
        avatarRing.classList.remove("is-fallback");
      });

      if (candidates.length > 0) {
        if (photoEl.getAttribute("src") !== candidates[0]) {
          photoEl.src = candidates[0];
        } else if (photoEl.complete && photoEl.naturalWidth === 0) {
          tryNextPhoto();
        }
      } else {
        avatarRing.classList.add("is-fallback");
      }
    }

    const cardRoleEl = document.getElementById("profile-card-role");
    if (cardRoleEl && CURRENT_INTERNSHIP?.role) {
      cardRoleEl.textContent = `${CURRENT_INTERNSHIP.role} · B.Tech CSE`;
    }

    const summaryEl = document.getElementById("about-summary");
    if (summaryEl) summaryEl.textContent = profile.summary;

    const statusEl = document.getElementById("hero-status-text");
    if (statusEl && CURRENT_INTERNSHIP) {
      const companySuffix =
        CURRENT_INTERNSHIP.company && !CURRENT_INTERNSHIP.isPlaceholder
          ? ` at ${CURRENT_INTERNSHIP.company}`
          : "";
      statusEl.textContent = `Currently Interning (6 Months${companySuffix}) · Open to Relocation`;
    }

    const socialsEl = document.getElementById("hero-socials");
    if (socialsEl) {
      socialsEl.innerHTML = `
        <a class="social-chip" href="${escapeHtml(profile.linkedin)}" target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"></path>
            <rect x="2" y="9" width="4" height="12"></rect>
            <circle cx="4" cy="4" r="2"></circle>
          </svg>
          LinkedIn
        </a>
        <a class="social-chip" href="${escapeHtml(profile.github)}" target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
          </svg>
          GitHub
        </a>
      `;
    }

    const contactMethodsEl = document.getElementById("contact-methods");
    if (contactMethodsEl) {
      contactMethodsEl.innerHTML = `
        <a class="contact-item" href="mailto:${escapeHtml(profile.email)}">
          <div>
            <div class="contact-label">Email</div>
            <div class="contact-value">${escapeHtml(profile.email)}</div>
          </div>
          <span class="mono-label">&nearr;</span>
        </a>
        <a class="contact-item" href="${escapeHtml(profile.linkedin)}" target="_blank" rel="noopener noreferrer">
          <div>
            <div class="contact-label">LinkedIn</div>
            <div class="contact-value">${escapeHtml(profile.linkedinLabel)}</div>
          </div>
          <span class="mono-label">&nearr;</span>
        </a>
        <a class="contact-item" href="${escapeHtml(profile.github)}" target="_blank" rel="noopener noreferrer">
          <div>
            <div class="contact-label">GitHub</div>
            <div class="contact-value">${escapeHtml(profile.githubLabel)}</div>
          </div>
          <span class="mono-label">&nearr;</span>
        </a>
      `;
    }

    const yearEl = document.getElementById("footer-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  };

  const renderEducation = () => {
    const container = document.getElementById("education-list");
    if (!container) return;

    container.innerHTML = education
      .map(
        (item) => `
          <article class="edu-item">
            <div class="edu-top">
              <h4 class="edu-degree">${escapeHtml(item.degree)}</h4>
              <span class="edu-year">${escapeHtml(item.year)}</span>
            </div>
            <p class="edu-school">${escapeHtml(item.institution)}</p>
            <span class="edu-score">${escapeHtml(item.score)}</span>
          </article>
        `
      )
      .join("");
  };

  const renderExperience = () => {
    const container = document.getElementById("experience-list");
    if (!container) return;

    container.innerHTML = experience
      .map((item) => {
        const statusBadge = item.isCurrent
          ? `<span class="badge badge-live"><span class="pulse-dot" aria-hidden="true"></span>${escapeHtml(item.duration)}</span>`
          : `<span class="badge badge-neutral">${escapeHtml(item.duration)}</span>`;

        const placeholderBadge = item.isPlaceholder
          ? `<span class="badge badge-editable">Editable in data.js</span>`
          : "";

        return `
          <article class="glass-card exp-card reveal ${item.isCurrent ? "is-current" : ""}">
            <div class="exp-header">
              <div>
                <h3 class="exp-role">${escapeHtml(item.role)}</h3>
                <p class="exp-company">${escapeHtml(item.company)}</p>
              </div>
              <div class="exp-meta">
                ${statusBadge}
                ${placeholderBadge}
              </div>
            </div>
            <ul class="exp-bullets">
              ${item.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
            </ul>
            <div class="tag-row">
              ${item.technologies.map((tech) => `<span class="tech-tag">${escapeHtml(tech)}</span>`).join("")}
            </div>
          </article>
        `;
      })
      .join("");
  };

  const renderProjects = (filter = "all") => {
    const container = document.getElementById("projects-grid");
    if (!container) return;

    const filtered =
      filter === "all" ? projects : projects.filter((p) => p.category === filter);

    container.innerHTML = filtered
      .map((project) => {
        const badgeClass = project.isPlaceholder
          ? "badge-editable"
          : project.isFeatured
          ? "badge-live"
          : "badge-neutral";

        const badgeLabel = project.isPlaceholder
          ? `${project.type} · Editable`
          : `${project.type} · ${project.date}`;

        return `
          <article class="glass-card project-card ${project.isFeatured ? "is-featured" : ""}">
            <div>
              <div class="project-visual">${getProjectVisual(project.id)}</div>
              <div class="project-top">
                <span class="badge ${badgeClass}">${escapeHtml(badgeLabel)}</span>
                <span class="mono-label">${escapeHtml(project.date)}</span>
              </div>
              <h3 class="project-title">${escapeHtml(project.title)}</h3>
              <p class="project-desc">${escapeHtml(project.shortDescription)}</p>
            </div>

            <div>
              <div class="tag-row" style="margin-bottom: 1rem;">
                ${project.technologies.map((tech) => `<span class="tech-tag">${escapeHtml(tech)}</span>`).join("")}
              </div>
              <div class="project-footer">
                <button class="text-link-btn" type="button" data-project-id="${escapeHtml(project.id)}">
                  View Case Details &rarr;
                </button>
                ${
                  project.repoUrl
                    ? `<a class="mono-label" href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer">GitHub &nearr;</a>`
                    : `<span class="mono-label">UI/UX Case</span>`
                }
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    container.querySelectorAll("[data-project-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-project-id");
        const found = projects.find((p) => p.id === id);
        if (found) openProjectModal(found);
      });
    });
  };

  const renderSkills = () => {
    const container = document.getElementById("skills-grid");
    if (!container) return;

    container.innerHTML = skills
      .map(
        (group) => `
          <article class="glass-card skill-group reveal">
            <h3 class="skill-group-title">
              <span class="skill-icon-badge" aria-hidden="true">${SKILL_ICONS[group.title] || SKILL_ICONS["Programming Languages"]}</span>
              <span>${escapeHtml(group.title)}</span>
            </h3>
            <div class="skill-pills">
              ${group.items.map((item) => `<span class="skill-pill">${escapeHtml(item)}</span>`).join("")}
            </div>
          </article>
        `
      )
      .join("");
  };

  const renderMilestones = () => {
    const container = document.getElementById("achievements-grid");
    if (!container) return;

    container.innerHTML = milestones
      .map(
        (m) => `
          <article class="glass-card bento-card reveal">
            <div class="bento-top">
              <span class="bento-category">${escapeHtml(m.category)}</span>
              <span class="bento-icon-badge" aria-hidden="true">${getMilestoneIcon(m.category)}</span>
            </div>
            <h3 class="bento-title">${escapeHtml(m.title)}</h3>
            <p class="bento-desc">${escapeHtml(m.description)}</p>
          </article>
        `
      )
      .join("");
  };

  /* ------------------------------------------------------------------------
     Modal
     ------------------------------------------------------------------------ */
  const modal = document.getElementById("project-modal");
  const modalBody = document.getElementById("modal-body");
  const modalCloseBtn = document.getElementById("modal-close-btn");

  const openProjectModal = (project) => {
    if (!modal || !modalBody) return;

    modalBody.innerHTML = `
      <span class="section-eyebrow">${escapeHtml(project.type)} · ${escapeHtml(project.date)}</span>
      <h3 id="modal-title">${escapeHtml(project.title)}</h3>
      <div class="project-visual modal-visual">${getProjectVisual(project.id)}</div>
      <p>${escapeHtml(project.shortDescription)}</p>
      <h4 style="margin-bottom: 0.55rem; font-size: 1rem;">Key Highlights</h4>
      <ul class="modal-list">
        ${project.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
      </ul>
      <div class="tag-row" style="margin-bottom: 1.5rem;">
        ${project.technologies.map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`).join("")}
      </div>
      <div style="display: flex; flex-wrap: wrap; gap: 0.75rem;">
        ${
          project.repoUrl
            ? `<a class="btn btn-primary btn-sm" href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer">View on GitHub &nearr;</a>`
            : ""
        }
        ${
          project.liveUrl
            ? `<a class="btn btn-secondary btn-sm" href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">Live Demo &nearr;</a>`
            : ""
        }
      </div>
    `;

    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalCloseBtn?.focus();
  };

  const closeProjectModal = () => {
    if (!modal) return;
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  modalCloseBtn?.addEventListener("click", closeProjectModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeProjectModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) {
      closeProjectModal();
    }
  });

  /* ------------------------------------------------------------------------
     Filters, Copy Email, Mobile Menu, Contact Form & Scroll Reveal
     ------------------------------------------------------------------------ */
  const initFilters = () => {
    const buttons = document.querySelectorAll("#project-filters .filter-btn");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderProjects(btn.getAttribute("data-filter") || "all");
      });
    });
  };

  const initCopyEmail = () => {
    const copyBtn = document.getElementById("copy-email-btn");
    const copyLabel = document.getElementById("copy-email-label");
    copyBtn?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(profile.email);
        if (copyLabel) copyLabel.textContent = "Email Copied!";
        showToast(`Copied ${profile.email}`);
        setTimeout(() => {
          if (copyLabel) copyLabel.textContent = "Copy Email";
        }, 2000);
      } catch {
        showToast(profile.email);
      }
    });
  };

  const initMobileMenu = () => {
    const menuBtn = document.getElementById("mobile-menu-btn");
    const navLinks = document.getElementById("nav-links");
    if (!menuBtn || !navLinks) return;

    const closeMenu = () => {
      navLinks.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    };

    menuBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", (e) => {
      if (navLinks.classList.contains("open") && !navLinks.contains(e.target) && !menuBtn.contains(e.target)) {
        closeMenu();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 768 && navLinks.classList.contains("open")) {
        closeMenu();
      }
    });
  };

  const initScrollProgress = () => {
    const bar = document.getElementById("scroll-progress");
    if (!bar) return;

    const updateBar = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      bar.style.width = `${pct}%`;
    };

    window.addEventListener("scroll", updateBar, { passive: true });
    updateBar();
  };

  const initContactForm = () => {
    const form = document.getElementById("contact-form");
    const feedback = document.getElementById("form-feedback");
    const submitBtn = document.getElementById("contact-submit-btn");
    const submitLabel = document.getElementById("contact-submit-label");
    if (!form) return;

    const openMailtoFallback = (name, senderEmail, message) => {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(
        `Hi Dhanashree,\n\n${message}\n\nFrom: ${name}\nEmail: ${senderEmail}`
      );
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    };

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("sender-name")?.value.trim() || "";
      const senderEmail = document.getElementById("sender-email")?.value.trim() || "";
      const message = document.getElementById("sender-message")?.value.trim() || "";
      if (!name || !senderEmail || !message) return;

      if (feedback) {
        feedback.classList.remove("is-error");
        feedback.textContent = "";
      }

      if (window.location.protocol === "file:") {
        openMailtoFallback(name, senderEmail, message);
        form.reset();
        if (feedback) {
          feedback.textContent = "Opened your email app with the message and cleared the form.";
        }
        showToast("Email draft ready!");
        return;
      }

      if (submitBtn) submitBtn.disabled = true;
      if (submitLabel) submitLabel.textContent = "Sending...";

      try {
        const res = await fetch(
          `https://formsubmit.co/ajax/${encodeURIComponent(profile.email)}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json"
            },
            body: JSON.stringify({
              name,
              email: senderEmail,
              message,
              _subject: `Portfolio Message from ${name}`,
              _replyto: senderEmail,
              _template: "table"
            })
          }
        );

        const data = await res.json().catch(() => ({}));
        if (!res.ok || data.success === "false" || data.success === false) {
          throw new Error(data.message || "Unable to send right now.");
        }

        form.reset();
        if (feedback) {
          feedback.textContent = "Message sent! Thank you — I will get back to you soon.";
        }
        showToast("Message sent to Dhanashree!");
      } catch (err) {
        openMailtoFallback(name, senderEmail, message);
        form.reset();
        if (feedback) {
          feedback.textContent =
            "Direct delivery is unavailable right now — opened your email app instead.";
        }
        showToast("Opened email app as fallback");
      } finally {
        if (submitBtn) submitBtn.disabled = false;
        if (submitLabel) submitLabel.textContent = "Send Message";
      }
    });
  };

  const initRevealObserver = () => {
    const elements = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((el) => observer.observe(el));
  };

  const initActiveNavObserver = () => {
    const sections = document.querySelectorAll("main section[id]");
    const navAnchors = document.querySelectorAll("#nav-links a");
    if (!("IntersectionObserver" in window) || !sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navAnchors.forEach((a) => {
            a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
  };

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  initTheme();
  renderProfile();
  renderEducation();
  renderExperience();
  renderProjects("all");
  renderSkills();
  renderMilestones();
  initFilters();
  initCopyEmail();
  initMobileMenu();
  initScrollProgress();
  initContactForm();
  initRevealObserver();
  initActiveNavObserver();
})();
