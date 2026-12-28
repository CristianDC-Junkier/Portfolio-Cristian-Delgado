export type Lang = 'es' | 'en';
export type Theme = 'dark' | 'light';
export type ProjectCategory =
  | 'all'
  | 'backend'
  | 'frontend'
  | 'cloud'
  | 'big_data'
  | 'ai_ml'
  | 'sql'
  | 'xr';

export type ProjectVisibility = 'public' | 'private';

export interface ProjectItem {
  id: string;
  title: Record<Lang, string>;
  categories: Exclude<ProjectCategory, 'all'>[];
  year: Record<Lang, string>;
  visibility: ProjectVisibility;
  summary: Record<Lang, string>;
  details: Record<Lang, string>;
  role?: Record<Lang, string>;
  highlights?: Record<Lang, string[]>;
  stack: string[];
  githubUrl?: string;
  imageUrl?: string;
  imageAlt?: Record<Lang, string>;
}

export interface ExperienceItem {
  period: Record<Lang, string>;
  role: Record<Lang, string>;
  organization: string;
  location: string;
  highlights: Record<Lang, string[]>;
}

export interface EducationItem {
  period: Record<Lang, string>;
  degree: Record<Lang, string>;
  institution: string;
  location: string;
  notes: Record<Lang, string>;
}

export interface CertificateItem {
  title: Record<Lang, string>;
  date: Record<Lang, string>;
  skills?: Record<Lang, string[]>;
}

export interface DrivingLicenseItem {
  title: Record<Lang, string>;
  date: Record<Lang, string>;
}

export interface LanguageItem {
  name: Record<Lang, string>;
  level: Record<Lang, string>;
}

export const PROFILE = {
  name: 'Cristian Delgado Cruz',
  email: 'cristiandelgadoinformatica@gmail.com',
  github: 'https://github.com/CristianDC-Junkier',
  linkedin: 'https://es.linkedin.com/in/cristian-delgado-cruz-23173228b',
  zenodoDoi: 'https://zenodo.org/records/20071333',
  cvPath: './cv-cristian-delgado.pdf',
  role: {
    es: 'Ingeniero Software · FullStack, APIs, BigData & Cloud',
    en: 'Software Engineer · FullStack, APIs, BigData & Cloud',
  },
  bio: {
    es: 'Desarrollo soluciones full-stack, servicios backend y flujos de datos apoyados en SQL, Docker y entornos cloud, combinando ingeniería en el sector público, docencia universitaria y publicación científica.\nGraduado con Mejor Expediente y a un paso de cerrar el Máster en Big Data y Cloud Computing.',
    en: 'I develop full-stack solutions, backend services, and data workflows built on SQL, Docker, and cloud environments, combining public-sector engineering, university teaching, and peer-reviewed research.\nHonors graduate one step away from completing the Big Data & Cloud MSc.',
  },
  metrics: [
    { value: '8.0/10', label: { es: 'Grado en Ingeniería Informática (Mejor Exp. 23/24)', en: 'Degree in Computer Engineering (Best Record 23/24)' } },
    { value: '9.35/10', label: { es: 'Máster en Ingeniería Informática (sin TFM)', en: 'Master in Computer Engineering (before thesis)' } },
    { value: '8 M. de Honor', label: { es: '6 en el Grado y 2 en el Máster', en: '6 BSc Honors and 2 MSc Honors' } },
    { value: '2 años', label: { es: 'De experiencia en el sector IT y docencia', en: 'Industry & teaching experience' } },
  ],
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: { es: 'Febrero 2026 – Actualidad', en: 'Feb 2026 – Present' },
    role: { es: 'Profesor Sustituto', en: 'Adjunct Professor' },
    organization: 'Dpto. Tecnologías de la Información · Universidad de Huelva',
    location: 'Huelva, España',
    highlights: {
      es: [
        'Prácticas, resolución de ejercicios y evaluación en Bases de Datos (Oracle SQL / PL-SQL), C++ (estructuras de datos y programación) y Métodos Formales (Alloy).',
        'Acompañamiento técnico al alumnado en depuración de código, modelado, consultas SQL y uso de herramientas.',
      ],
      en: [
        'Labs, problem solving, and grading in Databases (Oracle SQL / PL-SQL), C++ (data structures and programming), and Formal Methods (Alloy).',
        'Technical mentoring for students in debugging, modeling, SQL queries, and tooling.',
      ],
    },
  },
  {
    period: { es: 'Enero 2025 – Enero 2026', en: 'Jan 2025 – Jan 2026' },
    role: { es: 'Ingeniero Informático · Administración Pública', en: 'Computer Engineer · Public Sector' },
    organization: 'Ayuntamiento de Almonte',
    location: 'Almonte, Huelva',
    highlights: {
      es: [
        'Desarrollo de APIs RESTful y aplicaciones web/escritorio con Node.js (Express), React, JavaFX, C# y PHP.',
        'Administración y modelado de bases de datos (MariaDB, SQLite), consultas, migración/digitalización de archivos y gestión de servidores (Windows Server, hosting y redes).',
        'Trabajo bajo metodología Scrum y control de versiones con Git.',
      ],
      en: [
        'Built RESTful APIs and web/desktop apps with Node.js (Express), React, JavaFX, C#, and PHP.',
        'Database modeling and administration (MariaDB, SQLite), queries, archival migration/digitization, and server management (Windows Server, hosting, networking).',
        'Worked under Scrum methodology and Git version control.',
      ],
    },
  },
];

