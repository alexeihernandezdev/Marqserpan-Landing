/**
 * Catálogo inicial a partir del material del negocio (fotos y fichas técnicas de
 * Swedlinghaus, Magister y Fiorini) y de la ficha «Descripción repuestos Maqserpan».
 * Sin precios (constitución, Principio I).
 * Las fotos están en ./images con el nombre <slug>-<n>.jpg, ya en 4:3.
 */

export type CatalogSeedCategory = { name: string; slug: string };

export type CatalogSeedProduct = {
  slug: string;
  name: string;
  /** Marca del fabricante; es la etiqueta y el filtro del catálogo. */
  brand?: string;
  categorySlug: string;
  shortDescription: string;
  description: string;
  isFeatured?: boolean;
  /** Texto alternativo de cada foto, en orden. */
  photos: string[];
};

export const CATALOG_CATEGORIES: CatalogSeedCategory[] = [
  { name: "Rebanadoras", slug: "rebanadoras" },
  { name: "Equipos de panadería", slug: "equipos-de-panaderia" },
  { name: "Equipos de cafetería", slug: "equipos-de-cafeteria" },
  { name: "Envasado", slug: "envasado" },
  { name: "Equipos de cocina", slug: "equipos-de-cocina" },
  // Repuestos: el slug empieza por "repuestos" (ver lib/content/spare-parts.ts).
  { name: "Repuestos para hornos y quemadores", slug: "repuestos-hornos-y-quemadores" },
  { name: "Repuestos de panadería", slug: "repuestos-de-panaderia" },
  { name: "Repuestos para máquinas de café", slug: "repuestos-maquinas-de-cafe" },
];

const VOLTAJE =
  "Pregúntanos por el voltaje: confirmamos la versión adecuada para la instalación eléctrica de tu local.";

// Equipos propios en el almacén de Maqserpan (publicación de Instagram "Maquinaria industrial disponible").
const EN_ALMACEN =
  "Equipo disponible en nuestro almacén para entrega inmediata, con garantía y el respaldo técnico de Maqserpan.";

// Repuestos: la duración es aproximada y depende del uso diario, la limpieza y el mantenimiento.
const DURACION = "Duración aproximada";

