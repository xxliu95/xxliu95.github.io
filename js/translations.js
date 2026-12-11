const translations = {
    es: {
        // Header
        'nav.home': 'Currículum',
        'nav.tools': 'Herramientas',
        'nav.github': 'Mi Github',
        
        // Hero Section
        'hero.title': 'Xinxin Liu',
        'hero.subtitle': 'Ingeniero de Software Senior | Team Leader',
        
        // About Section
        'about.title': 'Sobre Mí',
        'about.content': 'Ingeniero de software senior y Team Leader en Ericsson en packet core LTE/5G (UPF). Lidero planificación, alineación con stakeholders y desbloqueo del equipo, manteniendo hands-on en C en features, revisiones y mentoring. Enfoque en predictibilidad de entrega y mejora continua, con colaboración distribuida entre Europa y China.',
        
        // Experience Section
        'experience.title': 'Experiencia',
        'experience.ericsson.title': 'Ingeniero de Software Senior / Team Leader',
        'experience.ericsson.company': 'Ericsson Spain SA. | Madrid',
        'experience.ericsson.date': 'Julio 2021 - Presente',
        'experience.ericsson.note': 'Team Leader desde mayo 2026 (antes Software Development Engineer). LTE EPC y 5G UPF, microservicios cloud-native en C.',
        'experience.ericsson.task1': 'Ownership end-to-end de features UPF en C (diseño, implementación, docs, tests); automatización Shell/Python y mejoras de CI/CD',
        'experience.ericsson.task2': 'Como Team Leader: planificación Gantt, alineación con stakeholders y desbloqueo de la entrega; priorizo mejoras junto a las features',
        'experience.ericsson.task3': 'Code reviews y mentoring; colaboro con equipos distribuidos en Europa y China',
        'experience.ericsson.task4': 'Mejoré el cumplimiento de fecha de features de ~21 días de retraso vs compromiso a ~2 días de antelación',
        'experience.ericsson.task5': 'Reduje el backlog de mejoras ~75% en medio año, manteniendo el flujo de features',
        'experience.ericsson.task6': 'Subí la cobertura de un submódulo de DPI (Deep Packet Inspection) a ≥80%; mejoré la precisión del framework de tests ~40% y estabilicé ~20% de tests flaky',
        'experience.ericsson.task7': 'Aporté ~25% del refactor L2TP del 5G PCG (compile ~2× vs EPC); eliminé 1000+ avisos clang-tidy; resolví incidencias complejas de producción y cliente',
        
        'experience.freelance.title': 'Desarrollador Full-stack',
        'experience.freelance.company': 'Autónomo',
        'experience.freelance.date': 'Feb 2025 – Presente',
        'experience.freelance.task1': 'Desarrollo aplicaciones web con React, Django y PostgreSQL desplegadas en Google Cloud',
        'experience.freelance.task2': 'Integro APIs de terceros, servicios de pago y proveedores logísticos',
        'experience.freelance.task3': 'Uso LLMs, agentes de IA y flujos MCP para acelerar el desarrollo y automatizar procesos de negocio',
        
        'experience.intern.title': 'Ingeniero de Desarrollo de Software I+D (Prácticas)',
        'experience.intern.company': 'Ericsson Spain SA. | Madrid',
        'experience.intern.date': 'Julio 2020 – Junio 2021',
        'experience.intern.task1': 'Desarrollé simulaciones de optimización de tráfico y streaming adaptativo con NS-3 y C++',
        'experience.intern.task2': 'Implementé algoritmos ABR y realicé análisis de rendimiento',
        
        // Education Section
        'education.title': 'Educación',
        'education.meng.degree': 'Máster en Ingeniería de Telecomunicación',
        'education.meng.school': 'Universidad Politécnica de Madrid | España',
        'education.meng.date': 'Septiembre 2019 – Julio 2021',
        
        'education.beng.degree': 'Grado en Ingeniería de Tecnologías y Servicios de Telecomunicación',
        'education.beng.school': 'Universidad Politécnica de Madrid | España',
        'education.beng.date': 'Septiembre 2015 – Julio 2019',
        'education.beng.note': 'Graduado en el 10% superior de la promoción.',
        
        'education.tsinghua.degree': 'Estudiante de Investigación Visitante - Ciencias de la Computación',
        'education.tsinghua.school': 'Universidad de Tsinghua | China',
        'education.tsinghua.date': 'Septiembre 2018 – Enero 2019',
        
        // Courses Section
        'courses.title': 'Cursos y Certificaciones',
        'courses.llm.name': 'Generative AI LLM Fundamental 2026',
        'courses.llm.provider': 'Ericsson | Julio 2026',
        'courses.prompt.name': 'Prompt Engineering badge - Fundamental level Assessment 2026',
        'courses.prompt.provider': 'Ericsson | Junio 2026',
        'courses.playground.name': 'Fundamentals of the Generative AI Playground 2025',
        'courses.playground.provider': 'Ericsson | Julio 2025',
        'courses.automation.name': 'BCSS - CNE Fundamental Automation assessment',
        'courses.automation.provider': 'Ericsson | Noviembre 2024',
        'courses.go.name': 'Lenguaje Go',
        'courses.go.provider': 'Ericsson & Universidad Carlos III | Octubre 2024',
        'courses.docker.name': 'Introducción a Docker + administración de Kubernetes y Helm',
        'courses.docker.provider': 'Component Soft | Agosto 2024',
        'courses.redis.name': 'Almacenamiento de Datos en Memoria Redis',
        'courses.redis.provider': 'Skillsoft | Mayo 2024',
        'courses.cloud.name': 'Cloud Native-Experienced Assessment 2026',
        'courses.cloud.provider': 'Ericsson | Octubre 2026',

        'contact.email': 'Email',
        'contact.github': 'GitHub',
        'contact.linkedin': 'LinkedIn',
        'contact.phone': 'Teléfono',
        
        // Skills Section
        'skills.title': 'Habilidades',
        'skills.languages.title': 'Idiomas',
        'skills.languages.chinese': 'Chino (Nativo)',
        'skills.languages.spanish': 'Español (Nativo)',
        'skills.languages.english': 'Inglés (C1)',
        
        'skills.programming.title': 'Programación',
        'skills.ai.title': 'IA',
        
        'skills.technologies.title': 'Herramientas',
        
        'skills.soft.title': 'Soft Skills',
        'skills.soft.agile': 'Trabajo en equipo Agile',
        'skills.soft.problem': 'Resolución de problemas complejos',
        'skills.soft.troubleshooting': 'Troubleshooting',
        'skills.soft.leadership': 'Liderazgo de proyectos técnicos',
        
        // Tools Page
        'tools.title': 'Herramientas',
        'tools.lead': 'Utilidades rápidas para el día a día',
        'tools.common.open': 'Abrir herramienta',
        'tools.common.copy': 'Copiar',
        'tools.common.copied': 'Copiado',
        'tools.common.clear': 'Limpiar',

        'tools.text.title': 'Limpieza de texto',
        'tools.text.description': 'Mayúsculas, minúsculas, título, espacios extras y texto en una sola línea.',
        'tools.text.modal.title': 'Limpieza de texto',
        'tools.text.label': 'Texto',
        'tools.text.placeholder': 'Pega tu texto aquí...',
        'tools.text.upper': 'MAYÚSCULAS',
        'tools.text.lower': 'minúsculas',
        'tools.text.titleCase': 'Título',
        'tools.text.sentence': 'Frase',
        'tools.text.trim': 'Limpiar espacios',
        'tools.text.oneline': 'Una línea',
        
        'tools.numero.title': 'Número a letras',
        'tools.numero.description': 'Convierte números a su representación en letras en español. Soporta números enteros y decimales.',
        'tools.numero.button': 'Abrir herramienta',
        'tools.numero.modal.title': 'Número a letras en español',
        'tools.numero.modal.label': 'Ingresa un número',
        'tools.numero.modal.placeholder': 'Ejemplo: 1.234,56',
        'tools.numero.modal.convert': 'Convertir',
        'tools.numero.modal.copy': 'Copiar resultado',
        'tools.numero.modal.copied': 'Copiado',
        'tools.numero.modal.error': 'Error: número no válido',
        
        'tools.qr.title': 'Generador de Código QR',
        'tools.qr.description': 'QR personalizable: estilo, colores, tamaño, margen e icono central.',
        'tools.qr.button': 'Abrir herramienta',
        'tools.qr.modal.title': 'Generador de Código QR',
        'tools.qr.modal.label': 'Texto o URL',
        'tools.qr.modal.placeholder': 'Ejemplo: https://tuwebsite.com',
        'tools.qr.modal.generate': 'Generar QR',
        'tools.qr.modal.download': 'Descargar QR',
        'tools.qr.preview': 'Vista previa',
        'tools.qr.preview.empty': 'Escribe un texto o URL para ver el QR',
        'tools.qr.size': 'Tamaño',
        'tools.qr.margin': 'Margen',
        'tools.qr.dots': 'Estilo de puntos',
        'tools.qr.dots.square': 'Cuadrado',
        'tools.qr.dots.dots': 'Puntos',
        'tools.qr.dots.rounded': 'Redondeado',
        'tools.qr.dots.extra': 'Extra redondeado',
        'tools.qr.dots.classy': 'Elegante',
        'tools.qr.dots.classyRounded': 'Elegante redondeado',
        'tools.qr.corners': 'Esquinas',
        'tools.qr.corners.square': 'Cuadradas',
        'tools.qr.corners.soft': 'Suaves',
        'tools.qr.corners.dot': 'Punto',
        'tools.qr.corners.rounded': 'Redondeadas',
        'tools.qr.corners.extra': 'Extra redondeadas',
        'tools.qr.corners.classy': 'Elegantes',
        'tools.qr.fg': 'QR',
        'tools.qr.bg': 'Fondo',
        'tools.qr.colors': 'Colores',
        'tools.qr.ec': 'Corrección de error',
        'tools.qr.icon': 'Icono central',
        'tools.qr.icon.clear': 'Quitar logo',
        'tools.qr.icon.upload': 'Sube tu logo',
        'tools.qr.icon.upload.hint': 'Se recorta al centro en cuadrado',
        'tools.qr.icon.size': 'Tamaño del icono',
        'tools.qr.icon.margin': 'Borde del icono',
        'tools.qr.error.lib': 'No se pudo cargar la librería QR. Recarga la página.',
        'tools.qr.error.long': 'El texto es demasiado largo para un QR fiable.',
        'tools.qr.error.build': 'No se pudo generar este QR. Prueba un texto más corto u otras opciones.',
        'tools.qr.error.image': 'Sube un archivo de imagen.',
        'tools.qr.error.imagesize': 'El logo debe pesar menos de 2MB.',
        'tools.qr.error.contrast': 'Bajo contraste: este QR puede ser difícil de escanear.',
        
        'tools.unit.title': 'Conversor de Unidades',
        'tools.unit.description': 'Convierte entre diferentes unidades de longitud, peso y temperatura.',
        'tools.unit.button': 'Abrir herramienta',
        'tools.unit.modal.title': 'Conversor de Unidades',
        'tools.unit.modal.type': 'Tipo de conversión',
        'tools.unit.modal.type.length': 'Longitud',
        'tools.unit.modal.type.weight': 'Peso',
        'tools.unit.modal.type.temperature': 'Temperatura',
        'tools.unit.modal.from': 'De',
        'tools.unit.modal.to': 'A',
        'tools.unit.modal.value': 'Valor',
        'tools.unit.modal.placeholder': 'Ingresa el valor',
        
        // Unit converter units - Spanish
        'tools.unit.length.metros': 'Metros',
        'tools.unit.length.kilómetros': 'Kilómetros',
        'tools.unit.length.centímetros': 'Centímetros',
        'tools.unit.length.milímetros': 'Milímetros',
        'tools.unit.length.millas': 'Millas',
        'tools.unit.length.pies': 'Pies',
        'tools.unit.length.pulgadas': 'Pulgadas',
        
        'tools.unit.weight.kilogramos': 'Kilogramos',
        'tools.unit.weight.gramos': 'Gramos',
        'tools.unit.weight.miligramos': 'Miligramos',
        'tools.unit.weight.libras': 'Libras',
        'tools.unit.weight.onzas': 'Onzas',
        'tools.unit.weight.toneladas': 'Toneladas',
        
        'tools.unit.temperature.celsius': 'Celsius',
        'tools.unit.temperature.fahrenheit': 'Fahrenheit',
        'tools.unit.temperature.kelvin': 'Kelvin',
        
        'tools.word.title': 'Contador de Palabras',
        'tools.word.description': 'Cuenta palabras, caracteres, líneas y estima el tiempo de lectura.',
        'tools.word.button': 'Abrir herramienta',
        'tools.word.modal.title': 'Contador de Palabras',
        'tools.word.modal.label': 'Texto',
        'tools.word.modal.placeholder': 'Escribe o pega tu texto aquí...',
        'tools.word.modal.words': 'Palabras',
        'tools.word.modal.chars': 'Caracteres',
        'tools.word.modal.charsNoSpaces': 'Sin espacios',
        'tools.word.modal.lines': 'Líneas',
        'tools.word.modal.reading': 'Tiempo de lectura',
        
        'tools.json.title': 'Formateador JSON',
        'tools.json.description': 'Formatea, valida y embellece código JSON de manera rápida y sencilla.',
        'tools.json.button': 'Abrir herramienta',
        'tools.json.modal.title': 'Formateador JSON',
        'tools.json.modal.label': 'JSON sin formatear',
        'tools.json.modal.placeholder': '{"ejemplo": "Pega tu JSON aquí"}',
        'tools.json.modal.format': 'Formatear',
        'tools.json.modal.minify': 'Minificar',
        'tools.json.modal.error': 'Error: JSON inválido',

        'tools.dates.title': 'Calculadora de días',
        'tools.dates.description': 'Calcula días naturales y laborables en España entre dos fechas, con o sin incluir los extremos.',
        'tools.dates.modal.title': 'Calculadora de días',
        'tools.dates.modal.from': 'Fecha inicio',
        'tools.dates.modal.to': 'Fecha fin',
        'tools.dates.modal.inclusive': 'Incluir las dos fechas seleccionadas',
        'tools.dates.modal.note': 'Días laborables: lunes a viernes, sin festivos nacionales de España. No incluye festivos autonómicos.',
        'tools.dates.modal.calendar': 'Días naturales',
        'tools.dates.modal.business': 'Días laborables',
        'tools.dates.modal.holidays': 'Festivos nacionales',
        'tools.dates.modal.empty': 'Selecciona dos fechas para calcular.',
        
        // Footer
        'footer.rights': '© 2026 Xinxin Liu. Todos los derechos reservados.',
        'footer.language': 'Idioma',
        'footer.langChanged': 'Idioma cambiado a Español'
    },
    en: {
        // Header
        'nav.home': 'CV',
        'nav.tools': 'Tools',
        'nav.github': 'My Github',
        
        // Hero Section
        'hero.title': 'Xinxin Liu',
        'hero.subtitle': 'Senior Software Engineer | Team Leader',
        
        // About Section
        'about.title': 'About Me',
        'about.content': 'Senior software engineer and Team Leader at Ericsson on LTE/5G packet core (UPF). Lead planning, stakeholder alignment, and unblocking for the team while staying hands-on in C on features, reviews, and mentoring. Focus on delivery predictability and continuous improvement across distributed collaboration between Europe and China.',
        
        // Experience Section
        'experience.title': 'Experience',
        'experience.ericsson.title': 'Senior Software Engineer / Team Leader',
        'experience.ericsson.company': 'Ericsson Spain SA. | Madrid',
        'experience.ericsson.date': 'July 2021 - Present',
        'experience.ericsson.note': 'Team Leader since May 2026 (previously Software Development Engineer). LTE EPC and 5G UPF, cloud-native C microservices.',
        'experience.ericsson.task1': 'Own UPF features end-to-end in C (design, implementation, docs, tests); Shell/Python automation and CI/CD improvements',
        'experience.ericsson.task2': 'As Team Leader: Gantt planning, stakeholder alignment, and unblocking delivery; prioritize improvements alongside features',
        'experience.ericsson.task3': 'Code reviews and mentoring; collaborate with distributed teams across Europe and China',
        'experience.ericsson.task4': 'Improved feature schedule performance from ~21 days late vs commitment to ~2 days early',
        'experience.ericsson.task5': 'Cut the improvement backlog by ~75% in half a year while keeping feature flow',
        'experience.ericsson.task6': 'Raised coverage of a submodule from DPI (Deep Packet Inspection) to ≥80%; improved test-framework accuracy by ~40% and stabilized ~20% of flaky tests',
        'experience.ericsson.task7': 'Contributed ~25% of the 5G PCG L2TP port refactor (compile ~2× vs EPC); removed 1000+ clang-tidy warnings; resolved complex production and customer issues',
        
        'experience.freelance.title': 'Full-stack Developer',
        'experience.freelance.company': 'Self-Employed',
        'experience.freelance.date': 'Feb 2025 – Present',
        'experience.freelance.task1': 'Develop web applications with React, Django and PostgreSQL deployed in Google Cloud',
        'experience.freelance.task2': 'Integrate third-party APIs, payment services and logistics providers',
        'experience.freelance.task3': 'Leverage LLMs, AI agents and MCP-based workflows to accelerate development and automate business processes',
        
        'experience.intern.title': 'R&D Software Development Engineer Intern',
        'experience.intern.company': 'Ericsson Spain SA. | Madrid',
        'experience.intern.date': 'July 2020 – June 2021',
        'experience.intern.task1': 'Developed traffic optimization and adaptive video streaming simulations using NS-3 and C++',
        'experience.intern.task2': 'Implemented ABR algorithms and performed performance analysis',
        
        // Education Section
        'education.title': 'Education',
        'education.meng.degree': 'MEng in Telecommunication Engineering',
        'education.meng.school': 'Universidad Politécnica de Madrid | Spain',
        'education.meng.date': 'September 2019 – July 2021',
        
        'education.beng.degree': 'BEng in Telecommunication Technologies and Services Engineering',
        'education.beng.school': 'Universidad Politécnica de Madrid | Spain',
        'education.beng.date': 'September 2015 – July 2019',
        'education.beng.note': 'Graduated in the top 10% of the class.',
        
        'education.tsinghua.degree': 'Visiting Research Student - Computer Science',
        'education.tsinghua.school': 'Tsinghua University | China',
        'education.tsinghua.date': 'September 2018 – January 2019',
        
        // Courses Section
        'courses.title': 'Courses & Certifications',
        'courses.llm.name': 'Generative AI LLM Fundamental 2026',
        'courses.llm.provider': 'Ericsson | July 2026',
        'courses.prompt.name': 'Prompt Engineering badge - Fundamental level Assessment 2026',
        'courses.prompt.provider': 'Ericsson | June 2026',
        'courses.playground.name': 'Fundamentals of the Generative AI Playground 2025',
        'courses.playground.provider': 'Ericsson | July 2025',
        'courses.automation.name': 'BCSS - CNE Fundamental Automation assessment',
        'courses.automation.provider': 'Ericsson | November 2024',
        'courses.go.name': 'Go Language',
        'courses.go.provider': 'Ericsson & Universidad Carlos III | October 2024',
        'courses.docker.name': 'Docker intro + Kubernetes & Helm admin',
        'courses.docker.provider': 'Component Soft | August 2024',
        'courses.redis.name': 'Redis In-memory Data Store',
        'courses.redis.provider': 'Skillsoft | May 2024',
        'courses.cloud.name': 'Cloud Native-Experienced Assessment 2026',
        'courses.cloud.provider': 'Ericsson | October 2026',

        'contact.email': 'Email',
        'contact.github': 'GitHub',
        'contact.linkedin': 'LinkedIn',
        'contact.phone': 'Phone',
        
        // Skills Section
        'skills.title': 'Skills',
        'skills.languages.title': 'Languages',
        'skills.languages.chinese': 'Chinese (Native)',
        'skills.languages.spanish': 'Spanish (Native)',
        'skills.languages.english': 'English (C1)',
        
        'skills.programming.title': 'Programming',
        'skills.ai.title': 'AI',
        
        'skills.technologies.title': 'Tools',
        
        'skills.soft.title': 'Soft Skills',
        'skills.soft.agile': 'Agile Teamwork',
        'skills.soft.problem': 'Complex Problem Solving',
        'skills.soft.troubleshooting': 'Troubleshooting',
        'skills.soft.leadership': 'Tech Project Leadership',
        
        // Tools Page
        'tools.title': 'Tools',
        'tools.lead': 'Quick utilities for everyday work',
        'tools.common.open': 'Open tool',
        'tools.common.copy': 'Copy',
        'tools.common.copied': 'Copied',
        'tools.common.clear': 'Clear',

        'tools.text.title': 'Text cleanup',
        'tools.text.description': 'Uppercase, lowercase, title case, extra spaces, and one-line text.',
        'tools.text.modal.title': 'Text cleanup',
        'tools.text.label': 'Text',
        'tools.text.placeholder': 'Paste your text here...',
        'tools.text.upper': 'UPPERCASE',
        'tools.text.lower': 'lowercase',
        'tools.text.titleCase': 'Title Case',
        'tools.text.sentence': 'Sentence case',
        'tools.text.trim': 'Clean spaces',
        'tools.text.oneline': 'One line',
        
        'tools.numero.title': 'Number to Words',
        'tools.numero.description': 'Convert numbers to their written representation in Spanish. Supports integers and decimals.',
        'tools.numero.button': 'Open Tool',
        'tools.numero.modal.title': 'Number to Words in Spanish',
        'tools.numero.modal.label': 'Enter a number',
        'tools.numero.modal.placeholder': 'Example: 1.234,56',
        'tools.numero.modal.convert': 'Convert',
        'tools.numero.modal.copy': 'Copy result',
        'tools.numero.modal.copied': 'Copied',
        'tools.numero.modal.error': 'Error: invalid number',
        
        'tools.qr.title': 'QR Code Generator',
        'tools.qr.description': 'Customizable QR: style, colors, size, margin, and center icon.',
        'tools.qr.button': 'Open Tool',
        'tools.qr.modal.title': 'QR Code Generator',
        'tools.qr.modal.label': 'Text or URL',
        'tools.qr.modal.placeholder': 'Example: https://yourwebsite.com',
        'tools.qr.modal.generate': 'Generate QR',
        'tools.qr.modal.download': 'Download QR',
        'tools.qr.preview': 'Preview',
        'tools.qr.preview.empty': 'Type text or a URL to preview the QR',
        'tools.qr.size': 'Size',
        'tools.qr.margin': 'Margin',
        'tools.qr.dots': 'Dot style',
        'tools.qr.dots.square': 'Square',
        'tools.qr.dots.dots': 'Dots',
        'tools.qr.dots.rounded': 'Rounded',
        'tools.qr.dots.extra': 'Extra rounded',
        'tools.qr.dots.classy': 'Classy',
        'tools.qr.dots.classyRounded': 'Classy rounded',
        'tools.qr.corners': 'Corners',
        'tools.qr.corners.square': 'Square',
        'tools.qr.corners.soft': 'Soft',
        'tools.qr.corners.dot': 'Dot',
        'tools.qr.corners.rounded': 'Rounded',
        'tools.qr.corners.extra': 'Extra rounded',
        'tools.qr.corners.classy': 'Classy',
        'tools.qr.fg': 'QR',
        'tools.qr.bg': 'Background',
        'tools.qr.colors': 'Colors',
        'tools.qr.ec': 'Error correction',
        'tools.qr.icon': 'Center icon',
        'tools.qr.icon.clear': 'Remove logo',
        'tools.qr.icon.upload': 'Upload your logo',
        'tools.qr.icon.upload.hint': 'Auto center-cropped to square',
        'tools.qr.icon.size': 'Icon size',
        'tools.qr.icon.margin': 'Icon border',
        'tools.qr.error.lib': 'QR library failed to load. Refresh the page.',
        'tools.qr.error.long': 'Text is too long for a reliable QR code.',
        'tools.qr.error.build': 'Could not generate this QR. Try shorter text or different options.',
        'tools.qr.error.image': 'Please upload an image file.',
        'tools.qr.error.imagesize': 'Logo must be under 2MB.',
        'tools.qr.error.contrast': 'Low contrast: this QR may be hard to scan.',
        
        'tools.unit.title': 'Unit Converter',
        'tools.unit.description': 'Convert between different units of length, weight and temperature.',
        'tools.unit.button': 'Open Tool',
        'tools.unit.modal.title': 'Unit Converter',
        'tools.unit.modal.type': 'Conversion type',
        'tools.unit.modal.type.length': 'Length',
        'tools.unit.modal.type.weight': 'Weight',
        'tools.unit.modal.type.temperature': 'Temperature',
        'tools.unit.modal.from': 'From',
        'tools.unit.modal.to': 'To',
        'tools.unit.modal.value': 'Value',
        'tools.unit.modal.placeholder': 'Enter value',
        
        // Unit converter units - English
        'tools.unit.length.metros': 'Meters',
        'tools.unit.length.kilómetros': 'Kilometers',
        'tools.unit.length.centímetros': 'Centimeters',
        'tools.unit.length.milímetros': 'Millimeters',
        'tools.unit.length.millas': 'Miles',
        'tools.unit.length.pies': 'Feet',
        'tools.unit.length.pulgadas': 'Inches',
        
        'tools.unit.weight.kilogramos': 'Kilograms',
        'tools.unit.weight.gramos': 'Grams',
        'tools.unit.weight.miligramos': 'Milligrams',
        'tools.unit.weight.libras': 'Pounds',
        'tools.unit.weight.onzas': 'Ounces',
        'tools.unit.weight.toneladas': 'Tonnes',
        
        'tools.unit.temperature.celsius': 'Celsius',
        'tools.unit.temperature.fahrenheit': 'Fahrenheit',
        'tools.unit.temperature.kelvin': 'Kelvin',
        
        'tools.word.title': 'Word Counter',
        'tools.word.description': 'Count words, characters, lines and estimate reading time.',
        'tools.word.button': 'Open Tool',
        'tools.word.modal.title': 'Word Counter',
        'tools.word.modal.label': 'Text',
        'tools.word.modal.placeholder': 'Type or paste your text here...',
        'tools.word.modal.words': 'Words',
        'tools.word.modal.chars': 'Characters',
        'tools.word.modal.charsNoSpaces': 'No spaces',
        'tools.word.modal.lines': 'Lines',
        'tools.word.modal.reading': 'Reading time',
        
        'tools.json.title': 'JSON Formatter',
        'tools.json.description': 'Format, validate and beautify JSON code quickly and easily.',
        'tools.json.button': 'Open Tool',
        'tools.json.modal.title': 'JSON Formatter',
        'tools.json.modal.label': 'Unformatted JSON',
        'tools.json.modal.placeholder': '{"example": "Paste your JSON here"}',
        'tools.json.modal.format': 'Format',
        'tools.json.modal.minify': 'Minify',
        'tools.json.modal.error': 'Error: Invalid JSON',

        'tools.dates.title': 'Day Calculator',
        'tools.dates.description': 'Count calendar days and Spanish business days between two dates, with or without the endpoints.',
        'tools.dates.modal.title': 'Day Calculator',
        'tools.dates.modal.from': 'Start date',
        'tools.dates.modal.to': 'End date',
        'tools.dates.modal.inclusive': 'Include both selected dates',
        'tools.dates.modal.note': 'Business days: Monday–Friday, excluding Spanish national holidays. Regional holidays are not included.',
        'tools.dates.modal.calendar': 'Calendar days',
        'tools.dates.modal.business': 'Business days',
        'tools.dates.modal.holidays': 'National holidays',
        'tools.dates.modal.empty': 'Select two dates to calculate.',
        
        // Footer
        'footer.rights': '© 2026 Xinxin Liu. All rights reserved.',
        'footer.language': 'Language',
        'footer.langChanged': 'Language changed to English'
    },
    zh: {
        // Header
        'nav.home': '简历',
        'nav.tools': '工具',
        'nav.github': '我的Github',
        
        // Hero Section
        'hero.title': '留鑫鑫',
        'hero.subtitle': '高级软件工程师 | Team Leader',
        
        // About Section
        'about.title': '关于我',
        'about.content': '爱立信高级软件工程师与 Team Leader，负责 LTE/5G 分组核心网（UPF）。负责计划、干系人对齐与团队 unblock，同时继续用 C 做 feature、评审与辅导。关注交付可预测性与持续改进，并与欧洲及中国分布式团队协作。',
        
        // Experience Section
        'experience.title': '工作经验',
        'experience.ericsson.title': '高级软件工程师 / Team Leader',
        'experience.ericsson.company': '爱立信西班牙 | 马德里',
        'experience.ericsson.date': '2021年7月 - 至今',
        'experience.ericsson.note': '自 2026年5月起担任 Team Leader（此前为 Software Development Engineer）。LTE EPC 与 5G UPF，云原生 C 微服务。',
        'experience.ericsson.task1': '端到端负责 UPF feature（设计、实现、文档、测试，C）；Shell/Python 自动化与 CI/CD 改进',
        'experience.ericsson.task2': '作为 Team Leader：Gantt 计划、干系人对齐与交付 unblock；在 feature 之外推进改进项',
        'experience.ericsson.task3': 'Code review 与 mentoring；与欧洲及中国分布式团队协作',
        'experience.ericsson.task4': '将 feature 相对承诺日期的进度从平均晚约 21 天提升到平均提前约 2 天',
        'experience.ericsson.task5': '半年内将改进 backlog 削减约 75%，同时保持 feature 交付',
        'experience.ericsson.task6': '将 DPI（深度包检测）下某子模块覆盖率提升至 ≥80%；测试框架准确度提升约 40%，稳定约 20% 的 flaky 测试',
        'experience.ericsson.task7': '贡献约 25% 的 5G PCG L2TP 移植重构（编译约快 2× vs EPC）；清理 1000+ clang-tidy 告警；解决复杂生产与客户问题',
        
        'experience.freelance.title': '全栈开发工程师',
        'experience.freelance.company': '独立开发',
        'experience.freelance.date': '2025年2月 - 至今',
        'experience.freelance.task1': '使用 React、Django 与 PostgreSQL 开发 Web 应用，并部署于 Google Cloud',
        'experience.freelance.task2': '集成第三方 API、支付服务与物流服务商',
        'experience.freelance.task3': '运用 LLM、AI Agent 与 MCP 工作流加速开发并自动化业务流程',
        
        'experience.intern.title': '研发软件开发工程师实习生',
        'experience.intern.company': '爱立信西班牙 | 马德里',
        'experience.intern.date': '2020年7月 - 2021年6月',
        'experience.intern.task1': '基于 NS-3 与 C++ 开发流量优化及自适应视频流仿真',
        'experience.intern.task2': '实现 ABR 算法并进行性能分析',
        
        // Education Section
        'education.title': '教育背景',
        'education.meng.degree': '电信工程硕士',
        'education.meng.school': '马德里理工大学 | 西班牙',
        'education.meng.date': '2019年9月 - 2021年7月',
        
        'education.beng.degree': '电信技术与服务工程本科',
        'education.beng.school': '马德里理工大学 | 西班牙',
        'education.beng.date': '2015年9月 - 2019年7月',
        'education.beng.note': '毕业成绩位于年级前 10%。',
        
        'education.tsinghua.degree': '交换生 - 计算机科学',
        'education.tsinghua.school': '清华大学 | 中国',
        'education.tsinghua.date': '2018年9月 - 2019年1月',
        
        // Courses Section
        'courses.title': '课程与认证',
        'courses.llm.name': 'Generative AI LLM Fundamental 2026',
        'courses.llm.provider': '爱立信 | 2026年7月',
        'courses.prompt.name': 'Prompt Engineering badge - Fundamental level Assessment 2026',
        'courses.prompt.provider': '爱立信 | 2026年6月',
        'courses.playground.name': 'Fundamentals of the Generative AI Playground 2025',
        'courses.playground.provider': '爱立信 | 2025年7月',
        'courses.automation.name': 'BCSS - CNE Fundamental Automation assessment',
        'courses.automation.provider': '爱立信 | 2024年11月',
        'courses.go.name': 'Go语言',
        'courses.go.provider': '爱立信 & 卡洛斯三世大学 | 2024年10月',
        'courses.docker.name': 'Docker入门 + Kubernetes & Helm管理',
        'courses.docker.provider': 'Component Soft | 2024年8月',
        'courses.redis.name': 'Redis内存数据存储',
        'courses.redis.provider': 'Skillsoft | 2024年5月',
        'courses.cloud.name': 'Cloud Native-Experienced Assessment 2026',
        'courses.cloud.provider': '爱立信 | 2026年10月',

        'contact.email': '邮箱',
        'contact.github': 'GitHub',
        'contact.linkedin': 'LinkedIn',
        'contact.phone': '电话',
        
        // Skills Section
        'skills.title': '技能',
        'skills.languages.title': '语言',
        'skills.languages.chinese': '中文（母语）',
        'skills.languages.spanish': '西班牙语（母语）',
        'skills.languages.english': '英语（C1）',
        
        'skills.programming.title': '编程',
        'skills.ai.title': 'AI',
        
        'skills.technologies.title': '工具',
        
        'skills.soft.title': '软技能',
        'skills.soft.agile': '敏捷团队协作',
        'skills.soft.problem': '复杂问题解决',
        'skills.soft.troubleshooting': '故障排查',
        'skills.soft.leadership': '技术项目领导',
        
        // Tools Page
        'tools.title': '工具',
        'tools.lead': '日常实用小工具',
        'tools.common.open': '打开工具',
        'tools.common.copy': '复制',
        'tools.common.copied': '已复制',
        'tools.common.clear': '清空',

        'tools.text.title': '文本清理',
        'tools.text.description': '大小写转换、标题格式、清理多余空格、合并为一行。',
        'tools.text.modal.title': '文本清理',
        'tools.text.label': '文本',
        'tools.text.placeholder': '在此粘贴文本...',
        'tools.text.upper': '全大写',
        'tools.text.lower': '全小写',
        'tools.text.titleCase': '标题格式',
        'tools.text.sentence': '句首大写',
        'tools.text.trim': '清理空格',
        'tools.text.oneline': '合并一行',
        
        'tools.numero.title': '数字转文字',
        'tools.numero.description': '将数字转为西班牙语文字表达，支持整数和小数。',
        'tools.numero.button': '打开工具',
        'tools.numero.modal.title': '西班牙语数字转文字',
        'tools.numero.modal.label': '输入数字',
        'tools.numero.modal.placeholder': '例如：1.234,56',
        'tools.numero.modal.convert': '转换',
        'tools.numero.modal.copy': '复制结果',
        'tools.numero.modal.copied': '已复制',
        'tools.numero.modal.error': '错误：无效数字',
        
        'tools.qr.title': '二维码生成器',
        'tools.qr.description': '可个性化：样式、颜色、尺寸、边距与中心图标。',
        'tools.qr.button': '打开工具',
        'tools.qr.modal.title': '二维码生成器',
        'tools.qr.modal.label': '文本或URL',
        'tools.qr.modal.placeholder': '例如：https://yourwebsite.com',
        'tools.qr.modal.generate': '生成二维码',
        'tools.qr.modal.download': '下载二维码',
        'tools.qr.preview': '预览',
        'tools.qr.preview.empty': '输入文本或网址即可预览二维码',
        'tools.qr.size': '尺寸',
        'tools.qr.margin': '边距',
        'tools.qr.dots': '点样式',
        'tools.qr.dots.square': '方块',
        'tools.qr.dots.dots': '圆点',
        'tools.qr.dots.rounded': '圆角',
        'tools.qr.dots.extra': '大圆角',
        'tools.qr.dots.classy': '典雅',
        'tools.qr.dots.classyRounded': '典雅圆角',
        'tools.qr.corners': '定位角',
        'tools.qr.corners.square': '方形',
        'tools.qr.corners.soft': '方框圆芯',
        'tools.qr.corners.dot': '圆点',
        'tools.qr.corners.rounded': '圆角方芯',
        'tools.qr.corners.extra': '大圆角',
        'tools.qr.corners.classy': '典雅',
        'tools.qr.fg': '二维码',
        'tools.qr.bg': '背景',
        'tools.qr.colors': '颜色',
        'tools.qr.ec': '纠错级别',
        'tools.qr.icon': '中心图标',
        'tools.qr.icon.clear': '移除 Logo',
        'tools.qr.icon.upload': '上传你的 Logo',
        'tools.qr.icon.upload.hint': '自动居中裁切为正方形',
        'tools.qr.icon.size': '图标大小',
        'tools.qr.icon.margin': '图标边框',
        'tools.qr.error.lib': '二维码库加载失败，请刷新页面。',
        'tools.qr.error.long': '文本过长，无法生成可靠的二维码。',
        'tools.qr.error.build': '无法生成该二维码，请尝试更短的文本或其他选项。',
        'tools.qr.error.image': '请上传图片文件。',
        'tools.qr.error.imagesize': 'Logo 需小于 2MB。',
        'tools.qr.error.contrast': '对比度过低：该二维码可能难以扫描。',
        
        'tools.unit.title': '单位转换器',
        'tools.unit.description': '在线换算长度、重量、温度等单位。',
        'tools.unit.button': '打开工具',
        'tools.unit.modal.title': '单位转换器',
        'tools.unit.modal.type': '转换类型',
        'tools.unit.modal.type.length': '长度',
        'tools.unit.modal.type.weight': '重量',
        'tools.unit.modal.type.temperature': '温度',
        'tools.unit.modal.from': '从',
        'tools.unit.modal.to': '到',
        'tools.unit.modal.value': '数值',
        'tools.unit.modal.placeholder': '输入数值',
        
        // Unit converter units - Chinese
        'tools.unit.length.metros': '米',
        'tools.unit.length.kilómetros': '公里',
        'tools.unit.length.centímetros': '厘米',
        'tools.unit.length.milímetros': '毫米',
        'tools.unit.length.millas': '英里',
        'tools.unit.length.pies': '英尺',
        'tools.unit.length.pulgadas': '英寸',
        
        'tools.unit.weight.kilogramos': '公斤',
        'tools.unit.weight.gramos': '克',
        'tools.unit.weight.miligramos': '毫克',
        'tools.unit.weight.libras': '磅',
        'tools.unit.weight.onzas': '盎司',
        'tools.unit.weight.toneladas': '吨',
        
        'tools.unit.temperature.celsius': '摄氏度',
        'tools.unit.temperature.fahrenheit': '华氏度',
        'tools.unit.temperature.kelvin': '开尔文',
        
        'tools.word.title': '字数统计',
        'tools.word.description': '实时统计字数、字符、行数与阅读时间。',
        'tools.word.button': '打开工具',
        'tools.word.modal.title': '字数统计',
        'tools.word.modal.label': '文本',
        'tools.word.modal.placeholder': '在此输入或粘贴文本...',
        'tools.word.modal.words': '字数',
        'tools.word.modal.chars': '字符数',
        'tools.word.modal.charsNoSpaces': '不含空格',
        'tools.word.modal.lines': '行数',
        'tools.word.modal.reading': '阅读时间',
        
        'tools.json.title': 'JSON格式化',
        'tools.json.description': '格式化和压缩JSON数据，支持语法校验。',
        'tools.json.button': '打开工具',
        'tools.json.modal.title': 'JSON格式化',
        'tools.json.modal.label': '未格式化的JSON',
        'tools.json.modal.placeholder': '{"示例": "在此粘贴JSON"}',
        'tools.json.modal.format': '格式化',
        'tools.json.modal.minify': '压缩',
        'tools.json.modal.error': '错误：无效的JSON',

        'tools.dates.title': '日期计算器',
        'tools.dates.description': '计算两个日期之间的自然日与西班牙工作日，可选是否包含起止日期。',
        'tools.dates.modal.title': '日期计算器',
        'tools.dates.modal.from': '开始日期',
        'tools.dates.modal.to': '结束日期',
        'tools.dates.modal.inclusive': '包含所选的起止两天',
        'tools.dates.modal.note': '工作日：周一至周五，排除西班牙全国法定节假日；不含自治区节日。',
        'tools.dates.modal.calendar': '自然日',
        'tools.dates.modal.business': '工作日',
        'tools.dates.modal.holidays': '全国节假日',
        'tools.dates.modal.empty': '请选择两个日期进行计算。',
        
        // Footer
        'footer.rights': '© 2026 Xinxin Liu. 保留所有权利。',
        'footer.language': '语言',
        'footer.langChanged': '语言已更改为中文'
    }
};

function translatePage(lang) {
    const elements = document.querySelectorAll('[data-translate]');
    elements.forEach(el => {
        const key = el.getAttribute('data-translate');
        if (translations[lang] && translations[lang][key]) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = translations[lang][key];
            } else {
                el.textContent = translations[lang][key];
            }
        }
    });

    const htmlElements = document.querySelectorAll('[data-translate-html]');
    htmlElements.forEach(el => {
        const key = el.getAttribute('data-translate-html');
        if (translations[lang] && translations[lang][key]) {
            el.innerHTML = translations[lang][key];
        }
    });
}

// Function to initialize translations after page load
function initTranslations() {
    const savedLang = localStorage.getItem('preferredLanguage') || 'es';
    translatePage(savedLang);
    
    // Set the language selector if it exists
    const languageSelect = document.getElementById('languageSelect');
    if (languageSelect) {
        languageSelect.value = savedLang;
    }
}

// Initialize translation on page load
document.addEventListener('DOMContentLoaded', function() {
    initTranslations();
});

// Expose everything globally so footer and other scripts can access
if (typeof window !== 'undefined') {
    window.translations = translations;
    window.initTranslations = initTranslations;
    window.translatePage = translatePage;
}
