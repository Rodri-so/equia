# EquIA · Auditoría ética de la inteligencia artificial

> **Documento de Diseño Detallado (DDD)** de la web corporativa de EquIA, startup tecnológica ficticia creada en la Práctica 2 de la asignatura a partir del tema analizado en la Práctica 1: **la ética en la inteligencia artificial**.

| | |
|---|---|
| **Web publicada (GitHub Pages)** | https://rodri-so.github.io/equia/ |
| **Repositorio** | https://github.com/Rodri-so/equia |
| **Equipo** | Rodrigo de Santiago · Javier Chicharro · Ignacio Rodríguez · Hugo Jiménez · Pablo Díaz |
| **Licencia** | MIT (ver [LICENSE](LICENSE)) |

---

## Índice

1. [La startup](#1-la-startup)
2. [Diseño del producto](#2-diseño-del-producto)
3. [Modelo de negocio](#3-modelo-de-negocio)
4. [Criterios de asignación de roles](#4-criterios-de-asignación-de-roles)
5. [Mapa de navegación (sitemap)](#5-mapa-de-navegación-sitemap)
6. [Arquitectura del repositorio](#6-arquitectura-del-repositorio)
7. [Tecnologías utilizadas](#7-tecnologías-utilizadas)
8. [Selección de socios](#8-selección-de-socios)
9. [Descripción del trabajo realizado](#9-descripción-del-trabajo-realizado)
10. [Problemas encontrados durante el desarrollo](#10-problemas-encontrados-durante-el-desarrollo)
11. [Conclusiones](#11-conclusiones)

---

## 1. La startup

**EquIA** (de *equidad* + *IA*) es una startup que ayuda a empresas y administraciones a desarrollar y utilizar sistemas de inteligencia artificial **justos, transparentes y conformes a la ley**.

- **Misión:** ayudar a las organizaciones a desarrollar y usar IA justa, transparente y respetuosa con los derechos de las personas.
- **Visión:** ser la referencia europea en auditoría ética de IA y lograr que la confianza sea el estándar de cualquier sistema inteligente.
- **Valores:** transparencia, equidad, rigor técnico, privacidad desde el diseño y responsabilidad social.
- **Objetivos:** beta con 20 empresas piloto (2027), 300 clientes de pago en España y Portugal (2028) y ser entidad de evaluación reconocida para el AI Act (2030).

## 2. Diseño del producto

### 2.1 Justificación de la elección

En la Práctica 1 analizamos los principales dilemas éticos de la IA: los **sesgos algorítmicos**, la **falta de transparencia** de los modelos de "caja negra", la **privacidad** de los datos y la **responsabilidad** cuando un sistema automatizado se equivoca. Al convertir ese análisis en una empresa nos preguntamos qué problema concreto podíamos resolver, y la respuesta fue clara: con la entrada en vigor del **Reglamento (UE) 2024/1689 de Inteligencia Artificial (AI Act)**, las organizaciones necesitan herramientas para demostrar que su IA es ética y legal, pero la mayoría no sabe cómo medirlo.

### 2.2 Problema que resuelve

- Modelos que discriminan por género, edad u origen sin que nadie lo detecte.
- Decisiones automatizadas imposibles de explicar a los afectados.
- Riesgo de sanciones de hasta 35 M€ o el 7 % de la facturación mundial por incumplir el AI Act.
- Falta de perfiles especializados en ética de la IA dentro de las empresas.

### 2.3 Producto: EquIA Audit

Plataforma SaaS que audita modelos de IA y genera informes accionables:

| Funcionalidad | Descripción |
|---|---|
| Análisis de equidad | Métricas de paridad demográfica, igualdad de oportunidades e impacto dispar por grupo protegido. |
| Explicabilidad (XAI) | Explicaciones globales y locales (SHAP, LIME) en lenguaje claro. |
| Clasificador de riesgo AI Act | Sitúa el sistema en riesgo inaceptable, alto, limitado o mínimo. |
| Generador de documentación | Fichas de modelo y evaluaciones de impacto listas para el regulador. |
| Pruebas de robustez | Comportamiento ante datos ruidosos o manipulados. |
| Monitorización continua | Seguimiento del *EquIA Score* (0-100) y alertas. |

### 2.4 Necesidades de los usuarios

| Usuario | Necesidad | Respuesta de EquIA |
|---|---|---|
| Responsable de cumplimiento | Demostrar que la IA cumple la ley | Clasificador de riesgo y documentación automática |
| Científico de datos | Saber si su modelo tiene sesgos y cómo corregirlos | Métricas y recomendaciones técnicas |
| Dirección | Reducir el riesgo reputacional | EquIA Score y sello de auditoría |
| Personas afectadas | Entender por qué se tomó una decisión | Explicaciones comprensibles |

### 2.5 Propuesta de valor

> *"Convertimos la ética de la IA en métricas, informes y acciones concretas, para que innovar con inteligencia artificial no signifique arriesgar la confianza de las personas ni incumplir la ley."*

## 3. Modelo de negocio

| Fuente de ingresos | Detalle |
|---|---|
| **Suscripción SaaS** | Starter 49 €/mes (1 modelo), Pro 199 €/mes (10 modelos y monitorización), Enterprise a medida. Pago anual con 2 meses gratis. |
| **Auditoría certificada** | Revisión experta con sello EquIA para sistemas de alto riesgo. |
| **Formación y consultoría** | Talleres de IA responsable para equipos técnicos y directivos. |

**Clientes objetivo:** banca y seguros, recursos humanos, salud y administración pública, empezando por pymes y startups tecnológicas de España.

## 4. Criterios de asignación de roles

El equipo lo forman cinco personas y la práctica define siete roles, por lo que dos integrantes asumen dos roles afines. La asignación se hizo según las habilidades, los intereses y la experiencia de cada uno en la Práctica 1.

| Integrante | Rol | Justificación | Responsabilidades en el proyecto |
|---|---|---|---|
| **Rodrigo de Santiago** | CEO | Coordinó el trabajo de la Práctica 1 y tiene facilidad para comunicar y tomar decisiones. | Visión de la startup, coordinación general, página de inicio y sección "La startup", relaciones con socios, revisión final del DDD. |
| **Javier Chicharro** | CTO | Es el integrante con más interés y soltura en programación. | Arquitectura del repositorio, JavaScript (menú, validación del formulario, filtros), despliegue en GitHub Pages y página 404. |
| **Ignacio Rodríguez** | CPO | Le interesa entender a los usuarios y convertir problemas en funcionalidades. | Definición de EquIA Audit, página de producto, casos de uso y preguntas frecuentes. |
| **Hugo Jiménez** | CMO y UX/UI Lead | Tiene sensibilidad por el diseño y la comunicación; ambos roles comparten la imagen de marca. | Identidad visual (logo, colores, tipografía), hoja de estilos global, diseño adaptable, blog y página de socios. |
| **Pablo Díaz** | CFO y COO | Es organizado y se maneja bien con números; planificar costes y tareas son responsabilidades complementarias. | Modelo de negocio y precios, organización de tareas y calendario, página de contacto e información legal. |

Cada integrante es además responsable de su **página personal** en `public/equipo/`.

## 5. Mapa de navegación (sitemap)

![Mapa de navegación](images/sitemap.svg)

```mermaid
graph TD
    A[Inicio · index.html] --> B[Producto]
    A --> C[La startup]
    A --> D[Equipo]
    A --> E[Blog]
    A --> F[Socios]
    A --> G[FAQ]
    A --> H[Contacto]
    A --> I[Legal]
    D --> D1[Rodrigo de Santiago · CEO]
    D --> D2[Javier Chicharro · CTO]
    D --> D3[Ignacio Rodríguez · CPO]
    D --> D4[Hugo Jiménez · CMO y UX/UI]
    D --> D5[Pablo Díaz · CFO y COO]
    G --> I
    H --> I
```

Todas las páginas comparten una **cabecera** con la navegación principal (menú hamburguesa en móvil) y un **pie** con enlaces a empresa, producto, información legal y mapa del sitio, de modo que cualquier página es accesible desde cualquier otra. También existe una versión HTML del mapa en `public/mapa-web.html`.

## 6. Arquitectura del repositorio

```
equia/
├── index.html              # Landing page (raíz, servida por GitHub Pages)
├── 404.html                # Página de error personalizada
├── README.md               # Este documento (DDD)
├── LICENSE                 # Licencia MIT
├── .gitignore
├── css/
│   └── styles.css          # Hoja de estilos global compartida
├── js/
│   └── main.js             # Menú adaptativo, FAQ, filtros, precios y validación
├── images/
│   ├── logo.svg
│   ├── sitemap.svg
│   └── equipo/             # Fotografías reales de los integrantes
└── public/
    ├── producto.html
    ├── startup.html
    ├── equipo.html         # Organigrama
    ├── equipo/             # Páginas personales (una por integrante)
    ├── blog.html
    ├── socios.html
    ├── contacto.html
    ├── faq.html
    ├── legal.html          # Aviso legal, privacidad y condiciones
    └── mapa-web.html
```

**Decisiones técnicas principales**

- **Rutas relativas** en todas las páginas (`../css/styles.css`, `../../images/...`), para que la web funcione igual en local y en `https://rodri-so.github.io/equia/`.
- La página **404** usa rutas absolutas con el nombre del repositorio (`/equia/...`), porque GitHub Pages la sirve desde cualquier ruta inexistente.
- **Una sola hoja de estilos** con variables CSS (`:root`) para colores, tipografía y radios, de forma que la identidad visual se cambia desde un único sitio.
- **Un único script** que solo activa cada funcionalidad si la página contiene los elementos necesarios.
- Nombres de archivo en **minúsculas y sin tildes ni espacios**, porque GitHub Pages distingue mayúsculas de minúsculas.

## 7. Tecnologías utilizadas

| Tecnología | Papel en el proyecto |
|---|---|
| **HTML5** | Estructura semántica (`header`, `nav`, `main`, `section`, `article`, `footer`), formularios accesibles con `label`, atributos `aria-*` y enlace "Saltar al contenido". |
| **CSS3** | Diseño adaptable con Grid y Flexbox, variables CSS, `clamp()` para tipografía fluida, media queries, organigrama dibujado con pseudoelementos y animaciones de aparición. |
| **JavaScript (ES6)** | Menú hamburguesa, resaltado de la página activa, acordeón de FAQ, filtro de entradas del blog, cambio de precios mensual/anual, animaciones con `IntersectionObserver` y validación completa del formulario de contacto con mensajes de error y confirmación. |
| **SVG** | Logotipo, mapa de navegación e iconografía ligera y escalable. |
| **Git y GitHub** | Control de versiones, trabajo en ramas y colaboración entre los cinco integrantes. |
| **GitHub Pages** | Publicación gratuita del sitio estático. |
| **Visual Studio Code** | Editor de código con la extensión Live Server para pruebas locales. |
| **Herramientas de IA** | Usamos Claude para generar una parte del código, y para resolver dudas con Git. El equipo aportó la idea, los datos y las decisiones, y revisó el resultado. |

**Aprendizajes:** organizar un sitio con varias páginas y rutas relativas, reutilizar estilos mediante variables CSS, validar formularios sin servidor y coordinar a varias personas sobre un mismo repositorio.

## 8. Selección de socios

Elegimos organizaciones **reales** que representan las tres patas del ecosistema de la IA ética: tecnología, regulación y sociedad civil.

| Organización | Web | Por qué la incluimos |
|---|---|---|
| **Hugging Face** | [huggingface.co](https://huggingface.co) | Mayor plataforma abierta de modelos de IA. Integrarnos con ella permitiría auditar modelos públicos de forma directa. |
| **Credo AI** | [credo.ai](https://www.credo.ai) | Referente mundial en gobernanza de IA responsable; modelo de negocio similar al nuestro. |
| **Holistic AI** | [holisticai.com](https://www.holisticai.com) | Especialistas en auditoría y gestión de riesgos de IA, con herramientas abiertas para medir sesgos. |
| **OdiseIA** | [odiseia.org](https://www.odiseia.org) | Observatorio español del impacto social y ético de la IA; aporta red de expertos en nuestro mercado. |
| **AESIA** | [aesia.digital.gob.es](https://aesia.digital.gob.es) | Agencia Española de Supervisión de la IA, que vigilará el cumplimiento del AI Act en España. |
| **Partnership on AI** | [partnershiponai.org](https://partnershiponai.org) | Alianza internacional que publica buenas prácticas de IA responsable. |

## 9. Descripción del trabajo realizado

**Organización del equipo.** Tras repartir los roles, el COO creó un tablero de tareas y un calendario con tres fases: (1) definición de la startup, el producto y el sitemap; (2) desarrollo de las páginas; (3) revisión, pruebas y documentación. Nos coordinamos mediante un grupo de mensajería y reuniones semanales.

**Reparto de tareas.**

| Integrante | Archivos principales |
|---|---|
| Rodrigo (CEO) | `index.html`, `public/startup.html`, revisión del `README.md` |
| Javier (CTO) | estructura del repositorio, `js/main.js`, `404.html`, despliegue |
| Ignacio (CPO) | `public/producto.html`, `public/faq.html` |
| Hugo (CMO, UX/UI) | `css/styles.css`, `images/`, `public/blog.html`, `public/socios.html` |
| Pablo (CFO, COO) | `public/contacto.html`, `public/legal.html`, modelo de negocio |
| Todos | su página personal en `public/equipo/` y su apartado del DDD |

**Proceso.** Empezamos por el sitemap y la estructura de carpetas, después la hoja de estilos global y la página de inicio, y a partir de ahí cada uno desarrolló sus páginas en commits independientes. La web se publicó en GitHub Pages desde las primeras fases para comprobar las rutas de forma continua.

**Rodrigo de Santiago.** Como CEO creé EquIA y organicé el equipo, coordinando el trabajo para que todas las partes pasaran por mí antes de darse por terminadas. Revisé los errores de las aportaciones de cada compañero y participé en la creación del producto, EquIA Audit. También añadí a la página de inicio la hoja de ruta 2027-2030.

**Hugo Jiménez.** Como CMO y UX/UI Lead me encargué del blog y de la parte visual. Incorporé el formulario de suscripción al boletín y los estilos de las tablas comparativas. También completé mi página personal.

**Javier Chicharro.** Como CTO me encargué de la interactividad de la web. Incorporé la validación del correo en el boletín y el botón para volver arriba. También completé mi página personal.

**Ignacio Rodríguez.** Como CPO me encargué de la página de producto. Incorporé la tabla comparativa de planes, que muestra qué incluye cada uno. También completé mi página personal.

**Pablo Díaz.** Como CFO y COO me encargué de la parte financiera. Incorporé a la página de la startup el plan a tres años, con clientes, ingresos, costes y financiación. También completé mi página personal.

## 10. Problemas encontrados durante el desarrollo

| Problema | Solución |
|---|---|
| Al publicar en GitHub Pages, algunas hojas de estilo e imágenes no cargaban porque usábamos rutas absolutas (`/css/...`). | Cambiamos todas las rutas a relativas según la profundidad de cada página. |
| La página 404 se veía sin estilos al abrir rutas inexistentes. | Usamos en ella rutas absolutas que incluyen el nombre del repositorio. |
| Imágenes que funcionaban en Windows pero no en GitHub Pages por diferencias entre mayúsculas y minúsculas. | Normalizamos todos los nombres de archivo a minúsculas y sin tildes. |
| Conflictos de *merge* al editar varias personas el mismo archivo (sobre todo `styles.css`). | Asignamos un responsable por archivo y hacíamos `git pull` antes de empezar a trabajar. |
| Fotografías demasiado pesadas que ralentizaban la carga. | Las redimensionamos y comprimimos antes de subirlas. |
| El formulario no debía enviar datos a ningún servidor. | Implementamos la validación y el mensaje de confirmación únicamente con JavaScript. |

## 11. Conclusiones

Hemos convertido un trabajo teórico sobre la ética de la IA en una propuesta de empresa con un producto concreto y una necesidad real de mercado, impulsada por el nuevo Reglamento Europeo de IA. A nivel técnico, construir la web solo con HTML, CSS y JavaScript nos ha obligado a entender bien cómo se estructura un sitio, cómo se reutilizan estilos y cómo se añade interactividad sin depender de un servidor. A nivel de equipo, trabajar con roles definidos y con Git nos ha acercado a la forma de trabajar de una startup real: cada uno era responsable de su parte, pero todo tenía que encajar en un mismo producto. La principal lección es que una buena organización (sitemap, estructura y reparto claro) al principio ahorra muchos problemas al final.
