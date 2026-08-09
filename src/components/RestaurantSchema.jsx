import { restaurantData } from "../data/restaurantData";

function RestaurantSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Restaurant",

    name: restaurantData.name,

    description: restaurantData.description,

    url: "https://jardindechina.com",

    telephone: restaurantData.phone,

    servesCuisine: restaurantData.cuisineTypes,

    priceRange: "$$",

    address: {
      "@type": "PostalAddress",
      streetAddress: restaurantData.address.street,
      addressLocality: restaurantData.address.city,
      addressRegion: restaurantData.address.state,
      postalCode: restaurantData.address.zipCode,
      addressCountry: "US",
    },

    geo: {
      "@type": "GeoCoordinates",
      latitude: restaurantData.map.latitude,
      longitude: restaurantData.map.longitude,
    },

    hasMenu: "https://jardindechina.com/menu",

    openingHoursSpecification: restaurantData.hours
    .filter((hours) => !hours.isClosed)
     .map((hours) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${hours.day}`,
     opens: hours.opens,
     closes: hours.closes,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema),
      }}
    />
  );
}

export default RestaurantSchema;