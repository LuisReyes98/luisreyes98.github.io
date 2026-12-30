import platziLogo from "@/assets/logos/platzi_logo.png";

// Platzi serves an image of each diploma, addressed by the course id in its link.
function diplomaImage(link: string): string | undefined {
  const id = link.match(/platzi\.com\/p\/luis_reyesh98\/curso\/(\d+)-/)?.[1];
  return id && `https://platzi.com/luis_reyesh98/curso/${id}-course/diploma-og/og.jpeg`;
}

export function coursesList(): any[] {
  const courses = [

    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/piezas-redes-neuronales-tensorflow_badge-262d9ae3-4b4a-4052-9f1c-0f9e3cda3b65.png",
      name: "Curso Profesional de Redes Neuronales con TensorFlow",
      link: 'https://platzi.com/p/luis_reyesh98/curso/2565-redes-neuronales-tensorflow/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      name: 'Curso de Manipulación y Análisis de Datos con Pandas y Python',
      link: 'https://platzi.com/p/luis_reyesh98/curso/1794-pandas/diploma/detalle/',
      courseLogo: 'https://static.platzi.com/media/achievements/badge-manipulacion-analisis-datos-pandas-python-833bf0f5-7354-46a2-8cca-b47438c028f.png'
    },

    {
      courseLogo: 'https://static.platzi.com/media/achievements/bagde-algebra-lineal-machine-learning-dc3c7317-aaca-4320-b327-2986e965715f.png',
      platformLogo: platziLogo,
      name: 'Curso de Álgebra Lineal Aplicada para Machine Learning',
      link: 'https://platzi.com/p/luis_reyesh98/curso/1728-algebra-ml/diploma/detalle/'
    },
    {
      name: 'Curso de Análisis de Negocios para Ciencia de Datos',
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/badge-analisis-negocios-ciencia-datos-3b97d868-a43a-47ac-a2dc-0c0e6cb63f48.png",
      link: "https://platzi.com/p/luis_reyesh98/curso/2069-negocios-data-science/diploma/detalle/"
    },

    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/badge-avanzado-flutter-fb7e966a-b3e0-472c-a390-bbc0489d7812.png",
      name: "Curso Avanzado de Flutter",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1603-flutter-avanzado/diploma/detalle/'
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/piezas-kubernetes-badge-b919e234-92a0-47ed-bbac-2c21c5204acd.png",
      name: "Curso de Kubernetes",
      link: 'https://platzi.com/p/luis_reyesh98/curso/11421-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/computer-vision-tensorflow_badge-00433744-039e-4fe2-a779-0a4d2a45c7b5.png",
      name: "Curso Profesional de Computer Vision con TensorFlow",
      link: 'https://platzi.com/p/luis_reyesh98/curso/2623-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/piezas-marca-personal-2023_badge-15ebc3ef-0e5a-4d1a-a935-e450da8f462c.png",
      name: "Curso Gratis de Marca Personal",
      link: 'https://platzi.com/p/luis_reyesh98/curso/2822-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/badge_redes-neuronales-convolucionales--a4430691-0a00-4c4f-8cf3-6519aab4636a.png",
      name: "Curso de Redes Neuronales Convolucionales con Python y Keras",
      link: 'https://platzi.com/p/luis_reyesh98/curso/2598-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/img_0393-c55cbb79-de7e-4d44-be1c-d12f6c3e987a.png",
      name: "Curso de Desarrollo de Chatbots con OpenAI",
      link: 'https://platzi.com/p/luis_reyesh98/curso/8022-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/badge-transfer-learning-hugging-3fe50b83-13d6-41f1-976e-e28193385c06.png",
      name: "Curso de Transfer Learning con Hugging Face",
      link: 'https://platzi.com/p/luis_reyesh98/curso/4206-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/badge-fundamentos-procesamiento-lenguaje-natural-python-85faceb3-d6e5-4829-9c80-847.png",
      name: "Curso de Fundamentos de Procesamiento de Lenguaje Natural con Python y NLTK",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1874-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/curso-ingles-avanzado-gramatica_badge-9348be79-5532-4e57-a0e0-562b8e51a39a.png",
      name: "Curso Avanzado de Gramática en Inglés (2020)",
      link: 'https://platzi.com/p/luis_reyesh98/curso/2068-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/badge-piezas-english-course-developers-60d6f37d-bffd-4004-bcbd-8bc68e4b2e64.png",
      name: "Curso de Inglés para Programadores",
      link: 'https://platzi.com/p/luis_reyesh98/curso/3092-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/datacademy-badge-dorado-bc97d970-5250-46e5-b388-0c6beba0b86e.png",
      name: "Proyecto del #PlatziChallenge Datacademy 2022",
      link: 'https://platzi.com/p/luis_reyesh98/curso/3105-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/1301-97adc02b-c21c-46fc-b753-c50bf1a98f67.png",
      name: "Curso de Expresiones Regulares",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1301-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/datacademy-badge-normal-a7cd75f3-ea1d-43cf-9ed3-9a20a8e8c6d5.png",
      name: "Datacademy",
      link: 'https://platzi.com/p/luis_reyesh98/curso/2681-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/badge_curso_de_matematicas_para_data_science_estadistica_descriptiva-75c4a7ea-a159-.png",
      name: "Curso de Matemáticas para Data Science: Estadística Descriptiva",
      link: 'https://platzi.com/p/luis_reyesh98/curso/2353-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/badge-configuracion-profesional-entorno-trabajo-ciencia-datos-ee1a6e13-3625-4482-94.png",
      name: "Curso de Configuración Profesional de Entorno de Trabajo para Ciencia de Datos",
      link: 'https://platzi.com/p/luis_reyesh98/curso/2435-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/badge4x-83ec677a-662f-4f94-a3bd-2ee4b4791179.png",
      name: "Curso de Complejidad Algorítmica con JavaScript",
      link: 'https://platzi.com/p/luis_reyesh98/curso/2517-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/badge-redes-neuronales-python-keras-c307772d-c999-46af-a02b-db3585ee55d7.png",
      name: "Curso de Fundamentos de Redes Neuronales con Python y Keras",
      link: 'https://platzi.com/p/luis_reyesh98/curso/2263-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/badge-ciencia-datos-jupyter-notebook-039622a7-345e-4dc3-a91c-a729eb1492d5.png",
      name: "Curso de Entorno de Trabajo para Ciencia de Datos con Jupyter Notebooks y Anaconda",
      link: 'https://platzi.com/p/luis_reyesh98/curso/2434-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/badges-fundamentos-machine-learning-5e2fbe0b-271c-4441-846a-f702108dc4f0.png",
      name: "Curso de Fundamentos Prácticos de Machine Learning",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1708-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/badge-postgresql-ciencia-datos-40e091bf-1d54-45e0-ada1-a2df4a5f1c95.png",
      name: "Curso de PostgreSQL Aplicado a Ciencia de Datos",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1780-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/badges-postgresql-2f962bec-2552-403a-803d-85db006f2731.png",
      name: "Curso de PostgreSQL",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1480-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/badge-matematicas-data-probabilidad-f7c285be-0b7a-4a68-bc31-fd0ee3ce9ad9.png",
      name: "Curso de Matemáticas para Data Science: Probabilidad",
      link: 'https://platzi.com/p/luis_reyesh98/curso/2081-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/badge-matematicas-data-calculo-4148dd51-ca74-4eb4-85a6-cbf616059933.png",
      name: "Curso de Matemáticas para Data Science: Cálculo Básico",
      link: 'https://platzi.com/p/luis_reyesh98/curso/2155-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/badge-practico-algoritmos-regresion-python-38f68d79-74be-4872-8790-a6d6a56f4be5.png",
      name: "Curso Práctico de Regresión Lineal con Python",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1766-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/badge-visualizacion-datos-business-intelligence-f2630c71-425f-4f02-a43b-0072387506d.png",
      name: "Curso de Principios de Visualización de Datos para Business Intelligence (2021)",
      link: 'https://platzi.com/p/luis_reyesh98/curso/2195-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/badge-curso-sql-afdd3b08-e002-42c5-8637-d36ed13c956a.png",
      name: "Curso Práctico de SQL",
      link: 'https://platzi.com/p/luis_reyesh98/curso/2059-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/badge-fundamentos-web-scraping-python-1578d3cc-5f38-4c53-981e-7f4ba3f4b801.png",
      name: "Curso de Fundamentos de Web Scraping con Python y Xpath",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1908-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/1272-15ff4836-0221-4001-b945-5cf34bd65bab.png",
      name: "Curso de SQL y MySQL 2018",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1272-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/badge-algebra-python-5ea49736-48b6-48b4-906f-cedc4ee10b61.png",
      name: "Curso de Fundamentos de Álgebra Lineal con Python",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1725-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/badge-fundamentos-de-bases-de-datos-cc5eff2a-a7e0-4110-af5d-a47b628611da.png",
      name: "Curso de Fundamentos de Bases de Datos 2019",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1566-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/badge-basico-ingles-e073f711-763d-4129-badc-5e4baa78b225.png",
      name: "Curso de Inglés Básico: Fundamentos 2018",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1358-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/badge-matematicasai-dfba66db-91ab-4ec1-a4a4-9677b072fe24.png",
      name: "Curso de Fundamentos Matemáticos para Inteligencia Artificial 2019",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1729-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/badge-basico-python-bdcc67b3-031d-4dce-8e78-5699fb243149.png",
      name: "Curso Básico de Python",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1937-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/badge-fundamentos-typescript-de971b70-f004-443a-b3e6-35ad2fb901c7.png",
      name: "Curso de TypeScript 3",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1869-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/badges-introduccion-machine-learning-ee605ed7-2df4-4f10-b793-0576edd3d39b.png",
      name: "Curso de Introducción a Machine Learning 2019",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1687-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/badges-terminal-c9ee432b-2598-4e94-88d8-0a30842ef886.png",
      name: "Curso de Introducción a la Terminal y Línea de Comandos 2019",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1748-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/1269-7bc7834f-8a93-42e2-884c-44efccab201e.png",
      name: "Curso de Probabilidad y Estadística 2018",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1269-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/badge-introduccion-pensamiento-probabilistico-e80a0071-01ca-4d27-b49d-67b9c94ae258.png",
      name: "Curso de Introducción al Pensamiento Probabilístico",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1841-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/badge-estadistica-computacional-python-1338d456-37ef-469c-9532-176dc28941e2.png",
      name: "Curso de Estadística Computacional con Python",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1835-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/piezas-complejidad-algoritmica-python_badge-ff69b19d-dbc5-4bf8-a2be-d985e9f45932.png",
      name: "Curso de Complejidad Algorítmica con Python",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1775-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/badges-python-7649ea5b-11c5-4b9b-ab45-5b16f1ac778f.png",
      name: "Curso de Introducción al Pensamiento Computacional con Python",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1764-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/1385-286851be-f480-473d-b7ed-61ab58692e3a.png",
      name: "Curso de Ingeniería de Datos con Python",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1385-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/badges-fundamentos-docker-ef085173-492c-4076-b457-78af9155f8c0.png",
      name: "Fundamentos de Docker 2018",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1432-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/badge-graphql-2e658b66-c0b9-4b33-8f84-c1b7311be302.png",
      name: "Curso Práctico de GraphQL con JavaScript",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1512-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/1371-db5ea3c7-4ac9-4b61-b786-9346ebb3fc7f.png",
      name: "Curso de Inglés Básico: Conversación 2018",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1371-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/mesa-de-trabajo-38-33c261c4-28ea-4541-8ed9-3a7376ea0f6f.png",
      name: "Audiocurso de Desarrollo de Creatividad para tu Vida Profesional",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1634-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/badge-vue-js-profesional-943bb345-d1ac-4573-8805-7891cf2276e7.png",
      name: "Curso Profesional de Vue.js 2",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1145-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/badge-github-0b729570-934d-47d8-ba6b-610d7f15e0ec.png",
      name: "Curso Profesional de Git y GitHub",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1557-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/badge-profesional-javascript-13538df2-24ce-433f-9aa6-e34eed608e70.png",
      name: "Curso Profesional de JavaScript",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1642-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/badges-introduccion-machine-learning-440ae079-ea1e-46f0-953e-37483ae6cbf9.png",
      name: "Curso de Introducción a Machine Learning 2018",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1457-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/badge-vue-js-150121c6-ab71-44ba-b0a3-fec2e69bed39.png",
      name: "Curso Básico de Vue.js 2016",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1111-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/badge-finanzas-personales-af9971ca-d6ce-403c-a940-8ecfd0de71f3.png",
      name: "Curso de Finanzas Personales 2017",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1190-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/badges-practico-python-creacion-crud-f89af326-bfdd-473c-a83c-1003623e1126.png",
      name: "Curso Práctico de Python: Creación de un CRUD",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1378-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/badges-unity2d-492971e8-71de-448b-829b-cd17f3c0f6df.png",
      name: "Curso de Programación de Videojuegos 2D con Unity - 2018",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1304-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/badge-diseno-interfaces-ux-f4591d4c-0fda-4e3b-bbbb-38bb0a61e724.png",
      name: "Curso de Diseño de Interfaces y UX 2017",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1140-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/1318-9835c3f1-72e7-42c9-a87c-44605904d7ba.png",
      name: "Curso Básico de Django v2",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1318-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/1103-0dce9ce6-dd88-466b-af07-76a87643c8b7.png",
      name: "Curso de Animaciones para la Web",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1103-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/badge-github-c53a39e6-772b-4e41-b3c4-223bb252fbd6.png",
      name: "Curso profesional de Git y GitHub 2017",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1170-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/1178-8afe3281-ad65-47fe-a097-8c7b85c96645.png",
      name: "Curso de Machine Learning Aplicado con Python",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1178-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/1350-09ddb033-354b-4c0c-84a4-56cbb71d0b08.png",
      name: "Curso de Desarrollo Web Online",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1350-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/1222-434ce348-c008-4386-b0fc-edc18b8ec5e7.png",
      name: "Curso Básico de Java SE 2018",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1222-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/1386-b8a48176-0809-49b9-bde1-8664fe6c3a93.png",
      name: "Curso de Flutter",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1386-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/badges-ror-poo-e0f1dfbf-ba71-4026-b15c-29add058ffca.png",
      name: "Curso de Ruby on Rails: POO 2018",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1412-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/badge-fundamentos-javascript-61c15bdf-0a83-4aed-8537-b4753e4071e1.png",
      name: "Fundamentos de JavaScript 2018",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1339-course/diploma/detalle/',
    },
    {
      platformLogo: platziLogo,
      courseLogo: "https://static.platzi.com/media/achievements/1050-bfb74f83-8e2e-4ff7-a66d-77d2c0067908.png",
      name: "Curso Básico de Programación",
      link: 'https://platzi.com/p/luis_reyesh98/curso/1050-course/diploma/detalle/',
    },

  ]

  return courses.map((course) => ({ ...course, previewImage: diplomaImage(course.link) }));
}
