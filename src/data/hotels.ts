import type { Hotel } from '@/types/hotel';

/**
 * Real Swadeshi Club Hotels catalogue — 9 properties.
 * Images are served from public/hotels/{slug}/ after running:
 *   pnpm exec pwsh ./scripts/download-images.ps1
 * layoutId values are placeholders — update with real BookingExpert IDs.
 */
export const hotels: Hotel[] = [
  // ─── SARDEGNA ─────────────────────────────────────────────────────────────
  {
    slug: 'green-park-hotel',
    name: 'Green Park Hotel',
    location: 'Porto Cervo, Costa Smeralda, Sardegna',
    region: 'sardegna',
    coverImage: '/hotels/green-park-hotel/cover.jpg',
    gallery: [
      '/hotels/green-park-hotel/gallery-1.jpg',
      '/hotels/green-park-hotel/gallery-2.jpg',
      '/hotels/green-park-hotel/gallery-3.jpg',
    ],
    tagline: {
      it: 'Nel cuore della Costa Smeralda, a pochi passi dal mare',
      en: 'In the heart of Costa Smeralda, steps from the sea',
      de: 'Im Herzen der Costa Smeralda, wenige Schritte vom Meer',
      fr: 'Au cœur de la Costa Smeralda, à quelques pas de la mer',
      es: 'En el corazón de la Costa Esmeralda, a pasos del mar',
    },
    description: {
      it: 'Immerso nella macchia mediterranea della Costa Smeralda, il Green Park Hotel offre un soggiorno esclusivo a poca distanza dalle calette più belle della Sardegna: Capriccioli, Romazzino, Liscia Ruja e la Spiaggia del Principe.',
      en: 'Nestled in the Mediterranean scrubland of Costa Smeralda, Green Park Hotel offers an exclusive stay near Sardinia\'s finest coves: Capriccioli, Romazzino, Liscia Ruja and Spiaggia del Principe.',
      de: 'Eingebettet in die mediterrane Macchia der Costa Smeralda, bietet das Green Park Hotel einen exklusiven Aufenthalt nahe der schönsten Buchten Sardiniens.',
      fr: 'Niché dans le maquis méditerranéen de la Costa Smeralda, le Green Park Hotel offre un séjour exclusif près des plus belles criques de Sardaigne.',
      es: 'Rodeado de la maquia mediterránea de la Costa Esmeralda, el Green Park Hotel ofrece una estancia exclusiva cerca de las mejores calas de Cerdeña.',
    },
    features: ['pool', 'sea', 'restaurant'],
    rooms: [
      {
        name: { it: 'Camera Classic Vista Giardino', en: 'Classic Garden View Room', de: 'Klassisches Gartenzimmer', fr: 'Chambre Classique Vue Jardin', es: 'Habitación Clásica Vista Jardín' },
        priceFrom: 120, maxGuests: 2, sqm: 24, highlights: ['wifi'], image: '/hotels/green-park-hotel/gallery-1.jpg',
      },
      {
        name: { it: 'Camera Superior Vista Mare', en: 'Superior Sea View Room', de: 'Superior Meerblickzimmer', fr: 'Chambre Supérieure Vue Mer', es: 'Habitación Superior Vista Mar' },
        priceFrom: 165, maxGuests: 2, sqm: 28, highlights: ['sea', 'wifi'], image: '/hotels/green-park-hotel/gallery-2.jpg',
      },
      {
        name: { it: 'Suite Junior', en: 'Junior Suite', de: 'Junior Suite', fr: 'Junior Suite', es: 'Suite Junior' },
        priceFrom: 220, maxGuests: 3, sqm: 40, highlights: ['sea', 'pool', 'wifi'], image: '/hotels/green-park-hotel/gallery-3.jpg',
      },
    ],
    layoutId: 13835,
    beHotelId: 42800,
    hasRelaksasiSpa: false,
    hasCongress: false,
    coordinates: { lat: 41.1333, lng: 9.5333 },
  },
  {
    slug: 'sporting-hotel-tanca-manna',
    name: 'Sporting Hotel Tanca Manna',
    location: 'Cannigione, Arzachena, Sardegna',
    region: 'sardegna',
    coverImage: '/hotels/sporting-hotel-tanca-manna/cover.jpg',
    gallery: [
      '/hotels/sporting-hotel-tanca-manna/gallery-1.jpg',
      '/hotels/sporting-hotel-tanca-manna/gallery-2.jpg',
      '/hotels/sporting-hotel-tanca-manna/gallery-3.jpg',
    ],
    tagline: {
      it: 'Vacanza sarda autentica sul Golfo di Cannigione',
      en: 'Authentic Sardinian holiday on the Gulf of Cannigione',
      de: 'Authentischer sardischer Urlaub am Golf von Cannigione',
      fr: 'Vacances sardes authentiques sur le Golfe de Cannigione',
      es: 'Vacaciones sardas auténticas en el Golfo de Cannigione',
    },
    description: {
      it: 'Lo Sporting Hotel Tanca Manna si trova sulle rive del Golfo di Cannigione, immerso in una natura incontaminata. Suite e appartamenti con vista mare, accesso diretto alla spiaggia e un\'atmosfera rilassata che celebra il ritmo sardo.',
      en: 'Sporting Hotel Tanca Manna sits on the shores of the Gulf of Cannigione, surrounded by unspoilt nature. Sea-view suites and apartments, direct beach access, and a relaxed atmosphere that celebrates the Sardinian pace of life.',
      de: 'Das Sporting Hotel Tanca Manna liegt an den Ufern des Golfs von Cannigione, inmitten unberührter Natur.',
      fr: 'Le Sporting Hotel Tanca Manna est situé sur les rives du Golfe de Cannigione, entouré d\'une nature intacte.',
      es: 'El Sporting Hotel Tanca Manna está situado a orillas del Golfo de Cannigione, rodeado de naturaleza virgen.',
    },
    features: ['sea', 'pool'],
    rooms: [
      {
        name: { it: 'Appartamento Monolocale', en: 'Studio Apartment', de: 'Studio-Apartment', fr: 'Appartement Studio', es: 'Apartamento Estudio' },
        priceFrom: 95, maxGuests: 2, sqm: 30, highlights: ['sea', 'wifi'], image: '/hotels/sporting-hotel-tanca-manna/gallery-1.jpg',
      },
      {
        name: { it: 'Suite Vista Mare', en: 'Sea View Suite', de: 'Meerblick-Suite', fr: 'Suite Vue Mer', es: 'Suite Vista Mar' },
        priceFrom: 145, maxGuests: 3, sqm: 45, highlights: ['sea', 'pool', 'wifi'], image: '/hotels/sporting-hotel-tanca-manna/gallery-2.jpg',
      },
      {
        name: { it: 'Suite Familiare', en: 'Family Suite', de: 'Familien-Suite', fr: 'Suite Familiale', es: 'Suite Familiar' },
        priceFrom: 190, maxGuests: 5, sqm: 60, highlights: ['sea', 'pool', 'wifi'], image: '/hotels/sporting-hotel-tanca-manna/gallery-3.jpg',
      },
    ],
    layoutId: 13834,
    beHotelId: 42799,
    hasRelaksasiSpa: false,
    hasCongress: false,
    coordinates: { lat: 41.0833, lng: 9.5000 },
  },
  {
    slug: 'porto-laconia',
    name: 'Porto Laconia',
    location: 'Palau, Costa Smeralda, Sardegna',
    region: 'sardegna',
    coverImage: '/hotels/porto-laconia/cover.jpg',
    gallery: [
      '/hotels/porto-laconia/gallery-1.jpg',
      '/hotels/porto-laconia/gallery-2.jpg',
      '/hotels/porto-laconia/gallery-3.jpg',
    ],
    tagline: {
      it: 'Appartamenti di lusso sul mare cristallino della Gallura',
      en: 'Luxury apartments on the crystal-clear waters of Gallura',
      de: 'Luxusapartments am kristallklaren Meer der Gallura',
      fr: 'Appartements de luxe sur les eaux cristallines de la Gallura',
      es: 'Apartamentos de lujo frente a las aguas cristalinas de la Gallura',
    },
    description: {
      it: 'Porto Laconia è una residenza d\'eccezione affacciata sul mare cristallino della Gallura, nel nord della Sardegna. Appartamenti spaziosi con terrazza privata, accesso diretto al mare e l\'esclusività di una location circondata dalla macchia mediterranea.',
      en: 'Porto Laconia is an exceptional residence overlooking the crystal-clear waters of Gallura, in northern Sardinia. Spacious apartments with private terraces, direct sea access and the exclusivity of a location surrounded by Mediterranean scrubland.',
      de: 'Porto Laconia ist eine außergewöhnliche Residenz mit Blick auf das kristallklare Meer der Gallura im Norden Sardiniens.',
      fr: 'Porto Laconia est une résidence d\'exception surplombant les eaux cristallines de la Gallura, dans le nord de la Sardaigne.',
      es: 'Porto Laconia es una residencia excepcional con vistas a las aguas cristalinas de la Gallura, en el norte de Cerdeña.',
    },
    features: ['sea', 'pool'],
    layoutId: 13836,
    hasRelaksasiSpa: false,
    hasCongress: false,
    coordinates: { lat: 41.1833, lng: 9.3667 },
  },

  // ─── ADRIATICO ────────────────────────────────────────────────────────────
  {
    slug: 'hotel-palazzo-caveja',
    name: 'Hotel Palazzo Caveja',
    location: 'Rimini, Emilia-Romagna',
    region: 'adriatico',
    coverImage: '/hotels/hotel-palazzo-caveja/cover.jpg',
    gallery: [
      '/hotels/hotel-palazzo-caveja/gallery-1.jpg',
      '/hotels/hotel-palazzo-caveja/gallery-2.jpg',
      '/hotels/hotel-palazzo-caveja/gallery-3.jpg',
      '/hotels/hotel-palazzo-caveja/gallery-4.jpg',
    ],
    tagline: {
      it: 'Fronte mare nel cuore della Riviera Adriatica',
      en: 'Seafront in the heart of the Adriatic Riviera',
      de: 'Direkt am Meer im Herzen der Adria-Riviera',
      fr: 'En bord de mer au cœur de la Riviera Adriatique',
      es: 'Frente al mar en el corazón de la Riviera Adriática',
    },
    description: {
      it: 'L\'Hotel Palazzo Caveja sorge in posizione privilegiata, fronte mare e vicino all\'uscita autostradale di Rimini Nord. Camere spaziose con vista mare, sala ristorante, spazi congressuali moderni e una colazione curata ne fanno il punto di riferimento per il soggiorno a Rimini.',
      en: 'Hotel Palazzo Caveja enjoys a privileged seafront location near the Rimini Nord motorway exit. Spacious sea-view rooms, a restaurant, modern congress spaces and an excellent breakfast make this the go-to address for stays in Rimini.',
      de: 'Das Hotel Palazzo Caveja genießt eine bevorzugte Lage direkt am Meer, nahe der Autobahnausfahrt Rimini Nord.',
      fr: 'L\'Hôtel Palazzo Caveja bénéficie d\'un emplacement privilégié en bord de mer, près de la sortie d\'autoroute Rimini Nord.',
      es: 'El Hotel Palazzo Caveja goza de una ubicación privilegiada frente al mar, cerca de la salida de autopista Rimini Norte.',
    },
    features: ['sea', 'congress', 'restaurant'],
    layoutId: 13837,
    beHotelId: 44716,
    hasRelaksasiSpa: false,
    hasCongress: true,
    coordinates: { lat: 44.0678, lng: 12.5695 },
  },

  // ─── LAGHI ────────────────────────────────────────────────────────────────
  {
    slug: 'la-rondinaia-in-eurocongressi-hotel',
    name: 'La Rondinaia in Eurocongressi Hotel',
    location: 'Cavaion Veronese, Lago di Garda',
    region: 'laghi',
    coverImage: '/hotels/la-rondinaia-in-eurocongressi-hotel/cover.jpg',
    gallery: [
      '/hotels/la-rondinaia-in-eurocongressi-hotel/gallery-1.jpg',
      '/hotels/la-rondinaia-in-eurocongressi-hotel/gallery-2.jpg',
      '/hotels/la-rondinaia-in-eurocongressi-hotel/gallery-3.jpg',
      '/hotels/la-rondinaia-in-eurocongressi-hotel/gallery-4.jpg',
    ],
    tagline: {
      it: 'Relax e congressi affacciati sul Lago di Garda',
      en: 'Relaxation and congress by Lake Garda',
      de: 'Entspannung und Kongresse am Gardasee',
      fr: 'Détente et congrès face au lac de Garde',
      es: 'Relax y congresos frente al lago de Garda',
    },
    description: {
      it: 'A 5 minuti da Bardolino, sulle colline moreniche che scendono verso il Lago di Garda, l\'Eurocongressi Hotel ospita La Rondinaia Swadeshi. Camere ampie con terrazza panoramica, ristorante eccellente e un centro congressi all\'avanguardia, recentemente scelto come base dai Springbok sudafricani under 20.',
      en: 'Five minutes from Bardolino, on the moraine hills sloping down to Lake Garda, Eurocongressi Hotel hosts La Rondinaia Swadeshi. Spacious rooms with panoramic terraces, an excellent restaurant and a state-of-the-art congress centre, recently chosen as the South African Springboks U20 base camp.',
      de: '5 Minuten von Bardolino entfernt, auf den Moränenhügeln zum Gardasee, beherbergt das Eurocongressi Hotel das La Rondinaia Swadeshi.',
      fr: 'À 5 minutes de Bardolino, sur les collines morainiques descendant vers le lac de Garde, l\'Eurocongressi Hotel abrite La Rondinaia Swadeshi.',
      es: 'A 5 minutos de Bardolino, en las colinas morrénicas que descienden hacia el lago de Garda, el Eurocongressi Hotel alberga La Rondinaia Swadeshi.',
    },
    features: ['pool', 'congress', 'restaurant'],
    rooms: [
      {
        name: { it: 'Camera Comfort con Balcone', en: 'Comfort Room with Balcony', de: 'Komfortzimmer mit Balkon', fr: 'Chambre Confort avec Balcon', es: 'Habitación Confort con Balcón' },
        priceFrom: 100, maxGuests: 2, sqm: 26, highlights: ['wifi'], image: '/hotels/la-rondinaia-in-eurocongressi-hotel/gallery-1.jpg',
      },
      {
        name: { it: 'Junior Suite con Giardino', en: 'Junior Suite with Garden', de: 'Junior Suite mit Garten', fr: 'Junior Suite avec Jardin', es: 'Suite Junior con Jardín' },
        priceFrom: 155, maxGuests: 3, sqm: 42, highlights: ['wifi'], image: '/hotels/la-rondinaia-in-eurocongressi-hotel/gallery-2.jpg',
      },
      {
        name: { it: 'Master Suite', en: 'Master Suite', de: 'Master Suite', fr: 'Suite Master', es: 'Suite Master' },
        priceFrom: 240, maxGuests: 2, sqm: 65, highlights: ['spa', 'wifi'], image: '/hotels/la-rondinaia-in-eurocongressi-hotel/gallery-3.jpg',
      },
    ],
    layoutId: 13840,
    beHotelId: 42803,
    hasRelaksasiSpa: false,
    hasCongress: true,
    coordinates: { lat: 45.5411, lng: 10.7311 },
  },

  // ─── DOLOMITI & MONTAGNA ──────────────────────────────────────────────────
  {
    slug: 'hotel-perla',
    name: 'Hotel Perla',
    location: 'Dolomiti, Trentino-Alto Adige',
    region: 'dolomiti',
    coverImage: '/hotels/hotel-perla/cover.jpg',
    gallery: [
      '/hotels/hotel-perla/gallery-1.jpg',
      '/hotels/hotel-perla/gallery-2.jpg',
      '/hotels/hotel-perla/gallery-3.jpg',
    ],
    tagline: {
      it: 'La perfezione di una vacanza sulla neve in Trentino',
      en: 'The perfection of a snow holiday in Trentino',
      de: 'Die Perfektion eines Winterurlaubs in Trentino',
      fr: 'La perfection d\'un séjour à la neige en Trentin',
      es: 'La perfección de unas vacaciones en la nieve en Trentino',
    },
    description: {
      it: 'L\'Hotel Perla è la base ideale per chi ama la montagna: impianti sciistici a pochi minuti a piedi, camere spaziose e luminose con arredi confortevoli, abbondanti colazioni e un servizio attento e cordiale.',
      en: 'Hotel Perla is the ideal base for mountain lovers: ski lifts a short walk away, spacious and bright rooms with comfortable furnishings, hearty breakfasts and attentive, friendly service.',
      de: 'Das Hotel Perla ist die ideale Basis für Bergliebhaber: Skilifte in kurzer Gehentfernung, geräumige und helle Zimmer mit komfortabler Einrichtung.',
      fr: 'L\'Hôtel Perla est la base idéale pour les amoureux de la montagne: remontées mécaniques à quelques minutes à pied, chambres spacieuses et lumineuses.',
      es: 'El Hotel Perla es la base ideal para los amantes de la montaña: remontes a pocos minutos andando, habitaciones amplias y luminosas.',
    },
    features: ['mountain', 'restaurant'],
    rooms: [
      {
        name: { it: 'Camera Doppia Standard', en: 'Standard Double Room', de: 'Standard-Doppelzimmer', fr: 'Chambre Double Standard', es: 'Habitación Doble Estándar' },
        priceFrom: 85, maxGuests: 2, sqm: 20, highlights: ['mountain', 'wifi'], image: '/hotels/hotel-perla/gallery-1.jpg',
      },
      {
        name: { it: 'Superior Triple', en: 'Superior Triple Room', de: 'Superior Dreibettzimmer', fr: 'Chambre Triple Supérieure', es: 'Triple Superior' },
        priceFrom: 120, maxGuests: 3, sqm: 28, highlights: ['mountain', 'wifi'], image: '/hotels/hotel-perla/gallery-2.jpg',
      },
      {
        name: { it: 'Superior Family', en: 'Superior Family Room', de: 'Superior Familienzimmer', fr: 'Chambre Familiale Supérieure', es: 'Familiar Superior' },
        priceFrom: 160, maxGuests: 4, sqm: 36, highlights: ['mountain', 'wifi'], image: '/hotels/hotel-perla/gallery-3.jpg',
      },
    ],
    layoutId: 13838,
    hasRelaksasiSpa: false,
    hasCongress: false,
    coordinates: { lat: 46.4667, lng: 10.3667 },
  },
  {
    slug: 'palace-pontedilegno-resort',
    name: 'Palace Pontedilegno Resort',
    location: 'Ponte di Legno, Brescia, Lombardia',
    region: 'dolomiti',
    coverImage: '/hotels/palace-pontedilegno-resort/cover.jpg',
    gallery: [
      '/hotels/palace-pontedilegno-resort/gallery-1.jpg',
      '/hotels/palace-pontedilegno-resort/gallery-2.jpg',
      '/hotels/palace-pontedilegno-resort/gallery-3.jpg',
    ],
    tagline: {
      it: 'Resort di montagna nel cuore delle Alpi bresciane',
      en: 'Mountain resort in the heart of the Brescia Alps',
      de: 'Bergresort im Herzen der Bresciaer Alpen',
      fr: 'Resort de montagne au cœur des Alpes brescianes',
      es: 'Resort de montaña en el corazón de los Alpes de Brescia',
    },
    description: {
      it: 'Il Palace Pontedilegno Resort offre appartamenti di diverse tipologie immersi nella natura incontaminata delle Alpi lombarde. A disposizione degli ospiti le piste da sci di Ponte di Legno e Tonale, percorsi escursionistici e un\'accoglienza genuina da rifugio di montagna.',
      en: 'Palace Pontedilegno Resort offers apartments of various types surrounded by the unspoilt nature of the Lombard Alps. Guests enjoy the ski slopes of Ponte di Legno and Tonale, hiking routes and genuine mountain lodge hospitality.',
      de: 'Das Palace Pontedilegno Resort bietet Apartments verschiedener Typen inmitten der unberührten Natur der lombardischen Alpen.',
      fr: 'Le Palace Pontedilegno Resort propose des appartements de différents types entourés de la nature intacte des Alpes lombardes.',
      es: 'El Palace Pontedilegno Resort ofrece apartamentos de diferentes tipologías rodeados de la naturaleza virgen de los Alpes lombardos.',
    },
    features: ['mountain', 'spa'],
    rooms: [
      {
        name: { it: 'Appartamento Superior', en: 'Superior Apartment', de: 'Superior Apartment', fr: 'Appartement Supérieur', es: 'Apartamento Superior' },
        priceFrom: 130, maxGuests: 4, sqm: 45, highlights: ['mountain', 'wifi'], image: '/hotels/palace-pontedilegno-resort/gallery-1.jpg',
      },
      {
        name: { it: 'Bilocale Comfort Vista Valle', en: 'Comfort Two-Room Valley View', de: 'Komfort-Zweiraumwohnung Talblick', fr: 'Deux-pièces Confort Vue Vallée', es: 'Dos Ambientes Confort Vista Valle' },
        priceFrom: 175, maxGuests: 4, sqm: 55, highlights: ['mountain', 'spa', 'wifi'], image: '/hotels/palace-pontedilegno-resort/gallery-2.jpg',
      },
      {
        name: { it: 'Suite con SPA Relaksasi', en: 'Suite with Relaksasi SPA', de: 'Suite mit Relaksasi SPA', fr: 'Suite avec SPA Relaksasi', es: 'Suite con SPA Relaksasi' },
        priceFrom: 280, maxGuests: 2, sqm: 70, highlights: ['mountain', 'spa', 'wifi'], image: '/hotels/palace-pontedilegno-resort/gallery-3.jpg',
      },
    ],
    layoutId: 13841,
    beHotelId: 42798,
    hasRelaksasiSpa: true,
    hasCongress: false,
    coordinates: { lat: 46.2544, lng: 10.5072 },
  },
  {
    slug: 'parc-hotel-posta',
    name: 'Parc Hotel Posta',
    location: 'Alto Adige, Trentino-Alto Adige',
    region: 'dolomiti',
    coverImage: '/hotels/parc-hotel-posta/cover.jpg',
    gallery: [
      '/hotels/parc-hotel-posta/gallery-1.jpg',
      '/hotels/parc-hotel-posta/gallery-2.jpg',
      '/hotels/parc-hotel-posta/gallery-3.jpg',
      '/hotels/parc-hotel-posta/gallery-4.jpg',
    ],
    tagline: {
      it: 'Eleganza alpina e relax nelle Dolomiti altoatesine',
      en: 'Alpine elegance and relaxation in the South Tyrolean Dolomites',
      de: 'Alpine Eleganz und Entspannung in den Südtiroler Dolomiten',
      fr: 'Élégance alpine et détente dans les Dolomites du Haut-Adige',
      es: 'Elegancia alpina y relajación en las Dolomitas de Alto Adigio',
    },
    description: {
      it: 'Il Parc Hotel Posta unisce il fascino dell\'architettura alpina alla modernità dei suoi interni. Suite e appartamenti arredati con cura, una SPA dedicata al benessere montano e una posizione privilegiata per esplorare le Dolomiti altoatesine.',
      en: 'Parc Hotel Posta combines the charm of Alpine architecture with modern interiors. Carefully furnished suites and apartments, a wellness SPA, and a privileged position for exploring the South Tyrolean Dolomites.',
      de: 'Das Parc Hotel Posta verbindet den Charme alpiner Architektur mit modernen Interieurs.',
      fr: 'Le Parc Hotel Posta associe le charme de l\'architecture alpine à des intérieurs modernes.',
      es: 'El Parc Hotel Posta combina el encanto de la arquitectura alpina con interiores modernos.',
    },
    features: ['mountain', 'spa', 'restaurant'],
    rooms: [
      {
        name: { it: 'Doppia Superior', en: 'Superior Double', de: 'Superior Doppelzimmer', fr: 'Double Supérieure', es: 'Doble Superior' },
        priceFrom: 110, maxGuests: 2, sqm: 25, highlights: ['mountain', 'wifi'], image: '/hotels/parc-hotel-posta/gallery-1.jpg',
      },
      {
        name: { it: 'Suite King Deluxe', en: 'King Deluxe Suite', de: 'King Deluxe Suite', fr: 'Suite King Deluxe', es: 'Suite King Deluxe' },
        priceFrom: 200, maxGuests: 2, sqm: 50, highlights: ['mountain', 'spa', 'wifi'], image: '/hotels/parc-hotel-posta/gallery-2.jpg',
      },
      {
        name: { it: 'Deluxe Suite', en: 'Deluxe Suite', de: 'Deluxe Suite', fr: 'Suite Deluxe', es: 'Suite Deluxe' },
        priceFrom: 260, maxGuests: 3, sqm: 65, highlights: ['mountain', 'spa', 'wifi'], image: '/hotels/parc-hotel-posta/gallery-3.jpg',
      },
    ],
    layoutId: 13839,
    beHotelId: 42801,
    hasRelaksasiSpa: true,
    hasCongress: false,
    coordinates: { lat: 46.6707, lng: 11.1597 },
  },
  {
    slug: 'sport-hotel-astoria',
    name: 'Sport Hotel Astoria',
    location: 'Dolomiti, Trentino-Alto Adige',
    region: 'dolomiti',
    coverImage: '/hotels/sport-hotel-astoria/cover.jpg',
    gallery: [
      '/hotels/sport-hotel-astoria/gallery-1.jpg',
      '/hotels/sport-hotel-astoria/gallery-2.jpg',
      '/hotels/sport-hotel-astoria/gallery-3.jpg',
      '/hotels/sport-hotel-astoria/gallery-4.jpg',
    ],
    tagline: {
      it: 'La base perfetta per ogni avventura in quota',
      en: 'The perfect base for every high-altitude adventure',
      de: 'Die perfekte Basis für jedes Höhenabenteuer',
      fr: 'La base parfaite pour chaque aventure en altitude',
      es: 'La base perfecta para cada aventura en altura',
    },
    description: {
      it: 'Lo Sport Hotel Astoria è pensato per chi vive la montagna intensamente: sciatori, escursionisti e appassionati di sport all\'aria aperta troveranno in questa struttura il partner ideale. Appartamenti funzionali, ampia skyroom per gli scarponi e una posizione centrale rispetto agli impianti di risalita.',
      en: 'Sport Hotel Astoria is designed for those who live the mountain intensely: skiers, hikers and outdoor sports enthusiasts will find their ideal partner here. Functional apartments, a large boot room with heated racks, and a central position relative to the ski lifts.',
      de: 'Das Sport Hotel Astoria ist für alle gedacht, die die Berge intensiv erleben: Skifahrer, Wanderer und Outdoor-Sportler finden hier den idealen Partner.',
      fr: 'Le Sport Hotel Astoria est conçu pour ceux qui vivent la montagne intensément: skieurs, randonneurs et amateurs de sports de plein air.',
      es: 'El Sport Hotel Astoria está diseñado para quienes viven la montaña intensamente: esquiadores, senderistas y aficionados a los deportes al aire libre.',
    },
    features: ['mountain'],
    rooms: [
      {
        name: { it: 'Monolocale', en: 'Studio', de: 'Studio', fr: 'Studio', es: 'Estudio' },
        priceFrom: 80, maxGuests: 2, sqm: 28, highlights: ['mountain', 'wifi'], image: '/hotels/sport-hotel-astoria/gallery-1.jpg',
      },
      {
        name: { it: 'Bilocale 4 posti', en: '2-Room Apartment (4 pax)', de: '2-Zimmer-Wohnung (4 Pers.)', fr: 'Appartement 2 pièces (4 pers.)', es: 'Apartamento 2 ambientes (4 pax)' },
        priceFrom: 120, maxGuests: 4, sqm: 45, highlights: ['mountain', 'wifi'], image: '/hotels/sport-hotel-astoria/gallery-2.jpg',
      },
      {
        name: { it: 'Appartamento Superior 3 persone', en: 'Superior Apartment for 3', de: 'Superior Apartment für 3', fr: 'Appartement Supérieur 3 pers.', es: 'Apartamento Superior 3 pers.' },
        priceFrom: 155, maxGuests: 3, sqm: 40, highlights: ['mountain', 'wifi'], image: '/hotels/sport-hotel-astoria/gallery-3.jpg',
      },
    ],
    layoutId: 13842,
    hasRelaksasiSpa: false,
    hasCongress: false,
    coordinates: { lat: 46.5067, lng: 11.3556 },
  },
];

/** Region display labels per locale */
export const REGION_LABELS: Record<Hotel['region'], Record<string, string>> = {
  sardegna: { it: 'Sardegna', en: 'Sardinia', de: 'Sardinien', fr: 'Sardaigne', es: 'Cerdeña' },
  adriatico: { it: 'Riviera Adriatica', en: 'Adriatic Riviera', de: 'Adria-Riviera', fr: 'Riviera Adriatique', es: 'Riviera Adriática' },
  laghi: { it: 'Laghi del Nord', en: 'Northern Lakes', de: 'Norditalienische Seen', fr: 'Lacs du Nord', es: 'Lagos del Norte' },
  dolomiti: { it: 'Dolomiti & Alto Adige', en: 'Dolomites & South Tyrol', de: 'Dolomiten & Südtirol', fr: 'Dolomites & Haut-Adige', es: 'Dolomitas & Alto Adigio' },
};

/** Lookup a hotel by slug (returns undefined if not found) */
export function getHotelBySlug(slug: string): Hotel | undefined {
  return hotels.find((h) => h.slug === slug);
}

/** Returns hotels filtered by region */
export function getHotelsByRegion(region: Hotel['region']): Hotel[] {
  return hotels.filter((h) => h.region === region);
}
