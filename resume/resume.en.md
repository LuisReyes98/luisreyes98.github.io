<!-- English translation of resume.md. The Spanish version is the source of truth. -->
<link rel="stylesheet" type="text/css" href="resume.css">

<img class="photo" src="nerdearla_fondo_blanco_enfoque.jpeg" alt="Photo of Luis Rogelio Reyes Hernandez">

<span class="name">Luis Rogelio Reyes Hernandez</span>
<span class="name">Full Stack Developer, Technical Lead</span>

<span class="info">

[![Mail](https://simpleicons.org/icons/gmail.svg) luisrogelio98@gmail.com](mailto:luisrogelio98@gmail.com) |
[![Phone](https://api.iconify.design/mdi/phone.svg) +34 642 404 109](tel:+34642404109) | 
[![Web](https://api.iconify.design/mdi/web.svg) luisrogelioreyes.com](https://luisrogelioreyes.com) | 
[![Linkedin](https://api.iconify.design/mdi/linkedin.svg) luis-rogelio-reyes](https://www.linkedin.com/in/luis-rogelio-reyes/) | 
[![GitHub](https://api.iconify.design/mdi/github.svg) LuisReyes98](https://github.com/LuisReyes98)

</span>


## Technical Skills
- **Programming languages:** Python, Dart, JavaScript / TypeScript, SQL, Go.
- **Databases:** PostgreSQL, MongoDB, Firebase Firestore, Redis.
- **Messaging and orchestration:** Apache Kafka, MQTT, WebSocket.
- **Tools and frameworks:** Django, FastAPI, Flask, Quart, FastMCP, Flutter (iOS / Android / Web), Vue.js, React.js, React Native, GraphQL (Graphene), REST, Docker, Kubernetes, GitHub Actions (CI/CD), Loki, Scikit-learn, Pandas, NumPy, TensorFlow, PyTorch.
- **Cloud:** AWS (ECS, Lambda, S3, CloudWatch), Kubernetes (2 clusters, 20 namespaces in production), Firebase (Auth, Analytics), Google Cloud Platform, App Store Connect and Google Play Console.
- **AI:** OpenAI APIs, MCP / FastMCP, prompt engineering.
- **Languages:** Spanish (native), English (C1).
<br></br>

## Featured Projects

### Real-time IoT/GPS platform, available on [Google Play](https://play.google.com/store/apps/details?id=com.brickhousesecurity.tracking)
- Management of 11,000+ devices and 9,000+ active users.
- Development of a platform for monitoring and managing IoT/GPS devices.
- Mobile app development.
- Performance optimization with historical data processing in a SQL database and real-time messaging with Kafka.
- Ongoing maintenance and evolution of the product.
<br></br>

## Education

### Master's in Data Science with AI. <time> 2026 - Present </time>
<location> Big School and Universidad Isabel I </location>

### Computer Engineering degree. <time> 2015 - 2020 </time>
<location> Universidad José Antonio Páez, Venezuela </location>

- Thesis: predictive model for estimating raw material costs and orders. Regression with Scikit-learn on historical weekly sales data.

### Certification in Ontological Coaching and NLP (Neuro-Linguistic Programming).
<location> IICP </location>

### Certificates from multiple programming courses.
<location> [Platzi](https://platzi.com/p/luis_reyesh98/) </location>

- Kubernetes Course.
- Professional Work Environment Setup for Data Science Course.
- Data Manipulation and Analysis with Pandas and Python Course.
- Professional Course on Neural Networks with TensorFlow.
- Convolutional Neural Networks with Python and Keras Course.
<div style="page-break-after: always; break-after: page;"></div>

# Work Experience

## GoldenM <time> 2019 - Present </time>
<br>

### Full Stack Developer and Technical Lead <time> 2022 - Present </time>

- Leadership of a real-time IoT and GPS project with US clients in English, coordinating goals and deliverables. Ticket creation and task distribution using Scrum for a team of 3 developers, reviewing Pull Requests to ensure code quality and stability.
- Software design from concept to production for a cross-platform application.
- Maintenance of the platform for over 2 years, handling 11,000+ GPS devices and 9,000+ active users, with more than 5,700 monthly active users on the mobile app and a 4.5 rating on Google Play.
- Management of continuous integration and continuous deployment (CI/CD) through GitHub Actions.
- Development of 3 full-stack web platforms and 2 mobile apps from concept to production, meeting the client's KPIs.
- Diagnosis and resolution of production incidents. Example case: a complete login outage with two-factor authentication (TOTP 2FA) affecting 100% of users with 2FA enabled. Analyzed the data flow across its 4 stages (Flutter → Django API → Python microservice → PostgreSQL) until isolating the cause: an incorrectly processed identifier in the one-time code validation request.
- Optimization of the trip data processing service, which went from responding in approximately 15 minutes to under 1 minute, by segmenting the data request and adding an asynchronous processing layer, achieving an improvement of more than 90% in user-facing wait time.
- Development and maintenance of a monolithic Django server and multiple microservices with FastAPI, Flask and Quart for real-time GPS telemetry processing, with more than 1,000,000 messages per day, using Kafka messaging and integrating PostgreSQL/PostGIS and MongoDB, all deployed with CI/CD, Docker and Kubernetes on the AWS cloud.
- Development of an MCP server with FastMCP that exposes 16 tools across the system's 10 main modules, enabling the integration of LLM agents. Integration of ChatGPT and Gemini into the workflows, applying prompt engineering with LangChain and LangGraph.
- Development of a GPS monitoring dashboard with a map in TypeScript and Vue.js 3.
- Collaboration on the development of 15 microservices in Python (Django, FastAPI).
- Development and optimization of REST and GraphQL (Graphene) APIs between services and clients.
- Work on asynchronous messaging flows with Apache Kafka for integration between microservices and external systems, including data consumption from PostgreSQL, MongoDB and Redis.
- Development of web projects for process control in React.js and their equivalent mobile app in React Native.
- Use of Google Data Studio and Tableau for data analysis.
- Use of Google Cloud Platform (GCP) for the maintenance and deployment of web applications with a Django backend and PostgreSQL database.

<span class="bold">Tech Stack:</span> Python, Django, FastAPI, Quart, FastMCP, LangChain, LangGraph, Kafka, Go, PostgreSQL, MongoDB, Firebase Firestore, GraphQL, Flutter, Dart, Vue.js, React.js, React Native, JavaScript, TypeScript, Google Cloud Platform, iOS, Android, Web.
<br></br>

### Frontend Web Developer <time> 2019 - 2022 </time>

- Development in Vue.js of a real-time tracking application for 100 golf carts across 40 geofences, with live dashboards, authentication and interactive visualizations for IoT/GPS monitoring.
- Development in Flutter of a mobile app to control the industrial grain loading process, with step verification and operator validations.
