import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

const resources = {
  es: {
    translation: {
      nav: {
        home: "Inicio",
        about: "Sobre Mí",
        skills: "Habilidades",
        projects: "Proyectos",
        experience: "Experiencia",
        certifications: "Certificaciones",
        contact: "Contacto",
      },
      hero: {
        role: "Analista Funcional y BI · Automatización",
        location: "Argentina",
        downloadCv: "Descargar CV",
      },
      about: {
        title: "Sobre Mí",
        subtitle: "Conoce más sobre mi trayectoria y habilidades",
        p1_1: "Me dedico a gestionar información para que las empresas funcionen mejor. Soy ",
        p1_bold: "Analista Funcional y BI",
        p1_2: ", y estudio Administración y Gestión de la Información. Hoy sobran datos, y el desafío es ordenarlos: con bases de datos SQL, sistemas ERP (Odoo), dashboards en Power BI y ",
        p1_bold2: "automatización de procesos",
        p1_3: ", ayudo a que cada sector esté mejor administrado, decida con números y reduzca pérdidas.",
        p2_1: "Conecto la operación con la tecnología: relevo requerimientos, documento y acompaño el proyecto hasta que está funcionando. En ",
        p2_bold: "ClarVision BI",
        p2_2: ", un proyecto demo, armé el circuito completo para detectar el ausentismo de una clínica: MySQL, Power BI y alertas automáticas con n8n.",
        p3_1: "Además, mi ",
        p3_bold: "Sistema de Turnos",
        p3_2: " (C#, .NET, DigitalOcean) está en producción y podés probarlo con una cuenta demo.",
        p4: "Trabajé en Argentina, Italia y Portugal con metodologías ágiles, priorizando documentación clara y software mantenible.",
      },
      skills: {
        title: "Habilidades Técnicas",
        languages: "Lenguajes",
        frameworks: "Frameworks & Librerías",
        databases: "Bases de Datos",
        cloud: "Cloud & DevOps",
        tools: "Herramientas",
        businessBI: "Análisis de Negocio y BI",
      },
      projects: {
        title: "Proyectos Destacados",
        subtitle: "Algunos de los trabajos más relevantes que he desarrollado",
        statusCompleted: "Completado",
        statusInProgress: "En proceso",
        viewDemo: "Ver Demo (Video)",
        technical: "Técnica",
        metrics: "Métricas y datos",
        items: {
          turnos: {
            title: "Sistema de Turnos Virtual",
            description: "Sistema de turnos online para clínicas oftalmológicas: agenda flexible para el paciente y gestión centralizada para la clínica. Hecho con ASP.NET Core y Blazor, en producción con cuenta demo.",
          },
          clarvision: {
            title: "ClarVision BI",
            description: "Sistema de inteligencia operacional para una clínica oftalmológica (proyecto demo con datos de ejemplo). Dashboard en Power BI, alertas automáticas de ausentismo crítico y reporte semanal por Slack con n8n.",
          },
          financial: {
            title: "Financial Control Tower",
            description: "Control de cuentas por cobrar y por pagar para una empresa (proyecto demo con datos de ejemplo, basado en el proceso de SAP S/4HANA FI). Dashboard en Power BI con antigüedad de deuda, riesgo por cliente y flujo de caja, y un resumen diario de alertas por Slack con n8n.",
          },
        },
      },
      experience: {
        title: "Experiencia Laboral",
        subtitle: "Mi trayectoria profesional y proyectos previos",
        visitWebsite: "Visitar sitio web",
        viewReference: "Ver constancia",
        items: {
          freelance: {
            title: "Analista de Datos y Automatización",
            description: "Diseño de modelos de datos en MySQL y KPIs, dashboards en Power BI (incluyendo ClarVision BI), automatización de reportes y flujos CRM/ERP con n8n, aplicaciones web de reservas en React/TypeScript y Blazor/.NET, y seguimiento AR/AP basado en SAP FI.",
          },
          odesur: {
            title: "Informático",
            description: "Gestión logística de infraestructura IT, control de inventarios, coordinación de proveedores y seguimiento de incidencias.",
          },
          pitentino: {
            title: "IT Educador",
            description: "Representante Argentino de clases impartidas sobre Prompts, Sustentabilidad y cultura en escuela económica con integración de Programación.",
          },
          wildsmile: {
            title: "Analista Funcional y de sistemas",
            description: "Análisis y soporte de sistemas empresariales en el mercado europeo utilizando Java (Play Framework / MVC). Participación activa en el relevamiento funcional de lógica comercial y migración SVN a Git.",
          },
          ioba: {
            title: "Analista de Sistemas",
            description: "Co-diseño y desarrollo en equipo de un sistema integral de turnos virtuales enfocado en clínicas oftalmológicas, aplicando Clean Architecture y DDD.",
          },
          esba: {
            title: "Prácticas Profesionalizantes",
            description: "Integración de Sistemas y Programación de Servidores.",
          },
        },
      },
      certifications: {
        title: "Certificaciones y Cursos",
        subtitle: "Formación continua y certificaciones obtenidas a lo largo de mi carrera",
      },
      contact: {
        title: "Contacto",
        subtitle: "¿Tienes algún proyecto en mente o consulta? No dudes en escribirme",
        infoTitle: "Información de Contacto",
        email: "Correo Electrónico",
        location: "Ubicación",
        locationValue: "Argentina",
        availability: "Disponibilidad",
        availabilityValue: "Disponible para proyectos freelance y oportunidades laborales",
        downloadCvTitle: "Currículum Vitae",
        downloadCvDesc: "Descarga mi CV en formato PDF",
        downloadCvBtn: "Descargar CV",
        formTitle: "Envíame un Mensaje",
        nameLabel: "Nombre",
        namePlaceholder: "Tu nombre",
        emailLabel: "Correo Electrónico",
        emailPlaceholder: "tu@email.com",
        subjectLabel: "Asunto",
        subjectPlaceholder: "Asunto del mensaje",
        messageLabel: "Mensaje",
        messagePlaceholder: "Escribe tu mensaje aquí...",
        sendBtn: "Enviar Mensaje",
      },
      footer: {
        createdBy: "Creado por Tomás Raspo.",
        rights: "Todos los derechos reservados.",
      },
    },
  },
  en: {
    translation: {
      nav: {
        home: "Home",
        about: "About Me",
        skills: "Skills",
        projects: "Projects",
        experience: "Experience",
        certifications: "Certifications",
        contact: "Contact",
      },
      hero: {
        role: "Functional & BI Analyst · Automation",
        location: "Remote, Argentina",
        downloadCv: "Download CV",
      },
      about: {
        title: "About Me",
        subtitle: "Learn more about my background and skills",
        p1_1: "I manage information so businesses can run better. I'm a ",
        p1_bold: "Functional & BI Analyst",
        p1_2: ", currently studying Information Management and Administration. Today there's no shortage of data; the challenge is organizing it. Using SQL databases, ERP systems (Odoo), Power BI dashboards and ",
        p1_bold2: "process automation",
        p1_3: ", I help every department run more efficiently, make data-driven decisions and reduce losses.",
        p2_1: "I connect operations with technology: I gather requirements, document them and support the project until it's up and running. In ",
        p2_bold: "ClarVision BI",
        p2_2: ", a demo project, I built an end-to-end solution to track patient no-shows at a clinic: MySQL, Power BI and automated alerts with n8n.",
        p3_1: "My ",
        p3_bold: "Appointment System",
        p3_2: " (C#, .NET, DigitalOcean) is also in production, and you can try it with a demo account.",
        p4: "I've worked in Argentina, Italy and Portugal using agile methodologies, prioritizing clear documentation and maintainable software.",
      },
      skills: {
        title: "Technical Skills",
        languages: "Languages",
        frameworks: "Frameworks & Libraries",
        databases: "Databases",
        cloud: "Cloud & DevOps",
        tools: "Tools",
        businessBI: "Business Analysis & BI",
      },
      projects: {
        title: "Featured Projects",
        subtitle: "Some of the most relevant projects I have developed",
        statusCompleted: "Completed",
        statusInProgress: "In progress",
        viewDemo: "Watch Demo (Video)",
        technical: "Technical",
        metrics: "Metrics & data",
        items: {
          turnos: {
            title: "Virtual Appointment System",
            description: "Online appointment system for ophthalmology clinics: flexible scheduling for patients and centralized management for the clinic. Built with ASP.NET Core and Blazor, running in production with a demo account.",
          },
          clarvision: {
            title: "ClarVision BI",
            description: "Operational intelligence system for an ophthalmology clinic (demo project with sample data). Power BI dashboard, automatic alerts for critical absenteeism and a weekly Slack report with n8n.",
          },
          financial: {
            title: "Financial Control Tower",
            description: "Accounts receivable and payable control for a company (demo project with sample data, modeled on the SAP S/4HANA FI process). Power BI dashboard with debt aging, customer risk and cash flow, and a daily alert summary on Slack with n8n.",
          },
        },
      },
      experience: {
        title: "Work Experience",
        subtitle: "My professional journey and previous projects",
        visitWebsite: "Visit website",
        viewReference: "View certificate",
        items: {
          freelance: {
            title: "Data & Automation Analyst",
            description: "MySQL data modeling and KPI queries, Power BI dashboards (including ClarVision BI), report and CRM/ERP automation with n8n, booking web apps in React/TypeScript and Blazor/.NET, and AR/AP tracking grounded in SAP FI concepts.",
          },
          odesur: {
            title: "IT Assistant",
            description: "Logistics management of IT infrastructure, inventory tracking, vendor coordination, and incident resolution.",
          },
          pitentino: {
            title: "IT Educator",
            description: "Argentine representative teaching classes on Prompts, Sustainability, and culture in an economics school with programming integration.",
          },
          wildsmile: {
            title: "Systems & Functional Analyst",
            description: "Enterprise systems analysis and support for the European market using Java (Play Framework / MVC). Active participation in functional requirements gathering for business logic and SVN to Git migration.",
          },
          ioba: {
            title: "Systems Analyst",
            description: "Co-design and team development of a comprehensive virtual appointment system focused on ophthalmology clinics, applying Clean Architecture and DDD.",
          },
          esba: {
            title: "Professional Internship",
            description: "Systems Integration and Server Programming.",
          },
        },
      },
      certifications: {
        title: "Certifications & Courses",
        subtitle: "Continuous training and certifications earned throughout my career",
      },
      contact: {
        title: "Contact",
        subtitle: "Have a project in mind or a question? Feel free to write to me",
        infoTitle: "Contact Information",
        email: "Email",
        location: "Location",
        locationValue: "Santa Fe, Argentina",
        availability: "Availability",
        availabilityValue: "Available for freelance projects and job opportunities",
        downloadCvTitle: "Curriculum Vitae",
        downloadCvDesc: "Download my CV in PDF format",
        downloadCvBtn: "Download CV",
        formTitle: "Send Me a Message",
        nameLabel: "Name",
        namePlaceholder: "Your name",
        emailLabel: "Email",
        emailPlaceholder: "your@email.com",
        subjectLabel: "Subject",
        subjectPlaceholder: "Message subject",
        messageLabel: "Message",
        messagePlaceholder: "Write your message here...",
        sendBtn: "Send Message",
      },
      footer: {
        createdBy: "Created by Tomás Raspo.",
        rights: "All rights reserved.",
      },
    },
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "es",
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
