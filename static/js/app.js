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