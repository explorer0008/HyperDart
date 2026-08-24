import React, { useEffect, useState } from "react";

const API_BASE = "https://api.zippopotam.us";

const STATE_CODES = {
  alabama: "AL",
  alaska: "AK",
  arizona: "AZ",
  arkansas: "AR",
  california: "CA",
  colorado: "CO",
  connecticut: "CT",
  delaware: "DE",
  florida: "FL",
  georgia: "GA",
  hawaii: "HI",
  idaho: "ID",
  illinois: "IL",
  indiana: "IN",
  iowa: "IA",
  kansas: "KS",
  kentucky: "KY",
  louisiana: "LA",
  maine: "ME",
  maryland: "MD",
  massachusetts: "MA",
  michigan: "MI",
  minnesota: "MN",
  mississippi: "MS",
  missouri: "MO",
  montana: "MT",
  nebraska: "NE",
  nevada: "NV",
  "new hampshire": "NH",
  "new jersey": "NJ",
  "new mexico": "NM",
  "new york": "NY",
  "north carolina": "NC",
  "north dakota": "ND",
  ohio: "OH",
  oklahoma: "OK",
  oregon: "OR",
  pennsylvania: "PA",
  "rhode island": "RI",
  "south carolina": "SC",
  "south dakota": "SD",
  tennessee: "TN",
  texas: "TX",
  utah: "UT",
  vermont: "VT",
  virginia: "VA",
  washington: "WA",
  "west virginia": "WV",
  wisconsin: "WI",
  wyoming: "WY"
};

function getQuery(searchData) {
  return (
    searchData?.query ||
    searchData?.queryTerm ||
    searchData?._processedQuery ||
    ""
  );
}

function getEntity(searchData) {
  if (!Array.isArray(searchData?.entities)) {
    return null;
  }

  return searchData.entities.find(
    (entity) =>
      entity?.entityType === "LOCATION" ||
      entity?.collectionType === "HD_LOCATION"
  ) || searchData.entities[0];
}

function getCountryCode(entity) {
  const info = entity?.entityInfo || {};
  const geo = info?.geo || {};

  const country =
    info.Country ||
    info.country ||
    info.countryCode ||
    geo.countryCode ||
    geo.country ||
    "US";

  const value = String(country).trim().toUpperCase();

  if (value === "UNITED STATES") {
    return "us";
  }

  if (value === "USA") {
    return "us";
  }

  return value.toLowerCase();
}

function getCityInfo(entity) {
  const info = entity?.entityInfo || {};
  const geo = info?.geo || {};

  return {
    city:
      geo.city ||
      info.city ||
      info.City ||
      "",

    state:
      geo.state ||
      info.state ||
      info.State ||
      "",

    stateCode:
      geo.stateAbb ||
      info.stateAbb ||
      info.stateCode ||
      info.StateCode ||
      "",

    countryCode:
      geo.countryCode ||
      info.countryCode ||
      info.CountryCode ||
      "US"
  };
}

function detectLookupType(searchData) {
  const entity = getEntity(searchData);

  if (entity?.collectionName === "ZIP_CODES") {
    return "postal";
  }

  if (entity?.collectionName === "CITIES") {
    return "city";
  }

  const query = getQuery(searchData).toLowerCase();

  if (
    /\b(zip|zipcode|postal|postcode|pincode|pin\s*code)\b/.test(
      query
    ) &&
    /\b\d{3,10}\b/.test(query)
  ) {
    return "postal";
  }

  if (
    /\b(zip|zipcode|postal|postcode|pincode|pin\s*code)s?\b/.test(
      query
    ) &&
    /\b(for|of|in)\b/.test(query)
  ) {
    return "city";
  }

  if (/city\s+lookup/i.test(query)) {
    return "city";
  }

  return "unknown";
}

function extractPostalCode(entity, query) {
  if (entity?.word) {
    const entityWord = String(entity.word).trim();

    if (/\d/.test(entityWord)) {
      return entityWord;
    }
  }

  const match = String(query).match(
    /\b\d{3,10}(?:[-\s]\d{3,4})?\b/
  );

  return match?.[0] || "";
}

