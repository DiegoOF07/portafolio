// Fuente de datos para proyectos destacados y experimentales.

import type { Localized } from '@/i18n'
import { projectMeta } from '@/data/project-meta'

import goLogo from '@/assets/logos/go.svg'
import vueLogo from '@/assets/logos/vue.svg'
import reactLogo from '@/assets/logos/react.svg'
import tsLogo from '@/assets/logos/typescript.svg'
import pythonLogo from '@/assets/logos/python.svg'
import postgresLogo from '@/assets/logos/postgresql.svg'
import neo4jLogo from '@/assets/logos/neo4j.svg'
import supabaseLogo from '@/assets/logos/supabase.svg'
import gcpLogo from '@/assets/logos/gcp.svg'
import rustLogo from '@/assets/logos/rust.svg'
import pyside6Logo from '@/assets/logos/pyside6.svg'
import phaserLogo from '@/assets/logos/phaser.svg'
import raylibLogo from '@/assets/logos/raylib.svg'
import dockerLogo from '@/assets/logos/docker.svg'
import sqliteLogo from '@/assets/logos/sqlite.svg'

import logisticaCotizaciones from '@/assets/img/logistica-cotizaciones.webp'
import logisticaFormulario from '@/assets/img/logistica-formulario.webp'
import logisticaMovil from '@/assets/img/logistica-movil.webp'
import logisticaAsignacion from '@/assets/img/logistica-asignacion.webp'
import logisticaProgreso from '@/assets/img/logistica-progreso.webp'
import logisticaVehiculos from '@/assets/img/logistica-vehiculos.webp'
import logisticaFinanciero from '@/assets/img/logistica-financiero.webp'
import logisticaDesempeno from '@/assets/img/logistica-desempeno.webp'
import logisticaHistorial from '@/assets/img/logistica-historial.webp'
import logisticaInicio from '@/assets/img/logistica-inicio.webp'
import invitadoEspecial from '@/assets/img/invitado-especial.webp'
import mcpArquitecturaEs from '@/assets/img/mcp-arquitectura.es.svg'
import mcpArquitecturaEn from '@/assets/img/mcp-arquitectura.en.svg'
import diskflowArquitecturaEs from '@/assets/img/diskflow-arquitectura.es.svg'
import diskflowArquitecturaEn from '@/assets/img/diskflow-arquitectura.en.svg'
import diskflowExplorerDark from '@/assets/img/diskflow-explorer-dark.webp'
import diskflowExplorerLight from '@/assets/img/diskflow-explorer-light.webp'
import diskflowHomeDark from '@/assets/img/diskflow-home-dark.webp'
import diskflowHomeLight from '@/assets/img/diskflow-home-light.webp'
import hannahServicios from '@/assets/img/hannah-servicios.webp'
import hannahAyudar from '@/assets/img/hannah-ayudar.webp'
import hannahValores from '@/assets/img/hannah-valores.webp'
import hannahMovil from '@/assets/img/hannah-movil.webp'
import hannahPrivacidad from '@/assets/img/hannah-privacidad.webp'
import hannahArquitecturaEs from '@/assets/img/hannah-arquitectura.es.svg'
import hannahArquitecturaEn from '@/assets/img/hannah-arquitectura.en.svg'
import recomendadorPanel from '@/assets/img/recomendador-panel.webp'
import incendioSimulador from '@/assets/img/incendio-simulador.webp'
import alsCudaEs from '@/assets/img/als-cuda.es.svg'
import alsCudaEn from '@/assets/img/als-cuda.en.svg'
import optimizadorRutasEs from '@/assets/img/optimizador-rutas.es.svg'
import optimizadorRutasEn from '@/assets/img/optimizador-rutas.en.svg'
import graficasRust from '@/assets/img/graficas-rust.webp'
import compiscriptIde from '@/assets/img/compiscript-ide.webp'
import beforeItFades from '@/assets/img/before-it-fades.webp'

import mcpDisponibilidad from '@/assets/img/mcp-comanda-disponibilidad.webp'
import mcpDetalles from '@/assets/img/mcp-comanda-detalles.webp'
import mcpConfirmacion from '@/assets/img/mcp-comanda-confirmacion.webp'
import mcpAjuste from '@/assets/img/mcp-comanda-ajuste.webp'
import mcpPermiso from '@/assets/img/mcp-comanda-permiso.webp'
import mcpTerminal from '@/assets/img/mcp-comanda-terminal.webp'

export interface TechRef {
  name: string
  icon?: string
}

export interface ProjectLinks {
  // Con etiqueta propia: no siempre son frontend y backend (MCP: servidor, cliente y release)
  repos?: { label: Localized; url: string }[]
  demo?: string           // link a demo en vivo
  privacyNote?: Localized // usar cuando el proyecto es de un cliente real
}

export interface MediaAsset {
  // diagram: imagen con texto que en móvil se recorre en vez de encogerse
  type: 'image' | 'gif' | 'video' | 'diagram'
  // Localizado solo si la imagen tiene texto
  src: string | Localized
  alt: Localized
}

export interface FeaturedProject {
  slug: string
  title: Localized
  // Texto de la tarjeta: de 190 a 230 caracteres en cada idioma, para que todas midan parecido (hay una prueba)
  summary: Localized
  // 1. una línea de propósito (qué problema resuelve). Solo con página de detalle, igual que el reto y el estado
  tagline?: Localized
  // 2. contexto: académico/personal, cliente real, duración, solo/equipo
  context: Localized
  // Versión corta de context para la etiqueta de nivel de la tarjeta
  kind: Localized
  // 3. el reto técnico interesante
  challenge?: Localized
  // 4. stack
  techs: TechRef[]
  // 5. resultado/estado. Se omite si no hay nada verificable que decir.
  status?: Localized
  // 6. links
  links: ProjectLinks
  // Imagen del proyecto: portada del detalle y miniatura de la tarjeta
  media: MediaAsset
  // Miniatura propia cuando media es un diagrama con texto muy pequeño para la tarjeta
  thumb?: MediaAsset
  // Derivado (withDerivedDetail): solo si hay galería o secciones, para no enlazar a una página vacía
  hasDetail: boolean
  detail?: {
    gallery: MediaAsset[]
    stats?: { value: string | Localized; label: Localized }[]
    // Párrafos del cuerpo separados por una línea en blanco
    sections?: { heading: Localized; body: Localized }[]
  }
}

export interface ExperimentProject {
  slug: string
  title: Localized
  description: Localized
  techs: TechRef[]
  media: MediaAsset
  links: ProjectLinks
  // Serie de proyectos hermanos: cada pieza con su repo, su video o ambos
  parts?: { name: Localized; repo?: string; video?: string }[]
}

type FeaturedProjectData = Omit<FeaturedProject, 'hasDetail'>

const withDerivedDetail = (p: FeaturedProjectData): FeaturedProject => ({
  ...p,
  hasDetail: Boolean(p.detail && (p.detail.gallery.length > 0 || p.detail.sections?.length)),
})

