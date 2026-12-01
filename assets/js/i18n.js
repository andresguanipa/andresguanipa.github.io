/* Spanish translations. English is the default text in index.html;
   it is captured from the DOM at start-up so both languages stay in sync. */
window.I18N = {
  roles: {
    en: ['Software Engineer', 'Full-Stack Developer', 'TypeScript · Next.js · Node', 'Payroll & HR platforms', 'Turning workflows into software'],
    es: ['Ingeniero en Informática', 'Desarrollador Full-Stack', 'TypeScript · Next.js · Node', 'Plataformas de nómina y RR. HH.', 'Convierto procesos en software']
  },
  ui: {
    en: { copied: 'Email copied to clipboard ✓', title: 'Andres Guanipa · Software Engineer & Full-Stack Developer in Salt Lake City, Utah' },
    es: { copied: 'Correo copiado al portapapeles ✓', title: 'Andres Guanipa · Ingeniero de Software y Desarrollador Full-Stack en Salt Lake City, Utah' }
  },
  es: {
    'nav.about': 'Sobre mí',
    'nav.experience': 'Experiencia',
    'nav.projects': 'Proyectos',
    'nav.skills': 'Habilidades',
    'nav.contact': 'Contacto',

    'hero.status': 'Ingeniero de Software en PF Staffing Services · Salt Lake City, UT',
    'hero.hi': 'Hola, soy',
    'hero.lead': 'Construyo software del que equipos reales dependen todos los días: programación de personal, procesamiento de nómina, herramientas de reportes financieros y aplicaciones web modernas, de principio a fin, desde la base de datos hasta el último píxel.',
    'hero.cta1': 'Ver mi trabajo',
    'hero.cta2': 'Hablemos',

    'about.title': 'Ingeniero de formación, constructor por naturaleza.',
    'about.p1': 'Soy <strong>Ingeniero de Software en PF Staffing Services</strong> en Utah, donde diseño y construyo sistemas escalables que optimizan la <strong>programación de personal, el procesamiento de nómina y las operaciones internas</strong> con Next.js, Prisma y PostgreSQL.',
    'about.p2': 'Antes de dedicarme por completo a la ingeniería trabajé como <strong>Account Manager</strong>, por lo que combino visión de negocio con experiencia técnica. He liderado proyectos de automatización de procesos, herramientas de reportes financieros y arquitecturas serverless multi-tenant desplegadas en <strong>Neon</strong> y <strong>Vercel</strong>.',
    'about.p3': 'Me gradué <strong>Cum Laude en Ingeniería en Informática</strong> en la Universidad Rafael Belloso Chacín (URBE) en Maracaibo, Venezuela, y me apasionan el aprendizaje continuo, la arquitectura limpia y usar la tecnología para generar un impacto real en el negocio.',
    'about.quote': '"La única manera de hacer un gran trabajo es amar lo que haces."',

    'stats.years': 'años construyendo software',
    'stats.projects': 'proyectos en producción',
    'stats.langs': 'idiomas en los que trabajo (EN · ES)',
    'stats.repos': 'repositorios en GitHub',

    'exp.title': 'Dónde he estado construyendo.',
    'exp.now': 'Actual',
    'exp.full': 'Tiempo completo',
    'exp.pf.date': 'May 2024 — Actualidad',
    'exp.pf.place': 'Utah, Estados Unidos',
    'exp.pf.b1': 'Diseño y construyo sistemas escalables para la <strong>programación de personal, el procesamiento de nómina</strong> y las operaciones internas con Next.js, Prisma y PostgreSQL.',
    'exp.pf.b2': 'Desarrollé una <strong>intranet de nómina</strong> que convierte exportaciones de timecards y asignaciones en libros de Excel formateados, con flujos de aprobación, acceso por roles y generación de PDF.',
    'exp.pf.b3': 'Integré <strong>Microsoft Graph</strong> (Planner, SharePoint y correo de Outlook) para que reportes, aprobaciones y tareas fluyan automáticamente por las herramientas que el equipo ya usa.',
    'exp.pf.b4': 'Desarrollé una plataforma de <strong>cambio de cheques y manejo de efectivo</strong> y herramientas de reportes financieros sobre infraestructura serverless multi-tenant (Neon + Vercel).',
    'exp.pf.b5': 'Construí un <strong>kiosko de registro para eventos</strong>: una PWA a pantalla completa para tablets con flujo animado de varios pasos, panel de administración y exportación a CSV.',

    'exp.am.date': 'Ago 2023 — Dic 2024',
    'exp.am.b1': 'Gestioné cuentas de clientes y su ciclo semanal de nómina, lo que me dio conocimiento de primera mano de los procesos que luego <strong>automaticé como ingeniero</strong>.',

    'exp.urbe.date': 'Nov 2022 — May 2023',
    'exp.urbe.role': 'Ingeniero de Desarrollo Full Stack y Backend',
    'exp.urbe.b1': '<strong>Full Stack Development Engineer</strong> (feb – may 2023): mantuve y mejoré la aplicación móvil de la universidad, hecha con React Native y Expo.',
    'exp.urbe.b2': '<strong>Backend Development Engineer</strong> (nov 2022 – feb 2023): desarrollé servicios REST en una arquitectura de microservicios con Spring Boot, Hibernate, MyBatis, JasperReports y JWT sobre Sybase.',

    'exp.free.badge': 'Freelance',
    'exp.free.date': 'Jun 2021 — Mar 2022',
    'exp.free.place': 'Autónomo · Maracaibo, Venezuela',
    'exp.free.b1': 'Entregué aplicaciones web de facturación, cobranza y control de facturas para un centro comercial y una droguería, con exportación a Excel y PDF.',

    'exp.edu': 'Educación',
    'exp.edu.role': 'Ingeniería en Informática · Cum Laude',
    'exp.edu.b1': 'Egresado <strong>Cum Laude</strong> en agosto de 2022.',
    'exp.edu.b2': 'Certificaciones: <strong>Next.js: El framework de React para producción</strong>, <strong>Curso de Java Spring</strong> y <strong>Curso de Inglés para Developers</strong>.',

    'proj.title': 'Trabajo seleccionado.',
    'proj.sub': 'La mayor parte de mi trabajo reciente vive en repositorios privados de clientes y empleadores, así que aquí te cuento qué hace cada proyecto y cómo está construido.',
    'proj.f.all': 'Todos',
    'proj.f.work': 'Trabajo',
    'proj.f.client': 'Clientes',
    'proj.f.personal': 'Personales',
    'proj.kind.work': 'Trabajo · PF Staffing',
    'proj.kind.personal': 'Personal · Código abierto',
    'proj.kind.freelance': 'Freelance · 2021–2022',
    'proj.payroll': 'Reportes semanales de nómina para muchas empresas cliente: genera libros de Excel formateados a partir de CSV, gestiona flujos de Ready/Approve por Account Manager, crea PDFs automáticamente y se sincroniza con Planner, SharePoint y Outlook.',
    'proj.cash': 'Plataforma de cambio de cheques y cajas que se comunica con máquinas recicladoras de efectivo, registra billetes por denominación en cada caja, cierres y pérdidas, con una edición en la nube sin hardware para reportes y administración.',
    'proj.kiosk.t': 'Kiosko de registro para eventos',
    'proj.kiosk': 'PWA a pantalla completa para tablets: registro animado en 4 pasos que va llenando un gafete en vivo, se adapta al teclado en pantalla, muestra un QR para reseñas y se reinicia solo; además de un panel con varios eventos y exportación a CSV.',
    'proj.bj': 'PWA bilingüe para aprender y practicar el conteo de cartas Hi-Lo: ejercicios de valores, conteo corrido y real, y una mesa completa con hasta 4 jugadores, splits, doblar, seguro y modo enseñanza. Funciona sin internet.',
    'proj.lago': 'Registro y control de cobranza de los locatarios de un centro comercial, con exportación a Excel y PDF.',
    'proj.drug.t': 'Droguería · Facturas',
    'proj.drug': 'Registro, control y pago de facturas de proveedores para Droguería Enmanuelle.',

    'skills.title': 'La caja de herramientas.',
    'skills.front': 'Frontend',
    'skills.back': 'Backend',
    'skills.data': 'Datos',
    'skills.cloud': 'Nube y herramientas',
    'skills.excel': 'Reportes en Excel y PDF (PDFLib)',
    'skills.ai': 'Desarrollo asistido por IA',
    'str.1.t': 'Responsabilidad de punta a punta',
    'str.1': 'Desde las reuniones de requisitos hasta el despliegue: modelo de datos, API, UI, documentación y entrega.',
    'str.2.t': 'Negocio + ingeniería',
    'str.2': 'Fui Account Manager: entiendo la operación antes de automatizarla.',
    'str.3.t': 'Bilingüe',
    'str.3': 'Español (nativo) e inglés: construyo y me comunico en ambos.',

    'int.eyebrow': 'Más allá del código',
    'int.title': 'Cuando no estoy programando.',
    'int.1': 'Series y películas; muy fan de Marvel Studios.',
    'int.2': 'Viajar, conocer gente nueva y sus costumbres. Roma, París y Venecia están en la lista.',
    'int.3': 'Convertir pasatiempos en proyectos, como un entrenador de conteo de cartas.',

    'contact.title': '¿Tienes un proyecto en mente?<br><span class="gradient-text">Construyámoslo.</span>',
    'contact.sub': 'Estoy abierto a proyectos freelance y nuevas oportunidades. Escríbeme y te responderé pronto.',
    'contact.copy': 'Copiar correo',
    'contact.cv': 'Currículum y credenciales ↗',

    'footer.made': 'Diseñado y construido con cariño en Salt Lake City.',
    'footer.top': 'Volver arriba ↑'
  }
};