function extractCityFromQuery(query) {
  const match = String(query).match(
    /(?:zip|zipcode|zip\s*code|postal|postcode|pincode|pin\s*code)s?\s+(?:for|of|in)\s+(.+?)(?:\s+(?:alabama|alaska|arizona|arkansas|california|colorado|connecticut|delaware|florida|georgia|hawaii|idaho|illinois|indiana|iowa|kansas|kentucky|louisiana|maine|maryland|massachusetts|michigan|minnesota|mississippi|missouri|montana|nebraska|nevada|new\s+hampshire|new\s+jersey|new\s+mexico|new\s+york|north\s+carolina|north\s+dakota|ohio|oklahoma|oregon|pennsylvania|rhode\s+island|south\s+carolina|south\s+dakota|tennessee|texas|utah|vermont|virginia|washington|west\s+virginia|wisconsin|wyoming))?$/i
  );

  if (match?.[1]) {
    return match[1].trim();
  }

  const cityLookup = String(query).match(
    /city\s+lookup\s+(.+)/i
  );

  if (cityLookup?.[1]) {
    return cityLookup[1].trim();
  }

  return "";
}

function extractStateFromQuery(query) {
  const text = String(query).toLowerCase();

  for (const [name, code] of Object.entries(STATE_CODES)) {
    if (text.includes(name)) {
      return code;
    }
  }

  const abbreviation = text.match(
    /\b(AL|AK|AZ|AR|CA|CO|CT|DE|FL|GA|HI|ID|IL|IN|IA|KS|KY|LA|ME|MD|MA|MI|MN|MS|MO|MT|NE|NV|NH|NJ|NM|NY|NC|ND|OH|OK|OR|PA|RI|SC|SD|TN|TX|UT|VT|VA|WA|WV|WI|WY)\b/i
  );

  return abbreviation?.[1]?.toUpperCase() || "";
}

function normalizeStateCode(stateCode, state) {
  if (stateCode) {
    const value = String(stateCode)
      .trim()
      .toUpperCase();

    if (value.includes(".")) {
      const pieces = value.split(".");
      return pieces[pieces.length - 1];
    }

    if (value.length === 2) {
      return value;
    }
  }

  if (state) {
    const normalized = String(state)
      .trim()
      .toLowerCase();

    if (STATE_CODES[normalized]) {
      return STATE_CODES[normalized];
    }
  }

  return "";
}

async function lookupPostal(country, postalCode) {
  const url =
    `${API_BASE}/${encodeURIComponent(country)}/${encodeURIComponent(
      postalCode
    )}`;

  console.log("Postal lookup:", url);

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(
      `Postal code ${postalCode} was not found.`
    );
  }

  return response.json();
}

async function lookupCity(
  country,
  state,
  city
) {
  const url =
    `${API_BASE}/${encodeURIComponent(country)}/${encodeURIComponent(
      state.toLowerCase()
    )}/${encodeURIComponent(city.toLowerCase())}`;

  console.log("City lookup:", url);

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(
      `No postal information was found for ${city}, ${state}.`
    );
  }

  return response.json();
}

function formatResults(data) {
  if (!Array.isArray(data?.places)) {
    return [];
  }

  return data.places.map(
    (place, index) => ({
      id: `${data["post code"] || "location"}-${index}`,

      postalCode:
        data["post code"] || "",

      placeName:
        place["place name"] ||
        "Unknown",

      state:
        place.state || "",

      stateCode:
        place["state abbreviation"] ||
        "",

      country:
        data.country || "",

      countryCode:
        data["country abbreviation"] ||
        "",

      latitude:
        place.latitude || "",

      longitude:
        place.longitude || ""
    })
  );
}

