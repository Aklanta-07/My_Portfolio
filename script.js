/* ==========================================================================
   PORTFOLIO JAVASCRIPT LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Theme Toggle Logic
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    
    // Check local storage or default to light
    const savedTheme = localStorage.getItem('portfolio-theme') || 'light';
    htmlElement.setAttribute('data-theme', savedTheme);
    
    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('portfolio-theme', newTheme);
    });

    // 2. Mobile Navigation Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    
    const toggleMenu = () => {
        const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', !isExpanded);
        menuToggle.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        // Prevent body scrolling when mobile menu is open
        document.body.style.overflow = !isExpanded ? 'hidden' : '';
    };

    menuToggle.addEventListener('click', toggleMenu);

    // Close menu when a link is clicked
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Close mobile menu on window resize if screen goes larger than 768px
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768 && mobileMenu.classList.contains('active')) {
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // 3. Scroll Progress Indicator & Header Scroll Styling
    const scrollProgress = document.getElementById('scroll-progress');
    const header = document.querySelector('.header');
    const backToTopBtn = document.getElementById('back-to-top');

    const handleScroll = () => {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
        
        scrollProgress.style.width = `${progress}%`;
        
        // Header scroll behavior
        if (window.scrollY > 20) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Back to top button visibility
        if (window.scrollY > 400) {
            backToTopBtn.classList.add('active');
        } else {
            backToTopBtn.classList.remove('active');
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial run on load

    // Back to top click handler
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // 4. Typewriter Effect
    const typeTextSpan = document.querySelector('.typing-text');
    const words = [
        "Java 21 & Spring Boot APIs",
        "Spring Cloud & Microservices",
        "OAuth 2.0 & Keycloak Auth",
        "Low-Level Designs (LLD)",
        "Resilient Audit Engines",
        "Full-Stack Platforms"
    ];
    const typingDelay = 90;
    const erasingDelay = 50;
    const newWordDelay = 2200;
    let wordIndex = 0;
    let charIndex = 0;

    function type() {
        if (charIndex < words[wordIndex].length) {
            typeTextSpan.textContent += words[wordIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingDelay);
        } else {
            setTimeout(erase, newWordDelay);
        }
    }

    function erase() {
        if (charIndex > 0) {
            typeTextSpan.textContent = words[wordIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingDelay);
        } else {
            wordIndex++;
            if (wordIndex >= words.length) wordIndex = 0;
            setTimeout(type, typingDelay + 400);
        }
    }

    // Start Typewriter
    if (words.length && typeTextSpan) {
        setTimeout(type, newWordDelay);
    }

    // 5. Active Link Spy Scrolling
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    const spyScroll = () => {
        let currentSectionId = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120; // offset to compensate for sticky header
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', spyScroll);
    spyScroll(); // Initial spy check

    // 6. Scroll Reveal Animations (Intersection Observer)
    const revealItems = document.querySelectorAll('.reveal-item');
    
    const revealObserverOptions = {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, revealObserverOptions);

    revealItems.forEach(item => {
        revealObserver.observe(item);
    });

    // 7. Contact Form Simulation
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('.btn-submit');
            const submitBtnText = submitBtn.querySelector('span');
            const submitBtnIcon = submitBtn.querySelector('i');
            
            const originalText = submitBtnText.textContent;
            const originalIconClass = submitBtnIcon.className;
            
            submitBtnText.textContent = 'Sending...';
            submitBtnIcon.className = 'fa-solid fa-circle-notch fa-spin';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                submitBtnText.textContent = originalText;
                submitBtnIcon.className = originalIconClass;
                submitBtn.disabled = false;
                
                formStatus.className = 'form-status-msg success';
                formStatus.innerHTML = '<i class="fa-solid fa-circle-check"></i> Thank you! Your message has been sent successfully.';
                
                contactForm.reset();
                
                setTimeout(() => {
                    formStatus.style.opacity = '0';
                    setTimeout(() => {
                        formStatus.innerHTML = '';
                        formStatus.style.opacity = '1';
                    }, 300);
                }, 5000);
                
            }, 1800);
        });
    }

    // 8. Project Category Filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const categories = (card.getAttribute('data-category') || '').split(' ');
                if (filterValue === 'all' || categories.includes(filterValue)) {
                    card.classList.remove('hide');
                } else {
                    card.classList.add('hide');
                }
            });
        });
    });

    // 9. Project Architecture & Roadmap Modals
    const setupModal = (openBtnId, closeBtnId, modalId) => {
        const openBtn = document.getElementById(openBtnId);
        const closeBtn = document.getElementById(closeBtnId);
        const modal = document.getElementById(modalId);

        if (!openBtn || !modal) return;

        const openModal = () => {
            modal.classList.add('active');
            modal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        };

        const closeModal = () => {
            modal.classList.remove('active');
            modal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        };

        openBtn.addEventListener('click', openModal);
        if (closeBtn) closeBtn.addEventListener('click', closeModal);

        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                closeModal();
            }
        });
    };

    setupModal('open-ai-roadmap-btn', 'close-modal-btn', 'ai-roadmap-modal');
    setupModal('open-cinebook-modal-btn', 'close-cinebook-modal-btn', 'cinebook-modal');

    // 10. LeetCode Live Profile Integration & UI Interactivity
    initLeetCodeProfile();
});

function initLeetCodeProfile() {
    const username = 'Aklanta_Swain';
    const cacheKey = `lc_profile_cache_${username}_v1`;
    const cacheTtlMs = 30 * 60 * 1000; // 30 minutes

    const fallbackData = {
        totalSolved: 248,
        totalQuestions: 4143,
        easySolved: 124,
        totalEasy: 980,
        mediumSolved: 114,
        totalMedium: 2162,
        hardSolved: 10,
        totalHard: 1001,
        ranking: 686734,
        contributionPoint: 1024,
        activeDays: 141,
        acceptedSubmissions: 363,
        recentSubmissions: [
            { title: 'Add One Row to Tree', titleSlug: 'add-one-row-to-tree', lang: 'java' },
            { title: 'Replace Elements in an Array', titleSlug: 'replace-elements-in-an-array', lang: 'java' },
            { title: 'Create Binary Tree From Descriptions', titleSlug: 'create-binary-tree-from-descriptions', lang: 'java' },
            { title: 'Binary Tree Pruning', titleSlug: 'binary-tree-pruning', lang: 'java' }
        ],
        submissionCalendar: null,
        source: 'snapshot'
    };

    const donutWrap = document.querySelector('.lc-donut-wrap');
    document.querySelectorAll('.lc-diff-item').forEach(item => {
        const diff = item.getAttribute('data-diff');
        if (!donutWrap || !diff) return;
        item.addEventListener('mouseenter', () => donutWrap.classList.add(`highlight-${diff}`));
        item.addEventListener('mouseleave', () => donutWrap.classList.remove(`highlight-${diff}`));
    });

    const formatNum = (n) => Number(n || 0).toLocaleString('en-US');

    const renderHeatmap = (calendarObj) => {
        const grid = document.getElementById('lc-heatmap-grid');
        if (!grid) return;
        grid.innerHTML = '';

        const totalDays = 112; // 16 weeks * 7 days
        const dayCounts = new Map();

        if (calendarObj && typeof calendarObj === 'object') {
            Object.entries(calendarObj).forEach(([ts, count]) => {
                const date = new Date(Number(ts) * 1000);
                if (!Number.isNaN(date.getTime())) {
                    const key = date.toISOString().slice(0, 10);
                    dayCounts.set(key, (dayCounts.get(key) || 0) + Number(count || 0));
                }
            });
        }

        const today = new Date();
        today.setUTCHours(0, 0, 0, 0);

        for (let i = totalDays - 1; i >= 0; i--) {
            const d = new Date(today);
            d.setUTCDate(today.getUTCDate() - i);
            const key = d.toISOString().slice(0, 10);
            const count = dayCounts.get(key) || 0;

            const cell = document.createElement('span');
            let level = '';
            if (count >= 6) level = 'l4';
            else if (count >= 4) level = 'l3';
            else if (count >= 2) level = 'l2';
            else if (count >= 1) level = 'l1';

            cell.className = level ? `hm-cell ${level}` : 'hm-cell';
            cell.title = calendarObj
                ? `${key}: ${count} submission${count === 1 ? '' : 's'}`
                : `${key}`;
            grid.appendChild(cell);
        }
    };

    const renderRecent = (submissions) => {
        const list = document.getElementById('lc-recent-list');
        if (!list || !Array.isArray(submissions) || submissions.length === 0) return;

        const accepted = submissions
            .filter(item => !item.statusDisplay || item.statusDisplay === 'Accepted')
            .slice(0, 4);

        if (accepted.length === 0) return;
        list.innerHTML = '';

        accepted.forEach(item => {
            const li = document.createElement('li');
            const a = document.createElement('a');
            const slug = String(item.titleSlug || '').replace(/[^a-zA-Z0-9-_]/g, '');
            a.href = slug ? `https://leetcode.com/problems/${slug}/` : `https://leetcode.com/u/${username}/`;
            a.target = '_blank';
            a.rel = 'noopener noreferrer';

            const titleSpan = document.createElement('span');
            titleSpan.className = 'lc-prob-title';
            const icon = document.createElement('i');
            icon.className = 'fa-solid fa-circle-check';
            titleSpan.appendChild(icon);
            titleSpan.appendChild(document.createTextNode(` ${item.title || 'Solved Problem'}`));

            const metaSpan = document.createElement('span');
            metaSpan.className = 'lc-prob-meta';
            metaSpan.textContent = (item.lang || 'Java').toUpperCase();

            a.appendChild(titleSpan);
            a.appendChild(metaSpan);
            li.appendChild(a);
            list.appendChild(li);
        });
    };

    const applyStats = (data) => {
        const totalSolved = Number(data.totalSolved) || 0;
        const totalQuestions = Number(data.totalQuestions) || 4143;
        const easySolved = Number(data.easySolved) || 0;
        const totalEasy = Number(data.totalEasy) || 980;
        const mediumSolved = Number(data.mediumSolved) || 0;
        const totalMedium = Number(data.totalMedium) || 2162;
        const hardSolved = Number(data.hardSolved) || 0;
        const totalHard = Number(data.totalHard) || 1001;

        const setText = (id, value) => {
            const el = document.getElementById(id);
            if (el) el.textContent = value;
        };

        setText('lc-total-solved', formatNum(totalSolved));
        setText('lc-total-questions', formatNum(totalQuestions));
        setText('lc-easy-solved', formatNum(easySolved));
        setText('lc-easy-total', formatNum(totalEasy));
        setText('lc-medium-solved', formatNum(mediumSolved));
        setText('lc-medium-total', formatNum(totalMedium));
        setText('lc-hard-solved', formatNum(hardSolved));
        setText('lc-hard-total', formatNum(totalHard));
        setText('lc-rank', data.ranking ? `#${formatNum(data.ranking)}` : 'Active');
        setText('lc-active-days', formatNum(data.activeDays));
        setText('lc-accepted-subs', formatNum(data.acceptedSubmissions));
        setText('lc-contribution', formatNum(data.contributionPoint));

        setText('about-dsa-count', `${totalSolved}+`);
        setText('ach-lc-count', `${totalSolved}+`);
        setText('resume-dsa-tag', `${totalSolved}+ LeetCode`);

        const medHardPct = totalSolved > 0
            ? Math.round(((mediumSolved + hardSolved) / totalSolved) * 100)
            : 0;
        setText('lc-med-hard-ratio', `${medHardPct}% Med+Hard`);

        const setBar = (id, solved, total) => {
            const bar = document.getElementById(id);
            if (!bar || !total) return;
            const pct = Math.min(100, Math.max(1.5, (solved / total) * 100));
            bar.style.width = `${pct.toFixed(2)}%`;
        };
        setBar('lc-easy-bar', easySolved, totalEasy);
        setBar('lc-medium-bar', mediumSolved, totalMedium);
        setBar('lc-hard-bar', hardSolved, totalHard);

        // Update SVG Donut Segments
        const radius = 72;
        const circumference = 2 * Math.PI * radius;
        const sum = easySolved + mediumSolved + hardSolved || 1;
        const easyLen = (easySolved / sum) * circumference;
        const medLen = (mediumSolved / sum) * circumference;
        const hardLen = (hardSolved / sum) * circumference;

        const easySeg = document.getElementById('lc-ring-easy');
        const medSeg = document.getElementById('lc-ring-medium');
        const hardSeg = document.getElementById('lc-ring-hard');

        if (easySeg && medSeg && hardSeg) {
            easySeg.setAttribute('stroke-dasharray', `${easyLen.toFixed(2)} ${circumference.toFixed(2)}`);
            easySeg.setAttribute('stroke-dashoffset', '0');

            medSeg.setAttribute('stroke-dasharray', `${medLen.toFixed(2)} ${circumference.toFixed(2)}`);
            medSeg.setAttribute('stroke-dashoffset', (-easyLen).toFixed(2));

            hardSeg.setAttribute('stroke-dasharray', `${hardLen.toFixed(2)} ${circumference.toFixed(2)}`);
            hardSeg.setAttribute('stroke-dashoffset', (-(easyLen + medLen)).toFixed(2));
        }

        const syncPill = document.getElementById('lc-sync-status');
        const syncLabel = document.getElementById('lc-sync-label');
        if (syncPill && syncLabel) {
            if (data.source === 'live' || data.source === 'cache') {
                syncPill.classList.remove('is-cached');
                syncLabel.textContent = data.source === 'live' ? 'Live Synced' : 'Synced';
            } else {
                syncPill.classList.add('is-cached');
                syncLabel.textContent = 'Verified Snapshot';
            }
        }

        renderRecent(data.recentSubmissions);
        renderHeatmap(data.submissionCalendar);
    };

    const normalizeFaisalPayload = (raw) => {
        if (!raw || typeof raw.totalSolved !== 'number') return null;
        const acAll = Array.isArray(raw.matchedUserStats?.acSubmissionNum)
            ? raw.matchedUserStats.acSubmissionNum.find(x => x.difficulty === 'All')
            : null;
        const calKeys = raw.submissionCalendar && typeof raw.submissionCalendar === 'object'
            ? Object.keys(raw.submissionCalendar).length
            : fallbackData.activeDays;

        return {
            totalSolved: raw.totalSolved,
            totalQuestions: raw.totalQuestions || fallbackData.totalQuestions,
            easySolved: raw.easySolved ?? fallbackData.easySolved,
            totalEasy: raw.totalEasy || fallbackData.totalEasy,
            mediumSolved: raw.mediumSolved ?? fallbackData.mediumSolved,
            totalMedium: raw.totalMedium || fallbackData.totalMedium,
            hardSolved: raw.hardSolved ?? fallbackData.hardSolved,
            totalHard: raw.totalHard || fallbackData.totalHard,
            ranking: raw.ranking || fallbackData.ranking,
            contributionPoint: raw.contributionPoint ?? fallbackData.contributionPoint,
            activeDays: calKeys,
            acceptedSubmissions: acAll?.submissions || fallbackData.acceptedSubmissions,
            recentSubmissions: Array.isArray(raw.recentSubmissions) && raw.recentSubmissions.length
                ? raw.recentSubmissions
                : fallbackData.recentSubmissions,
            submissionCalendar: raw.submissionCalendar || null,
            source: 'live'
        };
    };

    const normalizeHerokuPayload = (raw) => {
        if (!raw || raw.status !== 'success' || typeof raw.totalSolved !== 'number') return null;
        const calKeys = raw.submissionCalendar && typeof raw.submissionCalendar === 'object'
            ? Object.keys(raw.submissionCalendar).length
            : fallbackData.activeDays;
        return {
            totalSolved: raw.totalSolved,
            totalQuestions: raw.totalQuestions || fallbackData.totalQuestions,
            easySolved: raw.easySolved ?? fallbackData.easySolved,
            totalEasy: raw.totalEasy || fallbackData.totalEasy,
            mediumSolved: raw.mediumSolved ?? fallbackData.mediumSolved,
            totalMedium: raw.totalMedium || fallbackData.totalMedium,
            hardSolved: raw.hardSolved ?? fallbackData.hardSolved,
            totalHard: raw.totalHard || fallbackData.totalHard,
            ranking: raw.ranking || fallbackData.ranking,
            contributionPoint: raw.contributionPoints ?? fallbackData.contributionPoint,
            activeDays: calKeys,
            acceptedSubmissions: fallbackData.acceptedSubmissions,
            recentSubmissions: fallbackData.recentSubmissions,
            submissionCalendar: raw.submissionCalendar || null,
            source: 'live'
        };
    };

    // Check fresh localStorage cache first
    try {
        const cachedRaw = localStorage.getItem(cacheKey);
        if (cachedRaw) {
            const parsed = JSON.parse(cachedRaw);
            if (parsed && parsed.timestamp && (Date.now() - parsed.timestamp) < cacheTtlMs && parsed.data) {
                applyStats({ ...parsed.data, source: 'cache' });
                return;
            }
        }
    } catch (_) {
        // Ignore storage errors
    }

    // Apply verified snapshot immediately so UI never flashes empty, then hydrate live
    applyStats(fallbackData);

    const fetchWithTimeout = async (url, ms = 6500) => {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), ms);
        try {
            const res = await fetch(url, { signal: controller.signal });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            return await res.json();
        } finally {
            clearTimeout(timer);
        }
    };

    (async () => {
        let normalized = null;
        try {
            const primary = await fetchWithTimeout(`https://leetcode-api-faisalshohag.vercel.app/${username}`);
            normalized = normalizeFaisalPayload(primary);
        } catch (_) {
            // Try secondary endpoint
        }

        if (!normalized) {
            try {
                const secondary = await fetchWithTimeout(`https://leetcode-stats-api.herokuapp.com/${username}`);
                normalized = normalizeHerokuPayload(secondary);
            } catch (_) {
                // Keep fallback snapshot
            }
        }

        if (normalized) {
            applyStats(normalized);
            try {
                localStorage.setItem(cacheKey, JSON.stringify({
                    timestamp: Date.now(),
                    data: normalized
                }));
            } catch (_) {
                // Ignore storage quota errors
            }
        }
    })();
}