export const CATALOG_PRODUCTS: CatalogSeedProduct[] = [
  // ── Rebanadoras Swedlinghaus ────────────────────────────────────────────────
  {
    slug: "rebanadora-swedlinghaus-af250-egr",
    name: "Rebanadora Swedlinghaus AF250 EGR",
    brand: "Swedlinghaus",
    categorySlug: "rebanadoras",
    isFeatured: true,
    shortDescription:
      "Rebanadora por gravedad compacta con cuchilla de 250 mm, ideal para charcuterías con poco espacio. Funciona a 110 V.",
    description: `Cortadora por gravedad de la Serie Pro, diseñada para instalarse en espacios reducidos.

• Cuchilla de 250 mm forjada en acero templado
• Transmisión por correa
• Pomos en plástico
• Voltaje: 110 V / 60 Hz`,
    photos: ["Rebanadora Swedlinghaus AF250 EGR de aluminio con cuchilla de 250 mm"],
  },
  {
    slug: "rebanadora-swedlinghaus-af300-gr-pro",
    name: "Rebanadora Swedlinghaus AF300 GR Pro",
    brand: "Swedlinghaus",
    categorySlug: "rebanadoras",
    isFeatured: true,
    shortDescription:
      "Rebanadora profesional por gravedad con cuchilla de 300 mm en acero 100Cr6 y cortes de 0 a 16 mm de grosor.",
    description: `Cortadora por gravedad profesional de la Serie Pro para el corte diario de embutidos y quesos.

• Cuchilla de 300 mm forjada en acero templado 100Cr6
• Transmisión por correa
• Grosor de corte regulable de 0 a 16 mm
• Controles con protección IP67
• Pomos en plástico o aluminio anodizado`,
    photos: ["Rebanadora Swedlinghaus AF300 GR de la Serie Pro"],
  },
  {
    slug: "rebanadora-swedlinghaus-af350-gr-pro",
    name: "Rebanadora Swedlinghaus AF350 GR Pro",
    brand: "Swedlinghaus",
    categorySlug: "rebanadoras",
    isFeatured: true,
    shortDescription:
      "Rebanadora por gravedad de 350 mm para charcuterías con alto volumen: cuerpo de aluminio anodizado y afilador incorporado.",
    description: `Rebanadora profesional por gravedad, ideal para el corte de embutidos. Cuerpo fundido en aleación de aluminio anodizado.

• Cuchilla de 350 mm forjada en acero templado
• Transmisión por correa y motor de 0,37 kW con protección térmica
• Capacidad de corte: 300 × 260 mm (redondo: 260 mm)
• Grosor de corte de 0 a 16 mm
• Plato porta-producto de 315 × 280 mm con canales que reducen la fricción
• Carro sobre bujes autolubricados y sistema de desbloqueo del plato
• Afilador incorporado
• Peso: 42 kg

Opcionales: cuchilla dentada o teflonada, extractor de cuchilla, plano de apoyo más amplio en acero inoxidable.`,
    photos: ["Rebanadora Swedlinghaus AF350 GR de la Serie Pro"],
  },
  {
    slug: "rebanadora-swedlinghaus-af350-gr-top",
    name: "Rebanadora Swedlinghaus AF350 GR Top",
    brand: "Swedlinghaus",
    categorySlug: "rebanadoras",
    isFeatured: true,
    shortDescription:
      "Rebanadora de la Serie Top con cuchilla italiana RASSPE y cortes de hasta 24 mm. Funciona a 110 V.",
    description: `Cortadora por gravedad de la Serie Top, pensada para supermercados y charcuterías de alto movimiento, con líneas redondeadas y nuevo diseño técnico.

• Cuchilla italiana RASSPE de 350 mm
• Transmisión por correa
• Apertura de corte de 0 a 24 mm
• Pomos y empuñadura en aluminio anodizado
• Controles con protección IP67
• Incluye kit de limpieza
• Voltaje: 110 V / 60 Hz

Accesorio opcional bajo pedido: superficie de apoyo más amplia.`,
    photos: ["Rebanadora Swedlinghaus AF350 GR Top con pomos azules"],
  },

  // ── Envasado Swedlinghaus ───────────────────────────────────────────────────
  {
    slug: "envolvedora-swedlinghaus-disp45",
    name: "Envolvedora con film Swedlinghaus DISP45",
    brand: "Swedlinghaus",
    categorySlug: "envasado",
    shortDescription:
      "Dispensadora termoselladora para envolver bandejas con film de forma rápida e higiénica en charcuterías y carnicerías.",
    description: `Máquina para el envasado rápido e higiénico de alimentos, ideal para supermercados, carnicerías, charcuterías y tiendas de gastronomía.

• Bobina de film de hasta Ø 40 mm
• Corte del film por barra
• Superficie calefactora de 385 × 125 mm para sellar`,
    photos: ["Envolvedora Swedlinghaus DISP45 con bobina de film"],
  },

  // ── Cafeteras Magister ──────────────────────────────────────────────────────
  {
    slug: "cafetera-magister-delta-ms",
    name: "Máquina de café Magister Delta MS",
    brand: "Magister",
    categorySlug: "equipos-de-cafeteria",
    shortDescription:
      "Máquina de espresso semiautomática italiana de 2 o 3 grupos, robusta y sencilla de usar para cafeterías con mucho movimiento.",
    description: `Máquina semiautomática de erogación continua, fabricada en Italia por Magister.

• Carrocería en acero pulido y laterales de poliuretano con chasis de acero
• Bomba volumétrica incorporada
• Dos lanzas de vapor en acero inoxidable con protección antiquemaduras
• Salida de agua caliente en acero inoxidable
• Control de presión de la caldera por presostato
• Llenado automático de la caldera con control de nivel mínimo
• Interruptores antivandálicos iluminados

Versiones:
• 2 grupos: 830 × 535 × 500 mm, 4.500 W, 68 kg
• 3 grupos: 1.070 × 535 × 500 mm, 5.400 W, 88 kg
• Disponible en versión estándar, rebajada y High Group (580 mm de alto)

Opcionales: calientatazas eléctrico, versión de lujo con laterales pulidos a espejo, iluminación LED lateral.

${VOLTAJE}`,
    photos: [
      "Máquina de café Magister Delta MS de 2 grupos",
      "Máquina de café Magister Delta MS de 3 grupos",
      "Detalle del grupo y la lanza de vapor de la Magister Delta MS",
      "Vista lateral de la Magister Delta MS",
    ],
  },
  {
    slug: "cafetera-magister-delta-es",
    name: "Máquina de café Magister Delta ES (electrónica)",
    brand: "Magister",
    categorySlug: "equipos-de-cafeteria",
    shortDescription:
      "Espresso automática de 2 o 3 grupos con dosis programables, pantalla OLED y control electrónico de temperatura.",
    description: `Máquina automática con dosificación volumétrica: cada taza sale igual, la prepare quien la prepare.

• Dosis programables y botoneras de 6 teclas retroiluminadas
• Pantalla OLED: temperatura y nivel de la caldera, horarios de encendido y avisos de mantenimiento
• Control electrónico de la temperatura de la caldera, regulable desde el teclado
• Preinfusión electrónica desactivable
• Agua caliente dosificada por tiempo y mezclador de agua caliente
• Dos lanzas de vapor en acero inoxidable con protección antiquemaduras
• Luces LED en la zona de trabajo
• Fuente conmutada que soporta variaciones de voltaje

Versiones:
• 2 grupos: 830 × 535 × 500 mm, 4.500 W, 68 kg
• 3 grupos: 1.070 × 535 × 500 mm, 5.400 W, 88 kg
• Disponible en versión estándar, rebajada y High Group (580 mm de alto)

Opcionales: calientatazas eléctrico, lanza de vapor termostática EPS para espumar leche, versión de lujo, iluminación LED lateral.

${VOLTAJE}`,
    photos: [
      "Máquina de café Magister Delta ES de 3 grupos con laterales rojos",
      "Máquina de café Magister Delta ES de 3 grupos",
    ],
  },
  {
    slug: "cafetera-magister-k-xx",
    name: "Máquina de café Magister K-XX",
    brand: "Magister",
    categorySlug: "equipos-de-cafeteria",
    shortDescription:
      "Espresso profesional de 2 o 3 grupos en acero inoxidable, con temporizador de extracción y preinfusión.",
    description: `Máquina de espresso de la serie Kappa-XX, con grupos altos (tall cup) de serie para vasos grandes.

• Carrocería en acero inoxidable pulido
• Bomba volumétrica incorporada
• Una lanza de agua caliente y dos lanzas de vapor manuales
• Llenado automático electrónico con protección por falta de agua
• Temporizador de extracción (shot timer) y preinfusor
• Termostato de seguridad en la parte eléctrica

Versiones:
• 2 grupos: 795 × 535 × 500 mm, 4.500 W, 72 kg
• 3 grupos: 1.035 × 535 × 500 mm, caldera de 17 L, 5.400 W, 88 kg

Opcionales: calientatazas, kit de gas, lanzas Cool Touch, adaptador para monodosis, luces LED en la zona de trabajo.

${VOLTAJE}`,
    photos: [
      "Máquina de café Magister K-XX de 2 grupos",
      "Vista trasera de la Magister K-XX",
      "Vista lateral de la Magister K-XX",
    ],
  },
  {
    slug: "cafetera-magister-stilo-ms",
    name: "Máquina de café Magister Stilo MS",
    brand: "Magister",
    categorySlug: "equipos-de-cafeteria",
    shortDescription:
      "Espresso semiautomática de 1 a 4 grupos para empezar o crecer: acero inoxidable o pintada en colores.",
    description: `Línea Stilo de Magister, disponible desde 1 hasta 4 grupos para adaptarse al tamaño de tu negocio.

• Carrocería en acero inoxidable pulido o pintada
• Bomba volumétrica incorporada
• Nivel de agua automático electrónico de serie
• Salida de agua caliente con pulsador
• Termostato de seguridad en la parte eléctrica

Modelos:
• Stilo MS 60 (1 grupo): 415 × 535 × 500 mm, 1.600 W, 47 kg
• Stilo MS 70 (2 grupos compacta): 595 × 535 × 500 mm, caldera de 4,9 L, 2.700 W, 60 kg
• Stilo MS 100 (2 grupos): 795 × 535 × 500 mm, caldera de 11 L, 2.700/4.500 W, 68 kg
• Stilo MS 100 (3 grupos): 1.035 × 535 × 500 mm, caldera de 17 L, 4.500/5.400 W, 83 kg

Opcionales: infusor en el grupo, calientatazas, mezclador de agua caliente, kit de gas (MS 100), versión rebajada para vasos de 135 mm, capuchinador.

${VOLTAJE}`,
    photos: [
      "Máquina de café Magister Stilo MS de 2 grupos",
      "Máquina de café Magister Stilo MS de 1 grupo",
      "Máquina de café Magister Stilo MS de 2 grupos en color rojo",
    ],
  },
  {
    slug: "cafetera-magister-es40",
    name: "Máquina de café Magister ES40",
    brand: "Magister",
    categorySlug: "equipos-de-cafeteria",
    shortDescription:
      "Espresso semiprofesional de 1 grupo, compacta y en colores: para panaderías, oficinas o cafeterías pequeñas.",
    description: `Máquina semiprofesional de 1 grupo, con chasis de acero inoxidable y carrocería pintada en varios colores.

• Grupo Magister con calentamiento termosifónico
• Control electrónico de la temperatura de la caldera, regulable desde el teclado
• Botonera de 5 teclas y manómetro de la caldera de vapor
• Lanzas de agua y vapor en acero inoxidable
• Depósito de agua de 3 L con control de nivel (no requiere toma de agua)
• Versión tall cup para vasos altos
• Medidas: 250 × 430 × 350 mm · Peso: 18 kg
• Potencia: 1.450 W (versión de 115 V: 1.400 W)
• Voltaje: 220/240 V o 115 V monofásico`,
    photos: [
      "Máquina de café Magister ES40 de 1 grupo",
      "Magister ES40 en color negro",
      "Magister ES40 en color turquesa",
      "Magister ES40 en color amarillo",
    ],
  },
  {
    slug: "cafetera-superautomatica-magister-relax-r50",
    name: "Cafetera superautomática Magister Relax R50",
    brand: "Magister",
    categorySlug: "equipos-de-cafeteria",
    shortDescription:
      "Superautomática con pantalla táctil que muele y prepara cada bebida con un toque. Hasta 200 tazas al día.",
    description: `Cafetera superautomática: muele el grano y prepara la bebida al momento, sin necesidad de barista.

• Grupo de 45 mm con dosis variable de 8 a 14 g
• Sistema VARITHERM de calentamiento por inducción: ajusta la temperatura según la receta y reduce el consumo
• 3 contenedores de productos solubles de 1,7 L
• Altura útil para vasos de hasta 135 mm
• Producción de hasta 200 tazas al día
• Conexión a la red de agua
• Potencia: 3.000 W · 230 V, 50/60 Hz
• Medidas: 666 × 422 × 599 mm · Peso: 37,9 kg

Opcional: módulo de leche fresca con refrigerador.`,
    photos: ["Cafetera superautomática Magister Relax R50 con pantalla táctil"],
  },
  {
    slug: "cafetera-superautomatica-magister-relax-r150",
    name: "Cafetera superautomática Magister Relax R150",
    brand: "Magister",
    categorySlug: "equipos-de-cafeteria",
    shortDescription:
      "Superautomática para vasos altos, con salida de agua caliente y producción de 200 a 250 tazas diarias.",
    description: `Cafetera superautomática para negocios con flujo constante de clientes.

• Grupo de 45 mm con dosis variable de 8 a 14 g
• Sistema VARITHERM de calentamiento por inducción
• 3 contenedores de productos solubles de 1,7 L y salida de agua caliente
• Altura útil para vasos de hasta 165 mm
• Producción de 200 a 250 tazas al día
• Conexión a la red de agua
• Potencia: 3.000 W · 220-240 V, 50/60 Hz
• Medidas: 375 × 575 × 610 mm · Peso: 36,5 kg

Opcional: módulo de leche fresca con refrigerador.`,
    photos: ["Cafetera superautomática Magister Relax R150"],
  },
  {
    slug: "cafetera-superautomatica-magister-relax-r200",
    name: "Cafetera superautomática Magister Relax R200",
    brand: "Magister",
    categorySlug: "equipos-de-cafeteria",
    shortDescription:
      "Superautomática con sistema de leche fresca integrado para capuchinos y lattes con un solo toque.",
    description: `Cafetera superautomática con sistema de leche fresca "Flash Heater" integrado.

• Grupo de 45 mm con dosis variable de 8 a 14 g
• 3 contenedores de productos solubles de 1,7 L y salida de agua caliente
• Caldera de 800 cc y bomba rotativa
• Altura útil para vasos de hasta 193 mm
• Más de 120 bebidas al día
• Conexión a la red de agua
• Potencia: 2.860 W · 220-240 V, 50/60 Hz
• Medidas: 375 × 580 × 660 mm · Peso: 50 kg`,
    photos: ["Cafetera superautomática Magister Relax R200 en color negro"],
  },
  {
    slug: "molinos-de-cafe-magister",
    name: "Molinos de café Magister",
    brand: "Magister",
    categorySlug: "equipos-de-cafeteria",
    shortDescription:
      "Molinos profesionales con fresas de 50 a 83 mm: manuales, con temporizador, automáticos o electrónicos.",
    description: `Molinos de café para cafetería y para venta de café molido. Te ayudamos a elegir según cuántas tazas preparas al día.

• Serie MD, fresas de 58 mm: manual, con temporizador o electrónico
• Serie MD, fresas de 64 mm: manual, con temporizador, automático, electrónico o para venta de café molido
• Serie MD, fresas de 83 mm: manual, automático, electrónico o para venta de café molido
• Serie MMD8, fresas de 50 mm: manual, electrónico o electrónico con pantalla
• Serie M11, fresas de 58 mm: electrónico
• Serie M13, fresas de 64 mm con ajuste micrométrico: automático o instantáneo
• Serie M15, fresas de 83 mm: instantáneo

Voltajes: 110 V o 230 V monofásico, y 400 V trifásico en los modelos más grandes. Varios modelos cuentan con certificación ETL.`,
    photos: ["Molino de café Magister de la serie MD con tolva"],
  },

  // ── Hornos Fiorini ──────────────────────────────────────────────────────────
  {
    slug: "horno-rotativo-fiorini-small",
    name: "Horno rotativo Fiorini Small",
    brand: "Fiorini",
    categorySlug: "equipos-de-panaderia",
    shortDescription:
      "Horno rotativo italiano compacto para bandejas de 40 × 60 cm, a gas, gasoil, eléctrico o pellet.",
    description: `Horno rotativo muy versátil, se adapta a los productos y formas de trabajo más distintos. Fácil de manejar incluso por personal sin experiencia, con bajo consumo y larga vida útil.

• Fachada y paneles interiores y exteriores en acero inoxidable
• Campana con extractor en acero inoxidable
• Versión a gas, gasoil o pellet (intercambiador en acero inoxidable refractario) o eléctrica (resistencias blindadas)
• Vaporizador de alta producción con electroválvula temporizada
• Puerta de doble vidrio con empaque de goma
• Panel electromecánico con termostato digital, temporizador de cocción con alarma y temporizador de vapor
• Doble termostato de seguridad

Datos técnicos:
• Medidas: 107 × 156 × 206 cm (247 cm con motores)
• Bandejas de 40 × 60, 45 × 65 cm o 18" × 26", de 10 a 18 niveles
• Eléctrico: 34,5 kW · Gas o gasoil: 40.000 kcal/h
• Peso: 1.000 kg
• Carro de cocción no incluido

Opcionales: panel computarizado "Easy Cooking" o "Easy Touch", variador de velocidad del ventilador (ideal para pastelería), plataforma giratoria.

${VOLTAJE}`,
    photos: ["Horno rotativo Fiorini Small en acero inoxidable"],
  },
  {
    slug: "horno-rotativo-fiorini-mini-rotor",
    name: "Horno rotativo Fiorini Mini Rotor",
    brand: "Fiorini",
    categorySlug: "equipos-de-panaderia",
    shortDescription:
      "Horno rotativo para panaderías medianas: acepta bandejas de 40 × 60 hasta 50 × 70 cm, a gas, gasoil, eléctrico o pellet.",
    description: `Horno rotativo muy versátil, se adapta a los productos y formas de trabajo más distintos. Fácil de manejar incluso por personal sin experiencia, con bajo consumo y larga vida útil.

• Fachada y paneles interiores y exteriores en acero inoxidable
• Campana con extractor en acero inoxidable
• Versión a gas, gasoil o pellet (intercambiador en acero inoxidable refractario) o eléctrica (resistencias blindadas)
• Vaporizador de alta producción con electroválvula temporizada
• Puerta de doble vidrio con empaque de goma
• Panel electromecánico con termostato digital, temporizador de cocción con alarma y temporizador de vapor
• Doble termostato de seguridad

Datos técnicos:
• Medidas: 133 × 188 × 220 cm (261 cm con motores)
• Bandejas de 40 × 60, 45 × 65, 40 × 80, 45 × 75, 50 × 70 cm o 18" × 26", de 10 a 18 niveles
• Eléctrico: 34,5 kW · Gas o gasoil: 45.000 kcal/h
• Peso: 1.400 kg
• Carro de cocción no incluido

Opcionales: panel computarizado "Easy Cooking" o "Easy Touch", variador de velocidad del ventilador (ideal para pastelería), plataforma giratoria.

${VOLTAJE}`,
    photos: ["Horno rotativo Fiorini Mini Rotor en acero inoxidable"],
  },
  {
    slug: "horno-rotativo-fiorini-rotor",
    name: "Horno rotativo Fiorini Rotor",
    brand: "Fiorini",
    categorySlug: "equipos-de-panaderia",
    shortDescription:
      "Horno rotativo de alta producción para bandejas de 60 × 80 cm, a gas, gasoil, eléctrico o pellet.",
    description: `Horno rotativo muy versátil, se adapta a los productos y formas de trabajo más distintos. Fácil de manejar incluso por personal sin experiencia, con bajo consumo y larga vida útil.

• Fachada y paneles interiores y exteriores en acero inoxidable
• Campana con extractor en acero inoxidable
• Versión a gas, gasoil o pellet (intercambiador en acero inoxidable refractario) o eléctrica (resistencias blindadas)
• Vaporizador de alta producción con electroválvula temporizada
• Puerta de doble vidrio con empaque de goma
• Panel electromecánico con termostato digital, temporizador de cocción con alarma y temporizador de vapor
• Doble termostato de seguridad

Datos técnicos:
• Medidas: 143 × 203 × 220 cm (261 cm con motores)
• Bandejas de 60 × 80 cm, de 10 a 18 niveles
• Eléctrico: 45,9 kW · Gas o gasoil: 60.000 kcal/h
• Peso: 1.600 kg
• Carro de cocción no incluido

Opcionales: panel computarizado "Easy Cooking" o "Easy Touch", variador de velocidad del ventilador (ideal para pastelería), plataforma giratoria.

${VOLTAJE}`,
    photos: ["Horno rotativo Fiorini Rotor de dos puertas en acero inoxidable"],
  },
  {
    slug: "horno-rotativo-fiorini-rotor-fr",
    name: "Horno rotativo Fiorini Rotor FR",
    brand: "Fiorini",
    categorySlug: "equipos-de-panaderia",
    shortDescription:
      "Horno rotativo para bandejas de 60 × 80 cm con el quemador al frente: queda libre por 3 lados, ideal para espacios estrechos.",
    description: `El Rotor FR lleva el intercambiador de calor en la parte frontal, así que deja libres tres lados del horno y se acomoda en obradores con poco espacio. Su sistema de recirculación de aire ahorra energía y cocina de forma pareja pan y pastelería.

• Fachada y paneles interiores y exteriores en acero inoxidable
• Campana con extractor en acero inoxidable
• Versión a gas o gasoil (intercambiador en acero inoxidable refractario) o eléctrica (resistencias blindadas), todo en la parte frontal
• Vaporizador de alta producción con electroválvula temporizada
• Puerta de doble vidrio con empaque de goma
• Panel electromecánico con termostato digital, temporizador de cocción con alarma y temporizador de vapor
• Doble termostato de seguridad
• Carro con plataforma inferior o gancho superior

Datos técnicos:
• Medidas: 170 × 151 × 230 cm (274 cm con motores)
• Bandejas de 60 × 80 cm, de 11 a 20 niveles
• Eléctrico: 52,2 kW · Gas o gasoil: 60.000 kcal/h
• Peso: 1.700 kg
• Carro de cocción no incluido

Opcionales: panel computarizado "Easy Cooking" o "Easy Touch", variador de velocidad del ventilador (ideal para pastelería).

${VOLTAJE}`,
    photos: ["Horno rotativo Fiorini Rotor FR en acero inoxidable"],
  },

  // ── Equipos propios en almacén ──────────────────────────────────────────────
  {
    slug: "batidora-planetaria-20-litros",
    name: "Batidora planetaria de 20 litros",
    brand: "Maqserpan",
    categorySlug: "equipos-de-panaderia",
    shortDescription:
      "Batidora de 20 L con parada de emergencia e implementos en acero inoxidable. Disponible para entrega inmediata.",
    description: `Batidora planetaria para panaderías y pastelerías que necesitan un equipo confiable para el trabajo diario.

• Capacidad del bol: 20 litros, en acero inoxidable
• Implementos en acero inoxidable
• Rejilla de protección sobre el bol
• Botón de parada de emergencia

${EN_ALMACEN}

${VOLTAJE}`,
    photos: ["Batidora planetaria de 20 litros con bol y rejilla de acero inoxidable"],
  },
  {
    slug: "picadora-de-masa-36-porciones",
    name: "Picadora de masa (36 tacos)",
    brand: "Maqserpan",
    categorySlug: "equipos-de-panaderia",
    shortDescription:
      "Divisora manual que corta la masa en 36 tacos iguales de una sola vez. Disponible para entrega inmediata.",
    description: `Divisora de masa manual: colocas la masa en la cuba, bajas la tapa y con la palanca la corta en 36 porciones del mismo peso. Ahorra tiempo de pesado y deja el pan parejo.

• Divide en 36 tacos de masa por ciclo
• Accionamiento manual por palanca, no necesita conexión eléctrica
• Estructura pintada en blanco

${EN_ALMACEN}`,
    photos: [
      "Picadora de masa de 36 tacos con palanca de accionamiento",
      "Picadora de masa vista de tres cuartos",
      "Picadora de masa con la tapa abierta mostrando la cuba",
      "Picadora de masa vista de frente",
    ],
  },
  {
    slug: "laminadora-de-masa-tipo-gaviota",
    name: "Laminadora de masa tipo gaviota",
    brand: "Maqserpan",
    categorySlug: "equipos-de-panaderia",
    shortDescription:
      "Laminadora de pie con mesas plegables, ideal para hojaldre y masas laminadas. Disponible para entrega inmediata.",
    description: `Laminadora de masa de pie, tipo gaviota, para estirar masas de forma pareja y rápida. Ideal para hojaldre, croissant y masas laminadas.

• Mesas laterales con banda transportadora que se pliegan para ahorrar espacio
• Rodillos de grosor regulable
• Base sobre ruedas

${EN_ALMACEN}

${VOLTAJE}`,
    photos: [
      "Laminadora de masa tipo gaviota con las mesas extendidas",
      "Laminadora de masa tipo gaviota vista lateral",
    ],
  },
  {
    slug: "rebanadora-de-pan-de-sandwich-42-cortes",
    name: "Rebanadora de pan de sándwich (42 cortes)",
    brand: "Maqserpan",
    categorySlug: "equipos-de-panaderia",
    shortDescription:
      "Rebanadora de pan con 42 cuchillas: corta el pan de sándwich en rebanadas iguales. Disponible para entrega inmediata.",
    description: `Rebanadora de pan de pie para panaderías que venden pan de sándwich rebanado.

• 42 cortes por pasada, rebanadas del mismo grosor
• Bandeja recogemigas con asa
• Base sobre ruedas

${EN_ALMACEN}

${VOLTAJE}`,
    photos: [
      "Rebanadora de pan de sándwich de 42 cortes vista de frente",
      "Rebanadora de pan de sándwich de 42 cortes vista de tres cuartos",
      "Rebanadora de pan de sándwich con base de ruedas",
      "Rebanadora de pan de sándwich vista lateral",
    ],
  },
  {
    slug: "cafetera-magister-stilo-1-grupo",
    name: "Máquina de café Magister Stilo 1 grupo",
    brand: "Magister",
    categorySlug: "equipos-de-cafeteria",
    shortDescription:
      "Espresso profesional italiana de 1 grupo, compacta para panaderías y cafeterías pequeñas. Disponible para entrega inmediata.",
    description: `Máquina de espresso Magister de la línea Stilo, en versión de 1 grupo: ocupa poco espacio en la barra y rinde como una profesional.

• 1 grupo de erogación
• Lanza de vapor en acero inoxidable
• Carrocería en acero inoxidable con laterales negros
• Bomba volumétrica incorporada

${EN_ALMACEN}

${VOLTAJE}`,
    photos: [
      "Máquina de café Magister Stilo de 1 grupo vista de frente",
      "Máquina de café Magister Stilo de 1 grupo vista lateral",
      "Máquina de café Magister Stilo de 1 grupo con lanza de vapor",
    ],
  },
  {
    slug: "plancha-vitroceramica-unox-spidocook",
    name: "Plancha vitrocerámica Unox SpidoCook tipo budare",
    brand: "Unox",
    categorySlug: "equipos-de-cocina",
    shortDescription:
      "Plancha lisa de vitrocerámica tipo budare para arepas, cachapas y sándwiches. Disponible para entrega inmediata.",
    description: `Plancha de superficie lisa en vitrocerámica de la línea SpidoCook de Unox. Funciona como un budare: calienta rápido, se limpia fácil y cocina parejo.

• Superficie de cocción en vitrocerámica
• Estructura en acero inoxidable con bordes protectores
• Control de temperatura por perilla

${EN_ALMACEN}

${VOLTAJE}`,
    photos: [
      "Plancha vitrocerámica Unox SpidoCook tipo budare",
      "Plancha vitrocerámica SpidoCook vista de frente",
      "Superficie de vitrocerámica de la plancha SpidoCook",
      "Plancha vitrocerámica SpidoCook vista baja",
    ],
  },
  {
    slug: "plancha-de-contacto-vitroceramica-unox-spidocook",
    name: "Plancha de contacto vitrocerámica Unox SpidoCook",
    brand: "Unox",
    categorySlug: "equipos-de-cocina",
    shortDescription:
      "Plancha con tapa estriada y base de vitrocerámica para paninis, sándwiches y arepas. Disponible para entrega inmediata.",
    description: `Plancha de contacto de la línea SpidoCook de Unox: cocina por arriba y por abajo a la vez, ideal para sándwiches, paninis y arepas rellenas.

• Placa inferior lisa en vitrocerámica
• Tapa superior estriada que marca el pan
• Asa para abrir y cerrar la tapa
• Control de temperatura por perilla

${EN_ALMACEN}

${VOLTAJE}`,
    photos: [
      "Plancha de contacto Unox SpidoCook con la tapa abierta",
      "Plancha de contacto SpidoCook con placa estriada",
      "Plancha de contacto SpidoCook vista de frente",
    ],
  },
  {
    slug: "rallador-de-queso-gimac",
    name: "Rallador de queso Gimac",
    brand: "Gimac",
    categorySlug: "equipos-de-cocina",
    shortDescription:
      "Rallador eléctrico italiano para queso duro, con bol colector de acero inoxidable. Disponible para entrega inmediata.",
    description: `Rallador de queso eléctrico de la marca italiana Gimac, para charcuterías, panaderías y cocinas que rallan queso a diario.

• Cuerpo de aluminio y acero inoxidable
• Tolva con empujador de palanca
• Bol colector de acero inoxidable

${EN_ALMACEN}

${VOLTAJE}`,
    photos: [
      "Rallador de queso eléctrico Gimac con bol de acero inoxidable",
      "Rallador de queso Gimac con empujador de palanca",
    ],
  },
  {
    slug: "rebanadora-de-embutidos-senzani",
    name: "Rebanadora de embutidos Senzani",
    brand: "Senzani",
    categorySlug: "rebanadoras",
    shortDescription:
      "Rebanadora italiana por gravedad para embutidos y quesos, en aluminio con grosor regulable. Disponible para entrega inmediata.",
    description: `Rebanadora por gravedad de la marca italiana Senzani, para el corte diario de embutidos y quesos en charcuterías y supermercados.

• Cuerpo en aleación de aluminio
• Plato porta-producto inclinado con empujador
• Perilla para regular el grosor de corte
• Afilador incorporado

${EN_ALMACEN}

${VOLTAJE}`,
    photos: [
      "Rebanadora de embutidos Senzani vista lateral",
      "Rebanadora Senzani con plato porta-producto",
      "Rebanadora Senzani vista de la cuchilla",
      "Rebanadora de embutidos Senzani vista de tres cuartos",
    ],
  },

  // ── Repuestos para hornos y quemadores ──────────────────────────────────────
  {
    slug: "bomba-de-gasoil-suntec",
    name: "Bomba de gasoil Suntec (giro derecho o izquierdo)",
    brand: "Suntec",
    categorySlug: "repuestos-hornos-y-quemadores",
    shortDescription:
      "Bomba de gasoil europea con electroválvula para quemadores de hornos de panadería. Disponible en giro derecho y giro izquierdo.",
    description: `Lleva el gasoil a presión hasta la boquilla del quemador en hornos industriales de panadería.

• Origen: europea, fabricada en Francia (Suntec)
• Cuerpo metálico con electroválvula incorporada y eje de acero
• Norma DIN 5S001
• Presión de trabajo de 7 a 25 bar; retorno (by-pass) de 2 bar máx.
• Disponible en giro derecho y giro izquierdo: elige el mismo sentido de giro del motor de tu quemador

${DURACION}: varios años de servicio si el gasoil llega limpio y el filtro se cambia a tiempo.`,
    photos: [
      "Bomba de gasoil Suntec de giro derecho vista de frente",
      "Bomba de gasoil Suntec de giro izquierdo vista de frente",
      "Bomba de gasoil Suntec vista lateral con el eje",
      "Bomba de gasoil Suntec vista posterior con el acople del eje",
    ],
  },
  {
    slug: "controlador-de-llama-danfoss-bho-72-10",
    name: "Controlador de llama Danfoss BHO 72.10",
    brand: "Danfoss",
    categorySlug: "repuestos-hornos-y-quemadores",
    shortDescription:
      "Control de encendido para quemadores de gasoil: apaga el quemador si no detecta llama. 230 V, N.º 057H6102.",
    description: `Controla el encendido del quemador de gasoil y lo apaga si no detecta llama, para evitar la acumulación de combustible.

• Origen: marca europea (Danfoss, Dinamarca)
• Modelo BHO 72.10, N.º 057H6102
• Carcasa plástica de alta resistencia con base de conexión
• 230 V AC, 50/60 Hz
• Tiempo de seguridad máx. 10 s

${DURACION}: varios años; se acorta con humedad, polvo o variaciones de voltaje.`,
    photos: [
      "Controlador de llama Danfoss BHO 72.10 con su base de conexión",
      "Base de conexión del controlador de llama Danfoss",
    ],
  },
  {
    slug: "caja-de-seguridad-honeywell-s89f",
    name: "Caja de seguridad Honeywell (Resideo) S89F para quemadores a gas",
    brand: "Honeywell",
    categorySlug: "repuestos-hornos-y-quemadores",
    shortDescription:
      "Control de encendido y detección de llama para quemadores a gas; bloquea el sistema si hay falla. 24 V, certificación CSA / UL.",
    description: `Gestiona el encendido y la detección de llama en quemadores a gas; si hay falla, bloquea el sistema por seguridad.

• Origen: americana (Honeywell Home / Resideo, EE. UU.), fabricada en México
• Carcasa plástica con terminales metálicos
• 24 V, 60 Hz, 0,2 A
• Encendido de 120 V (1,5 A máx.); válvulas de 24 V (2 A máx.)
• Un solo intento de encendido; prepurga de 34 s
• Certificación CSA / UL

${DURACION}: varios años. No debe mojarse: si se moja hay que reemplazarla.`,
    photos: ["Caja de seguridad Resideo S89F para quemadores a gas"],
  },
  {
    slug: "centralina-brahma-cm11-horno-a-gas",
    name: "Centralina Brahma CM11 para horno a gas (Salva / Gashor)",
    brand: "Brahma",
    categorySlug: "repuestos-hornos-y-quemadores",
    shortDescription:
      "Centralita italiana de encendido y control de llama para hornos a gas Salva y Gashor. 230 V, 7 VA.",
    description: `Centralita de encendido y control de llama para hornos a gas de marcas como Salva y Gashor.

• Origen: italiana (Brahma, Italia)
• Carcasa plástica negra con regleta de conexión
• Código 20080005
• 230 V, 50/60 Hz, 7 VA
• Tiempo de espera 1,5 s; tiempo de seguridad 10 s
• RoHS

${DURACION}: varios años con voltaje estable.`,
    photos: [
      "Centralina Brahma CM11 con su etiqueta de datos técnicos",
      "Centralina Brahma CM11 con la regleta de conexión",
    ],
  },
  {
    slug: "turbina-para-quemador-de-horno-industrial",
    name: "Turbina para quemador de horno industrial",
    categorySlug: "repuestos-hornos-y-quemadores",
    shortDescription:
      "Turbina tipo jaula de ardilla en acero galvanizado: mueve el aire que el quemador necesita para una buena combustión.",
    description: `Mueve el aire que necesita el quemador para hacer una buena combustión.

• Chapa de acero galvanizado
• Tipo jaula de ardilla

${DURACION}: años si se mantiene limpia y balanceada; cuando vibra o hace ruido conviene reemplazarla.`,
    photos: ["Turbina tipo jaula de ardilla para quemador de horno"],
  },
  {
    slug: "lampara-para-hornos-220v-40w",
    name: "Lámpara para hornos 220 V / 40 W",
    categorySlug: "repuestos-hornos-y-quemadores",
    shortDescription:
      "Bombillo de alta resistencia con protector de cristal templado apto para 350 °C. El cristal también se vende por separado.",
    description: `Ilumina la cámara del horno para revisar la cocción sin abrir la puerta.

• Bombillo de alta resistencia de 220 V y 40 W
• Protector de cristal templado apto para 350 °C
• El protector de vidrio se vende también por separado

${DURACION}: el bombillo, alrededor de 1.000 horas de encendido; el cristal dura años si no recibe golpes.`,
    photos: [
      "Lámpara para horno de 220 V y 40 W con su protector de cristal",
      "Lámpara para horno vista lateral con la base de conexión",
      "Protector de cristal templado para lámpara de horno",
      "Protector de cristal templado visto de frente",
    ],
  },

  // ── Repuestos de panadería ──────────────────────────────────────────────────
  {
    slug: "lonas-italianas-para-formadora-de-pan",
    name: "Lonas italianas para formadora de pan",
    categorySlug: "repuestos-de-panaderia",
    shortDescription:
      "Lonas de fieltro italiano que no se pegan a la masa, en 10 medidas desde 22 × 50 hasta 69 × 50 cm.",
    description: `Banda o tapete de las formadoras de pan: enrolla y da forma a la masa.

• Origen: italianas
• Fieltro de fibra color crema que no se pega a la masa
• Medidas disponibles (cm): 22 × 50 · 24 × 50 · 26 × 50 · 30 × 46 · 30 × 50 · 32 × 50 · 56 × 50 · 65 × 60 · 69 × 46 · 69 × 50

¿Tu formadora usa otra medida? Escríbenos y la conseguimos.

${DURACION}: de 6 a 12 meses según la producción diaria y la limpieza.`,
    photos: [
      "Lona italiana para formadora de 22 × 50 cm",
      "Lona italiana para formadora de 24 × 50 cm",
      "Lona italiana para formadora de 26 × 50 cm",
      "Lona italiana para formadora de 30 × 46 cm",
      "Lona italiana para formadora de 30 × 50 cm",
      "Lona italiana para formadora de 32 × 50 cm",
      "Lona italiana para formadora de 56 × 50 cm",
      "Rollos de lona italiana de 65 × 60 cm",
      "Lona italiana para formadora de 69 × 46 cm",
      "Rollo de lona italiana de 69 × 50 cm",
    ],
  },
  {
    slug: "goma-italiana-para-rodillos-de-formadora",
    name: "Goma italiana para rodillos de formadora",
    categorySlug: "repuestos-de-panaderia",
    shortDescription:
      "Goma acanalada 100 % italiana que recubre los rodillos de madera de la formadora para agarrar la masa sin romperla.",
    description: `Recubre los rodillos de madera de la formadora para que agarren la masa sin romperla.

• Origen: 100 % italiana
• Goma blanca acanalada con refuerzo de tela

${DURACION}: de 1 a 2 años en uso normal.`,
    photos: [
      "Rollo de goma italiana acanalada para rodillos de formadora",
      "Goma italiana para rodillos con la cara acanalada a la vista",
      "Rollo de goma italiana para formadora de pan",
    ],
  },
  {
    slug: "cuchillas-americanas-para-rebanadora-de-pan",
    name: "Cuchillas americanas para rebanadora de pan",
    categorySlug: "repuestos-de-panaderia",
    shortDescription:
      "Cuchillas de acero con filo ondulado para cortar el pan de molde en rebanadas parejas en rebanadoras industriales.",
    description: `Cortan el pan de molde en rebanadas parejas en rebanadoras industriales.

• Origen: americanas
• Acero con filo ondulado
• Agujero de fijación en cada extremo

${DURACION}: de 6 a 12 meses según el volumen de corte; cámbielas cuando el pan se rompa o salga con migas.`,
    photos: [
      "Cuchillas americanas de filo ondulado para rebanadora de pan",
      "Cuchillas para rebanadora de pan con agujero de fijación",
    ],
  },
  {
    slug: "gancho-para-batidora-industrial",
    name: "Gancho para batidora industrial",
    categorySlug: "repuestos-de-panaderia",
    shortDescription:
      "Gancho de acero cromado para amasar masas duras y medias (pan, pizza) en batidoras planetarias.",
    description: `Amasa masas duras y medias, como las de pan y pizza, en batidoras planetarias.

• Acero con acabado cromado
• Pieza de acople maciza

${DURACION}: muchos años si no se golpea ni se dobla.`,
    photos: [
      "Gancho cromado para batidora industrial visto de frente",
      "Gancho cromado para batidora industrial vista lateral",
    ],
  },
  {
    slug: "paleta-para-batidora-industrial",
    name: "Paleta para batidora industrial",
    categorySlug: "repuestos-de-panaderia",
    shortDescription:
      "Paleta de metal fundido de una sola pieza para mezclar masas blandas, cremas, rellenos y batidos de pastelería.",
    description: `Mezcla masas blandas, cremas, rellenos y batidos de pastelería.

• Metal fundido de una sola pieza

${DURACION}: muchos años con buen uso y limpieza.`,
    photos: ["Paleta de metal fundido para batidora industrial", "Paleta para batidora industrial vista de frente"],
  },
  {
    slug: "forros-para-carros-porta-bandejas",
    name: "Forros para carros porta bandejas",
    categorySlug: "repuestos-de-panaderia",
    shortDescription:
      "Forros de tela tipo jean hechos a la medida del carro: protegen el pan del polvo, insectos y corrientes de aire.",
    description: `Cubren el carro porta bandejas para proteger el pan del polvo, los insectos y las corrientes de aire durante el reposo y el traslado.

• Tela tipo jean (mezclilla) resistente
• Confeccionados a la medida de tu carro
• Se pueden lavar

${DURACION}: de 1 a 2 años.`,
    photos: [
      "Carro porta bandejas cubierto con forro de tela tipo jean",
      "Forro de tela tipo jean abierto sobre un carro porta bandejas",
      "Forro tipo jean sobre un carro junto a un horno rotativo",
      "Carro porta bandejas forrado en el taller",
      "Forro tipo jean abierto sobre un carro de bandejas de acero",
      "Forros de tela tipo jean doblados listos para entregar",
    ],
  },
  {
    slug: "ruedas-3-pulgadas-con-base-giratoria",
    name: 'Ruedas de 3" con base giratoria',
    categorySlug: "repuestos-de-panaderia",
    shortDescription:
      "Ruedas de poliuretano de 3 pulgadas con base giratoria para carros, mesas y equipos móviles. No marcan el piso.",
    description: `Para carros porta bandejas, mesas y equipos móviles de panadería.

• Rueda de poliuretano naranja con centro plástico
• Horquilla y base de acero pintado en negro, con rodamiento de bolas
• 3 pulgadas (aprox. 7,5 cm) de diámetro
• Base de 4 agujeros

${DURACION}: varios años; el poliuretano no marca el piso.`,
    photos: [
      "Par de ruedas de 3 pulgadas de poliuretano naranja con base giratoria",
      "Ruedas de 3 pulgadas con base giratoria de 4 agujeros",
    ],
  },
  {
    slug: "ruedas-4-pulgadas-con-base-giratoria",
    name: 'Ruedas de 4" con base giratoria en acero inoxidable',
    categorySlug: "repuestos-de-panaderia",
    shortDescription:
      "Ruedas italianas de 4 pulgadas con base de acero inoxidable, para carros que soportan peso y entran al horno.",
    description: `Para carros porta bandejas y equipos que soportan peso y entran al horno o a zonas húmedas.

• Origen: italianas (Made in Italy)
• Horquilla y base de acero inoxidable con rodamiento de bolas
• Rueda negra de alta resistencia
• 4 pulgadas (aprox. 10 cm) de diámetro
• Base de 4 agujeros

${DURACION}: muchos años; el acero inoxidable no se oxida.`,
    photos: [
      "Rueda de 4 pulgadas con base giratoria de acero inoxidable",
      "Rueda de 4 pulgadas de acero inoxidable vista lateral",
    ],
  },
  {
    slug: "guantes-para-hornero",
    name: 'Guantes para hornero (18" y 23")',
    categorySlug: "repuestos-de-panaderia",
    shortDescription:
      "Guantes largos de cuero tipo carnaza resistentes al calor, para meter y sacar bandejas y carros del horno sin quemarse.",
    description: `Para meter y sacar bandejas y carros del horno sin quemarse.

• Cuero tipo carnaza resistente al calor, con ribete en la manga
• Medida de 18 pulgadas (aprox. 46 cm): protege hasta el antebrazo
• Medida de 23 pulgadas (aprox. 58 cm): protege casi el brazo completo

${DURACION}: de 6 a 12 meses en uso diario; cámbielos si el cuero se endurece o se rompe.`,
    photos: [
      "Guantes para hornero de 23 pulgadas puestos hasta el brazo",
      "Guantes para hornero de 23 pulgadas en uso",
      "Guantes para hornero de 18 pulgadas puestos hasta el antebrazo",
      "Guantes para hornero de 18 pulgadas en uso",
    ],
  },

  // ── Repuestos para máquinas de café ─────────────────────────────────────────
  {
    slug: "bomba-de-agua-magister-fluid-o-tech",
    name: "Bomba de agua Magister (Fluid-o-Tech)",
    brand: "Fluid-o-Tech",
    categorySlug: "repuestos-maquinas-de-cafe",
    shortDescription:
      "Bomba italiana de bronce que da la presión de agua para preparar el espresso. Componente certificado NSF.",
    description: `Da la presión de agua necesaria para preparar el espresso.

• Origen: italiana (Fluid-o-Tech, Italia)
• Cuerpo de bronce
• Componente certificado NSF

${DURACION}: varios años si se usa agua filtrada o ablandada.`,
    photos: ["Bomba de agua de bronce Magister fabricada por Fluid-o-Tech"],
  },
  {
    slug: "centralina-gicar-nrl30-1e-2c-f",
    name: "Centralina Gicar NRL30/1E-2C/F",
    brand: "Gicar",
    categorySlug: "repuestos-maquinas-de-cafe",
    shortDescription: "Centralina italiana que controla el nivel de agua de la caldera de la máquina de café. 230 V AC.",
    description: `Controla el nivel de agua de la caldera de la máquina de café.

• Origen: italiana (Gicar)
• Código 9.1.40.71G
• 230 V AC ± 15 %, 50/60 Hz, 1,5 VA máx.
• Trabaja de −20 a 70 °C

${DURACION}: varios años con voltaje estable.`,
    photos: ["Centralina Gicar NRL30/1E-2C/F para máquina de café"],
  },
  {
    slug: "fresas-para-molino-de-cafe",
    name: "Cuchillas (fresas) para molino de café",
    brand: "Nuova Ricambi",
    categorySlug: "repuestos-maquinas-de-cafe",
    shortDescription:
      "Fresas italianas de acero templado que muelen el grano de café al punto que necesita el espresso.",
    description: `Muelen el grano de café al punto que necesita el espresso.

• Origen: italianas (Nuova Ricambi)
• Acero templado

${DURACION}: según los kilos molidos; se cambian cuando la molienda pierde uniformidad.`,
    photos: ["Fresa de acero templado Nuova Ricambi para molino de café"],
  },
  {
    slug: "electrovalvula-para-maquina-de-cafe",
    name: "Electroválvula para máquina de café (bobina ZA10XET)",
    categorySlug: "repuestos-maquinas-de-cafe",
    shortDescription:
      "Electroválvula de latón con bobina sellada que abre y cierra el paso de agua hacia el grupo o la caldera.",
    description: `Abre y cierra el paso de agua hacia el grupo o la caldera.

• Cuerpo de latón y bobina sellada ZA10XET
• 220–230 V a 50 Hz / 208–240 V a 60 Hz
• Trabajo continuo (ED 100 %), clase F
• Certificaciones CE y UL

${DURACION}: varios años; la cal es su principal enemigo.`,
    photos: ["Electroválvula de latón con bobina ZA10XET"],
  },
  {
    slug: "empacadura-para-resistencia-de-caldera",
    name: "Empacadura para resistencia de caldera",
    categorySlug: "repuestos-maquinas-de-cafe",
    shortDescription: "Empacadura libre de asbesto que sella la unión de la resistencia con la caldera para evitar fugas.",
    description: `Sella la unión de la resistencia con la caldera para evitar fugas.

• Fibra libre de asbesto

${DURACION}: se recomienda colocar una nueva cada vez que se desmonta la resistencia.`,
    photos: ["Empacaduras libres de asbesto para resistencia de caldera"],
  },
  {
    slug: "filtro-ciego-para-maquina-de-cafe",
    name: "Filtro ciego para máquina de café",
    categorySlug: "repuestos-maquinas-de-cafe",
    shortDescription: "Filtro de acero inoxidable sin perforaciones para hacer el retrolavado y limpiar el grupo.",
    description: `Se coloca en el portafiltro para hacer el retrolavado y limpiar el grupo.

• Acero inoxidable, sin perforaciones

${DURACION}: muchos años.`,
    photos: ["Filtros ciegos de acero inoxidable para máquina de café"],
  },
  {
    slug: "filtro-de-ducha-para-maquina-de-cafe",
    name: "Filtro de ducha para máquina de café",
    categorySlug: "repuestos-maquinas-de-cafe",
    shortDescription: "Ducha de acero inoxidable microperforado que reparte el agua de forma pareja sobre el café molido.",
    description: `Reparte el agua de forma pareja sobre el café molido.

• Acero inoxidable microperforado

${DURACION}: de 6 a 12 meses; cámbielo antes si se tapa o se deforma.`,
    photos: ["Filtro de ducha de acero inoxidable microperforado"],
  },
  {
    slug: "goma-para-grupo-de-maquina-de-cafe",
    name: "Goma para grupo de máquina de café",
    categorySlug: "repuestos-maquinas-de-cafe",
    shortDescription: "Goma resistente a la temperatura que sella el portafiltro contra el grupo para que no se escape agua.",
    description: `Sella el portafiltro contra el grupo para que no se escape agua al preparar el café.

• Goma (caucho) resistente a la temperatura

${DURACION}: de 6 a 12 meses según el uso; cámbiela si gotea por los lados.`,
    photos: ["Gomas para grupo de máquina de café"],
  },
  {
    slug: "portafiltro-manilla-porta-cafe",
    name: "Manilla porta café (portafiltro)",
    categorySlug: "repuestos-maquinas-de-cafe",
    shortDescription:
      "Portafiltro cromado con mango plástico y filtro de acero inoxidable, con salida sencilla o doble.",
    description: `Sostiene el café molido y se engancha en el grupo de la máquina.

• Cuerpo metálico cromado y mango plástico
• Filtro de acero inoxidable
• Salida sencilla o doble

${DURACION}: muchos años.`,
    photos: ["Manilla porta café cromada con mango negro y salida doble"],
  },
  {
    slug: "presostato-para-maquina-de-cafe",
    name: "Presostato para máquina de café",
    categorySlug: "repuestos-maquinas-de-cafe",
    shortDescription:
      "Presostato de latón que mantiene la presión de la caldera encendiendo y apagando la resistencia.",
    description: `Mantiene la presión de la caldera: apaga y enciende la resistencia según la presión.

• Cuerpo de latón con membrana

${DURACION}: varios años; la cal acorta su vida.`,
    photos: ["Presostato de latón para caldera de máquina de café"],
  },
  {
    slug: "resistencia-para-caldera-de-maquina-de-cafe",
    name: "Resistencia para caldera de máquina de café",
    categorySlug: "repuestos-maquinas-de-cafe",
    shortDescription: "Resistencia de tubos de cobre con brida de bronce que calienta el agua de la caldera.",
    description: `Calienta el agua de la caldera.

• Tubos de cobre con brida de bronce

${DURACION}: varios años; dura más con agua ablandada y si nunca trabaja sin agua.`,
    photos: ["Resistencias de cobre con brida de bronce para caldera"],
  },
  {
    slug: "interruptores-para-maquina-de-cafe",
    name: "Interruptores (suiches) para máquina de café",
    categorySlug: "repuestos-maquinas-de-cafe",
    shortDescription:
      "Interruptores con o sin luz piloto para el panel de la máquina: encendido, start, café, agua y vapor.",
    description: `Encendido y mandos del panel de la máquina de café.

• Plástico, con o sin luz piloto
• Varios modelos: encendido, start, café, agua y vapor

${DURACION}: varios años.`,
    photos: ["Interruptores de panel para máquina de café con y sin luz piloto"],
  },
  {
    slug: "tubo-de-vapor-para-maquina-de-cafe",
    name: "Tubo de vapor para máquina de café",
    categorySlug: "repuestos-maquinas-de-cafe",
    shortDescription: "Lanza de vapor de acero cromado con protector de goma para calentar y espumar la leche.",
    description: `Calienta y espuma la leche.

• Acero cromado con protector de goma

${DURACION}: muchos años si se purga y limpia después de cada uso.`,
    photos: ["Tubo de vapor cromado con protector de goma"],
  },
  {
    slug: "valvula-de-laton-para-maquina-de-cafe",
    name: "Válvula de latón para máquina de café",
    categorySlug: "repuestos-maquinas-de-cafe",
    shortDescription: "Válvula de latón para la conexión y el control del paso de agua o vapor en la máquina de café.",
    description: `Conexión y control del paso de agua o vapor en la máquina de café.

• Latón

${DURACION}: varios años.`,
    photos: ["Válvulas de latón para máquina de café"],
  },
];
