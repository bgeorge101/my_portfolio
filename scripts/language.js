
const translations = {
    en: {
        home: "Home",
        projects: "Projects",
        skills: "Skills",
        about: "About",
        contact: "Contact",

        opening: `Hi, I'm a Computer Science student with a curiosity for technology and a passion for creating things with it.
        My journey into tech came about through an unexpected turn in life, but what started as a new direction has grown into a genuine interest in exploring, learning, and building digital experiences.
        <br><br>
        I am looking for a first time internship experience of minimum 2 months allowing me to develop my skills in the field of information technology.
        <br><br>
        I'm currently learning, experimenting, and turning ideas into projects, one step at a time.`,

        downloadCV: "Download CV",

        projectTitle: "Portfolio Website",
        projectDescription: "Building a responsive portfolio website with modern design and smooth animations.",
        viewProjects: "View Projects",

        webDevelopment: "Web Development",
        programming: "Programming Languages and Databases",
        systems: "Systems, Scripting and Tools",

        aboutTitle: "About Me",

        aboutText: `My journey into technology took an unexpected turn. I was originally an undergraduate student studying Microbiology when war broke out in my home country, forcing me to leave and start over in France.

        <br><br>
        Determined to continue my education, I joined the DU RESPE program at Sorbonne University, a program supporting exiled individuals in pursuing higher education. After successfully completing the program in 2025, I started my Bachelor's degree in Computer Science and am currently in my second year.

        <br><br>
        I have always been fascinated by what computers make possible, from games and films to websites and digital experiences. Today, I am pursuing that fascination through learning, building, and exploring the world of technology.

        <br><br>
        My path may not have been conventional, but it has taught me resilience, adaptability, and the value of perseverance. I am here with curiosity, determination, and a genuine desire to create.`,

        namePlaceholder: "Your Name",
        emailPlaceholder: "Your Email",
        messagePlaceholder: "Your Message",
        send: "Send",

        footer: "© 2026 George Baiye. All rights reserved."
    },

    fr: {
        home: "Accueil",
        projects: "Projets",
        skills: "Compétences",
        about: "À propos",
        contact: "Contact",

        opening: `Bonjour, Je suis étudiant en informatique, animé par la curiosité pour les nouvelles technologies et la passion de créer.
        Mon parcours dans le domaine de la technologie a commencé à la suite d'un tournant inattendu dans ma vie. Ce qui n'était au départ qu'une nouvelle orientation s'est progressivement transformé en un véritable intérêt pour l'exploration, l'apprentissage et la création d'expériences numériques.
        <br><br>
        Je recherche une première expérience en stage d'une durée minimale de 2 mois permettant de développer mes compétences dans le domaine informatique.
        <br><br>
        J'apprends, j'expérimente et je transforme progressivement mes idées en projets concrets.`,

        downloadCV: "Télécharger mon CV",

        projectTitle: "Site web portfolio",
        projectDescription: "Création d'un site portfolio responsive avec un design moderne et des animations fluides.",
        viewProjects: "Voir les projets",

        webDevelopment: "Développement web",
        programming: "Langages de programmation et bases de données",
        systems: "Systèmes, scripts et outils",

        aboutTitle: "À propos de moi",

        aboutText: `Mon parcours dans le domaine de la technologie a pris un tournant inattendu. J'étais initialement étudiant en licence de microbiologie lorsque la guerre a éclaté dans mon pays d'origine, m'obligeant à partir et à recommencer ma vie en France.

        <br><br>
        Déterminé à poursuivre mes études, j'ai intégré le programme DU RESPE de Sorbonne Université, qui accompagne les personnes en exil dans leur accès à l'enseignement supérieur. Après avoir terminé ce programme avec succès en 2025, j'ai commencé une licence en informatique. Je suis actuellement en deuxième année.

        <br><br>
        J'ai toujours été fasciné par les possibilités offertes par l'informatique, des jeux vidéo et des films aux sites web et aux expériences numériques. Aujourd'hui, je nourris cette passion en apprenant, en créant des projets et en explorant le monde de la technologie.

        <br><br>
        Mon parcours n'a peut-être pas été conventionnel, mais il m'a appris la résilience, l'adaptabilité et la persévérance. J'avance avec curiosité, détermination et une réelle envie de créer.`,

        namePlaceholder: "Votre nom",
        emailPlaceholder: "Votre adresse e-mail",
        messagePlaceholder: "Votre message",
        send: "Envoyer",

        footer: "© 2026 George Baiye. Tous droits réservés."
    }
};


// Get language elements
const languageToggle = document.getElementById("language-toggle");

// Set default language or retrieve saved preference
let currentLanguage = localStorage.getItem("portfolioLanguage") || "en";


// Translation function
function changeLanguage(language) {

    const elements = document.querySelectorAll("[data-translate]");

    elements.forEach(element => {
        const key = element.getAttribute("data-translate");

        if (translations[language][key]) {
            element.innerHTML = translations[language][key];
        }
    });

    // Translate placeholders
    const placeholderElements =
        document.querySelectorAll("[data-translate-placeholder]");

    placeholderElements.forEach(element => {
        const key = element.getAttribute("data-translate-placeholder");

        if (translations[language][key]) {
            element.placeholder = translations[language][key];
        }
    });

    // Update HTML language
    document.documentElement.lang = language;

    // Update button label
    languageToggle.textContent = language === "en" ? "FR" : "EN";

    languageToggle.setAttribute(
        "aria-label",
        language === "en" ? "Passer en français" : "Switch to English"
    );

    // Save language preference
    localStorage.setItem("portfolioLanguage", language);

    currentLanguage = language;
}


// Language toggle event
languageToggle.addEventListener("click", () => {

    const newLanguage = currentLanguage === "en" ? "fr" : "en";

    changeLanguage(newLanguage);

});


// Apply saved language when page loads
changeLanguage(currentLanguage);
