export const restaurantData = {
  name: "Jardin De China",
  shortName: "Jardin",

  tagline: "Chinese-Latin Cuisine",

  description:
    "Chinese and Latin comfort food served in the heart of Corona, Queens.",

  phone: "718-476-3755",
  phoneHref: "tel:7184763755",

  address: {
    street: "37-37 Junction Blvd",
    city: "Corona",
    state: "NY",
    zipCode: "11368",

    get fullAddress() {
      return `${this.street}, ${this.city}, ${this.state} ${this.zipCode}`;
    },
  },

  neighborhood: "Corona, Queens",

  cuisineTypes: [
    "Chinese",
    "Latin",
    "Chinese-Latin",
  ],

  serviceOptions: [
    "Dine-In",
    "Takeout",
    "Large Orders",
  ],

  hours: [
    {
      day: "Monday",
      shortDay: "Mon",
      time: "11:15 AM – 10:30 PM",
      opens: "11:15",
      closes: "22:30",
      isClosed: false,
    },
    {
      day: "Tuesday",
      shortDay: "Tue",
      time: "11:15 AM – 10:30 PM",
      opens: "11:15",
      closes: "22:30",
      isClosed: false,
    },
    {
      day: "Wednesday",
      shortDay: "Wed",
      time: "11:15 AM – 10:30 PM",
      opens: "11:15",
      closes: "22:30",
      isClosed: false,
    },
    {
      day: "Thursday",
      shortDay: "Thu",
      time: "11:15 AM – 10:30 PM",
      opens: "11:15",
      closes: "22:30",
      isClosed: false,
    },
    {
      day: "Friday",
      shortDay: "Fri",
      time: "11:15 AM – 10:30 PM",
      opens: "11:15",
      closes: "22:30",
      isClosed: false,
    },
    {
      day: "Saturday",
      shortDay: "Sat",
      time: "11:15 AM – 10:30 PM",
      opens: "11:15",
      closes: "22:30",
      isClosed: false,
    },
    {
      day: "Sunday",
      shortDay: "Sun",
      time: "11:15 AM – 10:30 PM",
      opens: "11:15",
      closes: "22:30",
      isClosed: false,
    },
  ],

  hoursSummary: "Open Daily 11:15 AM – 10:30 PM",

  notices: {
    hours:
      "Restaurant hours may change. Please call ahead to confirm current hours.",

    menu:
      "Menu items, prices, and availability are subject to change. Please contact the restaurant for the latest information.",

    allergies:
      "Please inform the restaurant of any food allergies before ordering.",

    payment:
      "Please contact the restaurant to confirm currently accepted payment methods.",
  },

  links: {
    website: "https://jardindechina.com",

    googleMaps:
      "https://www.google.com/maps/place/Jardin+De+China/@40.7506405,-73.8701136,16z/data=!3m1!4b1!4m6!3m5!1s0x89c25fb918e57ae3:0x4d976cb79af90693!8m2!3d40.7506405!4d-73.8701136!16s%2Fg%2F11b6gg93_t",

    directions:
      "https://www.google.com/maps/search/?api=1&query=Jardin+De+China+37-37+Junction+Blvd+Corona+NY+11368",

    menu:
      "https://jardindechina.com/menu",
  },

  map: {
    embedUrl:
      "https://www.google.com/maps?q=Jardin%20De%20China%2037-37%20Junction%20Blvd%20Corona%20NY%2011368&output=embed",

    latitude: 40.7506405,
    longitude: -73.8701136,
  },

  seo: {
    homeTitle:
      "Jardin De China | Chinese & Spanish Restaurant in Corona, Queens",

    menuTitle:
      "Jardin De China Menu | Chinese & Spanish Food in Corona, NY",

    galleryTitle:
      "Jardin De China Photos | Food & Restaurant Gallery in Corona, Queens",

    aboutTitle:
      "About Jardin De China | Chinese & Spanish Restaurant in Corona, Queens",

    contactTitle:
      "Jardin De China Hours, Phone & Location | Corona, Queens",

    description:
      "Visit Jardin De China in Corona, Queens for Chinese and Latin comfort food, family meals, takeout, lunch specials, seafood, fried rice, noodles, and neighborhood favorites.",
  },
};

export const restaurantAddress =
  restaurantData.address.fullAddress;