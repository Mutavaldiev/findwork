document.addEventListener("DOMContentLoaded", () => {

    const html = document.documentElement;
    const loader = document.getElementById("pageLoader");

    // LANGUAGE TRANSLATIONS

    const translations = {
        tg: {
            please_wait: "Лутфан интизор шавед...",
            preparing: "Саҳифа омода шуда истодааст",
            nav_jobs: "Ҷустуҷӯи кор",
            nav_my_jobs: "Корҳои ман",
            nav_company: "Сохтани ширкат",
            nav_post_job: "Эълони кор",
            logout: "Баромадан",
            login: "Ворид шудан",
            register: "Бақайдгирӣ",
            profile: "Профил",
            footer_text: "Имкониятҳоро пайдо кунед. Ояндаи худро созед.",
            footer_made: "Барои имкониятҳои нав сохта шудааст.",
            hero_badge: "Ояндаи касбии шумо аз ин ҷо оғоз мешавад",
            hero_title: "Коре пайдо кунед, ки ояндаи шуморо месозад.",
            hero_description: "Ҷойҳои нави кориро пайдо кунед, бо ширкатҳо шинос шавед ва қадами навбатиро дар касбатон гузоред.",
            explore_jobs: "Дидани ҷойҳои корӣ",
            post_job: "Эълони кор",
            join_now: "Ҳамроҳ шудан",
            available_jobs: "Ҷойҳои корӣ",
            languages: "Забон",
            access: "Дастрасӣ",
            career_growth: "Рушди касбӣ",
            new_opportunities: "Имкониятҳои нав",
            great_teams: "Дастаҳои хуб",
            work_together: "Якҷоя кор кунед",
            trusted_text: "Роҳи беҳтарини пайдо кардани кори нав",
            opportunities: "ИМКОНИЯТҲО",
            latest_jobs: "Ҷойҳои нави корӣ",
            latest_description: "Эълонҳои ширкатҳо ва дастаҳоро бинед.",
            jobs_found: "ҷой ёфт шуд",
            search_placeholder: "Номи кор, ширкат ё ҷой",
            all_categories: "Ҳамаи категорияҳо",
            filter: "Ҷустуҷӯ",
            month: "моҳ",
            no_jobs: "Ҷойи корӣ ёфт нашуд",
            no_jobs_text: "Филтрҳои ҷустуҷӯро тағйир диҳед.",
            clear_filters: "Тоза кардани филтрҳо",
            for_employers: "БАРОИ КОРФАРМОЁН",
            cta_title: "Барои дастаи худ одамони мувофиқро пайдо кунед.",
            cta_text: "Эълон гузоред ва бо одамони корҷӯ шинос шавед.",
            get_started: "Оғоз кардан",
            register_hero_title: "Ояндаи шумо бо як қадам оғоз мешавад.",
            register_hero_text: "Ҳисоб кушоед ва имкониятҳои навро пайдо кунед.",
            benefit_one: "Ҷойҳои нави кориро пайдо кунед",
            benefit_two: "Бо дастаҳо шинос шавед",
            benefit_three: "Касби худро инкишоф диҳед",
            create_account: "Сохтани ҳисоб",
            register_subtitle: "Маълумоти худро ворид кунед.",
            already_account: "Аллакай ҳисоб доред?",
            login_hero_title: "Ба қадамҳои нави муваффақият баргардед.",
            login_hero_text: "Барои идора кардани корҳо ва дархостҳои худ ворид шавед.",
            welcome_back: "Хуш омадед",
            login_subtitle: "Номи корбар ва паролро ворид кунед.",
            username: "Номи корбар",
            password: "Парол",
            forgot_password: "Паролро фаромӯш кардед?",
            no_account: "Ҳисоб надоред?",
            account_settings: "ТАНЗИМОТИ ҲИСОБ",
            my_profile: "Профили ман",
            profile_description: "Маълумоти шахсии худро идора кунед.",
            save_changes: "Захира кардан",
            company_setup: "СОХТАНИ ШИРКАТ",
            create_company: "Ширкат ё дастаи худро созед",
            company_description: "Ширкати худро ба корҷӯён муаррифӣ кунед.",
            upload_logo: "Гузоштани логотип",
            job_creation: "СОХТАНИ ЭЪЛОН",
            post_opportunity: "Эълони ҷойи нави корӣ",
            job_form_description: "Маълумоти корро нависед ва корманди мувофиқро пайдо кунед.",
            publish_job: "Нашри эълон",
            back_jobs: "Бозгашт ба ҷойҳои корӣ",
            job_description: "Маълумоти кор",
            contact_information: "Маълумоти тамос",
            monthly_salary: "Маоши моҳона",
            edit_job: "Таҳрири эълон",
            deactivate_job: "Ғайрифаъол кардан",
            view_applicants: "Дидани довталабон",
            application_status: "Ҳолати дархост",
            join_job: "Ҳамроҳ шудан",
            login_to_apply: "Барои дархост ворид шавед",
            job_application: "ДАРХОСТИ КОР",
            apply_now: "Барои ин кор дархост фиристед",
            send_application: "Фиристодани дархост",
            personal_dashboard: "ҲИСОБИ ШАХСӢ",
            my_jobs: "Корҳои ман",
            manage_jobs: "Дархостҳо ва эълонҳои худро идора кунед.",
            my_applications: "Дархостҳои ман",
            jobs_created: "Эълонҳои ман",
            cancel: "Бекор кардан",
            no_applications: "Шумо ҳоло дархост надоред",
            find_jobs: "Ҷустуҷӯи кор",
            no_created_jobs: "Шумо ҳоло эълон нагузоштаед.",
            team_management: "ИДОРАКУНИИ ДАСТА",
            applicants: "Довталабон",
            accept: "Қабул кардан",
            reject: "Рад кардан",
            no_applicants: "Ҳоло довталаб нест",
            applicants_empty_text: "Дархостҳои нав дар ин ҷо пайдо мешаванд."
        },

        ru: {
            please_wait: "Пожалуйста, подождите...",
            preparing: "Подготавливаем страницу",
            nav_jobs: "Найти работу",
            nav_my_jobs: "Мои работы",
            nav_company: "Создать компанию",
            nav_post_job: "Опубликовать вакансию",
            logout: "Выйти",
            login: "Войти",
            register: "Регистрация",
            profile: "Профиль",
            footer_text: "Найдите возможности. Постройте своё будущее.",
            footer_made: "Создано для новых возможностей.",
            hero_badge: "Ваша карьера начинается здесь",
            hero_title: "Найдите работу, которая построит ваше будущее.",
            hero_description: "Откройте новые возможности, познакомьтесь с компаниями и сделайте следующий шаг в карьере.",
            explore_jobs: "Смотреть вакансии",
            post_job: "Опубликовать вакансию",
            join_now: "Присоединиться",
            available_jobs: "Доступные вакансии",
            languages: "Языка",
            access: "Доступ",
            career_growth: "Карьерный рост",
            new_opportunities: "Новые возможности",
            great_teams: "Отличные команды",
            work_together: "Работайте вместе",
            trusted_text: "Лучший способ найти новую работу",
            opportunities: "ВОЗМОЖНОСТИ",
            latest_jobs: "Последние вакансии",
            latest_description: "Вакансии от компаний и команд.",
            jobs_found: "вакансий найдено",
            search_placeholder: "Название работы, компания или город",
            all_categories: "Все категории",
            filter: "Фильтр",
            month: "месяц",
            no_jobs: "Вакансии не найдены",
            no_jobs_text: "Попробуйте изменить параметры поиска.",
            clear_filters: "Сбросить фильтры",
            for_employers: "ДЛЯ РАБОТОДАТЕЛЕЙ",
            cta_title: "Найдите подходящих людей для своей команды.",
            cta_text: "Опубликуйте вакансию и найдите сотрудников.",
            get_started: "Начать",
            register_hero_title: "Ваш новый этап начинается с одного шага.",
            register_hero_text: "Создайте аккаунт и откройте новые возможности.",
            benefit_one: "Находите новые вакансии",
            benefit_two: "Знакомьтесь с командами",
            benefit_three: "Развивайте свою карьеру",
            create_account: "Создать аккаунт",
            register_subtitle: "Введите свои данные для регистрации.",
            already_account: "Уже есть аккаунт?",
            login_hero_title: "Продолжайте двигаться к успеху.",
            login_hero_text: "Войдите, чтобы управлять вакансиями и заявками.",
            welcome_back: "С возвращением",
            login_subtitle: "Введите имя пользователя и пароль.",
            username: "Имя пользователя",
            password: "Пароль",
            forgot_password: "Забыли пароль?",
            no_account: "Нет аккаунта?",
            account_settings: "НАСТРОЙКИ АККАУНТА",
            my_profile: "Мой профиль",
            profile_description: "Управляйте личной информацией.",
            save_changes: "Сохранить изменения",
            company_setup: "СОЗДАНИЕ КОМПАНИИ",
            create_company: "Создайте компанию или команду",
            company_description: "Представьте свою компанию соискателям.",
            upload_logo: "Загрузить логотип",
            job_creation: "СОЗДАНИЕ ВАКАНСИИ",
            post_opportunity: "Опубликовать новую вакансию",
            job_form_description: "Укажите информацию и найдите подходящих сотрудников.",
            publish_job: "Опубликовать",
            back_jobs: "Назад к вакансиям",
            job_description: "Описание вакансии",
            contact_information: "Контактная информация",
            monthly_salary: "Месячная зарплата",
            edit_job: "Изменить вакансию",
            deactivate_job: "Деактивировать",
            view_applicants: "Посмотреть заявки",
            application_status: "Статус заявки",
            join_job: "Откликнуться",
            login_to_apply: "Войдите, чтобы откликнуться",
            job_application: "ЗАЯВКА НА РАБОТУ",
            apply_now: "Откликнуться на вакансию",
            send_application: "Отправить заявку",
            personal_dashboard: "ЛИЧНЫЙ КАБИНЕТ",
            my_jobs: "Мои работы",
            manage_jobs: "Управляйте вакансиями и заявками.",
            my_applications: "Мои заявки",
            jobs_created: "Мои вакансии",
            cancel: "Отменить",
            no_applications: "У вас пока нет заявок",
            find_jobs: "Найти работу",
            no_created_jobs: "Вы пока не публиковали вакансии.",
            team_management: "УПРАВЛЕНИЕ КОМАНДОЙ",
            applicants: "Кандидаты",
            accept: "Принять",
            reject: "Отклонить",
            no_applicants: "Пока нет кандидатов",
            applicants_empty_text: "Новые заявки появятся здесь."
        },

        en: {
            please_wait: "Please wait...",
            preparing: "Preparing your experience",
            nav_jobs: "Find Jobs",
            nav_my_jobs: "My Jobs",
            nav_company: "Create Company",
            nav_post_job: "Post a Job",
            logout: "Logout",
            login: "Login",
            register: "Register",
            profile: "Profile",
            footer_text: "Find opportunities. Build your future.",
            footer_made: "Made for opportunities.",
            hero_badge: "Your career starts here",
            hero_title: "Find the job that builds your future.",
            hero_description: "Discover new opportunities, connect with companies and take the next step in your career.",
            explore_jobs: "Explore Jobs",
            post_job: "Post a Job",
            join_now: "Join Now",
            available_jobs: "Available jobs",
            languages: "Languages",
            access: "Access",
            career_growth: "Career growth",
            new_opportunities: "New opportunities",
            great_teams: "Great teams",
            work_together: "Work together",
            trusted_text: "A better way to find your next opportunity",
            opportunities: "OPPORTUNITIES",
            latest_jobs: "Latest job opportunities",
            latest_description: "Explore jobs from companies and teams.",
            jobs_found: "jobs found",
            search_placeholder: "Job title, company or location",
            all_categories: "All categories",
            filter: "Filter",
            month: "month",
            no_jobs: "No jobs found",
            no_jobs_text: "Try changing your search filters.",
            clear_filters: "Clear filters",
            for_employers: "FOR EMPLOYERS",
            cta_title: "Find the right people for your team.",
            cta_text: "Post your job and connect with people ready to work.",
            get_started: "Get Started",
            register_hero_title: "Your next chapter starts with one click.",
            register_hero_text: "Create your account and discover new opportunities.",
            benefit_one: "Discover new jobs",
            benefit_two: "Connect with teams",
            benefit_three: "Build your career",
            create_account: "Create account",
            register_subtitle: "Enter your details to get started.",
            already_account: "Already have an account?",
            login_hero_title: "Good things happen when you take the next step.",
            login_hero_text: "Sign in to manage your jobs and applications.",
            welcome_back: "Welcome back",
            login_subtitle: "Enter your username and password.",
            username: "Username",
            password: "Password",
            forgot_password: "Forgot password?",
            no_account: "Don't have an account?",
            account_settings: "ACCOUNT SETTINGS",
            my_profile: "My Profile",
            profile_description: "Manage your personal information.",
            save_changes: "Save changes",
            company_setup: "COMPANY SETUP",
            create_company: "Create your company or team",
            company_description: "Introduce your team to job seekers.",
            upload_logo: "Upload company logo",
            job_creation: "JOB CREATION",
            post_opportunity: "Post a new opportunity",
            job_form_description: "Share the details and find the right people.",
            publish_job: "Publish job",
            back_jobs: "Back to jobs",
            job_description: "Job description",
            contact_information: "Contact information",
            monthly_salary: "Monthly salary",
            edit_job: "Edit job",
            deactivate_job: "Deactivate job",
            view_applicants: "View applicants",
            application_status: "Application status",
            join_job: "Apply for this job",
            login_to_apply: "Login to apply",
            job_application: "JOB APPLICATION",
            apply_now: "Apply for this job",
            send_application: "Send application",
            personal_dashboard: "PERSONAL DASHBOARD",
            my_jobs: "My Jobs",
            manage_jobs: "Manage your applications and job posts.",
            my_applications: "My applications",
            jobs_created: "Jobs I created",
            cancel: "Cancel",
            no_applications: "No applications yet",
            find_jobs: "Find jobs",
            no_created_jobs: "You have not posted any jobs.",
            team_management: "TEAM MANAGEMENT",
            applicants: "Applicants",
            accept: "Accept",
            reject: "Reject",
            no_applicants: "No applicants yet",
            applicants_empty_text: "Applications will appear here."
        }
    };

    // APPLY LANGUAGE

    function applyLanguage(language) {
        const dictionary = translations[language] || translations.tg;

        html.lang = language;

        document.querySelectorAll("[data-i18n]").forEach(element => {
            const key = element.dataset.i18n;

            if (dictionary[key]) {
                element.textContent = dictionary[key];
            }
        });

        document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
            const key = element.dataset.i18nPlaceholder;

            if (dictionary[key]) {
                element.placeholder = dictionary[key];
            }
        });

        localStorage.setItem("workteam-language", language);

        const languageSelect = document.getElementById("languageSelect");

        if (languageSelect) {
            languageSelect.value = language;
        }
    }

    const savedLanguage = localStorage.getItem("workteam-language") || "tg";
    applyLanguage(savedLanguage);

    const languageSelect = document.getElementById("languageSelect");

    if (languageSelect) {
        languageSelect.addEventListener("change", event => {
            applyLanguage(event.target.value);
        });
    }

    // DARK AND LIGHT MODE

    const themeToggle = document.getElementById("themeToggle");

    function applyTheme(theme) {
        html.dataset.theme = theme;
        localStorage.setItem("workteam-theme", theme);

        if (themeToggle) {
            themeToggle.innerHTML = theme === "dark"
                ? '<i class="bi bi-sun-fill"></i>'
                : '<i class="bi bi-moon-stars-fill"></i>';
        }
    }

    const savedTheme = localStorage.getItem("workteam-theme") || "light";
    applyTheme(savedTheme);

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const nextTheme = html.dataset.theme === "dark" ? "light" : "dark";
            applyTheme(nextTheme);
        });
    }

    // MOBILE MENU

    const menuToggle = document.getElementById("menuToggle");
    const navbarMenu = document.getElementById("navbarMenu");

    if (menuToggle && navbarMenu) {
        menuToggle.addEventListener("click", () => {
            navbarMenu.classList.toggle("open");

            menuToggle.innerHTML = navbarMenu.classList.contains("open")
                ? '<i class="bi bi-x-lg"></i>'
                : '<i class="bi bi-list"></i>';
        });

        navbarMenu.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navbarMenu.classList.remove("open");
            });
        });
    }

    // PAGE LOADER

    function showLoader() {
        if (loader) {
            loader.classList.add("active");
        }
    }

    document.querySelectorAll("a.register-link").forEach(link => {
        link.addEventListener("click", event => {
            const target = new URL(link.href, window.location.href);

            if (target.pathname === window.location.pathname) {
                return;
            }

            event.preventDefault();
            showLoader();

            setTimeout(() => {
                window.location.href = link.href;
            }, 650);
        });
    });

    // REGISTRATION ANIMATION

    const registerForm = document.getElementById("registerForm");

    if (registerForm) {
        registerForm.addEventListener("submit", event => {
            if (!registerForm.checkValidity()) {
                return;
            }

            const button = document.getElementById("registerButton");

            if (button) {
                button.disabled = true;
                button.innerHTML = '<span>Creating account...</span> <i class="bi bi-arrow-repeat"></i>';
            }

            showLoader();
        });
    }

    // PASSWORD SHOW / HIDE

    document.querySelectorAll(".password-toggle").forEach(button => {
        button.addEventListener("click", () => {
            const wrapper = button.closest(".input-wrap");
            const input = wrapper ? wrapper.querySelector("input") : null;

            if (!input) return;

            input.type = input.type === "password" ? "text" : "password";

            button.innerHTML = input.type === "password"
                ? '<i class="bi bi-eye"></i>'
                : '<i class="bi bi-eye-slash"></i>';
        });
    });

    // SCROLL REVEAL ANIMATION

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries, currentObserver) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    currentObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12
        });

        revealElements.forEach(element => observer.observe(element));
    } else {
        revealElements.forEach(element => element.classList.add("visible"));
    }

    // BACK TO TOP

    const backToTop = document.getElementById("backToTop");

    window.addEventListener("scroll", () => {
        if (backToTop) {
            backToTop.classList.toggle("show", window.scrollY > 350);
        }
    });

    if (backToTop) {
        backToTop.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // DASHBOARD TABS

    const dashboardTabs = document.querySelectorAll(".dashboard-tab");
    const dashboardPanels = document.querySelectorAll(".dashboard-panel");

    dashboardTabs.forEach(tab => {
        tab.addEventListener("click", () => {
            dashboardTabs.forEach(item => item.classList.remove("active"));
            dashboardPanels.forEach(panel => panel.classList.remove("active"));

            tab.classList.add("active");

            const panel = document.getElementById(tab.dataset.tab);

            if (panel) {
                panel.classList.add("active");
            }
        });
    });

    // COMPANY LOGO PREVIEW

    const logoInput = document.getElementById("logoInput");
    const logoPreview = document.getElementById("logoPreview");

    if (logoInput && logoPreview) {
        logoInput.addEventListener("change", () => {
            const file = logoInput.files[0];

            if (!file) return;

            const reader = new FileReader();

            reader.onload = event => {
                logoPreview.innerHTML = `<img src="${event.target.result}" alt="Logo preview">`;
            };

            reader.readAsDataURL(file);
        });
    }

    // PROFILE IMAGE PREVIEW

    const avatarInput = document.querySelector('input[name="avatar"]');

    if (avatarInput) {
        avatarInput.addEventListener("change", () => {
            const file = avatarInput.files[0];

            if (!file) return;

            const reader = new FileReader();

            reader.onload = event => {
                let preview = document.getElementById("avatarPreview");

                if (!preview) {
                    preview = document.createElement("img");
                    preview.id = "avatarPreview";

                    const container = document.querySelector(".profile-avatar");

                    if (container) {
                        container.innerHTML = "";
                        container.appendChild(preview);
                    }
                }

                preview.src = event.target.result;
            };

            reader.readAsDataURL(file);
        });
    }

    // CONFIRM IMPORTANT ACTIONS

    document.querySelectorAll(".confirm-form").forEach(form => {
        form.addEventListener("submit", event => {
            const confirmed = window.confirm(
                "Are you sure you want to continue?"
            );

            if (!confirmed) {
                event.preventDefault();
            }
        });
    });

    // LIVE JOB SEARCH

    const jobSearch = document.getElementById("jobSearch");
    const jobCards = document.querySelectorAll(".job-card");

    if (jobSearch && jobCards.length) {
        jobSearch.addEventListener("input", () => {
            const query = jobSearch.value.toLowerCase().trim();

            jobCards.forEach(card => {
                const content = card.textContent.toLowerCase();
                card.style.display = content.includes(query) ? "" : "none";
            });
        });
    }

    // COUNTER ANIMATION

    document.querySelectorAll(".counter").forEach(counter => {
        const target = Number(counter.dataset.count) || 0;
        let current = 0;

        const step = Math.max(1, Math.ceil(target / 35));

        const timer = setInterval(() => {
            current += step;

            if (current >= target) {
                current = target;
                clearInterval(timer);
            }

            counter.textContent = current;
        }, 35);
    });

});






