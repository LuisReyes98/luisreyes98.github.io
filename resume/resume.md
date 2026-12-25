<link rel="stylesheet" type="text/css" href="resume.css">

<img class="photo" src="nerdearla_fondo_blanco_enfoque.jpeg" alt="Foto de Luis Rogelio Reyes Hernandez">

<span class="name">Luis Rogelio Reyes Hernandez</span>
<span class="name">Desarrollador Full Stack, Líder Técnico</span>

<span class="info">

[![Mail](https://simpleicons.org/icons/gmail.svg) luisrogelio98@gmail.com](mailto:luisrogelio98@gmail.com) |
[![Teléfono](https://api.iconify.design/mdi/phone.svg) +34 642 404 109](tel:+34642404109) | 
[![Web](https://api.iconify.design/mdi/web.svg) luisrogelioreyes.com](https://luisrogelioreyes.com) | 
[![Linkedin](https://api.iconify.design/mdi/linkedin.svg) luis-rogelio-reyes](https://www.linkedin.com/in/luis-rogelio-reyes/) | 
[![GitHub](https://api.iconify.design/mdi/github.svg) LuisReyes98](https://github.com/LuisReyes98)

</span>


## Competencias Técnicas
- **Lenguajes de programación:** Python, Dart, JavaScript / TypeScript, SQL, Go.
- **Bases de datos:** PostgreSQL, MongoDB, Firebase Firestore, Redis.
- **Mensajería y orquestación:** Apache Kafka, MQTT, WebSocket.
- **Herramientas y frameworks:** Django, FastAPI, Flask, Quart, FastMCP, Flutter (iOS / Android / Web), Vue.js, React.js, React Native, GraphQL (Graphene), REST, Docker, Kubernetes, GitHub Actions (CI/CD), Loki, Scikit-learn, Pandas, NumPy, TensorFlow, PyTorch.
- **Cloud:** AWS (ECS, Lambda, S3, CloudWatch), Kubernetes (2 clusters, 20 namespaces en producción), Firebase (Auth, Analytics), Google Cloud Platform, App Store Connect y Google Play Console.
- **IA:** APIs de OpenAI, MCP / FastMCP, prompt engineering.
- **Idiomas:** Español (nativo), Inglés (C1).
<br></br>

## Proyectos destacados

### Plataforma IoT/GPS en tiempo real, visible en [Google Play](https://play.google.com/store/apps/details?id=com.brickhousesecurity.tracking)
- Manejo de +11.000 dispositivos y +9.000 usuarios activos.
- Desarrollo de una plataforma para monitorización y gestión de dispositivos IoT/GPS.
- Desarrollo de aplicación móvil.
- Optimización de rendimiento con procesamiento de datos históricos en base de datos SQL y mensajería en tiempo real con Kafka.
- Mantenimiento y evolución continua del producto.
<br></br>

## Educación

### Máster en Data Science con IA. <time> 2026 - Presente </time>
<location> Big School y Universidad Isabel I </location>

### Ingeniería en Computación. <time> 2015 - 2020 </time>
<location> Universidad José Antonio Páez, Venezuela </location>

- Tesis: modelo predictivo para la estimación de costos y pedidos de materia prima. Regresión con Scikit-learn sobre el histórico de ventas semanales.

### Certificación en Coaching Ontológico y PNL.
<location> IICP </location>

### Certificados en múltiples cursos de programación.
<location> [Platzi](https://platzi.com/p/luis_reyesh98/) </location>

- Curso de Kubernetes.
- Curso de Configuración Profesional de Entorno de Trabajo para Ciencia de Datos.
- Curso de Manipulación y Análisis de Datos con Pandas y Python.
- Curso Profesional de Redes Neuronales con TensorFlow.
- Curso de Redes Neuronales Convolucionales con Python y Keras.
<div style="page-break-after: always; break-after: page;"></div>

# Experiencia Laboral

## GoldenM <time> 2019 - Presente </time>
<br>

### Desarrollador Full Stack y Líder Técnico <time> 2022 - Presente </time>

- Liderazgo de proyecto de IoT y GPS en tiempo real con clientes estadounidenses en inglés, coordinando metas y entregables. Creación de tickets y distribución de tareas en formato Scrum para un equipo de 3 programadores, supervisando los Pull Requests para asegurar la calidad y estabilidad del código.
- Diseño de software desde el concepto a producción de aplicación multiplataforma.
- Mantenimiento de la plataforma por más de 2 años, manejando +11.000 dispositivos GPS y +9.000 usuarios activos, con más de 5.700 usuarios activos mensuales en la app móvil y una valoración de 4,5 en Google Play.
- Manejo de desarrollo continuo y despliegue continuo (CI/CD) mediante GitHub Actions.
- Desarrollo de 3 plataformas web full-stack y 2 apps móviles de concepto a producción, cumpliendo los KPIs del cliente.
- Diagnóstico y resolución de incidencias en producción. Caso de ejemplo: bloqueo total del login con doble autenticación 2FA (TOTP) que afectaba al 100% de los usuarios con doble factor. Análisis del flujo de datos por sus 4 etapas (Flutter → API Django → microservicio Python → PostgreSQL) hasta aislar la causa: un identificador mal procesado en la solicitud de validación del código de un solo uso.
- Optimización del servicio de procesamiento de datos de recorridos, que pasó de responder en aproximadamente 15 minutos a menos de 1 minuto, mediante la segmentación de la petición de datos y una capa de procesamiento asíncrono, logrando más de un 90% de mejora en el tiempo de espera en la experiencia del usuario.
- Desarrollo y mantenimiento de un servidor monolítico en Django y múltiples microservicios con FastAPI, Flask y Quart para el procesamiento de telemetría GPS en tiempo real, con más de 1.000.000 de mensajes al día, mediante mensajería con Kafka e integrando PostgreSQL/PostGIS y MongoDB, todo desplegado con CI/CD, Docker y Kubernetes en la nube de AWS.
- Desarrollo de un servidor MCP con FastMCP que expone 16 herramientas sobre los 10 módulos principales del sistema, permitiendo la integración de agentes LLM. Integración de ChatGPT y Gemini en los flujos, aplicando prompt engineering con LangChain y LangGraph.
- Desarrollo de dashboard de monitoreo GPS con mapa en TypeScript y Vue.js 3.
- Colaboración en el desarrollo de 15 microservicios en Python (Django, FastAPI).
- Desarrollo y optimización de APIs REST y GraphQL (Graphene) entre servicios y clientes.
- Trabajo en flujos de mensajería asíncrona con Apache Kafka para la integración entre microservicios y sistemas externos, incluyendo consumo de datos de PostgreSQL, MongoDB y Redis.
- Desarrollo de proyectos web para control de procesos en React.js y su aplicación móvil equivalente en React Native.
- Uso de Google Data Studio y Tableau para el análisis de datos.
- Manejo de Google Cloud Platform (GCP) para el mantenimiento y despliegue de aplicaciones web con backend en Django y base de datos PostgreSQL.

<span class="bold">Stack Tecnológico:</span> Python, Django, FastAPI, Quart, FastMCP, LangChain, LangGraph, Kafka, Go, PostgreSQL, MongoDB, Firebase Firestore, GraphQL, Flutter, Dart, Vue.js, React.js, React Native, JavaScript, TypeScript, Google Cloud Platform, iOS, Android, Web.
<br></br>

### Desarrollador Web Frontend <time> 2019 - 2022 </time>

- Desarrollo en Vue.js de aplicación de seguimiento en tiempo real de 100 carritos de golf sobre 40 geozonas, con dashboards en vivo, autenticación y visualizaciones interactivas para monitoreo IoT/GPS.
- Desarrollo en Flutter de aplicación móvil de control del proceso industrial de carga de granos, con verificación de pasos y validaciones de operario.