export const RESEARCH: ExperienceItem[] = [
  {
    period: { es: 'Noviembre 2025 – Junio 2026', en: 'Nov 2025 – Jun 2026' },
    role: { es: 'Beca de Colaboración', en: 'Research Collaboration Fellowship' },
    organization: 'Universidad de Huelva',
    location: 'Huelva, España',
    highlights: {
      es: [
        'Coautor de capítulo en Conspiracy Theories, Hate Speech and Disinformation in the Age of Artificial Intelligence (Zenodo DOI: 20071333).',
      ],
      en: [
        'Co-author of a chapter in Conspiracy Theories, Hate Speech and Disinformation in the Age of Artificial Intelligence (Zenodo DOI: 20071333).',
      ],
    },
  },
];

export const EDUCATION: EducationItem[] = [
  {
    period: { es: 'Octubre 2025 – Actualidad', en: 'Oct 2025 – Present' },
    degree: {
      es: 'Máster en Ingeniería Informática · Especialidad Big Data y Cloud Computing',
      en: 'MSc in Computer Engineering · Big Data & Cloud Computing',
    },
    institution: 'Universidad de Huelva',
    location: 'Huelva, España',
    notes: {
      es: 'Nota media: 9,35/10 (a expensas de entregar el TFM) y 2 Matrículas de Honor. Prácticas con Apache Spark (PySpark), SparkML, Hadoop, Apache NiFi, AWS, Google Cloud, Docker, MongoDB, MQTT, Grafana, Power BI, Visión por Computador y Unity. TFM (en curso): BridgeUs.',
      en: 'GPA: 9.35/10 (pending thesis) & 2 Honors. Hands-on work with Apache Spark (PySpark), SparkML, Hadoop, Apache NiFi, AWS, Google Cloud, Docker, MongoDB, MQTT, Grafana, Power BI, Computer Vision, and Unity. MSc Thesis (in progress): BridgeUs.',
    },
  },
  {
    period: { es: 'Septiembre 2019 – Julio 2024', en: 'Sep 2019 – Jul 2024' },
    degree: {
      es: 'Grado en Ingeniería Informática · Especialidad Software',
      en: 'BSc in Computer Engineering · Software Specialization',
    },
    institution: 'Universidad de Huelva',
    location: 'Huelva, España',
    notes: {
      es: 'Nota media: 8,0/10 y 6 Matrículas de Honor, premio al mejor expediente 2023/2024. TFG (Nota: 9,5).',
      en: 'GPA: 8.0/10 & 6 Honors, Best Academic Record 2023/2024. BSc Thesis (9.5).',
    },
  },
];

export const SOFT_SKILLS: Record<Lang, string[]> = {
  es: [
    'Resiliencia',
    'Escucha activa',
    'Trabajo en equipo',
    'Resolución de conflictos',
    'Paciencia',
    'Autoaprendizaje',
    'Positividad',
    'Curiosidad',
  ],
  en: [
    'Resilience',
    'Active listening',
    'Teamwork',
    'Conflict resolution',
    'Patience',
    'Self-learning',
    'Positivity',
    'Curiosity',
  ],
};

