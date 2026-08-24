import pkg from "./package.json" with { type: "json" };

export default {
  name: pkg.name,

  triggers: {
    keywords: [
      "zip code",
      "zipcode",
      "zip codes",
      "postal code",
      "postal codes",
      "pincode",
      "pin code",
      "city",
      "location"
    ]
  },

  query_format: {
    regex: [
      "zip\\s*code\\s+HD_LOCATION.ZIP_CODES.*",

      "postal\\s*code\\s+HD_LOCATION.ZIP_CODES.*",

      "pincode\\s+HD_LOCATION.ZIP_CODES.*",

      "(what|which)\\s+(city|state)\\s+is\\s+(zip|postal)\\s*code\\s+HD_LOCATION.ZIP_CODES.*",

      "(zip|postal)\\s*codes?\\s+(for|in)\\s+HD_LOCATION.CITIES.*",

      "city\\s+lookup\\s+HD_LOCATION.CITIES.*"
    ]
  },

  client: {
    location: pkg.module,

    moduleName:
      pkg.umdName ||
      "HD" + pkg.name,

    baseURL:
      "/" + pkg.name
  },

  format: {
    mainline: true,
    sidebar: true
  },

  permissions: {},

  info: {
    description:
      "Natural-language ZIP code and city lookup using Zippopotam.us."
  }
};