const featuredProjectData: FeaturedProjectData[] = [
  {
    slug: 'diskflow',
    ...projectMeta['diskflow'],
    summary: {
      es: 'Aplicación de escritorio que muestra en qué se va el espacio de tus carpetas con un treemap y una tabla sincronizados. Su motor en Go indexa ~100k archivos en ~2.4 s con menos de 10 MB de heap, y nunca modifica nada.',
      en: 'A desktop app that shows where your disk space goes through a synchronized treemap and table. Its Go engine indexes ~100k files in ~2.4 s using under 10 MB of heap, and it never modifies anything.',
    },
    context: {
      es: 'Proyecto personal · individual · 2026 · en desarrollo activo',
      en: 'Personal project · solo · 2026 · in active development',
    },
    kind: { es: 'Personal · individual', en: 'Personal · solo' },
    challenge: {
      es: 'Construir un motor de escaneo concurrente que indexa ~100k entradas en ~2.4 s usando menos de 10 MB de heap, con progreso en vivo y cancelación, y mantenerlo independiente de la interfaz para poder probarlo por separado.',
      en: 'Building a concurrent scan engine that indexes ~100k entries in ~2.4 s using under 10 MB of heap, with live progress and cancellation, and keeping it independent of the UI so it can be tested on its own.',
    },
    techs: [
      { name: 'Go', icon: goLogo },
      { name: 'Wails' },
      { name: 'Vue', icon: vueLogo },
      { name: 'TypeScript', icon: tsLogo },
      { name: 'SQLite', icon: sqliteLogo },
    ],
    status: {
      es: 'Repositorio público con CI, pruebas, releases automatizados y ADRs. La v0.3 para Windows estrena identidad visual, temas claro y oscuro e ícono propio.',
      en: 'Public repository with CI, tests, automated releases and ADRs. v0.3 for Windows brings its own visual identity, light and dark themes and icon.',
    },
    links: {
      repos: [
        { label: { es: 'Repositorio', en: 'Repository' }, url: 'https://github.com/DiegoOF07/Diskflow' },
        {
          label: { es: 'Releases', en: 'Releases' },
          url: 'https://github.com/DiegoOF07/Diskflow/releases',
        },
      ],
    },
    media: {
      type: 'image',
      src: diskflowExplorerDark,
      alt: {
        es: 'El explorador en tema oscuro: el treemap de una carpeta de proyectos, con las carpetas en verde bosque, los archivos en arena y las entradas pequeñas agrupadas en «Otros» con rayado, junto a la tabla ordenada por tamaño en disco',
        en: 'The explorer in the dark theme: the treemap of a projects folder, with folders in forest green, files in sand and small entries grouped as hatched "Others", next to the table sorted by size on disk',
      },
    },
    detail: {
      gallery: [
        {
          type: 'image',
          src: diskflowExplorerLight,
          alt: {
            es: 'El mismo explorador en tema claro; un archivo de disco virtual lleva la etiqueta «disperso» porque ocupa en disco mucho menos de lo que declara',
            en: 'The same explorer in the light theme; a virtual disk file carries the "sparse" badge because it takes far less on disk than it declares',
          },
        },
        {
          type: 'image',
          src: diskflowHomeDark,
          alt: {
            es: 'La pantalla de inicio: cuatro carpetas guardadas con su tamaño, hace cuánto se analizaron y una barra con escala que las compara; una de ellas aparece como no disponible porque su unidad está desconectada',
            en: 'The home screen: four saved folders with their size, how long ago they were scanned and a scaled bar that compares them; one shows as unavailable because its drive is disconnected',
          },
        },
        {
          type: 'image',
          src: diskflowHomeLight,
          alt: { es: 'La pantalla de inicio en tema claro', en: 'The home screen in the light theme' },
        },
        {
          type: 'diagram',
          src: { es: diskflowArquitecturaEs, en: diskflowArquitecturaEn },
          alt: {
            es: 'Diagrama en tres capas: el frontend en Vue habla con una interfaz Backend implementada sobre los bindings de wailsjs; los comandos bajan al adaptador internal/desktop, el único paquete que importa Wails, y los eventos de progreso suben; el adaptador llama directamente al motor en Go, donde el escáner alimenta el índice que se guarda en SQLite',
            en: 'Three-layer diagram: the Vue frontend talks to a Backend interface implemented on top of the wailsjs bindings; commands go down to the internal/desktop adapter, the only package that imports Wails, and progress events come back up; the adapter calls the Go engine directly, where the scanner feeds the index stored in SQLite',
          },
        },
      ],
      stats: [
        { value: '~100k', label: { es: 'entradas indexadas', en: 'entries indexed' } },
        { value: '~2.4 s', label: { es: 'por escaneo, sobre NTFS', en: 'per scan, on NTFS' } },
        { value: '<10 MB', label: { es: 'de heap', en: 'of heap' } },
        { value: '3', label: { es: 'ADRs documentados', en: 'documented ADRs' } },
      ],
      sections: [
        {
          heading: { es: 'Qué problema resuelve', en: 'The problem it solves' },
          body: {
            es: 'En un workspace de desarrollo el espacio se va en lugares que no se ven: carpetas node_modules repetidas en cada proyecto, artefactos de build y cachés de herramientas. Un explorador de disco genérico muestra que una carpeta pesa mucho, pero no ayuda a entender por qué. DiskFlow escanea una carpeta, guarda el resultado en un índice local y lo muestra como un treemap y una tabla sincronizados: al pasar el cursor por uno se resalta el elemento en el otro, y se puede entrar en cualquier carpeta.\n\nLos tamaños son los que los archivos ocupan en disco, no los que declaran. La primera prueba sobre C: sumó 1,2 TiB en un disco de 893 GiB, porque una imagen de disco virtual declaraba 512 GiB y ocupaba menos de 3. Desde la v0.2 los archivos dispersos, los comprimidos con NTFS y los de OneDrive que solo están en la nube cuentan por lo que ocupan de verdad. Las carpetas analizadas quedan guardadas en la pantalla de inicio, y se puede buscar por nombre en todo el índice.\n\nEs de solo lectura por diseño: nunca borra, mueve ni abre archivos, y no hace peticiones de red. Qué limpiar lo decide quien lo usa.',
            en: 'In a development workspace, space goes to places you do not see: node_modules folders repeated in every project, build artifacts and tool caches. A generic disk explorer shows that a folder is heavy but does not help you understand why. DiskFlow scans a folder, stores the result in a local index and shows it as a synchronized treemap and table: hovering in one highlights the item in the other, and you can drill down into any folder.\n\nSizes are what files take on disk, not what they declare. The first test on C: added up to 1.2 TiB on an 893 GiB drive, because a virtual disk image declared 512 GiB and took less than 3. Since v0.2, sparse files, NTFS-compressed files and cloud-only OneDrive files count for what they really take. Scanned folders are saved on the home screen, and you can search by name across the whole index.\n\nIt is read-only by design: it never deletes, moves or opens files, and it makes no network requests. What to clean up is left to the user.',
          },
        },
        {
          heading: { es: 'Arquitectura', en: 'Architecture' },
          body: {
            es: 'Son tres capas con fronteras explícitas. El motor de escaneo (internal/engine) es Go puro y no sabe que existe una interfaz: escanea, indexa en SQLite y responde consultas. Wails está confinado a un solo paquete adaptador (internal/desktop), el único que lo importa. Y el frontend en Vue nunca toca los bindings generados: depende de una interfaz Backend, y solo frontend/src/backend/ sabe que del otro lado está Wails.\n\nLa comunicación son comandos (StartScan, CancelScan, Children) y dos eventos: scan:progress, limitado a 10 por segundo para no saturar la interfaz, y scan:done con el resumen. Las consultas siempre van paginadas, así que la interfaz nunca recibe el índice completo.\n\nAntes de elegir Wails prototipé dos opciones con el mismo motor y la misma interfaz, cambiando solo el adaptador. Tauri 2 con el motor como proceso aparte aislaba mejor los fallos, pero necesitaba unas 350 líneas de integración con tipos escritos a mano, contra unas 100 con Wails, y compilaba en ~380 s en frío frente a ~35 s. Esa comparación quedó registrada en un ADR, igual que la decisión de usar SQLite con un driver en Go puro (sin CGO, así que no hace falta un compilador de C en Windows) y sin ORM.',
            en: 'There are three layers with explicit boundaries. The scan engine (internal/engine) is pure Go and has no idea there is a UI: it scans, indexes into SQLite and answers queries. Wails is confined to a single adapter package (internal/desktop), the only one that imports it. And the Vue frontend never touches the generated bindings: it depends on a Backend interface, and only frontend/src/backend/ knows that Wails is on the other side.\n\nCommunication is a set of commands (StartScan, CancelScan, Children) and two events: scan:progress, capped at 10 per second so it does not flood the UI, and scan:done with the summary. Queries are always paginated, so the UI never receives the whole index.\n\nBefore choosing Wails I prototyped two options with the same engine and the same UI, changing only the adapter. Tauri 2 with the engine as a separate process isolated failures better, but it needed about 350 lines of integration code with hand-written types, against about 100 with Wails, and took ~380 s for a cold build versus ~35 s. That comparison is recorded in an ADR, as is the decision to use SQLite with a pure-Go driver (no CGO, so no C compiler is needed on Windows) and no ORM.',
          },
        },
        {
          heading: { es: 'Diseño', en: 'Design' },
          body: {
            es: 'La v0.3 le dio a DiskFlow una identidad propia a partir de una idea: el disco es un territorio y el treemap, su mapa. Las carpetas se pintan como bosque, los archivos como arena y las entradas pequeñas agrupadas en «Otros» como terreno rayado, igual que las zonas mixtas de un mapa. El ícono son tres curvas de nivel que dibujan una D.\n\nLa tipografía es IBM Plex Sans, elegida porque distingue I, l y 1 en nombres de archivo, con su versión condensada para que quepa más de un nombre en cada celda. Los temas claro y oscuro siguen a Windows, y el diseño se adapta con container queries: la tabla oculta sus columnas secundarias según el espacio que tiene ella, no según el ancho de la ventana.\n\nLa accesibilidad se verificó midiendo: un script calcula el contraste WCAG de 30 pares de colores en cada tema (4,5:1 para texto, 3:1 para gráficos y bordes de controles), y los menús siguen el patrón de WAI-ARIA, con flechas, Inicio, Fin y retorno del foco.',
            en: 'v0.3 gave DiskFlow its own identity, built on one idea: the disk is a territory and the treemap is its map. Folders are painted as forest, files as sand, and small entries grouped into "Others" as hatched ground, like the mixed zones on a map. The icon is three contour lines that draw a D.\n\nThe typeface is IBM Plex Sans, chosen because it tells I, l and 1 apart in file names, with its condensed cut so more of a name fits in each cell. The light and dark themes follow Windows, and the layout adapts with container queries: the table hides its secondary columns based on the space it has, not on the window width.\n\nAccessibility was checked by measuring: a script computes the WCAG contrast of 30 color pairs in each theme (4.5:1 for text, 3:1 for graphics and control borders), and the menus follow the WAI-ARIA pattern, with arrow keys, Home, End and focus return.',
          },
        },
        {
          heading: { es: 'Rendimiento', en: 'Performance' },
          body: {
            es: 'El motor indexó ~100k entradas en unos 2.4 s sobre NTFS con menos de 10 MB de heap. La medición se hace sin la interfaz, con diskflow-cli: un comando genera un árbol sintético con el número de entradas que se pida, otro lo escanea y reporta los tiempos, y un tercero lista los directorios más grandes del índice. Así el número se puede reproducir y comparar entre cambios.\n\nEl límite conocido es la escritura: SQLite admite un solo escritor, así que agregar workers de escaneo apenas mejora el resultado. Por eso las inserciones van en lotes dentro de transacciones, y cualquier optimización adicional tiene que venir respaldada por un perfil.',
            en: 'The engine indexed ~100k entries in about 2.4 s on NTFS using under 10 MB of heap. It is measured without the UI, through diskflow-cli: one command generates a synthetic tree with as many entries as you ask for, another scans it and reports timings, and a third lists the largest directories in the index. That makes the number reproducible and comparable across changes.\n\nThe known limit is writing: SQLite allows a single writer, so adding scan workers barely helps. That is why inserts are batched inside transactions, and any further optimization has to be backed by a profile.',
          },
        },
        {
          heading: { es: 'Prácticas de ingeniería', en: 'Engineering practices' },
          body: {
            es: 'Cada cambio pasa por CI en GitHub Actions: gofmt, go vet y las pruebas del backend, también con el detector de condiciones de carrera, y del lado del frontend lint, formato, pruebas unitarias con Vitest y build con verificación de tipos. Un workflow semanal corre govulncheck y pnpm audit.\n\nLos releases se publican solos al empujar un tag: el workflow compila en Windows, genera el instalador y el ejecutable portable, y publica los checksums junto con una atestación de procedencia del build. Los tags con sufijo, como v0.1.0-rc.1, salen como pre-release.',
            en: 'Every change goes through CI on GitHub Actions: gofmt, go vet and the backend tests, also under the race detector, and on the frontend side lint, formatting, unit tests with Vitest and a type-checked build. A weekly workflow runs govulncheck and pnpm audit.\n\nReleases publish themselves when a tag is pushed: the workflow builds on Windows, produces the installer and the portable executable, and publishes the checksums along with a build provenance attestation. Tags with a suffix, such as v0.1.0-rc.1, ship as pre-releases.',
          },
        },
        {
          heading: { es: 'Limitaciones y roadmap', en: 'Limitations and roadmap' },
          body: {
            es: 'Por ahora solo funciona en Windows 10/11 x64, y analiza una carpeta a la vez. Los hard links se cuentan una vez por enlace, así que carpetas como C:\\Windows\\WinSxS pueden parecer más grandes de lo que ocupan. Los binarios todavía no están firmados, por lo que SmartScreen muestra una advertencia la primera vez.\n\nLa v0.4 responderá «¿y ahora qué hago?» frente a lo que más pesa: una ficha explicará qué es cada elemento, si se puede regenerar, qué tipo de acción existe y en qué señales se basa DiskFlow para decirlo. También reconocerá las carpetas generadas dentro de los proyectos. Más adelante: historial de escaneos y comparaciones, exportación a JSON/CSV e instalador firmado.',
            en: 'For now it only runs on Windows 10/11 x64, and it scans one folder at a time. Hard links are counted once per link, so folders such as C:\\Windows\\WinSxS can look bigger than they are. The binaries are not code-signed yet, so SmartScreen shows a warning on first run.\n\nv0.4 will answer "now what?" for whatever takes the most space: a details panel will explain what each item is, whether it can be regenerated, what kind of action exists and which signals DiskFlow bases that on. It will also recognize generated folders inside projects. Later: scan history and comparisons, export to JSON/CSV and a signed installer.',
          },
        },
      ],
    },
    // TODO: video del treemap y la tabla (MP4/WebM en loop) en la galería
  },
  {
    slug: 'dapa-logistica',
    ...projectMeta['dapa-logistica'],
    summary: {
      es: 'Plataforma para una empresa de transporte: cotizaciones, asignación de servicios, vehículos y reportes. El administrador edita el formulario de cotización sin tocar código, y cada respuesta llega lista para revisar.',
      en: 'A platform for a transportation company: quotes, service assignment, vehicles and reports. The administrator edits the quote form without touching code, and every answer arrives ready for review.',
    },
    context: {
      es: 'Proyecto académico · en equipo · cliente real (transporte) · 1 año · Scrum/Jira',
      en: 'Academic project · team · real client (transportation) · 1 year · Scrum/Jira',
    },
    kind: { es: 'Académico · en equipo · cliente real', en: 'Academic · team · real client' },
    challenge: {
      es: 'Diseñar un subsistema de formularios dinámicos, donde el administrador agrega, edita o elimina preguntas sin que un desarrollador toque el código, y esas respuestas generan automáticamente las cotizaciones.',
      en: 'Designing a dynamic form subsystem where the administrator adds, edits or removes questions without a developer touching the code, and the answers automatically generate the price quotes.',
    },
    techs: [
      { name: 'Go', icon: goLogo },
      { name: 'Vue', icon: vueLogo },
      { name: 'PostgreSQL', icon: postgresLogo },
      { name: 'Docker', icon: dockerLogo },
    ],
    status: {
      es: 'Estuvo desplegado en AWS mientras la empresa lo usó; se dio de baja cuando dejó de usarlo.',
      en: 'It ran on AWS while the company used it and was taken down once they stopped.',
    },
    links: {
      repos: [
        { label: { es: 'Repo frontend', en: 'Frontend repo' }, url: 'https://github.com/JuanDsm04/dapa-frontend' },
        { label: { es: 'Repo backend', en: 'Backend repo' }, url: 'https://github.com/vicperezch/dapa-backend' },
      ],
    },
    media: {
      type: 'image',
      src: logisticaCotizaciones,
      alt: {
        es: 'Módulo de cotizaciones: solicitudes pendientes y las respuestas del formulario de un cliente',
        en: "Quotes module: pending requests and a client's form answers",
      },
    },
    detail: {
      gallery: [
        {
          type: 'image',
          src: logisticaFormulario,
          alt: {
            es: 'El administrador del formulario de cotización: cada pregunta se reordena, edita, desactiva o marca como obligatoria sin tocar código',
            en: 'The quote form manager: each question can be reordered, edited, disabled or made required without touching code',
          },
        },
        {
          type: 'image',
          src: logisticaMovil,
          alt: {
            es: 'En el teléfono: el formulario que llena el cliente, los servicios asignados a un conductor y el rastreo público de la carga',
            en: 'On the phone: the form a client fills in, the services assigned to a driver and the public shipment tracking',
          },
        },
        {
          type: 'image',
          src: logisticaAsignacion,
          alt: {
            es: 'Asignación de un servicio pendiente: se elige conductor, vehículo y ayudante, con los datos del cliente y el precio',
            en: 'Assigning a pending service: choosing the driver, vehicle and helper, with the client details and the price',
          },
        },
        {
          type: 'image',
          src: logisticaProgreso,
          alt: {
            es: 'Seguimiento de un servicio en curso, con la carga ya recogida, su conductor, vehículo y ayudante',
            en: 'Tracking a service in progress, with the cargo already collected and its driver, vehicle and helper',
          },
        },
        {
          type: 'image',
          src: logisticaVehiculos,
          alt: {
            es: 'Los vehículos de la empresa, con capacidad, disponibilidad y vencimiento del seguro',
            en: 'The company\'s vehicles, with capacity, availability and insurance expiry',
          },
        },
        {
          type: 'image',
          src: logisticaFinanciero,
          alt: {
            es: 'Reporte financiero: ingresos, egresos y saldo del período, con el detalle exportable a CSV',
            en: 'Financial report: income, expenses and balance for the period, with details that export to CSV',
          },
        },
        {
          type: 'image',
          src: logisticaDesempeno,
          alt: {
            es: 'Reporte de desempeño por conductor: viajes completados, tasa de cumplimiento y participación en los pedidos',
            en: 'Performance report by driver: completed trips, fulfillment rate and share of orders',
          },
        },
        {
          type: 'image',
          src: logisticaHistorial,
          alt: {
            es: 'Historial de servicios completados, con cliente, origen, destino y monto',
            en: 'History of completed services, with client, origin, destination and amount',
          },
        },
        {
          type: 'image',
          src: logisticaInicio,
          alt: {
            es: 'Sitio público de la empresa, con el acceso al formulario de cotización',
            en: 'The company\'s public website, with the entry point to the quote form',
          },
        },
      ],
      stats: [
        { value: { es: '~1 año', en: '~1 year' }, label: { es: 'de desarrollo en equipo', en: 'of team development' } },
        { value: '5', label: { es: 'módulos de gestión', en: 'management modules' } },
        { value: 'Scrum', label: { es: 'con sprints en Jira', en: 'with sprints in Jira' } },
      ],
      sections: [
        {
          heading: { es: 'Qué problema resuelve', en: 'The problem it solves' },
          body: {
            es: 'Una empresa de transporte real necesitaba administrar su operación en un solo lugar. El sistema cubre la gestión de vehículos, conductores, cotizaciones, pedidos y mantenimiento preventivo, con control de acceso por roles. Un dashboard centralizado muestra KPIs operativos, alertas de mantenimiento y métricas de eficiencia de la flota.',
            en: 'A real transportation company needed to run its operation from a single place. The system covers vehicles, drivers, quotes, orders and preventive maintenance, with role-based access control. A central dashboard shows operational KPIs, maintenance alerts and fleet efficiency metrics.',
          },
        },
        {
          heading: { es: 'Arquitectura', en: 'Architecture' },
          body: {
            es: 'Un backend en Go y un frontend en Vue, con PostgreSQL como base de datos principal. Todo se orquesta con Docker para que el entorno sea el mismo en cada máquina del equipo y en el despliegue, que se hizo en AWS.',
            en: 'A Go backend and a Vue frontend, with PostgreSQL as the main database. Everything is orchestrated with Docker so the environment is the same on every team member\'s machine and in the deployment, which ran on AWS.',
          },
        },
        {
          heading: { es: 'El cotizador dinámico', en: 'The dynamic quoting system' },
          body: {
            es: 'Es el componente más innovador: un subsistema donde el administrador puede crear, editar o eliminar preguntas del formulario de cotización sin tocar código. Las respuestas de los clientes generan automáticamente cotizaciones para que el administrador las revise y decida qué hacer con cada una.',
            en: 'This is the most innovative piece: a subsystem where the administrator can create, edit or remove questions on the quote form without touching code. Client answers automatically generate quotes for the administrator to review and decide on.',
          },
        },
        {
          heading: { es: 'Cómo se trabajó', en: 'How we worked' },
          body: {
            es: 'Lo desarrollamos en equipo durante aproximadamente un año, con Scrum y Jira para organizar los sprints, y en contacto con el cliente para validar los requerimientos a lo largo del proyecto.',
            en: 'We built it as a team over roughly one year, using Scrum with Jira to organize the sprints, and stayed in touch with the client to validate requirements throughout the project.',
          },
        },
      ],
    },
  },
  {
    slug: 'mcp-desde-cero',
    ...projectMeta['mcp-desde-cero'],
    summary: {
      es: 'Asistente de restaurante que responde sobre recetas, inventario y alérgenos. Escribí a mano el cliente y el servidor del Model Context Protocol, sin SDK, para entender qué viaja realmente entre el modelo y sus herramientas.',
      en: 'A restaurant assistant that answers questions about recipes, inventory and allergens. I wrote the Model Context Protocol client and server by hand, without an SDK, to see what travels between the model and its tools.',
    },
    context: { es: 'Proyecto académico · individual · septiembre 2026', en: 'Academic project · solo · September 2026' },
    kind: { es: 'Académico · individual', en: 'Academic · solo' },
    challenge: {
      es: 'Implementar el Model Context Protocol a mano incluyendo el framing JSON-RPC 2.0, handshake de initialize y negociación entre dos revisiones, en lugar de apoyarse en el SDK, para entender qué viaja realmente por el cable. El cliente fusiona las herramientas de varios servidores en un solo catálogo y el servidor resuelve los permisos por rol antes de ejecutar nada, de modo que el modelo nunca calcula cuántas porciones quedan ni recuerda una receta.',
      en: 'Implementing the Model Context Protocol by hand, including JSON-RPC 2.0 framing, the initialize handshake and negotiation between two revisions, instead of relying on the SDK, to understand what actually travels over the wire. The client merges the tools of several servers into a single catalog, and the server resolves role permissions before running anything, so the model never computes how many portions are left or remembers a recipe.',
    },
    techs: [
      { name: 'Go', icon: goLogo },
      { name: 'TypeScript', icon: tsLogo },
      { name: 'SQLite', icon: sqliteLogo },
    ],
    status: {
      es: 'Repositorios públicos, con binarios para cinco plataformas y checksums.',
      en: 'Public repositories, with binaries for five platforms and checksums.',
    },
    links: {
      repos: [
        {
          label: { es: 'Repo servidor (Go)', en: 'Server repo (Go)' },
          url: 'https://github.com/DiegoOF07/restaurant-mcp-server',
        },
        {
          label: { es: 'Repo cliente (TypeScript)', en: 'Client repo (TypeScript)' },
          url: 'https://github.com/DiegoOF07/restaurant-assistant',
        },
        {
          label: { es: 'Release v0.3.0', en: 'Release v0.3.0' },
          url: 'https://github.com/DiegoOF07/restaurant-mcp-server/releases/tag/v0.3.0',
        },
      ],
    },
    media: {
      type: 'diagram',
      src: { es: mcpArquitecturaEs, en: mcpArquitecturaEn },
      alt: {
        es: 'Diagrama: el cliente en TypeScript (interfaz de terminal o web, host con el modelo y mcp-client) habla JSON-RPC 2.0 sobre stdio o HTTP con el servidor en Go, que pasa por el control de rol antes de llegar a las herramientas y a SQLite',
        en: 'Diagram: the TypeScript client (terminal or web interface, host with the model, and mcp-client) speaks JSON-RPC 2.0 over stdio or HTTP with the Go server, which goes through the role check before reaching the tools and SQLite',
      },
    },
    detail: {
      gallery: [
        {
          type: 'image',
          src: mcpDetalles,
          alt: {
            es: '«Ver detalles» abierto en un resultado: la herramienta get_dish_availability, el servidor que la expone y los argumentos en JSON',
            en: '"See details" open on a result: the get_dish_availability tool, the server that exposes it and the arguments as JSON',
          },
        },
        {
          type: 'image',
          src: mcpConfirmacion,
          alt: {
            es: 'Antes de modificar datos, el cliente pregunta en lenguaje de cocina: «¿Descontar 200 g de Lechuga?», con los argumentos técnicos a un clic',
            en: 'Before changing data, the client asks in kitchen language whether to deduct 200 g of lettuce, with the technical arguments one click away',
          },
        },
        {
          type: 'image',
          src: mcpAjuste,
          alt: {
            es: 'Tras confirmar, el ticket muestra el inventario actualizado: la lechuga pasa de 500 a 300 gramos',
            en: 'After confirming, the ticket shows the updated inventory: lettuce goes from 500 to 300 grams',
          },
        },
        {
          type: 'image',
          src: mcpPermiso,
          alt: {
            es: 'Con el rol Mesero, el servidor rechaza el mismo ajuste aunque se haya confirmado en la interfaz, y el ticket explica por qué',
            en: 'With the waiter role, the server rejects the same adjustment even though it was confirmed in the interface, and the ticket explains why',
          },
        },
        {
          type: 'image',
          src: mcpTerminal,
          alt: {
            es: 'El mismo flujo en la terminal: la búsqueda del ingrediente, el recuadro de confirmación y el inventario actualizado',
            en: 'The same flow in the terminal: the ingredient search, the confirmation box and the updated inventory',
          },
        },
      ],
      stats: [
        { value: '5', label: { es: 'herramientas MCP', en: 'MCP tools' } },
        { value: '0', label: { es: 'SDKs de MCP', en: 'MCP SDKs' } },
        { value: '2', label: { es: 'transportes: stdio y HTTP', en: 'transports: stdio and HTTP' } },
        { value: '5', label: { es: 'plataformas con binario', en: 'platforms with binaries' } },
      ],
      sections: [
        {
          heading: { es: 'Qué problema resuelve', en: 'The problem it solves' },
          body: {
            es: 'El sistema son dos programas que se hablan por el Model Context Protocol. El servidor, en Go, expone cinco herramientas sobre la base de datos de un restaurante: buscar platillos, buscar ingredientes con sus alérgenos, consultar la receta de un platillo, calcular cuántas porciones alcanzan con el inventario actual y registrar ajustes de stock. El cliente, en TypeScript, conecta un modelo de lenguaje con esos servidores y le deja decidir qué preguntar; se maneja desde una terminal o desde una interfaz web, y las dos muestran en vivo cada llamada del protocolo.',
            en: "The system is two programs that talk to each other over the Model Context Protocol. The server, written in Go, exposes five tools over a restaurant's database: searching dishes, searching ingredients with their allergens, looking up a dish's recipe, computing how many portions the current inventory allows, and recording stock adjustments. The client, written in TypeScript, connects a language model to those servers and lets it decide what to ask; it runs from a terminal or a web interface, and both show every protocol call live.",
          },
        },
        {
          heading: { es: 'El protocolo, escrito a mano', en: 'The protocol, written by hand' },
          body: {
            es: 'Ninguno de los dos usa el SDK de MCP. El protocolo está implementado a mano en ambos lados: el framing de JSON-RPC 2.0, el handshake de initialize con negociación de versión, la correlación de peticiones y respuestas por id, la paginación y los códigos de error estándar. La razón de hacerlo así fue entender el protocolo en lugar de consumirlo, y el efecto secundario es saber exactamente qué pasa cuando el handshake falla o cuando llega una respuesta sin petición.',
            en: 'Neither of them uses the MCP SDK. The protocol is implemented by hand on both sides: JSON-RPC 2.0 framing, the initialize handshake with version negotiation, request/response correlation by id, pagination and the standard error codes. The reason was to understand the protocol rather than just consume it, and the side effect is knowing exactly what happens when the handshake fails or a response arrives with no matching request.',
          },
        },
        {
          heading: { es: 'Arquitectura del cliente', en: 'Client architecture' },
          body: {
            es: 'Lo interesante es que no está atado a este servidor. Los servidores se declaran en un archivo de configuración y sus herramientas se fusionan en un único catálogo que se le ofrece al modelo; si dos servidores exponen una herramienta con el mismo nombre, el cliente falla de forma explícita en vez de elegir uno en silencio. Habla igual con un servidor local levantado como subproceso que con uno remoto por HTTP con token. El proveedor del modelo también está detrás de una interfaz, así que cambiarlo no toca la lógica del protocolo, y existe un proveedor de demostración que ejercita todo el flujo sin necesidad de una API key.',
            en: 'The interesting part is that it is not tied to this server. Servers are declared in a configuration file and their tools are merged into a single catalog offered to the model; if two servers expose a tool with the same name, the client fails explicitly instead of silently picking one. It talks the same way to a local server spawned as a subprocess and to a remote one over HTTP with a token. The model provider also sits behind an interface, so swapping it does not touch the protocol logic, and a demo provider exercises the whole flow without needing an API key.',
          },
        },
        {
          heading: { es: 'Arquitectura del servidor', en: 'Server architecture' },
          body: {
            es: 'La decisión de diseño es que el modelo no es la autoridad. Antes de una operación que modifica datos el cliente pide confirmación explícita al usuario, y el servidor vuelve a verificar el rol por su cuenta: los permisos se evalúan antes de ejecutar el handler y fallan cerrados. Las restricciones de inventario viven en el esquema de la base y cada ajuste lleva una clave de idempotencia para que reintentar una llamada no descuente dos veces.',
            en: 'The design decision is that the model is not the authority. Before an operation that modifies data, the client asks the user for explicit confirmation, and the server checks the role again on its own: permissions are evaluated before the handler runs and fail closed. Inventory constraints live in the database schema, and every adjustment carries an idempotency key so that retrying a call never deducts twice.',
          },
        },
        {
          heading: { es: 'Distribución', en: 'Distribution' },
          body: {
            es: 'El servidor usa SQLite con un driver escrito en Go puro, así que compila sin C y se distribuye como un binario estático: el release publica binarios para Windows, macOS Intel y Apple Silicon, y Linux en amd64 y arm64, con sus checksums.',
            en: 'The server uses SQLite with a pure-Go driver, so it builds without C and ships as a static binary: the release publishes binaries for Windows, macOS on Intel and Apple Silicon, and Linux on amd64 and arm64, with their checksums.',
          },
        },
      ],
    },
    thumb: {
      type: 'image',
      src: mcpDisponibilidad,
      alt: {
        es: 'La Comanda, la interfaz web del cliente: responde cuántas hamburguesas se pueden preparar y muestra al lado el registro de mensajes MCP',
        en: 'La Comanda, the web interface of the client: it answers how many burgers can be made and shows the MCP message log alongside',
      },
    },
  },
  {
    slug: 'fundacion-hannah',
    ...projectMeta['fundacion-hannah'],
    summary: {
      es: 'Plataforma para una ONG que reúne pacientes, donaciones, eventos y voluntarios en un solo lugar, con un sitio público. La hacemos en equipo; yo me encargo del backend. El reto es que personal no técnico la use sin ayuda.',
      en: 'A platform for a non-profit that brings patients, donations, events and volunteers together, plus a public website. We build it as a team; I own the backend. The challenge is letting non-technical staff use it unaided.',
    },
    context: {
      es: 'Proyecto académico · en equipo · cliente real (ONG) · en curso · mi rol: backend',
      en: 'Academic project · team · real client (non-profit) · ongoing · my role: backend',
    },
    kind: { es: 'Académico · en equipo · cliente real', en: 'Academic · team · real client' },
    challenge: {
      es: 'Desarrollar en equipo el sistema completo a partir de las especificaciones de la fundación, siguiendo fases formales de ingeniería de software y con roles separados: yo me encargo del backend. El reto es centralizar pacientes, donaciones, eventos y voluntarios en una sola plataforma que el personal no técnico pueda usar sin ayuda.',
      en: 'Building the whole system as a team from the foundation\'s specifications, following formal software engineering phases with separate roles: I am responsible for the backend. The challenge is bringing patients, donations, events and volunteers together in a single platform that non-technical staff can use on their own.',
    },
    techs: [
      { name: 'Go', icon: goLogo },
      { name: 'Vue', icon: vueLogo },
      { name: 'Supabase', icon: supabaseLogo },
    ],
    status: {
      es: 'El sitio público está en línea. El panel interno y la API siguen en desarrollo.',
      en: 'The public website is live. The internal dashboard and the API are still in development.',
    },
    links: {
      demo: 'https://fundahannah.org.gt',
      privacyNote: {
        es: 'El repositorio y el sistema interno son privados por confidencialidad del cliente.',
        en: 'The repository and the internal system are private to protect the client\'s confidentiality.',
      },
    },
    media: {
      type: 'image',
      src: hannahServicios,
      alt: {
        es: 'Página de servicios del sitio público de la fundación, con las formas en que acompaña a pacientes y familias',
        en: 'The services page of the foundation\'s public website, with the ways it supports patients and families',
      },
    },
    detail: {
      gallery: [
        {
          type: 'image',
          src: hannahAyudar,
          alt: {
            es: 'El sitio público: a quién acompaña la fundación y las formas de ayudar',
            en: 'The public website: who the foundation supports and the ways to help',
          },
        },
        {
          type: 'image',
          src: hannahValores,
          alt: {
            es: 'Página Nosotros, con la misión, la visión y los valores de la fundación',
            en: 'The About page, with the foundation\'s mission, vision and values',
          },
        },
        {
          type: 'image',
          src: hannahMovil,
          alt: {
            es: 'El sitio en el teléfono: servicios, misión y visión, y el formulario de contacto',
            en: 'The website on the phone: services, mission and vision, and the contact form',
          },
        },
        {
          type: 'image',
          src: hannahPrivacidad,
          alt: {
            es: 'Política de privacidad, que explica qué datos recogen los formularios y para qué',
            en: 'The privacy policy, which explains what data the forms collect and why',
          },
        },
        {
          type: 'diagram',
          src: { es: hannahArquitecturaEs, en: hannahArquitecturaEn },
          alt: {
            es: 'Diagrama: el sitio público y el panel interno en Vue consumen una API en Go con pacientes, donaciones, eventos y voluntarios, que usa Supabase para la base de datos, la autenticación y los archivos',
            en: 'Diagram: the public website and the internal dashboard in Vue use a Go API covering patients, donations, events and volunteers, which relies on Supabase for the database, authentication and storage',
          },
        },
      ],
      sections: [
        {
          heading: { es: 'Qué problema resuelve', en: 'The problem it solves' },
          body: {
            es: 'Una fundación que acompaña a pacientes con enfermedades complejas y a sus familias necesitaba reunir en un solo lugar la información de pacientes, donaciones, eventos y voluntarios. También necesitaba un sitio donde darse a conocer y donde la gente pudiera ofrecer su ayuda.',
            en: 'A foundation that supports patients with complex illnesses and their families needed to bring its patient, donation, event and volunteer information together in one place. It also needed a website to make itself known and where people could offer their help.',
          },
        },
        {
          heading: { es: 'Sitio público', en: 'Public website' },
          body: {
            es: 'Presenta los servicios, la historia y los valores de la fundación, y tiene secciones para donar, ser voluntario, ver la tienda solidaria y ponerse en contacto. Las capturas de esta página muestran solo este sitio y evitan las fotos de pacientes.',
            en: 'It presents the foundation\'s services, history and values, with sections to donate, volunteer, browse the charity shop and get in touch. The screenshots on this page show only this website and leave out photos of patients.',
          },
        },
        {
          heading: { es: 'Mi parte: el backend', en: 'My part: the backend' },
          body: {
            es: 'Una API en Go separada en capas: los handlers validan el formato de cada petición, los servicios aplican las reglas de negocio y los permisos, y los repositorios guardan los datos. Supabase aporta la base de datos PostgreSQL, la autenticación y los archivos.',
            en: 'A layered Go API: handlers validate the format of each request, services apply the business rules and permissions, and repositories store the data. Supabase provides the PostgreSQL database, authentication and file storage.',
          },
        },
      ],
    },
  },
  {
    slug: 'recomendador-peliculas',
    title: { es: 'Recomendador de películas', en: 'Movie recommender' },
    summary: {
      es: 'Recomendador que modela usuarios, películas, géneros y actores como un grafo en Neo4j, con datos de TMDB. Cada sugerencia sale de recorrer esas conexiones, así que se puede explicar por qué aparece en la lista.',
      en: 'A recommender that models users, movies, genres and actors as a graph in Neo4j, with data from TMDB. Every suggestion comes from walking those connections, so it is possible to explain why it is on the list.',
    },
    context: { es: 'Proyecto académico · en equipo', en: 'Academic project · team' },
    kind: { es: 'Académico · en equipo', en: 'Academic · team' },
    techs: [
      { name: 'Go', icon: goLogo },
      { name: 'Vue', icon: vueLogo },
      { name: 'Neo4j', icon: neo4jLogo },
    ],
    links: {
      repos: [
        {
          label: { es: 'Repo frontend', en: 'Frontend repo' },
          url: 'https://github.com/DiegoOF07/movie-recommender-web',
        },
        {
          label: { es: 'Repo backend', en: 'Backend repo' },
          url: 'https://github.com/DiegoOF07/movie-recommender-api',
        },
      ],
    },
    media: {
      type: 'image',
      src: recomendadorPanel,
      alt: {
        es: 'Panel de usuario del recomendador: películas sugeridas por filtrado colaborativo, con pestañas para las otras estrategias y la lista de usuarios seguidos',
        en: 'The recommender user dashboard: movies suggested by collaborative filtering, with tabs for the other strategies and the list of followed users',
      },
    },
  },
  {
    slug: 'simulador-incendio',
    title: { es: 'Simulador de incendio forestal', en: 'Wildfire simulator' },
    summary: {
      es: 'Simulador que resuelve ecuaciones diferenciales sobre una malla 2D, con viento, pendiente y humedad, y muestra el fuego en 3D en el navegador. Yo hice la integración: API, WebSocket binario y base del frontend.',
      en: 'A simulator that solves differential equations on a 2D grid, with wind, slope and moisture, and shows the fire in 3D in the browser. I built the integration: API, binary WebSocket and the frontend core.',
    },
    context: { es: 'Proyecto académico · en equipo · noviembre 2026', en: 'Academic project · team · November 2026' },
    kind: { es: 'Académico · en equipo', en: 'Academic · team' },
    techs: [
      { name: 'Python', icon: pythonLogo },
      { name: 'FastAPI' },
      { name: 'TypeScript', icon: tsLogo },
      { name: 'Three.js' },
    ],
    links: {
      repos: [{ label: { es: 'Repositorio', en: 'Repository' }, url: 'https://github.com/DiegoOF07/wildfire-simulator' }],
    },
    media: {
      type: 'image',
      src: incendioSimulador,
      alt: {
        es: 'El simulador en el navegador: un terreno boscoso en 3D con el frente de fuego avanzando, el panel de parámetros y las gráficas en vivo',
        en: 'The simulator in the browser: a 3D wooded terrain with the fire front advancing, the parameter panel and the live charts',
      },
    },
  },
  {
    slug: 'als-cuda',
    title: { es: 'Recomendador ALS en CUDA', en: 'ALS recommender on CUDA' },
    summary: {
      es: 'Filtrado colaborativo sobre 32 millones de calificaciones, con el mismo algoritmo en CPU y GPU. El top-10 usa un kernel CUDA propio y es 47 veces más rápido; de punta a punta, 4,6. Yo escribí el código y el benchmark.',
      en: 'Collaborative filtering over 32 million ratings, with the same algorithm on CPU and GPU. The top-10 step uses a custom CUDA kernel and runs 47 times faster; end to end, 4.6. I wrote the code and the benchmark.',
    },
    context: { es: 'Laboratorio académico · en equipo · noviembre 2026', en: 'Academic lab · team · November 2026' },
    kind: { es: 'Académico · en equipo', en: 'Academic · team' },
    techs: [{ name: 'Python', icon: pythonLogo }, { name: 'CUDA' }, { name: 'CuPy' }],
    links: {
      repos: [{ label: { es: 'Repositorio', en: 'Repository' }, url: 'https://github.com/DiegoOF07/cuda-als-recommender' }],
    },
    media: {
      type: 'diagram',
      src: { es: alsCudaEs, en: alsCudaEn },
      alt: {
        es: 'Gráfica de tiempos en CPU y GPU: el top-10 baja de 129 a 2,8 segundos, ALS de 257 a 73 y el proceso completo de 396 a 86',
        en: 'Chart of CPU and GPU times: the top-10 step drops from 129 to 2.8 seconds, ALS from 257 to 73 and the whole process from 396 to 86',
      },
    },
  },
  {
    slug: 'optimizador-rutas',
    title: { es: 'Optimizador de rutas con algoritmos genéticos', en: 'Route optimizer with genetic algorithms' },
    summary: {
      es: 'Aplicación web que busca un recorrido corto entre un máximo de 15 destinos y lo dibuja en Google Maps. Usa un algoritmo genético, porque probar todas las rutas no es viable; busca una buena ruta, sin garantizar la óptima.',
      en: 'A web app that searches for a short route between up to 15 destinations and draws it on Google Maps. It uses a genetic algorithm, since trying every route is not feasible; it aims for a good route, not a guaranteed optimum.',
    },
    context: { es: 'Proyecto académico · en equipo', en: 'Academic project · team' },
    kind: { es: 'Académico · en equipo', en: 'Academic · team' },
    techs: [
      { name: 'Python', icon: pythonLogo },
      { name: 'FastAPI' },
      { name: 'React', icon: reactLogo },
      { name: 'Google Cloud Platform', icon: gcpLogo },
    ],
    links: {
      repos: [
        {
          label: { es: 'Repositorio', en: 'Repository' },
          url: 'https://github.com/Isabella334/RoutesOptimization',
        },
      ],
    },
    media: {
      type: 'diagram',
      src: { es: optimizadorRutasEs, en: optimizadorRutasEn },
      alt: {
        es: 'Esquema ilustrativo: un recorrido cerrado que une 15 destinos dentro de un radio de 100 km',
        en: 'Illustrative diagram: a closed route joining 15 destinations within a 100 km radius',
      },
    },
  },
]