export const CERTIFICATES: CertificateItem[] = [
  {
    title: { es: 'CCNAv7: Introducción a Redes', en: 'CCNAv7: Introduction to Networks' },
    date: { es: 'Diciembre 2021', en: 'December 2021' },
  },
  {
    title: { es: 'Python Essentials 1', en: 'Python Essentials 1' },
    date: { es: 'Noviembre 2024', en: 'November 2024' },
  },
  {
    title: { es: 'Participante en la Cátedra Fundación MOEVE', en: 'Fundación MOEVE Chair Participant' },
    date: { es: 'Diciembre 2024', en: 'December 2024' },
  },
  {
    title: { es: 'Caefo Certificación en Microsoft Power BI', en: 'Caefo Microsoft Power BI Certification' },
    date: { es: 'Junio 2025', en: 'June 2025' },
  },
  {
    title: { es: 'Aptis ESOL - Nivel C1', en: 'Aptis ESOL - Level C1' },
    date: { es: 'Agosto 2024', en: 'August 2024' },
    skills: { es: ['Inglés'], en: ['English'] },
  },
  {
    title: {
      es: 'Build Infrastructure with Terraform on Google Cloud Skill Badge',
      en: 'Build Infrastructure with Terraform on Google Cloud Skill Badge',
    },
    date: { es: 'Abril 2026', en: 'April 2026' },
  },
];

export const DRIVING_LICENSE: DrivingLicenseItem = {
  title: { es: 'Permiso de Conducir B', en: "Driver's License B" },
  date: { es: 'Septiembre 2022', en: 'September 2022' },
};

export const LANGUAGES: LanguageItem[] = [
  { name: { es: 'Español', en: 'Spanish' }, level: { es: 'Nativo', en: 'Native' } },
  { name: { es: 'Inglés', en: 'English' }, level: { es: 'Avanzado (C1)', en: 'Advanced (C1)' } },
];

