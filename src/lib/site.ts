export const SITE_DOMAIN = "QueFiltroLeVa.com";
export const SITE_NAME = "Qué Filtro Le Va";
export const SITE_URL = "https://quefiltroleva.com";
export const SITE_TAGLINE =
  "Buscador de Compatibilidad de Filtros de Agua, Calculadora Anual y Comparativas Amazon";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const LAUNCH_DATE_ISO = "2026-12-24";
export const ITEMS_PER_HUB_PAGE = 24;

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  address: "Lima, Peru",
  email: "info@charlielingan.com",
  domain: SITE_DOMAIN,
  url: SITE_URL,
};

export interface ClusterMeta {
  id: string;
  name: string;
  shortName: string;
  icon: string;
  badge: string;
  accent: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
}

export const CLUSTERS: ClusterMeta[] = [
  {
    id: "filtros-refrigerador",
    name: "Filtros para Frigoríficos y Refrigeradoras",
    shortName: "Frigoríficos OEM",
    icon: "❄️",
    badge: "Samsung HAF-CIN/QIN · LG LT1000P/700P · Bosch UltraClarity · EveryDrop",
    accent: "#0E7C95",
    description:
      "Códigos originales OEM y repuestos compatibles certificados NSF 42/53/401 para neveras americanas y French Door de Samsung, LG, Bosch, Siemens, Whirlpool, GE, Frigidaire, Hisense y Beko.",
    seoTitle: "Filtros de Agua para Frigoríficos y Refrigeradoras (Originales y Compatibles)",
    seoDescription:
      "Identifica el cartucho exacto de tu nevera Samsung, LG, Bosch, Whirlpool, GE o Frigidaire. Comparativas reales entre OEM y compatibles NSF en Amazon.",
  },
  {
    id: "jarras-dispensadores",
    name: "Jarras Filtrantes y Dispensadores",
    shortName: "Jarras y Dispensadores",
    icon: "🫗",
    badge: "Brita Maxtra Pro · Waterdrop Chubby · Philips Micro X-Clean · ZeroWater",
    accent: "#159AB7",
    description:
      "Comparativas de jarras de vidrio borosilicato, dispensadores de gran capacidad para nevera u oficina y cartuchos antical de Brita, Waterdrop, Philips Water, BWT con magnesio y ZeroWater.",
    seoTitle: "Jarras Filtrantes, Dispensadores de Agua y Cartuchos Compatibles",
    seoDescription:
      "Compara Brita Marella, Style, Glass, Flow, Waterdrop Chubby, Philips Micro X-Clean, BWT y ZeroWater por sabor, velocidad, reducción de cal y coste anual.",
  },
  {
    id: "osmosis-inversa",
    name: "Sistemas de Ósmosis Inversa",
    shortName: "Ósmosis Inversa",
    icon: "💧",
    badge: "Waterdrop G3P600/800 · Bluevua Sobremesa · iSpring · APEC · Frizzlife",
    accent: "#0A5F78",
    description:
      "Análisis a fondo de equipos de ósmosis inversa sin tanque (tankless de flujo directo), sobremesa sin obras y sistemas clásicos de 5 a 6 etapas con remineralizador alcalino.",
    seoTitle: "Sistemas de Ósmosis Inversa Domésticos (Tankless, Sobremesa y 5 Etapas)",
    seoDescription:
      "Compara Waterdrop G3P600, G3P800, G2P600, Bluevua RO100ROPOT, iSpring RCC7AK, APEC ROES-50, Frizzlife PD600 y Philips por ratio pureza/rechazo y coste.",
  },
  {
    id: "filtros-grifo-bajo-fregadero",
    name: "Filtros de Grifo y Bajo Fregadero",
    shortName: "Grifo y Bajo Fregadero",
    icon: "🚰",
    badge: "Brita On Tap Pro · Philips X-Guard · Tapp EcoPro · Waterdrop 10UA",
    accent: "#13859E",
    description:
      "Soluciones compactas sin rechazo de agua ni electricidad: filtros directos de rosca para grifo de cocina y ultrafiltración 0.01 micras bajo tarja o fregadero.",
    seoTitle: "Filtros de Agua para Grifo de Cocina y Bajo Fregadero sin Desagüe",
    seoDescription:
      "Guía de compra de Brita On Tap Pro V-MF, Philips X-Guard, Tapp Water EcoPro, PUR Plus, Waterdrop 10UA y Frizzlife MK99 con compatibilidad de roscas.",
  },
  {
    id: "filtros-cafeteras-electrodomesticos",
    name: "Filtros para Cafeteras y Hielo",
    shortName: "Cafeteras y Antical",
    icon: "☕",
    badge: "Philips AquaClean CA6903 · De'Longhi DLSC002 · Jura Claris · Krups",
    accent: "#8C5E3C",
    description:
      "Cartuchos suavizadores antical y descalcificadores líquidos para cafeteras superautomáticas y espresso Philips, Saeco, De'Longhi, Jura, Krups, Melitta, Bosch, Siemens y Sage.",
    seoTitle: "Filtros Antical para Cafeteras Superautomáticas, Espresso y Máquinas de Hielo",
    seoDescription:
      "Encuentra el filtro antical exacto para tu cafetera: AquaClean CA6903, De'Longhi DLSC002, Jura Claris Smart+, Krups F088, Bosch TZ70003 y Sage BES008.",
  },
  {
    id: "filtros-ducha-hogar",
    name: "Filtros de Ducha y Toda la Casa",
    shortName: "Ducha y Toda la Casa",
    icon: "🚿",
    badge: "Philips AWP1775 · Tapp ShowerPro · Aquasana · iSpring Big Blue POE",
    accent: "#2A7B88",
    description:
      "Filtros decloradores KDF para ducha enfocados en piel atópica y cabello, prefiltros autolimpiables de sedimentos, sistemas Big Blue de entrada general y polifosfatos antical.",
    seoTitle: "Filtros de Ducha Anticloro y Sistemas de Filtración para Toda la Casa",
    seoDescription:
      "Analizamos Philips AWP1775, Tapp ShowerPro, Aquasana AQ-4100, Culligan WSH-C125, iSpring WSP-50SL y sistemas POE para proteger tu piel y tuberías.",
  },
  {
    id: "gravedad-portatiles-outdoor",
    name: "Filtros por Gravedad y Portátiles",
    shortName: "Gravedad y Portátiles",
    icon: "🏕️",
    badge: "British Berkefeld · Doulton · Waterdrop King Tank · Sawyer · Grayl",
    accent: "#1B6B63",
    description:
      "Purificadores autónomos de acero inoxidable con velas cerámicas sin conexión a red y filtros portátiles de fibra hueca o prensa purificadora para viajes, trekking y emergencias.",
    seoTitle: "Filtros de Agua por Gravedad (Acero y Cerámica) y Purificadores Portátiles",
    seoDescription:
      "Compara British Berkefeld Doulton, Waterdrop King Tank, LifeStraw Peak, Sawyer Squeeze y Grayl GeoPress para casa sin presión, viajes y emergencias.",
  },
  {
    id: "medidores-accesorios-agua",
    name: "Medidores TDS, Tests y Grifería 3 Vías",
    shortName: "Medidores TDS y Tests",
    icon: "🧪",
    badge: "HM Digital TDS-3 · Xiaomi TDS · Apera pH20 · Tiras 16-en-1 · Grifos 3 Vías",
    accent: "#1C5D7A",
    description:
      "Herramientas de diagnóstico para verificar la eficacia real de tu filtro: medidores digitales de TDS/EC y pH, tiras de dureza y cloro, y grifos de 3 vías para cocinas con ósmosis.",
    seoTitle: "Medidores TDS/pH, Kits de Test de Dureza del Agua y Grifos de 3 Vías",
    seoDescription:
      "Descubre cómo medir la calidad real de tu agua con HM Digital, Xiaomi TDS, Apera pH20, tests de dureza GH/KH y grifos 3 vías para sistemas filtrantes.",
  },
];

export function getClusterById(id: string): ClusterMeta | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