export default function NewComponent({
  searchData,
  messageHandlers
}) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [results, setResults] = useState([]);
  const [lookupType, setLookupType] =
    useState("unknown");

  const query = getQuery(searchData);

  useEffect(() => {
    if (
      typeof messageHandlers?.componentLoaded ===
      "function"
    ) {
      messageHandlers.componentLoaded();
    }
  }, [messageHandlers]);

  useEffect(() => {
    let cancelled = false;

    async function performLookup() {
      if (!searchData) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");
        setResults([]);

        const entity = getEntity(searchData);
        const type = detectLookupType(searchData);

        setLookupType(type);

        console.log(
          "========== ZIP CITY LOOKUP =========="
        );

        console.log("searchData:", searchData);
        console.log("entity:", entity);
        console.log("lookup type:", type);

        const country =
          getCountryCode(entity);

        console.log(
          "country:",
          country
        );

        let data;

        if (type === "postal") {
          const postalCode =
            extractPostalCode(
              entity,
              query
            );

          console.log(
            "postal code:",
            postalCode
          );

          if (!postalCode) {
            throw new Error(
              "No postal code was detected in the query."
            );
          }

          data =
            await lookupPostal(
              country,
              postalCode
            );
        } else if (type === "city") {
          const cityInfo =
            getCityInfo(entity);

          let city =
            cityInfo.city;

          if (!city) {
            city =
              extractCityFromQuery(
                query
              );
          }

          let stateCode =
            normalizeStateCode(
              cityInfo.stateCode,
              cityInfo.state
            );

          const queryState =
            extractStateFromQuery(
              query
            );

          if (queryState) {
            stateCode = queryState;
          }

          console.log(
            "city:",
            city
          );

          console.log(
            "state:",
            stateCode
          );

          if (!city) {
            throw new Error(
              "Could not determine the city."
            );
          }

          if (!stateCode) {
            throw new Error(
              "Could not determine the state or region."
            );
          }

          data =
            await lookupCity(
              country,
              stateCode,
              city
            );
        } else {
          throw new Error(
            "This query could not be classified as a ZIP code or city lookup."
          );
        }

        console.log(
          "API response:",
          data
        );

        const formatted =
          formatResults(data);

        if (!formatted.length) {
          throw new Error(
            "The location lookup returned no results."
          );
        }

        if (!cancelled) {
          setResults(formatted);
        }
      } catch (err) {
        console.error(
          "Lookup error:",
          err
        );

        if (!cancelled) {
          setError(
            err?.message ||
            "Unable to complete the lookup."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    performLookup();

    return () => {
      cancelled = true;
    };
  }, [searchData, query]);

  return (
    <div style={styles.page}>

      <div style={styles.hero}>

        <div style={styles.heroTop}>

          <div style={styles.eyebrow}>
            <span style={styles.dot} />
            LOCATION LOOKUP
          </div>

          <div style={styles.badge}>
            {lookupType === "postal"
              ? "ZIP"
              : lookupType === "city"
              ? "CITY"
              : "LOOKUP"}
          </div>

        </div>

        <h1 style={styles.title}>
          Zip Code
          <br />
          <span style={styles.muted}>
            & City
          </span>
        </h1>

        <p style={styles.subtitle}>
          Find postal locations instantly.
        </p>

      </div>

      <div style={styles.queryCard}>

        <div style={styles.searchIcon}>
          ⌕
        </div>

        <div style={styles.queryInfo}>

          <div style={styles.queryLabel}>
            YOUR SEARCH
          </div>

          <div style={styles.queryText}>
            {query || "Waiting for a query..."}
          </div>

        </div>

      </div>

      {loading && (
        <div style={styles.statusCard}>

          <div style={styles.spinner} />

          <div style={styles.statusTitle}>
            Finding location
          </div>

          <div style={styles.statusText}>
            Resolving postal information...
          </div>

        </div>
      )}

      {!loading && error && (
        <div style={styles.errorCard}>

          <div style={styles.errorIcon}>
            !
          </div>

          <div style={styles.errorContent}>

            <div style={styles.errorTitle}>
              Location not found
            </div>

            <div style={styles.errorText}>
              {error}
            </div>

          </div>

        </div>
      )}

      {!loading &&
        !error &&
        results.length > 0 && (
          <div>

            <div style={styles.resultsHeader}>

              <div>

                <div style={styles.resultsLabel}>
                  RESULTS
                </div>

                <div style={styles.resultsCount}>
                  {results.length}
                  <span style={styles.resultsSmall}>
                    {" "}
                    location
                    {results.length !== 1
                      ? "s"
                      : ""}
                  </span>
                </div>

              </div>

              <div style={styles.live}>
                <span style={styles.liveDot} />
                LIVE
              </div>

            </div>

            <div style={styles.results}>

              {results.map((result) => (
                <div
                  key={result.id}
                  style={styles.resultCard}
                >

                  <div style={styles.resultTop}>

                    <div style={styles.postal}>
                      {result.postalCode}
                    </div>

                    <div style={styles.countryCode}>
                      {result.countryCode}
                    </div>

                  </div>

                  <div style={styles.placeName}>
                    {result.placeName}
                  </div>

                  <div style={styles.state}>
                    {result.state}

                    {result.stateCode
                      ? ` · ${result.stateCode}`
                      : ""}
                  </div>

                  <div style={styles.line} />

                  <div style={styles.details}>

                    <div>
                      <div style={styles.detailLabel}>
                        COUNTRY
                      </div>

                      <div style={styles.detailValue}>
                        {result.country}
                      </div>
                    </div>

                    <div>
                      <div style={styles.detailLabel}>
                        COORDINATES
                      </div>

                      <div style={styles.detailValue}>
                        {result.latitude &&
                        result.longitude
                          ? `${Number(
                              result.latitude
                            ).toFixed(4)}, ${Number(
                              result.longitude
                            ).toFixed(4)}`
                          : "—"}
                      </div>
                    </div>

                  </div>

                </div>
              ))}

            </div>

          </div>
        )}

      <div style={styles.footer}>
        Powered by{" "}
        <strong>
          Zippopotam.us
        </strong>
      </div>

    </div>
  );
}

const styles = {
  page: {
    width: "100%",
    maxWidth: "720px",
    margin: "0 auto",
    padding: "14px",
    boxSizing: "border-box",
    background: "#f7f7f8",
    fontFamily:
      "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    color: "#17191f"
  },

  hero: {
    background:
      "linear-gradient(135deg, #17191f, #252830)",
    borderRadius: "20px",
    padding: "24px",
    color: "#fff",
    boxShadow:
      "0 8px 30px rgba(20,24,35,0.12)"
  },

  heroTop: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "22px"
  },

  eyebrow: {
    display: "flex",
    alignItems: "center",
    gap: "7px",
    fontSize: "10px",
    letterSpacing: "1.5px",
    fontWeight: 700,
    color: "#b7bbc4"
  },

  dot: {
    width: "7px",
    height: "7px",
    borderRadius: "50%",
    background: "#ff5c55"
  },

  badge: {
    padding: "5px 9px",
    borderRadius: "999px",
    fontSize: "9px",
    color: "#b7bbc4",
    background:
      "rgba(255,255,255,0.08)",
    border:
      "1px solid rgba(255,255,255,0.1)"
  },

  title: {
    margin: 0,
    fontSize: "38px",
    lineHeight: "0.98",
    letterSpacing: "-1.7px",
    fontWeight: 750
  },

  muted: {
    color: "#8f949e"
  },

  subtitle: {
    margin: "12px 0 0",
    color: "#989ca5",
    fontSize: "12px"
  },

  queryCard: {
    marginTop: "10px",
    padding: "12px 14px",
    background: "#fff",
    border:
      "1px solid #e1e2e5",
    borderRadius: "15px",
    display: "flex",
    alignItems: "center",
    gap: "11px"
  },

  searchIcon: {
    width: "32px",
    height: "32px",
    borderRadius: "10px",
    background: "#f0f1f3",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "20px",
    color: "#555a63",
    flexShrink: 0
  },

  queryInfo: {
    minWidth: 0
  },

  queryLabel: {
    fontSize: "8px",
    letterSpacing: "1.2px",
    color: "#9b9ea5",
    marginBottom: "3px"
  },

  queryText: {
    fontSize: "14px",
    fontWeight: 650,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  },

  statusCard: {
    marginTop: "10px",
    minHeight: "190px",
    borderRadius: "16px",
    border:
      "1px solid #e2e3e6",
    background: "#fff",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center"
  },

  spinner: {
    width: "26px",
    height: "26px",
    border:
      "3px solid #e5e6e8",
    borderTop:
      "3px solid #17191f",
    borderRadius: "50%",
    animation:
      "spin 0.8s linear infinite",
    marginBottom: "12px"
  },

  statusTitle: {
    fontSize: "16px",
    fontWeight: 700
  },

  statusText: {
    marginTop: "4px",
    fontSize: "11px",
    color: "#8b8e96"
  },

  errorCard: {
    marginTop: "10px",
    minHeight: "130px",
    padding: "20px",
    boxSizing: "border-box",
    borderRadius: "16px",
    border:
      "1px solid #f0d4d2",
    background: "#fff",
    display: "flex",
    alignItems: "center",
    gap: "13px"
  },

  errorIcon: {
    width: "34px",
    height: "34px",
    borderRadius: "10px",
    background: "#fff0ef",
    color: "#df5049",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 800,
    flexShrink: 0
  },

  errorContent: {
    minWidth: 0
  },

  errorTitle: {
    fontSize: "16px",
    fontWeight: 700
  },

  errorText: {
    marginTop: "4px",
    fontSize: "11px",
    color: "#858991",
    lineHeight: 1.4
  },

  resultsHeader: {
    marginTop: "14px",
    padding: "0 3px 9px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between"
  },

  resultsLabel: {
    fontSize: "8px",
    letterSpacing: "1.4px",
    color: "#9699a1",
    fontWeight: 700
  },

  resultsCount: {
    fontSize: "22px",
    fontWeight: 750
  },

  resultsSmall: {
    fontSize: "10px",
    color: "#888c94",
    fontWeight: 500
  },

  live: {
    display: "flex",
    alignItems: "center",
    gap: "5px",
    fontSize: "8px",
    letterSpacing: "1px",
    color: "#7d8189",
    fontWeight: 700
  },

  liveDot: {
    width: "6px",
    height: "6px",
    borderRadius: "50%",
    background: "#36a269"
  },

  results: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "10px"
  },

  resultCard: {
    background: "#fff",
    border:
      "1px solid #e1e2e5",
    borderRadius: "16px",
    padding: "16px"
  },

  resultTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },

  postal: {
    padding: "6px 9px",
    borderRadius: "8px",
    background: "#17191f",
    color: "#fff",
    fontSize: "12px",
    fontWeight: 750
  },

  countryCode: {
    fontSize: "9px",
    color: "#999ca3",
    fontWeight: 700,
    letterSpacing: "1px"
  },

  placeName: {
    marginTop: "13px",
    fontSize: "19px",
    fontWeight: 720
  },

  state: {
    marginTop: "4px",
    fontSize: "11px",
    color: "#737780"
  },

  line: {
    height: "1px",
    background: "#eeeeef",
    margin: "14px 0"
  },

  details: {
    display: "grid",
    gridTemplateColumns: "1fr 1.3fr",
    gap: "10px"
  },

  detailLabel: {
    fontSize: "7px",
    letterSpacing: "1px",
    color: "#a0a3aa",
    fontWeight: 700,
    marginBottom: "3px"
  },

  detailValue: {
    fontSize: "10px",
    color: "#50545d"
  },

  footer: {
    padding: "14px 0 4px",
    textAlign: "center",
    fontSize: "8px",
    color: "#a0a3aa"
  }
};