export const SKILLS: { title: Record<Lang, string>; items: string[] }[] = [
  {
    title: { es: 'Backend & Lenguajes', en: 'Backend & Languages' },
    items: ['Java', 'Spring Boot', 'Node.js', 'Express.js', 'Python', 'C', 'C++', 'C#', 'PHP', 'Kotlin'],
  },
  {
    title: { es: 'Frontend & Frameworks', en: 'Frontend & Frameworks' },
    items: ['React', 'HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'AJAX', 'JavaFX', 'Jetpack Compose', 'Android Studio'],
  },
  {
    title: { es: 'Cloud Computing', en: 'Cloud Computing' },
    items: ['AWS', 'Google Cloud', 'Docker', 'Docker Compose', 'Windows Server', 'Hosting & Redes'],
  },
  {
    title: { es: 'Big Data', en: 'Big Data' },
    items: ['Apache Spark', 'PySpark', 'SparkML', 'Hadoop', 'Apache NiFi', 'MQTT', 'Telegraf', 'Grafana', 'Mimir', 'Power BI'],
  },
  {
    title: { es: 'IA & ML', en: 'AI & ML' },
    items: ['Sistemas Difusos (Mamdani)', 'Visión por Computador', 'Deep Learning', 'Evaluación de LLMs', 'Redes Neuronales', 'Aprendizaje Supervisado', 'Aprendizaje No Supervisado', 'Aprendizaje por Refuerzo'],
  },
  {
    title: { es: 'SQL', en: 'SQL' },
    items: ['Oracle SQL', 'PL/SQL', 'MariaDB', 'SQLite', 'MongoDB', 'PostgreSQL', 'MySQL'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'bridgeus',
    title: { es: 'BridgeUs (TFM)', en: 'BridgeUs (MSc Thesis)' },
    categories: ['ai_ml', 'frontend'],
    year: { es: '2026 – Actualidad', en: '2026 – Present' },
    visibility: 'private',
    role: {
      es: 'Autor / Desarrollo móvil y visión por computador',
      en: 'Author / Mobile & computer vision development',
    },
    summary: {
      es: 'Aplicación móvil Android (Kotlin, Jetpack Compose) para reconocimiento de lengua de signos mediante visión por computador y aprendizaje profundo, bajo Scrum.',
      en: 'Android mobile app (Kotlin, Jetpack Compose) for sign language recognition using computer vision and deep learning, under Scrum.',
    },
    details: {
      es: 'Trabajo Fin de Máster (en curso) desarrollado bajo metodología Scrum. Se está abordando desde la interfaz con Kotlin y Jetpack Compose, evaluando distintas opciones de visión por computador y aprendizaje profundo (imágenes vs. landmarks, estático vs. secuencial).',
      en: 'Master’s thesis (in progress) developed under Scrum. Started from the UI with Kotlin and Jetpack Compose, evaluating computer vision and deep learning approaches (images vs. landmarks, static vs. sequential).',
    },
    highlights: {
      es: [
        'Interfaz nativa en Kotlin y Jetpack Compose con planificación Scrum.',
        'Evaluación comparativa de pipelines de visión por computador y modelos secuenciales.',
      ],
      en: [
        'Native UI in Kotlin and Jetpack Compose with Scrum planning.',
        'Comparative evaluation of computer vision pipelines and sequential models.',
      ],
    },
    stack: ['Kotlin', 'Jetpack Compose', 'Computer Vision', 'Deep Learning', 'Scrum'],
    imageUrl: './projects/TFM.jpg',
    imageAlt: { es: 'Aplicación Android BridgeUs para lengua de signos', en: 'BridgeUs Android sign language app' },
  },
  {
    id: 'uhudogs',
    title: { es: 'UhuDogs', en: 'UhuDogs' },
    categories: ['xr'],
    year: { es: 'abr. 2026 – jun. 2026', en: 'Apr 2026 – Jun 2026' },
    visibility: 'public',
    role: { es: 'Desarrollo VR/MR en Unity 6.2', en: 'VR/MR development in Unity 6.2' },
    summary: {
      es: 'Aplicación de Realidad Virtual y Realidad Mixta desarrollada en Unity 6.2 que lleva la experiencia de tener un cachorro virtual a tu propio entorno físico.',
      en: 'Virtual and Mixed Reality app built in Unity 6.2 bringing a virtual puppy experience into your physical environment.',
    },
    details: {
      es: 'UhuDogs es una aplicación de Realidad Virtual y Realidad Mixta desarrollada en Unity 6.2 que lleva la experiencia de tener un cachorro virtual a tu propio entorno físico, a diferencia de los simuladores tradicionales.',
      en: 'UhuDogs is a Virtual and Mixed Reality app developed in Unity 6.2 that brings the experience of caring for a virtual puppy into your physical space.',
    },
    highlights: {
      es: [
        'Interacción en realidad virtual y mixta con Unity 6.2.',
        'Integración del entorno físico con assets 3D.',
      ],
      en: [
        'VR and MR interaction built in Unity 6.2.',
        'Physical environment integration with 3D assets.',
      ],
    },
    stack: ['Unity 6.2', 'C#', 'VR', 'MR'],
    githubUrl: 'https://github.com/CristianDC-Junkier/Mixed-Reality-UhuDogs',
    imageUrl: './projects/Uhudogs.jpg',
    imageAlt: { es: 'Aplicación VR/MR UhuDogs en Unity 6.2', en: 'UhuDogs VR/MR application in Unity 6.2' },
  },
  {
    id: 'fuzzy-mamdami',
    title: { es: 'Fuzzy-Mamdami', en: 'Fuzzy-Mamdami' },
    categories: ['ai_ml', 'backend'],
    year: { es: 'ene. 2026 – feb. 2026', en: 'Jan 2026 – Feb 2026' },
    visibility: 'public',
    role: { es: 'Diseño e implementación en Python', en: 'Design & implementation in Python' },
    summary: {
      es: 'Sistema de inferencia difusa basado en Mamdani, implementado en Python, para controlar la velocidad de un ventilador según temperatura, humedad, ocupación y hora del día.',
      en: 'Mamdani fuzzy inference system implemented in Python to control fan speed based on temperature, humidity, occupancy, and time of day.',
    },
    details: {
      es: 'Sistema de inferencia difusa basado en Mamdani, implementado en Python, para controlar la velocidad de un ventilador según temperatura, humedad, ocupación y hora del día.',
      en: 'Mamdani fuzzy inference system implemented in Python to control fan speed based on temperature, humidity, occupancy, and time of day.',
    },
    highlights: {
      es: [
        'Funciones de pertenencia y base de reglas difusas personalizables.',
        'Defuzzificación por centroide para obtener la salida continua.',
      ],
      en: [
        'Customizable membership functions and fuzzy rule base.',
        'Centroid defuzzification for continuous control output.',
      ],
    },
    stack: ['Python', 'Fuzzy Logic', 'Mamdani'],
    githubUrl: 'https://github.com/CristianDC-Junkier/Fuzzy-Mamdami',
    imageAlt: { es: 'Curvas de control de Fuzzy-Mamdami', en: 'Fuzzy-Mamdami control curves' },
  },
  {
    id: 'apiphones',
    title: { es: 'APIPhones', en: 'APIPhones' },
    categories: ['backend', 'frontend'],
    year: { es: 'sept. 2025 – ene. 2026', en: 'Sep 2025 – Jan 2026' },
    visibility: 'public',
    role: { es: 'Desarrollo full-stack', en: 'Full-stack development' },
    summary: {
      es: 'Web App desarrollada para la gestión del listín telefónico del Ayuntamiento de Almonte con notificaciones por correo mediante mensajería interna.',
      en: 'Web app for managing the Almonte City Council phone directory with email notifications via internal messaging.',
    },
    details: {
      es: 'Aplicación web full-stack para almacenar, consultar y gestionar el listín telefónico municipal, incluyendo envío de notificaciones por correo a administradores mediante un sistema interno de mensajería.',
      en: 'Full-stack web application to store, query, and manage the municipal phone directory, including email notifications to administrators through an internal messaging system.',
    },
    highlights: {
      es: [
        'Gestión centralizada de contactos y permisos de consulta.',
        'Sistema interno de mensajería y avisos por correo electrónico.',
      ],
      en: [
        'Centralized contact management and access permissions.',
        'Internal messaging system and email alerts.',
      ],
    },
    stack: ['Web App', 'API', 'Email Notifications', 'Ayuntamiento de Almonte'],
    githubUrl: 'https://github.com/CristianDC-Junkier/APIPhones',
    imageUrl: './projects/ApiTel.jpg',
    imageAlt: { es: 'Aplicación web de listín APIPhones', en: 'APIPhones directory web app' },
  },
  {
    id: 'esp32-docker-grafana',
    title: { es: 'ESP32-Docker-Grafana', en: 'ESP32-Docker-Grafana' },
    categories: ['big_data', 'cloud'],
    year: { es: 'nov. 2025 – ene. 2026', en: 'Nov 2025 – Jan 2026' },
    visibility: 'public',
    role: {
      es: 'Firmware IoT, contenedores y observabilidad',
      en: 'IoT firmware, containers & observability',
    },
    summary: {
      es: 'Arquitectura IoT con Arduino IDE, ESP32 (NTP), MQTT Broker, Telegraf, Grafana Mimir, Grafana Dashboards y MailPit (SMTP local) desplegada con Docker Compose.',
      en: 'IoT architecture with Arduino IDE, ESP32 (NTP), MQTT Broker, Telegraf, Grafana Mimir, Grafana Dashboards, and MailPit (local SMTP) deployed with Docker Compose.',
    },
    details: {
      es: 'Pipeline de telemetría y monitorización desplegado mediante Docker Compose: el ESP32 sincroniza hora por NTP e interactúa de forma bidireccional con un Broker MQTT; Telegraf se suscribe y publica hacia Grafana Mimir como base de datos de métricas, Grafana muestra los dashboards y dispara alertas hacia MailPit (SMTP local).',
      en: 'Telemetry and monitoring pipeline deployed with Docker Compose: ESP32 syncs time via NTP and communicates bidirectionally with an MQTT Broker; Telegraf subscribes and stores metrics in Grafana Mimir, Grafana renders dashboards, and alerts go to MailPit (local SMTP).',
    },
    highlights: {
      es: [
        'ESP32 programado en Arduino IDE con sincronización NTP y comunicación bidireccional MQTT.',
        'Ingesta con Telegraf hacia Grafana Mimir, visualización en Grafana y alertas SMTP en MailPit.',
        'Despliegue reproducible de todo el stack mediante Docker Compose.',
      ],
      en: [
        'ESP32 programmed in Arduino IDE with NTP sync and bidirectional MQTT.',
        'Telegraf ingestion into Grafana Mimir, Grafana dashboards, and SMTP alerts via MailPit.',
        'Reproducible stack deployment with Docker Compose.',
      ],
    },
    stack: ['ESP32', 'Arduino IDE', 'NTP', 'MQTT', 'Telegraf', 'Grafana Mimir', 'Grafana', 'MailPit', 'SMTP', 'Docker Compose'],
    githubUrl: 'https://github.com/CristianDC-Junkier/ESP32-Docker-Grafana',
    imageUrl: './projects/Grafana.jpg',
    imageAlt: { es: 'Arquitectura y dashboard de ESP32, MQTT, Mimir, Grafana y MailPit', en: 'ESP32, MQTT, Mimir, Grafana, and MailPit architecture diagram' },
  },
  {
    id: 'apijourneys',
    title: { es: 'APIJourneys', en: 'APIJourneys' },
    categories: ['backend'],
    year: { es: 'jun. 2025 – dic. 2025', en: 'Jun 2025 – Dec 2025' },
    visibility: 'public',
    role: { es: 'Diseño e implementación de API RESTful', en: 'RESTful API design & implementation' },
    summary: {
      es: 'API RESTful para el Ayuntamiento de Almonte (proyecto Viajes Doñana) para la gestión centralizada de viajes y viajeros.',
      en: 'RESTful API for Almonte City Council (Viajes Doñana project) for centralized trip and traveler management.',
    },
    details: {
      es: 'Capa de conexión RESTful entre el almacenamiento y la aplicación de escritorio Viajes Doñana, centralizando el registro, validación y consulta de viajes y viajeros.',
      en: 'RESTful connection layer serving the Viajes Doñana desktop app, centralizing registration, validation, and querying of trips and travelers.',
    },
    highlights: {
      es: [
        'Endpoints REST para operaciones CRUD y sincronización con escritorio.',
        'Trazabilidad de expedientes y viajeros.',
      ],
      en: [
        'REST endpoints for CRUD operations and desktop sync.',
        'Record and traveler traceability.',
      ],
    },
    stack: ['REST API', 'Viajes Doñana', 'Ayuntamiento de Almonte'],
    githubUrl: 'https://github.com/CristianDC-Junkier/APIJourneys',
  },
  {
    id: 'apilogin',
    title: { es: 'APILogin', en: 'APILogin' },
    categories: ['backend', 'frontend', 'sql'],
    year: { es: 'sept. 2025 – dic. 2025', en: 'Sep 2025 – Dec 2025' },
    visibility: 'public',
    role: { es: 'Frontend React + API backend y SQLite', en: 'React frontend + backend API & SQLite' },
    summary: {
      es: 'Web App en React con API backend y SQLite para el Ayuntamiento de Almonte (IDE) para gestionar enlaces e imágenes referenciadas a sus webs.',
      en: 'React web app with backend API and SQLite for Almonte City Council (IDE) to manage links and images referenced by its websites.',
    },
    details: {
      es: 'Plataforma web full-stack para el IDE municipal con interfaz en React, API backend y persistencia en SQLite, orientada al almacenamiento y organización de enlaces e imágenes vinculadas a los portales del ayuntamiento.',
      en: 'Full-stack web platform for the municipal IDE with React UI, backend API, and SQLite persistence for managing links and images linked to city portals.',
    },
    highlights: {
      es: [
        'Interfaz en React conectada a servicios backend de autenticación y gestión.',
        'Persistencia en SQLite y catálogo centralizado de recursos web.',
      ],
      en: [
        'React UI connected to authentication and management backend services.',
        'SQLite persistence and centralized catalog of web assets.',
      ],
    },
    stack: ['React', 'API Backend', 'SQLite', 'IDE', 'Ayuntamiento de Almonte'],
    githubUrl: 'https://github.com/CristianDC-Junkier/APILogin',
    imageUrl: './projects/APILogin.jpg',
    imageAlt: { es: 'Captura del proyecto APILogin', en: 'APILogin project screenshot' },
  },
  {
    id: 'vehiculos',
    title: { es: 'Vehiculos', en: 'Vehiculos' },
    categories: ['frontend', 'sql'],
    year: { es: 'may. 2025 – dic. 2025', en: 'May 2025 – Dec 2025' },
    visibility: 'public',
    role: { es: 'Aplicación de escritorio e informes (SQLite)', en: 'Desktop app & reporting (SQLite)' },
    summary: {
      es: 'Aplicación local en JavaFX con SQLite para el control y gestión de vehículos del Ayuntamiento de Almonte, desplazamientos, informes y estadísticas.',
      en: 'Local JavaFX app with SQLite for Almonte City Council vehicle management, trips, reports, and statistics.',
    },
    details: {
      es: 'Aplicación de escritorio en JavaFX respaldada por SQLite para el registro de flota, control de desplazamientos, generación de informes y visualización de estadísticas de uso.',
      en: 'JavaFX desktop app backed by SQLite for fleet tracking, trip logging, report generation, and usage statistics.',
    },
    highlights: {
      es: [
        'Formularios y listados operativos para flota municipal con SQLite.',
        'Exportación/resumen estadístico de kilómetros y rutas.',
      ],
      en: [
        'Operational forms and fleet listings with SQLite.',
        'Statistical summaries for mileage and routes.',
      ],
    },
    stack: ['JavaFX', 'Java', 'SQLite', 'Desktop App', 'Ayuntamiento de Almonte'],
    githubUrl: 'https://github.com/CristianDC-Junkier/Vehiculos',
    imageUrl: './projects/Vehiculos.jpg',
    imageAlt: { es: 'Captura de la aplicación Vehiculos', en: 'Vehiculos application screenshot' },
  },
  {
    id: 'viajesdonana',
    title: { es: 'ViajesDoñana', en: 'ViajesDoñana' },
    categories: ['backend', 'frontend', 'sql'],
    year: { es: 'ago. 2025 – dic. 2025', en: 'Aug 2025 – Dec 2025' },
    visibility: 'public',
    role: { es: 'Cliente de escritorio JavaFX + REST y SQLite', en: 'JavaFX desktop client + REST & SQLite' },
    summary: {
      es: 'Aplicación de escritorio en JavaFX conectada a la API RESTful Viajes Doñana y SQLite para la gestión y consulta de viajes y viajeros.',
      en: 'JavaFX desktop app connected to the Viajes Doñana RESTful API and SQLite for trip and traveler management.',
    },
    details: {
      es: 'Cliente de escritorio desarrollado en JavaFX que consume la API RESTful Viajes Doñana y trabaja con SQLite para operar sobre viajes y viajeros con acceso centralizado.',
      en: 'JavaFX desktop client consuming the Viajes Doñana RESTful API with SQLite support for centralized trip and traveler operations.',
    },
    highlights: {
      es: [
        'Integración HTTP/JSON con APIJourneys.',
        'Persistencia local/operativa con SQLite.',
      ],
      en: [
        'HTTP/JSON integration with APIJourneys.',
        'SQLite persistence for daily workflows.',
      ],
    },
    stack: ['JavaFX', 'Java', 'REST API', 'SQLite', 'Viajes Doñana'],
    githubUrl: 'https://github.com/CristianDC-Junkier/viajesdonana',
    imageUrl: './projects/ViajesDonana.jpg',
    imageAlt: { es: 'Captura de ViajesDoñana', en: 'ViajesDoñana screenshot' },
  },
  {
    id: 'qrcreator',
    title: { es: 'QRCreator', en: 'QRCreator' },
    categories: ['frontend'],
    year: { es: 'jul. 2025 – sept. 2025', en: 'Jul 2025 – Sep 2025' },
    visibility: 'public',
    role: { es: 'Desarrollo de escritorio en JavaFX', en: 'JavaFX desktop development' },
    summary: {
      es: 'Aplicación de escritorio en JavaFX para generar y exportar códigos QR a partir de enlaces de forma rápida.',
      en: 'JavaFX desktop app to quickly generate and export QR codes from links.',
    },
    details: {
      es: 'Aplicación de escritorio desarrollada con JavaFX que permite la generación de códigos QR a partir de enlaces. Ofrece una interfaz sencilla e intuitiva para crear y exportar códigos QR de forma rápida.',
      en: 'Desktop application built with JavaFX for generating QR codes from URLs with a simple interface for fast export.',
    },
    highlights: {
      es: [
        'Generación instantánea de códigos QR desde URLs.',
        'Exportación sencilla desde interfaz gráfica intuitiva.',
      ],
      en: [
        'Instant QR generation from URLs.',
        'Straightforward export from an intuitive UI.',
      ],
    },
    stack: ['JavaFX', 'Java', 'QR'],
    githubUrl: 'https://github.com/CristianDC-Junkier/QRCreator',
  },
  {
    id: 'dndspells',
    title: { es: 'DnDSpells', en: 'DnDSpells' },
    categories: ['frontend'],
    year: { es: 'jun. 2025 – ago. 2025', en: 'Jun 2025 – Aug 2025' },
    visibility: 'public',
    role: { es: 'Desarrollo móvil Android', en: 'Android mobile development' },
    summary: {
      es: 'Aplicación en Android Studio para buscar, consultar, organizar y crear perfiles personalizados de hechizos de Dungeons & Dragons.',
      en: 'Android Studio app to search, browse, organize, and build custom Dungeons & Dragons spell profiles.',
    },
    details: {
      es: 'Aplicación desarrollada en Android Studio para la gestión de hechizos de Dungeons & Dragons (DnD). Permite buscar, consultar y organizar hechizos, así como crear diferentes perfiles de hechizos personalizados según personajes o campañas.',
      en: 'Android Studio app for managing Dungeons & Dragons spells, supporting search, organization, and custom profiles per character or campaign.',
    },
    highlights: {
      es: [
        'Búsqueda y filtrado de conjuros para partidas de rol.',
        'Perfiles personalizados por personaje o campaña.',
      ],
      en: [
        'Spell search and filtering for tabletop sessions.',
        'Custom profiles per character or campaign.',
      ],
    },
    stack: ['Android Studio', 'Mobile'],
    githubUrl: 'https://github.com/CristianDC-Junkier/DnDSpells',
    imageUrl: './projects/DnDSpells.jpg',
    imageAlt: { es: 'Aplicación Android DnDSpells', en: 'DnDSpells Android app' },
  },
  {
    id: 'archivero',
    title: { es: 'Archivero', en: 'Archivero' },
    categories: ['frontend', 'sql'],
    year: { es: 'feb. 2025 – mar. 2025', en: 'Feb 2025 – Mar 2025' },
    visibility: 'public',
    role: { es: 'Desarrollo de escritorio y persistencia SQLite', en: 'Desktop development & SQLite persistence' },
    summary: {
      es: 'Aplicación basada en JSON, SQLite y JavaFX para guardar datos e información de expedientes del Ayuntamiento de Almonte.',
      en: 'JSON, SQLite, and JavaFX app to store Almonte City Council archival records and metadata.',
    },
    details: {
      es: 'Herramienta de escritorio en JavaFX con persistencia en SQLite y estructuras JSON para organizar y conservar información de expedientes administrativos.',
      en: 'JavaFX desktop tool using SQLite and JSON structures to organize and preserve administrative records.',
    },
    highlights: {
      es: [
        'Persistencia en SQLite y serialización JSON de expedientes.',
        'Interfaz ligera enfocada en digitalización.',
      ],
      en: [
        'SQLite persistence and JSON record serialization.',
        'Lightweight UI focused on digitization.',
      ],
    },
    stack: ['JavaFX', 'JSON', 'SQLite', 'Ayuntamiento de Almonte'],
    githubUrl: 'https://github.com/CristianDC-Junkier/Archivero',
    imageUrl: './projects/Archivero.jpg',
    imageAlt: { es: 'Aplicación de escritorio Archivero', en: 'Archivero desktop app' },
  },
  {
    id: 'tfg',
    title: {
      es: 'Aplicación web de encuentro Social basada en Dungeons & Dragons (TFG)',
      en: 'Dungeons & Dragons Social Meetup Web App (BSc Thesis)',
    },
    categories: ['backend', 'frontend', 'sql', 'cloud'],
    year: { es: 'ene. 2024 – jun. 2024', en: 'Jan 2024 – Jun 2024' },
    visibility: 'public',
    role: {
      es: 'Desarrollo full-stack, BD y despliegue Cloud',
      en: 'Full-stack development, DB & Cloud deployment',
    },
    summary: {
      es: 'Plataforma web de encuentro social y rol sobre Dungeons & Dragons 5ª Edición, con modelado en Oracle SQL, Java 8/JPA y despliegue en Google Cloud.',
      en: 'Social and tabletop RPG web platform for Dungeons & Dragons 5e, with Oracle SQL modeling, Java 8/JPA, and Google Cloud deployment.',
    },
    details: {
      es: 'Trabajo Fin de Grado (Nota: 9,5/10). Aplicación web full-stack para organizar reuniones y partidas de rol basadas en D&D 5ª Edición, con creación de personajes, sistema D20, recuperación de contraseñas por correo, base de datos en Oracle SQL y despliegue en Google Cloud.',
      en: 'Bachelor’s Thesis (9.5/10). Full-stack web app to organize D&D 5e meetups and sessions, featuring character creation, D20 mechanics, email password recovery, Oracle SQL database, and Google Cloud deployment.',
    },
    highlights: {
      es: [
        'Modelado relacional en Oracle SQL y backend Java 8 con JPA.',
        'Frontend con HTML5, CSS3, JavaScript y AJAX + despliegue en Google Cloud.',
      ],
      en: [
        'Relational modeling in Oracle SQL and Java 8 backend with JPA.',
        'HTML5, CSS3, JavaScript, and AJAX frontend + Google Cloud deployment.',
      ],
    },
    stack: ['Java 8', 'JPA', 'Oracle SQL', 'Google Cloud', 'HTML5/CSS3/JS', 'AJAX'],
    githubUrl: 'https://github.com/CristianDC-Junkier/TFG-Ingenieria-Informatica',
    imageUrl: './projects/TFG.jpg',
    imageAlt: { es: 'Aplicación web social de D&D del TFG', en: 'D&D social web app BSc thesis' },
  },
];
