// Project data with unique themes for each development

// NIUA imports
import niuaHero from "@/assets/projects/niua-hero.jpg";
import niuaBuilding from "@/assets/projects/niua-building.jpg";
import niuaLogo from "@/assets/projects/niua-logo.png";
import niuaPatio1 from "@/assets/projects/niua-patio-1.jpg";
import niuaPatio2 from "@/assets/projects/niua-patio-2.jpg";

// ÚNICO PRIVÉE imports
import unicoPriveeHero from "@/assets/projects/unico-privee-hero.jpg";
import unicoPriveeLogo from "@/assets/projects/unico-privee-logo.png";
import unicoPriveeBuilding from "@/assets/projects/unico-privee-building.jpg";
import unicoPriveeKids from "@/assets/projects/unico-privee-kids.jpg";
import unicoPriveeInterior from "@/assets/projects/unico-privee-interior.jpg";

// BÉLGICA imports
import belgicaHero from "@/assets/projects/belgica-hero.jpg";
import belgicaBuilding from "@/assets/projects/belgica-building.jpg";
import belgicaGarden from "@/assets/projects/belgica-garden.jpg";
import belgicaInterior from "@/assets/projects/belgica-interior.jpg";

// CHAPULTEPEC/RAKENNUS imports
import chapultepecHero from "@/assets/projects/chapultepec-hero.jpg";
import chapultepecLogo from "@/assets/projects/chapultepec-logo.png";
import chapultepecBuilding1 from "@/assets/projects/chapultepec-building-1.jpg";
import chapultepecBuilding2 from "@/assets/projects/chapultepec-building-2.jpg";
import chapultepecAmenities from "@/assets/projects/chapultepec-amenities.jpg";

// PIRINEOS imports
import pirineosHero from "@/assets/projects/pirineos-hero.jpg";
import pirineosLogo from "@/assets/projects/pirineos-logo.png";
import pirineosBuilding from "@/assets/projects/pirineos-building.jpg";
import pirineosLiving from "@/assets/projects/pirineos-living.jpg";
import pirineosBedroom from "@/assets/projects/pirineos-bedroom.jpg";
import pirineosKitchen from "@/assets/projects/pirineos-kitchen.jpg";

// EMPERADORES imports
import emperadoresHero from "@/assets/projects/emperadores-hero.jpg";
import emperadoresLogo from "@/assets/projects/emperadores-logo.png";
import emperadoresBuilding from "@/assets/projects/emperadores-building.jpg";
import emperadoresLiving from "@/assets/projects/emperadores-living.jpg";
import emperadoresBedroom from "@/assets/projects/emperadores-bedroom.jpg";

// ANTILLAS imports
import antillasHero from "@/assets/projects/antillas-hero.jpg";
import antillasBuilding from "@/assets/projects/antillas-building.jpg";
import antillasBuilding2 from "@/assets/projects/antillas-building-2.jpg";
import antillasInterior from "@/assets/projects/antillas-interior.jpg";

// PRIVADA PORTALES imports
import privadaPortalesHero from "@/assets/projects/privada-portales-hero2.png";
import privadaPortalesBuilding from "@/assets/projects/privada-portales-building.png";
import privadaPortalesSalon from "@/assets/projects/privada-portales-salon.png";
import privadaPortalesGym from "@/assets/projects/privada-portales-gym.png";
import privadaPortalesRoof from "@/assets/projects/privada-portales-roof.png";

export interface ProjectTypology {
  name: string;
  image: string;
  size?: string;
  bedrooms?: string;
  bathrooms?: string;
}

export interface ProjectTheme {
  primary: string;
  primaryForeground: string;
  accent: string;
  gradient: string;
}

export interface ProjectAmenity {
  icon: string;
  name: string;
}

export interface ProjectRoofGarden {
  title: string;
  amenities: ProjectAmenity[];
}

export interface ProjectHighlight {
  icon: string;
  title: string;
  description: string;
}

