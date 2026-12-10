(() => {
    const DATA = window.PORTFOLIO_DATA;
    if (!DATA) return;

    const $ = (sel, root = document) => root.querySelector(sel);
    const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    /* ================= Toast ================= */
    let toastTimer;
    function showToast(message) {
        const toast = $("#toast");
        toast.textContent = message;
        toast.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
    }

    async function copyText(text, label = "Teks") {
        try {
            await navigator.clipboard.writeText(text);
            showToast(`${label} berhasil disalin!`);
        } catch {
            const ta = document.createElement("textarea");
            ta.value = text;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand("copy");
            ta.remove();
            showToast(`${label} berhasil disalin!`);
        }
    }

    /* ================= Theme Toggle ================= */
    const html = document.documentElement;
    const savedTheme = localStorage.getItem("portfolio_theme");
    if (savedTheme === "light" || savedTheme === "dark") {
        html.setAttribute("data-theme", savedTheme);
    }

    function toggleTheme() {
        const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
        html.setAttribute("data-theme", next);
        localStorage.setItem("portfolio_theme", next);
        showToast(next === "dark" ? "Mode Gelap aktif" : "Mode Terang aktif");
    }

    $("#themeToggle").addEventListener("click", toggleTheme);

    /* ================= Live WIB Clock ================= */
    function updateClock() {
        const el = $("#localClock span");
        if (!el) return;
        try {
            const now = new Date();
            const fmt = new Intl.DateTimeFormat("id-ID", {
                timeZone: DATA.profile.timezone || "Asia/Jakarta",
                hour: "2-digit",
                minute: "2-digit",
                hour12: false
            }).format(now);
            el.textContent = `${fmt} WIB`;
        } catch {
            el.textContent = "WIB";
        }
    }
    updateClock();
    setInterval(updateClock, 30000);

    /* ================= Render Hero / Bento ================= */
    $("#statusText").textContent = DATA.profile.statusText;
    $("#heroBio").textContent = DATA.profile.bio;
    $("#currentYear").textContent = new Date().getFullYear();

    $("#heroRoles").innerHTML = DATA.profile.roles
        .map((r) => `<span class="role-chip">${r}</span>`)
        .join("");

    $("#copyEmailHero").addEventListener("click", () => {
        copyText(DATA.profile.email, "Email");
    });

    // Stats
    $("#statsGrid").innerHTML = DATA.stats
        .map(
            (s) => `
            <div class="stat-item">
                <span class="stat-value" data-target="${s.value}" data-decimals="${s.decimals || 0}" data-suffix="${s.suffix || ""}">0</span>
                <span class="stat-label">${s.label}</span>
            </div>`
        )
        .join("");

    // Education
    $("#educationList").innerHTML = DATA.education
        .map(
            (e) => `
            <div class="edu-item">
                <h4>${e.school}</h4>
                <span class="edu-degree">${e.degree}</span>
                <div class="edu-meta">
                    <span class="edu-highlight">${e.highlight}</span>
                    <span>${e.period}</span>
                </div>
            </div>`
        )
        .join("");

    // Hero Socials
    const heroSocialItems = [
        { name: "GitHub", icon: "bi-github", url: DATA.profile.socials.github },
        { name: "LinkedIn", icon: "bi-linkedin", url: DATA.profile.socials.linkedin },
        { name: "Instagram", icon: "bi-instagram", url: DATA.profile.socials.instagram },
        { name: "WhatsApp", icon: "bi-whatsapp", url: `https://wa.me/${DATA.profile.whatsappNumber}` }
    ];
    $("#heroSocials").innerHTML = heroSocialItems
        .map(
            (s) => `
            <a href="${s.url}" target="_blank" rel="noopener noreferrer" class="social-pill">
                <span><i class="bi ${s.icon}"></i> ${s.name}</span>
                <i class="bi bi-arrow-up-right"></i>
            </a>`
        )
        .join("");

    /* ================= Tech Marquee ================= */
    const allTech = DATA.skills.flatMap((g) => g.items);
    const marqueeHTML = [...allTech, ...allTech]
        .map((t) => `<span class="marquee-item">${t}</span>`)
        .join("");
    $("#techMarquee").innerHTML = marqueeHTML;

    /* ================= Render Projects & Filter ================= */
    const projectCategories = ["Semua", ...new Set(DATA.projects.map((p) => p.category))];
    let activeProjectFilter = "Semua";

    function renderProjectFilters() {
        $("#projectFilters").innerHTML = projectCategories
            .map((cat) => {
                const count =
                    cat === "Semua"
                        ? DATA.projects.length
                        : DATA.projects.filter((p) => p.category === cat).length;
                return `
                    <button class="filter-pill ${cat === activeProjectFilter ? "active" : ""}" data-cat="${cat}" role="tab" aria-selected="${cat === activeProjectFilter}">
                        ${cat}
                        <span class="pill-count">${count}</span>
                    </button>`;
            })
            .join("");

        $$("#projectFilters button.filter-pill").forEach((btn) => {
            btn.addEventListener("click", () => {
                activeProjectFilter = btn.dataset.cat;
                renderProjectFilters();
                renderProjects();
            });
        });
    }

    function renderProjects() {
        const list =
            activeProjectFilter === "Semua"
                ? DATA.projects
                : DATA.projects.filter((p) => p.category === activeProjectFilter);

        $("#projectsGrid").innerHTML = list
            .map(
                (p) => `
                <article class="project-card spotlight-card" data-id="${p.id}" tabindex="0" role="button" aria-label="Lihat detail ${p.name}">
                    <div class="project-thumb">
                        <img src="${p.image}" alt="${p.name}" loading="lazy" decoding="async">
                        <div class="project-badges">
                            <span class="mono-tag">${p.category}</span>
                            <span class="mono-tag">${p.year}</span>
                        </div>
                    </div>
                    <div class="project-body">
                        <div class="project-title-row">
                            <h3>${p.name}</h3>
                            <i class="bi bi-arrow-up-right project-arrow"></i>
                        </div>
                        <p class="project-desc">${p.desc}</p>
                        <div class="project-tech">
                            ${p.tech.map((t) => `<span class="tech-tag">${t}</span>`).join("")}
                        </div>
                    </div>
                </article>`
            )
            .join("");

        $$("#projectsGrid .project-card").forEach((card) => {
            const open = () => openProjectModal(card.dataset.id);
            card.addEventListener("click", open);
            card.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    open();
                }
            });
        });
        bindSpotlights();
    }

    renderProjectFilters();
    renderProjects();

    /* ================= Project Detail Modal ================= */
    const projectModal = $("#projectModal");

    function openProjectModal(id) {
        const project = DATA.projects.find((p) => p.id === id);
        if (!project) return;

        $("#pmImage").src = project.image;
        $("#pmImage").alt = project.name;
        $("#pmCategory").textContent = project.category;
        $("#pmYear").textContent = project.year;
        $("#pmStatus").textContent = project.status;
        $("#pmTitle").textContent = project.name;
        $("#pmDesc").textContent = project.desc;
        $("#pmTech").innerHTML = project.tech
            .map((t) => `<span class="tech-tag">${t}</span>`)
            .join("");

        $("#pmLinks").innerHTML = project.links
            .map(
                (l) => `
                <a href="${l.url}" target="_blank" rel="noopener noreferrer" class="btn ${l.primary ? "btn--primary" : "btn--secondary"}">
                    <i class="bi ${l.icon}"></i>
                    ${l.label}
                </a>`
            )
            .join("");

        openModal(projectModal);
    }

    $("#projectModalClose").addEventListener("click", () => closeModal(projectModal));

    /* ================= Render Experience ================= */
    $("#countInternships").textContent = DATA.internships.length;
    $("#countOrganizations").textContent = DATA.organizations.length;
    $("#countCommittees").textContent = DATA.committees.length;

    $("#panel-internships").innerHTML = `
        <div class="timeline">
            ${DATA.internships
                .map(
                    (item) => `
                <article class="timeline-item spotlight-card">
                    <span class="timeline-dot" aria-hidden="true"></span>
                    <div class="timeline-head">
                        <div class="timeline-title-wrap">
                            <div class="exp-icon-box"><i class="bi ${item.icon}"></i></div>
                            <div>
                                <h3>${item.title}</h3>
                                <div class="timeline-company">${item.company}</div>
                            </div>
                        </div>
                        <span class="timeline-period">${item.period}</span>
                    </div>
                    <ul class="timeline-points">
                        ${item.points.map((pt) => `<li>${pt}</li>`).join("")}
                    </ul>
                </article>`
                )
                .join("")}
        </div>`;

    const renderCompactExp = (items) => `
        <div class="exp-compact-grid">
            ${items
                .map(
                    (item) => `
                <article class="exp-compact-card spotlight-card">
                    <div class="exp-icon-box"><i class="bi ${item.icon}"></i></div>
                    <div>
                        <h4>${item.title}</h4>
                        <p>${item.position}</p>
                        <small>${item.period}</small>
                    </div>
                </article>`
                )
                .join("")}
        </div>`;

    $("#panel-organizations").innerHTML = renderCompactExp(DATA.organizations);
    $("#panel-committees").innerHTML = renderCompactExp(DATA.committees);

    $$(".exp-tab").forEach((tab) => {
        tab.addEventListener("click", () => {
            const target = tab.dataset.tab;
            $$(".exp-tab").forEach((t) => {
                t.classList.toggle("active", t === tab);
                t.setAttribute("aria-selected", t === tab);
            });
            $$(".exp-panel").forEach((p) => {
                p.classList.toggle("active", p.id === `panel-${target}`);
            });
        });
    });

    /* ================= Render Skills ================= */
    $("#skillsGrid").innerHTML = DATA.skills
        .map(
            (group) => `
            <div class="bento-card skill-card spotlight-card reveal">
                <div class="skill-card-head">
                    <div class="exp-icon-box"><i class="bi ${group.icon}"></i></div>
                    <h3>${group.group}</h3>
                </div>
                <p class="skill-card-desc">${group.desc}</p>
                <div class="skill-chips">
                    ${group.items.map((item) => `<span class="skill-chip">${item}</span>`).join("")}
                </div>
            </div>`
        )
        .join("");

    /* ================= Render Awards & Lightbox ================= */
    const awardTags = ["Semua", ...new Set(DATA.awards.map((a) => a.tag))];
    let activeAwardTag = "Semua";
    let filteredAwards = [...DATA.awards];
    let currentCertIndex = 0;

    function renderAwardFilters() {
        $("#awardFilters").innerHTML = awardTags
            .map((tag) => {
                const count =
                    tag === "Semua"
                        ? DATA.awards.length
                        : DATA.awards.filter((a) => a.tag === tag).length;
                return `
                    <button class="filter-pill ${tag === activeAwardTag ? "active" : ""}" data-tag="${tag}" role="tab" aria-selected="${tag === activeAwardTag}">
                        ${tag}
                        <span class="pill-count">${count}</span>
                    </button>`;
            })
            .join("");

        $$("#awardFilters .filter-pill").forEach((btn) => {
            btn.addEventListener("click", () => {
                activeAwardTag = btn.dataset.tag;
                renderAwardFilters();
                renderAwards();
            });
        });
    }

    function renderAwards() {
        filteredAwards =
            activeAwardTag === "Semua"
                ? [...DATA.awards]
                : DATA.awards.filter((a) => a.tag === activeAwardTag);

        $("#awardsGrid").innerHTML = filteredAwards
            .map(
                (a, idx) => `
                <article class="award-card" data-idx="${idx}" tabindex="0" role="button" aria-label="Lihat sertifikat ${a.title}">
                    <div class="award-thumb">
                        <img src="${a.image}" alt="${a.title}" loading="lazy" decoding="async">
                        <div class="award-hover-cue">
                            <i class="bi bi-arrows-fullscreen"></i>
                            Lihat Sertifikat
                        </div>
                    </div>
                    <div class="award-body">
                        <div class="award-meta">
                            <span>${a.tag}</span>
                            <span>${a.year}</span>
                        </div>
                        <h3>${a.title}</h3>
                        <p>${a.desc}</p>
                    </div>
                </article>`
            )
            .join("");

        $$("#awardsGrid .award-card").forEach((card) => {
            const open = () => openCertLightbox(Number(card.dataset.idx));
            card.addEventListener("click", open);
            card.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    open();
                }
            });
        });
    }

    const certModal = $("#certModal");
    function updateCertView() {
        const item = filteredAwards[currentCertIndex];
        if (!item) return;
        $("#cmImage").src = item.image;
        $("#cmImage").alt = item.title;
        $("#cmMeta").textContent = `${item.tag} · ${item.year}`;
        $("#cmTitle").textContent = item.title;
        $("#cmDesc").textContent = item.desc;
        $("#cmCounter").textContent = `${currentCertIndex + 1} / ${filteredAwards.length}`;
    }

    function openCertLightbox(index) {
        currentCertIndex = index;
        updateCertView();
        openModal(certModal);
    }

    $("#certPrev").addEventListener("click", () => {
        currentCertIndex = (currentCertIndex - 1 + filteredAwards.length) % filteredAwards.length;
        updateCertView();
    });

    $("#certNext").addEventListener("click", () => {
        currentCertIndex = (currentCertIndex + 1) % filteredAwards.length;
        updateCertView();
    });

    $("#certModalClose").addEventListener("click", () => closeModal(certModal));
    $("#cmImage").addEventListener("contextmenu", (e) => e.preventDefault());

    // Touch swipe left/right on certificate lightbox for mobile
    let touchStartX = 0;
    const certStage = $(".cert-stage");
    certStage.addEventListener(
        "touchstart",
        (e) => {
            touchStartX = e.changedTouches[0].clientX;
        },
        { passive: true }
    );
    certStage.addEventListener(
        "touchend",
        (e) => {
            const dx = e.changedTouches[0].clientX - touchStartX;
            if (Math.abs(dx) > 45) {
                if (dx < 0) $("#certNext").click();
                else $("#certPrev").click();
            }
        },
        { passive: true }
    );

    renderAwardFilters();
    renderAwards();

    /* ================= Contact Cards & Composer ================= */
    const contactItems = [
        {
            title: "Email",
            icon: "bi-envelope-fill",
            value: DATA.profile.email,
            href: `mailto:${DATA.profile.email}`,
            actionLabel: "Kirim Email",
            copyable: true
        },
        {
            title: "WhatsApp",
            icon: "bi-whatsapp",
            value: DATA.profile.phone,
            href: `https://wa.me/${DATA.profile.whatsappNumber}`,
            actionLabel: "Chat WA",
            copyable: true
        },
        {
            title: "GitHub",
            icon: "bi-github",
            value: DATA.profile.socials.githubLabel,
            href: DATA.profile.socials.github,
            actionLabel: "Buka Repo",
            copyable: false
        },
        {
            title: "Instagram",
            icon: "bi-instagram",
            value: DATA.profile.socials.instagramLabel,
            href: DATA.profile.socials.instagram,
            actionLabel: "Lihat Profil",
            copyable: false
        }
    ];

    $("#contactCards").innerHTML = contactItems
        .map(
            (c) => `
            <div class="contact-card spotlight-card">
                <div class="contact-card-top">
                    <h4>${c.title}</h4>
                    <i class="bi ${c.icon}"></i>
                </div>
                <div class="contact-card-value">${c.value}</div>
                <div class="contact-card-actions">
                    <a href="${c.href}" target="_blank" rel="noopener noreferrer" class="mini-link">
                        ${c.actionLabel} <i class="bi bi-arrow-up-right"></i>
                    </a>
                    ${
                        c.copyable
                            ? `<button type="button" class="mini-link copy-contact-btn" data-copy="${c.value}" data-label="${c.title}">
                                <i class="bi bi-clipboard"></i> Salin
                               </button>`
                            : ""
                    }
                </div>
            </div>`
        )
        .join("");

    $$(".copy-contact-btn").forEach((btn) => {
        btn.addEventListener("click", () => copyText(btn.dataset.copy, btn.dataset.label));
    });

    function getComposerData() {
        const name = $("#msgName").value.trim();
        const topic = $("#msgTopic").value;
        const body = $("#msgBody").value.trim();
        if (!name || !body) {
            showToast("Isi nama dan pesan terlebih dahulu ya.");
            return null;
        }
        return { name, topic, body };
    }

    $("#sendViaWa").addEventListener("click", () => {
        const d = getComposerData();
        if (!d) return;
        const text = `Halo Prasetyo, saya ${d.name}.\nTopik: ${d.topic}\n\n${d.body}`;
        window.open(
            `https://wa.me/${DATA.profile.whatsappNumber}?text=${encodeURIComponent(text)}`,
            "_blank",
            "noopener,noreferrer"
        );
    });

    $("#sendViaEmail").addEventListener("click", () => {
        const d = getComposerData();
        if (!d) return;
        const subject = `[Portofolio] ${d.topic} — ${d.name}`;
        const body = `Halo Prasetyo,\n\nSaya ${d.name}.\n\n${d.body}`;
        window.open(
            `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(DATA.profile.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
            "_blank",
            "noopener,noreferrer"
        );
    });

    /* ================= Modal Helpers ================= */
    function openModal(el) {
        el.classList.add("open");
        el.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    }

    function closeModal(el) {
        el.classList.remove("open");
        el.setAttribute("aria-hidden", "true");
        if (!$$(".modal-backdrop.open").length) {
            document.body.style.overflow = "";
        }
    }

    $$(".modal-backdrop").forEach((backdrop) => {
        backdrop.addEventListener("click", (e) => {
            if (e.target === backdrop) closeModal(backdrop);
        });
    });

    /* ================= Command Palette (Ctrl+K) ================= */
    const cmdModal = $("#cmdModal");
    const cmdInput = $("#cmdInput");
    const cmdList = $("#cmdList");
    let cmdSelected = 0;
    let currentCmdItems = [];

    const baseCommands = [
        { label: "Ke Bagian Tentang", group: "Navigasi", icon: "bi-person", action: () => scrollToSection("#about") },
        { label: "Ke Bagian Proyek", group: "Navigasi", icon: "bi-grid", action: () => scrollToSection("#projects") },
        { label: "Ke Bagian Pengalaman", group: "Navigasi", icon: "bi-briefcase", action: () => scrollToSection("#experience") },
        { label: "Ke Bagian Skills", group: "Navigasi", icon: "bi-tools", action: () => scrollToSection("#skills") },
        { label: "Ke Bagian Sertifikat", group: "Navigasi", icon: "bi-award", action: () => scrollToSection("#awards") },
        { label: "Ke Bagian Kontak", group: "Navigasi", icon: "bi-envelope", action: () => scrollToSection("#contact") },
        { label: "Ganti Tema (Gelap / Terang)", group: "Aksi", icon: "bi-circle-half", action: toggleTheme },
        { label: "Salin Alamat Email", group: "Aksi", icon: "bi-clipboard", action: () => copyText(DATA.profile.email, "Email") },
        { label: "Unduh CV (PDF)", group: "Aksi", icon: "bi-file-earmark-arrow-down", action: () => window.open(DATA.profile.cvUrl, "_blank") },
        { label: "Lihat Proyek Video (Google Drive)", group: "Aksi", icon: "bi-film", action: () => window.open(DATA.profile.videoPortfolioUrl, "_blank") },
        { label: "Chat WhatsApp", group: "Aksi", icon: "bi-whatsapp", action: () => window.open(`https://wa.me/${DATA.profile.whatsappNumber}`, "_blank") },
        { label: "Buka GitHub", group: "Aksi", icon: "bi-github", action: () => window.open(DATA.profile.socials.github, "_blank") },
        ...DATA.projects.map((p) => ({
            label: p.name,
            group: `Proyek · ${p.year}`,
            icon: "bi-folder2-open",
            action: () => {
                scrollToSection("#projects");
                setTimeout(() => openProjectModal(p.id), 180);
            }
        }))
    ];

    function scrollToSection(hash) {
        const el = $(hash);
        if (el) el.scrollIntoView({ behavior: "smooth" });
    }

    function renderCommands(query = "") {
        const q = query.trim().toLowerCase();
        currentCmdItems = q
            ? baseCommands.filter(
                  (c) => c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q)
              )
            : baseCommands;

        cmdSelected = 0;

        if (!currentCmdItems.length) {
            cmdList.innerHTML = `<div class="cmd-empty">Tidak ditemukan perintah untuk "${query}"</div>`;
            return;
        }

        cmdList.innerHTML = currentCmdItems
            .map(
                (item, idx) => `
                <button class="cmd-item ${idx === 0 ? "selected" : ""}" data-idx="${idx}">
                    <span class="cmd-item-left">
                        <i class="bi ${item.icon}"></i>
                        <span>${item.label}</span>
                    </span>
                    <span class="cmd-item-group">${item.group}</span>
                </button>`
            )
            .join("");

        $$(".cmd-item", cmdList).forEach((btn) => {
            btn.addEventListener("click", () => executeCommand(Number(btn.dataset.idx)));
        });
    }

    function executeCommand(idx) {
        const item = currentCmdItems[idx];
        if (!item) return;
        closeModal(cmdModal);
        item.action();
    }

    function openCmdPalette() {
        cmdInput.value = "";
        renderCommands("");
        openModal(cmdModal);
        setTimeout(() => cmdInput.focus(), 40);
    }

    $("#cmdTrigger").addEventListener("click", openCmdPalette);
    $("#footerCmdBtn").addEventListener("click", openCmdPalette);

    cmdInput.addEventListener("input", (e) => renderCommands(e.target.value));
    cmdInput.addEventListener("keydown", (e) => {
        if (!currentCmdItems.length) return;
        if (e.key === "ArrowDown") {
            e.preventDefault();
            cmdSelected = (cmdSelected + 1) % currentCmdItems.length;
            updateCmdSelection();
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            cmdSelected = (cmdSelected - 1 + currentCmdItems.length) % currentCmdItems.length;
            updateCmdSelection();
        } else if (e.key === "Enter") {
            e.preventDefault();
            executeCommand(cmdSelected);
        }
    });

    function updateCmdSelection() {
        $$(".cmd-item", cmdList).forEach((el, i) => {
            el.classList.toggle("selected", i === cmdSelected);
            if (i === cmdSelected) el.scrollIntoView({ block: "nearest" });
        });
    }

    /* ================= Global Keyboard Shortcuts ================= */
    document.addEventListener("keydown", (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
            e.preventDefault();
            if (cmdModal.classList.contains("open")) {
                closeModal(cmdModal);
            } else {
                openCmdPalette();
            }
            return;
        }

        if (e.key === "Escape") {
            $$(".modal-backdrop.open").forEach((m) => closeModal(m));
            return;
        }

        if (certModal.classList.contains("open")) {
            if (e.key === "ArrowLeft") $("#certPrev").click();
            if (e.key === "ArrowRight") $("#certNext").click();
        }
    });

    /* ================= Navbar, Mobile Drawer, Scroll Spy & Progress ================= */
    const navbar = $("#navbar");
    const navLinks = $("#navLinks");
    const navToggle = $("#navToggle");
    const scrollProgress = $("#scrollProgress");

    function setMobileNav(open) {
        navLinks.classList.toggle("open", open);
        navToggle.setAttribute("aria-expanded", String(open));
        navToggle.innerHTML = open ? '<i class="bi bi-x-lg"></i>' : '<i class="bi bi-list"></i>';
    }

    navToggle.addEventListener("click", (e) => {
        e.stopPropagation();
        setMobileNav(!navLinks.classList.contains("open"));
    });

    $$(".nav-link").forEach((link) => {
        link.addEventListener("click", () => setMobileNav(false));
    });

    document.addEventListener("click", (e) => {
        if (navLinks.classList.contains("open") && !navbar.contains(e.target)) {
            setMobileNav(false);
        }
    });

    $("#backToTop").addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    const sections = $$("main section[id]");
    function onScroll() {
        const y = window.scrollY;
        navbar.classList.toggle("is-scrolled", y > 16);

        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const pct = maxScroll > 0 ? (y / maxScroll) * 100 : 0;
        scrollProgress.style.width = `${pct}%`;

        let currentId = "about";
        for (const sec of sections) {
            if (sec.offsetTop - 160 <= y) {
                currentId = sec.id;
            }
        }
        $$(".nav-link").forEach((link) => {
            link.classList.toggle("active", link.dataset.section === currentId);
        });
    }

    let scrollTicking = false;
    function handleScroll() {
        if (scrollTicking) return;
        scrollTicking = true;
        requestAnimationFrame(() => {
            onScroll();
            scrollTicking = false;
        });
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    onScroll();

    /* ================= Cursor Spotlight on Cards (desktop hover only) ================= */
    function bindSpotlights() {
        if (!canHover) return;
        $$(".spotlight-card").forEach((card) => {
            if (card.dataset.spotlightBound) return;
            card.dataset.spotlightBound = "1";
            card.addEventListener("mousemove", (e) => {
                const rect = card.getBoundingClientRect();
                card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
                card.style.setProperty("--my", `${e.clientY - rect.top}px`);
            });
        });
    }
    bindSpotlights();

    /* ================= Scroll Reveal & Animated Stats ================= */
    let statsAnimated = false;
    function animateStats() {
        if (statsAnimated) return;
        statsAnimated = true;
        $$(".stat-value").forEach((el) => {
            const target = parseFloat(el.dataset.target);
            const decimals = parseInt(el.dataset.decimals || "0", 10);
            const suffix = el.dataset.suffix || "";
            const duration = 900;
            const start = performance.now();

            function tick(now) {
                const progress = Math.min((now - start) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                const val = target * eased;
                el.textContent = `${decimals > 0 ? val.toFixed(decimals) : Math.round(val)}${suffix}`;
                if (progress < 1) requestAnimationFrame(tick);
            }
            requestAnimationFrame(tick);
        });
    }

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        if (entry.target.classList.contains("bento-card--stats")) {
                            animateStats();
                        }
                        revealObserver.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.05, rootMargin: "0px 0px -10px 0px" }
        );

        $$(".reveal").forEach((el) => revealObserver.observe(el));
    } else {
        $$(".reveal").forEach((el) => el.classList.add("is-visible"));
        animateStats();
    }

    // Ensure hero cards above the fold are always visible immediately
    $$(".hero-section .reveal").forEach((el) => el.classList.add("is-visible"));
    animateStats();
})();