document.addEventListener("DOMContentLoaded", () => {

    const $ = (selector) => document.querySelector(selector);

    const container = $(".messenger-container");
    const chatList = $("#chatList");
    const searchInput = $("#userSearch");
    const searchResults = $("#searchResults");
    const messagesArea = $("#messagesArea");
    const messageForm = $("#messageForm");
    const messageInput = $("#messageInput");
    const fileInput = $("#fileInput");
    const storyInput = $("#storyInput");

    let activeChatId = null;
    let activeChat = null;
    let selectedFile = null;
    let replyTo = null;
    let lastMessagesSignature = "";
    let mediaRecorder = null;
    let audioChunks = [];
    let recordingStream = null;
    let usersCache = [];
    let conversationsCache = [];
    let polling = false;


    // CSRF

    function getCookie(name) {
        const cookies = document.cookie.split(";");

        for (const cookie of cookies) {
            const item = cookie.trim();

            if (item.startsWith(name + "=")) {
                return decodeURIComponent(item.substring(name.length + 1));
            }
        }

        return "";
    }


    // API

    async function api(url, options = {}) {

        const settings = {
            ...options,
            headers: {
                "X-CSRFToken": getCookie("csrftoken"),
                ...options.headers
            }
        };

        const response = await fetch(url, settings);

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Something went wrong.");
        }

        return data;
    }


    function makeForm(data = {}) {

        const form = new FormData();

        Object.entries(data).forEach(([key, value]) => {
            form.append(key, value);
        });

        return form;
    }


    // HTML SAFETY

    function escapeHTML(value) {

        return String(value ?? "").replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[char]);

    }


    function avatarHTML(url, username) {

        if (url) {
            return `<img src="${escapeHTML(url)}" alt="${escapeHTML(username)}">`;
        }

        return `<i class="bi bi-person-fill"></i>`;

    }


    function showError(error) {
        alert(error.message || "Something went wrong.");
    }


    // LOAD USERS

    async function loadUsers(query = "") {

        const data = await api(
            `/messenger/users/?q=${encodeURIComponent(query)}`
        );

        usersCache = data.users;

        return data.users;

    }


    // SEARCH USERS

    searchInput.addEventListener("input", async () => {

        const query = searchInput.value.trim();

        if (!query) {
            searchResults.innerHTML = "";
            searchResults.style.display = "none";
            return;
        }

        try {

            const users = await loadUsers(query);

            searchResults.style.display = "block";

            searchResults.innerHTML = "";

            if (!users.length) {
                searchResults.innerHTML =
                    '<div class="chat-empty">No users found.</div>';
                return;
            }

            users.forEach(user => {

                const button = document.createElement("button");

                button.className = "search-user";

                button.innerHTML = `
                    <div class="chat-avatar">
                        ${avatarHTML(user.avatar, user.username)}
                    </div>
                    <span>${escapeHTML(user.username)}</span>
                `;

                button.addEventListener("click", () => {
                    startPrivateChat(user.id);
                    searchInput.value = "";
                    searchResults.innerHTML = "";
                    searchResults.style.display = "none";
                });

                searchResults.appendChild(button);

            });

        } catch (error) {
            showError(error);
        }

    });


    // LOAD CONVERSATIONS

    async function loadConversations() {

        const data = await api("/messenger/conversations/");

        conversationsCache = data.conversations;

        chatList.innerHTML = "";

        $("#chatCount").textContent = data.conversations.length;

        if (!data.conversations.length) {

            chatList.innerHTML =
                '<div class="chat-empty">No conversations yet.</div>';

            return;

        }

        data.conversations.forEach(chat => {

            const item = document.createElement("button");

            item.className =
                "chat-item" +
                (activeChatId === chat.id ? " active" : "");

            item.innerHTML = `

                <div class="chat-avatar">

                    ${avatarHTML(chat.avatar, chat.name)}

                </div>

                <div class="chat-item-info">

                    <h4>${escapeHTML(chat.name)}</h4>

                    <p>${escapeHTML(chat.last_message)}</p>

                </div>

                ${chat.is_group
                    ? '<i class="bi bi-people"></i>'
                    : '<i class="bi bi-chat"></i>'
                }

            `;

            item.addEventListener("click", () => {
                openChat(chat);
            });

            chatList.appendChild(item);

        });

    }


    // START PRIVATE CHAT

    async function startPrivateChat(userId) {

        try {

            const data = await api(
                "/messenger/conversations/create/",
                {
                    method: "POST",
                    body: makeForm({ user_id: userId })
                }
            );

            await loadConversations();

            const chat = conversationsCache.find(
                item => item.id === data.id
            );

            if (chat) {
                openChat(chat);
            }

        } catch (error) {
            showError(error);
        }

    }


    // OPEN CHAT

    function openChat(chat) {

        activeChatId = chat.id;
        activeChat = chat;

        lastMessagesSignature = "";

        $("#welcomeScreen").hidden = true;
        $("#activeChat").hidden = false;

        $("#headerName").textContent = chat.name;

        $("#headerAvatar").innerHTML =
            avatarHTML(chat.avatar, chat.name);

        $("#headerStatus").textContent =
            chat.is_group ? "Group conversation" : "Conversation";

        container.classList.add("chat-open");

        loadMessages(true);

        loadConversations();

    }


    // LOAD MESSAGES

    async function loadMessages(forceScroll = false) {

        if (!activeChatId || polling) return;

        polling = true;

        try {

            const data = await api(
                `/messenger/messages/?chat_id=${activeChatId}`
            );

            const signature = JSON.stringify(data.messages);

            if (signature === lastMessagesSignature) {
                return;
            }

            const nearBottom =
                messagesArea.scrollHeight -
                messagesArea.scrollTop -
                messagesArea.clientHeight < 120;

            lastMessagesSignature = signature;

            messagesArea.innerHTML = "";

            if (!data.messages.length) {

                messagesArea.innerHTML = `
                    <div class="messages-empty">
                        <i class="bi bi-chat-dots"></i>
                        <p>Start your conversation.</p>
                    </div>
                `;

                return;

            }

            data.messages.forEach(message => {
                renderMessage(message);
            });

            if (forceScroll || nearBottom) {
                messagesArea.scrollTop = messagesArea.scrollHeight;
            }

        } catch (error) {

            console.error(error);

        } finally {

            polling = false;

        }

    }


    // RENDER MESSAGE

    function renderMessage(message) {

        const mine = Number(message.sender_id) === CURRENT_USER_ID;

        const row = document.createElement("div");

        row.className = "message-row" + (mine ? " mine" : "");

        const content = escapeHTML(message.content);

        const file = renderAttachment(message.file, message.file_name);

        const reply = message.reply_content
            ? `<div class="reply-quote">${escapeHTML(message.reply_content)}</div>`
            : "";

        row.innerHTML = `

            <div class="message-bubble">

                ${!mine && activeChat?.is_group
                    ? `<span class="message-sender">${escapeHTML(message.sender)}</span>`
                    : ""
                }

                ${reply}

                <div class="message-content">
                    ${message.is_deleted ? '<i>This message was deleted.</i>' : content}
                </div>

                ${file}

                <div class="message-meta">
                    ${message.edited ? "Edited · " : ""}
                    ${escapeHTML(message.time)}
                </div>

                <div class="message-actions">

                    <button data-action="reply" title="Reply">
                        <i class="bi bi-reply"></i>
                    </button>

                    ${mine && !message.is_deleted ? `

                        <button data-action="edit" title="Edit">
                            <i class="bi bi-pencil"></i>
                        </button>

                        <button data-action="delete" title="Delete">
                            <i class="bi bi-trash"></i>
                        </button>

                    ` : ""}

                </div>

            </div>

        `;

        const buttons = row.querySelectorAll("[data-action]");

        buttons.forEach(button => {

            button.addEventListener("click", () => {

                const action = button.dataset.action;

                if (action === "reply") {
                    setReply(message);
                }

                if (action === "edit") {
                    editMessage(message);
                }

                if (action === "delete") {
                    deleteMessage(message);
                }

            });

        });

        messagesArea.appendChild(row);

    }


    // ATTACHMENT

    function renderAttachment(url, filename) {

        if (!url) return "";

        const safeUrl = escapeHTML(url);

        const extension = (filename || "").split(".").pop().toLowerCase();

        if (["jpg", "jpeg", "png", "gif", "webp"].includes(extension)) {

            return `
                <a class="message-file" href="${safeUrl}" target="_blank">
                    <img src="${safeUrl}" alt="Shared image" loading="lazy">
                </a>
            `;

        }

        if (["mp4", "webm", "mov"].includes(extension)) {

            return `
                <div class="message-file">
                    <video controls preload="metadata">
                        <source src="${safeUrl}">
                    </video>
                </div>
            `;

        }

        if (["mp3", "wav", "ogg", "m4a", "webm"].includes(extension)) {

            return `
                <div class="message-file">
                    <audio controls preload="metadata">
                        <source src="${safeUrl}">
                    </audio>
                </div>
            `;

        }

        return `
            <a class="message-file" href="${safeUrl}" download>
                <i class="bi bi-file-earmark-arrow-down"></i>
                ${escapeHTML(filename || "Download file")}
            </a>
        `;

    }


    // SEND MESSAGE

    messageForm.addEventListener("submit", async event => {

        event.preventDefault();

        if (!activeChatId) return;

        const content = messageInput.value.trim();

        if (!content && !selectedFile) return;

        const form = makeForm({
            chat_id: activeChatId,
            content: content,
            reply_to: replyTo || ""
        });

        if (selectedFile) {
            form.append("attachment", selectedFile);
        }

        const button = $("#sendButton");

        button.disabled = true;

        try {

            await api("/messenger/messages/send/", {
                method: "POST",
                body: form
            });

            messageInput.value = "";

            selectedFile = null;

            fileInput.value = "";

            $("#attachmentPreview").hidden = true;

            cancelReply();

            await loadMessages(true);

            await loadConversations();

        } catch (error) {

            showError(error);

        } finally {

            button.disabled = false;

        }

    });


    // SELECT FILE

    fileInput.addEventListener("change", () => {

        const file = fileInput.files[0];

        if (!file) return;

        if (file.size > 25 * 1024 * 1024) {

            alert("Maximum file size is 25 MB.");

            fileInput.value = "";

            return;

        }

        selectedFile = file;

        $("#attachmentName").textContent = file.name;

        $("#attachmentPreview").hidden = false;

    });


    $("#removeAttachment").addEventListener("click", () => {

        selectedFile = null;

        fileInput.value = "";

        $("#attachmentPreview").hidden = true;

    });


    // REPLY

    function setReply(message) {

        replyTo = message.id;

        $("#replyText").textContent =
            message.content || "Attachment";

        $("#replyPreview").hidden = false;

        messageInput.focus();

    }


    function cancelReply() {

        replyTo = null;

        $("#replyPreview").hidden = true;

    }


    $("#cancelReply").addEventListener("click", cancelReply);


    // EDIT MESSAGE

    async function editMessage(message) {

        const content = prompt(
            "Edit your message:",
            message.content
        );

        if (content === null || !content.trim()) return;

        try {

            await api(
                `/messenger/messages/${message.id}/action/`,
                {
                    method: "POST",
                    body: makeForm({
                        action: "edit",
                        content: content.trim()
                    })
                }
            );

            lastMessagesSignature = "";

            await loadMessages();

        } catch (error) {

            showError(error);

        }

    }


    // DELETE MESSAGE

    async function deleteMessage(message) {

        if (!confirm("Delete this message?")) return;

        try {

            await api(
                `/messenger/messages/${message.id}/action/`,
                {
                    method: "POST",
                    body: makeForm({
                        action: "delete"
                    })
                }
            );

            lastMessagesSignature = "";

            await loadMessages();

        } catch (error) {

            showError(error);

        }

    }


    // VOICE RECORDING

    $("#voiceButton").addEventListener("click", async () => {

        if (mediaRecorder && mediaRecorder.state === "recording") {
            stopRecording();
            return;
        }

        if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {

            alert("Voice recording is not supported by your browser.");

            return;

        }

        try {

            recordingStream = await navigator.mediaDevices.getUserMedia({
                audio: true
            });

            mediaRecorder = new MediaRecorder(recordingStream);

            audioChunks = [];

            mediaRecorder.ondataavailable = event => {

                if (event.data.size > 0) {
                    audioChunks.push(event.data);
                }

            };

            mediaRecorder.onstop = async () => {

                const blob = new Blob(audioChunks, {
                    type: mediaRecorder.mimeType || "audio/webm"
                });

                const extension = blob.type.includes("ogg") ? "ogg" : "webm";

                const voiceFile = new File(
                    [blob],
                    `voice-message-${Date.now()}.${extension}`,
                    { type: blob.type }
                );

                recordingStream.getTracks().forEach(track => track.stop());

                recordingStream = null;

                $("#recordingStatus").hidden = true;

                $("#voiceButton").classList.remove("recording");

                if (voiceFile.size && activeChatId) {
                    await sendVoice(voiceFile);
                }

            };

            mediaRecorder.start();

            $("#recordingStatus").hidden = false;

            $("#voiceButton").classList.add("recording");

        } catch (error) {

            alert("Microphone access was denied.");

        }

    });


    function stopRecording() {

        if (mediaRecorder && mediaRecorder.state === "recording") {
            mediaRecorder.stop();
        }

    }


    $("#stopRecording").addEventListener("click", stopRecording);


    $("#cancelRecording").addEventListener("click", () => {

        if (mediaRecorder && mediaRecorder.state === "recording") {

            mediaRecorder.onstop = () => {

                if (recordingStream) {
                    recordingStream.getTracks().forEach(track => track.stop());
                }

                recordingStream = null;

                $("#recordingStatus").hidden = true;

                $("#voiceButton").classList.remove("recording");

            };

            mediaRecorder.stop();

        }

    });


    async function sendVoice(file) {

        const form = makeForm({
            chat_id: activeChatId,
            content: ""
        });

        form.append("attachment", file);

        try {

            await api("/messenger/messages/send/", {
                method: "POST",
                body: form
            });

            await loadMessages(true);

            await loadConversations();

        } catch (error) {

            showError(error);

        }

    }


    // GROUP CREATION

    async function openGroupModal() {

        try {

            const users = await loadUsers();

            const groupUsers = $("#groupUsers");

            groupUsers.innerHTML = "";

            users.forEach(user => {

                const label = document.createElement("label");

                label.className = "group-user";

                label.innerHTML = `
                    <span>${escapeHTML(user.username)}</span>
                    <input type="checkbox" value="${user.id}">
                `;

                groupUsers.appendChild(label);

            });

            $("#groupModal").classList.add("show");

        } catch (error) {

            showError(error);

        }

    }


    $("#createGroupBtn").addEventListener("click", openGroupModal);

    $("#createGroupSubmit").addEventListener("click", async () => {

        const title = $("#groupName").value.trim();

        const members = [
            ...$("#groupUsers").querySelectorAll("input:checked")
        ].map(input => input.value);

        if (!title) {
            alert("Enter a group name.");
            return;
        }

        if (!members.length) {
            alert("Select at least one member.");
            return;
        }

        const form = makeForm({ title });

        members.forEach(id => form.append("members[]", id));

        try {

            const data = await api(
                "/messenger/conversations/create/",
                {
                    method: "POST",
                    body: form
                }
            );

            $("#groupModal").classList.remove("show");

            $("#groupName").value = "";

            await loadConversations();

            const chat = conversationsCache.find(
                item => item.id === data.id
            );

            if (chat) openChat(chat);

        } catch (error) {

            showError(error);

        }

    });


    // MODAL CLOSE

    document.querySelectorAll("[data-close]").forEach(button => {

        button.addEventListener("click", () => {

            document
                .getElementById(button.dataset.close)
                .classList.remove("show");

        });

    });


    // STORIES

    async function loadStories() {

        try {

            const data = await api("/messenger/stories/");

            const list = $("#storiesList");

            list.innerHTML = "";

            data.stories.forEach(story => {

                const item = document.createElement("div");

                item.className = "story-item";

                item.innerHTML = `
                    <div class="story-ring">
                        ${avatarHTML(story.avatar, story.username)}
                    </div>
                    <span>${escapeHTML(story.username)}</span>
                `;

                item.addEventListener("click", () => {
                    showStory(story);
                });

                list.appendChild(item);

            });

            if (!data.stories.length) {
                list.innerHTML =
                    '<div class="story-loading">No stories yet.</div>';
            }

        } catch (error) {

            console.error(error);

        }

    }


    function showStory(story) {

        const content = $("#storyContent");

        content.innerHTML = "";

        const url = escapeHTML(story.media);

        if (story.is_video) {

            content.innerHTML = `
                <video controls autoplay>
                    <source src="${url}">
                </video>
            `;

        } else {

            content.innerHTML = `
                <img src="${url}" alt="Story">
            `;

        }

        $("#storyCaption").textContent = story.caption;

        $("#storyViewer").classList.add("show");

    }


    $("#storyClose").addEventListener("click", () => {

        $("#storyViewer").classList.remove("show");

        $("#storyContent").innerHTML = "";

    });


    storyInput.addEventListener("change", async () => {

        const file = storyInput.files[0];

        if (!file) return;

        if (file.size > 25 * 1024 * 1024) {

            alert("Maximum file size is 25 MB.");

            storyInput.value = "";

            return;

        }

        const form = makeForm();

        form.append("media", file);

        try {

            await api("/messenger/stories/create/", {
                method: "POST",
                body: form
            });

            storyInput.value = "";

            await loadStories();

        } catch (error) {

            showError(error);

        }

    });


    // CHAT INFORMATION

    $("#chatInfoBtn").addEventListener("click", () => {

        if (!activeChat) return;

        $("#chatInfoContent").innerHTML = `

            <h3>${escapeHTML(activeChat.name)}</h3>

            <p>${activeChat.is_group ? "Group Conversation" : "Private Conversation"}</p>

            <p>Conversation ID: ${activeChat.id}</p>

        `;

        $("#infoModal").classList.add("show");

    });


    // MOBILE NAVIGATION

    $("#mobileBack").addEventListener("click", () => {

        container.classList.remove("chat-open");

    });


    $("#newChatBtn").addEventListener("click", () => {

        searchInput.focus();

        searchInput.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });


    // HEARTBEAT

    async function heartbeat() {

        try {

            await api("/messenger/heartbeat/", {
                method: "POST",
                body: makeForm()
            });

        } catch (error) {

            console.error(error);

        }

    }


    // INITIAL LOAD

    async function initializeMessenger() {

        await heartbeat();

        await Promise.all([
            loadConversations(),
            loadStories(),
            loadUsers()
        ]);

        setInterval(heartbeat, 30000);

        setInterval(async () => {

            await loadConversations();

            await loadStories();

            if (activeChatId) {
                await loadMessages();
            }

        }, 3000);

    }


    initializeMessenger().catch(showError);

});