export interface Project {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  descriptionExtended?: string;
  heroImage: string;
  buildingImage?: string;
  logo?: string;
  galleryImages?: string[];
  typologies?: ProjectTypology[];
  theme: ProjectTheme;
  location: string;
  locationDetail?: string;
  address?: string;
  status: "En Preventa" | "En Construcción" | "Entrega Inmediata";
  priceFrom?: string;
  features: string[];
  departmentFeatures?: string[];
  roofGardens?: ProjectRoofGarden[];
  gymFeatures?: string[];
  amenities?: ProjectAmenity[];
  highlights?: ProjectHighlight[];
  nearbyPlaces?: string[];
  zoneDescription?: string;
}

export const projects: Project[] = [
  {
    id: "niua",
    name: "NIUA",
    slug: "niua",
    tagline: "Introduciendo un estilo nuevo que se adecúa a las necesidades de vida presentes y del porvenir.",
    description: "El desarrollo cuenta con 81 departamentos distribuidos en dos torres de seis niveles cada una, con gran variedad de amenidades para uso de todos los habitantes.",
    descriptionExtended: "El principal atractivo de NIUA apartments son sus amplios espacios exteriores, los cuales cuentan con múltiples áreas verdes, entre ellas un patio central que gracias a su diseño de paisaje nos transporta fuera de esta ciudad. El diseño juega con los niveles para lograr que la vegetación del patio no se encuentre únicamente en la planta baja, sino que se extienda a todos los niveles del edificio.",
    heroImage: niuaHero,
    buildingImage: niuaBuilding,
    logo: niuaLogo,
    galleryImages: [niuaBuilding, niuaPatio1, niuaPatio2],
    theme: {
      primary: "68 45% 52%",
      primaryForeground: "0 0% 100%",
      accent: "30 50% 35%",
      gradient: "linear-gradient(135deg, hsl(68 45% 52% / 0.9), hsl(68 45% 35% / 0.8))",
    },
    location: "Del Valle, CDMX",
    locationDetail: "APARTMENTS | DEL VALLE",
    status: "En Preventa",
    priceFrom: "$4,600,000",
    features: ["Rooftop", "Gimnasio", "Coworking", "Pet Friendly"],
    departmentFeatures: [
      "Estancia",
      "Comedor", 
      "Cocina Integral",
      "Closet de lavado",
      "2 Recámaras con closet",
      "2 Baños completos"
    ],
    roofGardens: [
      {
        title: "Primer Roof Garden",
        amenities: [
          { icon: "users", name: "Sala de Juntas" },
          { icon: "party-popper", name: "Área para Eventos" },
          { icon: "laptop", name: "Área para Coworking" },
          { icon: "sofa", name: "Sala" },
          { icon: "flame", name: "Asador" },
          { icon: "tv", name: "Pantalla de TV" },
        ]
      },
      {
        title: "Segundo Roof Garden",
        amenities: [
          { icon: "gamepad-2", name: "Espacios Lúdicos" },
          { icon: "baby", name: "Juegos Infantiles" },
          { icon: "clock", name: "Zona de Espera" },
          { icon: "heart-pulse", name: "Área para Cardio" },
        ]
      }
    ],
    gymFeatures: ["Zona de Peso", "Integral"],
  },
  {
    id: "unico-privee",
    name: "ÚNICO PRIVÉE",
    slug: "unico-privee",
    tagline: "El verdadero lujo es el espacio",
    description: "Único Privée se suma a nuestros proyectos como un exclusivo desarrollo diseñado para brindar a sus habitantes la privacidad y el lujo característicos de GDC.",
    descriptionExtended: "Descubre sus interiores diseñados bajo un innovador concepto que destaca por la calidad y alta atención en los detalles. Nuestro desarrollo te permite disfrutar de experiencias ÚNICAS en medio de la vida cotidiana gracias a la selección de amenidades creadas exclusivamente para ti.",
    heroImage: unicoPriveeHero,
    buildingImage: unicoPriveeBuilding,
    logo: unicoPriveeLogo,
    galleryImages: [unicoPriveeBuilding, unicoPriveeKids, unicoPriveeInterior],
    theme: {
      primary: "220 45% 18%", // Navy blue
      primaryForeground: "35 35% 70%", // Gold text
      accent: "35 35% 55%", // Gold accent
      gradient: "linear-gradient(135deg, hsl(220 45% 15% / 0.95), hsl(220 45% 25% / 0.85))",
    },
    location: "Benito Juárez, CDMX",
    locationDetail: "APARTMENTS | BENITO JUÁREZ",
    address: "Av. Cuauhtémoc 1319, Sta Cruz Atoyac, Benito Juárez, 03310, CDMX",
    status: "En Preventa",
    priceFrom: "$4,600,000",
    features: ["Gimnasio", "Roof Garden", "Alberca", "Business Center"],
    departmentFeatures: [
      "Departamentos desde 61 m²",
      "1 a 2 Recámaras",
      "1 a 2 Cajones de Estacionamiento",
      "2 Baños",
      "Sala",
      "Comedor",
      "Cocina Equipada",
      "Área de Lavado",
      "Amplias terrazas y balcones"
    ],
    amenities: [
      { icon: "dumbbell", name: "Gimnasio" },
      { icon: "sun", name: "Roof Garden" },
      { icon: "party-popper", name: "Salones de eventos privados" },
      { icon: "briefcase", name: "Business Center" },
      { icon: "scissors", name: "Pet Grooming" },
      { icon: "package", name: "Delivery Zone" },
      { icon: "waves", name: "Alberca" },
      { icon: "bike", name: "Bike Parking" },
      { icon: "baby", name: "Kids Club" },
    ],
    nearbyPlaces: [
      "Walmart - Sam's Club",
      "Patio Universidad",
      "Grupo Reforma",
      "Cines",
      "Alcaldía Benito Juárez",
      "Cineteca Nacional",
      "Supermercado Chedraui",
      "Restaurantes"
    ],
    zoneDescription: "Único Privée se encuentra en una de las zonas con mejor plusvalía de la Ciudad de México, rodeado de hospitales, centros comerciales, supermercados, escuelas y vialidades primarias, lo que se traduce en un alto rendimiento para nuestros inversionistas.",
  },
  {
    id: "belgica",
    name: "BÉLGICA 1122",
    slug: "belgica",
    tagline: "Preventa exclusiva. Tu mejor inversión.",
    description: "Un gran hogar en la ciudad. En Deca Bienes Raíces nos preocupamos por tu calidad de vida y satisfacción, por ello cada proyecto es único en todos los aspectos.",
    descriptionExtended: "La ubicación de la colonia Portales queda en la Alcaldía Benito Juárez en la CDMX. Esta Alcaldía se beneficia de la vialidad y el mobiliario urbano de la región. Destaca principalmente por su tamaño, población e importancia y contribuye a la actividad económica de la misma.\n\nPortales es una de las mejores zonas para vivir, ya que es considerada como la más completa en infraestructura debido a que cuenta con gran variedad de lugares educativos, culturales, deportivos y parques.\n\nSu nomenclatura es muy variada, algunas calles de esta colonia hacen referencia a países en Europa y Asia, así como a algunas capitales y ciudades principales de ambos, como por ejemplo las calles de Rumania, Bulgaria, Bélgica y Odesa, o las calles Filipinas y Tokio.\n\nUno de sus principales atractivos es el parque de los venados, aunque está ubicado en el límite de dicha colonia, además de su hermosa naturaleza, ofrece una diversa gama de actividades en familia los fines de semana, invita a la convivencia familiar a través de arte, la diversión, la creatividad y la cultura.",
    heroImage: belgicaHero,
    buildingImage: belgicaBuilding,
    galleryImages: [belgicaBuilding, belgicaGarden, belgicaInterior],
    theme: {
      primary: "25 85% 52%", // Vibrant Orange
      primaryForeground: "0 0% 100%",
      accent: "40 70% 50%", // Golden accent
      gradient: "linear-gradient(135deg, hsl(25 85% 52% / 0.95), hsl(25 70% 42% / 0.85))",
    },
    location: "Portales, Benito Juárez, CDMX",
    locationDetail: "BÉLGICA 1122 | PORTALES",
    address: "Bélgica 1122, Portales, Benito Juárez, CDMX",
    status: "En Preventa",
    priceFrom: "$4,600,000",
    features: ["Roof Garden", "Áreas Verdes", "Estacionamiento", "Pet Friendly"],
    departmentFeatures: [
      "Espacios con la más alta calidad en diseño",
      "Dimensión moderna adaptada a un entorno familiar",
      "Lujo y estilo de vida en todos los sentidos",
      "Todas las comodidades y servicios",
      "Vista hacia áreas verdes"
    ],
    zoneDescription: "Experimenta vivir en un desarrollo que cuenta con espacios que incluyen la más alta calidad en diseño con una dimensión moderna, adaptada a un entorno familiar y juvenil. Descubre la mejor alternativa para vivir donde el lujo y estilo de vida reinan en todos los sentidos, contando con todas las comodidades, detalles, servicios y todo lo que necesitas para vivir plenamente.",
    nearbyPlaces: [
      "Parque de los Venados",
      "Centros Comerciales",
      "Escuelas",
      "Hospitales",
      "Vialidades Primarias"
    ],
  },
  {
    id: "chapultepec",
    name: "PUNTO CHAPULTEPEC",
    slug: "chapultepec",
    tagline: "Renovación Urbana",
    description: "Un proyecto que redefine el concepto de vivienda urbana con diseño moderno, amplios balcones y amenidades de primer nivel para toda la familia.",
    descriptionExtended: "PUNTO CHAPULTEPEC representa la renovación urbana en su máxima expresión. Cada departamento está diseñado para maximizar la luz natural y ofrecer espacios amplios con terrazas privadas. El proyecto cuenta con dos roof gardens equipados con todas las amenidades necesarias para el esparcimiento, el trabajo y la convivencia familiar.",
    heroImage: chapultepecHero,
    buildingImage: chapultepecBuilding1,
    logo: chapultepecLogo,
    galleryImages: [chapultepecBuilding1, chapultepecBuilding2, chapultepecAmenities],
    theme: {
      primary: "220 35% 35%", // Navy Blue
      primaryForeground: "0 0% 100%",
      accent: "220 35% 45%",
      gradient: "linear-gradient(135deg, hsl(220 35% 30% / 0.95), hsl(220 35% 45% / 0.85))",
    },
    location: "Col Centro, Roma Norte",
    locationDetail: "PUNTO CHAPULTEPEC | RENOVACIÓN URBANA",
    address: "Col Centro, Roma Norte, CDMX",
    status: "En Preventa",
    priceFrom: "$4,500,000",
    features: ["2 Roof Gardens", "Gimnasio", "Coworking", "Juegos Infantiles"],
    departmentFeatures: [
      "Amplios balcones con vista panorámica",
      "Diseño moderno y funcional",
      "Espacios iluminados naturalmente",
      "Acabados de primera calidad",
      "Cocina integral equipada"
    ],
    roofGardens: [
      {
        title: "Roof Garden 1",
        amenities: [
          { icon: "puzzle", name: "Espacio Lúdico" },
          { icon: "baby", name: "Juegos Infantiles" },
          { icon: "dumbbell", name: "Gimnasio" },
          { icon: "heart-pulse", name: "Área de Cardio" },
        ]
      },
      {
        title: "Roof Garden 2",
        amenities: [
          { icon: "users", name: "Sala de Juntas" },
          { icon: "laptop", name: "Coworking" },
          { icon: "party-popper", name: "Área para Eventos" },
          { icon: "sofa", name: "Sala" },
          { icon: "flame", name: "Asador" },
          { icon: "tv", name: "Pantalla" },
        ]
      }
    ],
    amenities: [
      { icon: "party-popper", name: "Área para eventos" },
      { icon: "laptop", name: "Coworking" },
      { icon: "baby", name: "Juegos infantiles" },
      { icon: "puzzle", name: "Espacios lúdicos" },
      { icon: "users", name: "Sala de Juntas" },
      { icon: "shower", name: "Baños" },
      { icon: "dumbbell", name: "Gimnasio" },
    ],
    zoneDescription: "Ubicado en una de las zonas más cotizadas de la Ciudad de México, PUNTO CHAPULTEPEC ofrece conectividad excepcional y acceso a los mejores servicios de la zona.",
  },
  {
    id: "pirineos",
    name: "PIRINEOS 19",
    slug: "pirineos",
    tagline: "14 Exclusivos Departamentos",
    description: "Desarrollo residencial de 14 exclusivos departamentos con acabados de lujo, diseño moderno y amenidades pensadas para el confort de toda la familia.",
    descriptionExtended: "PIRINEOS 19 representa la perfecta combinación entre funcionalidad y diseño contemporáneo. Cada departamento cuenta con espacios amplios, iluminación natural y acabados de primera calidad. El desarrollo ofrece una experiencia de vida única en la tranquila zona de Miravalle.",
    heroImage: pirineosHero,
    buildingImage: pirineosBuilding,
    logo: pirineosLogo,
    galleryImages: [pirineosBuilding, pirineosLiving, pirineosBedroom, pirineosKitchen],
    theme: {
      primary: "75 70% 45%", // Lime Green (Urbana brand)
      primaryForeground: "0 0% 10%",
      accent: "75 60% 35%",
      gradient: "linear-gradient(135deg, hsl(75 70% 40% / 0.95), hsl(75 50% 30% / 0.85))",
    },
    location: "Miravalle, CDMX",
    locationDetail: "PIRINEOS 19 | MIRAVALLE",
    address: "Pirineos 19, Miravalle, CDMX",
    status: "En Preventa",
    priceFrom: "$4,500,000",
    features: ["Roof Garden Privado", "Elevador", "Seguridad 24 Hrs", "Estacionamiento"],
    departmentFeatures: [
      "2 Recámaras",
      "Sala Comedor",
      "2 Baños",
      "Cocina Equipada",
      "Área de Lavado",
      "Cisterna",
      "Balcón",
      "Roof Garden Privado",
      "Área de Asador",
      "Elevador",
      "Seguridad 24 Horas",
      "Roof Garden Común",
      "Acabados de Lujo",
      "Ventilación e Iluminación Natural",
      "1-2 Lugares de Estacionamiento"
    ],
    amenities: [
      { icon: "bed-double", name: "2 Recámaras" },
      { icon: "sofa", name: "Sala Comedor" },
      { icon: "bath", name: "2 Baños" },
      { icon: "chef-hat", name: "Cocina Equipada" },
      { icon: "washing-machine", name: "Área de Lavado" },
      { icon: "droplets", name: "Cisterna" },
      { icon: "wind", name: "Balcón" },
      { icon: "sun", name: "Roof Garden Privado" },
      { icon: "flame", name: "Área de Asador" },
      { icon: "box", name: "Elevador" },
      { icon: "shield-check", name: "Seguridad 24 Horas" },
      { icon: "trees", name: "Roof Garden Común" },
      { icon: "sparkles", name: "Acabados de Lujo" },
      { icon: "wind", name: "Ventilación e Iluminación Natural" },
      { icon: "car", name: "1-2 Lugares de Estacionamiento" }
    ],
    zoneDescription: "Ubicado en la tranquila zona de Miravalle, PIRINEOS 19 ofrece la combinación perfecta entre accesibilidad y calidad de vida en un entorno residencial seguro y con excelentes servicios.",
  },
  {
    id: "emperadores",
    name: "EMPERADORES 45A",
    slug: "emperadores",
    tagline: "12 Exclusivos Departamentos",
    description: "Desarrollo residencial de 12 exclusivos departamentos con acabados de lujo, diseño moderno y amenidades pensadas para el confort de toda la familia.",
    descriptionExtended: "EMPERADORES 45A representa la perfecta combinación entre funcionalidad y diseño contemporáneo en la zona de Portales Oriente. Cada departamento cuenta con espacios amplios, iluminación natural y acabados de primera calidad.",
    heroImage: emperadoresHero,
    buildingImage: emperadoresBuilding,
    logo: emperadoresLogo,
    galleryImages: [emperadoresBuilding, emperadoresLiving, emperadoresBedroom],
    theme: {
      primary: "75 70% 45%", // Lime Green (Urbana brand)
      primaryForeground: "0 0% 10%",
      accent: "75 60% 35%",
      gradient: "linear-gradient(135deg, hsl(75 70% 40% / 0.95), hsl(75 50% 30% / 0.85))",
    },
    location: "Portales Oriente, CDMX",
    locationDetail: "EMPERADORES 45A | PORTALES ORIENTE",
    address: "Emperadores 45A, Portales Oriente, CDMX",
    status: "En Preventa",
    priceFrom: "$3,800,000",
    features: ["Roof Garden Privado", "Elevador", "Seguridad 24 Hrs", "Estacionamiento"],
    departmentFeatures: [
      "2 Recámaras",
      "Sala Comedor",
      "2 Baños",
      "Cocina Equipada",
      "Área de Lavado",
      "Cisterna",
      "Roof Garden Privado",
      "Área de Asador",
      "Elevador",
      "Seguridad 24 Horas",
      "Acabados de Lujo",
      "Ventilación e Iluminación Natural",
      "1 Lugar de Estacionamiento"
    ],
    amenities: [
      { icon: "bed-double", name: "2 Recámaras" },
      { icon: "sofa", name: "Sala Comedor" },
      { icon: "bath", name: "2 Baños" },
      { icon: "chef-hat", name: "Cocina Equipada" },
      { icon: "washing-machine", name: "Área de Lavado" },
      { icon: "droplets", name: "Cisterna" },
      { icon: "sun", name: "Roof Garden Privado" },
      { icon: "flame", name: "Área de Asador" },
      { icon: "box", name: "Elevador" },
      { icon: "shield-check", name: "Seguridad 24 Horas" },
      { icon: "sparkles", name: "Acabados de Lujo" },
      { icon: "sun", name: "Ventilación e Iluminación Natural" },
      { icon: "car", name: "1 Lugar de Estacionamiento" }
    ],
    zoneDescription: "Ubicado en la tranquila zona de Portales Oriente, EMPERADORES 45A ofrece la combinación perfecta entre accesibilidad y calidad de vida en un entorno residencial seguro.",
  },
  {
    id: "antillas",
    name: "ANTILLAS 408",
    slug: "antillas",
    tagline: "Preventa exclusiva. Tu mejor inversión.",
    description: "Probin nos preocupamos por tu calidad de vida y satisfacción, por ello cada proyecto es único en todos los aspectos.",
    descriptionExtended: "La ubicación de la colonia Portales queda en la Alcaldía Benito Juárez en la CDMX. Esta Alcaldía se beneficia de la vialidad y el mobiliario urbano de la región. Destaca principalmente por su tamaño, población e importancia y contribuye a la actividad económica de la misma.\n\nPortales es una de las mejores zonas para vivir, ya que es considerada como la más completa en infraestructura debido a que cuenta con gran variedad de lugares educativos, culturales, deportivos y parques.\n\nSu nomenclatura es muy variada, algunas calles de esta colonia hacen referencia a países en Europa y Asia, así como a algunas capitales y ciudades principales de ambos, como por ejemplo las calles de Rumania, Bulgaria, Bélgica y Odesa, o las calles Filipinas y Tokio.\n\nUno de sus principales atractivos es el parque de los venados, aunque está ubicado en el límite de dicha colonia, además de su hermosa naturaleza, ofrece una diversa gama de actividades en familia los fines de semana, invita a la convivencia familiar a través de arte, la diversión, la creatividad y la cultura.\n\nTambién en esta colonia se encuentra uno de los salones de baile más populares de la capital mexicana, el cual se caracteriza por ser un sitio de baile y diversión.\n\nExperimenta vivir en un desarrollo que cuenta con espacios que incluyen la más alta calidad en diseño con una dimensión moderna, adaptada a un entorno familiar y juvenil. Descubre la mejor alternativa para vivir donde el lujo y estilo de vida reinan en todos los sentidos, contando con todas las comodidades, detalles, servicios y todo lo que necesitas para vivir plenamente.",
    heroImage: antillasHero,
    buildingImage: antillasBuilding,
    galleryImages: [antillasBuilding, antillasInterior, antillasBuilding2],
    theme: {
      primary: "20 80% 50%", // Warm Orange (distinct from Bélgica)
      primaryForeground: "0 0% 100%",
      accent: "30 75% 45%", // Golden warm accent
      gradient: "linear-gradient(135deg, hsl(20 80% 50% / 0.95), hsl(20 65% 40% / 0.85))",
    },
    location: "Portales, Benito Juárez, CDMX",
    locationDetail: "ANTILLAS 408 | PORTALES",
    address: "Antillas 408, Portales, Benito Juárez, CDMX",
    status: "En Preventa",
    priceFrom: "$4,500,000",
    features: ["Roof Garden", "Áreas Verdes", "Estacionamiento", "Elevador"],
    departmentFeatures: [
      "2 y 3 Recámaras, la principal con baño",
      "2 Baños Completos",
      "Cocina Integral",
      "Clóset y/o Cuarto de Lavado",
      "Estancia / Comedor",
      "Terraza o Roof*",
      "1 y 2 Cajones de Estacionamiento",
      "Elevador",
      "Caseta de Vigilancia con 1/2 Baño"
    ],
    zoneDescription: "Experimenta vivir en un desarrollo que cuenta con espacios que incluyen la más alta calidad en diseño con una dimensión moderna, adaptada a un entorno familiar y juvenil. Descubre la mejor alternativa para vivir donde el lujo y estilo de vida reinan en todos los sentidos.",
    nearbyPlaces: [
      "Parque de los Venados",
      "Salón Los Ángeles",
      "Centros Comerciales",
      "Escuelas",
      "Hospitales",
      "Vialidades Primarias"
    ],
  },
  {
    id: "privada-portales",
    name: "PRIVADA PORTALES",
    slug: "privada-portales",
    tagline: "Elegancia en cada detalle",
    description: "El nuevo residencial que redefine el lujo en la colonia Portales Sur. Con departamentos de 1, 2 y 3 recámaras, que integran diseño, confort y precisión en cada detalle, con los más altos niveles de calidad, para un hogar que lo tiene todo.",
    descriptionExtended: "Donde la sofisticación y la tecnología se fusionan. Privada Portales es un desarrollo de Grupo ESSE Inmobiliario que combina calidad, trayectoria y compromiso.\n\nCon una ubicación estratégica dentro de Portales Sur y Coyoacán, Privada Portales ofrece conectividad inigualable, con accesos rápidos a las principales vías, servicios y comercios.\n\nUna ubicación que combina comodidad, estilo de vida y practicidad.",
    heroImage: privadaPortalesHero,
    buildingImage: privadaPortalesBuilding,
    galleryImages: [privadaPortalesBuilding, privadaPortalesSalon, privadaPortalesGym, privadaPortalesRoof],
    theme: {
      primary: "30 25% 30%",
      primaryForeground: "0 0% 95%",
      accent: "30 20% 45%",
      gradient: "linear-gradient(135deg, hsl(30 25% 25% / 0.95), hsl(30 20% 35% / 0.85))",
    },
    location: "Portales Sur, Coyoacán, CDMX",
    locationDetail: "PRIVADA PORTALES | PORTALES SUR",
    address: "Eje Central Lázaro Cárdenas 921, Colonia Portales Sur, C.P. 03300, Benito Juárez, Ciudad de México",
    status: "En Preventa",
    priceFrom: "$4,500,000",
    features: ["Gimnasio", "Roof Garden", "Salón de Usos Múltiples", "Pet Garden", "Cancha de Fútbol", "Cafetería", "Lobby"],
    departmentFeatures: [
      "Departamentos de 1, 2 y 3 Recámaras",
      "Diseño, confort y precisión en cada detalle",
      "Los más altos niveles de calidad",
      "Acabados de lujo",
      "Amplios balcones"
    ],
    amenities: [
      { icon: "dumbbell", name: "Gimnasio - Wellness Lounge" },
      { icon: "sun", name: "Roof Garden - The Panorama" },
      { icon: "users", name: "Salón de Usos Múltiples - The Gathering Hub" },
      { icon: "coffee", name: "Cafetería - Vista Lounge" },
      { icon: "dog", name: "Pet Garden - The Dog Park" },
      { icon: "goal", name: "Cancha de Fútbol - The Goal Spot" },
      { icon: "door-open", name: "Lobby - The Grand Entry" },
    ],
    zoneDescription: "Con una ubicación estratégica dentro de Portales Sur y Coyoacán, Privada Portales ofrece conectividad inigualable, con accesos rápidos a las principales vías, servicios y comercios. Una ubicación que combina comodidad, estilo de vida y practicidad.",
    nearbyPlaces: [
      "Eje Central",
      "Portales Norte",
      "Portales Sur",
      "Coyoacán",
      "Vialidades Primarias"
    ],
  },
];

export const getProjectBySlug = (slug: string): Project | undefined => {
  return projects.find((p) => p.slug === slug);
};
