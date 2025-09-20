// Mock data for Ober Mamma Italian Restaurant

export const restaurantData = {
  name: "La Perla",
  subtitle: "Italienische Trattoria, Paris 11ème, Oberkampf",
  description: "La Perla ist unsere Trattoria im lebhaften Oberkampf-Viertel, im Herzen des 11. Arrondissements von Paris. Freuen Sie sich darauf, unter einem beeindruckenden Glasdach zu dinieren, wo ein lebensgroßer Baum im Mittelpunkt steht und der Duft von Michela's frisch gebackenen Pizzen die Luft erfüllt.",
  secondDescription: "Was die Speisekarte betrifft, bieten wir authentische Rezepte, die in echter italienischer Tradition und mit frischen, saisonalen Zutaten zubereitet werden, die direkt von unseren italienischen Produzenten importiert werden: Tomino aus Piemont, Focaccia mit süßem Gorgonzola und Herbstpilzen oder das traditionelle Oktopus alla Luciana aus Neapel, alles begleitet von hausgemachten Desserts, wie dem ikonischen Tiramisù.",
  thirdDescription: "Und zum Trinken? Negroni, Spritz oder unsere unglaubliche Auswahl an italienischen Weinen – Luca ist bereit für Sie an der Bar, mit Shaker in der Hand!",
  address: "107 Boulevard Richard Lenoir, 75011 Paris",
  
  heroImages: [
    {
      id: 1,
      url: "https://images.unsplash.com/photo-1534650075489-3baecec1e8b1?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwzfHxJdGFsaWFuJTIwcmVzdGF1cmFudHxlbnwwfHx8fDE3NTgzMjg0Mjh8MA&ixlib=rb-4.1.0&q=85",
      alt: "La Perla Restaurant Interior"
    },
    {
      id: 2,
      url: "https://images.unsplash.com/photo-1756397481872-ed981ef72a51?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZGluaW5nfGVufDB8fHx8MTc1ODM1NzgzMXww&ixlib=rb-4.1.0&q=85",
      alt: "Elegant Dining at La Perla"
    },
    {
      id: 3,
      url: "https://images.unsplash.com/photo-1748355734689-6fc3aa65bb75?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHw0fHxlbGVnYW50JTIwZGluaW5nfGVufDB8fHx8MTc1ODM1NzgzMXww&ixlib=rb-4.1.0&q=85",
      alt: "Restaurant Ambiance"
    }
  ],

  galleryImages: [
    {
      id: 1,
      url: "https://images.unsplash.com/photo-1532117472055-4d0734b51f31?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwxfHxJdGFsaWFuJTIwcmVzdGF1cmFudHxlbnwwfHx8fDE3NTgzMjg0Mjh8MA&ixlib=rb-4.1.0&q=85",
      alt: "Italian Wine and Food"
    },
    {
      id: 2,
      url: "https://images.unsplash.com/photo-1750943041213-db8328856b48?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwyfHxlbGVnYW50JTIwZGluaW5nfGVufDB8fHx8MTc1ODM1NzgzMXww&ixlib=rb-4.1.0&q=85",
      alt: "Gourmet Italian Dish"
    },
    {
      id: 3,
      url: "https://images.pexels.com/photos/1566837/pexels-photo-1566837.jpeg",
      alt: "Fresh Pizza"
    },
    {
      id: 4,
      url: "https://images.unsplash.com/photo-1593548615309-5a45c504f994?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwyfHxJdGFsaWFuJTIwcmVzdGF1cmFudHxlbnwwfHx8fDE3NTgzMjg0Mjh8MA&ixlib=rb-4.1.0&q=85",
      alt: "Outdoor Italian Dining"
    },
    {
      id: 5,
      url: "https://images.pexels.com/photos/905847/pexels-photo-905847.jpeg",
      alt: "Delicious Pizza"
    }
  ],

  hours: {
    monday: { lunch: "12:00 - 14:15", dinner: "18:00 - 22:45" },
    tuesday: { lunch: "12:00 - 14:15", dinner: "18:00 - 22:45" },
    wednesday: { lunch: "12:00 - 14:15", dinner: "18:00 - 22:45" },
    thursday: { lunch: "12:00 - 14:15", dinner: "18:00 - 23:00" },
    friday: { lunch: "12:00 - 14:15", dinner: "18:00 - 23:00" },
    saturday: { lunch: "12:00 - 16:00", dinner: "18:00 - 23:00" },
    sunday: { lunch: "12:00 - 16:00", dinner: "18:00 - 22:45" }
  },

  services: [
    {
      title: "Mit oder ohne Reservierung",
      description: "Unsere Squadra nimmt Reservierungen sowohl zum Mittag- als auch zum Abendessen entgegen, zusätzlich wird eine begrenzte Anzahl an Tischen für spontane walk-ins freigehalten",
      buttonText: "Reservieren",
      buttonAction: "reservation"
    },
    {
      title: "Privatisieren", 
      description: "Wir öffnen unsere Türen für alle Anlässe: Geburtstagsfeiern mit Freunden, Familienabende oder coole Firmenveranstaltungen mit einer vollständigen oder teilweisen Privatisierung bestimmter Bereiche des Restaurants.",
      buttonText: "Anfrage zur Privatisierung",
      buttonAction: "privatization"
    },
    {
      title: "Click & Collect",
      description: "Und wenn du Lust auf köstliche Produkte für zu Hause hast, bieten wir auch Click & Collect an. Bestelle direkt über den Link und hole dir die liebevoll zubereiteten Gerichte ab.",
      buttonText: "Bestellen",
      buttonAction: "order"
    },
    {
      title: "Geschenkgutschein",
      description: "Verwöhne dich selbst, deine Liebsten oder deine besten Freunde mit einem Big Mamma Geschenkgutschein! Ein Jahr lang in allen unseren Restaurants gültig.",
      buttonText: "Jetzt kaufen",
      buttonAction: "gift"
    }
  ],

  navigation: [
    { text: "Home", href: "/" },
    { text: "Menü", href: "/menu" },
    { text: "Reservieren", href: "/reservations" },
    { text: "Privatisierung", href: "/private-events" }
  ],

  socialLinks: [
    { platform: "Instagram", url: "https://www.instagram.com/bigsquadra", icon: "instagram" },
    { platform: "TikTok", url: "https://www.tiktok.com/@bigmammagroup", icon: "tiktok" },
    { platform: "LinkedIn", url: "https://www.linkedin.com/company/bigmammagroup", icon: "linkedin" }
  ]
};