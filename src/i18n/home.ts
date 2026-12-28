import type { Lang } from './ui';

type TimelineItem = {
  company: string;
  period: string;
  role: string;
  /** HTML fidato scritto qui: usa solo <strong> e <br />. */
  desc: string;
  tech: string[];
};

type HomeContent = {
  title: string;
  description: string;
  personDescription: string;
  taglineHtml: string;
  ideasButton: string;
  valueTitle: string;
  value: { title: string; text: string }[];
  stackTitle: string;
  stack: { label: string; chips: string[] }[];
  experienceTitle: string;
  timeline: TimelineItem[];
  educationTitle: string;
  education: { name: string; where: string; note?: string }[];
  miscTitle: string;
  languagesList: { label: string; value: string }[];
  scouts: { label: string; value: string };
};

export const home: Record<Lang, HomeContent> = {
  it: {
    title: 'Federico Casciero — Fullstack Developer',
    description:
      "Fullstack developer Java/Angular: evoluzione di codice legacy e sistemi completi dall'idea al deploy. Basato a Torino.",
    personDescription:
      "Fullstack developer Java/Angular: evoluzione di codice legacy e sistemi completi dall'idea al deploy.",
    taglineHtml:
      "Fullstack developer, 5 anni su stack Java/Angular in banking, healthcare, turismo e manifatturiero.<br />Mi occupo di far evolvere codice legacy senza fermare il business, e di portare un sistema dall'idea al deploy.",
    ideasButton: 'Parcheggio idee →',
    valueTitle: 'Cosa porto in un team',
    value: [
      {
        title: 'Legacy che evolve, non che si rompe',
        text: 'Lavoro da anni su codice che nessuno vuole toccare: upgrade di framework e versioni Java, riscritture di microservizi, bug fix su sistemi in produzione. Prima di cambiare fisso il comportamento attuale con dei test, poi procedo a piccoli passi.',
      },
      {
        title: 'Dal requisito al sistema online',
        text: "Seguo l'intera catena: modello dati, API, interfaccia, pipeline e deploy. Ho costruito da solo un sistema completo, oggi online, su Spring Boot, Angular e PostgreSQL, con CI e container.",
      },
      {
        title: 'Principi di design misurati, non opinioni',
        text: 'Ho formalizzato i miei criteri di design in una skill per assistenti AI e la verifico su codebase reali, con test sul comportamento e sul momento in cui si attiva. Porto lo stesso metodo nelle code review e nel refactoring.',
      },
      {
        title: 'Più progetti, più domini',
        text: 'Ho gestito in parallelo tre progetti sanitari, e ho cambiato dominio più volte (banking, healthcare, automotive, turismo) rientrando in fretta nel contesto.',
      },
    ],
    stackTitle: 'Stack',
    stack: [
      { label: 'Backend', chips: ['Java', 'Spring Boot', 'Hibernate', 'MyBatis', 'Kafka', 'Python'] },
      { label: 'Frontend', chips: ['Angular', 'TypeScript', 'HTML/CSS', 'Astro', 'Flutter'] },
      { label: 'Database', chips: ['PostgreSQL', 'Oracle / PLSQL', 'MongoDB', 'MySQL', 'Firebase'] },
      {
        label: 'Infra / DevOps',
        chips: ['Docker', 'Docker Compose', 'GitHub Actions', 'Jenkins', 'Maven', 'Caddy', 'Git', 'Ubuntu'],
      },
      { label: 'AI / Tooling', chips: ['Claude Code', 'Skill design', 'LLM locali (Ollama)', 'Valutazione LLM'] },
    ],
    experienceTitle: 'Esperienza',
    timeline: [
      {
        company: 'VLC²',
        period: 'apr 2026 → presente',
        role: 'Fullstack Developer — Turismo',
        desc: 'Gestione e manutenzione di progetti legacy per la produzione di documenti di viaggio destinati ai clienti finali.',
        tech: ['Java', 'Legacy'],
      },
      {
        company: 'VLC²',
        period: 'set 2025 → apr 2026',
        role: 'Fullstack Developer — Banking',
        desc: 'Sviluppo e ammodernamento di microservizi ad uso interno: riscrittura di codice legacy, aggiornamento dipendenze, bug fix e nuove funzionalità frontend (Angular/JS) e backend (Java).',
        tech: ['Java', 'Angular', 'Spring Boot'],
      },
      {
        company: 'VLC²',
        period: 'dic 2023 → ago 2025',
        role: 'Fullstack Developer — Healthcare',
        desc: 'Tre progetti in ambito sanitario in parallelo.<br /><strong>Neuropsichiatria infantile</strong>: sviluppi e bug fix via Jira, REST API su Spring Boot, query SQL per analisi dati, frontend Angular.<br /><strong>Cartella clinica</strong>: nuove funzionalità frontend (AngularJS) e backend Java, lettura/scrittura DB con Hibernate, scheduler per verifica dati, database Oracle e PostgreSQL.<br /><strong>Sanità pubblica</strong>: nuove feature Angular, API Java, tabelle e procedure Oracle.',
        tech: ['AngularJS', 'Angular', 'Java', 'Spring Boot', 'Oracle', 'PostgreSQL'],
      },
      {
        company: 'CGM Consulting',
        period: 'apr 2023 → dic 2023',
        role: 'Fullstack Developer — Automotive',
        desc: 'Sviluppo frontend (XHTML, JSP), servizi REST, batch, procedure e viste Oracle/PLSQL. Applicazioni standalone in Python 3.12. Alfa testing in ambiente di certificazione con documentazione annessa.',
        tech: ['Java', 'Python', 'Oracle / PLSQL', 'Primefaces'],
      },
      {
        company: 'CGM Consulting',
        period: 'set 2022 → mar 2023',
        role: 'Backend Developer — Banking',
        desc: 'Creazione e sviluppo di microservizi e batch con Spring Boot, Hibernate e MyBatis. Integrazione eventi Kafka. Database PostgreSQL, H2 e MongoDB.',
        tech: ['Spring Boot', 'Kafka', 'Hibernate', 'PostgreSQL'],
      },
      {
        company: 'CGM Consulting',
        period: 'apr 2022 → ago 2022',
        role: 'Fullstack Developer — Telecomunicazioni',
        desc: 'Aggiunta e modifica di funzionalità su console interna (JSF 1.2 + RichFaces 3.3). Upgrade completo a Java 8, JSF 2.2 e Primefaces 11.',
        tech: ['Java', 'JSF', 'Primefaces', 'Oracle'],
      },
      {
        company: 'CGM Consulting',
        period: 'dic 2021 → mar 2022',
        role: 'Fullstack Developer — Moda e lusso',
        desc: 'Frontend con Angular 13 e TypeScript per aggiunta e modifica di funzionalità. Backend con Hibernate e Struts per la gestione delle nuove API.',
        tech: ['Angular', 'TypeScript', 'Hibernate', 'Struts'],
      },
    ],
    educationTitle: 'Formazione',
    education: [
      {
        name: "Matematica per l'Ingegneria",
        where: 'Politecnico di Torino',
        note: 'Part-time, in pausa — 12 esami superati',
      },
      { name: 'Corso Java Avanzato', where: 'CGM Consulting — 2021' },
      { name: 'Liceo Scientifico', where: 'E. Majorana, Latina — 2014' },
    ],
    miscTitle: 'Lingue & Altro',
    languagesList: [
      { label: 'Italiano', value: 'madrelingua' },
      { label: 'Inglese', value: 'B2' },
      { label: 'Spagnolo', value: 'A2' },
      { label: 'Giapponese', value: 'in studio' },
    ],
    scouts: { label: 'AGESCI Scout', value: 'capo educatore dal 2016' },
  },
  en: {
    title: 'Federico Casciero — Fullstack Developer',
    description:
      'Java/Angular fullstack developer: evolving legacy code and building complete systems from idea to deploy. Based in Turin, Italy.',
    personDescription:
      'Java/Angular fullstack developer: evolving legacy code and building complete systems from idea to deploy.',
    taglineHtml:
      'Fullstack developer, 5 years on Java/Angular stacks across banking, healthcare, tourism and manufacturing.<br />I evolve legacy code without stopping the business, and take a system from idea to deploy.',
    ideasButton: 'Idea parking lot →',
    valueTitle: 'What I bring to a team',
    value: [
      {
        title: 'Legacy that evolves, not breaks',
        text: "I have worked for years on code nobody wants to touch: framework and Java version upgrades, microservice rewrites, bug fixes on production systems. Before changing anything I pin down the current behaviour with tests, then move in small steps.",
      },
      {
        title: 'From requirement to a system online',
        text: 'I follow the whole chain: data model, APIs, interface, pipeline and deploy. I built a complete system on my own, now online, on Spring Boot, Angular and PostgreSQL, with CI and containers.',
      },
      {
        title: 'Design principles that are measured, not opinions',
        text: 'I formalised my design criteria into a skill for AI assistants and verify it on real codebases, testing both its behaviour and when it triggers. I bring the same method to code reviews and refactoring.',
      },
      {
        title: 'More projects, more domains',
        text: 'I have run three healthcare projects in parallel and changed domain several times (banking, healthcare, automotive, tourism), getting up to speed quickly each time.',
      },
    ],
    stackTitle: 'Stack',
    stack: [
      { label: 'Backend', chips: ['Java', 'Spring Boot', 'Hibernate', 'MyBatis', 'Kafka', 'Python'] },
      { label: 'Frontend', chips: ['Angular', 'TypeScript', 'HTML/CSS', 'Astro', 'Flutter'] },
      { label: 'Database', chips: ['PostgreSQL', 'Oracle / PLSQL', 'MongoDB', 'MySQL', 'Firebase'] },
      {
        label: 'Infra / DevOps',
        chips: ['Docker', 'Docker Compose', 'GitHub Actions', 'Jenkins', 'Maven', 'Caddy', 'Git', 'Ubuntu'],
      },
      { label: 'AI / Tooling', chips: ['Claude Code', 'Skill design', 'Local LLMs (Ollama)', 'LLM evaluation'] },
    ],
    experienceTitle: 'Experience',
    timeline: [
      {
        company: 'VLC²',
        period: 'Apr 2026 → present',
        role: 'Fullstack Developer — Tourism',
        desc: 'Management and maintenance of legacy projects producing travel documents for end customers.',
        tech: ['Java', 'Legacy'],
      },
      {
        company: 'VLC²',
        period: 'Sep 2025 → Apr 2026',
        role: 'Fullstack Developer — Banking',
        desc: 'Development and modernisation of internal microservices: legacy code rewrites, dependency upgrades, bug fixes and new features on the frontend (Angular/JS) and backend (Java).',
        tech: ['Java', 'Angular', 'Spring Boot'],
      },
      {
        company: 'VLC²',
        period: 'Dec 2023 → Aug 2025',
        role: 'Fullstack Developer — Healthcare',
        desc: 'Three healthcare projects in parallel.<br /><strong>Child neuropsychiatry</strong>: features and bug fixes via Jira, REST APIs on Spring Boot, SQL queries for data analysis, Angular frontend.<br /><strong>Clinical records</strong>: new frontend (AngularJS) and Java backend features, DB read/write with Hibernate, data-check scheduler, Oracle and PostgreSQL databases.<br /><strong>Public health</strong>: new Angular features, Java APIs, Oracle tables and procedures.',
        tech: ['AngularJS', 'Angular', 'Java', 'Spring Boot', 'Oracle', 'PostgreSQL'],
      },
      {
        company: 'CGM Consulting',
        period: 'Apr 2023 → Dec 2023',
        role: 'Fullstack Developer — Automotive',
        desc: 'Frontend development (XHTML, JSP), REST services, batch jobs, Oracle/PLSQL procedures and views. Standalone applications in Python 3.12. Alpha testing in a certification environment, with accompanying documentation.',
        tech: ['Java', 'Python', 'Oracle / PLSQL', 'Primefaces'],
      },
      {
        company: 'CGM Consulting',
        period: 'Sep 2022 → Mar 2023',
        role: 'Backend Developer — Banking',
        desc: 'Design and development of microservices and batch jobs with Spring Boot, Hibernate and MyBatis. Kafka event integration. PostgreSQL, H2 and MongoDB databases.',
        tech: ['Spring Boot', 'Kafka', 'Hibernate', 'PostgreSQL'],
      },
      {
        company: 'CGM Consulting',
        period: 'Apr 2022 → Aug 2022',
        role: 'Fullstack Developer — Telecommunications',
        desc: 'New features and changes on an internal console (JSF 1.2 + RichFaces 3.3). Full upgrade to Java 8, JSF 2.2 and Primefaces 11.',
        tech: ['Java', 'JSF', 'Primefaces', 'Oracle'],
      },
      {
        company: 'CGM Consulting',
        period: 'Dec 2021 → Mar 2022',
        role: 'Fullstack Developer — Fashion and luxury',
        desc: 'Frontend with Angular 13 and TypeScript for new features and changes. Backend with Hibernate and Struts to handle the new APIs.',
        tech: ['Angular', 'TypeScript', 'Hibernate', 'Struts'],
      },
    ],
    educationTitle: 'Education',
    education: [
      {
        name: 'Mathematics for Engineering',
        where: 'Politecnico di Torino',
        note: 'Part-time, on hold — 12 exams passed',
      },
      { name: 'Advanced Java Course', where: 'CGM Consulting — 2021' },
      { name: 'Scientific high school (Liceo Scientifico)', where: 'E. Majorana, Latina — 2014' },
    ],
    miscTitle: 'Languages & Other',
    languagesList: [
      { label: 'Italian', value: 'native' },
      { label: 'English', value: 'B2' },
      { label: 'Spanish', value: 'A2' },
      { label: 'Japanese', value: 'learning' },
    ],
    scouts: { label: 'AGESCI Scouts', value: 'leader and educator since 2016' },
  },
};
