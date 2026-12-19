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
            <h3 class="skill-group-title">${escapeHtml(group.title)}</h3>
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
            <span class="bento-category">${escapeHtml(m.category)}</span>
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

    menuBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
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
  initContactForm();
  initRevealObserver();
  initActiveNavObserver();
})();