export const featuredProjects: FeaturedProject[] = featuredProjectData.map(withDerivedDetail)

// Proyectos experimentales: sección compacta, mucha imagen y poco texto

export const experimentProjects: ExperimentProject[] = [
  {
    slug: 'compiladores',
    title: { es: 'Compiladores', en: 'Compilers' },
    description: {
      es: 'Dos proyectos en equipo: un compilador con IDE propio para Compiscript, un lenguaje basado en TypeScript, que llega hasta código MIPS ejecutable; y un generador de analizadores que construye el autómata y las tablas LL(1), SLR y LALR. En el compilador hice la asignación de registros.',
      en: 'Two team projects: a compiler with its own IDE for Compiscript, a language based on TypeScript, that goes all the way to runnable MIPS code; and a parser generator that builds the automaton and the LL(1), SLR and LALR tables. In the compiler I wrote the register allocation.',
    },
    techs: [
      { name: 'Python', icon: pythonLogo },
      { name: 'ANTLR' },
      { name: 'Tauri' },
      { name: 'React', icon: reactLogo },
      { name: 'PySide6', icon: pyside6Logo },
    ],
    media: {
      type: 'image',
      src: compiscriptIde,
      alt: {
        es: 'IDE de Compiscript: el código de unas clases con herencia, su código intermedio, el ensamblador MIPS generado y la salida del programa',
        en: 'Compiscript IDE: the source of a few classes with inheritance, its intermediate code, the generated MIPS assembly and the program output',
      },
    },
    links: {},
    parts: [
      // Sin repo: es privado y está en la cuenta de un compañero
      { name: { es: 'Compiscript', en: 'Compiscript' }, video: 'https://youtu.be/oJB0-XLHCfE' },
      {
        name: { es: 'Generador de analizadores', en: 'Lexer and parser generator' },
        repo: 'https://github.com/DiegoOF07/lexer-parser-generator',
      },
    ],
  },
  {
    slug: 'before-it-fades',
    title: { es: 'Before It Fades', en: 'Before It Fades' },
    description: {
      es: 'En desarrollo: juego de terror en primera persona escrito en Rust sin motor de videojuegos. Cinco niveles, enemigos que buscan al jugador con A*, un jefe por fases e iluminación con shaders. Vuelves de noche a un pueblo que solo conoces en sueños.',
      en: 'In development: a first-person horror game written in Rust without a game engine. Five levels, enemies that hunt the player with A*, a boss fight in phases and shader-based lighting. You return at night to a village you only know from dreams.',
    },
    techs: [
      { name: 'Rust', icon: rustLogo },
      { name: 'raylib', icon: raylibLogo },
      { name: 'GLSL' },
    ],
    media: {
      type: 'image',
      src: beforeItFades,
      alt: {
        es: 'Before It Fades: una calle empedrada de noche con luna llena, una antorcha encendida y una criatura de ojos brillantes que se acerca',
        en: 'Before It Fades: a cobbled street at night under a full moon, with a burning torch and a creature with glowing eyes coming closer',
      },
    },
    links: {},
  },
  {
    slug: 'graficas-rust',
    title: { es: 'Serie de gráficas por computadora en Rust', en: 'Computer graphics series in Rust' },
    description: {
      es: 'Tres renderizadores escritos desde cero: un juego en primera persona con raycasting, un raytracer de escenas de Minecraft con reflexión y refracción, y un sistema solar con shaders procedurales.',
      en: 'Three renderers written from scratch: a first-person raycasting game, a raytracer for Minecraft scenes with reflection and refraction, and a solar system with procedural shaders.',
    },
    techs: [
      { name: 'Rust', icon: rustLogo },
      { name: 'raylib', icon: raylibLogo },
    ],
    media: {
      type: 'image',
      // Fotograma del video del raytracer, servido local en vez de enlazado a YouTube
      src: graficasRust,
      alt: {
        es: 'Escena de Minecraft renderizada por el raytracer, con el contador de FPS, el tiempo de render y el modo multihilo sobre la imagen',
        en: 'Minecraft scene rendered by the raytracer, with the FPS counter, render time and multithreaded mode overlaid on the image',
      },
    },
    links: {},
    parts: [
      {
        name: { es: 'Raycaster', en: 'Raycaster' },
        repo: 'https://github.com/DiegoOF07/rust-raycaster',
        video: 'https://www.youtube.com/watch?v=8QwW1_mKImg',
      },
      {
        name: { es: 'Raytracer', en: 'Raytracer' },
        repo: 'https://github.com/DiegoOF07/rust-voxel-raytracer',
        video: 'https://youtu.be/k_zkKDIqTmM',
      },
      {
        name: { es: 'Sistema solar', en: 'Solar system' },
        repo: 'https://github.com/DiegoOF07/rust-solar-system',
        video: 'https://www.youtube.com/watch?v=KpaX5xlLnqM',
      },
    ],
  },
  {
    slug: 'invitado-especial',
    title: { es: 'Invitado especial', en: 'Invitado especial' },
    description: {
      es: 'Juego creado en la Global Game Jam 2026: encontrar al invitado especial y desenmascararlo antes de que sea tarde.',
      en: 'A game made at Global Game Jam 2026: find the special guest and unmask them before it is too late.',
    },
    techs: [
      { name: 'TypeScript', icon: tsLogo },
      { name: 'Vue', icon: vueLogo },
      { name: 'Phaser', icon: phaserLogo },
    ],
    media: {
      type: 'image',
      // Copia local: la URL de la Global Game Jam lleva un token que caduca
      src: invitadoEspecial,
      alt: {
        es: 'Invitado especial: los sospechosos en una rueda de reconocimiento',
        en: 'Invitado especial: the suspects in a lineup',
      },
    },
    links: {
      demo: 'https://invitado-especial-game.netlify.app/',
      repos: [{ label: { es: 'Repo', en: 'Repo' }, url: 'https://github.com/DiegoOF07/invitado-especial-ggj' }],
    },
  },
]

// Nivel al estilo Doom según el orden en que aparecen en la home: E1M1, E1M2…
export const levelOf = (slug: string) => `E1M${featuredProjects.findIndex((p) => p.slug === slug) + 1}`

// Utilidad para la página de detalle
export const getFeaturedProjectBySlug = (slug: string) =>
  featuredProjects.find((p) => p.slug === slug && p.hasDetail)
