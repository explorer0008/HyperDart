var D1 = Object.defineProperty;
var N1 = (n, l, i) => l in n ? D1(n, l, { enumerable: !0, configurable: !0, writable: !0, value: i }) : n[l] = i;
var fi = (n, l, i) => N1(n, typeof l != "symbol" ? l + "" : l, i);
function B1(n, l) {
  for (var i = 0; i < l.length; i++) {
    const o = l[i];
    if (typeof o != "string" && !Array.isArray(o)) {
      for (const s in o)
        if (s !== "default" && !(s in n)) {
          const f = Object.getOwnPropertyDescriptor(o, s);
          f && Object.defineProperty(n, s, f.get ? f : {
            enumerable: !0,
            get: () => o[s]
          });
        }
    }
  }
  return Object.freeze(Object.defineProperty(n, Symbol.toStringTag, { value: "Module" }));
}
function Qf(n) {
  return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default") ? n.default : n;
}
var of = { exports: {} }, di = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Rg;
function U1() {
  if (Rg) return di;
  Rg = 1;
  var n = Symbol.for("react.transitional.element"), l = Symbol.for("react.fragment");
  function i(o, s, f) {
    var d = null;
    if (f !== void 0 && (d = "" + f), s.key !== void 0 && (d = "" + s.key), "key" in s) {
      f = {};
      for (var h in s)
        h !== "key" && (f[h] = s[h]);
    } else f = s;
    return s = f.ref, {
      $$typeof: n,
      type: o,
      key: d,
      ref: s !== void 0 ? s : null,
      props: f
    };
  }
  return di.Fragment = l, di.jsx = i, di.jsxs = i, di;
}
var Ag;
function k1() {
  return Ag || (Ag = 1, of.exports = U1()), of.exports;
}
var K = k1(), uf = { exports: {} }, ye = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Og;
function L1() {
  if (Og) return ye;
  Og = 1;
  var n = Symbol.for("react.transitional.element"), l = Symbol.for("react.portal"), i = Symbol.for("react.fragment"), o = Symbol.for("react.strict_mode"), s = Symbol.for("react.profiler"), f = Symbol.for("react.consumer"), d = Symbol.for("react.context"), h = Symbol.for("react.forward_ref"), m = Symbol.for("react.suspense"), g = Symbol.for("react.memo"), v = Symbol.for("react.lazy"), y = Symbol.for("react.activity"), C = Symbol.iterator;
  function R(O) {
    return O === null || typeof O != "object" ? null : (O = C && O[C] || O["@@iterator"], typeof O == "function" ? O : null);
  }
  var T = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, E = Object.assign, M = {};
  function _(O, G, te) {
    this.props = O, this.context = G, this.refs = M, this.updater = te || T;
  }
  _.prototype.isReactComponent = {}, _.prototype.setState = function(O, G) {
    if (typeof O != "object" && typeof O != "function" && O != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, O, G, "setState");
  }, _.prototype.forceUpdate = function(O) {
    this.updater.enqueueForceUpdate(this, O, "forceUpdate");
  };
  function H() {
  }
  H.prototype = _.prototype;
  function D(O, G, te) {
    this.props = O, this.context = G, this.refs = M, this.updater = te || T;
  }
  var U = D.prototype = new H();
  U.constructor = D, E(U, _.prototype), U.isPureReactComponent = !0;
  var z = Array.isArray;
  function Y() {
  }
  var $ = { H: null, A: null, T: null, S: null }, F = Object.prototype.hasOwnProperty;
  function I(O, G, te) {
    var ae = te.ref;
    return {
      $$typeof: n,
      type: O,
      key: G,
      ref: ae !== void 0 ? ae : null,
      props: te
    };
  }
  function S(O, G) {
    return I(O.type, G, O.props);
  }
  function Q(O) {
    return typeof O == "object" && O !== null && O.$$typeof === n;
  }
  function ee(O) {
    var G = { "=": "=0", ":": "=2" };
    return "$" + O.replace(/[=:]/g, function(te) {
      return G[te];
    });
  }
  var le = /\/+/g;
  function ie(O, G) {
    return typeof O == "object" && O !== null && O.key != null ? ee("" + O.key) : G.toString(36);
  }
  function ne(O) {
    switch (O.status) {
      case "fulfilled":
        return O.value;
      case "rejected":
        throw O.reason;
      default:
        switch (typeof O.status == "string" ? O.then(Y, Y) : (O.status = "pending", O.then(
          function(G) {
            O.status === "pending" && (O.status = "fulfilled", O.value = G);
          },
          function(G) {
            O.status === "pending" && (O.status = "rejected", O.reason = G);
          }
        )), O.status) {
          case "fulfilled":
            return O.value;
          case "rejected":
            throw O.reason;
        }
    }
    throw O;
  }
  function N(O, G, te, ae, fe) {
    var he = typeof O;
    (he === "undefined" || he === "boolean") && (O = null);
    var xe = !1;
    if (O === null) xe = !0;
    else
      switch (he) {
        case "bigint":
        case "string":
        case "number":
          xe = !0;
          break;
        case "object":
          switch (O.$$typeof) {
            case n:
            case l:
              xe = !0;
              break;
            case v:
              return xe = O._init, N(
                xe(O._payload),
                G,
                te,
                ae,
                fe
              );
          }
      }
    if (xe)
      return fe = fe(O), xe = ae === "" ? "." + ie(O, 0) : ae, z(fe) ? (te = "", xe != null && (te = xe.replace(le, "$&/") + "/"), N(fe, G, te, "", function(vn) {
        return vn;
      })) : fe != null && (Q(fe) && (fe = S(
        fe,
        te + (fe.key == null || O && O.key === fe.key ? "" : ("" + fe.key).replace(
          le,
          "$&/"
        ) + "/") + xe
      )), G.push(fe)), 1;
    xe = 0;
    var We = ae === "" ? "." : ae + ":";
    if (z(O))
      for (var $e = 0; $e < O.length; $e++)
        ae = O[$e], he = We + ie(ae, $e), xe += N(
          ae,
          G,
          te,
          he,
          fe
        );
    else if ($e = R(O), typeof $e == "function")
      for (O = $e.call(O), $e = 0; !(ae = O.next()).done; )
        ae = ae.value, he = We + ie(ae, $e++), xe += N(
          ae,
          G,
          te,
          he,
          fe
        );
    else if (he === "object") {
      if (typeof O.then == "function")
        return N(
          ne(O),
          G,
          te,
          ae,
          fe
        );
      throw G = String(O), Error(
        "Objects are not valid as a React child (found: " + (G === "[object Object]" ? "object with keys {" + Object.keys(O).join(", ") + "}" : G) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return xe;
  }
  function W(O, G, te) {
    if (O == null) return O;
    var ae = [], fe = 0;
    return N(O, ae, "", "", function(he) {
      return G.call(te, he, fe++);
    }), ae;
  }
  function P(O) {
    if (O._status === -1) {
      var G = O._result;
      G = G(), G.then(
        function(te) {
          (O._status === 0 || O._status === -1) && (O._status = 1, O._result = te);
        },
        function(te) {
          (O._status === 0 || O._status === -1) && (O._status = 2, O._result = te);
        }
      ), O._status === -1 && (O._status = 0, O._result = G);
    }
    if (O._status === 1) return O._result.default;
    throw O._result;
  }
  var re = typeof reportError == "function" ? reportError : function(O) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var G = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof O == "object" && O !== null && typeof O.message == "string" ? String(O.message) : String(O),
        error: O
      });
      if (!window.dispatchEvent(G)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", O);
      return;
    }
    console.error(O);
  }, me = {
    map: W,
    forEach: function(O, G, te) {
      W(
        O,
        function() {
          G.apply(this, arguments);
        },
        te
      );
    },
    count: function(O) {
      var G = 0;
      return W(O, function() {
        G++;
      }), G;
    },
    toArray: function(O) {
      return W(O, function(G) {
        return G;
      }) || [];
    },
    only: function(O) {
      if (!Q(O))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return O;
    }
  };
  return ye.Activity = y, ye.Children = me, ye.Component = _, ye.Fragment = i, ye.Profiler = s, ye.PureComponent = D, ye.StrictMode = o, ye.Suspense = m, ye.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = $, ye.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(O) {
      return $.H.useMemoCache(O);
    }
  }, ye.cache = function(O) {
    return function() {
      return O.apply(null, arguments);
    };
  }, ye.cacheSignal = function() {
    return null;
  }, ye.cloneElement = function(O, G, te) {
    if (O == null)
      throw Error(
        "The argument must be a React element, but you passed " + O + "."
      );
    var ae = E({}, O.props), fe = O.key;
    if (G != null)
      for (he in G.key !== void 0 && (fe = "" + G.key), G)
        !F.call(G, he) || he === "key" || he === "__self" || he === "__source" || he === "ref" && G.ref === void 0 || (ae[he] = G[he]);
    var he = arguments.length - 2;
    if (he === 1) ae.children = te;
    else if (1 < he) {
      for (var xe = Array(he), We = 0; We < he; We++)
        xe[We] = arguments[We + 2];
      ae.children = xe;
    }
    return I(O.type, fe, ae);
  }, ye.createContext = function(O) {
    return O = {
      $$typeof: d,
      _currentValue: O,
      _currentValue2: O,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, O.Provider = O, O.Consumer = {
      $$typeof: f,
      _context: O
    }, O;
  }, ye.createElement = function(O, G, te) {
    var ae, fe = {}, he = null;
    if (G != null)
      for (ae in G.key !== void 0 && (he = "" + G.key), G)
        F.call(G, ae) && ae !== "key" && ae !== "__self" && ae !== "__source" && (fe[ae] = G[ae]);
    var xe = arguments.length - 2;
    if (xe === 1) fe.children = te;
    else if (1 < xe) {
      for (var We = Array(xe), $e = 0; $e < xe; $e++)
        We[$e] = arguments[$e + 2];
      fe.children = We;
    }
    if (O && O.defaultProps)
      for (ae in xe = O.defaultProps, xe)
        fe[ae] === void 0 && (fe[ae] = xe[ae]);
    return I(O, he, fe);
  }, ye.createRef = function() {
    return { current: null };
  }, ye.forwardRef = function(O) {
    return { $$typeof: h, render: O };
  }, ye.isValidElement = Q, ye.lazy = function(O) {
    return {
      $$typeof: v,
      _payload: { _status: -1, _result: O },
      _init: P
    };
  }, ye.memo = function(O, G) {
    return {
      $$typeof: g,
      type: O,
      compare: G === void 0 ? null : G
    };
  }, ye.startTransition = function(O) {
    var G = $.T, te = {};
    $.T = te;
    try {
      var ae = O(), fe = $.S;
      fe !== null && fe(te, ae), typeof ae == "object" && ae !== null && typeof ae.then == "function" && ae.then(Y, re);
    } catch (he) {
      re(he);
    } finally {
      G !== null && te.types !== null && (G.types = te.types), $.T = G;
    }
  }, ye.unstable_useCacheRefresh = function() {
    return $.H.useCacheRefresh();
  }, ye.use = function(O) {
    return $.H.use(O);
  }, ye.useActionState = function(O, G, te) {
    return $.H.useActionState(O, G, te);
  }, ye.useCallback = function(O, G) {
    return $.H.useCallback(O, G);
  }, ye.useContext = function(O) {
    return $.H.useContext(O);
  }, ye.useDebugValue = function() {
  }, ye.useDeferredValue = function(O, G) {
    return $.H.useDeferredValue(O, G);
  }, ye.useEffect = function(O, G) {
    return $.H.useEffect(O, G);
  }, ye.useEffectEvent = function(O) {
    return $.H.useEffectEvent(O);
  }, ye.useId = function() {
    return $.H.useId();
  }, ye.useImperativeHandle = function(O, G, te) {
    return $.H.useImperativeHandle(O, G, te);
  }, ye.useInsertionEffect = function(O, G) {
    return $.H.useInsertionEffect(O, G);
  }, ye.useLayoutEffect = function(O, G) {
    return $.H.useLayoutEffect(O, G);
  }, ye.useMemo = function(O, G) {
    return $.H.useMemo(O, G);
  }, ye.useOptimistic = function(O, G) {
    return $.H.useOptimistic(O, G);
  }, ye.useReducer = function(O, G, te) {
    return $.H.useReducer(O, G, te);
  }, ye.useRef = function(O) {
    return $.H.useRef(O);
  }, ye.useState = function(O) {
    return $.H.useState(O);
  }, ye.useSyncExternalStore = function(O, G, te) {
    return $.H.useSyncExternalStore(
      O,
      G,
      te
    );
  }, ye.useTransition = function() {
    return $.H.useTransition();
  }, ye.version = "19.2.8", ye;
}
var Mg;
function Kf() {
  return Mg || (Mg = 1, uf.exports = L1()), uf.exports;
}
var x = Kf();
const ce = /* @__PURE__ */ Qf(x), Su = /* @__PURE__ */ B1({
  __proto__: null,
  default: ce
}, [x]), Vy = "https://api.zippopotam.us", wf = {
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
function Xy(n) {
  return (n == null ? void 0 : n.query) || (n == null ? void 0 : n.queryTerm) || (n == null ? void 0 : n._processedQuery) || "";
}
function Qy(n) {
  return Array.isArray(n == null ? void 0 : n.entities) ? n.entities.find(
    (l) => (l == null ? void 0 : l.entityType) === "LOCATION" || (l == null ? void 0 : l.collectionType) === "HD_LOCATION"
  ) || n.entities[0] : null;
}
function j1(n) {
  const l = (n == null ? void 0 : n.entityInfo) || {}, i = (l == null ? void 0 : l.geo) || {}, o = l.Country || l.country || l.countryCode || i.countryCode || i.country || "US", s = String(o).trim().toUpperCase();
  return s === "UNITED STATES" || s === "USA" ? "us" : s.toLowerCase();
}
function H1(n) {
  const l = (n == null ? void 0 : n.entityInfo) || {}, i = (l == null ? void 0 : l.geo) || {};
  return {
    city: i.city || l.city || l.City || "",
    state: i.state || l.state || l.State || "",
    stateCode: i.stateAbb || l.stateAbb || l.stateCode || l.StateCode || "",
    countryCode: i.countryCode || l.countryCode || l.CountryCode || "US"
  };
}
function $1(n) {
  const l = Qy(n);
  if ((l == null ? void 0 : l.collectionName) === "ZIP_CODES")
    return "postal";
  if ((l == null ? void 0 : l.collectionName) === "CITIES")
    return "city";
  const i = Xy(n).toLowerCase();
  return /\b(zip|zipcode|postal|postcode|pincode|pin\s*code)\b/.test(
    i
  ) && /\b\d{3,10}\b/.test(i) ? "postal" : /\b(zip|zipcode|postal|postcode|pincode|pin\s*code)s?\b/.test(
    i
  ) && /\b(for|of|in)\b/.test(i) || /city\s+lookup/i.test(i) ? "city" : "unknown";
}
function q1(n, l) {
  if (n != null && n.word) {
    const o = String(n.word).trim();
    if (/\d/.test(o))
      return o;
  }
  const i = String(l).match(
    /\b\d{3,10}(?:[-\s]\d{3,4})?\b/
  );
  return (i == null ? void 0 : i[0]) || "";
}
function Y1(n) {
  const l = String(n).match(
    /(?:zip|zipcode|zip\s*code|postal|postcode|pincode|pin\s*code)s?\s+(?:for|of|in)\s+(.+?)(?:\s+(?:alabama|alaska|arizona|arkansas|california|colorado|connecticut|delaware|florida|georgia|hawaii|idaho|illinois|indiana|iowa|kansas|kentucky|louisiana|maine|maryland|massachusetts|michigan|minnesota|mississippi|missouri|montana|nebraska|nevada|new\s+hampshire|new\s+jersey|new\s+mexico|new\s+york|north\s+carolina|north\s+dakota|ohio|oklahoma|oregon|pennsylvania|rhode\s+island|south\s+carolina|south\s+dakota|tennessee|texas|utah|vermont|virginia|washington|west\s+virginia|wisconsin|wyoming))?$/i
  );
  if (l != null && l[1])
    return l[1].trim();
  const i = String(n).match(
    /city\s+lookup\s+(.+)/i
  );
  return i != null && i[1] ? i[1].trim() : "";
}
function G1(n) {
  var o;
  const l = String(n).toLowerCase();
  for (const [s, f] of Object.entries(wf))
    if (l.includes(s))
      return f;
  const i = l.match(
    /\b(AL|AK|AZ|AR|CA|CO|CT|DE|FL|GA|HI|ID|IL|IN|IA|KS|KY|LA|ME|MD|MA|MI|MN|MS|MO|MT|NE|NV|NH|NJ|NM|NY|NC|ND|OH|OK|OR|PA|RI|SC|SD|TN|TX|UT|VT|VA|WA|WV|WI|WY)\b/i
  );
  return ((o = i == null ? void 0 : i[1]) == null ? void 0 : o.toUpperCase()) || "";
}
function V1(n, l) {
  if (n) {
    const i = String(n).trim().toUpperCase();
    if (i.includes(".")) {
      const o = i.split(".");
      return o[o.length - 1];
    }
    if (i.length === 2)
      return i;
  }
  if (l) {
    const i = String(l).trim().toLowerCase();
    if (wf[i])
      return wf[i];
  }
  return "";
}
async function X1(n, l) {
  const i = `${Vy}/${encodeURIComponent(n)}/${encodeURIComponent(
    l
  )}`;
  console.log("Postal lookup:", i);
  const o = await fetch(i);
  if (!o.ok)
    throw new Error(
      `Postal code ${l} was not found.`
    );
  return o.json();
}
async function Q1(n, l, i) {
  const o = `${Vy}/${encodeURIComponent(n)}/${encodeURIComponent(
    l.toLowerCase()
  )}/${encodeURIComponent(i.toLowerCase())}`;
  console.log("City lookup:", o);
  const s = await fetch(o);
  if (!s.ok)
    throw new Error(
      `No postal information was found for ${i}, ${l}.`
    );
  return s.json();
}
function K1(n) {
  return Array.isArray(n == null ? void 0 : n.places) ? n.places.map(
    (l, i) => ({
      id: `${n["post code"] || "location"}-${i}`,
      postalCode: n["post code"] || "",
      placeName: l["place name"] || "Unknown",
      state: l.state || "",
      stateCode: l["state abbreviation"] || "",
      country: n.country || "",
      countryCode: n["country abbreviation"] || "",
      latitude: l.latitude || "",
      longitude: l.longitude || ""
    })
  ) : [];
}
function Z1({
  searchData: n,
  messageHandlers: l
}) {
  const [i, o] = x.useState(!0), [s, f] = x.useState(""), [d, h] = x.useState([]), [m, g] = x.useState("unknown"), v = Xy(n);
  return x.useEffect(() => {
    typeof (l == null ? void 0 : l.componentLoaded) == "function" && l.componentLoaded();
  }, [l]), x.useEffect(() => {
    let y = !1;
    async function C() {
      if (!n) {
        o(!1);
        return;
      }
      try {
        o(!0), f(""), h([]);
        const R = Qy(n), T = $1(n);
        g(T), console.log(
          "========== ZIP CITY LOOKUP =========="
        ), console.log("searchData:", n), console.log("entity:", R), console.log("lookup type:", T);
        const E = j1(R);
        console.log(
          "country:",
          E
        );
        let M;
        if (T === "postal") {
          const H = q1(
            R,
            v
          );
          if (console.log(
            "postal code:",
            H
          ), !H)
            throw new Error(
              "No postal code was detected in the query."
            );
          M = await X1(
            E,
            H
          );
        } else if (T === "city") {
          const H = H1(R);
          let D = H.city;
          D || (D = Y1(
            v
          ));
          let U = V1(
            H.stateCode,
            H.state
          );
          const z = G1(
            v
          );
          if (z && (U = z), console.log(
            "city:",
            D
          ), console.log(
            "state:",
            U
          ), !D)
            throw new Error(
              "Could not determine the city."
            );
          if (!U)
            throw new Error(
              "Could not determine the state or region."
            );
          M = await Q1(
            E,
            U,
            D
          );
        } else
          throw new Error(
            "This query could not be classified as a ZIP code or city lookup."
          );
        console.log(
          "API response:",
          M
        );
        const _ = K1(M);
        if (!_.length)
          throw new Error(
            "The location lookup returned no results."
          );
        y || h(_);
      } catch (R) {
        console.error(
          "Lookup error:",
          R
        ), y || f(
          (R == null ? void 0 : R.message) || "Unable to complete the lookup."
        );
      } finally {
        y || o(!1);
      }
    }
    return C(), () => {
      y = !0;
    };
  }, [n, v]), /* @__PURE__ */ K.jsxs("div", { style: ve.page, children: [
    /* @__PURE__ */ K.jsxs("div", { style: ve.hero, children: [
      /* @__PURE__ */ K.jsxs("div", { style: ve.heroTop, children: [
        /* @__PURE__ */ K.jsxs("div", { style: ve.eyebrow, children: [
          /* @__PURE__ */ K.jsx("span", { style: ve.dot }),
          "LOCATION LOOKUP"
        ] }),
        /* @__PURE__ */ K.jsx("div", { style: ve.badge, children: m === "postal" ? "ZIP" : m === "city" ? "CITY" : "LOOKUP" })
      ] }),
      /* @__PURE__ */ K.jsxs("h1", { style: ve.title, children: [
        "Zip Code",
        /* @__PURE__ */ K.jsx("br", {}),
        /* @__PURE__ */ K.jsx("span", { style: ve.muted, children: "& City" })
      ] }),
      /* @__PURE__ */ K.jsx("p", { style: ve.subtitle, children: "Find postal locations instantly." })
    ] }),
    /* @__PURE__ */ K.jsxs("div", { style: ve.queryCard, children: [
      /* @__PURE__ */ K.jsx("div", { style: ve.searchIcon, children: "⌕" }),
      /* @__PURE__ */ K.jsxs("div", { style: ve.queryInfo, children: [
        /* @__PURE__ */ K.jsx("div", { style: ve.queryLabel, children: "YOUR SEARCH" }),
        /* @__PURE__ */ K.jsx("div", { style: ve.queryText, children: v || "Waiting for a query..." })
      ] })
    ] }),
    i && /* @__PURE__ */ K.jsxs("div", { style: ve.statusCard, children: [
      /* @__PURE__ */ K.jsx("div", { style: ve.spinner }),
      /* @__PURE__ */ K.jsx("div", { style: ve.statusTitle, children: "Finding location" }),
      /* @__PURE__ */ K.jsx("div", { style: ve.statusText, children: "Resolving postal information..." })
    ] }),
    !i && s && /* @__PURE__ */ K.jsxs("div", { style: ve.errorCard, children: [
      /* @__PURE__ */ K.jsx("div", { style: ve.errorIcon, children: "!" }),
      /* @__PURE__ */ K.jsxs("div", { style: ve.errorContent, children: [
        /* @__PURE__ */ K.jsx("div", { style: ve.errorTitle, children: "Location not found" }),
        /* @__PURE__ */ K.jsx("div", { style: ve.errorText, children: s })
      ] })
    ] }),
    !i && !s && d.length > 0 && /* @__PURE__ */ K.jsxs("div", { children: [
      /* @__PURE__ */ K.jsxs("div", { style: ve.resultsHeader, children: [
        /* @__PURE__ */ K.jsxs("div", { children: [
          /* @__PURE__ */ K.jsx("div", { style: ve.resultsLabel, children: "RESULTS" }),
          /* @__PURE__ */ K.jsxs("div", { style: ve.resultsCount, children: [
            d.length,
            /* @__PURE__ */ K.jsxs("span", { style: ve.resultsSmall, children: [
              " ",
              "location",
              d.length !== 1 ? "s" : ""
            ] })
          ] })
        ] }),
        /* @__PURE__ */ K.jsxs("div", { style: ve.live, children: [
          /* @__PURE__ */ K.jsx("span", { style: ve.liveDot }),
          "LIVE"
        ] })
      ] }),
      /* @__PURE__ */ K.jsx("div", { style: ve.results, children: d.map((y) => /* @__PURE__ */ K.jsxs(
        "div",
        {
          style: ve.resultCard,
          children: [
            /* @__PURE__ */ K.jsxs("div", { style: ve.resultTop, children: [
              /* @__PURE__ */ K.jsx("div", { style: ve.postal, children: y.postalCode }),
              /* @__PURE__ */ K.jsx("div", { style: ve.countryCode, children: y.countryCode })
            ] }),
            /* @__PURE__ */ K.jsx("div", { style: ve.placeName, children: y.placeName }),
            /* @__PURE__ */ K.jsxs("div", { style: ve.state, children: [
              y.state,
              y.stateCode ? ` · ${y.stateCode}` : ""
            ] }),
            /* @__PURE__ */ K.jsx("div", { style: ve.line }),
            /* @__PURE__ */ K.jsxs("div", { style: ve.details, children: [
              /* @__PURE__ */ K.jsxs("div", { children: [
                /* @__PURE__ */ K.jsx("div", { style: ve.detailLabel, children: "COUNTRY" }),
                /* @__PURE__ */ K.jsx("div", { style: ve.detailValue, children: y.country })
              ] }),
              /* @__PURE__ */ K.jsxs("div", { children: [
                /* @__PURE__ */ K.jsx("div", { style: ve.detailLabel, children: "COORDINATES" }),
                /* @__PURE__ */ K.jsx("div", { style: ve.detailValue, children: y.latitude && y.longitude ? `${Number(
                  y.latitude
                ).toFixed(4)}, ${Number(
                  y.longitude
                ).toFixed(4)}` : "—" })
              ] })
            ] })
          ]
        },
        y.id
      )) })
    ] }),
    /* @__PURE__ */ K.jsxs("div", { style: ve.footer, children: [
      "Powered by",
      " ",
      /* @__PURE__ */ K.jsx("strong", { children: "Zippopotam.us" })
    ] })
  ] });
}
const ve = {
  page: {
    width: "100%",
    maxWidth: "720px",
    margin: "0 auto",
    padding: "14px",
    boxSizing: "border-box",
    background: "#f7f7f8",
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    color: "#17191f"
  },
  hero: {
    background: "linear-gradient(135deg, #17191f, #252830)",
    borderRadius: "20px",
    padding: "24px",
    color: "#fff",
    boxShadow: "0 8px 30px rgba(20,24,35,0.12)"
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
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.1)"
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
    border: "1px solid #e1e2e5",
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
    border: "1px solid #e2e3e6",
    background: "#fff",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center"
  },
  spinner: {
    width: "26px",
    height: "26px",
    border: "3px solid #e5e6e8",
    borderTop: "3px solid #17191f",
    borderRadius: "50%",
    animation: "spin 0.8s linear infinite",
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
    border: "1px solid #f0d4d2",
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
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "10px"
  },
  resultCard: {
    background: "#fff",
    border: "1px solid #e1e2e5",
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
/**
 * react-router v7.18.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
var Zf = /^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i, Ky = /^[\\/]{2}/;
function J1(n, l) {
  return l + n.replace(/\\/g, "/");
}
var zg = "popstate";
function wg(n) {
  return typeof n == "object" && n != null && "pathname" in n && "search" in n && "hash" in n && "state" in n && "key" in n;
}
function W1(n = {}) {
  function l(o, s) {
    var g;
    let f = (g = s.state) == null ? void 0 : g.masked, { pathname: d, search: h, hash: m } = f || o.location;
    return _f(
      "",
      { pathname: d, search: h, hash: m },
      // state defaults to `null` because `window.history.state` does
      s.state && s.state.usr || null,
      s.state && s.state.key || "default",
      f ? {
        pathname: o.location.pathname,
        search: o.location.search,
        hash: o.location.hash
      } : void 0
    );
  }
  function i(o, s) {
    return typeof s == "string" ? s : Ei(s);
  }
  return I1(
    l,
    i,
    null,
    n
  );
}
function Je(n, l) {
  if (n === !1 || n === null || typeof n > "u")
    throw new Error(l);
}
function Ln(n, l) {
  if (!n) {
    typeof console < "u" && console.warn(l);
    try {
      throw new Error(l);
    } catch {
    }
  }
}
function F1() {
  return Math.random().toString(36).substring(2, 10);
}
function _g(n, l) {
  return {
    usr: n.state,
    key: n.key,
    idx: l,
    masked: n.mask ? {
      pathname: n.pathname,
      search: n.search,
      hash: n.hash
    } : void 0
  };
}
function _f(n, l, i = null, o, s) {
  return {
    pathname: typeof n == "string" ? n : n.pathname,
    search: "",
    hash: "",
    ...typeof l == "string" ? mr(l) : l,
    state: i,
    // TODO: This could be cleaned up.  push/replace should probably just take
    // full Locations now and avoid the need to run through this flow at all
    // But that's a pretty big refactor to the current test suite so going to
    // keep as is for the time being and just let any incoming keys take precedence
    key: l && l.key || o || F1(),
    mask: s
  };
}
function Ei({
  pathname: n = "/",
  search: l = "",
  hash: i = ""
}) {
  return l && l !== "?" && (n += l.charAt(0) === "?" ? l : "?" + l), i && i !== "#" && (n += i.charAt(0) === "#" ? i : "#" + i), n;
}
function mr(n) {
  let l = {};
  if (n) {
    let i = n.indexOf("#");
    i >= 0 && (l.hash = n.substring(i), n = n.substring(0, i));
    let o = n.indexOf("?");
    o >= 0 && (l.search = n.substring(o), n = n.substring(0, o)), n && (l.pathname = n);
  }
  return l;
}
function I1(n, l, i, o = {}) {
  let { window: s = document.defaultView, v5Compat: f = !1 } = o, d = s.history, h = "POP", m = null, g = v();
  g == null && (g = 0, d.replaceState({ ...d.state, idx: g }, ""));
  function v() {
    return (d.state || { idx: null }).idx;
  }
  function y() {
    h = "POP";
    let M = v(), _ = M == null ? null : M - g;
    g = M, m && m({ action: h, location: E.location, delta: _ });
  }
  function C(M, _) {
    h = "PUSH";
    let H = wg(M) ? M : _f(E.location, M, _);
    g = v() + 1;
    let D = _g(H, g), U = E.createHref(H.mask || H);
    try {
      d.pushState(D, "", U);
    } catch (z) {
      if (z instanceof DOMException && z.name === "DataCloneError")
        throw z;
      s.location.assign(U);
    }
    f && m && m({ action: h, location: E.location, delta: 1 });
  }
  function R(M, _) {
    h = "REPLACE";
    let H = wg(M) ? M : _f(E.location, M, _);
    g = v();
    let D = _g(H, g), U = E.createHref(H.mask || H);
    d.replaceState(D, "", U), f && m && m({ action: h, location: E.location, delta: 0 });
  }
  function T(M) {
    return P1(s, M);
  }
  let E = {
    get action() {
      return h;
    },
    get location() {
      return n(s, d);
    },
    listen(M) {
      if (m)
        throw new Error("A history only accepts one active listener");
      return s.addEventListener(zg, y), m = M, () => {
        s.removeEventListener(zg, y), m = null;
      };
    },
    createHref(M) {
      return l(s, M);
    },
    createURL: T,
    encodeLocation(M) {
      let _ = T(M);
      return {
        pathname: _.pathname,
        search: _.search,
        hash: _.hash
      };
    },
    push: C,
    replace: R,
    go(M) {
      return d.go(M);
    }
  };
  return E;
}
function P1(n, l, i = !1) {
  let o = "http://localhost";
  n && (o = n.location.origin !== "null" ? n.location.origin : n.location.href), Je(o, "No window.location.(origin|href) available to create URL");
  let s = typeof l == "string" ? l : Ei(l);
  return s = s.replace(/ $/, "%20"), !i && Ky.test(s) && (s = o + s), new URL(s, o);
}
function Zy(n, l, i = "/") {
  return eS(n, l, i, !1);
}
function eS(n, l, i, o, s) {
  let f = typeof l == "string" ? mr(l) : l, d = ia(f.pathname || "/", i);
  if (d == null)
    return null;
  let h = tS(n), m = null, g = dS(d);
  for (let v = 0; m == null && v < h.length; ++v)
    m = fS(
      h[v],
      g,
      o
    );
  return m;
}
function tS(n) {
  let l = Jy(n);
  return nS(l), l;
}
function Jy(n, l = [], i = [], o = "", s = !1) {
  let f = (d, h, m = s, g) => {
    let v = {
      relativePath: g === void 0 ? d.path || "" : g,
      caseSensitive: d.caseSensitive === !0,
      childrenIndex: h,
      route: d
    };
    if (v.relativePath.startsWith("/")) {
      if (!v.relativePath.startsWith(o) && m)
        return;
      Je(
        v.relativePath.startsWith(o),
        `Absolute route path "${v.relativePath}" nested under path "${o}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`
      ), v.relativePath = v.relativePath.slice(o.length);
    }
    let y = Cn([o, v.relativePath]), C = i.concat(v);
    d.children && d.children.length > 0 && (Je(
      // Our types know better, but runtime JS may not!
      // @ts-expect-error
      d.index !== !0,
      `Index routes must not have child routes. Please remove all child routes from route path "${y}".`
    ), Jy(
      d.children,
      l,
      C,
      y,
      m
    )), !(d.path == null && !d.index) && l.push({
      path: y,
      score: sS(y, d.index),
      routesMeta: C.map((R, T) => {
        let [E, M] = Iy(
          R.relativePath,
          R.caseSensitive,
          T === C.length - 1
        );
        return {
          ...R,
          matcher: E,
          compiledParams: M
        };
      })
    });
  };
  return n.forEach((d, h) => {
    var m;
    if (d.path === "" || !((m = d.path) != null && m.includes("?")))
      f(d, h);
    else
      for (let g of Wy(d.path))
        f(d, h, !0, g);
  }), l;
}
function Wy(n) {
  let l = n.split("/");
  if (l.length === 0) return [];
  let [i, ...o] = l, s = i.endsWith("?"), f = i.replace(/\?$/, "");
  if (o.length === 0)
    return s ? [f, ""] : [f];
  let d = Wy(o.join("/")), h = [];
  return h.push(
    ...d.map(
      (m) => m === "" ? f : [f, m].join("/")
    )
  ), s && h.push(...d), h.map(
    (m) => n.startsWith("/") && m === "" ? "/" : m
  );
}
function nS(n) {
  n.sort(
    (l, i) => l.score !== i.score ? i.score - l.score : cS(
      l.routesMeta.map((o) => o.childrenIndex),
      i.routesMeta.map((o) => o.childrenIndex)
    )
  );
}
var aS = /^:[\w-]+$/, lS = 3, rS = 2, iS = 1, oS = 10, uS = -2, Dg = (n) => n === "*";
function sS(n, l) {
  let i = n.split("/"), o = i.length;
  return i.some(Dg) && (o += uS), l && (o += rS), i.filter((s) => !Dg(s)).reduce(
    (s, f) => s + (aS.test(f) ? lS : f === "" ? iS : oS),
    o
  );
}
function cS(n, l) {
  return n.length === l.length && n.slice(0, -1).every((o, s) => o === l[s]) ? (
    // If two routes are siblings, we should try to match the earlier sibling
    // first. This allows people to have fine-grained control over the matching
    // behavior by simply putting routes with identical paths in the order they
    // want them tried.
    n[n.length - 1] - l[l.length - 1]
  ) : (
    // Otherwise, it doesn't really make sense to rank non-siblings by index,
    // so they sort equally.
    0
  );
}
function fS(n, l, i = !1) {
  let { routesMeta: o } = n, s = {}, f = "/", d = [];
  for (let h = 0; h < o.length; ++h) {
    let m = o[h], g = h === o.length - 1, v = f === "/" ? l : l.slice(f.length) || "/", y = {
      path: m.relativePath,
      caseSensitive: m.caseSensitive,
      end: g
    }, C = (
      // Use precomputed matcher if it exists
      m.matcher && m.compiledParams ? Fy(
        y,
        v,
        m.matcher,
        m.compiledParams
      ) : xu(y, v)
    ), R = m.route;
    if (!C && g && i && !o[o.length - 1].route.index && (C = xu(
      {
        path: m.relativePath,
        caseSensitive: m.caseSensitive,
        end: !1
      },
      v
    )), !C)
      return null;
    Object.assign(s, C.params), d.push({
      // TODO: Can this as be avoided?
      params: s,
      pathname: Cn([f, C.pathname]),
      pathnameBase: mS(
        Cn([f, C.pathnameBase])
      ),
      route: R
    }), C.pathnameBase !== "/" && (f = Cn([f, C.pathnameBase]));
  }
  return d;
}
function xu(n, l) {
  typeof n == "string" && (n = { path: n, caseSensitive: !1, end: !0 });
  let [i, o] = Iy(
    n.path,
    n.caseSensitive,
    n.end
  );
  return Fy(n, l, i, o);
}
function Fy(n, l, i, o) {
  let s = l.match(i);
  if (!s) return null;
  let f = s[0], d = f.replace(/(.)\/+$/, "$1"), h = s.slice(1);
  return {
    params: o.reduce(
      (g, { paramName: v, isOptional: y }, C) => {
        if (v === "*") {
          let T = h[C] || "";
          d = f.slice(0, f.length - T.length).replace(/(.)\/+$/, "$1");
        }
        const R = h[C];
        return y && !R ? g[v] = void 0 : g[v] = (R || "").replace(/%2F/g, "/"), g;
      },
      {}
    ),
    pathname: f,
    pathnameBase: d,
    pattern: n
  };
}
function Iy(n, l = !1, i = !0) {
  Ln(
    n === "*" || !n.endsWith("*") || n.endsWith("/*"),
    `Route path "${n}" will be treated as if it were "${n.replace(/\*$/, "/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${n.replace(/\*$/, "/*")}".`
  );
  let o = [], s = "^" + n.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(
    /\/:([\w-]+)(\?)?/g,
    (d, h, m, g, v) => {
      if (o.push({ paramName: h, isOptional: m != null }), m) {
        let y = v.charAt(g + d.length);
        return y && y !== "/" ? "/([^\\/]*)" : "(?:/([^\\/]*))?";
      }
      return "/([^\\/]+)";
    }
  ).replace(/\/([\w-]+)\?(\/|$)/g, "(/$1)?$2");
  return n.endsWith("*") ? (o.push({ paramName: "*" }), s += n === "*" || n === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : i ? s += "\\/*$" : n !== "" && n !== "/" && (s += "(?:(?=\\/|$))"), [new RegExp(s, l ? void 0 : "i"), o];
}
function dS(n) {
  try {
    return n.split("/").map((l) => decodeURIComponent(l).replace(/\//g, "%2F")).join("/");
  } catch (l) {
    return Ln(
      !1,
      `The URL path "${n}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${l}).`
    ), n;
  }
}
function ia(n, l) {
  if (l === "/") return n;
  if (!n.toLowerCase().startsWith(l.toLowerCase()))
    return null;
  let i = l.endsWith("/") ? l.length - 1 : l.length, o = n.charAt(i);
  return o && o !== "/" ? null : n.slice(i) || "/";
}
function pS(n, l = "/") {
  let {
    pathname: i,
    search: o = "",
    hash: s = ""
  } = typeof n == "string" ? mr(n) : n, f;
  return i ? (i = e0(i), i.startsWith("/") ? f = Ng(i.substring(1), "/") : f = Ng(i, l)) : f = l, {
    pathname: f,
    search: gS(o),
    hash: yS(s)
  };
}
function Ng(n, l) {
  let i = Eu(l).split("/");
  return n.split("/").forEach((s) => {
    s === ".." ? i.length > 1 && i.pop() : s !== "." && i.push(s);
  }), i.length > 1 ? i.join("/") : "/";
}
function sf(n, l, i, o) {
  return `Cannot include a '${n}' character in a manually specified \`to.${l}\` field [${JSON.stringify(
    o
  )}].  Please separate it out to the \`to.${i}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`;
}
function hS(n) {
  return n.filter(
    (l, i) => i === 0 || l.route.path && l.route.path.length > 0
  );
}
function Py(n) {
  let l = hS(n);
  return l.map(
    (i, o) => o === l.length - 1 ? i.pathname : i.pathnameBase
  );
}
function Jf(n, l, i, o = !1) {
  let s;
  typeof n == "string" ? s = mr(n) : (s = { ...n }, Je(
    !s.pathname || !s.pathname.includes("?"),
    sf("?", "pathname", "search", s)
  ), Je(
    !s.pathname || !s.pathname.includes("#"),
    sf("#", "pathname", "hash", s)
  ), Je(
    !s.search || !s.search.includes("#"),
    sf("#", "search", "hash", s)
  ));
  let f = n === "" || s.pathname === "", d = f ? "/" : s.pathname, h;
  if (d == null)
    h = i;
  else {
    let y = l.length - 1;
    if (!o && d.startsWith("..")) {
      let C = d.split("/");
      for (; C[0] === ".."; )
        C.shift(), y -= 1;
      s.pathname = C.join("/");
    }
    h = y >= 0 ? l[y] : "/";
  }
  let m = pS(s, h), g = d && d !== "/" && d.endsWith("/"), v = (f || d === ".") && i.endsWith("/");
  return !m.pathname.endsWith("/") && (g || v) && (m.pathname += "/"), m;
}
var e0 = (n) => n.replace(/[\\/]{2,}/g, "/"), Cn = (n) => e0(n.join("/")), Eu = (n) => n.replace(/\/+$/, ""), mS = (n) => Eu(n).replace(/^\/*/, "/"), gS = (n) => !n || n === "?" ? "" : n.startsWith("?") ? n : "?" + n, yS = (n) => !n || n === "#" ? "" : n.startsWith("#") ? n : "#" + n, vS = class {
  constructor(n, l, i, o = !1) {
    this.status = n, this.statusText = l || "", this.internal = o, i instanceof Error ? (this.data = i.toString(), this.error = i) : this.data = i;
  }
};
function bS(n) {
  return n != null && typeof n.status == "number" && typeof n.statusText == "string" && typeof n.internal == "boolean" && "data" in n;
}
function SS(n) {
  let l = n.map((i) => i.route.path).filter(Boolean);
  return Cn(l) || "/";
}
var t0 = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
function n0(n, l) {
  let i = n;
  if (typeof i != "string" || !Zf.test(i))
    return {
      absoluteURL: void 0,
      isExternal: !1,
      to: i
    };
  let o = i, s = !1;
  if (t0)
    try {
      let f = new URL(window.location.href), d = Ky.test(i) ? new URL(J1(i, f.protocol)) : new URL(i), h = ia(d.pathname, l);
      d.origin === f.origin && h != null ? i = h + d.search + d.hash : s = !0;
    } catch {
      Ln(
        !1,
        `<Link to="${i}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`
      );
    }
  return {
    absoluteURL: o,
    isExternal: s,
    to: i
  };
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
var a0 = [
  "POST",
  "PUT",
  "PATCH",
  "DELETE"
];
new Set(
  a0
);
var xS = [
  "GET",
  ...a0
];
new Set(xS);
var ES = [
  "about:",
  "blob:",
  "chrome:",
  "chrome-untrusted:",
  "content:",
  "data:",
  "devtools:",
  "file:",
  "filesystem:",
  // eslint-disable-next-line no-script-url
  "javascript:"
];
function CS(n) {
  try {
    return ES.includes(new URL(n).protocol);
  } catch {
    return !1;
  }
}
var gr = x.createContext(null);
gr.displayName = "DataRouter";
var wu = x.createContext(null);
wu.displayName = "DataRouterState";
var l0 = x.createContext(!1);
function TS() {
  return x.useContext(l0);
}
var r0 = x.createContext({
  isTransitioning: !1
});
r0.displayName = "ViewTransition";
var RS = x.createContext(
  /* @__PURE__ */ new Map()
);
RS.displayName = "Fetchers";
var AS = x.createContext(null);
AS.displayName = "Await";
var mn = x.createContext(
  null
);
mn.displayName = "Navigation";
var zi = x.createContext(
  null
);
zi.displayName = "Location";
var ua = x.createContext({
  outlet: null,
  matches: [],
  isDataRoute: !1
});
ua.displayName = "Route";
var Wf = x.createContext(null);
Wf.displayName = "RouteError";
var i0 = "REACT_ROUTER_ERROR", OS = "REDIRECT", MS = "ROUTE_ERROR_RESPONSE";
function zS(n) {
  if (n.startsWith(`${i0}:${OS}:{`))
    try {
      let l = JSON.parse(n.slice(28));
      if (typeof l == "object" && l && typeof l.status == "number" && typeof l.statusText == "string" && typeof l.location == "string" && typeof l.reloadDocument == "boolean" && typeof l.replace == "boolean")
        return l;
    } catch {
    }
}
function wS(n) {
  if (n.startsWith(
    `${i0}:${MS}:{`
  ))
    try {
      let l = JSON.parse(n.slice(40));
      if (typeof l == "object" && l && typeof l.status == "number" && typeof l.statusText == "string")
        return new vS(
          l.status,
          l.statusText,
          l.data
        );
    } catch {
    }
}
function _S(n, { relative: l } = {}) {
  Je(
    wi(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useHref() may be used only in the context of a <Router> component."
  );
  let { basename: i, navigator: o } = x.useContext(mn), { hash: s, pathname: f, search: d } = _i(n, { relative: l }), h = f;
  return i !== "/" && (h = f === "/" ? i : Cn([i, f])), o.createHref({ pathname: h, search: d, hash: s });
}
function wi() {
  return x.useContext(zi) != null;
}
function jn() {
  return Je(
    wi(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useLocation() may be used only in the context of a <Router> component."
  ), x.useContext(zi).location;
}
var o0 = "You should call navigate() in a React.useEffect(), not when your component is first rendered.";
function u0(n) {
  x.useContext(mn).static || x.useLayoutEffect(n);
}
function s0() {
  let { isDataRoute: n } = x.useContext(ua);
  return n ? VS() : DS();
}
function DS() {
  Je(
    wi(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useNavigate() may be used only in the context of a <Router> component."
  );
  let n = x.useContext(gr), { basename: l, navigator: i } = x.useContext(mn), { matches: o } = x.useContext(ua), { pathname: s } = jn(), f = JSON.stringify(Py(o)), d = x.useRef(!1);
  return u0(() => {
    d.current = !0;
  }), x.useCallback(
    (m, g = {}) => {
      if (Ln(d.current, o0), !d.current) return;
      if (typeof m == "number") {
        i.go(m);
        return;
      }
      let v = Jf(
        m,
        JSON.parse(f),
        s,
        g.relative === "path"
      );
      n == null && l !== "/" && (v.pathname = v.pathname === "/" ? l : Cn([l, v.pathname])), (g.replace ? i.replace : i.push)(
        v,
        g.state,
        g
      );
    },
    [
      l,
      i,
      f,
      s,
      n
    ]
  );
}
x.createContext(null);
function _i(n, { relative: l } = {}) {
  let { matches: i } = x.useContext(ua), { pathname: o } = jn(), s = JSON.stringify(Py(i));
  return x.useMemo(
    () => Jf(
      n,
      JSON.parse(s),
      o,
      l === "path"
    ),
    [n, s, o, l]
  );
}
function NS(n, l) {
  return c0(n, l);
}
function c0(n, l, i) {
  var M;
  Je(
    wi(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useRoutes() may be used only in the context of a <Router> component."
  );
  let { navigator: o } = x.useContext(mn), { matches: s } = x.useContext(ua), f = s[s.length - 1], d = f ? f.params : {}, h = f ? f.pathname : "/", m = f ? f.pathnameBase : "/", g = f && f.route;
  {
    let _ = g && g.path || "";
    d0(
      h,
      !g || _.endsWith("*") || _.endsWith("*?"),
      `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${h}" (under <Route path="${_}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${_}"> to <Route path="${_ === "/" ? "*" : `${_}/*`}">.`
    );
  }
  let v = jn(), y;
  if (l) {
    let _ = typeof l == "string" ? mr(l) : l;
    Je(
      m === "/" || ((M = _.pathname) == null ? void 0 : M.startsWith(m)),
      `When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${m}" but pathname "${_.pathname}" was given in the \`location\` prop.`
    ), y = _;
  } else
    y = v;
  let C = y.pathname || "/", R = C;
  if (m !== "/") {
    let _ = m.replace(/^\//, "").split("/");
    R = "/" + C.replace(/^\//, "").split("/").slice(_.length).join("/");
  }
  let T = i && i.state.matches.length ? (
    // If we're in a data router, use the matches we've already identified but ensure
    // we have the latest route instances from the manifest in case elements have changed
    i.state.matches.map(
      (_) => Object.assign(_, {
        route: i.manifest[_.route.id] || _.route
      })
    )
  ) : Zy(n, { pathname: R });
  Ln(
    g || T != null,
    `No routes matched location "${y.pathname}${y.search}${y.hash}" `
  ), Ln(
    T == null || T[T.length - 1].route.element !== void 0 || T[T.length - 1].route.Component !== void 0 || T[T.length - 1].route.lazy !== void 0,
    `Matched leaf route at location "${y.pathname}${y.search}${y.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`
  );
  let E = jS(
    T && T.map(
      (_) => Object.assign({}, _, {
        params: Object.assign({}, d, _.params),
        pathname: Cn([
          m,
          // Re-encode pathnames that were decoded inside matchRoutes.
          // Pre-encode `%`, `?` and `#` ahead of `encodeLocation` because it uses
          // `new URL()` internally and we need to prevent it from treating
          // them as separators
          o.encodeLocation ? o.encodeLocation(
            _.pathname.replace(/%/g, "%25").replace(/\?/g, "%3F").replace(/#/g, "%23")
          ).pathname : _.pathname
        ]),
        pathnameBase: _.pathnameBase === "/" ? m : Cn([
          m,
          // Re-encode pathnames that were decoded inside matchRoutes
          // Pre-encode `%`, `?` and `#` ahead of `encodeLocation` because it uses
          // `new URL()` internally and we need to prevent it from treating
          // them as separators
          o.encodeLocation ? o.encodeLocation(
            _.pathnameBase.replace(/%/g, "%25").replace(/\?/g, "%3F").replace(/#/g, "%23")
          ).pathname : _.pathnameBase
        ])
      })
    ),
    s,
    i
  );
  return l && E ? /* @__PURE__ */ x.createElement(
    zi.Provider,
    {
      value: {
        location: {
          pathname: "/",
          search: "",
          hash: "",
          state: null,
          key: "default",
          mask: void 0,
          ...y
        },
        navigationType: "POP"
        /* Pop */
      }
    },
    E
  ) : E;
}
function BS() {
  let n = GS(), l = bS(n) ? `${n.status} ${n.statusText}` : n instanceof Error ? n.message : JSON.stringify(n), i = n instanceof Error ? n.stack : null, o = "rgba(200,200,200, 0.5)", s = { padding: "0.5rem", backgroundColor: o }, f = { padding: "2px 4px", backgroundColor: o }, d = null;
  return console.error(
    "Error handled by React Router default ErrorBoundary:",
    n
  ), d = /* @__PURE__ */ x.createElement(x.Fragment, null, /* @__PURE__ */ x.createElement("p", null, "💿 Hey developer 👋"), /* @__PURE__ */ x.createElement("p", null, "You can provide a way better UX than this when your app throws errors by providing your own ", /* @__PURE__ */ x.createElement("code", { style: f }, "ErrorBoundary"), " or", " ", /* @__PURE__ */ x.createElement("code", { style: f }, "errorElement"), " prop on your route.")), /* @__PURE__ */ x.createElement(x.Fragment, null, /* @__PURE__ */ x.createElement("h2", null, "Unexpected Application Error!"), /* @__PURE__ */ x.createElement("h3", { style: { fontStyle: "italic" } }, l), i ? /* @__PURE__ */ x.createElement("pre", { style: s }, i) : null, d);
}
var US = /* @__PURE__ */ x.createElement(BS, null), f0 = class extends x.Component {
  constructor(n) {
    super(n), this.state = {
      location: n.location,
      revalidation: n.revalidation,
      error: n.error
    };
  }
  static getDerivedStateFromError(n) {
    return { error: n };
  }
  static getDerivedStateFromProps(n, l) {
    return l.location !== n.location || l.revalidation !== "idle" && n.revalidation === "idle" ? {
      error: n.error,
      location: n.location,
      revalidation: n.revalidation
    } : {
      error: n.error !== void 0 ? n.error : l.error,
      location: l.location,
      revalidation: n.revalidation || l.revalidation
    };
  }
  componentDidCatch(n, l) {
    this.props.onError ? this.props.onError(n, l) : console.error(
      "React Router caught the following error during render",
      n
    );
  }
  render() {
    let n = this.state.error;
    if (this.context && typeof n == "object" && n && "digest" in n && typeof n.digest == "string") {
      const i = wS(n.digest);
      i && (n = i);
    }
    let l = n !== void 0 ? /* @__PURE__ */ x.createElement(ua.Provider, { value: this.props.routeContext }, /* @__PURE__ */ x.createElement(
      Wf.Provider,
      {
        value: n,
        children: this.props.component
      }
    )) : this.props.children;
    return this.context ? /* @__PURE__ */ x.createElement(kS, { error: n }, l) : l;
  }
};
f0.contextType = l0;
var cf = /* @__PURE__ */ new WeakMap();
function kS({
  children: n,
  error: l
}) {
  let { basename: i } = x.useContext(mn);
  if (typeof l == "object" && l && "digest" in l && typeof l.digest == "string") {
    let o = zS(l.digest);
    if (o) {
      let s = cf.get(l);
      if (s) throw s;
      let f = n0(o.location, i), d = f.absoluteURL || f.to;
      if (CS(d))
        throw new Error("Invalid redirect location");
      if (t0 && !cf.get(l))
        if (f.isExternal || o.reloadDocument)
          window.location.href = d;
        else {
          const h = Promise.resolve().then(
            () => window.__reactRouterDataRouter.navigate(f.to, {
              replace: o.replace
            })
          );
          throw cf.set(l, h), h;
        }
      return /* @__PURE__ */ x.createElement("meta", { httpEquiv: "refresh", content: `0;url=${d}` });
    }
  }
  return n;
}
function LS({ routeContext: n, match: l, children: i }) {
  let o = x.useContext(gr);
  return o && o.static && o.staticContext && (l.route.errorElement || l.route.ErrorBoundary) && (o.staticContext._deepestRenderedBoundaryId = l.route.id), /* @__PURE__ */ x.createElement(ua.Provider, { value: n }, i);
}
function jS(n, l = [], i) {
  let o = i == null ? void 0 : i.state;
  if (n == null) {
    if (!o)
      return null;
    if (o.errors)
      n = o.matches;
    else if (l.length === 0 && !o.initialized && o.matches.length > 0)
      n = o.matches;
    else
      return null;
  }
  let s = n, f = o == null ? void 0 : o.errors;
  if (f != null) {
    let v = s.findIndex(
      (y) => y.route.id && (f == null ? void 0 : f[y.route.id]) !== void 0
    );
    Je(
      v >= 0,
      `Could not find a matching route for errors on route IDs: ${Object.keys(
        f
      ).join(",")}`
    ), s = s.slice(
      0,
      Math.min(s.length, v + 1)
    );
  }
  let d = !1, h = -1;
  if (i && o) {
    d = o.renderFallback;
    for (let v = 0; v < s.length; v++) {
      let y = s[v];
      if ((y.route.HydrateFallback || y.route.hydrateFallbackElement) && (h = v), y.route.id) {
        let { loaderData: C, errors: R } = o, T = y.route.loader && !C.hasOwnProperty(y.route.id) && (!R || R[y.route.id] === void 0);
        if (y.route.lazy || T) {
          i.isStatic && (d = !0), h >= 0 ? s = s.slice(0, h + 1) : s = [s[0]];
          break;
        }
      }
    }
  }
  let m = i == null ? void 0 : i.onError, g = o && m ? (v, y) => {
    var C, R;
    m(v, {
      location: o.location,
      params: ((R = (C = o.matches) == null ? void 0 : C[0]) == null ? void 0 : R.params) ?? {},
      pattern: SS(o.matches),
      errorInfo: y
    });
  } : void 0;
  return s.reduceRight(
    (v, y, C) => {
      let R, T = !1, E = null, M = null;
      o && (R = f && y.route.id ? f[y.route.id] : void 0, E = y.route.errorElement || US, d && (h < 0 && C === 0 ? (d0(
        "route-fallback",
        !1,
        "No `HydrateFallback` element provided to render during initial hydration"
      ), T = !0, M = null) : h === C && (T = !0, M = y.route.hydrateFallbackElement || null)));
      let _ = l.concat(s.slice(0, C + 1)), H = () => {
        let D;
        return R ? D = E : T ? D = M : y.route.Component ? D = /* @__PURE__ */ x.createElement(y.route.Component, null) : y.route.element ? D = y.route.element : D = v, /* @__PURE__ */ x.createElement(
          LS,
          {
            match: y,
            routeContext: {
              outlet: v,
              matches: _,
              isDataRoute: o != null
            },
            children: D
          }
        );
      };
      return o && (y.route.ErrorBoundary || y.route.errorElement || C === 0) ? /* @__PURE__ */ x.createElement(
        f0,
        {
          location: o.location,
          revalidation: o.revalidation,
          component: E,
          error: R,
          children: H(),
          routeContext: { outlet: null, matches: _, isDataRoute: !0 },
          onError: g
        }
      ) : H();
    },
    null
  );
}
function Ff(n) {
  return `${n} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function HS(n) {
  let l = x.useContext(gr);
  return Je(l, Ff(n)), l;
}
function $S(n) {
  let l = x.useContext(wu);
  return Je(l, Ff(n)), l;
}
function qS(n) {
  let l = x.useContext(ua);
  return Je(l, Ff(n)), l;
}
function If(n) {
  let l = qS(n), i = l.matches[l.matches.length - 1];
  return Je(
    i.route.id,
    `${n} can only be used on routes that contain a unique "id"`
  ), i.route.id;
}
function YS() {
  return If(
    "useRouteId"
    /* UseRouteId */
  );
}
function GS() {
  var o;
  let n = x.useContext(Wf), l = $S(
    "useRouteError"
    /* UseRouteError */
  ), i = If(
    "useRouteError"
    /* UseRouteError */
  );
  return n !== void 0 ? n : (o = l.errors) == null ? void 0 : o[i];
}
function VS() {
  let { router: n } = HS(
    "useNavigate"
    /* UseNavigateStable */
  ), l = If(
    "useNavigate"
    /* UseNavigateStable */
  ), i = x.useRef(!1);
  return u0(() => {
    i.current = !0;
  }), x.useCallback(
    async (s, f = {}) => {
      Ln(i.current, o0), i.current && (typeof s == "number" ? await n.navigate(s) : await n.navigate(s, { fromRouteId: l, ...f }));
    },
    [n, l]
  );
}
var Bg = {};
function d0(n, l, i) {
  !l && !Bg[n] && (Bg[n] = !0, Ln(!1, i));
}
x.memo(XS);
function XS({
  routes: n,
  manifest: l,
  future: i,
  state: o,
  isStatic: s,
  onError: f
}) {
  return c0(n, void 0, {
    manifest: l,
    state: o,
    isStatic: s,
    onError: f
  });
}
function p0(n) {
  Je(
    !1,
    "A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>."
  );
}
function QS({
  basename: n = "/",
  children: l = null,
  location: i,
  navigationType: o = "POP",
  navigator: s,
  static: f = !1,
  useTransitions: d
}) {
  Je(
    !wi(),
    "You cannot render a <Router> inside another <Router>. You should never have more than one in your app."
  );
  let h = n.replace(/^\/*/, "/"), m = x.useMemo(
    () => ({
      basename: h,
      navigator: s,
      static: f,
      useTransitions: d,
      future: {}
    }),
    [h, s, f, d]
  );
  typeof i == "string" && (i = mr(i));
  let {
    pathname: g = "/",
    search: v = "",
    hash: y = "",
    state: C = null,
    key: R = "default",
    mask: T
  } = i, E = x.useMemo(() => {
    let M = ia(g, h);
    return M == null ? null : {
      location: {
        pathname: M,
        search: v,
        hash: y,
        state: C,
        key: R,
        mask: T
      },
      navigationType: o
    };
  }, [h, g, v, y, C, R, o, T]);
  return Ln(
    E != null,
    `<Router basename="${h}"> is not able to match the URL "${g}${v}${y}" because it does not start with the basename, so the <Router> won't render anything.`
  ), E == null ? null : /* @__PURE__ */ x.createElement(mn.Provider, { value: m }, /* @__PURE__ */ x.createElement(zi.Provider, { children: l, value: E }));
}
function KS({
  children: n,
  location: l
}) {
  return NS(Df(n), l);
}
function Df(n, l = []) {
  let i = [];
  return x.Children.forEach(n, (o, s) => {
    if (!x.isValidElement(o))
      return;
    let f = [...l, s];
    if (o.type === x.Fragment) {
      i.push.apply(
        i,
        Df(o.props.children, f)
      );
      return;
    }
    Je(
      o.type === p0,
      `[${typeof o.type == "string" ? o.type : o.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`
    ), Je(
      !o.props.index || !o.props.children,
      "An index route cannot have child routes."
    );
    let d = {
      id: o.props.id || f.join("-"),
      caseSensitive: o.props.caseSensitive,
      element: o.props.element,
      Component: o.props.Component,
      index: o.props.index,
      path: o.props.path,
      middleware: o.props.middleware,
      loader: o.props.loader,
      action: o.props.action,
      hydrateFallbackElement: o.props.hydrateFallbackElement,
      HydrateFallback: o.props.HydrateFallback,
      errorElement: o.props.errorElement,
      ErrorBoundary: o.props.ErrorBoundary,
      hasErrorBoundary: o.props.hasErrorBoundary === !0 || o.props.ErrorBoundary != null || o.props.errorElement != null,
      shouldRevalidate: o.props.shouldRevalidate,
      handle: o.props.handle,
      lazy: o.props.lazy
    };
    o.props.children && (d.children = Df(
      o.props.children,
      f
    )), i.push(d);
  }), i;
}
var hu = "get", mu = "application/x-www-form-urlencoded";
function _u(n) {
  return typeof HTMLElement < "u" && n instanceof HTMLElement;
}
function ZS(n) {
  return _u(n) && n.tagName.toLowerCase() === "button";
}
function JS(n) {
  return _u(n) && n.tagName.toLowerCase() === "form";
}
function WS(n) {
  return _u(n) && n.tagName.toLowerCase() === "input";
}
function FS(n) {
  return !!(n.metaKey || n.altKey || n.ctrlKey || n.shiftKey);
}
function IS(n, l) {
  return n.button === 0 && // Ignore everything but left clicks
  (!l || l === "_self") && // Let browser handle "target=_blank" etc.
  !FS(n);
}
var ru = null;
function PS() {
  if (ru === null)
    try {
      new FormData(
        document.createElement("form"),
        // @ts-expect-error if FormData supports the submitter parameter, this will throw
        0
      ), ru = !1;
    } catch {
      ru = !0;
    }
  return ru;
}
var ex = /* @__PURE__ */ new Set([
  "application/x-www-form-urlencoded",
  "multipart/form-data",
  "text/plain"
]);
function ff(n) {
  return n != null && !ex.has(n) ? (Ln(
    !1,
    `"${n}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${mu}"`
  ), null) : n;
}
function tx(n, l) {
  let i, o, s, f, d;
  if (JS(n)) {
    let h = n.getAttribute("action");
    o = h ? ia(h, l) : null, i = n.getAttribute("method") || hu, s = ff(n.getAttribute("enctype")) || mu, f = new FormData(n);
  } else if (ZS(n) || WS(n) && (n.type === "submit" || n.type === "image")) {
    let h = n.form;
    if (h == null)
      throw new Error(
        'Cannot submit a <button> or <input type="submit"> without a <form>'
      );
    let m = n.getAttribute("formaction") || h.getAttribute("action");
    if (o = m ? ia(m, l) : null, i = n.getAttribute("formmethod") || h.getAttribute("method") || hu, s = ff(n.getAttribute("formenctype")) || ff(h.getAttribute("enctype")) || mu, f = new FormData(h, n), !PS()) {
      let { name: g, type: v, value: y } = n;
      if (v === "image") {
        let C = g ? `${g}.` : "";
        f.append(`${C}x`, "0"), f.append(`${C}y`, "0");
      } else g && f.append(g, y);
    }
  } else {
    if (_u(n))
      throw new Error(
        'Cannot submit element that is not <form>, <button>, or <input type="submit|image">'
      );
    i = hu, o = null, s = mu, d = n;
  }
  return f && s === "text/plain" && (d = f, f = void 0), { action: o, method: i.toLowerCase(), encType: s, formData: f, body: d };
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
function Pf(n, l) {
  if (n === !1 || n === null || typeof n > "u")
    throw new Error(l);
}
function h0(n, l, i, o) {
  let s = typeof n == "string" ? new URL(
    n,
    // This can be called during the SSR flow via PrefetchPageLinksImpl so
    // don't assume window is available
    typeof window > "u" ? "server://singlefetch/" : window.location.origin
  ) : n;
  return i ? s.pathname.endsWith("/") ? s.pathname = `${s.pathname}_.${o}` : s.pathname = `${s.pathname}.${o}` : s.pathname === "/" ? s.pathname = `_root.${o}` : l && ia(s.pathname, l) === "/" ? s.pathname = `${Eu(l)}/_root.${o}` : s.pathname = `${Eu(s.pathname)}.${o}`, s;
}
async function nx(n, l) {
  if (n.id in l)
    return l[n.id];
  try {
    let i = await import(
      /* @vite-ignore */
      /* webpackIgnore: true */
      n.module
    );
    return l[n.id] = i, i;
  } catch (i) {
    return console.error(
      `Error loading route module \`${n.module}\`, reloading page...`
    ), console.error(i), window.__reactRouterContext && window.__reactRouterContext.isSpaMode, window.location.reload(), new Promise(() => {
    });
  }
}
function ax(n) {
  return n == null ? !1 : n.href == null ? n.rel === "preload" && typeof n.imageSrcSet == "string" && typeof n.imageSizes == "string" : typeof n.rel == "string" && typeof n.href == "string";
}
async function lx(n, l, i) {
  let o = await Promise.all(
    n.map(async (s) => {
      let f = l.routes[s.route.id];
      if (f) {
        let d = await nx(f, i);
        return d.links ? d.links() : [];
      }
      return [];
    })
  );
  return ux(
    o.flat(1).filter(ax).filter((s) => s.rel === "stylesheet" || s.rel === "preload").map(
      (s) => s.rel === "stylesheet" ? { ...s, rel: "prefetch", as: "style" } : { ...s, rel: "prefetch" }
    )
  );
}
function Ug(n, l, i, o, s, f) {
  let d = (m, g) => i[g] ? m.route.id !== i[g].route.id : !0, h = (m, g) => {
    var v;
    return (
      // param change, /users/123 -> /users/456
      i[g].pathname !== m.pathname || // splat param changed, which is not present in match.path
      // e.g. /files/images/avatar.jpg -> files/finances.xls
      ((v = i[g].route.path) == null ? void 0 : v.endsWith("*")) && i[g].params["*"] !== m.params["*"]
    );
  };
  return f === "assets" ? l.filter(
    (m, g) => d(m, g) || h(m, g)
  ) : f === "data" ? l.filter((m, g) => {
    var y;
    let v = o.routes[m.route.id];
    if (!v || !v.hasLoader)
      return !1;
    if (d(m, g) || h(m, g))
      return !0;
    if (m.route.shouldRevalidate) {
      let C = m.route.shouldRevalidate({
        currentUrl: new URL(
          s.pathname + s.search + s.hash,
          window.origin
        ),
        currentParams: ((y = i[0]) == null ? void 0 : y.params) || {},
        nextUrl: new URL(n, window.origin),
        nextParams: m.params,
        defaultShouldRevalidate: !0
      });
      if (typeof C == "boolean")
        return C;
    }
    return !0;
  }) : [];
}
function rx(n, l, { includeHydrateFallback: i } = {}) {
  return ix(
    n.map((o) => {
      let s = l.routes[o.route.id];
      if (!s) return [];
      let f = [s.module];
      return s.clientActionModule && (f = f.concat(s.clientActionModule)), s.clientLoaderModule && (f = f.concat(s.clientLoaderModule)), i && s.hydrateFallbackModule && (f = f.concat(s.hydrateFallbackModule)), s.imports && (f = f.concat(s.imports)), f;
    }).flat(1)
  );
}
function ix(n) {
  return [...new Set(n)];
}
function ox(n) {
  let l = {}, i = Object.keys(n).sort();
  for (let o of i)
    l[o] = n[o];
  return l;
}
function ux(n, l) {
  let i = /* @__PURE__ */ new Set();
  return new Set(l), n.reduce((o, s) => {
    let f = JSON.stringify(ox(s));
    return i.has(f) || (i.add(f), o.push({ key: f, link: s })), o;
  }, []);
}
function ed() {
  let n = x.useContext(gr);
  return Pf(
    n,
    "You must render this element inside a <DataRouterContext.Provider> element"
  ), n;
}
function sx() {
  let n = x.useContext(wu);
  return Pf(
    n,
    "You must render this element inside a <DataRouterStateContext.Provider> element"
  ), n;
}
var td = x.createContext(void 0);
td.displayName = "FrameworkContext";
function Du() {
  let n = x.useContext(td);
  return Pf(
    n,
    "You must render this element inside a <HydratedRouter> element"
  ), n;
}
function cx(n, l) {
  let i = x.useContext(td), [o, s] = x.useState(!1), [f, d] = x.useState(!1), { onFocus: h, onBlur: m, onMouseEnter: g, onMouseLeave: v, onTouchStart: y } = l, C = x.useRef(null);
  x.useEffect(() => {
    if (n === "render" && d(!0), n === "viewport") {
      let E = (_) => {
        _.forEach((H) => {
          d(H.isIntersecting);
        });
      }, M = new IntersectionObserver(E, { threshold: 0.5 });
      return C.current && M.observe(C.current), () => {
        M.disconnect();
      };
    }
  }, [n]), x.useEffect(() => {
    if (o) {
      let E = setTimeout(() => {
        d(!0);
      }, 100);
      return () => {
        clearTimeout(E);
      };
    }
  }, [o]);
  let R = () => {
    s(!0);
  }, T = () => {
    s(!1), d(!1);
  };
  return i ? n !== "intent" ? [f, C, {}] : [
    f,
    C,
    {
      onFocus: pi(h, R),
      onBlur: pi(m, T),
      onMouseEnter: pi(g, R),
      onMouseLeave: pi(v, T),
      onTouchStart: pi(y, R)
    }
  ] : [!1, C, {}];
}
function pi(n, l) {
  return (i) => {
    n && n(i), i.defaultPrevented || l(i);
  };
}
function fx({ page: n, ...l }) {
  let i = TS(), { nonce: o } = Du(), { router: s } = ed(), f = x.useMemo(
    () => Zy(s.routes, n, s.basename),
    [s.routes, n, s.basename]
  );
  return f ? (l.nonce == null && o && (l = { ...l, nonce: o }), i ? /* @__PURE__ */ x.createElement(px, { page: n, matches: f, ...l }) : /* @__PURE__ */ x.createElement(hx, { page: n, matches: f, ...l })) : null;
}
function dx(n) {
  let { manifest: l, routeModules: i } = Du(), [o, s] = x.useState([]);
  return x.useEffect(() => {
    let f = !1;
    return lx(n, l, i).then(
      (d) => {
        f || s(d);
      }
    ), () => {
      f = !0;
    };
  }, [n, l, i]), o;
}
function px({
  page: n,
  matches: l,
  ...i
}) {
  let o = jn(), { future: s } = Du(), { basename: f } = ed(), d = x.useMemo(() => {
    if (n === o.pathname + o.search + o.hash)
      return [];
    let h = h0(
      n,
      f,
      s.v8_trailingSlashAwareDataRequests,
      "rsc"
    ), m = !1, g = [];
    for (let v of l)
      typeof v.route.shouldRevalidate == "function" ? m = !0 : g.push(v.route.id);
    return m && g.length > 0 && h.searchParams.set("_routes", g.join(",")), [h.pathname + h.search];
  }, [
    f,
    s.v8_trailingSlashAwareDataRequests,
    n,
    o,
    l
  ]);
  return /* @__PURE__ */ x.createElement(x.Fragment, null, d.map((h) => /* @__PURE__ */ x.createElement("link", { key: h, rel: "prefetch", as: "fetch", href: h, ...i })));
}
function hx({
  page: n,
  matches: l,
  ...i
}) {
  let o = jn(), { future: s, manifest: f, routeModules: d } = Du(), { basename: h } = ed(), { loaderData: m, matches: g } = sx(), v = x.useMemo(
    () => Ug(
      n,
      l,
      g,
      f,
      o,
      "data"
    ),
    [n, l, g, f, o]
  ), y = x.useMemo(
    () => Ug(
      n,
      l,
      g,
      f,
      o,
      "assets"
    ),
    [n, l, g, f, o]
  ), C = x.useMemo(() => {
    if (n === o.pathname + o.search + o.hash)
      return [];
    let E = /* @__PURE__ */ new Set(), M = !1;
    if (l.forEach((H) => {
      var U;
      let D = f.routes[H.route.id];
      !D || !D.hasLoader || (!v.some((z) => z.route.id === H.route.id) && H.route.id in m && ((U = d[H.route.id]) != null && U.shouldRevalidate) || D.hasClientLoader ? M = !0 : E.add(H.route.id));
    }), E.size === 0)
      return [];
    let _ = h0(
      n,
      h,
      s.v8_trailingSlashAwareDataRequests,
      "data"
    );
    return M && E.size > 0 && _.searchParams.set(
      "_routes",
      l.filter((H) => E.has(H.route.id)).map((H) => H.route.id).join(",")
    ), [_.pathname + _.search];
  }, [
    h,
    s.v8_trailingSlashAwareDataRequests,
    m,
    o,
    f,
    v,
    l,
    n,
    d
  ]), R = x.useMemo(
    () => rx(y, f),
    [y, f]
  ), T = dx(y);
  return /* @__PURE__ */ x.createElement(x.Fragment, null, C.map((E) => /* @__PURE__ */ x.createElement("link", { key: E, rel: "prefetch", as: "fetch", href: E, ...i })), R.map((E) => /* @__PURE__ */ x.createElement("link", { key: E, rel: "modulepreload", href: E, ...i })), T.map(({ key: E, link: M }) => (
    // these don't spread `linkProps` because they are full link descriptors
    // already with their own props
    /* @__PURE__ */ x.createElement(
      "link",
      {
        key: E,
        nonce: i.nonce,
        ...M,
        crossOrigin: M.crossOrigin ?? i.crossOrigin
      }
    )
  )));
}
function mx(...n) {
  return (l) => {
    n.forEach((i) => {
      typeof i == "function" ? i(l) : i != null && (i.current = l);
    });
  };
}
var gx = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
try {
  gx && (window.__reactRouterVersion = // @ts-expect-error
  "7.18.2");
} catch {
}
function yx({
  basename: n,
  children: l,
  useTransitions: i,
  window: o
}) {
  let s = x.useRef();
  s.current == null && (s.current = W1({ window: o, v5Compat: !0 }));
  let f = s.current, [d, h] = x.useState({
    action: f.action,
    location: f.location
  }), m = x.useCallback(
    (g) => {
      i === !1 ? h(g) : x.startTransition(() => h(g));
    },
    [i]
  );
  return x.useLayoutEffect(() => f.listen(m), [f, m]), /* @__PURE__ */ x.createElement(
    QS,
    {
      basename: n,
      children: l,
      location: d.location,
      navigationType: d.action,
      navigator: f,
      useTransitions: i
    }
  );
}
var m0 = x.forwardRef(
  function({
    onClick: l,
    discover: i = "render",
    prefetch: o = "none",
    relative: s,
    reloadDocument: f,
    replace: d,
    mask: h,
    state: m,
    target: g,
    to: v,
    preventScrollReset: y,
    viewTransition: C,
    defaultShouldRevalidate: R,
    ...T
  }, E) {
    let { basename: M, navigator: _, useTransitions: H } = x.useContext(mn), D = typeof v == "string" && Zf.test(v), U = n0(v, M);
    v = U.to;
    let z = _S(v, { relative: s }), Y = jn(), $ = null;
    if (h) {
      let ne = Jf(
        h,
        [],
        Y.mask ? Y.mask.pathname : "/",
        !0
      );
      M !== "/" && (ne.pathname = ne.pathname === "/" ? M : Cn([M, ne.pathname])), $ = _.createHref(ne);
    }
    let [F, I, S] = cx(
      o,
      T
    ), Q = xx(v, {
      replace: d,
      mask: h,
      state: m,
      target: g,
      preventScrollReset: y,
      relative: s,
      viewTransition: C,
      defaultShouldRevalidate: R,
      useTransitions: H
    });
    function ee(ne) {
      l && l(ne), ne.defaultPrevented || Q(ne);
    }
    let le = !(U.isExternal || f), ie = (
      // eslint-disable-next-line jsx-a11y/anchor-has-content
      /* @__PURE__ */ x.createElement(
        "a",
        {
          ...T,
          ...S,
          href: (le ? $ : void 0) || U.absoluteURL || z,
          onClick: le ? ee : l,
          ref: mx(E, I),
          target: g,
          "data-discover": !D && i === "render" ? "true" : void 0
        }
      )
    );
    return F && !D ? /* @__PURE__ */ x.createElement(x.Fragment, null, ie, /* @__PURE__ */ x.createElement(fx, { page: z })) : ie;
  }
);
m0.displayName = "Link";
var vx = x.forwardRef(
  function({
    "aria-current": l = "page",
    caseSensitive: i = !1,
    className: o = "",
    end: s = !1,
    style: f,
    to: d,
    viewTransition: h,
    children: m,
    ...g
  }, v) {
    let y = _i(d, { relative: g.relative }), C = jn(), R = x.useContext(wu), { navigator: T, basename: E } = x.useContext(mn), M = R != null && // Conditional usage is OK here because the usage of a data router is static
    // eslint-disable-next-line react-hooks/rules-of-hooks
    Ax(y) && h === !0, _ = T.encodeLocation ? T.encodeLocation(y).pathname : y.pathname, H = C.pathname, D = R && R.navigation && R.navigation.location ? R.navigation.location.pathname : null;
    i || (H = H.toLowerCase(), D = D ? D.toLowerCase() : null, _ = _.toLowerCase()), D && E && (D = ia(D, E) || D);
    const U = _ !== "/" && _.endsWith("/") ? _.length - 1 : _.length;
    let z = H === _ || !s && H.startsWith(_) && H.charAt(U) === "/", Y = D != null && (D === _ || !s && D.startsWith(_) && D.charAt(_.length) === "/"), $ = {
      isActive: z,
      isPending: Y,
      isTransitioning: M
    }, F = z ? l : void 0, I;
    typeof o == "function" ? I = o($) : I = [
      o,
      z ? "active" : null,
      Y ? "pending" : null,
      M ? "transitioning" : null
    ].filter(Boolean).join(" ");
    let S = typeof f == "function" ? f($) : f;
    return /* @__PURE__ */ x.createElement(
      m0,
      {
        ...g,
        "aria-current": F,
        className: I,
        ref: v,
        style: S,
        to: d,
        viewTransition: h
      },
      typeof m == "function" ? m($) : m
    );
  }
);
vx.displayName = "NavLink";
var bx = x.forwardRef(
  ({
    discover: n = "render",
    fetcherKey: l,
    navigate: i,
    reloadDocument: o,
    replace: s,
    state: f,
    method: d = hu,
    action: h,
    onSubmit: m,
    relative: g,
    preventScrollReset: v,
    viewTransition: y,
    defaultShouldRevalidate: C,
    ...R
  }, T) => {
    let { useTransitions: E } = x.useContext(mn), M = Tx(), _ = Rx(h, { relative: g }), H = d.toLowerCase() === "get" ? "get" : "post", D = typeof h == "string" && Zf.test(h), U = (z) => {
      if (m && m(z), z.defaultPrevented) return;
      z.preventDefault();
      let Y = z.nativeEvent.submitter, $ = (Y == null ? void 0 : Y.getAttribute("formmethod")) || d, F = () => M(Y || z.currentTarget, {
        fetcherKey: l,
        method: $,
        navigate: i,
        replace: s,
        state: f,
        relative: g,
        preventScrollReset: v,
        viewTransition: y,
        defaultShouldRevalidate: C
      });
      E && i !== !1 ? x.startTransition(() => F()) : F();
    };
    return /* @__PURE__ */ x.createElement(
      "form",
      {
        ref: T,
        method: H,
        action: _,
        onSubmit: o ? m : U,
        ...R,
        "data-discover": !D && n === "render" ? "true" : void 0
      }
    );
  }
);
bx.displayName = "Form";
function Sx(n) {
  return `${n} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function g0(n) {
  let l = x.useContext(gr);
  return Je(l, Sx(n)), l;
}
function xx(n, {
  target: l,
  replace: i,
  mask: o,
  state: s,
  preventScrollReset: f,
  relative: d,
  viewTransition: h,
  defaultShouldRevalidate: m,
  useTransitions: g
} = {}) {
  let v = s0(), y = jn(), C = _i(n, { relative: d });
  return x.useCallback(
    (R) => {
      if (IS(R, l)) {
        R.preventDefault();
        let T = i !== void 0 ? i : Ei(y) === Ei(C), E = () => v(n, {
          replace: T,
          mask: o,
          state: s,
          preventScrollReset: f,
          relative: d,
          viewTransition: h,
          defaultShouldRevalidate: m
        });
        g ? x.startTransition(() => E()) : E();
      }
    },
    [
      y,
      v,
      C,
      i,
      o,
      s,
      l,
      n,
      f,
      d,
      h,
      m,
      g
    ]
  );
}
var Ex = 0, Cx = () => `__${String(++Ex)}__`;
function Tx() {
  let { router: n } = g0(
    "useSubmit"
    /* UseSubmit */
  ), { basename: l } = x.useContext(mn), i = YS(), o = n.fetch, s = n.navigate;
  return x.useCallback(
    async (f, d = {}) => {
      let { action: h, method: m, encType: g, formData: v, body: y } = tx(
        f,
        l
      );
      if (d.navigate === !1) {
        let C = d.fetcherKey || Cx();
        await o(C, i, d.action || h, {
          defaultShouldRevalidate: d.defaultShouldRevalidate,
          preventScrollReset: d.preventScrollReset,
          formData: v,
          body: y,
          formMethod: d.method || m,
          formEncType: d.encType || g,
          flushSync: d.flushSync
        });
      } else
        await s(d.action || h, {
          defaultShouldRevalidate: d.defaultShouldRevalidate,
          preventScrollReset: d.preventScrollReset,
          formData: v,
          body: y,
          formMethod: d.method || m,
          formEncType: d.encType || g,
          replace: d.replace,
          state: d.state,
          fromRouteId: i,
          flushSync: d.flushSync,
          viewTransition: d.viewTransition
        });
    },
    [o, s, l, i]
  );
}
function Rx(n, { relative: l } = {}) {
  let { basename: i } = x.useContext(mn), o = x.useContext(ua);
  Je(o, "useFormAction must be used inside a RouteContext");
  let [s] = o.matches.slice(-1), f = { ..._i(n || ".", { relative: l }) }, d = jn();
  if (n == null) {
    f.search = d.search;
    let h = new URLSearchParams(f.search), m = h.getAll("index");
    if (m.some((v) => v === "")) {
      h.delete("index"), m.filter((y) => y).forEach((y) => h.append("index", y));
      let v = h.toString();
      f.search = v ? `?${v}` : "";
    }
  }
  return (!n || n === ".") && s.route.index && (f.search = f.search ? f.search.replace(/^\?/, "?index&") : "?index"), i !== "/" && (f.pathname = f.pathname === "/" ? i : Cn([i, f.pathname])), Ei(f);
}
function Ax(n, { relative: l } = {}) {
  let i = x.useContext(r0);
  Je(
    i != null,
    "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?"
  );
  let { basename: o } = g0(
    "useViewTransitionState"
    /* useViewTransitionState */
  ), s = _i(n, { relative: l });
  if (!i.isTransitioning)
    return !1;
  let f = ia(i.currentLocation.pathname, o) || i.currentLocation.pathname, d = ia(i.nextLocation.pathname, o) || i.nextLocation.pathname;
  return xu(s.pathname, d) != null || xu(s.pathname, f) != null;
}
var df = { exports: {} }, Tt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var kg;
function Ox() {
  if (kg) return Tt;
  kg = 1;
  var n = Kf();
  function l(m) {
    var g = "https://react.dev/errors/" + m;
    if (1 < arguments.length) {
      g += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var v = 2; v < arguments.length; v++)
        g += "&args[]=" + encodeURIComponent(arguments[v]);
    }
    return "Minified React error #" + m + "; visit " + g + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function i() {
  }
  var o = {
    d: {
      f: i,
      r: function() {
        throw Error(l(522));
      },
      D: i,
      C: i,
      L: i,
      m: i,
      X: i,
      S: i,
      M: i
    },
    p: 0,
    findDOMNode: null
  }, s = Symbol.for("react.portal");
  function f(m, g, v) {
    var y = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: s,
      key: y == null ? null : "" + y,
      children: m,
      containerInfo: g,
      implementation: v
    };
  }
  var d = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function h(m, g) {
    if (m === "font") return "";
    if (typeof g == "string")
      return g === "use-credentials" ? g : "";
  }
  return Tt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, Tt.createPortal = function(m, g) {
    var v = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!g || g.nodeType !== 1 && g.nodeType !== 9 && g.nodeType !== 11)
      throw Error(l(299));
    return f(m, g, null, v);
  }, Tt.flushSync = function(m) {
    var g = d.T, v = o.p;
    try {
      if (d.T = null, o.p = 2, m) return m();
    } finally {
      d.T = g, o.p = v, o.d.f();
    }
  }, Tt.preconnect = function(m, g) {
    typeof m == "string" && (g ? (g = g.crossOrigin, g = typeof g == "string" ? g === "use-credentials" ? g : "" : void 0) : g = null, o.d.C(m, g));
  }, Tt.prefetchDNS = function(m) {
    typeof m == "string" && o.d.D(m);
  }, Tt.preinit = function(m, g) {
    if (typeof m == "string" && g && typeof g.as == "string") {
      var v = g.as, y = h(v, g.crossOrigin), C = typeof g.integrity == "string" ? g.integrity : void 0, R = typeof g.fetchPriority == "string" ? g.fetchPriority : void 0;
      v === "style" ? o.d.S(
        m,
        typeof g.precedence == "string" ? g.precedence : void 0,
        {
          crossOrigin: y,
          integrity: C,
          fetchPriority: R
        }
      ) : v === "script" && o.d.X(m, {
        crossOrigin: y,
        integrity: C,
        fetchPriority: R,
        nonce: typeof g.nonce == "string" ? g.nonce : void 0
      });
    }
  }, Tt.preinitModule = function(m, g) {
    if (typeof m == "string")
      if (typeof g == "object" && g !== null) {
        if (g.as == null || g.as === "script") {
          var v = h(
            g.as,
            g.crossOrigin
          );
          o.d.M(m, {
            crossOrigin: v,
            integrity: typeof g.integrity == "string" ? g.integrity : void 0,
            nonce: typeof g.nonce == "string" ? g.nonce : void 0
          });
        }
      } else g == null && o.d.M(m);
  }, Tt.preload = function(m, g) {
    if (typeof m == "string" && typeof g == "object" && g !== null && typeof g.as == "string") {
      var v = g.as, y = h(v, g.crossOrigin);
      o.d.L(m, v, {
        crossOrigin: y,
        integrity: typeof g.integrity == "string" ? g.integrity : void 0,
        nonce: typeof g.nonce == "string" ? g.nonce : void 0,
        type: typeof g.type == "string" ? g.type : void 0,
        fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0,
        referrerPolicy: typeof g.referrerPolicy == "string" ? g.referrerPolicy : void 0,
        imageSrcSet: typeof g.imageSrcSet == "string" ? g.imageSrcSet : void 0,
        imageSizes: typeof g.imageSizes == "string" ? g.imageSizes : void 0,
        media: typeof g.media == "string" ? g.media : void 0
      });
    }
  }, Tt.preloadModule = function(m, g) {
    if (typeof m == "string")
      if (g) {
        var v = h(g.as, g.crossOrigin);
        o.d.m(m, {
          as: typeof g.as == "string" && g.as !== "script" ? g.as : void 0,
          crossOrigin: v,
          integrity: typeof g.integrity == "string" ? g.integrity : void 0
        });
      } else o.d.m(m);
  }, Tt.requestFormReset = function(m) {
    o.d.r(m);
  }, Tt.unstable_batchedUpdates = function(m, g) {
    return m(g);
  }, Tt.useFormState = function(m, g, v) {
    return d.H.useFormState(m, g, v);
  }, Tt.useFormStatus = function() {
    return d.H.useHostTransitionStatus();
  }, Tt.version = "19.2.8", Tt;
}
var Lg;
function y0() {
  if (Lg) return df.exports;
  Lg = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (l) {
        console.error(l);
      }
  }
  return n(), df.exports = Ox(), df.exports;
}
var v0 = y0();
const iu = /* @__PURE__ */ Qf(v0);
function ml(n, ...l) {
  const i = new URL(`https://mui.com/production-error/?code=${n}`);
  return l.forEach((o) => i.searchParams.append("args[]", o)), `Minified MUI error #${n}; visit ${i} for the full message.`;
}
const Un = "$$material";
function Cu() {
  return Cu = Object.assign ? Object.assign.bind() : function(n) {
    for (var l = 1; l < arguments.length; l++) {
      var i = arguments[l];
      for (var o in i) ({}).hasOwnProperty.call(i, o) && (n[o] = i[o]);
    }
    return n;
  }, Cu.apply(null, arguments);
}
function Mx(n) {
  if (n.sheet)
    return n.sheet;
  for (var l = 0; l < document.styleSheets.length; l++)
    if (document.styleSheets[l].ownerNode === n)
      return document.styleSheets[l];
}
function zx(n) {
  var l = document.createElement("style");
  return l.setAttribute("data-emotion", n.key), n.nonce !== void 0 && l.setAttribute("nonce", n.nonce), l.appendChild(document.createTextNode("")), l.setAttribute("data-s", ""), l;
}
var b0 = /* @__PURE__ */ (function() {
  function n(i) {
    var o = this;
    this._insertTag = function(s) {
      var f;
      o.tags.length === 0 ? o.insertionPoint ? f = o.insertionPoint.nextSibling : o.prepend ? f = o.container.firstChild : f = o.before : f = o.tags[o.tags.length - 1].nextSibling, o.container.insertBefore(s, f), o.tags.push(s);
    }, this.isSpeedy = i.speedy === void 0 ? !0 : i.speedy, this.tags = [], this.ctr = 0, this.nonce = i.nonce, this.key = i.key, this.container = i.container, this.prepend = i.prepend, this.insertionPoint = i.insertionPoint, this.before = null;
  }
  var l = n.prototype;
  return l.hydrate = function(o) {
    o.forEach(this._insertTag);
  }, l.insert = function(o) {
    this.ctr % (this.isSpeedy ? 65e3 : 1) === 0 && this._insertTag(zx(this));
    var s = this.tags[this.tags.length - 1];
    if (this.isSpeedy) {
      var f = Mx(s);
      try {
        f.insertRule(o, f.cssRules.length);
      } catch {
      }
    } else
      s.appendChild(document.createTextNode(o));
    this.ctr++;
  }, l.flush = function() {
    this.tags.forEach(function(o) {
      var s;
      return (s = o.parentNode) == null ? void 0 : s.removeChild(o);
    }), this.tags = [], this.ctr = 0;
  }, n;
})(), Rt = "-ms-", Tu = "-moz-", we = "-webkit-", S0 = "comm", nd = "rule", ad = "decl", wx = "@import", x0 = "@keyframes", _x = "@layer", Dx = Math.abs, Nu = String.fromCharCode, Nx = Object.assign;
function Bx(n, l) {
  return St(n, 0) ^ 45 ? (((l << 2 ^ St(n, 0)) << 2 ^ St(n, 1)) << 2 ^ St(n, 2)) << 2 ^ St(n, 3) : 0;
}
function E0(n) {
  return n.trim();
}
function Ux(n, l) {
  return (n = l.exec(n)) ? n[0] : n;
}
function _e(n, l, i) {
  return n.replace(l, i);
}
function Nf(n, l) {
  return n.indexOf(l);
}
function St(n, l) {
  return n.charCodeAt(l) | 0;
}
function Ci(n, l, i) {
  return n.slice(l, i);
}
function wn(n) {
  return n.length;
}
function ld(n) {
  return n.length;
}
function ou(n, l) {
  return l.push(n), n;
}
function kx(n, l) {
  return n.map(l).join("");
}
var Bu = 1, dr = 1, C0 = 0, Lt = 0, ct = 0, yr = "";
function Uu(n, l, i, o, s, f, d) {
  return { value: n, root: l, parent: i, type: o, props: s, children: f, line: Bu, column: dr, length: d, return: "" };
}
function hi(n, l) {
  return Nx(Uu("", null, null, "", null, null, 0), n, { length: -n.length }, l);
}
function Lx() {
  return ct;
}
function jx() {
  return ct = Lt > 0 ? St(yr, --Lt) : 0, dr--, ct === 10 && (dr = 1, Bu--), ct;
}
function Ft() {
  return ct = Lt < C0 ? St(yr, Lt++) : 0, dr++, ct === 10 && (dr = 1, Bu++), ct;
}
function kn() {
  return St(yr, Lt);
}
function gu() {
  return Lt;
}
function Di(n, l) {
  return Ci(yr, n, l);
}
function Ti(n) {
  switch (n) {
    // \0 \t \n \r \s whitespace token
    case 0:
    case 9:
    case 10:
    case 13:
    case 32:
      return 5;
    // ! + , / > @ ~ isolate token
    case 33:
    case 43:
    case 44:
    case 47:
    case 62:
    case 64:
    case 126:
    // ; { } breakpoint token
    case 59:
    case 123:
    case 125:
      return 4;
    // : accompanied token
    case 58:
      return 3;
    // " ' ( [ opening delimit token
    case 34:
    case 39:
    case 40:
    case 91:
      return 2;
    // ) ] closing delimit token
    case 41:
    case 93:
      return 1;
  }
  return 0;
}
function T0(n) {
  return Bu = dr = 1, C0 = wn(yr = n), Lt = 0, [];
}
function R0(n) {
  return yr = "", n;
}
function yu(n) {
  return E0(Di(Lt - 1, Bf(n === 91 ? n + 2 : n === 40 ? n + 1 : n)));
}
function Hx(n) {
  for (; (ct = kn()) && ct < 33; )
    Ft();
  return Ti(n) > 2 || Ti(ct) > 3 ? "" : " ";
}
function $x(n, l) {
  for (; --l && Ft() && !(ct < 48 || ct > 102 || ct > 57 && ct < 65 || ct > 70 && ct < 97); )
    ;
  return Di(n, gu() + (l < 6 && kn() == 32 && Ft() == 32));
}
function Bf(n) {
  for (; Ft(); )
    switch (ct) {
      // ] ) " '
      case n:
        return Lt;
      // " '
      case 34:
      case 39:
        n !== 34 && n !== 39 && Bf(ct);
        break;
      // (
      case 40:
        n === 41 && Bf(n);
        break;
      // \
      case 92:
        Ft();
        break;
    }
  return Lt;
}
function qx(n, l) {
  for (; Ft() && n + ct !== 57; )
    if (n + ct === 84 && kn() === 47)
      break;
  return "/*" + Di(l, Lt - 1) + "*" + Nu(n === 47 ? n : Ft());
}
function Yx(n) {
  for (; !Ti(kn()); )
    Ft();
  return Di(n, Lt);
}
function Gx(n) {
  return R0(vu("", null, null, null, [""], n = T0(n), 0, [0], n));
}
function vu(n, l, i, o, s, f, d, h, m) {
  for (var g = 0, v = 0, y = d, C = 0, R = 0, T = 0, E = 1, M = 1, _ = 1, H = 0, D = "", U = s, z = f, Y = o, $ = D; M; )
    switch (T = H, H = Ft()) {
      // (
      case 40:
        if (T != 108 && St($, y - 1) == 58) {
          Nf($ += _e(yu(H), "&", "&\f"), "&\f") != -1 && (_ = -1);
          break;
        }
      // " ' [
      case 34:
      case 39:
      case 91:
        $ += yu(H);
        break;
      // \t \n \r \s
      case 9:
      case 10:
      case 13:
      case 32:
        $ += Hx(T);
        break;
      // \
      case 92:
        $ += $x(gu() - 1, 7);
        continue;
      // /
      case 47:
        switch (kn()) {
          case 42:
          case 47:
            ou(Vx(qx(Ft(), gu()), l, i), m);
            break;
          default:
            $ += "/";
        }
        break;
      // {
      case 123 * E:
        h[g++] = wn($) * _;
      // } ; \0
      case 125 * E:
      case 59:
      case 0:
        switch (H) {
          // \0 }
          case 0:
          case 125:
            M = 0;
          // ;
          case 59 + v:
            _ == -1 && ($ = _e($, /\f/g, "")), R > 0 && wn($) - y && ou(R > 32 ? Hg($ + ";", o, i, y - 1) : Hg(_e($, " ", "") + ";", o, i, y - 2), m);
            break;
          // @ ;
          case 59:
            $ += ";";
          // { rule/at-rule
          default:
            if (ou(Y = jg($, l, i, g, v, s, h, D, U = [], z = [], y), f), H === 123)
              if (v === 0)
                vu($, l, Y, Y, U, f, y, h, z);
              else
                switch (C === 99 && St($, 3) === 110 ? 100 : C) {
                  // d l m s
                  case 100:
                  case 108:
                  case 109:
                  case 115:
                    vu(n, Y, Y, o && ou(jg(n, Y, Y, 0, 0, s, h, D, s, U = [], y), z), s, z, y, h, o ? U : z);
                    break;
                  default:
                    vu($, Y, Y, Y, [""], z, 0, h, z);
                }
        }
        g = v = R = 0, E = _ = 1, D = $ = "", y = d;
        break;
      // :
      case 58:
        y = 1 + wn($), R = T;
      default:
        if (E < 1) {
          if (H == 123)
            --E;
          else if (H == 125 && E++ == 0 && jx() == 125)
            continue;
        }
        switch ($ += Nu(H), H * E) {
          // &
          case 38:
            _ = v > 0 ? 1 : ($ += "\f", -1);
            break;
          // ,
          case 44:
            h[g++] = (wn($) - 1) * _, _ = 1;
            break;
          // @
          case 64:
            kn() === 45 && ($ += yu(Ft())), C = kn(), v = y = wn(D = $ += Yx(gu())), H++;
            break;
          // -
          case 45:
            T === 45 && wn($) == 2 && (E = 0);
        }
    }
  return f;
}
function jg(n, l, i, o, s, f, d, h, m, g, v) {
  for (var y = s - 1, C = s === 0 ? f : [""], R = ld(C), T = 0, E = 0, M = 0; T < o; ++T)
    for (var _ = 0, H = Ci(n, y + 1, y = Dx(E = d[T])), D = n; _ < R; ++_)
      (D = E0(E > 0 ? C[_] + " " + H : _e(H, /&\f/g, C[_]))) && (m[M++] = D);
  return Uu(n, l, i, s === 0 ? nd : h, m, g, v);
}
function Vx(n, l, i) {
  return Uu(n, l, i, S0, Nu(Lx()), Ci(n, 2, -2), 0);
}
function Hg(n, l, i, o) {
  return Uu(n, l, i, ad, Ci(n, 0, o), Ci(n, o + 1, -1), o);
}
function sr(n, l) {
  for (var i = "", o = ld(n), s = 0; s < o; s++)
    i += l(n[s], s, n, l) || "";
  return i;
}
function Xx(n, l, i, o) {
  switch (n.type) {
    case _x:
      if (n.children.length) break;
    case wx:
    case ad:
      return n.return = n.return || n.value;
    case S0:
      return "";
    case x0:
      return n.return = n.value + "{" + sr(n.children, o) + "}";
    case nd:
      n.value = n.props.join(",");
  }
  return wn(i = sr(n.children, o)) ? n.return = n.value + "{" + i + "}" : "";
}
function Qx(n) {
  var l = ld(n);
  return function(i, o, s, f) {
    for (var d = "", h = 0; h < l; h++)
      d += n[h](i, o, s, f) || "";
    return d;
  };
}
function Kx(n) {
  return function(l) {
    l.root || (l = l.return) && n(l);
  };
}
function A0(n) {
  var l = /* @__PURE__ */ Object.create(null);
  return function(i) {
    return l[i] === void 0 && (l[i] = n(i)), l[i];
  };
}
var Zx = function(l, i, o) {
  for (var s = 0, f = 0; s = f, f = kn(), s === 38 && f === 12 && (i[o] = 1), !Ti(f); )
    Ft();
  return Di(l, Lt);
}, Jx = function(l, i) {
  var o = -1, s = 44;
  do
    switch (Ti(s)) {
      case 0:
        s === 38 && kn() === 12 && (i[o] = 1), l[o] += Zx(Lt - 1, i, o);
        break;
      case 2:
        l[o] += yu(s);
        break;
      case 4:
        if (s === 44) {
          l[++o] = kn() === 58 ? "&\f" : "", i[o] = l[o].length;
          break;
        }
      // fallthrough
      default:
        l[o] += Nu(s);
    }
  while (s = Ft());
  return l;
}, Wx = function(l, i) {
  return R0(Jx(T0(l), i));
}, $g = /* @__PURE__ */ new WeakMap(), Fx = function(l) {
  if (!(l.type !== "rule" || !l.parent || // positive .length indicates that this rule contains pseudo
  // negative .length indicates that this rule has been already prefixed
  l.length < 1)) {
    for (var i = l.value, o = l.parent, s = l.column === o.column && l.line === o.line; o.type !== "rule"; )
      if (o = o.parent, !o) return;
    if (!(l.props.length === 1 && i.charCodeAt(0) !== 58 && !$g.get(o)) && !s) {
      $g.set(l, !0);
      for (var f = [], d = Wx(i, f), h = o.props, m = 0, g = 0; m < d.length; m++)
        for (var v = 0; v < h.length; v++, g++)
          l.props[g] = f[m] ? d[m].replace(/&\f/g, h[v]) : h[v] + " " + d[m];
    }
  }
}, Ix = function(l) {
  if (l.type === "decl") {
    var i = l.value;
    // charcode for l
    i.charCodeAt(0) === 108 && // charcode for b
    i.charCodeAt(2) === 98 && (l.return = "", l.value = "");
  }
};
function O0(n, l) {
  switch (Bx(n, l)) {
    // color-adjust
    case 5103:
      return we + "print-" + n + n;
    // animation, animation-(delay|direction|duration|fill-mode|iteration-count|name|play-state|timing-function)
    case 5737:
    case 4201:
    case 3177:
    case 3433:
    case 1641:
    case 4457:
    case 2921:
    // text-decoration, filter, clip-path, backface-visibility, column, box-decoration-break
    case 5572:
    case 6356:
    case 5844:
    case 3191:
    case 6645:
    case 3005:
    // mask, mask-image, mask-(mode|clip|size), mask-(repeat|origin), mask-position, mask-composite,
    case 6391:
    case 5879:
    case 5623:
    case 6135:
    case 4599:
    case 4855:
    // background-clip, columns, column-(count|fill|gap|rule|rule-color|rule-style|rule-width|span|width)
    case 4215:
    case 6389:
    case 5109:
    case 5365:
    case 5621:
    case 3829:
      return we + n + n;
    // appearance, user-select, transform, hyphens, text-size-adjust
    case 5349:
    case 4246:
    case 4810:
    case 6968:
    case 2756:
      return we + n + Tu + n + Rt + n + n;
    // flex, flex-direction
    case 6828:
    case 4268:
      return we + n + Rt + n + n;
    // order
    case 6165:
      return we + n + Rt + "flex-" + n + n;
    // align-items
    case 5187:
      return we + n + _e(n, /(\w+).+(:[^]+)/, we + "box-$1$2" + Rt + "flex-$1$2") + n;
    // align-self
    case 5443:
      return we + n + Rt + "flex-item-" + _e(n, /flex-|-self/, "") + n;
    // align-content
    case 4675:
      return we + n + Rt + "flex-line-pack" + _e(n, /align-content|flex-|-self/, "") + n;
    // flex-shrink
    case 5548:
      return we + n + Rt + _e(n, "shrink", "negative") + n;
    // flex-basis
    case 5292:
      return we + n + Rt + _e(n, "basis", "preferred-size") + n;
    // flex-grow
    case 6060:
      return we + "box-" + _e(n, "-grow", "") + we + n + Rt + _e(n, "grow", "positive") + n;
    // transition
    case 4554:
      return we + _e(n, /([^-])(transform)/g, "$1" + we + "$2") + n;
    // cursor
    case 6187:
      return _e(_e(_e(n, /(zoom-|grab)/, we + "$1"), /(image-set)/, we + "$1"), n, "") + n;
    // background, background-image
    case 5495:
    case 3959:
      return _e(n, /(image-set\([^]*)/, we + "$1$`$1");
    // justify-content
    case 4968:
      return _e(_e(n, /(.+:)(flex-)?(.*)/, we + "box-pack:$3" + Rt + "flex-pack:$3"), /s.+-b[^;]+/, "justify") + we + n + n;
    // (margin|padding)-inline-(start|end)
    case 4095:
    case 3583:
    case 4068:
    case 2532:
      return _e(n, /(.+)-inline(.+)/, we + "$1$2") + n;
    // (min|max)?(width|height|inline-size|block-size)
    case 8116:
    case 7059:
    case 5753:
    case 5535:
    case 5445:
    case 5701:
    case 4933:
    case 4677:
    case 5533:
    case 5789:
    case 5021:
    case 4765:
      if (wn(n) - 1 - l > 6) switch (St(n, l + 1)) {
        // (m)ax-content, (m)in-content
        case 109:
          if (St(n, l + 4) !== 45) break;
        // (f)ill-available, (f)it-content
        case 102:
          return _e(n, /(.+:)(.+)-([^]+)/, "$1" + we + "$2-$3$1" + Tu + (St(n, l + 3) == 108 ? "$3" : "$2-$3")) + n;
        // (s)tretch
        case 115:
          return ~Nf(n, "stretch") ? O0(_e(n, "stretch", "fill-available"), l) + n : n;
      }
      break;
    // position: sticky
    case 4949:
      if (St(n, l + 1) !== 115) break;
    // display: (flex|inline-flex)
    case 6444:
      switch (St(n, wn(n) - 3 - (~Nf(n, "!important") && 10))) {
        // stic(k)y
        case 107:
          return _e(n, ":", ":" + we) + n;
        // (inline-)?fl(e)x
        case 101:
          return _e(n, /(.+:)([^;!]+)(;|!.+)?/, "$1" + we + (St(n, 14) === 45 ? "inline-" : "") + "box$3$1" + we + "$2$3$1" + Rt + "$2box$3") + n;
      }
      break;
    // writing-mode
    case 5936:
      switch (St(n, l + 11)) {
        // vertical-l(r)
        case 114:
          return we + n + Rt + _e(n, /[svh]\w+-[tblr]{2}/, "tb") + n;
        // vertical-r(l)
        case 108:
          return we + n + Rt + _e(n, /[svh]\w+-[tblr]{2}/, "tb-rl") + n;
        // horizontal(-)tb
        case 45:
          return we + n + Rt + _e(n, /[svh]\w+-[tblr]{2}/, "lr") + n;
      }
      return we + n + Rt + n + n;
  }
  return n;
}
var Px = function(l, i, o, s) {
  if (l.length > -1 && !l.return) switch (l.type) {
    case ad:
      l.return = O0(l.value, l.length);
      break;
    case x0:
      return sr([hi(l, {
        value: _e(l.value, "@", "@" + we)
      })], s);
    case nd:
      if (l.length) return kx(l.props, function(f) {
        switch (Ux(f, /(::plac\w+|:read-\w+)/)) {
          // :read-(only|write)
          case ":read-only":
          case ":read-write":
            return sr([hi(l, {
              props: [_e(f, /:(read-\w+)/, ":" + Tu + "$1")]
            })], s);
          // :placeholder
          case "::placeholder":
            return sr([hi(l, {
              props: [_e(f, /:(plac\w+)/, ":" + we + "input-$1")]
            }), hi(l, {
              props: [_e(f, /:(plac\w+)/, ":" + Tu + "$1")]
            }), hi(l, {
              props: [_e(f, /:(plac\w+)/, Rt + "input-$1")]
            })], s);
        }
        return "";
      });
  }
}, eE = [Px], M0 = function(l) {
  var i = l.key;
  if (i === "css") {
    var o = document.querySelectorAll("style[data-emotion]:not([data-s])");
    Array.prototype.forEach.call(o, function(E) {
      var M = E.getAttribute("data-emotion");
      M.indexOf(" ") !== -1 && (document.head.appendChild(E), E.setAttribute("data-s", ""));
    });
  }
  var s = l.stylisPlugins || eE, f = {}, d, h = [];
  d = l.container || document.head, Array.prototype.forEach.call(
    // this means we will ignore elements which don't have a space in them which
    // means that the style elements we're looking at are only Emotion 11 server-rendered style elements
    document.querySelectorAll('style[data-emotion^="' + i + ' "]'),
    function(E) {
      for (var M = E.getAttribute("data-emotion").split(" "), _ = 1; _ < M.length; _++)
        f[M[_]] = !0;
      h.push(E);
    }
  );
  var m, g = [Fx, Ix];
  {
    var v, y = [Xx, Kx(function(E) {
      v.insert(E);
    })], C = Qx(g.concat(s, y)), R = function(M) {
      return sr(Gx(M), C);
    };
    m = function(M, _, H, D) {
      v = H, R(M ? M + "{" + _.styles + "}" : _.styles), D && (T.inserted[_.name] = !0);
    };
  }
  var T = {
    key: i,
    sheet: new b0({
      key: i,
      container: d,
      nonce: l.nonce,
      speedy: l.speedy,
      prepend: l.prepend,
      insertionPoint: l.insertionPoint
    }),
    nonce: l.nonce,
    inserted: f,
    registered: {},
    insert: m
  };
  return T.sheet.hydrate(h), T;
}, pf = { exports: {} }, Ne = {};
/** @license React v16.13.1
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var qg;
function tE() {
  if (qg) return Ne;
  qg = 1;
  var n = typeof Symbol == "function" && Symbol.for, l = n ? Symbol.for("react.element") : 60103, i = n ? Symbol.for("react.portal") : 60106, o = n ? Symbol.for("react.fragment") : 60107, s = n ? Symbol.for("react.strict_mode") : 60108, f = n ? Symbol.for("react.profiler") : 60114, d = n ? Symbol.for("react.provider") : 60109, h = n ? Symbol.for("react.context") : 60110, m = n ? Symbol.for("react.async_mode") : 60111, g = n ? Symbol.for("react.concurrent_mode") : 60111, v = n ? Symbol.for("react.forward_ref") : 60112, y = n ? Symbol.for("react.suspense") : 60113, C = n ? Symbol.for("react.suspense_list") : 60120, R = n ? Symbol.for("react.memo") : 60115, T = n ? Symbol.for("react.lazy") : 60116, E = n ? Symbol.for("react.block") : 60121, M = n ? Symbol.for("react.fundamental") : 60117, _ = n ? Symbol.for("react.responder") : 60118, H = n ? Symbol.for("react.scope") : 60119;
  function D(z) {
    if (typeof z == "object" && z !== null) {
      var Y = z.$$typeof;
      switch (Y) {
        case l:
          switch (z = z.type, z) {
            case m:
            case g:
            case o:
            case f:
            case s:
            case y:
              return z;
            default:
              switch (z = z && z.$$typeof, z) {
                case h:
                case v:
                case T:
                case R:
                case d:
                  return z;
                default:
                  return Y;
              }
          }
        case i:
          return Y;
      }
    }
  }
  function U(z) {
    return D(z) === g;
  }
  return Ne.AsyncMode = m, Ne.ConcurrentMode = g, Ne.ContextConsumer = h, Ne.ContextProvider = d, Ne.Element = l, Ne.ForwardRef = v, Ne.Fragment = o, Ne.Lazy = T, Ne.Memo = R, Ne.Portal = i, Ne.Profiler = f, Ne.StrictMode = s, Ne.Suspense = y, Ne.isAsyncMode = function(z) {
    return U(z) || D(z) === m;
  }, Ne.isConcurrentMode = U, Ne.isContextConsumer = function(z) {
    return D(z) === h;
  }, Ne.isContextProvider = function(z) {
    return D(z) === d;
  }, Ne.isElement = function(z) {
    return typeof z == "object" && z !== null && z.$$typeof === l;
  }, Ne.isForwardRef = function(z) {
    return D(z) === v;
  }, Ne.isFragment = function(z) {
    return D(z) === o;
  }, Ne.isLazy = function(z) {
    return D(z) === T;
  }, Ne.isMemo = function(z) {
    return D(z) === R;
  }, Ne.isPortal = function(z) {
    return D(z) === i;
  }, Ne.isProfiler = function(z) {
    return D(z) === f;
  }, Ne.isStrictMode = function(z) {
    return D(z) === s;
  }, Ne.isSuspense = function(z) {
    return D(z) === y;
  }, Ne.isValidElementType = function(z) {
    return typeof z == "string" || typeof z == "function" || z === o || z === g || z === f || z === s || z === y || z === C || typeof z == "object" && z !== null && (z.$$typeof === T || z.$$typeof === R || z.$$typeof === d || z.$$typeof === h || z.$$typeof === v || z.$$typeof === M || z.$$typeof === _ || z.$$typeof === H || z.$$typeof === E);
  }, Ne.typeOf = D, Ne;
}
var Yg;
function nE() {
  return Yg || (Yg = 1, pf.exports = tE()), pf.exports;
}
var hf, Gg;
function aE() {
  if (Gg) return hf;
  Gg = 1;
  var n = nE(), l = {
    childContextTypes: !0,
    contextType: !0,
    contextTypes: !0,
    defaultProps: !0,
    displayName: !0,
    getDefaultProps: !0,
    getDerivedStateFromError: !0,
    getDerivedStateFromProps: !0,
    mixins: !0,
    propTypes: !0,
    type: !0
  }, i = {
    name: !0,
    length: !0,
    prototype: !0,
    caller: !0,
    callee: !0,
    arguments: !0,
    arity: !0
  }, o = {
    $$typeof: !0,
    render: !0,
    defaultProps: !0,
    displayName: !0,
    propTypes: !0
  }, s = {
    $$typeof: !0,
    compare: !0,
    defaultProps: !0,
    displayName: !0,
    propTypes: !0,
    type: !0
  }, f = {};
  f[n.ForwardRef] = o, f[n.Memo] = s;
  function d(T) {
    return n.isMemo(T) ? s : f[T.$$typeof] || l;
  }
  var h = Object.defineProperty, m = Object.getOwnPropertyNames, g = Object.getOwnPropertySymbols, v = Object.getOwnPropertyDescriptor, y = Object.getPrototypeOf, C = Object.prototype;
  function R(T, E, M) {
    if (typeof E != "string") {
      if (C) {
        var _ = y(E);
        _ && _ !== C && R(T, _, M);
      }
      var H = m(E);
      g && (H = H.concat(g(E)));
      for (var D = d(T), U = d(E), z = 0; z < H.length; ++z) {
        var Y = H[z];
        if (!i[Y] && !(M && M[Y]) && !(U && U[Y]) && !(D && D[Y])) {
          var $ = v(E, Y);
          try {
            h(T, Y, $);
          } catch {
          }
        }
      }
    }
    return T;
  }
  return hf = R, hf;
}
aE();
var lE = !0;
function z0(n, l, i) {
  var o = "";
  return i.split(" ").forEach(function(s) {
    n[s] !== void 0 ? l.push(n[s] + ";") : s && (o += s + " ");
  }), o;
}
var rd = function(l, i, o) {
  var s = l.key + "-" + i.name;
  // we only need to add the styles to the registered cache if the
  // class name could be used further down
  // the tree but if it's a string tag, we know it won't
  // so we don't have to add it to registered cache.
  // this improves memory usage since we can avoid storing the whole style string
  (o === !1 || // we need to always store it if we're in compat mode and
  // in node since emotion-server relies on whether a style is in
  // the registered cache to know whether a style is global or not
  // also, note that this check will be dead code eliminated in the browser
  lE === !1) && l.registered[s] === void 0 && (l.registered[s] = i.styles);
}, id = function(l, i, o) {
  rd(l, i, o);
  var s = l.key + "-" + i.name;
  if (l.inserted[i.name] === void 0) {
    var f = i;
    do
      l.insert(i === f ? "." + s : "", f, l.sheet, !0), f = f.next;
    while (f !== void 0);
  }
};
function rE(n) {
  for (var l = 0, i, o = 0, s = n.length; s >= 4; ++o, s -= 4)
    i = n.charCodeAt(o) & 255 | (n.charCodeAt(++o) & 255) << 8 | (n.charCodeAt(++o) & 255) << 16 | (n.charCodeAt(++o) & 255) << 24, i = /* Math.imul(k, m): */
    (i & 65535) * 1540483477 + ((i >>> 16) * 59797 << 16), i ^= /* k >>> r: */
    i >>> 24, l = /* Math.imul(k, m): */
    (i & 65535) * 1540483477 + ((i >>> 16) * 59797 << 16) ^ /* Math.imul(h, m): */
    (l & 65535) * 1540483477 + ((l >>> 16) * 59797 << 16);
  switch (s) {
    case 3:
      l ^= (n.charCodeAt(o + 2) & 255) << 16;
    case 2:
      l ^= (n.charCodeAt(o + 1) & 255) << 8;
    case 1:
      l ^= n.charCodeAt(o) & 255, l = /* Math.imul(h, m): */
      (l & 65535) * 1540483477 + ((l >>> 16) * 59797 << 16);
  }
  return l ^= l >>> 13, l = /* Math.imul(h, m): */
  (l & 65535) * 1540483477 + ((l >>> 16) * 59797 << 16), ((l ^ l >>> 15) >>> 0).toString(36);
}
var iE = {
  animationIterationCount: 1,
  aspectRatio: 1,
  borderImageOutset: 1,
  borderImageSlice: 1,
  borderImageWidth: 1,
  boxFlex: 1,
  boxFlexGroup: 1,
  boxOrdinalGroup: 1,
  columnCount: 1,
  columns: 1,
  flex: 1,
  flexGrow: 1,
  flexPositive: 1,
  flexShrink: 1,
  flexNegative: 1,
  flexOrder: 1,
  gridRow: 1,
  gridRowEnd: 1,
  gridRowSpan: 1,
  gridRowStart: 1,
  gridColumn: 1,
  gridColumnEnd: 1,
  gridColumnSpan: 1,
  gridColumnStart: 1,
  msGridRow: 1,
  msGridRowSpan: 1,
  msGridColumn: 1,
  msGridColumnSpan: 1,
  fontWeight: 1,
  lineHeight: 1,
  opacity: 1,
  order: 1,
  orphans: 1,
  scale: 1,
  tabSize: 1,
  widows: 1,
  zIndex: 1,
  zoom: 1,
  WebkitLineClamp: 1,
  // SVG-related properties
  fillOpacity: 1,
  floodOpacity: 1,
  stopOpacity: 1,
  strokeDasharray: 1,
  strokeDashoffset: 1,
  strokeMiterlimit: 1,
  strokeOpacity: 1,
  strokeWidth: 1
}, oE = /[A-Z]|^ms/g, uE = /_EMO_([^_]+?)_([^]*?)_EMO_/g, w0 = function(l) {
  return l.charCodeAt(1) === 45;
}, Vg = function(l) {
  return l != null && typeof l != "boolean";
}, mf = /* @__PURE__ */ A0(function(n) {
  return w0(n) ? n : n.replace(oE, "-$&").toLowerCase();
}), Xg = function(l, i) {
  switch (l) {
    case "animation":
    case "animationName":
      if (typeof i == "string")
        return i.replace(uE, function(o, s, f) {
          return _n = {
            name: s,
            styles: f,
            next: _n
          }, s;
        });
  }
  return iE[l] !== 1 && !w0(l) && typeof i == "number" && i !== 0 ? i + "px" : i;
};
function Ri(n, l, i) {
  if (i == null)
    return "";
  var o = i;
  if (o.__emotion_styles !== void 0)
    return o;
  switch (typeof i) {
    case "boolean":
      return "";
    case "object": {
      var s = i;
      if (s.anim === 1)
        return _n = {
          name: s.name,
          styles: s.styles,
          next: _n
        }, s.name;
      var f = i;
      if (f.styles !== void 0) {
        var d = f.next;
        if (d !== void 0)
          for (; d !== void 0; )
            _n = {
              name: d.name,
              styles: d.styles,
              next: _n
            }, d = d.next;
        var h = f.styles + ";";
        return h;
      }
      return sE(n, l, i);
    }
    case "function": {
      if (n !== void 0) {
        var m = _n, g = i(n);
        return _n = m, Ri(n, l, g);
      }
      break;
    }
  }
  var v = i;
  if (l == null)
    return v;
  var y = l[v];
  return y !== void 0 ? y : v;
}
function sE(n, l, i) {
  var o = "";
  if (Array.isArray(i))
    for (var s = 0; s < i.length; s++)
      o += Ri(n, l, i[s]) + ";";
  else
    for (var f in i) {
      var d = i[f];
      if (typeof d != "object") {
        var h = d;
        l != null && l[h] !== void 0 ? o += f + "{" + l[h] + "}" : Vg(h) && (o += mf(f) + ":" + Xg(f, h) + ";");
      } else if (Array.isArray(d) && typeof d[0] == "string" && (l == null || l[d[0]] === void 0))
        for (var m = 0; m < d.length; m++)
          Vg(d[m]) && (o += mf(f) + ":" + Xg(f, d[m]) + ";");
      else {
        var g = Ri(n, l, d);
        switch (f) {
          case "animation":
          case "animationName": {
            o += mf(f) + ":" + g + ";";
            break;
          }
          default:
            o += f + "{" + g + "}";
        }
      }
    }
  return o;
}
var Qg = /label:\s*([^\s;{]+)\s*(;|$)/g, _n;
function Ni(n, l, i) {
  if (n.length === 1 && typeof n[0] == "object" && n[0] !== null && n[0].styles !== void 0)
    return n[0];
  var o = !0, s = "";
  _n = void 0;
  var f = n[0];
  if (f == null || f.raw === void 0)
    o = !1, s += Ri(i, l, f);
  else {
    var d = f;
    s += d[0];
  }
  for (var h = 1; h < n.length; h++)
    if (s += Ri(i, l, n[h]), o) {
      var m = f;
      s += m[h];
    }
  Qg.lastIndex = 0;
  for (var g = "", v; (v = Qg.exec(s)) !== null; )
    g += "-" + v[1];
  var y = rE(s) + g;
  return {
    name: y,
    styles: s,
    next: _n
  };
}
var cE = function(l) {
  return l();
}, _0 = Su.useInsertionEffect ? Su.useInsertionEffect : !1, D0 = _0 || cE, Kg = _0 || x.useLayoutEffect, N0 = /* @__PURE__ */ x.createContext(
  // we're doing this to avoid preconstruct's dead code elimination in this one case
  // because this module is primarily intended for the browser and node
  // but it's also required in react native and similar environments sometimes
  // and we could have a special build just for that
  // but this is much easier and the native packages
  // might use a different theme context in the future anyway
  typeof HTMLElement < "u" ? /* @__PURE__ */ M0({
    key: "css"
  }) : null
), fE = N0.Provider, od = function(l) {
  return /* @__PURE__ */ x.forwardRef(function(i, o) {
    var s = x.useContext(N0);
    return l(i, s, o);
  });
}, Bi = /* @__PURE__ */ x.createContext({}), ud = {}.hasOwnProperty, Uf = "__EMOTION_TYPE_PLEASE_DO_NOT_USE__", dE = function(l, i) {
  var o = {};
  for (var s in i)
    ud.call(i, s) && (o[s] = i[s]);
  return o[Uf] = l, o;
}, pE = function(l) {
  var i = l.cache, o = l.serialized, s = l.isStringTag;
  return rd(i, o, s), D0(function() {
    return id(i, o, s);
  }), null;
}, hE = /* @__PURE__ */ od(function(n, l, i) {
  var o = n.css;
  typeof o == "string" && l.registered[o] !== void 0 && (o = l.registered[o]);
  var s = n[Uf], f = [o], d = "";
  typeof n.className == "string" ? d = z0(l.registered, f, n.className) : n.className != null && (d = n.className + " ");
  var h = Ni(f, void 0, x.useContext(Bi));
  d += l.key + "-" + h.name;
  var m = {};
  for (var g in n)
    ud.call(n, g) && g !== "css" && g !== Uf && (m[g] = n[g]);
  return m.className = d, i && (m.ref = i), /* @__PURE__ */ x.createElement(x.Fragment, null, /* @__PURE__ */ x.createElement(pE, {
    cache: l,
    serialized: h,
    isStringTag: typeof s == "string"
  }), /* @__PURE__ */ x.createElement(s, m));
}), mE = hE, Zg = function(l, i) {
  var o = arguments;
  if (i == null || !ud.call(i, "css"))
    return x.createElement.apply(void 0, o);
  var s = o.length, f = new Array(s);
  f[0] = mE, f[1] = dE(l, i);
  for (var d = 2; d < s; d++)
    f[d] = o[d];
  return x.createElement.apply(null, f);
};
(function(n) {
  var l;
  l || (l = n.JSX || (n.JSX = {}));
})(Zg || (Zg = {}));
var gE = /* @__PURE__ */ od(function(n, l) {
  var i = n.styles, o = Ni([i], void 0, x.useContext(Bi)), s = x.useRef();
  return Kg(function() {
    var f = l.key + "-global", d = new l.sheet.constructor({
      key: f,
      nonce: l.sheet.nonce,
      container: l.sheet.container,
      speedy: l.sheet.isSpeedy
    }), h = !1, m = document.querySelector('style[data-emotion="' + f + " " + o.name + '"]');
    return l.sheet.tags.length && (d.before = l.sheet.tags[0]), m !== null && (h = !0, m.setAttribute("data-emotion", f), d.hydrate([m])), s.current = [d, h], function() {
      d.flush();
    };
  }, [l]), Kg(function() {
    var f = s.current, d = f[0], h = f[1];
    if (h) {
      f[1] = !1;
      return;
    }
    if (o.next !== void 0 && id(l, o.next, !0), d.tags.length) {
      var m = d.tags[d.tags.length - 1].nextElementSibling;
      d.before = m, d.flush();
    }
    l.insert("", o, d, !1);
  }, [l, o.name]), null;
});
function sd() {
  for (var n = arguments.length, l = new Array(n), i = 0; i < n; i++)
    l[i] = arguments[i];
  return Ni(l);
}
function Ui() {
  var n = sd.apply(void 0, arguments), l = "animation-" + n.name;
  return {
    name: l,
    styles: "@keyframes " + l + "{" + n.styles + "}",
    anim: 1,
    toString: function() {
      return "_EMO_" + this.name + "_" + this.styles + "_EMO_";
    }
  };
}
var yE = /^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|disableRemotePlayback|download|draggable|encType|enterKeyHint|fetchpriority|fetchPriority|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|popover|popoverTarget|popoverTargetAction|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/, vE = /* @__PURE__ */ A0(
  function(n) {
    return yE.test(n) || n.charCodeAt(0) === 111 && n.charCodeAt(1) === 110 && n.charCodeAt(2) < 91;
  }
  /* Z+1 */
), bE = vE, SE = function(l) {
  return l !== "theme";
}, Jg = function(l) {
  return typeof l == "string" && // 96 is one less than the char code
  // for "a" so this is checking that
  // it's a lowercase character
  l.charCodeAt(0) > 96 ? bE : SE;
}, Wg = function(l, i, o) {
  var s;
  if (i) {
    var f = i.shouldForwardProp;
    s = l.__emotion_forwardProp && f ? function(d) {
      return l.__emotion_forwardProp(d) && f(d);
    } : f;
  }
  return typeof s != "function" && o && (s = l.__emotion_forwardProp), s;
}, xE = function(l) {
  var i = l.cache, o = l.serialized, s = l.isStringTag;
  return rd(i, o, s), D0(function() {
    return id(i, o, s);
  }), null;
}, EE = function n(l, i) {
  var o = l.__emotion_real === l, s = o && l.__emotion_base || l, f, d;
  i !== void 0 && (f = i.label, d = i.target);
  var h = Wg(l, i, o), m = h || Jg(s), g = !m("as");
  return function() {
    var v = arguments, y = o && l.__emotion_styles !== void 0 ? l.__emotion_styles.slice(0) : [];
    if (f !== void 0 && y.push("label:" + f + ";"), v[0] == null || v[0].raw === void 0)
      y.push.apply(y, v);
    else {
      var C = v[0];
      y.push(C[0]);
      for (var R = v.length, T = 1; T < R; T++)
        y.push(v[T], C[T]);
    }
    var E = od(function(M, _, H) {
      var D = g && M.as || s, U = "", z = [], Y = M;
      if (M.theme == null) {
        Y = {};
        for (var $ in M)
          Y[$] = M[$];
        Y.theme = x.useContext(Bi);
      }
      typeof M.className == "string" ? U = z0(_.registered, z, M.className) : M.className != null && (U = M.className + " ");
      var F = Ni(y.concat(z), _.registered, Y);
      U += _.key + "-" + F.name, d !== void 0 && (U += " " + d);
      var I = g && h === void 0 ? Jg(D) : m, S = {};
      for (var Q in M)
        g && Q === "as" || I(Q) && (S[Q] = M[Q]);
      return S.className = U, H && (S.ref = H), /* @__PURE__ */ x.createElement(x.Fragment, null, /* @__PURE__ */ x.createElement(xE, {
        cache: _,
        serialized: F,
        isStringTag: typeof D == "string"
      }), /* @__PURE__ */ x.createElement(D, S));
    });
    return E.displayName = f !== void 0 ? f : "Styled(" + (typeof s == "string" ? s : s.displayName || s.name || "Component") + ")", E.defaultProps = l.defaultProps, E.__emotion_real = E, E.__emotion_base = s, E.__emotion_styles = y, E.__emotion_forwardProp = h, Object.defineProperty(E, "toString", {
      value: function() {
        return "." + d;
      }
    }), E.withComponent = function(M, _) {
      var H = n(M, Cu({}, i, _, {
        shouldForwardProp: Wg(E, _, !0)
      }));
      return H.apply(void 0, y);
    }, E;
  };
}, CE = [
  "a",
  "abbr",
  "address",
  "area",
  "article",
  "aside",
  "audio",
  "b",
  "base",
  "bdi",
  "bdo",
  "big",
  "blockquote",
  "body",
  "br",
  "button",
  "canvas",
  "caption",
  "cite",
  "code",
  "col",
  "colgroup",
  "data",
  "datalist",
  "dd",
  "del",
  "details",
  "dfn",
  "dialog",
  "div",
  "dl",
  "dt",
  "em",
  "embed",
  "fieldset",
  "figcaption",
  "figure",
  "footer",
  "form",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "head",
  "header",
  "hgroup",
  "hr",
  "html",
  "i",
  "iframe",
  "img",
  "input",
  "ins",
  "kbd",
  "keygen",
  "label",
  "legend",
  "li",
  "link",
  "main",
  "map",
  "mark",
  "marquee",
  "menu",
  "menuitem",
  "meta",
  "meter",
  "nav",
  "noscript",
  "object",
  "ol",
  "optgroup",
  "option",
  "output",
  "p",
  "param",
  "picture",
  "pre",
  "progress",
  "q",
  "rp",
  "rt",
  "ruby",
  "s",
  "samp",
  "script",
  "section",
  "select",
  "small",
  "source",
  "span",
  "strong",
  "style",
  "sub",
  "summary",
  "sup",
  "table",
  "tbody",
  "td",
  "textarea",
  "tfoot",
  "th",
  "thead",
  "time",
  "title",
  "tr",
  "track",
  "u",
  "ul",
  "var",
  "video",
  "wbr",
  // SVG
  "circle",
  "clipPath",
  "defs",
  "ellipse",
  "foreignObject",
  "g",
  "image",
  "line",
  "linearGradient",
  "mask",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "radialGradient",
  "rect",
  "stop",
  "svg",
  "text",
  "tspan"
], kf = EE.bind(null);
CE.forEach(function(n) {
  kf[n] = kf(n);
});
const gf = /* @__PURE__ */ new Map(), TE = (n, l) => {
  const i = M0(n);
  return i.sheet = new l({
    key: i.key,
    nonce: i.sheet.nonce,
    container: i.sheet.container,
    speedy: i.sheet.isSpeedy,
    prepend: i.sheet.prepend,
    insertionPoint: i.sheet.insertionPoint
  }), i;
};
let La;
if (typeof document == "object" && (La = document.querySelector('[name="emotion-insertion-point"]'), !La)) {
  La = document.createElement("meta"), La.setAttribute("name", "emotion-insertion-point"), La.setAttribute("content", "");
  const n = document.querySelector("head");
  n && n.prepend(La);
}
function RE(n, l) {
  if (n || l) {
    class i extends b0 {
      insert(f, d) {
        return this.key && this.key.endsWith("global") && (this.before = La), super.insert(f, d);
      }
    }
    const o = TE({
      key: "css",
      insertionPoint: n ? La : void 0
    }, i);
    if (l) {
      const s = o.insert;
      o.insert = (...f) => (f[1].styles.match(/^@layer\s+[^{]*$/) || (f[1].styles = `@layer mui {${f[1].styles}}`), s(...f));
    }
    return o;
  }
}
function AE(n) {
  const {
    injectFirst: l,
    enableCssLayer: i,
    children: o
  } = n, s = x.useMemo(() => {
    const f = `${l}-${i}`;
    if (typeof document == "object" && gf.has(f))
      return gf.get(f);
    const d = RE(l, i);
    return gf.set(f, d), d;
  }, [l, i]);
  return s ? /* @__PURE__ */ K.jsx(fE, {
    value: s,
    children: o
  }) : o;
}
function OE(n) {
  return n == null || Object.keys(n).length === 0;
}
function B0(n) {
  const {
    styles: l,
    defaultTheme: i = {}
  } = n, o = typeof l == "function" ? (s) => l(OE(s) ? i : s) : l;
  return /* @__PURE__ */ K.jsx(gE, {
    styles: o
  });
}
/**
 * @mui/styled-engine v6.5.0
 *
 * @license MIT
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
function U0(n, l) {
  return kf(n, l);
}
function ME(n, l) {
  Array.isArray(n.__emotion_styles) && (n.__emotion_styles = l(n.__emotion_styles));
}
const Fg = [];
function ja(n) {
  return Fg[0] = n, Ni(Fg);
}
var yf = { exports: {} }, He = {};
/**
 * @license React
 * react-is.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ig;
function zE() {
  if (Ig) return He;
  Ig = 1;
  var n = Symbol.for("react.transitional.element"), l = Symbol.for("react.portal"), i = Symbol.for("react.fragment"), o = Symbol.for("react.strict_mode"), s = Symbol.for("react.profiler"), f = Symbol.for("react.consumer"), d = Symbol.for("react.context"), h = Symbol.for("react.forward_ref"), m = Symbol.for("react.suspense"), g = Symbol.for("react.suspense_list"), v = Symbol.for("react.memo"), y = Symbol.for("react.lazy"), C = Symbol.for("react.view_transition"), R = Symbol.for("react.client.reference");
  function T(E) {
    if (typeof E == "object" && E !== null) {
      var M = E.$$typeof;
      switch (M) {
        case n:
          switch (E = E.type, E) {
            case i:
            case s:
            case o:
            case m:
            case g:
            case C:
              return E;
            default:
              switch (E = E && E.$$typeof, E) {
                case d:
                case h:
                case y:
                case v:
                  return E;
                case f:
                  return E;
                default:
                  return M;
              }
          }
        case l:
          return M;
      }
    }
  }
  return He.ContextConsumer = f, He.ContextProvider = d, He.Element = n, He.ForwardRef = h, He.Fragment = i, He.Lazy = y, He.Memo = v, He.Portal = l, He.Profiler = s, He.StrictMode = o, He.Suspense = m, He.SuspenseList = g, He.isContextConsumer = function(E) {
    return T(E) === f;
  }, He.isContextProvider = function(E) {
    return T(E) === d;
  }, He.isElement = function(E) {
    return typeof E == "object" && E !== null && E.$$typeof === n;
  }, He.isForwardRef = function(E) {
    return T(E) === h;
  }, He.isFragment = function(E) {
    return T(E) === i;
  }, He.isLazy = function(E) {
    return T(E) === y;
  }, He.isMemo = function(E) {
    return T(E) === v;
  }, He.isPortal = function(E) {
    return T(E) === l;
  }, He.isProfiler = function(E) {
    return T(E) === s;
  }, He.isStrictMode = function(E) {
    return T(E) === o;
  }, He.isSuspense = function(E) {
    return T(E) === m;
  }, He.isSuspenseList = function(E) {
    return T(E) === g;
  }, He.isValidElementType = function(E) {
    return typeof E == "string" || typeof E == "function" || E === i || E === s || E === o || E === m || E === g || typeof E == "object" && E !== null && (E.$$typeof === y || E.$$typeof === v || E.$$typeof === d || E.$$typeof === f || E.$$typeof === h || E.$$typeof === R || E.getModuleId !== void 0);
  }, He.typeOf = T, He;
}
var Pg;
function wE() {
  return Pg || (Pg = 1, yf.exports = /* @__PURE__ */ zE()), yf.exports;
}
var k0 = /* @__PURE__ */ wE();
function Dn(n) {
  if (typeof n != "object" || n === null)
    return !1;
  const l = Object.getPrototypeOf(n);
  return (l === null || l === Object.prototype || Object.getPrototypeOf(l) === null) && !(Symbol.toStringTag in n) && !(Symbol.iterator in n);
}
function L0(n) {
  if (/* @__PURE__ */ x.isValidElement(n) || k0.isValidElementType(n) || !Dn(n))
    return n;
  const l = {};
  return Object.keys(n).forEach((i) => {
    l[i] = L0(n[i]);
  }), l;
}
function It(n, l, i = {
  clone: !0
}) {
  const o = i.clone ? {
    ...n
  } : n;
  return Dn(n) && Dn(l) && Object.keys(l).forEach((s) => {
    /* @__PURE__ */ x.isValidElement(l[s]) || k0.isValidElementType(l[s]) ? o[s] = l[s] : Dn(l[s]) && // Avoid prototype pollution
    Object.prototype.hasOwnProperty.call(n, s) && Dn(n[s]) ? o[s] = It(n[s], l[s], i) : i.clone ? o[s] = Dn(l[s]) ? L0(l[s]) : l[s] : o[s] = l[s];
  }), o;
}
const _E = (n) => {
  const l = Object.keys(n).map((i) => ({
    key: i,
    val: n[i]
  })) || [];
  return l.sort((i, o) => i.val - o.val), l.reduce((i, o) => ({
    ...i,
    [o.key]: o.val
  }), {});
};
function j0(n) {
  const {
    // The breakpoint **start** at this value.
    // For instance with the first breakpoint xs: [xs, sm).
    values: l = {
      xs: 0,
      // phone
      sm: 600,
      // tablet
      md: 900,
      // small laptop
      lg: 1200,
      // desktop
      xl: 1536
      // large screen
    },
    unit: i = "px",
    step: o = 5,
    ...s
  } = n, f = _E(l), d = Object.keys(f);
  function h(C) {
    return `@media (min-width:${typeof l[C] == "number" ? l[C] : C}${i})`;
  }
  function m(C) {
    return `@media (max-width:${(typeof l[C] == "number" ? l[C] : C) - o / 100}${i})`;
  }
  function g(C, R) {
    const T = d.indexOf(R);
    return `@media (min-width:${typeof l[C] == "number" ? l[C] : C}${i}) and (max-width:${(T !== -1 && typeof l[d[T]] == "number" ? l[d[T]] : R) - o / 100}${i})`;
  }
  function v(C) {
    return d.indexOf(C) + 1 < d.length ? g(C, d[d.indexOf(C) + 1]) : h(C);
  }
  function y(C) {
    const R = d.indexOf(C);
    return R === 0 ? h(d[1]) : R === d.length - 1 ? m(d[R]) : g(C, d[d.indexOf(C) + 1]).replace("@media", "@media not all and");
  }
  return {
    keys: d,
    values: f,
    up: h,
    down: m,
    between: g,
    only: v,
    not: y,
    unit: i,
    ...s
  };
}
function ey(n, l) {
  if (!n.containerQueries)
    return l;
  const i = Object.keys(l).filter((o) => o.startsWith("@container")).sort((o, s) => {
    var d, h;
    const f = /min-width:\s*([0-9.]+)/;
    return +(((d = o.match(f)) == null ? void 0 : d[1]) || 0) - +(((h = s.match(f)) == null ? void 0 : h[1]) || 0);
  });
  return i.length ? i.reduce((o, s) => {
    const f = l[s];
    return delete o[s], o[s] = f, o;
  }, {
    ...l
  }) : l;
}
function DE(n, l) {
  return l === "@" || l.startsWith("@") && (n.some((i) => l.startsWith(`@${i}`)) || !!l.match(/^@\d/));
}
function NE(n, l) {
  const i = l.match(/^@([^/]+)?\/?(.+)?$/);
  if (!i)
    return null;
  const [, o, s] = i, f = Number.isNaN(+o) ? o || 0 : +o;
  return n.containerQueries(s).up(f);
}
function BE(n) {
  const l = (f, d) => f.replace("@media", d ? `@container ${d}` : "@container");
  function i(f, d) {
    f.up = (...h) => l(n.breakpoints.up(...h), d), f.down = (...h) => l(n.breakpoints.down(...h), d), f.between = (...h) => l(n.breakpoints.between(...h), d), f.only = (...h) => l(n.breakpoints.only(...h), d), f.not = (...h) => {
      const m = l(n.breakpoints.not(...h), d);
      return m.includes("not all and") ? m.replace("not all and ", "").replace("min-width:", "width<").replace("max-width:", "width>").replace("and", "or") : m;
    };
  }
  const o = {}, s = (f) => (i(o, f), o);
  return i(s), {
    ...n,
    containerQueries: s
  };
}
const UE = {
  borderRadius: 4
};
function Si(n, l) {
  return l ? It(n, l, {
    clone: !1
    // No need to clone deep, it's way faster.
  }) : n;
}
const ku = {
  xs: 0,
  // phone
  sm: 600,
  // tablet
  md: 900,
  // small laptop
  lg: 1200,
  // desktop
  xl: 1536
  // large screen
}, ty = {
  // Sorted ASC by size. That's important.
  // It can't be configured as it's used statically for propTypes.
  keys: ["xs", "sm", "md", "lg", "xl"],
  up: (n) => `@media (min-width:${ku[n]}px)`
}, kE = {
  containerQueries: (n) => ({
    up: (l) => {
      let i = typeof l == "number" ? l : ku[l] || l;
      return typeof i == "number" && (i = `${i}px`), n ? `@container ${n} (min-width:${i})` : `@container (min-width:${i})`;
    }
  })
};
function oa(n, l, i) {
  const o = n.theme || {};
  if (Array.isArray(l)) {
    const f = o.breakpoints || ty;
    return l.reduce((d, h, m) => (d[f.up(f.keys[m])] = i(l[m]), d), {});
  }
  if (typeof l == "object") {
    const f = o.breakpoints || ty;
    return Object.keys(l).reduce((d, h) => {
      if (DE(f.keys, h)) {
        const m = NE(o.containerQueries ? o : kE, h);
        m && (d[m] = i(l[h], h));
      } else if (Object.keys(f.values || ku).includes(h)) {
        const m = f.up(h);
        d[m] = i(l[h], h);
      } else {
        const m = h;
        d[m] = l[m];
      }
      return d;
    }, {});
  }
  return i(l);
}
function LE(n = {}) {
  var i;
  return ((i = n.keys) == null ? void 0 : i.reduce((o, s) => {
    const f = n.up(s);
    return o[f] = {}, o;
  }, {})) || {};
}
function ny(n, l) {
  return n.reduce((i, o) => {
    const s = i[o];
    return (!s || Object.keys(s).length === 0) && delete i[o], i;
  }, l);
}
function pe(n) {
  if (typeof n != "string")
    throw new Error(ml(7));
  return n.charAt(0).toUpperCase() + n.slice(1);
}
function Lu(n, l, i = !0) {
  if (!l || typeof l != "string")
    return null;
  if (n && n.vars && i) {
    const o = `vars.${l}`.split(".").reduce((s, f) => s && s[f] ? s[f] : null, n);
    if (o != null)
      return o;
  }
  return l.split(".").reduce((o, s) => o && o[s] != null ? o[s] : null, n);
}
function Ru(n, l, i, o = i) {
  let s;
  return typeof n == "function" ? s = n(i) : Array.isArray(n) ? s = n[i] || o : s = Lu(n, i) || o, l && (s = l(s, o, n)), s;
}
function lt(n) {
  const {
    prop: l,
    cssProperty: i = n.prop,
    themeKey: o,
    transform: s
  } = n, f = (d) => {
    if (d[l] == null)
      return null;
    const h = d[l], m = d.theme, g = Lu(m, o) || {};
    return oa(d, h, (y) => {
      let C = Ru(g, s, y);
      return y === C && typeof y == "string" && (C = Ru(g, s, `${l}${y === "default" ? "" : pe(y)}`, y)), i === !1 ? C : {
        [i]: C
      };
    });
  };
  return f.propTypes = {}, f.filterProps = [l], f;
}
function jE(n) {
  const l = {};
  return (i) => (l[i] === void 0 && (l[i] = n(i)), l[i]);
}
const HE = {
  m: "margin",
  p: "padding"
}, $E = {
  t: "Top",
  r: "Right",
  b: "Bottom",
  l: "Left",
  x: ["Left", "Right"],
  y: ["Top", "Bottom"]
}, ay = {
  marginX: "mx",
  marginY: "my",
  paddingX: "px",
  paddingY: "py"
}, qE = jE((n) => {
  if (n.length > 2)
    if (ay[n])
      n = ay[n];
    else
      return [n];
  const [l, i] = n.split(""), o = HE[l], s = $E[i] || "";
  return Array.isArray(s) ? s.map((f) => o + f) : [o + s];
}), cd = ["m", "mt", "mr", "mb", "ml", "mx", "my", "margin", "marginTop", "marginRight", "marginBottom", "marginLeft", "marginX", "marginY", "marginInline", "marginInlineStart", "marginInlineEnd", "marginBlock", "marginBlockStart", "marginBlockEnd"], fd = ["p", "pt", "pr", "pb", "pl", "px", "py", "padding", "paddingTop", "paddingRight", "paddingBottom", "paddingLeft", "paddingX", "paddingY", "paddingInline", "paddingInlineStart", "paddingInlineEnd", "paddingBlock", "paddingBlockStart", "paddingBlockEnd"];
[...cd, ...fd];
function ki(n, l, i, o) {
  const s = Lu(n, l, !0) ?? i;
  return typeof s == "number" || typeof s == "string" ? (f) => typeof f == "string" ? f : typeof s == "string" ? `calc(${f} * ${s})` : s * f : Array.isArray(s) ? (f) => {
    if (typeof f == "string")
      return f;
    const d = Math.abs(f), h = s[d];
    return f >= 0 ? h : typeof h == "number" ? -h : `-${h}`;
  } : typeof s == "function" ? s : () => {
  };
}
function dd(n) {
  return ki(n, "spacing", 8);
}
function Li(n, l) {
  return typeof l == "string" || l == null ? l : n(l);
}
function YE(n, l) {
  return (i) => n.reduce((o, s) => (o[s] = Li(l, i), o), {});
}
function GE(n, l, i, o) {
  if (!l.includes(i))
    return null;
  const s = qE(i), f = YE(s, o), d = n[i];
  return oa(n, d, f);
}
function H0(n, l) {
  const i = dd(n.theme);
  return Object.keys(n).map((o) => GE(n, l, o, i)).reduce(Si, {});
}
function Pe(n) {
  return H0(n, cd);
}
Pe.propTypes = {};
Pe.filterProps = cd;
function et(n) {
  return H0(n, fd);
}
et.propTypes = {};
et.filterProps = fd;
function pd(n = 8, l = dd({
  spacing: n
})) {
  if (n.mui)
    return n;
  const i = (...o) => (o.length === 0 ? [1] : o).map((f) => {
    const d = l(f);
    return typeof d == "number" ? `${d}px` : d;
  }).join(" ");
  return i.mui = !0, i;
}
function ju(...n) {
  const l = n.reduce((o, s) => (s.filterProps.forEach((f) => {
    o[f] = s;
  }), o), {}), i = (o) => Object.keys(o).reduce((s, f) => l[f] ? Si(s, l[f](o)) : s, {});
  return i.propTypes = {}, i.filterProps = n.reduce((o, s) => o.concat(s.filterProps), []), i;
}
function hn(n) {
  return typeof n != "number" ? n : `${n}px solid`;
}
function gn(n, l) {
  return lt({
    prop: n,
    themeKey: "borders",
    transform: l
  });
}
const VE = gn("border", hn), XE = gn("borderTop", hn), QE = gn("borderRight", hn), KE = gn("borderBottom", hn), ZE = gn("borderLeft", hn), JE = gn("borderColor"), WE = gn("borderTopColor"), FE = gn("borderRightColor"), IE = gn("borderBottomColor"), PE = gn("borderLeftColor"), e2 = gn("outline", hn), t2 = gn("outlineColor"), Hu = (n) => {
  if (n.borderRadius !== void 0 && n.borderRadius !== null) {
    const l = ki(n.theme, "shape.borderRadius", 4), i = (o) => ({
      borderRadius: Li(l, o)
    });
    return oa(n, n.borderRadius, i);
  }
  return null;
};
Hu.propTypes = {};
Hu.filterProps = ["borderRadius"];
ju(VE, XE, QE, KE, ZE, JE, WE, FE, IE, PE, Hu, e2, t2);
const $u = (n) => {
  if (n.gap !== void 0 && n.gap !== null) {
    const l = ki(n.theme, "spacing", 8), i = (o) => ({
      gap: Li(l, o)
    });
    return oa(n, n.gap, i);
  }
  return null;
};
$u.propTypes = {};
$u.filterProps = ["gap"];
const qu = (n) => {
  if (n.columnGap !== void 0 && n.columnGap !== null) {
    const l = ki(n.theme, "spacing", 8), i = (o) => ({
      columnGap: Li(l, o)
    });
    return oa(n, n.columnGap, i);
  }
  return null;
};
qu.propTypes = {};
qu.filterProps = ["columnGap"];
const Yu = (n) => {
  if (n.rowGap !== void 0 && n.rowGap !== null) {
    const l = ki(n.theme, "spacing", 8), i = (o) => ({
      rowGap: Li(l, o)
    });
    return oa(n, n.rowGap, i);
  }
  return null;
};
Yu.propTypes = {};
Yu.filterProps = ["rowGap"];
const n2 = lt({
  prop: "gridColumn"
}), a2 = lt({
  prop: "gridRow"
}), l2 = lt({
  prop: "gridAutoFlow"
}), r2 = lt({
  prop: "gridAutoColumns"
}), i2 = lt({
  prop: "gridAutoRows"
}), o2 = lt({
  prop: "gridTemplateColumns"
}), u2 = lt({
  prop: "gridTemplateRows"
}), s2 = lt({
  prop: "gridTemplateAreas"
}), c2 = lt({
  prop: "gridArea"
});
ju($u, qu, Yu, n2, a2, l2, r2, i2, o2, u2, s2, c2);
function cr(n, l) {
  return l === "grey" ? l : n;
}
const f2 = lt({
  prop: "color",
  themeKey: "palette",
  transform: cr
}), d2 = lt({
  prop: "bgcolor",
  cssProperty: "backgroundColor",
  themeKey: "palette",
  transform: cr
}), p2 = lt({
  prop: "backgroundColor",
  themeKey: "palette",
  transform: cr
});
ju(f2, d2, p2);
function Wt(n) {
  return n <= 1 && n !== 0 ? `${n * 100}%` : n;
}
const h2 = lt({
  prop: "width",
  transform: Wt
}), hd = (n) => {
  if (n.maxWidth !== void 0 && n.maxWidth !== null) {
    const l = (i) => {
      var s, f, d, h, m;
      const o = ((d = (f = (s = n.theme) == null ? void 0 : s.breakpoints) == null ? void 0 : f.values) == null ? void 0 : d[i]) || ku[i];
      return o ? ((m = (h = n.theme) == null ? void 0 : h.breakpoints) == null ? void 0 : m.unit) !== "px" ? {
        maxWidth: `${o}${n.theme.breakpoints.unit}`
      } : {
        maxWidth: o
      } : {
        maxWidth: Wt(i)
      };
    };
    return oa(n, n.maxWidth, l);
  }
  return null;
};
hd.filterProps = ["maxWidth"];
const m2 = lt({
  prop: "minWidth",
  transform: Wt
}), g2 = lt({
  prop: "height",
  transform: Wt
}), y2 = lt({
  prop: "maxHeight",
  transform: Wt
}), v2 = lt({
  prop: "minHeight",
  transform: Wt
});
lt({
  prop: "size",
  cssProperty: "width",
  transform: Wt
});
lt({
  prop: "size",
  cssProperty: "height",
  transform: Wt
});
const b2 = lt({
  prop: "boxSizing"
});
ju(h2, hd, m2, g2, y2, v2, b2);
const ji = {
  // borders
  border: {
    themeKey: "borders",
    transform: hn
  },
  borderTop: {
    themeKey: "borders",
    transform: hn
  },
  borderRight: {
    themeKey: "borders",
    transform: hn
  },
  borderBottom: {
    themeKey: "borders",
    transform: hn
  },
  borderLeft: {
    themeKey: "borders",
    transform: hn
  },
  borderColor: {
    themeKey: "palette"
  },
  borderTopColor: {
    themeKey: "palette"
  },
  borderRightColor: {
    themeKey: "palette"
  },
  borderBottomColor: {
    themeKey: "palette"
  },
  borderLeftColor: {
    themeKey: "palette"
  },
  outline: {
    themeKey: "borders",
    transform: hn
  },
  outlineColor: {
    themeKey: "palette"
  },
  borderRadius: {
    themeKey: "shape.borderRadius",
    style: Hu
  },
  // palette
  color: {
    themeKey: "palette",
    transform: cr
  },
  bgcolor: {
    themeKey: "palette",
    cssProperty: "backgroundColor",
    transform: cr
  },
  backgroundColor: {
    themeKey: "palette",
    transform: cr
  },
  // spacing
  p: {
    style: et
  },
  pt: {
    style: et
  },
  pr: {
    style: et
  },
  pb: {
    style: et
  },
  pl: {
    style: et
  },
  px: {
    style: et
  },
  py: {
    style: et
  },
  padding: {
    style: et
  },
  paddingTop: {
    style: et
  },
  paddingRight: {
    style: et
  },
  paddingBottom: {
    style: et
  },
  paddingLeft: {
    style: et
  },
  paddingX: {
    style: et
  },
  paddingY: {
    style: et
  },
  paddingInline: {
    style: et
  },
  paddingInlineStart: {
    style: et
  },
  paddingInlineEnd: {
    style: et
  },
  paddingBlock: {
    style: et
  },
  paddingBlockStart: {
    style: et
  },
  paddingBlockEnd: {
    style: et
  },
  m: {
    style: Pe
  },
  mt: {
    style: Pe
  },
  mr: {
    style: Pe
  },
  mb: {
    style: Pe
  },
  ml: {
    style: Pe
  },
  mx: {
    style: Pe
  },
  my: {
    style: Pe
  },
  margin: {
    style: Pe
  },
  marginTop: {
    style: Pe
  },
  marginRight: {
    style: Pe
  },
  marginBottom: {
    style: Pe
  },
  marginLeft: {
    style: Pe
  },
  marginX: {
    style: Pe
  },
  marginY: {
    style: Pe
  },
  marginInline: {
    style: Pe
  },
  marginInlineStart: {
    style: Pe
  },
  marginInlineEnd: {
    style: Pe
  },
  marginBlock: {
    style: Pe
  },
  marginBlockStart: {
    style: Pe
  },
  marginBlockEnd: {
    style: Pe
  },
  // display
  displayPrint: {
    cssProperty: !1,
    transform: (n) => ({
      "@media print": {
        display: n
      }
    })
  },
  display: {},
  overflow: {},
  textOverflow: {},
  visibility: {},
  whiteSpace: {},
  // flexbox
  flexBasis: {},
  flexDirection: {},
  flexWrap: {},
  justifyContent: {},
  alignItems: {},
  alignContent: {},
  order: {},
  flex: {},
  flexGrow: {},
  flexShrink: {},
  alignSelf: {},
  justifyItems: {},
  justifySelf: {},
  // grid
  gap: {
    style: $u
  },
  rowGap: {
    style: Yu
  },
  columnGap: {
    style: qu
  },
  gridColumn: {},
  gridRow: {},
  gridAutoFlow: {},
  gridAutoColumns: {},
  gridAutoRows: {},
  gridTemplateColumns: {},
  gridTemplateRows: {},
  gridTemplateAreas: {},
  gridArea: {},
  // positions
  position: {},
  zIndex: {
    themeKey: "zIndex"
  },
  top: {},
  right: {},
  bottom: {},
  left: {},
  // shadows
  boxShadow: {
    themeKey: "shadows"
  },
  // sizing
  width: {
    transform: Wt
  },
  maxWidth: {
    style: hd
  },
  minWidth: {
    transform: Wt
  },
  height: {
    transform: Wt
  },
  maxHeight: {
    transform: Wt
  },
  minHeight: {
    transform: Wt
  },
  boxSizing: {},
  // typography
  font: {
    themeKey: "font"
  },
  fontFamily: {
    themeKey: "typography"
  },
  fontSize: {
    themeKey: "typography"
  },
  fontStyle: {
    themeKey: "typography"
  },
  fontWeight: {
    themeKey: "typography"
  },
  letterSpacing: {},
  textTransform: {},
  lineHeight: {},
  textAlign: {},
  typography: {
    cssProperty: !1,
    themeKey: "typography"
  }
};
function S2(...n) {
  const l = n.reduce((o, s) => o.concat(Object.keys(s)), []), i = new Set(l);
  return n.every((o) => i.size === Object.keys(o).length);
}
function x2(n, l) {
  return typeof n == "function" ? n(l) : n;
}
function E2() {
  function n(i, o, s, f) {
    const d = {
      [i]: o,
      theme: s
    }, h = f[i];
    if (!h)
      return {
        [i]: o
      };
    const {
      cssProperty: m = i,
      themeKey: g,
      transform: v,
      style: y
    } = h;
    if (o == null)
      return null;
    if (g === "typography" && o === "inherit")
      return {
        [i]: o
      };
    const C = Lu(s, g) || {};
    return y ? y(d) : oa(d, o, (T) => {
      let E = Ru(C, v, T);
      return T === E && typeof T == "string" && (E = Ru(C, v, `${i}${T === "default" ? "" : pe(T)}`, T)), m === !1 ? E : {
        [m]: E
      };
    });
  }
  function l(i) {
    const {
      sx: o,
      theme: s = {},
      nested: f
    } = i || {};
    if (!o)
      return null;
    const d = s.unstable_sxConfig ?? ji;
    function h(m) {
      let g = m;
      if (typeof m == "function")
        g = m(s);
      else if (typeof m != "object")
        return m;
      if (!g)
        return null;
      const v = LE(s.breakpoints), y = Object.keys(v);
      let C = v;
      return Object.keys(g).forEach((R) => {
        const T = x2(g[R], s);
        if (T != null)
          if (typeof T == "object")
            if (d[R])
              C = Si(C, n(R, T, s, d));
            else {
              const E = oa({
                theme: s
              }, T, (M) => ({
                [R]: M
              }));
              S2(E, T) ? C[R] = l({
                sx: T,
                theme: s,
                nested: !0
              }) : C = Si(C, E);
            }
          else
            C = Si(C, n(R, T, s, d));
      }), !f && s.modularCssLayers ? {
        "@layer sx": ey(s, ny(y, C))
      } : ey(s, ny(y, C));
    }
    return Array.isArray(o) ? o.map(h) : h(o);
  }
  return l;
}
const Ha = E2();
Ha.filterProps = ["sx"];
function C2(n, l) {
  var o;
  const i = this;
  if (i.vars) {
    if (!((o = i.colorSchemes) != null && o[n]) || typeof i.getColorSchemeSelector != "function")
      return {};
    let s = i.getColorSchemeSelector(n);
    return s === "&" ? l : ((s.includes("data-") || s.includes(".")) && (s = `*:where(${s.replace(/\s*&$/, "")}) &`), {
      [s]: l
    });
  }
  return i.palette.mode === n ? l : {};
}
function md(n = {}, ...l) {
  const {
    breakpoints: i = {},
    palette: o = {},
    spacing: s,
    shape: f = {},
    ...d
  } = n, h = j0(i), m = pd(s);
  let g = It({
    breakpoints: h,
    direction: "ltr",
    components: {},
    // Inject component definitions.
    palette: {
      mode: "light",
      ...o
    },
    spacing: m,
    shape: {
      ...UE,
      ...f
    }
  }, d);
  return g = BE(g), g.applyStyles = C2, g = l.reduce((v, y) => It(v, y), g), g.unstable_sxConfig = {
    ...ji,
    ...d == null ? void 0 : d.unstable_sxConfig
  }, g.unstable_sx = function(y) {
    return Ha({
      sx: y,
      theme: this
    });
  }, g;
}
function T2(n) {
  return Object.keys(n).length === 0;
}
function Gu(n = null) {
  const l = x.useContext(Bi);
  return !l || T2(l) ? n : l;
}
const R2 = md();
function gd(n = R2) {
  return Gu(n);
}
function vf(n) {
  const l = ja(n);
  return n !== l && l.styles ? (l.styles.match(/^@layer\s+[^{]*$/) || (l.styles = `@layer global{${l.styles}}`), l) : n;
}
function A2({
  styles: n,
  themeId: l,
  defaultTheme: i = {}
}) {
  const o = gd(i), s = l && o[l] || o;
  let f = typeof n == "function" ? n(s) : n;
  return s.modularCssLayers && (Array.isArray(f) ? f = f.map((d) => vf(typeof d == "function" ? d(s) : d)) : f = vf(f)), /* @__PURE__ */ K.jsx(B0, {
    styles: f
  });
}
const O2 = (n) => {
  var o;
  const l = {
    systemProps: {},
    otherProps: {}
  }, i = ((o = n == null ? void 0 : n.theme) == null ? void 0 : o.unstable_sxConfig) ?? ji;
  return Object.keys(n).forEach((s) => {
    i[s] ? l.systemProps[s] = n[s] : l.otherProps[s] = n[s];
  }), l;
};
function $0(n) {
  const {
    sx: l,
    ...i
  } = n, {
    systemProps: o,
    otherProps: s
  } = O2(i);
  let f;
  return Array.isArray(l) ? f = [o, ...l] : typeof l == "function" ? f = (...d) => {
    const h = l(...d);
    return Dn(h) ? {
      ...o,
      ...h
    } : o;
  } : f = {
    ...o,
    ...l
  }, {
    ...s,
    sx: f
  };
}
const ly = (n) => n, M2 = () => {
  let n = ly;
  return {
    configure(l) {
      n = l;
    },
    generate(l) {
      return n(l);
    },
    reset() {
      n = ly;
    }
  };
}, q0 = M2();
function Y0(n) {
  var l, i, o = "";
  if (typeof n == "string" || typeof n == "number") o += n;
  else if (typeof n == "object") if (Array.isArray(n)) {
    var s = n.length;
    for (l = 0; l < s; l++) n[l] && (i = Y0(n[l])) && (o && (o += " "), o += i);
  } else for (i in n) n[i] && (o && (o += " "), o += i);
  return o;
}
function De() {
  for (var n, l, i = 0, o = "", s = arguments.length; i < s; i++) (n = arguments[i]) && (l = Y0(n)) && (o && (o += " "), o += l);
  return o;
}
function z2(n = {}) {
  const {
    themeId: l,
    defaultTheme: i,
    defaultClassName: o = "MuiBox-root",
    generateClassName: s
  } = n, f = U0("div", {
    shouldForwardProp: (h) => h !== "theme" && h !== "sx" && h !== "as"
  })(Ha);
  return /* @__PURE__ */ x.forwardRef(function(m, g) {
    const v = gd(i), {
      className: y,
      component: C = "div",
      ...R
    } = $0(m);
    return /* @__PURE__ */ K.jsx(f, {
      as: C,
      ref: g,
      className: De(y, s ? s(o) : o),
      theme: l && v[l] || v,
      ...R
    });
  });
}
const w2 = {
  active: "active",
  checked: "checked",
  completed: "completed",
  disabled: "disabled",
  error: "error",
  expanded: "expanded",
  focused: "focused",
  focusVisible: "focusVisible",
  open: "open",
  readOnly: "readOnly",
  required: "required",
  selected: "selected"
};
function Pt(n, l, i = "Mui") {
  const o = w2[l];
  return o ? `${i}-${o}` : `${q0.generate(n)}-${l}`;
}
function jt(n, l, i = "Mui") {
  const o = {};
  return l.forEach((s) => {
    o[s] = Pt(n, s, i);
  }), o;
}
function G0(n) {
  const {
    variants: l,
    ...i
  } = n, o = {
    variants: l,
    style: ja(i),
    isProcessed: !0
  };
  return o.style === i || l && l.forEach((s) => {
    typeof s.style != "function" && (s.style = ja(s.style));
  }), o;
}
const _2 = md();
function bf(n) {
  return n !== "ownerState" && n !== "theme" && n !== "sx" && n !== "as";
}
function pl(n, l) {
  return l && n && typeof n == "object" && n.styles && !n.styles.startsWith("@layer") && (n.styles = `@layer ${l}{${String(n.styles)}}`), n;
}
function D2(n) {
  return n ? (l, i) => i[n] : null;
}
function N2(n, l, i) {
  n.theme = k2(n.theme) ? i : n.theme[l] || n.theme;
}
function bu(n, l, i) {
  const o = typeof l == "function" ? l(n) : l;
  if (Array.isArray(o))
    return o.flatMap((s) => bu(n, s, i));
  if (Array.isArray(o == null ? void 0 : o.variants)) {
    let s;
    if (o.isProcessed)
      s = i ? pl(o.style, i) : o.style;
    else {
      const {
        variants: f,
        ...d
      } = o;
      s = i ? pl(ja(d), i) : d;
    }
    return V0(n, o.variants, [s], i);
  }
  return o != null && o.isProcessed ? i ? pl(ja(o.style), i) : o.style : i ? pl(ja(o), i) : o;
}
function V0(n, l, i = [], o = void 0) {
  var f;
  let s;
  e: for (let d = 0; d < l.length; d += 1) {
    const h = l[d];
    if (typeof h.props == "function") {
      if (s ?? (s = {
        ...n,
        ...n.ownerState,
        ownerState: n.ownerState
      }), !h.props(s))
        continue;
    } else
      for (const m in h.props)
        if (n[m] !== h.props[m] && ((f = n.ownerState) == null ? void 0 : f[m]) !== h.props[m])
          continue e;
    typeof h.style == "function" ? (s ?? (s = {
      ...n,
      ...n.ownerState,
      ownerState: n.ownerState
    }), i.push(o ? pl(ja(h.style(s)), o) : h.style(s))) : i.push(o ? pl(ja(h.style), o) : h.style);
  }
  return i;
}
function B2(n = {}) {
  const {
    themeId: l,
    defaultTheme: i = _2,
    rootShouldForwardProp: o = bf,
    slotShouldForwardProp: s = bf
  } = n;
  function f(h) {
    N2(h, l, i);
  }
  return (h, m = {}) => {
    ME(h, (Y) => Y.filter(($) => $ !== Ha));
    const {
      name: g,
      slot: v,
      skipVariantsResolver: y,
      skipSx: C,
      // TODO v6: remove `lowercaseFirstLetter()` in the next major release
      // For more details: https://github.com/mui/material-ui/pull/37908
      overridesResolver: R = D2(j2(v)),
      ...T
    } = m, E = g && g.startsWith("Mui") || v ? "components" : "custom", M = y !== void 0 ? y : (
      // TODO v6: remove `Root` in the next major release
      // For more details: https://github.com/mui/material-ui/pull/37908
      v && v !== "Root" && v !== "root" || !1
    ), _ = C || !1;
    let H = bf;
    v === "Root" || v === "root" ? H = o : v ? H = s : L2(h) && (H = void 0);
    const D = U0(h, {
      shouldForwardProp: H,
      label: U2(),
      ...T
    }), U = (Y) => {
      if (Y.__emotion_real === Y)
        return Y;
      if (typeof Y == "function")
        return function(F) {
          return bu(F, Y, F.theme.modularCssLayers ? E : void 0);
        };
      if (Dn(Y)) {
        const $ = G0(Y);
        return function(I) {
          return $.variants ? bu(I, $, I.theme.modularCssLayers ? E : void 0) : I.theme.modularCssLayers ? pl($.style, E) : $.style;
        };
      }
      return Y;
    }, z = (...Y) => {
      const $ = [], F = Y.map(U), I = [];
      if ($.push(f), g && R && I.push(function(le) {
        var W, P;
        const ne = (P = (W = le.theme.components) == null ? void 0 : W[g]) == null ? void 0 : P.styleOverrides;
        if (!ne)
          return null;
        const N = {};
        for (const re in ne)
          N[re] = bu(le, ne[re], le.theme.modularCssLayers ? "theme" : void 0);
        return R(le, N);
      }), g && !M && I.push(function(le) {
        var N, W;
        const ie = le.theme, ne = (W = (N = ie == null ? void 0 : ie.components) == null ? void 0 : N[g]) == null ? void 0 : W.variants;
        return ne ? V0(le, ne, [], le.theme.modularCssLayers ? "theme" : void 0) : null;
      }), _ || I.push(Ha), Array.isArray(F[0])) {
        const ee = F.shift(), le = new Array($.length).fill(""), ie = new Array(I.length).fill("");
        let ne;
        ne = [...le, ...ee, ...ie], ne.raw = [...le, ...ee.raw, ...ie], $.unshift(ne);
      }
      const S = [...$, ...F, ...I], Q = D(...S);
      return h.muiName && (Q.muiName = h.muiName), Q;
    };
    return D.withConfig && (z.withConfig = D.withConfig), z;
  };
}
function U2(n, l) {
  return void 0;
}
function k2(n) {
  for (const l in n)
    return !1;
  return !0;
}
function L2(n) {
  return typeof n == "string" && // 96 is one less than the char code
  // for "a" so this is checking that
  // it's a lowercase character
  n.charCodeAt(0) > 96;
}
function j2(n) {
  return n && n.charAt(0).toLowerCase() + n.slice(1);
}
function Ai(n, l) {
  const i = {
    ...l
  };
  for (const o in n)
    if (Object.prototype.hasOwnProperty.call(n, o)) {
      const s = o;
      if (s === "components" || s === "slots")
        i[s] = {
          ...n[s],
          ...i[s]
        };
      else if (s === "componentsProps" || s === "slotProps") {
        const f = n[s], d = l[s];
        if (!d)
          i[s] = f || {};
        else if (!f)
          i[s] = d;
        else {
          i[s] = {
            ...d
          };
          for (const h in f)
            if (Object.prototype.hasOwnProperty.call(f, h)) {
              const m = h;
              i[s][m] = Ai(f[m], d[m]);
            }
        }
      } else i[s] === void 0 && (i[s] = n[s]);
    }
  return i;
}
function H2(n) {
  const {
    theme: l,
    name: i,
    props: o
  } = n;
  return !l || !l.components || !l.components[i] || !l.components[i].defaultProps ? o : Ai(l.components[i].defaultProps, o);
}
const pr = typeof window < "u" ? x.useLayoutEffect : x.useEffect;
function $2(n, l, i, o, s) {
  const [f, d] = x.useState(() => s && i ? i(n).matches : o ? o(n).matches : l);
  return pr(() => {
    if (!i)
      return;
    const h = i(n), m = () => {
      d(h.matches);
    };
    return m(), h.addEventListener("change", m), () => {
      h.removeEventListener("change", m);
    };
  }, [n, i]), f;
}
const q2 = {
  ...Su
}, X0 = q2.useSyncExternalStore;
function Y2(n, l, i, o, s) {
  const f = x.useCallback(() => l, [l]), d = x.useMemo(() => {
    if (s && i)
      return () => i(n).matches;
    if (o !== null) {
      const {
        matches: v
      } = o(n);
      return () => v;
    }
    return f;
  }, [f, n, o, s, i]), [h, m] = x.useMemo(() => {
    if (i === null)
      return [f, () => () => {
      }];
    const v = i(n);
    return [() => v.matches, (y) => (v.addEventListener("change", y), () => {
      v.removeEventListener("change", y);
    })];
  }, [f, i, n]);
  return X0(m, h, d);
}
function Q0(n = {}) {
  const {
    themeId: l
  } = n;
  return function(o, s = {}) {
    let f = Gu();
    f && l && (f = f[l] || f);
    const d = typeof window < "u" && typeof window.matchMedia < "u", {
      defaultMatches: h = !1,
      matchMedia: m = d ? window.matchMedia : null,
      ssrMatchMedia: g = null,
      noSsr: v = !1
    } = H2({
      name: "MuiUseMediaQuery",
      props: s,
      theme: f
    });
    let y = typeof o == "function" ? o(f) : o;
    return y = y.replace(/^@media( ?)/m, ""), y.includes("print") && console.warn(["MUI: You have provided a `print` query to the `useMediaQuery` hook.", "Using the print media query to modify print styles can lead to unexpected results.", "Consider using the `displayPrint` field in the `sx` prop instead.", "More information about `displayPrint` on our docs: https://mui.com/system/display/#display-in-print."].join(`
`)), (X0 !== void 0 ? Y2 : $2)(y, h, m, g, v);
  };
}
Q0();
function G2(n, l = Number.MIN_SAFE_INTEGER, i = Number.MAX_SAFE_INTEGER) {
  return Math.max(l, Math.min(n, i));
}
function yd(n, l = 0, i = 1) {
  return G2(n, l, i);
}
function V2(n) {
  n = n.slice(1);
  const l = new RegExp(`.{1,${n.length >= 6 ? 2 : 1}}`, "g");
  let i = n.match(l);
  return i && i[0].length === 1 && (i = i.map((o) => o + o)), i ? `rgb${i.length === 4 ? "a" : ""}(${i.map((o, s) => s < 3 ? parseInt(o, 16) : Math.round(parseInt(o, 16) / 255 * 1e3) / 1e3).join(", ")})` : "";
}
function $a(n) {
  if (n.type)
    return n;
  if (n.charAt(0) === "#")
    return $a(V2(n));
  const l = n.indexOf("("), i = n.substring(0, l);
  if (!["rgb", "rgba", "hsl", "hsla", "color"].includes(i))
    throw new Error(ml(9, n));
  let o = n.substring(l + 1, n.length - 1), s;
  if (i === "color") {
    if (o = o.split(" "), s = o.shift(), o.length === 4 && o[3].charAt(0) === "/" && (o[3] = o[3].slice(1)), !["srgb", "display-p3", "a98-rgb", "prophoto-rgb", "rec-2020"].includes(s))
      throw new Error(ml(10, s));
  } else
    o = o.split(",");
  return o = o.map((f) => parseFloat(f)), {
    type: i,
    values: o,
    colorSpace: s
  };
}
const X2 = (n) => {
  const l = $a(n);
  return l.values.slice(0, 3).map((i, o) => l.type.includes("hsl") && o !== 0 ? `${i}%` : i).join(" ");
}, yi = (n, l) => {
  try {
    return X2(n);
  } catch {
    return n;
  }
};
function Vu(n) {
  const {
    type: l,
    colorSpace: i
  } = n;
  let {
    values: o
  } = n;
  return l.includes("rgb") ? o = o.map((s, f) => f < 3 ? parseInt(s, 10) : s) : l.includes("hsl") && (o[1] = `${o[1]}%`, o[2] = `${o[2]}%`), l.includes("color") ? o = `${i} ${o.join(" ")}` : o = `${o.join(", ")}`, `${l}(${o})`;
}
function K0(n) {
  n = $a(n);
  const {
    values: l
  } = n, i = l[0], o = l[1] / 100, s = l[2] / 100, f = o * Math.min(s, 1 - s), d = (g, v = (g + i / 30) % 12) => s - f * Math.max(Math.min(v - 3, 9 - v, 1), -1);
  let h = "rgb";
  const m = [Math.round(d(0) * 255), Math.round(d(8) * 255), Math.round(d(4) * 255)];
  return n.type === "hsla" && (h += "a", m.push(l[3])), Vu({
    type: h,
    values: m
  });
}
function Lf(n) {
  n = $a(n);
  let l = n.type === "hsl" || n.type === "hsla" ? $a(K0(n)).values : n.values;
  return l = l.map((i) => (n.type !== "color" && (i /= 255), i <= 0.03928 ? i / 12.92 : ((i + 0.055) / 1.055) ** 2.4)), Number((0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2]).toFixed(3));
}
function Q2(n, l) {
  const i = Lf(n), o = Lf(l);
  return (Math.max(i, o) + 0.05) / (Math.min(i, o) + 0.05);
}
function Nn(n, l) {
  return n = $a(n), l = yd(l), (n.type === "rgb" || n.type === "hsl") && (n.type += "a"), n.type === "color" ? n.values[3] = `/${l}` : n.values[3] = l, Vu(n);
}
function uu(n, l, i) {
  try {
    return Nn(n, l);
  } catch {
    return n;
  }
}
function vd(n, l) {
  if (n = $a(n), l = yd(l), n.type.includes("hsl"))
    n.values[2] *= 1 - l;
  else if (n.type.includes("rgb") || n.type.includes("color"))
    for (let i = 0; i < 3; i += 1)
      n.values[i] *= 1 - l;
  return Vu(n);
}
function Ye(n, l, i) {
  try {
    return vd(n, l);
  } catch {
    return n;
  }
}
function bd(n, l) {
  if (n = $a(n), l = yd(l), n.type.includes("hsl"))
    n.values[2] += (100 - n.values[2]) * l;
  else if (n.type.includes("rgb"))
    for (let i = 0; i < 3; i += 1)
      n.values[i] += (255 - n.values[i]) * l;
  else if (n.type.includes("color"))
    for (let i = 0; i < 3; i += 1)
      n.values[i] += (1 - n.values[i]) * l;
  return Vu(n);
}
function Ge(n, l, i) {
  try {
    return bd(n, l);
  } catch {
    return n;
  }
}
function K2(n, l = 0.15) {
  return Lf(n) > 0.5 ? vd(n, l) : bd(n, l);
}
function su(n, l, i) {
  try {
    return K2(n, l);
  } catch {
    return n;
  }
}
function ry(...n) {
  return n.reduce((l, i) => i == null ? l : function(...s) {
    l.apply(this, s), i.apply(this, s);
  }, () => {
  });
}
function Z2(n, l = 166) {
  let i;
  function o(...s) {
    const f = () => {
      n.apply(this, s);
    };
    clearTimeout(i), i = setTimeout(f, l);
  }
  return o.clear = () => {
    clearTimeout(i);
  }, o;
}
function gl(n) {
  return n && n.ownerDocument || document;
}
function hr(n) {
  return gl(n).defaultView || window;
}
function iy(n, l) {
  typeof n == "function" ? n(l) : n && (n.current = l);
}
let oy = 0;
function J2(n) {
  const [l, i] = x.useState(n), o = n || l;
  return x.useEffect(() => {
    l == null && (oy += 1, i(`mui-${oy}`));
  }, [l]), o;
}
const W2 = {
  ...Su
}, uy = W2.useId;
function Sd(n) {
  if (uy !== void 0) {
    const l = uy();
    return n ?? l;
  }
  return J2(n);
}
function fr(n) {
  const l = x.useRef(n);
  return pr(() => {
    l.current = n;
  }), x.useRef((...i) => (
    // @ts-expect-error hide `this`
    (0, l.current)(...i)
  )).current;
}
function qa(...n) {
  const l = x.useRef(void 0), i = x.useCallback((o) => {
    const s = n.map((f) => {
      if (f == null)
        return null;
      if (typeof f == "function") {
        const d = f, h = d(o);
        return typeof h == "function" ? h : () => {
          d(null);
        };
      }
      return f.current = o, () => {
        f.current = null;
      };
    });
    return () => {
      s.forEach((f) => f == null ? void 0 : f());
    };
  }, n);
  return x.useMemo(() => n.every((o) => o == null) ? null : (o) => {
    l.current && (l.current(), l.current = void 0), o != null && (l.current = i(o));
  }, n);
}
const sy = {};
function Z0(n, l) {
  const i = x.useRef(sy);
  return i.current === sy && (i.current = n(l)), i;
}
const F2 = [];
function I2(n) {
  x.useEffect(n, F2);
}
class xd {
  constructor() {
    fi(this, "currentId", null);
    fi(this, "clear", () => {
      this.currentId !== null && (clearTimeout(this.currentId), this.currentId = null);
    });
    fi(this, "disposeEffect", () => this.clear);
  }
  static create() {
    return new xd();
  }
  /**
   * Executes `fn` after `delay`, clearing any previously scheduled call.
   */
  start(l, i) {
    this.clear(), this.currentId = setTimeout(() => {
      this.currentId = null, i();
    }, l);
  }
}
function P2() {
  const n = Z0(xd.create).current;
  return I2(n.disposeEffect), n;
}
function cy(n) {
  try {
    return n.matches(":focus-visible");
  } catch {
  }
  return !1;
}
function eC(n = window) {
  const l = n.document.documentElement.clientWidth;
  return n.innerWidth - l;
}
const J0 = (n) => {
  const l = x.useRef({});
  return x.useEffect(() => {
    l.current = n;
  }), l.current;
};
function yn(n, l, i = void 0) {
  const o = {};
  for (const s in n) {
    const f = n[s];
    let d = "", h = !0;
    for (let m = 0; m < f.length; m += 1) {
      const g = f[m];
      g && (d += (h === !0 ? "" : " ") + l(g), h = !1, i && i[g] && (d += " " + i[g]));
    }
    o[s] = d;
  }
  return o;
}
function tC(n) {
  return typeof n == "string";
}
function nC(n, l, i) {
  return n === void 0 || tC(n) ? l : {
    ...l,
    ownerState: {
      ...l.ownerState,
      ...i
    }
  };
}
function W0(n, l = []) {
  if (n === void 0)
    return {};
  const i = {};
  return Object.keys(n).filter((o) => o.match(/^on[A-Z]/) && typeof n[o] == "function" && !l.includes(o)).forEach((o) => {
    i[o] = n[o];
  }), i;
}
function fy(n) {
  if (n === void 0)
    return {};
  const l = {};
  return Object.keys(n).filter((i) => !(i.match(/^on[A-Z]/) && typeof n[i] == "function")).forEach((i) => {
    l[i] = n[i];
  }), l;
}
function aC(n) {
  const {
    getSlotProps: l,
    additionalProps: i,
    externalSlotProps: o,
    externalForwardedProps: s,
    className: f
  } = n;
  if (!l) {
    const R = De(i == null ? void 0 : i.className, f, s == null ? void 0 : s.className, o == null ? void 0 : o.className), T = {
      ...i == null ? void 0 : i.style,
      ...s == null ? void 0 : s.style,
      ...o == null ? void 0 : o.style
    }, E = {
      ...i,
      ...s,
      ...o
    };
    return R.length > 0 && (E.className = R), Object.keys(T).length > 0 && (E.style = T), {
      props: E,
      internalRef: void 0
    };
  }
  const d = W0({
    ...s,
    ...o
  }), h = fy(o), m = fy(s), g = l(d), v = De(g == null ? void 0 : g.className, i == null ? void 0 : i.className, f, s == null ? void 0 : s.className, o == null ? void 0 : o.className), y = {
    ...g == null ? void 0 : g.style,
    ...i == null ? void 0 : i.style,
    ...s == null ? void 0 : s.style,
    ...o == null ? void 0 : o.style
  }, C = {
    ...g,
    ...i,
    ...m,
    ...h
  };
  return v.length > 0 && (C.className = v), Object.keys(y).length > 0 && (C.style = y), {
    props: C,
    internalRef: g.ref
  };
}
function lC(n, l, i) {
  return typeof n == "function" ? n(l, i) : n;
}
function Xu(n) {
  var l;
  return parseInt(x.version, 10) >= 19 ? ((l = n == null ? void 0 : n.props) == null ? void 0 : l.ref) || null : (n == null ? void 0 : n.ref) || null;
}
const F0 = /* @__PURE__ */ x.createContext(null);
function Ed() {
  return x.useContext(F0);
}
const rC = typeof Symbol == "function" && Symbol.for, iC = rC ? Symbol.for("mui.nested") : "__THEME_NESTED__";
function oC(n, l) {
  return typeof l == "function" ? l(n) : {
    ...n,
    ...l
  };
}
function uC(n) {
  const {
    children: l,
    theme: i
  } = n, o = Ed(), s = x.useMemo(() => {
    const f = o === null ? {
      ...i
    } : oC(o, i);
    return f != null && (f[iC] = o !== null), f;
  }, [i, o]);
  return /* @__PURE__ */ K.jsx(F0.Provider, {
    value: s,
    children: l
  });
}
const I0 = /* @__PURE__ */ x.createContext();
function sC({
  value: n,
  ...l
}) {
  return /* @__PURE__ */ K.jsx(I0.Provider, {
    value: n ?? !0,
    ...l
  });
}
const cC = () => x.useContext(I0) ?? !1, P0 = /* @__PURE__ */ x.createContext(void 0);
function fC({
  value: n,
  children: l
}) {
  return /* @__PURE__ */ K.jsx(P0.Provider, {
    value: n,
    children: l
  });
}
function dC(n) {
  const {
    theme: l,
    name: i,
    props: o
  } = n;
  if (!l || !l.components || !l.components[i])
    return o;
  const s = l.components[i];
  return s.defaultProps ? Ai(s.defaultProps, o) : !s.styleOverrides && !s.variants ? Ai(s, o) : o;
}
function pC({
  props: n,
  name: l
}) {
  const i = x.useContext(P0);
  return dC({
    props: n,
    name: l,
    theme: {
      components: i
    }
  });
}
function hC(n) {
  const l = Gu(), i = Sd() || "", {
    modularCssLayers: o
  } = n;
  let s = "mui.global, mui.components, mui.theme, mui.custom, mui.sx";
  return !o || l !== null ? s = "" : typeof o == "string" ? s = o.replace(/mui(?!\.)/g, s) : s = `@layer ${s};`, pr(() => {
    var h, m;
    const f = document.querySelector("head");
    if (!f)
      return;
    const d = f.firstChild;
    if (s) {
      if (d && ((h = d.hasAttribute) != null && h.call(d, "data-mui-layer-order")) && d.getAttribute("data-mui-layer-order") === i)
        return;
      const g = document.createElement("style");
      g.setAttribute("data-mui-layer-order", i), g.textContent = s, f.prepend(g);
    } else
      (m = f.querySelector(`style[data-mui-layer-order="${i}"]`)) == null || m.remove();
  }, [s, i]), s ? /* @__PURE__ */ K.jsx(A2, {
    styles: s
  }) : null;
}
const dy = {};
function py(n, l, i, o = !1) {
  return x.useMemo(() => {
    const s = n && l[n] || l;
    if (typeof i == "function") {
      const f = i(s), d = n ? {
        ...l,
        [n]: f
      } : f;
      return o ? () => d : d;
    }
    return n ? {
      ...l,
      [n]: i
    } : {
      ...l,
      ...i
    };
  }, [n, l, i, o]);
}
function ev(n) {
  const {
    children: l,
    theme: i,
    themeId: o
  } = n, s = Gu(dy), f = Ed() || dy, d = py(o, s, i), h = py(o, f, i, !0), m = (o ? d[o] : d).direction === "rtl", g = hC(d);
  return /* @__PURE__ */ K.jsx(uC, {
    theme: h,
    children: /* @__PURE__ */ K.jsx(Bi.Provider, {
      value: d,
      children: /* @__PURE__ */ K.jsx(sC, {
        value: m,
        children: /* @__PURE__ */ K.jsxs(fC, {
          value: o ? d[o].components : d.components,
          children: [g, l]
        })
      })
    })
  });
}
const hy = {
  theme: void 0
};
function mC(n) {
  let l, i;
  return function(s) {
    let f = l;
    return (f === void 0 || s.theme !== i) && (hy.theme = s.theme, f = G0(n(hy)), l = f, i = s.theme), f;
  };
}
const Cd = "mode", Td = "color-scheme", gC = "data-color-scheme";
function yC(n) {
  const {
    defaultMode: l = "system",
    defaultLightColorScheme: i = "light",
    defaultDarkColorScheme: o = "dark",
    modeStorageKey: s = Cd,
    colorSchemeStorageKey: f = Td,
    attribute: d = gC,
    colorSchemeNode: h = "document.documentElement",
    nonce: m
  } = n || {};
  let g = "", v = d;
  if (d === "class" && (v = ".%s"), d === "data" && (v = "[data-%s]"), v.startsWith(".")) {
    const C = v.substring(1);
    g += `${h}.classList.remove('${C}'.replace('%s', light), '${C}'.replace('%s', dark));
      ${h}.classList.add('${C}'.replace('%s', colorScheme));`;
  }
  const y = v.match(/\[([^\]]+)\]/);
  if (y) {
    const [C, R] = y[1].split("=");
    R || (g += `${h}.removeAttribute('${C}'.replace('%s', light));
      ${h}.removeAttribute('${C}'.replace('%s', dark));`), g += `
      ${h}.setAttribute('${C}'.replace('%s', colorScheme), ${R ? `${R}.replace('%s', colorScheme)` : '""'});`;
  } else
    g += `${h}.setAttribute('${v}', colorScheme);`;
  return /* @__PURE__ */ K.jsx("script", {
    suppressHydrationWarning: !0,
    nonce: typeof window > "u" ? m : "",
    dangerouslySetInnerHTML: {
      __html: `(function() {
try {
  let colorScheme = '';
  const mode = localStorage.getItem('${s}') || '${l}';
  const dark = localStorage.getItem('${f}-dark') || '${o}';
  const light = localStorage.getItem('${f}-light') || '${i}';
  if (mode === 'system') {
    // handle system mode
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    if (mql.matches) {
      colorScheme = dark
    } else {
      colorScheme = light
    }
  }
  if (mode === 'light') {
    colorScheme = light;
  }
  if (mode === 'dark') {
    colorScheme = dark;
  }
  if (colorScheme) {
    ${g}
  }
} catch(e){}})();`
    }
  }, "mui-color-scheme-init");
}
function vC() {
}
const bC = ({
  key: n,
  storageWindow: l
}) => (!l && typeof window < "u" && (l = window), {
  get(i) {
    if (typeof window > "u")
      return;
    if (!l)
      return i;
    let o;
    try {
      o = l.localStorage.getItem(n);
    } catch {
    }
    return o || i;
  },
  set: (i) => {
    if (l)
      try {
        l.localStorage.setItem(n, i);
      } catch {
      }
  },
  subscribe: (i) => {
    if (!l)
      return vC;
    const o = (s) => {
      const f = s.newValue;
      s.key === n && i(f);
    };
    return l.addEventListener("storage", o), () => {
      l.removeEventListener("storage", o);
    };
  }
});
function Sf() {
}
function my(n) {
  if (typeof window < "u" && typeof window.matchMedia == "function" && n === "system")
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
function tv(n, l) {
  if (n.mode === "light" || n.mode === "system" && n.systemMode === "light")
    return l("light");
  if (n.mode === "dark" || n.mode === "system" && n.systemMode === "dark")
    return l("dark");
}
function SC(n) {
  return tv(n, (l) => {
    if (l === "light")
      return n.lightColorScheme;
    if (l === "dark")
      return n.darkColorScheme;
  });
}
function xC(n) {
  const {
    defaultMode: l = "light",
    defaultLightColorScheme: i,
    defaultDarkColorScheme: o,
    supportedColorSchemes: s = [],
    modeStorageKey: f = Cd,
    colorSchemeStorageKey: d = Td,
    storageWindow: h = typeof window > "u" ? void 0 : window,
    storageManager: m = bC,
    noSsr: g = !1
  } = n, v = s.join(","), y = s.length > 1, C = x.useMemo(() => m == null ? void 0 : m({
    key: f,
    storageWindow: h
  }), [m, f, h]), R = x.useMemo(() => m == null ? void 0 : m({
    key: `${d}-light`,
    storageWindow: h
  }), [m, d, h]), T = x.useMemo(() => m == null ? void 0 : m({
    key: `${d}-dark`,
    storageWindow: h
  }), [m, d, h]), [E, M] = x.useState(() => {
    const F = (C == null ? void 0 : C.get(l)) || l, I = (R == null ? void 0 : R.get(i)) || i, S = (T == null ? void 0 : T.get(o)) || o;
    return {
      mode: F,
      systemMode: my(F),
      lightColorScheme: I,
      darkColorScheme: S
    };
  }), [_, H] = x.useState(g || !y);
  x.useEffect(() => {
    H(!0);
  }, []);
  const D = SC(E), U = x.useCallback((F) => {
    M((I) => {
      if (F === I.mode)
        return I;
      const S = F ?? l;
      return C == null || C.set(S), {
        ...I,
        mode: S,
        systemMode: my(S)
      };
    });
  }, [C, l]), z = x.useCallback((F) => {
    F ? typeof F == "string" ? F && !v.includes(F) ? console.error(`\`${F}\` does not exist in \`theme.colorSchemes\`.`) : M((I) => {
      const S = {
        ...I
      };
      return tv(I, (Q) => {
        Q === "light" && (R == null || R.set(F), S.lightColorScheme = F), Q === "dark" && (T == null || T.set(F), S.darkColorScheme = F);
      }), S;
    }) : M((I) => {
      const S = {
        ...I
      }, Q = F.light === null ? i : F.light, ee = F.dark === null ? o : F.dark;
      return Q && (v.includes(Q) ? (S.lightColorScheme = Q, R == null || R.set(Q)) : console.error(`\`${Q}\` does not exist in \`theme.colorSchemes\`.`)), ee && (v.includes(ee) ? (S.darkColorScheme = ee, T == null || T.set(ee)) : console.error(`\`${ee}\` does not exist in \`theme.colorSchemes\`.`)), S;
    }) : M((I) => (R == null || R.set(i), T == null || T.set(o), {
      ...I,
      lightColorScheme: i,
      darkColorScheme: o
    }));
  }, [v, R, T, i, o]), Y = x.useCallback((F) => {
    E.mode === "system" && M((I) => {
      const S = F != null && F.matches ? "dark" : "light";
      return I.systemMode === S ? I : {
        ...I,
        systemMode: S
      };
    });
  }, [E.mode]), $ = x.useRef(Y);
  return $.current = Y, x.useEffect(() => {
    if (typeof window.matchMedia != "function" || !y)
      return;
    const F = (...S) => $.current(...S), I = window.matchMedia("(prefers-color-scheme: dark)");
    return I.addListener(F), F(I), () => {
      I.removeListener(F);
    };
  }, [y]), x.useEffect(() => {
    if (y) {
      const F = (C == null ? void 0 : C.subscribe((Q) => {
        (!Q || ["light", "dark", "system"].includes(Q)) && U(Q || l);
      })) || Sf, I = (R == null ? void 0 : R.subscribe((Q) => {
        (!Q || v.match(Q)) && z({
          light: Q
        });
      })) || Sf, S = (T == null ? void 0 : T.subscribe((Q) => {
        (!Q || v.match(Q)) && z({
          dark: Q
        });
      })) || Sf;
      return () => {
        F(), I(), S();
      };
    }
  }, [z, U, v, l, h, y, C, R, T]), {
    ...E,
    mode: _ ? E.mode : void 0,
    systemMode: _ ? E.systemMode : void 0,
    colorScheme: _ ? D : void 0,
    setMode: U,
    setColorScheme: z
  };
}
const EC = "*{-webkit-transition:none!important;-moz-transition:none!important;-o-transition:none!important;-ms-transition:none!important;transition:none!important}";
function CC(n) {
  const {
    themeId: l,
    /**
     * This `theme` object needs to follow a certain structure to
     * be used correctly by the finel `CssVarsProvider`. It should have a
     * `colorSchemes` key with the light and dark (and any other) palette.
     * It should also ideally have a vars object created using `prepareCssVars`.
     */
    theme: i = {},
    modeStorageKey: o = Cd,
    colorSchemeStorageKey: s = Td,
    disableTransitionOnChange: f = !1,
    defaultColorScheme: d,
    resolveTheme: h
  } = n, m = {
    allColorSchemes: [],
    colorScheme: void 0,
    darkColorScheme: void 0,
    lightColorScheme: void 0,
    mode: void 0,
    setColorScheme: () => {
    },
    setMode: () => {
    },
    systemMode: void 0
  }, g = /* @__PURE__ */ x.createContext(void 0), v = () => x.useContext(g) || m, y = {}, C = {};
  function R(_) {
    var xt, qi, vr, br;
    const {
      children: H,
      theme: D,
      modeStorageKey: U = o,
      colorSchemeStorageKey: z = s,
      disableTransitionOnChange: Y = f,
      storageManager: $,
      storageWindow: F = typeof window > "u" ? void 0 : window,
      documentNode: I = typeof document > "u" ? void 0 : document,
      colorSchemeNode: S = typeof document > "u" ? void 0 : document.documentElement,
      disableNestedContext: Q = !1,
      disableStyleSheetGeneration: ee = !1,
      defaultMode: le = "system",
      noSsr: ie
    } = _, ne = x.useRef(!1), N = Ed(), W = x.useContext(g), P = !!W && !Q, re = x.useMemo(() => D || (typeof i == "function" ? i() : i), [D]), me = re[l], O = me || re, {
      colorSchemes: G = y,
      components: te = C,
      cssVarPrefix: ae
    } = O, fe = Object.keys(G).filter((rt) => !!G[rt]).join(","), he = x.useMemo(() => fe.split(","), [fe]), xe = typeof d == "string" ? d : d.light, We = typeof d == "string" ? d : d.dark, $e = G[xe] && G[We] ? le : ((qi = (xt = G[O.defaultColorScheme]) == null ? void 0 : xt.palette) == null ? void 0 : qi.mode) || ((vr = O.palette) == null ? void 0 : vr.mode), {
      mode: vn,
      setMode: ht,
      systemMode: Ht,
      lightColorScheme: Ya,
      darkColorScheme: zt,
      colorScheme: Ga,
      setColorScheme: sa
    } = xC({
      supportedColorSchemes: he,
      defaultLightColorScheme: xe,
      defaultDarkColorScheme: We,
      modeStorageKey: U,
      colorSchemeStorageKey: z,
      defaultMode: $e,
      storageManager: $,
      storageWindow: F,
      noSsr: ie
    });
    let Tn = vn, tt = Ga;
    P && (Tn = W.mode, tt = W.colorScheme);
    const bn = x.useMemo(() => {
      var Xa;
      const rt = tt || O.defaultColorScheme, Et = ((Xa = O.generateThemeVars) == null ? void 0 : Xa.call(O)) || O.vars, Ct = {
        ...O,
        components: te,
        colorSchemes: G,
        cssVarPrefix: ae,
        vars: Et
      };
      if (typeof Ct.generateSpacing == "function" && (Ct.spacing = Ct.generateSpacing()), rt) {
        const $t = G[rt];
        $t && typeof $t == "object" && Object.keys($t).forEach((At) => {
          $t[At] && typeof $t[At] == "object" ? Ct[At] = {
            ...Ct[At],
            ...$t[At]
          } : Ct[At] = $t[At];
        });
      }
      return h ? h(Ct) : Ct;
    }, [O, tt, te, G, ae]), tn = O.colorSchemeSelector;
    pr(() => {
      if (tt && S && tn && tn !== "media") {
        const rt = tn;
        let Et = tn;
        if (rt === "class" && (Et = ".%s"), rt === "data" && (Et = "[data-%s]"), rt != null && rt.startsWith("data-") && !rt.includes("%s") && (Et = `[${rt}="%s"]`), Et.startsWith("."))
          S.classList.remove(...he.map((Ct) => Et.substring(1).replace("%s", Ct))), S.classList.add(Et.substring(1).replace("%s", tt));
        else {
          const Ct = Et.replace("%s", tt).match(/\[([^\]]+)\]/);
          if (Ct) {
            const [Xa, $t] = Ct[1].split("=");
            $t || he.forEach((At) => {
              S.removeAttribute(Xa.replace(tt, At));
            }), S.setAttribute(Xa, $t ? $t.replace(/"|'/g, "") : "");
          } else
            S.setAttribute(Et, tt);
        }
      }
    }, [tt, tn, S, he]), x.useEffect(() => {
      let rt;
      if (Y && ne.current && I) {
        const Et = I.createElement("style");
        Et.appendChild(I.createTextNode(EC)), I.head.appendChild(Et), window.getComputedStyle(I.body), rt = setTimeout(() => {
          I.head.removeChild(Et);
        }, 1);
      }
      return () => {
        clearTimeout(rt);
      };
    }, [tt, Y, I]), x.useEffect(() => (ne.current = !0, () => {
      ne.current = !1;
    }), []);
    const Va = x.useMemo(() => ({
      allColorSchemes: he,
      colorScheme: tt,
      darkColorScheme: zt,
      lightColorScheme: Ya,
      mode: Tn,
      setColorScheme: sa,
      setMode: ht,
      systemMode: Ht
    }), [he, tt, zt, Ya, Tn, sa, ht, Ht, bn.colorSchemeSelector]);
    let ge = !0;
    (ee || O.cssVariables === !1 || P && (N == null ? void 0 : N.cssVarPrefix) === ae) && (ge = !1);
    const $i = /* @__PURE__ */ K.jsxs(x.Fragment, {
      children: [/* @__PURE__ */ K.jsx(ev, {
        themeId: me ? l : void 0,
        theme: bn,
        children: H
      }), ge && /* @__PURE__ */ K.jsx(B0, {
        styles: ((br = bn.generateStyleSheets) == null ? void 0 : br.call(bn)) || []
      })]
    });
    return P ? $i : /* @__PURE__ */ K.jsx(g.Provider, {
      value: Va,
      children: $i
    });
  }
  const T = typeof d == "string" ? d : d.light, E = typeof d == "string" ? d : d.dark;
  return {
    CssVarsProvider: R,
    useColorScheme: v,
    getInitColorSchemeScript: (_) => yC({
      colorSchemeStorageKey: s,
      defaultLightColorScheme: T,
      defaultDarkColorScheme: E,
      modeStorageKey: o,
      ..._
    })
  };
}
function TC(n = "") {
  function l(...o) {
    if (!o.length)
      return "";
    const s = o[0];
    return typeof s == "string" && !s.match(/(#|\(|\)|(-?(\d*\.)?\d+)(px|em|%|ex|ch|rem|vw|vh|vmin|vmax|cm|mm|in|pt|pc))|^(-?(\d*\.)?\d+)$|(\d+ \d+ \d+)/) ? `, var(--${n ? `${n}-` : ""}${s}${l(...o.slice(1))})` : `, ${s}`;
  }
  return (o, ...s) => `var(--${n ? `${n}-` : ""}${o}${l(...s)})`;
}
const gy = (n, l, i, o = []) => {
  let s = n;
  l.forEach((f, d) => {
    d === l.length - 1 ? Array.isArray(s) ? s[Number(f)] = i : s && typeof s == "object" && (s[f] = i) : s && typeof s == "object" && (s[f] || (s[f] = o.includes(f) ? [] : {}), s = s[f]);
  });
}, RC = (n, l, i) => {
  function o(s, f = [], d = []) {
    Object.entries(s).forEach(([h, m]) => {
      (!i || i && !i([...f, h])) && m != null && (typeof m == "object" && Object.keys(m).length > 0 ? o(m, [...f, h], Array.isArray(m) ? [...d, h] : d) : l([...f, h], m, d));
    });
  }
  o(n);
}, AC = (n, l) => typeof l == "number" ? ["lineHeight", "fontWeight", "opacity", "zIndex"].some((o) => n.includes(o)) || n[n.length - 1].toLowerCase().includes("opacity") ? l : `${l}px` : l;
function xf(n, l) {
  const {
    prefix: i,
    shouldSkipGeneratingVar: o
  } = l || {}, s = {}, f = {}, d = {};
  return RC(
    n,
    (h, m, g) => {
      if ((typeof m == "string" || typeof m == "number") && (!o || !o(h, m))) {
        const v = `--${i ? `${i}-` : ""}${h.join("-")}`, y = AC(h, m);
        Object.assign(s, {
          [v]: y
        }), gy(f, h, `var(${v})`, g), gy(d, h, `var(${v}, ${y})`, g);
      }
    },
    (h) => h[0] === "vars"
    // skip 'vars/*' paths
  ), {
    css: s,
    vars: f,
    varsWithDefaults: d
  };
}
function OC(n, l = {}) {
  const {
    getSelector: i = M,
    disableCssColorScheme: o,
    colorSchemeSelector: s
  } = l, {
    colorSchemes: f = {},
    components: d,
    defaultColorScheme: h = "light",
    ...m
  } = n, {
    vars: g,
    css: v,
    varsWithDefaults: y
  } = xf(m, l);
  let C = y;
  const R = {}, {
    [h]: T,
    ...E
  } = f;
  if (Object.entries(E || {}).forEach(([D, U]) => {
    const {
      vars: z,
      css: Y,
      varsWithDefaults: $
    } = xf(U, l);
    C = It(C, $), R[D] = {
      css: Y,
      vars: z
    };
  }), T) {
    const {
      css: D,
      vars: U,
      varsWithDefaults: z
    } = xf(T, l);
    C = It(C, z), R[h] = {
      css: D,
      vars: U
    };
  }
  function M(D, U) {
    var Y, $;
    let z = s;
    if (s === "class" && (z = ".%s"), s === "data" && (z = "[data-%s]"), s != null && s.startsWith("data-") && !s.includes("%s") && (z = `[${s}="%s"]`), D) {
      if (z === "media")
        return n.defaultColorScheme === D ? ":root" : {
          [`@media (prefers-color-scheme: ${(($ = (Y = f[D]) == null ? void 0 : Y.palette) == null ? void 0 : $.mode) || D})`]: {
            ":root": U
          }
        };
      if (z)
        return n.defaultColorScheme === D ? `:root, ${z.replace("%s", String(D))}` : z.replace("%s", String(D));
    }
    return ":root";
  }
  return {
    vars: C,
    generateThemeVars: () => {
      let D = {
        ...g
      };
      return Object.entries(R).forEach(([, {
        vars: U
      }]) => {
        D = It(D, U);
      }), D;
    },
    generateStyleSheets: () => {
      var F, I;
      const D = [], U = n.defaultColorScheme || "light";
      function z(S, Q) {
        Object.keys(Q).length && D.push(typeof S == "string" ? {
          [S]: {
            ...Q
          }
        } : S);
      }
      z(i(void 0, {
        ...v
      }), v);
      const {
        [U]: Y,
        ...$
      } = R;
      if (Y) {
        const {
          css: S
        } = Y, Q = (I = (F = f[U]) == null ? void 0 : F.palette) == null ? void 0 : I.mode, ee = !o && Q ? {
          colorScheme: Q,
          ...S
        } : {
          ...S
        };
        z(i(U, {
          ...ee
        }), ee);
      }
      return Object.entries($).forEach(([S, {
        css: Q
      }]) => {
        var ie, ne;
        const ee = (ne = (ie = f[S]) == null ? void 0 : ie.palette) == null ? void 0 : ne.mode, le = !o && ee ? {
          colorScheme: ee,
          ...Q
        } : {
          ...Q
        };
        z(i(S, {
          ...le
        }), le);
      }), D;
    }
  };
}
function MC(n) {
  return function(i) {
    return n === "media" ? `@media (prefers-color-scheme: ${i})` : n ? n.startsWith("data-") && !n.includes("%s") ? `[${n}="${i}"] &` : n === "class" ? `.${i} &` : n === "data" ? `[data-${i}] &` : `${n.replace("%s", i)} &` : "&";
  };
}
function yy(n) {
  const {
    defaultProps: l = {},
    mixins: i = {},
    overrides: o = {},
    palette: s = {},
    props: f = {},
    styleOverrides: d = {},
    ...h
  } = n, m = {
    ...h,
    components: {}
  };
  Object.keys(l).forEach((E) => {
    const M = m.components[E] || {};
    M.defaultProps = l[E], m.components[E] = M;
  }), Object.keys(f).forEach((E) => {
    const M = m.components[E] || {};
    M.defaultProps = f[E], m.components[E] = M;
  }), Object.keys(d).forEach((E) => {
    const M = m.components[E] || {};
    M.styleOverrides = d[E], m.components[E] = M;
  }), Object.keys(o).forEach((E) => {
    const M = m.components[E] || {};
    M.styleOverrides = o[E], m.components[E] = M;
  }), m.spacing = pd(n.spacing);
  const g = j0(n.breakpoints || {}), v = m.spacing;
  m.mixins = {
    gutters: (E = {}) => ({
      paddingLeft: v(2),
      paddingRight: v(2),
      ...E,
      [g.up("sm")]: {
        paddingLeft: v(3),
        paddingRight: v(3),
        ...E[g.up("sm")]
      }
    }),
    ...i
  };
  const {
    type: y,
    mode: C,
    ...R
  } = s, T = C || y || "light";
  return m.palette = {
    // theme.palette.text.hint
    text: {
      hint: T === "dark" ? "rgba(255, 255, 255, 0.5)" : "rgba(0, 0, 0, 0.38)"
    },
    mode: T,
    type: T,
    ...R
  }, m;
}
const Oi = {
  black: "#000",
  white: "#fff"
}, zC = {
  50: "#fafafa",
  100: "#f5f5f5",
  200: "#eeeeee",
  300: "#e0e0e0",
  400: "#bdbdbd",
  500: "#9e9e9e",
  600: "#757575",
  700: "#616161",
  800: "#424242",
  900: "#212121",
  A100: "#f5f5f5",
  A200: "#eeeeee",
  A400: "#bdbdbd",
  A700: "#616161"
}, nr = {
  50: "#f3e5f5",
  200: "#ce93d8",
  300: "#ba68c8",
  400: "#ab47bc",
  500: "#9c27b0",
  700: "#7b1fa2"
}, ar = {
  300: "#e57373",
  400: "#ef5350",
  500: "#f44336",
  700: "#d32f2f",
  800: "#c62828"
}, mi = {
  300: "#ffb74d",
  400: "#ffa726",
  500: "#ff9800",
  700: "#f57c00",
  900: "#e65100"
}, lr = {
  50: "#e3f2fd",
  200: "#90caf9",
  400: "#42a5f5",
  700: "#1976d2",
  800: "#1565c0"
}, rr = {
  300: "#4fc3f7",
  400: "#29b6f6",
  500: "#03a9f4",
  700: "#0288d1",
  900: "#01579b"
}, ir = {
  300: "#81c784",
  400: "#66bb6a",
  500: "#4caf50",
  700: "#388e3c",
  800: "#2e7d32",
  900: "#1b5e20"
};
function nv() {
  return {
    // The colors used to style the text.
    text: {
      // The most important text.
      primary: "rgba(0, 0, 0, 0.87)",
      // Secondary text.
      secondary: "rgba(0, 0, 0, 0.6)",
      // Disabled text have even lower visual prominence.
      disabled: "rgba(0, 0, 0, 0.38)"
    },
    // The color used to divide different elements.
    divider: "rgba(0, 0, 0, 0.12)",
    // The background colors used to style the surfaces.
    // Consistency between these values is important.
    background: {
      paper: Oi.white,
      default: Oi.white
    },
    // The colors used to style the action elements.
    action: {
      // The color of an active action like an icon button.
      active: "rgba(0, 0, 0, 0.54)",
      // The color of an hovered action.
      hover: "rgba(0, 0, 0, 0.04)",
      hoverOpacity: 0.04,
      // The color of a selected action.
      selected: "rgba(0, 0, 0, 0.08)",
      selectedOpacity: 0.08,
      // The color of a disabled action.
      disabled: "rgba(0, 0, 0, 0.26)",
      // The background color of a disabled action.
      disabledBackground: "rgba(0, 0, 0, 0.12)",
      disabledOpacity: 0.38,
      focus: "rgba(0, 0, 0, 0.12)",
      focusOpacity: 0.12,
      activatedOpacity: 0.12
    }
  };
}
const wC = nv();
function av() {
  return {
    text: {
      primary: Oi.white,
      secondary: "rgba(255, 255, 255, 0.7)",
      disabled: "rgba(255, 255, 255, 0.5)",
      icon: "rgba(255, 255, 255, 0.5)"
    },
    divider: "rgba(255, 255, 255, 0.12)",
    background: {
      paper: "#121212",
      default: "#121212"
    },
    action: {
      active: Oi.white,
      hover: "rgba(255, 255, 255, 0.08)",
      hoverOpacity: 0.08,
      selected: "rgba(255, 255, 255, 0.16)",
      selectedOpacity: 0.16,
      disabled: "rgba(255, 255, 255, 0.3)",
      disabledBackground: "rgba(255, 255, 255, 0.12)",
      disabledOpacity: 0.38,
      focus: "rgba(255, 255, 255, 0.12)",
      focusOpacity: 0.12,
      activatedOpacity: 0.24
    }
  };
}
const vy = av();
function by(n, l, i, o) {
  const s = o.light || o, f = o.dark || o * 1.5;
  n[l] || (n.hasOwnProperty(i) ? n[l] = n[i] : l === "light" ? n.light = bd(n.main, s) : l === "dark" && (n.dark = vd(n.main, f)));
}
function _C(n = "light") {
  return n === "dark" ? {
    main: lr[200],
    light: lr[50],
    dark: lr[400]
  } : {
    main: lr[700],
    light: lr[400],
    dark: lr[800]
  };
}
function DC(n = "light") {
  return n === "dark" ? {
    main: nr[200],
    light: nr[50],
    dark: nr[400]
  } : {
    main: nr[500],
    light: nr[300],
    dark: nr[700]
  };
}
function NC(n = "light") {
  return n === "dark" ? {
    main: ar[500],
    light: ar[300],
    dark: ar[700]
  } : {
    main: ar[700],
    light: ar[400],
    dark: ar[800]
  };
}
function BC(n = "light") {
  return n === "dark" ? {
    main: rr[400],
    light: rr[300],
    dark: rr[700]
  } : {
    main: rr[700],
    light: rr[500],
    dark: rr[900]
  };
}
function UC(n = "light") {
  return n === "dark" ? {
    main: ir[400],
    light: ir[300],
    dark: ir[700]
  } : {
    main: ir[800],
    light: ir[500],
    dark: ir[900]
  };
}
function kC(n = "light") {
  return n === "dark" ? {
    main: mi[400],
    light: mi[300],
    dark: mi[700]
  } : {
    main: "#ed6c02",
    // closest to orange[800] that pass 3:1.
    light: mi[500],
    dark: mi[900]
  };
}
function Rd(n) {
  const {
    mode: l = "light",
    contrastThreshold: i = 3,
    tonalOffset: o = 0.2,
    ...s
  } = n, f = n.primary || _C(l), d = n.secondary || DC(l), h = n.error || NC(l), m = n.info || BC(l), g = n.success || UC(l), v = n.warning || kC(l);
  function y(E) {
    return Q2(E, vy.text.primary) >= i ? vy.text.primary : wC.text.primary;
  }
  const C = ({
    color: E,
    name: M,
    mainShade: _ = 500,
    lightShade: H = 300,
    darkShade: D = 700
  }) => {
    if (E = {
      ...E
    }, !E.main && E[_] && (E.main = E[_]), !E.hasOwnProperty("main"))
      throw new Error(ml(11, M ? ` (${M})` : "", _));
    if (typeof E.main != "string")
      throw new Error(ml(12, M ? ` (${M})` : "", JSON.stringify(E.main)));
    return by(E, "light", H, o), by(E, "dark", D, o), E.contrastText || (E.contrastText = y(E.main)), E;
  };
  let R;
  return l === "light" ? R = nv() : l === "dark" && (R = av()), It({
    // A collection of common colors.
    common: {
      ...Oi
    },
    // prevent mutable object.
    // The palette mode, can be light or dark.
    mode: l,
    // The colors used to represent primary interface elements for a user.
    primary: C({
      color: f,
      name: "primary"
    }),
    // The colors used to represent secondary interface elements for a user.
    secondary: C({
      color: d,
      name: "secondary",
      mainShade: "A400",
      lightShade: "A200",
      darkShade: "A700"
    }),
    // The colors used to represent interface elements that the user should be made aware of.
    error: C({
      color: h,
      name: "error"
    }),
    // The colors used to represent potentially dangerous actions or important messages.
    warning: C({
      color: v,
      name: "warning"
    }),
    // The colors used to present information to the user that is neutral and not necessarily important.
    info: C({
      color: m,
      name: "info"
    }),
    // The colors used to indicate the successful completion of an action that user triggered.
    success: C({
      color: g,
      name: "success"
    }),
    // The grey colors.
    grey: zC,
    // Used by `getContrastText()` to maximize the contrast between
    // the background and the text.
    contrastThreshold: i,
    // Takes a background color and returns the text color that maximizes the contrast.
    getContrastText: y,
    // Generate a rich color object.
    augmentColor: C,
    // Used by the functions below to shift a color's luminance by approximately
    // two indexes within its tonal palette.
    // E.g., shift from Red 500 to Red 300 or Red 700.
    tonalOffset: o,
    // The light and dark mode object.
    ...R
  }, s);
}
function LC(n) {
  const l = {};
  return Object.entries(n).forEach((o) => {
    const [s, f] = o;
    typeof f == "object" && (l[s] = `${f.fontStyle ? `${f.fontStyle} ` : ""}${f.fontVariant ? `${f.fontVariant} ` : ""}${f.fontWeight ? `${f.fontWeight} ` : ""}${f.fontStretch ? `${f.fontStretch} ` : ""}${f.fontSize || ""}${f.lineHeight ? `/${f.lineHeight} ` : ""}${f.fontFamily || ""}`);
  }), l;
}
function jC(n, l) {
  return {
    toolbar: {
      minHeight: 56,
      [n.up("xs")]: {
        "@media (orientation: landscape)": {
          minHeight: 48
        }
      },
      [n.up("sm")]: {
        minHeight: 64
      }
    },
    ...l
  };
}
function HC(n) {
  return Math.round(n * 1e5) / 1e5;
}
const Sy = {
  textTransform: "uppercase"
}, xy = '"Roboto", "Helvetica", "Arial", sans-serif';
function lv(n, l) {
  const {
    fontFamily: i = xy,
    // The default font size of the Material Specification.
    fontSize: o = 14,
    // px
    fontWeightLight: s = 300,
    fontWeightRegular: f = 400,
    fontWeightMedium: d = 500,
    fontWeightBold: h = 700,
    // Tell MUI what's the font-size on the html element.
    // 16px is the default font-size used by browsers.
    htmlFontSize: m = 16,
    // Apply the CSS properties to all the variants.
    allVariants: g,
    pxToRem: v,
    ...y
  } = typeof l == "function" ? l(n) : l, C = o / 14, R = v || ((M) => `${M / m * C}rem`), T = (M, _, H, D, U) => ({
    fontFamily: i,
    fontWeight: M,
    fontSize: R(_),
    // Unitless following https://meyerweb.com/eric/thoughts/2006/02/08/unitless-line-heights/
    lineHeight: H,
    // The letter spacing was designed for the Roboto font-family. Using the same letter-spacing
    // across font-families can cause issues with the kerning.
    ...i === xy ? {
      letterSpacing: `${HC(D / _)}em`
    } : {},
    ...U,
    ...g
  }), E = {
    h1: T(s, 96, 1.167, -1.5),
    h2: T(s, 60, 1.2, -0.5),
    h3: T(f, 48, 1.167, 0),
    h4: T(f, 34, 1.235, 0.25),
    h5: T(f, 24, 1.334, 0),
    h6: T(d, 20, 1.6, 0.15),
    subtitle1: T(f, 16, 1.75, 0.15),
    subtitle2: T(d, 14, 1.57, 0.1),
    body1: T(f, 16, 1.5, 0.15),
    body2: T(f, 14, 1.43, 0.15),
    button: T(d, 14, 1.75, 0.4, Sy),
    caption: T(f, 12, 1.66, 0.4),
    overline: T(f, 12, 2.66, 1, Sy),
    // TODO v6: Remove handling of 'inherit' variant from the theme as it is already handled in Material UI's Typography component. Also, remember to remove the associated types.
    inherit: {
      fontFamily: "inherit",
      fontWeight: "inherit",
      fontSize: "inherit",
      lineHeight: "inherit",
      letterSpacing: "inherit"
    }
  };
  return It({
    htmlFontSize: m,
    pxToRem: R,
    fontFamily: i,
    fontSize: o,
    fontWeightLight: s,
    fontWeightRegular: f,
    fontWeightMedium: d,
    fontWeightBold: h,
    ...E
  }, y, {
    clone: !1
    // No need to clone deep
  });
}
const $C = 0.2, qC = 0.14, YC = 0.12;
function Ze(...n) {
  return [`${n[0]}px ${n[1]}px ${n[2]}px ${n[3]}px rgba(0,0,0,${$C})`, `${n[4]}px ${n[5]}px ${n[6]}px ${n[7]}px rgba(0,0,0,${qC})`, `${n[8]}px ${n[9]}px ${n[10]}px ${n[11]}px rgba(0,0,0,${YC})`].join(",");
}
const GC = ["none", Ze(0, 2, 1, -1, 0, 1, 1, 0, 0, 1, 3, 0), Ze(0, 3, 1, -2, 0, 2, 2, 0, 0, 1, 5, 0), Ze(0, 3, 3, -2, 0, 3, 4, 0, 0, 1, 8, 0), Ze(0, 2, 4, -1, 0, 4, 5, 0, 0, 1, 10, 0), Ze(0, 3, 5, -1, 0, 5, 8, 0, 0, 1, 14, 0), Ze(0, 3, 5, -1, 0, 6, 10, 0, 0, 1, 18, 0), Ze(0, 4, 5, -2, 0, 7, 10, 1, 0, 2, 16, 1), Ze(0, 5, 5, -3, 0, 8, 10, 1, 0, 3, 14, 2), Ze(0, 5, 6, -3, 0, 9, 12, 1, 0, 3, 16, 2), Ze(0, 6, 6, -3, 0, 10, 14, 1, 0, 4, 18, 3), Ze(0, 6, 7, -4, 0, 11, 15, 1, 0, 4, 20, 3), Ze(0, 7, 8, -4, 0, 12, 17, 2, 0, 5, 22, 4), Ze(0, 7, 8, -4, 0, 13, 19, 2, 0, 5, 24, 4), Ze(0, 7, 9, -4, 0, 14, 21, 2, 0, 5, 26, 4), Ze(0, 8, 9, -5, 0, 15, 22, 2, 0, 6, 28, 5), Ze(0, 8, 10, -5, 0, 16, 24, 2, 0, 6, 30, 5), Ze(0, 8, 11, -5, 0, 17, 26, 2, 0, 6, 32, 5), Ze(0, 9, 11, -5, 0, 18, 28, 2, 0, 7, 34, 6), Ze(0, 9, 12, -6, 0, 19, 29, 2, 0, 7, 36, 6), Ze(0, 10, 13, -6, 0, 20, 31, 3, 0, 8, 38, 7), Ze(0, 10, 13, -6, 0, 21, 33, 3, 0, 8, 40, 7), Ze(0, 10, 14, -6, 0, 22, 35, 3, 0, 8, 42, 7), Ze(0, 11, 14, -7, 0, 23, 36, 3, 0, 9, 44, 8), Ze(0, 11, 15, -7, 0, 24, 38, 3, 0, 9, 46, 8)], VC = {
  // This is the most common easing curve.
  easeInOut: "cubic-bezier(0.4, 0, 0.2, 1)",
  // Objects enter the screen at full velocity from off-screen and
  // slowly decelerate to a resting point.
  easeOut: "cubic-bezier(0.0, 0, 0.2, 1)",
  // Objects leave the screen at full velocity. They do not decelerate when off-screen.
  easeIn: "cubic-bezier(0.4, 0, 1, 1)",
  // The sharp curve is used by objects that may return to the screen at any time.
  sharp: "cubic-bezier(0.4, 0, 0.6, 1)"
}, XC = {
  shortest: 150,
  shorter: 200,
  short: 250,
  // most basic recommended timing
  standard: 300,
  // this is to be used in complex animations
  complex: 375,
  // recommended when something is entering screen
  enteringScreen: 225,
  // recommended when something is leaving screen
  leavingScreen: 195
};
function Ey(n) {
  return `${Math.round(n)}ms`;
}
function QC(n) {
  if (!n)
    return 0;
  const l = n / 36;
  return Math.min(Math.round((4 + 15 * l ** 0.25 + l / 5) * 10), 3e3);
}
function KC(n) {
  const l = {
    ...VC,
    ...n.easing
  }, i = {
    ...XC,
    ...n.duration
  };
  return {
    getAutoHeightDuration: QC,
    create: (s = ["all"], f = {}) => {
      const {
        duration: d = i.standard,
        easing: h = l.easeInOut,
        delay: m = 0,
        ...g
      } = f;
      return (Array.isArray(s) ? s : [s]).map((v) => `${v} ${typeof d == "string" ? d : Ey(d)} ${h} ${typeof m == "string" ? m : Ey(m)}`).join(",");
    },
    ...n,
    easing: l,
    duration: i
  };
}
const ZC = {
  mobileStepper: 1e3,
  fab: 1050,
  speedDial: 1050,
  appBar: 1100,
  drawer: 1200,
  modal: 1300,
  snackbar: 1400,
  tooltip: 1500
};
function JC(n) {
  return Dn(n) || typeof n > "u" || typeof n == "string" || typeof n == "boolean" || typeof n == "number" || Array.isArray(n);
}
function rv(n = {}) {
  const l = {
    ...n
  };
  function i(o) {
    const s = Object.entries(o);
    for (let f = 0; f < s.length; f++) {
      const [d, h] = s[f];
      !JC(h) || d.startsWith("unstable_") ? delete o[d] : Dn(h) && (o[d] = {
        ...h
      }, i(o[d]));
    }
  }
  return i(l), `import { unstable_createBreakpoints as createBreakpoints, createTransitions } from '@mui/material/styles';

const theme = ${JSON.stringify(l, null, 2)};

theme.breakpoints = createBreakpoints(theme.breakpoints || {});
theme.transitions = createTransitions(theme.transitions || {});

export default theme;`;
}
function jf(n = {}, ...l) {
  const {
    breakpoints: i,
    mixins: o = {},
    spacing: s,
    palette: f = {},
    transitions: d = {},
    typography: h = {},
    shape: m,
    ...g
  } = n;
  if (n.vars && // The error should throw only for the root theme creation because user is not allowed to use a custom node `vars`.
  // `generateThemeVars` is the closest identifier for checking that the `options` is a result of `createTheme` with CSS variables so that user can create new theme for nested ThemeProvider.
  n.generateThemeVars === void 0)
    throw new Error(ml(20));
  const v = Rd(f), y = md(n);
  let C = It(y, {
    mixins: jC(y.breakpoints, o),
    palette: v,
    // Don't use [...shadows] until you've verified its transpiled code is not invoking the iterator protocol.
    shadows: GC.slice(),
    typography: lv(v, h),
    transitions: KC(d),
    zIndex: {
      ...ZC
    }
  });
  return C = It(C, g), C = l.reduce((R, T) => It(R, T), C), C.unstable_sxConfig = {
    ...ji,
    ...g == null ? void 0 : g.unstable_sxConfig
  }, C.unstable_sx = function(T) {
    return Ha({
      sx: T,
      theme: this
    });
  }, C.toRuntimeSource = rv, C;
}
function Hf(n) {
  let l;
  return n < 1 ? l = 5.11916 * n ** 2 : l = 4.5 * Math.log(n + 1) + 2, Math.round(l * 10) / 1e3;
}
const WC = [...Array(25)].map((n, l) => {
  if (l === 0)
    return "none";
  const i = Hf(l);
  return `linear-gradient(rgba(255 255 255 / ${i}), rgba(255 255 255 / ${i}))`;
});
function iv(n) {
  return {
    inputPlaceholder: n === "dark" ? 0.5 : 0.42,
    inputUnderline: n === "dark" ? 0.7 : 0.42,
    switchTrackDisabled: n === "dark" ? 0.2 : 0.12,
    switchTrack: n === "dark" ? 0.3 : 0.38
  };
}
function ov(n) {
  return n === "dark" ? WC : [];
}
function FC(n) {
  const {
    palette: l = {
      mode: "light"
    },
    // need to cast to avoid module augmentation test
    opacity: i,
    overlays: o,
    ...s
  } = n, f = Rd(l);
  return {
    palette: f,
    opacity: {
      ...iv(f.mode),
      ...i
    },
    overlays: o || ov(f.mode),
    ...s
  };
}
function IC(n) {
  var l;
  return !!n[0].match(/(cssVarPrefix|colorSchemeSelector|modularCssLayers|rootSelector|typography|mixins|breakpoints|direction|transitions)/) || !!n[0].match(/sxConfig$/) || // ends with sxConfig
  n[0] === "palette" && !!((l = n[1]) != null && l.match(/(mode|contrastThreshold|tonalOffset)/));
}
const PC = (n) => [...[...Array(25)].map((l, i) => `--${n ? `${n}-` : ""}overlays-${i}`), `--${n ? `${n}-` : ""}palette-AppBar-darkBg`, `--${n ? `${n}-` : ""}palette-AppBar-darkColor`], eT = (n) => (l, i) => {
  const o = n.rootSelector || ":root", s = n.colorSchemeSelector;
  let f = s;
  if (s === "class" && (f = ".%s"), s === "data" && (f = "[data-%s]"), s != null && s.startsWith("data-") && !s.includes("%s") && (f = `[${s}="%s"]`), n.defaultColorScheme === l) {
    if (l === "dark") {
      const d = {};
      return PC(n.cssVarPrefix).forEach((h) => {
        d[h] = i[h], delete i[h];
      }), f === "media" ? {
        [o]: i,
        "@media (prefers-color-scheme: dark)": {
          [o]: d
        }
      } : f ? {
        [f.replace("%s", l)]: d,
        [`${o}, ${f.replace("%s", l)}`]: i
      } : {
        [o]: {
          ...i,
          ...d
        }
      };
    }
    if (f && f !== "media")
      return `${o}, ${f.replace("%s", String(l))}`;
  } else if (l) {
    if (f === "media")
      return {
        [`@media (prefers-color-scheme: ${String(l)})`]: {
          [o]: i
        }
      };
    if (f)
      return f.replace("%s", String(l));
  }
  return o;
};
function tT(n, l) {
  l.forEach((i) => {
    n[i] || (n[i] = {});
  });
}
function X(n, l, i) {
  !n[l] && i && (n[l] = i);
}
function vi(n) {
  return typeof n != "string" || !n.startsWith("hsl") ? n : K0(n);
}
function la(n, l) {
  `${l}Channel` in n || (n[`${l}Channel`] = yi(vi(n[l])));
}
function nT(n) {
  return typeof n == "number" ? `${n}px` : typeof n == "string" || typeof n == "function" || Array.isArray(n) ? n : "8px";
}
const zn = (n) => {
  try {
    return n();
  } catch {
  }
}, aT = (n = "mui") => TC(n);
function Ef(n, l, i, o) {
  if (!l)
    return;
  l = l === !0 ? {} : l;
  const s = o === "dark" ? "dark" : "light";
  if (!i) {
    n[o] = FC({
      ...l,
      palette: {
        mode: s,
        ...l == null ? void 0 : l.palette
      }
    });
    return;
  }
  const {
    palette: f,
    ...d
  } = jf({
    ...i,
    palette: {
      mode: s,
      ...l == null ? void 0 : l.palette
    }
  });
  return n[o] = {
    ...l,
    palette: f,
    opacity: {
      ...iv(s),
      ...l == null ? void 0 : l.opacity
    },
    overlays: (l == null ? void 0 : l.overlays) || ov(s)
  }, d;
}
function lT(n = {}, ...l) {
  const {
    colorSchemes: i = {
      light: !0
    },
    defaultColorScheme: o,
    disableCssColorScheme: s = !1,
    cssVarPrefix: f = "mui",
    shouldSkipGeneratingVar: d = IC,
    colorSchemeSelector: h = i.light && i.dark ? "media" : void 0,
    rootSelector: m = ":root",
    ...g
  } = n, v = Object.keys(i)[0], y = o || (i.light && v !== "light" ? "light" : v), C = aT(f), {
    [y]: R,
    light: T,
    dark: E,
    ...M
  } = i, _ = {
    ...M
  };
  let H = R;
  if ((y === "dark" && !("dark" in i) || y === "light" && !("light" in i)) && (H = !0), !H)
    throw new Error(ml(21, y));
  const D = Ef(_, H, g, y);
  T && !_.light && Ef(_, T, void 0, "light"), E && !_.dark && Ef(_, E, void 0, "dark");
  let U = {
    defaultColorScheme: y,
    ...D,
    cssVarPrefix: f,
    colorSchemeSelector: h,
    rootSelector: m,
    getCssVar: C,
    colorSchemes: _,
    font: {
      ...LC(D.typography),
      ...D.font
    },
    spacing: nT(g.spacing)
  };
  Object.keys(U.colorSchemes).forEach((I) => {
    const S = U.colorSchemes[I].palette, Q = (ee) => {
      const le = ee.split("-"), ie = le[1], ne = le[2];
      return C(ee, S[ie][ne]);
    };
    if (S.mode === "light" && (X(S.common, "background", "#fff"), X(S.common, "onBackground", "#000")), S.mode === "dark" && (X(S.common, "background", "#000"), X(S.common, "onBackground", "#fff")), tT(S, ["Alert", "AppBar", "Avatar", "Button", "Chip", "FilledInput", "LinearProgress", "Skeleton", "Slider", "SnackbarContent", "SpeedDialAction", "StepConnector", "StepContent", "Switch", "TableCell", "Tooltip"]), S.mode === "light") {
      X(S.Alert, "errorColor", Ye(S.error.light, 0.6)), X(S.Alert, "infoColor", Ye(S.info.light, 0.6)), X(S.Alert, "successColor", Ye(S.success.light, 0.6)), X(S.Alert, "warningColor", Ye(S.warning.light, 0.6)), X(S.Alert, "errorFilledBg", Q("palette-error-main")), X(S.Alert, "infoFilledBg", Q("palette-info-main")), X(S.Alert, "successFilledBg", Q("palette-success-main")), X(S.Alert, "warningFilledBg", Q("palette-warning-main")), X(S.Alert, "errorFilledColor", zn(() => S.getContrastText(S.error.main))), X(S.Alert, "infoFilledColor", zn(() => S.getContrastText(S.info.main))), X(S.Alert, "successFilledColor", zn(() => S.getContrastText(S.success.main))), X(S.Alert, "warningFilledColor", zn(() => S.getContrastText(S.warning.main))), X(S.Alert, "errorStandardBg", Ge(S.error.light, 0.9)), X(S.Alert, "infoStandardBg", Ge(S.info.light, 0.9)), X(S.Alert, "successStandardBg", Ge(S.success.light, 0.9)), X(S.Alert, "warningStandardBg", Ge(S.warning.light, 0.9)), X(S.Alert, "errorIconColor", Q("palette-error-main")), X(S.Alert, "infoIconColor", Q("palette-info-main")), X(S.Alert, "successIconColor", Q("palette-success-main")), X(S.Alert, "warningIconColor", Q("palette-warning-main")), X(S.AppBar, "defaultBg", Q("palette-grey-100")), X(S.Avatar, "defaultBg", Q("palette-grey-400")), X(S.Button, "inheritContainedBg", Q("palette-grey-300")), X(S.Button, "inheritContainedHoverBg", Q("palette-grey-A100")), X(S.Chip, "defaultBorder", Q("palette-grey-400")), X(S.Chip, "defaultAvatarColor", Q("palette-grey-700")), X(S.Chip, "defaultIconColor", Q("palette-grey-700")), X(S.FilledInput, "bg", "rgba(0, 0, 0, 0.06)"), X(S.FilledInput, "hoverBg", "rgba(0, 0, 0, 0.09)"), X(S.FilledInput, "disabledBg", "rgba(0, 0, 0, 0.12)"), X(S.LinearProgress, "primaryBg", Ge(S.primary.main, 0.62)), X(S.LinearProgress, "secondaryBg", Ge(S.secondary.main, 0.62)), X(S.LinearProgress, "errorBg", Ge(S.error.main, 0.62)), X(S.LinearProgress, "infoBg", Ge(S.info.main, 0.62)), X(S.LinearProgress, "successBg", Ge(S.success.main, 0.62)), X(S.LinearProgress, "warningBg", Ge(S.warning.main, 0.62)), X(S.Skeleton, "bg", `rgba(${Q("palette-text-primaryChannel")} / 0.11)`), X(S.Slider, "primaryTrack", Ge(S.primary.main, 0.62)), X(S.Slider, "secondaryTrack", Ge(S.secondary.main, 0.62)), X(S.Slider, "errorTrack", Ge(S.error.main, 0.62)), X(S.Slider, "infoTrack", Ge(S.info.main, 0.62)), X(S.Slider, "successTrack", Ge(S.success.main, 0.62)), X(S.Slider, "warningTrack", Ge(S.warning.main, 0.62));
      const ee = su(S.background.default, 0.8);
      X(S.SnackbarContent, "bg", ee), X(S.SnackbarContent, "color", zn(() => S.getContrastText(ee))), X(S.SpeedDialAction, "fabHoverBg", su(S.background.paper, 0.15)), X(S.StepConnector, "border", Q("palette-grey-400")), X(S.StepContent, "border", Q("palette-grey-400")), X(S.Switch, "defaultColor", Q("palette-common-white")), X(S.Switch, "defaultDisabledColor", Q("palette-grey-100")), X(S.Switch, "primaryDisabledColor", Ge(S.primary.main, 0.62)), X(S.Switch, "secondaryDisabledColor", Ge(S.secondary.main, 0.62)), X(S.Switch, "errorDisabledColor", Ge(S.error.main, 0.62)), X(S.Switch, "infoDisabledColor", Ge(S.info.main, 0.62)), X(S.Switch, "successDisabledColor", Ge(S.success.main, 0.62)), X(S.Switch, "warningDisabledColor", Ge(S.warning.main, 0.62)), X(S.TableCell, "border", Ge(uu(S.divider, 1), 0.88)), X(S.Tooltip, "bg", uu(S.grey[700], 0.92));
    }
    if (S.mode === "dark") {
      X(S.Alert, "errorColor", Ge(S.error.light, 0.6)), X(S.Alert, "infoColor", Ge(S.info.light, 0.6)), X(S.Alert, "successColor", Ge(S.success.light, 0.6)), X(S.Alert, "warningColor", Ge(S.warning.light, 0.6)), X(S.Alert, "errorFilledBg", Q("palette-error-dark")), X(S.Alert, "infoFilledBg", Q("palette-info-dark")), X(S.Alert, "successFilledBg", Q("palette-success-dark")), X(S.Alert, "warningFilledBg", Q("palette-warning-dark")), X(S.Alert, "errorFilledColor", zn(() => S.getContrastText(S.error.dark))), X(S.Alert, "infoFilledColor", zn(() => S.getContrastText(S.info.dark))), X(S.Alert, "successFilledColor", zn(() => S.getContrastText(S.success.dark))), X(S.Alert, "warningFilledColor", zn(() => S.getContrastText(S.warning.dark))), X(S.Alert, "errorStandardBg", Ye(S.error.light, 0.9)), X(S.Alert, "infoStandardBg", Ye(S.info.light, 0.9)), X(S.Alert, "successStandardBg", Ye(S.success.light, 0.9)), X(S.Alert, "warningStandardBg", Ye(S.warning.light, 0.9)), X(S.Alert, "errorIconColor", Q("palette-error-main")), X(S.Alert, "infoIconColor", Q("palette-info-main")), X(S.Alert, "successIconColor", Q("palette-success-main")), X(S.Alert, "warningIconColor", Q("palette-warning-main")), X(S.AppBar, "defaultBg", Q("palette-grey-900")), X(S.AppBar, "darkBg", Q("palette-background-paper")), X(S.AppBar, "darkColor", Q("palette-text-primary")), X(S.Avatar, "defaultBg", Q("palette-grey-600")), X(S.Button, "inheritContainedBg", Q("palette-grey-800")), X(S.Button, "inheritContainedHoverBg", Q("palette-grey-700")), X(S.Chip, "defaultBorder", Q("palette-grey-700")), X(S.Chip, "defaultAvatarColor", Q("palette-grey-300")), X(S.Chip, "defaultIconColor", Q("palette-grey-300")), X(S.FilledInput, "bg", "rgba(255, 255, 255, 0.09)"), X(S.FilledInput, "hoverBg", "rgba(255, 255, 255, 0.13)"), X(S.FilledInput, "disabledBg", "rgba(255, 255, 255, 0.12)"), X(S.LinearProgress, "primaryBg", Ye(S.primary.main, 0.5)), X(S.LinearProgress, "secondaryBg", Ye(S.secondary.main, 0.5)), X(S.LinearProgress, "errorBg", Ye(S.error.main, 0.5)), X(S.LinearProgress, "infoBg", Ye(S.info.main, 0.5)), X(S.LinearProgress, "successBg", Ye(S.success.main, 0.5)), X(S.LinearProgress, "warningBg", Ye(S.warning.main, 0.5)), X(S.Skeleton, "bg", `rgba(${Q("palette-text-primaryChannel")} / 0.13)`), X(S.Slider, "primaryTrack", Ye(S.primary.main, 0.5)), X(S.Slider, "secondaryTrack", Ye(S.secondary.main, 0.5)), X(S.Slider, "errorTrack", Ye(S.error.main, 0.5)), X(S.Slider, "infoTrack", Ye(S.info.main, 0.5)), X(S.Slider, "successTrack", Ye(S.success.main, 0.5)), X(S.Slider, "warningTrack", Ye(S.warning.main, 0.5));
      const ee = su(S.background.default, 0.98);
      X(S.SnackbarContent, "bg", ee), X(S.SnackbarContent, "color", zn(() => S.getContrastText(ee))), X(S.SpeedDialAction, "fabHoverBg", su(S.background.paper, 0.15)), X(S.StepConnector, "border", Q("palette-grey-600")), X(S.StepContent, "border", Q("palette-grey-600")), X(S.Switch, "defaultColor", Q("palette-grey-300")), X(S.Switch, "defaultDisabledColor", Q("palette-grey-600")), X(S.Switch, "primaryDisabledColor", Ye(S.primary.main, 0.55)), X(S.Switch, "secondaryDisabledColor", Ye(S.secondary.main, 0.55)), X(S.Switch, "errorDisabledColor", Ye(S.error.main, 0.55)), X(S.Switch, "infoDisabledColor", Ye(S.info.main, 0.55)), X(S.Switch, "successDisabledColor", Ye(S.success.main, 0.55)), X(S.Switch, "warningDisabledColor", Ye(S.warning.main, 0.55)), X(S.TableCell, "border", Ye(uu(S.divider, 1), 0.68)), X(S.Tooltip, "bg", uu(S.grey[700], 0.92));
    }
    la(S.background, "default"), la(S.background, "paper"), la(S.common, "background"), la(S.common, "onBackground"), la(S, "divider"), Object.keys(S).forEach((ee) => {
      const le = S[ee];
      ee !== "tonalOffset" && le && typeof le == "object" && (le.main && X(S[ee], "mainChannel", yi(vi(le.main))), le.light && X(S[ee], "lightChannel", yi(vi(le.light))), le.dark && X(S[ee], "darkChannel", yi(vi(le.dark))), le.contrastText && X(S[ee], "contrastTextChannel", yi(vi(le.contrastText))), ee === "text" && (la(S[ee], "primary"), la(S[ee], "secondary")), ee === "action" && (le.active && la(S[ee], "active"), le.selected && la(S[ee], "selected")));
    });
  }), U = l.reduce((I, S) => It(I, S), U);
  const z = {
    prefix: f,
    disableCssColorScheme: s,
    shouldSkipGeneratingVar: d,
    getSelector: eT(U)
  }, {
    vars: Y,
    generateThemeVars: $,
    generateStyleSheets: F
  } = OC(U, z);
  return U.vars = Y, Object.entries(U.colorSchemes[U.defaultColorScheme]).forEach(([I, S]) => {
    U[I] = S;
  }), U.generateThemeVars = $, U.generateStyleSheets = F, U.generateSpacing = function() {
    return pd(g.spacing, dd(this));
  }, U.getColorSchemeSelector = MC(h), U.spacing = U.generateSpacing(), U.shouldSkipGeneratingVar = d, U.unstable_sxConfig = {
    ...ji,
    ...g == null ? void 0 : g.unstable_sxConfig
  }, U.unstable_sx = function(S) {
    return Ha({
      sx: S,
      theme: this
    });
  }, U.toRuntimeSource = rv, U;
}
function Cy(n, l, i) {
  n.colorSchemes && i && (n.colorSchemes[l] = {
    ...i !== !0 && i,
    palette: Rd({
      ...i === !0 ? {} : i.palette,
      mode: l
    })
    // cast type to skip module augmentation test
  });
}
function Mi(n = {}, ...l) {
  const {
    palette: i,
    cssVariables: o = !1,
    colorSchemes: s = i ? void 0 : {
      light: !0
    },
    defaultColorScheme: f = i == null ? void 0 : i.mode,
    ...d
  } = n, h = f || "light", m = s == null ? void 0 : s[h], g = {
    ...s,
    ...i ? {
      [h]: {
        ...typeof m != "boolean" && m,
        palette: i
      }
    } : void 0
  };
  if (o === !1) {
    if (!("colorSchemes" in n))
      return jf(n, ...l);
    let v = i;
    "palette" in n || g[h] && (g[h] !== !0 ? v = g[h].palette : h === "dark" && (v = {
      mode: "dark"
    }));
    const y = jf({
      ...n,
      palette: v
    }, ...l);
    return y.defaultColorScheme = h, y.colorSchemes = g, y.palette.mode === "light" && (y.colorSchemes.light = {
      ...g.light !== !0 && g.light,
      palette: y.palette
    }, Cy(y, "dark", g.dark)), y.palette.mode === "dark" && (y.colorSchemes.dark = {
      ...g.dark !== !0 && g.dark,
      palette: y.palette
    }, Cy(y, "light", g.light)), y;
  }
  return !i && !("light" in g) && h === "light" && (g.light = !0), lT({
    ...d,
    colorSchemes: g,
    defaultColorScheme: h,
    ...typeof o != "boolean" && o
  }, ...l);
}
const uv = Mi();
function Hi() {
  const n = gd(uv);
  return n[Un] || n;
}
function rT(n) {
  return n !== "ownerState" && n !== "theme" && n !== "sx" && n !== "as";
}
const Qu = (n) => rT(n) && n !== "classes", Ve = B2({
  themeId: Un,
  defaultTheme: uv,
  rootShouldForwardProp: Qu
});
function iT({
  theme: n,
  ...l
}) {
  const i = Un in n ? n[Un] : void 0;
  return /* @__PURE__ */ K.jsx(ev, {
    ...l,
    themeId: i ? Un : void 0,
    theme: i || n
  });
}
const cu = {
  colorSchemeStorageKey: "mui-color-scheme",
  defaultLightColorScheme: "light",
  defaultDarkColorScheme: "dark",
  modeStorageKey: "mui-mode"
}, {
  CssVarsProvider: oT
} = CC({
  themeId: Un,
  // @ts-ignore ignore module augmentation tests
  theme: () => Mi({
    cssVariables: !0
  }),
  colorSchemeStorageKey: cu.colorSchemeStorageKey,
  modeStorageKey: cu.modeStorageKey,
  defaultColorScheme: {
    light: cu.defaultLightColorScheme,
    dark: cu.defaultDarkColorScheme
  },
  resolveTheme: (n) => {
    const l = {
      ...n,
      typography: lv(n.palette, n.typography)
    };
    return l.unstable_sx = function(o) {
      return Ha({
        sx: o,
        theme: this
      });
    }, l;
  }
}), uT = oT;
function sT({
  theme: n,
  ...l
}) {
  const i = x.useMemo(() => {
    if (typeof n == "function")
      return n;
    const o = Un in n ? n[Un] : n;
    return "colorSchemes" in o ? null : "vars" in o ? n : {
      ...n,
      vars: null
    };
  }, [n]);
  return i ? /* @__PURE__ */ K.jsx(iT, {
    theme: i,
    ...l
  }) : /* @__PURE__ */ K.jsx(uT, {
    theme: n,
    ...l
  });
}
var Cf = { exports: {} }, gi = {}, Tf = { exports: {} }, Rf = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ty;
function cT() {
  return Ty || (Ty = 1, (function(n) {
    function l(N, W) {
      var P = N.length;
      N.push(W);
      e: for (; 0 < P; ) {
        var re = P - 1 >>> 1, me = N[re];
        if (0 < s(me, W))
          N[re] = W, N[P] = me, P = re;
        else break e;
      }
    }
    function i(N) {
      return N.length === 0 ? null : N[0];
    }
    function o(N) {
      if (N.length === 0) return null;
      var W = N[0], P = N.pop();
      if (P !== W) {
        N[0] = P;
        e: for (var re = 0, me = N.length, O = me >>> 1; re < O; ) {
          var G = 2 * (re + 1) - 1, te = N[G], ae = G + 1, fe = N[ae];
          if (0 > s(te, P))
            ae < me && 0 > s(fe, te) ? (N[re] = fe, N[ae] = P, re = ae) : (N[re] = te, N[G] = P, re = G);
          else if (ae < me && 0 > s(fe, P))
            N[re] = fe, N[ae] = P, re = ae;
          else break e;
        }
      }
      return W;
    }
    function s(N, W) {
      var P = N.sortIndex - W.sortIndex;
      return P !== 0 ? P : N.id - W.id;
    }
    if (n.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var f = performance;
      n.unstable_now = function() {
        return f.now();
      };
    } else {
      var d = Date, h = d.now();
      n.unstable_now = function() {
        return d.now() - h;
      };
    }
    var m = [], g = [], v = 1, y = null, C = 3, R = !1, T = !1, E = !1, M = !1, _ = typeof setTimeout == "function" ? setTimeout : null, H = typeof clearTimeout == "function" ? clearTimeout : null, D = typeof setImmediate < "u" ? setImmediate : null;
    function U(N) {
      for (var W = i(g); W !== null; ) {
        if (W.callback === null) o(g);
        else if (W.startTime <= N)
          o(g), W.sortIndex = W.expirationTime, l(m, W);
        else break;
        W = i(g);
      }
    }
    function z(N) {
      if (E = !1, U(N), !T)
        if (i(m) !== null)
          T = !0, Y || (Y = !0, ee());
        else {
          var W = i(g);
          W !== null && ne(z, W.startTime - N);
        }
    }
    var Y = !1, $ = -1, F = 5, I = -1;
    function S() {
      return M ? !0 : !(n.unstable_now() - I < F);
    }
    function Q() {
      if (M = !1, Y) {
        var N = n.unstable_now();
        I = N;
        var W = !0;
        try {
          e: {
            T = !1, E && (E = !1, H($), $ = -1), R = !0;
            var P = C;
            try {
              t: {
                for (U(N), y = i(m); y !== null && !(y.expirationTime > N && S()); ) {
                  var re = y.callback;
                  if (typeof re == "function") {
                    y.callback = null, C = y.priorityLevel;
                    var me = re(
                      y.expirationTime <= N
                    );
                    if (N = n.unstable_now(), typeof me == "function") {
                      y.callback = me, U(N), W = !0;
                      break t;
                    }
                    y === i(m) && o(m), U(N);
                  } else o(m);
                  y = i(m);
                }
                if (y !== null) W = !0;
                else {
                  var O = i(g);
                  O !== null && ne(
                    z,
                    O.startTime - N
                  ), W = !1;
                }
              }
              break e;
            } finally {
              y = null, C = P, R = !1;
            }
            W = void 0;
          }
        } finally {
          W ? ee() : Y = !1;
        }
      }
    }
    var ee;
    if (typeof D == "function")
      ee = function() {
        D(Q);
      };
    else if (typeof MessageChannel < "u") {
      var le = new MessageChannel(), ie = le.port2;
      le.port1.onmessage = Q, ee = function() {
        ie.postMessage(null);
      };
    } else
      ee = function() {
        _(Q, 0);
      };
    function ne(N, W) {
      $ = _(function() {
        N(n.unstable_now());
      }, W);
    }
    n.unstable_IdlePriority = 5, n.unstable_ImmediatePriority = 1, n.unstable_LowPriority = 4, n.unstable_NormalPriority = 3, n.unstable_Profiling = null, n.unstable_UserBlockingPriority = 2, n.unstable_cancelCallback = function(N) {
      N.callback = null;
    }, n.unstable_forceFrameRate = function(N) {
      0 > N || 125 < N ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : F = 0 < N ? Math.floor(1e3 / N) : 5;
    }, n.unstable_getCurrentPriorityLevel = function() {
      return C;
    }, n.unstable_next = function(N) {
      switch (C) {
        case 1:
        case 2:
        case 3:
          var W = 3;
          break;
        default:
          W = C;
      }
      var P = C;
      C = W;
      try {
        return N();
      } finally {
        C = P;
      }
    }, n.unstable_requestPaint = function() {
      M = !0;
    }, n.unstable_runWithPriority = function(N, W) {
      switch (N) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          N = 3;
      }
      var P = C;
      C = N;
      try {
        return W();
      } finally {
        C = P;
      }
    }, n.unstable_scheduleCallback = function(N, W, P) {
      var re = n.unstable_now();
      switch (typeof P == "object" && P !== null ? (P = P.delay, P = typeof P == "number" && 0 < P ? re + P : re) : P = re, N) {
        case 1:
          var me = -1;
          break;
        case 2:
          me = 250;
          break;
        case 5:
          me = 1073741823;
          break;
        case 4:
          me = 1e4;
          break;
        default:
          me = 5e3;
      }
      return me = P + me, N = {
        id: v++,
        callback: W,
        priorityLevel: N,
        startTime: P,
        expirationTime: me,
        sortIndex: -1
      }, P > re ? (N.sortIndex = P, l(g, N), i(m) === null && N === i(g) && (E ? (H($), $ = -1) : E = !0, ne(z, P - re))) : (N.sortIndex = me, l(m, N), T || R || (T = !0, Y || (Y = !0, ee()))), N;
    }, n.unstable_shouldYield = S, n.unstable_wrapCallback = function(N) {
      var W = C;
      return function() {
        var P = C;
        C = W;
        try {
          return N.apply(this, arguments);
        } finally {
          C = P;
        }
      };
    };
  })(Rf)), Rf;
}
var Ry;
function fT() {
  return Ry || (Ry = 1, Tf.exports = cT()), Tf.exports;
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ay;
function dT() {
  if (Ay) return gi;
  Ay = 1;
  var n = fT(), l = Kf(), i = y0();
  function o(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var a = 2; a < arguments.length; a++)
        t += "&args[]=" + encodeURIComponent(arguments[a]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function s(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function f(e) {
    var t = e, a = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do
        t = e, (t.flags & 4098) !== 0 && (a = t.return), e = t.return;
      while (e);
    }
    return t.tag === 3 ? a : null;
  }
  function d(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function h(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function m(e) {
    if (f(e) !== e)
      throw Error(o(188));
  }
  function g(e) {
    var t = e.alternate;
    if (!t) {
      if (t = f(e), t === null) throw Error(o(188));
      return t !== e ? null : e;
    }
    for (var a = e, r = t; ; ) {
      var u = a.return;
      if (u === null) break;
      var c = u.alternate;
      if (c === null) {
        if (r = u.return, r !== null) {
          a = r;
          continue;
        }
        break;
      }
      if (u.child === c.child) {
        for (c = u.child; c; ) {
          if (c === a) return m(u), e;
          if (c === r) return m(u), t;
          c = c.sibling;
        }
        throw Error(o(188));
      }
      if (a.return !== r.return) a = u, r = c;
      else {
        for (var p = !1, b = u.child; b; ) {
          if (b === a) {
            p = !0, a = u, r = c;
            break;
          }
          if (b === r) {
            p = !0, r = u, a = c;
            break;
          }
          b = b.sibling;
        }
        if (!p) {
          for (b = c.child; b; ) {
            if (b === a) {
              p = !0, a = c, r = u;
              break;
            }
            if (b === r) {
              p = !0, r = c, a = u;
              break;
            }
            b = b.sibling;
          }
          if (!p) throw Error(o(189));
        }
      }
      if (a.alternate !== r) throw Error(o(190));
    }
    if (a.tag !== 3) throw Error(o(188));
    return a.stateNode.current === a ? e : t;
  }
  function v(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = v(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var y = Object.assign, C = Symbol.for("react.element"), R = Symbol.for("react.transitional.element"), T = Symbol.for("react.portal"), E = Symbol.for("react.fragment"), M = Symbol.for("react.strict_mode"), _ = Symbol.for("react.profiler"), H = Symbol.for("react.consumer"), D = Symbol.for("react.context"), U = Symbol.for("react.forward_ref"), z = Symbol.for("react.suspense"), Y = Symbol.for("react.suspense_list"), $ = Symbol.for("react.memo"), F = Symbol.for("react.lazy"), I = Symbol.for("react.activity"), S = Symbol.for("react.memo_cache_sentinel"), Q = Symbol.iterator;
  function ee(e) {
    return e === null || typeof e != "object" ? null : (e = Q && e[Q] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var le = Symbol.for("react.client.reference");
  function ie(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === le ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case E:
        return "Fragment";
      case _:
        return "Profiler";
      case M:
        return "StrictMode";
      case z:
        return "Suspense";
      case Y:
        return "SuspenseList";
      case I:
        return "Activity";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case T:
          return "Portal";
        case D:
          return e.displayName || "Context";
        case H:
          return (e._context.displayName || "Context") + ".Consumer";
        case U:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case $:
          return t = e.displayName || null, t !== null ? t : ie(e.type) || "Memo";
        case F:
          t = e._payload, e = e._init;
          try {
            return ie(e(t));
          } catch {
          }
      }
    return null;
  }
  var ne = Array.isArray, N = l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, W = i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, P = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, re = [], me = -1;
  function O(e) {
    return { current: e };
  }
  function G(e) {
    0 > me || (e.current = re[me], re[me] = null, me--);
  }
  function te(e, t) {
    me++, re[me] = e.current, e.current = t;
  }
  var ae = O(null), fe = O(null), he = O(null), xe = O(null);
  function We(e, t) {
    switch (te(he, t), te(fe, e), te(ae, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Zm(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = Zm(t), e = Jm(t, e);
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    G(ae), te(ae, e);
  }
  function $e() {
    G(ae), G(fe), G(he);
  }
  function vn(e) {
    e.memoizedState !== null && te(xe, e);
    var t = ae.current, a = Jm(t, e.type);
    t !== a && (te(fe, e), te(ae, a));
  }
  function ht(e) {
    fe.current === e && (G(ae), G(fe)), xe.current === e && (G(xe), oi._currentValue = P);
  }
  var Ht, Ya;
  function zt(e) {
    if (Ht === void 0)
      try {
        throw Error();
      } catch (a) {
        var t = a.stack.trim().match(/\n( *(at )?)/);
        Ht = t && t[1] || "", Ya = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Ht + e + Ya;
  }
  var Ga = !1;
  function sa(e, t) {
    if (!e || Ga) return "";
    Ga = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var r = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var J = function() {
                throw Error();
              };
              if (Object.defineProperty(J.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(J, []);
                } catch (q) {
                  var j = q;
                }
                Reflect.construct(e, [], J);
              } else {
                try {
                  J.call();
                } catch (q) {
                  j = q;
                }
                e.call(J.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (q) {
                j = q;
              }
              (J = e()) && typeof J.catch == "function" && J.catch(function() {
              });
            }
          } catch (q) {
            if (q && j && typeof q.stack == "string")
              return [q.stack, j.stack];
          }
          return [null, null];
        }
      };
      r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var u = Object.getOwnPropertyDescriptor(
        r.DetermineComponentFrameRoot,
        "name"
      );
      u && u.configurable && Object.defineProperty(
        r.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var c = r.DetermineComponentFrameRoot(), p = c[0], b = c[1];
      if (p && b) {
        var A = p.split(`
`), L = b.split(`
`);
        for (u = r = 0; r < A.length && !A[r].includes("DetermineComponentFrameRoot"); )
          r++;
        for (; u < L.length && !L[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (r === A.length || u === L.length)
          for (r = A.length - 1, u = L.length - 1; 1 <= r && 0 <= u && A[r] !== L[u]; )
            u--;
        for (; 1 <= r && 0 <= u; r--, u--)
          if (A[r] !== L[u]) {
            if (r !== 1 || u !== 1)
              do
                if (r--, u--, 0 > u || A[r] !== L[u]) {
                  var V = `
` + A[r].replace(" at new ", " at ");
                  return e.displayName && V.includes("<anonymous>") && (V = V.replace("<anonymous>", e.displayName)), V;
                }
              while (1 <= r && 0 <= u);
            break;
          }
      }
    } finally {
      Ga = !1, Error.prepareStackTrace = a;
    }
    return (a = e ? e.displayName || e.name : "") ? zt(a) : "";
  }
  function Tn(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return zt(e.type);
      case 16:
        return zt("Lazy");
      case 13:
        return e.child !== t && t !== null ? zt("Suspense Fallback") : zt("Suspense");
      case 19:
        return zt("SuspenseList");
      case 0:
      case 15:
        return sa(e.type, !1);
      case 11:
        return sa(e.type.render, !1);
      case 1:
        return sa(e.type, !0);
      case 31:
        return zt("Activity");
      default:
        return "";
    }
  }
  function tt(e) {
    try {
      var t = "", a = null;
      do
        t += Tn(e, a), a = e, e = e.return;
      while (e);
      return t;
    } catch (r) {
      return `
Error generating stack: ` + r.message + `
` + r.stack;
    }
  }
  var bn = Object.prototype.hasOwnProperty, tn = n.unstable_scheduleCallback, Va = n.unstable_cancelCallback, ge = n.unstable_shouldYield, $i = n.unstable_requestPaint, xt = n.unstable_now, qi = n.unstable_getCurrentPriorityLevel, vr = n.unstable_ImmediatePriority, br = n.unstable_UserBlockingPriority, rt = n.unstable_NormalPriority, Et = n.unstable_LowPriority, Ct = n.unstable_IdlePriority, Xa = n.log, $t = n.unstable_setDisableYieldValue, At = null, qt = null;
  function ca(e) {
    if (typeof Xa == "function" && $t(e), qt && typeof qt.setStrictMode == "function")
      try {
        qt.setStrictMode(At, e);
      } catch {
      }
  }
  var Yt = Math.clz32 ? Math.clz32 : vv, gv = Math.log, yv = Math.LN2;
  function vv(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (gv(e) / yv | 0) | 0;
  }
  var Yi = 256, Gi = 262144, Vi = 4194304;
  function Qa(e) {
    var t = e & 42;
    if (t !== 0) return t;
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return e & 261888;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return e;
    }
  }
  function Xi(e, t, a) {
    var r = e.pendingLanes;
    if (r === 0) return 0;
    var u = 0, c = e.suspendedLanes, p = e.pingedLanes;
    e = e.warmLanes;
    var b = r & 134217727;
    return b !== 0 ? (r = b & ~c, r !== 0 ? u = Qa(r) : (p &= b, p !== 0 ? u = Qa(p) : a || (a = b & ~e, a !== 0 && (u = Qa(a))))) : (b = r & ~c, b !== 0 ? u = Qa(b) : p !== 0 ? u = Qa(p) : a || (a = r & ~e, a !== 0 && (u = Qa(a)))), u === 0 ? 0 : t !== 0 && t !== u && (t & c) === 0 && (c = u & -u, a = t & -t, c >= a || c === 32 && (a & 4194048) !== 0) ? t : u;
  }
  function Sr(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function bv(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function zd() {
    var e = Vi;
    return Vi <<= 1, (Vi & 62914560) === 0 && (Vi = 4194304), e;
  }
  function Zu(e) {
    for (var t = [], a = 0; 31 > a; a++) t.push(e);
    return t;
  }
  function xr(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Sv(e, t, a, r, u, c) {
    var p = e.pendingLanes;
    e.pendingLanes = a, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= a, e.entangledLanes &= a, e.errorRecoveryDisabledLanes &= a, e.shellSuspendCounter = 0;
    var b = e.entanglements, A = e.expirationTimes, L = e.hiddenUpdates;
    for (a = p & ~a; 0 < a; ) {
      var V = 31 - Yt(a), J = 1 << V;
      b[V] = 0, A[V] = -1;
      var j = L[V];
      if (j !== null)
        for (L[V] = null, V = 0; V < j.length; V++) {
          var q = j[V];
          q !== null && (q.lane &= -536870913);
        }
      a &= ~J;
    }
    r !== 0 && wd(e, r, 0), c !== 0 && u === 0 && e.tag !== 0 && (e.suspendedLanes |= c & ~(p & ~t));
  }
  function wd(e, t, a) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var r = 31 - Yt(t);
    e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 1073741824 | a & 261930;
  }
  function _d(e, t) {
    var a = e.entangledLanes |= t;
    for (e = e.entanglements; a; ) {
      var r = 31 - Yt(a), u = 1 << r;
      u & t | e[r] & t && (e[r] |= t), a &= ~u;
    }
  }
  function Dd(e, t) {
    var a = t & -t;
    return a = (a & 42) !== 0 ? 1 : Ju(a), (a & (e.suspendedLanes | t)) !== 0 ? 0 : a;
  }
  function Ju(e) {
    switch (e) {
      case 2:
        e = 1;
        break;
      case 8:
        e = 4;
        break;
      case 32:
        e = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        e = 128;
        break;
      case 268435456:
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function Wu(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Nd() {
    var e = W.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : vg(e.type));
  }
  function Bd(e, t) {
    var a = W.p;
    try {
      return W.p = e, t();
    } finally {
      W.p = a;
    }
  }
  var fa = Math.random().toString(36).slice(2), mt = "__reactFiber$" + fa, wt = "__reactProps$" + fa, vl = "__reactContainer$" + fa, Fu = "__reactEvents$" + fa, xv = "__reactListeners$" + fa, Ev = "__reactHandles$" + fa, Ud = "__reactResources$" + fa, Er = "__reactMarker$" + fa;
  function Iu(e) {
    delete e[mt], delete e[wt], delete e[Fu], delete e[xv], delete e[Ev];
  }
  function bl(e) {
    var t = e[mt];
    if (t) return t;
    for (var a = e.parentNode; a; ) {
      if (t = a[vl] || a[mt]) {
        if (a = t.alternate, t.child !== null || a !== null && a.child !== null)
          for (e = ng(e); e !== null; ) {
            if (a = e[mt]) return a;
            e = ng(e);
          }
        return t;
      }
      e = a, a = e.parentNode;
    }
    return null;
  }
  function Sl(e) {
    if (e = e[mt] || e[vl]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function Cr(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(o(33));
  }
  function xl(e) {
    var t = e[Ud];
    return t || (t = e[Ud] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function dt(e) {
    e[Er] = !0;
  }
  var kd = /* @__PURE__ */ new Set(), Ld = {};
  function Ka(e, t) {
    El(e, t), El(e + "Capture", t);
  }
  function El(e, t) {
    for (Ld[e] = t, e = 0; e < t.length; e++)
      kd.add(t[e]);
  }
  var Cv = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), jd = {}, Hd = {};
  function Tv(e) {
    return bn.call(Hd, e) ? !0 : bn.call(jd, e) ? !1 : Cv.test(e) ? Hd[e] = !0 : (jd[e] = !0, !1);
  }
  function Qi(e, t, a) {
    if (Tv(t))
      if (a === null) e.removeAttribute(t);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var r = t.toLowerCase().slice(0, 5);
            if (r !== "data-" && r !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, "" + a);
      }
  }
  function Ki(e, t, a) {
    if (a === null) e.removeAttribute(t);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, "" + a);
    }
  }
  function $n(e, t, a, r) {
    if (r === null) e.removeAttribute(a);
    else {
      switch (typeof r) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(a);
          return;
      }
      e.setAttributeNS(t, a, "" + r);
    }
  }
  function nn(e) {
    switch (typeof e) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function $d(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Rv(e, t, a) {
    var r = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof r < "u" && typeof r.get == "function" && typeof r.set == "function") {
      var u = r.get, c = r.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return u.call(this);
        },
        set: function(p) {
          a = "" + p, c.call(this, p);
        }
      }), Object.defineProperty(e, t, {
        enumerable: r.enumerable
      }), {
        getValue: function() {
          return a;
        },
        setValue: function(p) {
          a = "" + p;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function Pu(e) {
    if (!e._valueTracker) {
      var t = $d(e) ? "checked" : "value";
      e._valueTracker = Rv(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function qd(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var a = t.getValue(), r = "";
    return e && (r = $d(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== a ? (t.setValue(e), !0) : !1;
  }
  function Zi(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  var Av = /[\n"\\]/g;
  function an(e) {
    return e.replace(
      Av,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function es(e, t, a, r, u, c, p, b) {
    e.name = "", p != null && typeof p != "function" && typeof p != "symbol" && typeof p != "boolean" ? e.type = p : e.removeAttribute("type"), t != null ? p === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + nn(t)) : e.value !== "" + nn(t) && (e.value = "" + nn(t)) : p !== "submit" && p !== "reset" || e.removeAttribute("value"), t != null ? ts(e, p, nn(t)) : a != null ? ts(e, p, nn(a)) : r != null && e.removeAttribute("value"), u == null && c != null && (e.defaultChecked = !!c), u != null && (e.checked = u && typeof u != "function" && typeof u != "symbol"), b != null && typeof b != "function" && typeof b != "symbol" && typeof b != "boolean" ? e.name = "" + nn(b) : e.removeAttribute("name");
  }
  function Yd(e, t, a, r, u, c, p, b) {
    if (c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (e.type = c), t != null || a != null) {
      if (!(c !== "submit" && c !== "reset" || t != null)) {
        Pu(e);
        return;
      }
      a = a != null ? "" + nn(a) : "", t = t != null ? "" + nn(t) : a, b || t === e.value || (e.value = t), e.defaultValue = t;
    }
    r = r ?? u, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = b ? e.checked : !!r, e.defaultChecked = !!r, p != null && typeof p != "function" && typeof p != "symbol" && typeof p != "boolean" && (e.name = p), Pu(e);
  }
  function ts(e, t, a) {
    t === "number" && Zi(e.ownerDocument) === e || e.defaultValue === "" + a || (e.defaultValue = "" + a);
  }
  function Cl(e, t, a, r) {
    if (e = e.options, t) {
      t = {};
      for (var u = 0; u < a.length; u++)
        t["$" + a[u]] = !0;
      for (a = 0; a < e.length; a++)
        u = t.hasOwnProperty("$" + e[a].value), e[a].selected !== u && (e[a].selected = u), u && r && (e[a].defaultSelected = !0);
    } else {
      for (a = "" + nn(a), t = null, u = 0; u < e.length; u++) {
        if (e[u].value === a) {
          e[u].selected = !0, r && (e[u].defaultSelected = !0);
          return;
        }
        t !== null || e[u].disabled || (t = e[u]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Gd(e, t, a) {
    if (t != null && (t = "" + nn(t), t !== e.value && (e.value = t), a == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = a != null ? "" + nn(a) : "";
  }
  function Vd(e, t, a, r) {
    if (t == null) {
      if (r != null) {
        if (a != null) throw Error(o(92));
        if (ne(r)) {
          if (1 < r.length) throw Error(o(93));
          r = r[0];
        }
        a = r;
      }
      a == null && (a = ""), t = a;
    }
    a = nn(t), e.defaultValue = a, r = e.textContent, r === a && r !== "" && r !== null && (e.value = r), Pu(e);
  }
  function Tl(e, t) {
    if (t) {
      var a = e.firstChild;
      if (a && a === e.lastChild && a.nodeType === 3) {
        a.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Ov = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Xd(e, t, a) {
    var r = t.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, a) : typeof a != "number" || a === 0 || Ov.has(t) ? t === "float" ? e.cssFloat = a : e[t] = ("" + a).trim() : e[t] = a + "px";
  }
  function Qd(e, t, a) {
    if (t != null && typeof t != "object")
      throw Error(o(62));
    if (e = e.style, a != null) {
      for (var r in a)
        !a.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "");
      for (var u in t)
        r = t[u], t.hasOwnProperty(u) && a[u] !== r && Xd(e, u, r);
    } else
      for (var c in t)
        t.hasOwnProperty(c) && Xd(e, c, t[c]);
  }
  function ns(e) {
    if (e.indexOf("-") === -1) return !1;
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Mv = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), zv = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Ji(e) {
    return zv.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function qn() {
  }
  var as = null;
  function ls(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Rl = null, Al = null;
  function Kd(e) {
    var t = Sl(e);
    if (t && (e = t.stateNode)) {
      var a = e[wt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (es(
            e,
            a.value,
            a.defaultValue,
            a.defaultValue,
            a.checked,
            a.defaultChecked,
            a.type,
            a.name
          ), t = a.name, a.type === "radio" && t != null) {
            for (a = e; a.parentNode; ) a = a.parentNode;
            for (a = a.querySelectorAll(
              'input[name="' + an(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < a.length; t++) {
              var r = a[t];
              if (r !== e && r.form === e.form) {
                var u = r[wt] || null;
                if (!u) throw Error(o(90));
                es(
                  r,
                  u.value,
                  u.defaultValue,
                  u.defaultValue,
                  u.checked,
                  u.defaultChecked,
                  u.type,
                  u.name
                );
              }
            }
            for (t = 0; t < a.length; t++)
              r = a[t], r.form === e.form && qd(r);
          }
          break e;
        case "textarea":
          Gd(e, a.value, a.defaultValue);
          break e;
        case "select":
          t = a.value, t != null && Cl(e, !!a.multiple, t, !1);
      }
    }
  }
  var rs = !1;
  function Zd(e, t, a) {
    if (rs) return e(t, a);
    rs = !0;
    try {
      var r = e(t);
      return r;
    } finally {
      if (rs = !1, (Rl !== null || Al !== null) && (Lo(), Rl && (t = Rl, e = Al, Al = Rl = null, Kd(t), e)))
        for (t = 0; t < e.length; t++) Kd(e[t]);
    }
  }
  function Tr(e, t) {
    var a = e.stateNode;
    if (a === null) return null;
    var r = a[wt] || null;
    if (r === null) return null;
    a = r[t];
    e: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (a && typeof a != "function")
      throw Error(
        o(231, t, typeof a)
      );
    return a;
  }
  var Yn = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), is = !1;
  if (Yn)
    try {
      var Rr = {};
      Object.defineProperty(Rr, "passive", {
        get: function() {
          is = !0;
        }
      }), window.addEventListener("test", Rr, Rr), window.removeEventListener("test", Rr, Rr);
    } catch {
      is = !1;
    }
  var da = null, os = null, Wi = null;
  function Jd() {
    if (Wi) return Wi;
    var e, t = os, a = t.length, r, u = "value" in da ? da.value : da.textContent, c = u.length;
    for (e = 0; e < a && t[e] === u[e]; e++) ;
    var p = a - e;
    for (r = 1; r <= p && t[a - r] === u[c - r]; r++) ;
    return Wi = u.slice(e, 1 < r ? 1 - r : void 0);
  }
  function Fi(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Ii() {
    return !0;
  }
  function Wd() {
    return !1;
  }
  function _t(e) {
    function t(a, r, u, c, p) {
      this._reactName = a, this._targetInst = u, this.type = r, this.nativeEvent = c, this.target = p, this.currentTarget = null;
      for (var b in e)
        e.hasOwnProperty(b) && (a = e[b], this[b] = a ? a(c) : c[b]);
      return this.isDefaultPrevented = (c.defaultPrevented != null ? c.defaultPrevented : c.returnValue === !1) ? Ii : Wd, this.isPropagationStopped = Wd, this;
    }
    return y(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var a = this.nativeEvent;
        a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = Ii);
      },
      stopPropagation: function() {
        var a = this.nativeEvent;
        a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = Ii);
      },
      persist: function() {
      },
      isPersistent: Ii
    }), t;
  }
  var Za = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Pi = _t(Za), Ar = y({}, Za, { view: 0, detail: 0 }), wv = _t(Ar), us, ss, Or, eo = y({}, Ar, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: fs,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Or && (Or && e.type === "mousemove" ? (us = e.screenX - Or.screenX, ss = e.screenY - Or.screenY) : ss = us = 0, Or = e), us);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : ss;
    }
  }), Fd = _t(eo), _v = y({}, eo, { dataTransfer: 0 }), Dv = _t(_v), Nv = y({}, Ar, { relatedTarget: 0 }), cs = _t(Nv), Bv = y({}, Za, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Uv = _t(Bv), kv = y({}, Za, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), Lv = _t(kv), jv = y({}, Za, { data: 0 }), Id = _t(jv), Hv = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, $v = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, qv = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Yv(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = qv[e]) ? !!t[e] : !1;
  }
  function fs() {
    return Yv;
  }
  var Gv = y({}, Ar, {
    key: function(e) {
      if (e.key) {
        var t = Hv[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = Fi(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? $v[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: fs,
    charCode: function(e) {
      return e.type === "keypress" ? Fi(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Fi(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), Vv = _t(Gv), Xv = y({}, eo, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), Pd = _t(Xv), Qv = y({}, Ar, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: fs
  }), Kv = _t(Qv), Zv = y({}, Za, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Jv = _t(Zv), Wv = y({}, eo, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Fv = _t(Wv), Iv = y({}, Za, {
    newState: 0,
    oldState: 0
  }), Pv = _t(Iv), eb = [9, 13, 27, 32], ds = Yn && "CompositionEvent" in window, Mr = null;
  Yn && "documentMode" in document && (Mr = document.documentMode);
  var tb = Yn && "TextEvent" in window && !Mr, ep = Yn && (!ds || Mr && 8 < Mr && 11 >= Mr), tp = " ", np = !1;
  function ap(e, t) {
    switch (e) {
      case "keyup":
        return eb.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function lp(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Ol = !1;
  function nb(e, t) {
    switch (e) {
      case "compositionend":
        return lp(t);
      case "keypress":
        return t.which !== 32 ? null : (np = !0, tp);
      case "textInput":
        return e = t.data, e === tp && np ? null : e;
      default:
        return null;
    }
  }
  function ab(e, t) {
    if (Ol)
      return e === "compositionend" || !ds && ap(e, t) ? (e = Jd(), Wi = os = da = null, Ol = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length)
            return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return ep && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var lb = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function rp(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!lb[e.type] : t === "textarea";
  }
  function ip(e, t, a, r) {
    Rl ? Al ? Al.push(r) : Al = [r] : Rl = r, t = Vo(t, "onChange"), 0 < t.length && (a = new Pi(
      "onChange",
      "change",
      null,
      a,
      r
    ), e.push({ event: a, listeners: t }));
  }
  var zr = null, wr = null;
  function rb(e) {
    Ym(e, 0);
  }
  function to(e) {
    var t = Cr(e);
    if (qd(t)) return e;
  }
  function op(e, t) {
    if (e === "change") return t;
  }
  var up = !1;
  if (Yn) {
    var ps;
    if (Yn) {
      var hs = "oninput" in document;
      if (!hs) {
        var sp = document.createElement("div");
        sp.setAttribute("oninput", "return;"), hs = typeof sp.oninput == "function";
      }
      ps = hs;
    } else ps = !1;
    up = ps && (!document.documentMode || 9 < document.documentMode);
  }
  function cp() {
    zr && (zr.detachEvent("onpropertychange", fp), wr = zr = null);
  }
  function fp(e) {
    if (e.propertyName === "value" && to(wr)) {
      var t = [];
      ip(
        t,
        wr,
        e,
        ls(e)
      ), Zd(rb, t);
    }
  }
  function ib(e, t, a) {
    e === "focusin" ? (cp(), zr = t, wr = a, zr.attachEvent("onpropertychange", fp)) : e === "focusout" && cp();
  }
  function ob(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return to(wr);
  }
  function ub(e, t) {
    if (e === "click") return to(t);
  }
  function sb(e, t) {
    if (e === "input" || e === "change")
      return to(t);
  }
  function cb(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Gt = typeof Object.is == "function" ? Object.is : cb;
  function _r(e, t) {
    if (Gt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var a = Object.keys(e), r = Object.keys(t);
    if (a.length !== r.length) return !1;
    for (r = 0; r < a.length; r++) {
      var u = a[r];
      if (!bn.call(t, u) || !Gt(e[u], t[u]))
        return !1;
    }
    return !0;
  }
  function dp(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function pp(e, t) {
    var a = dp(e);
    e = 0;
    for (var r; a; ) {
      if (a.nodeType === 3) {
        if (r = e + a.textContent.length, e <= t && r >= t)
          return { node: a, offset: t - e };
        e = r;
      }
      e: {
        for (; a; ) {
          if (a.nextSibling) {
            a = a.nextSibling;
            break e;
          }
          a = a.parentNode;
        }
        a = void 0;
      }
      a = dp(a);
    }
  }
  function hp(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? hp(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function mp(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = Zi(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var a = typeof t.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) e = t.contentWindow;
      else break;
      t = Zi(e.document);
    }
    return t;
  }
  function ms(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var fb = Yn && "documentMode" in document && 11 >= document.documentMode, Ml = null, gs = null, Dr = null, ys = !1;
  function gp(e, t, a) {
    var r = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    ys || Ml == null || Ml !== Zi(r) || (r = Ml, "selectionStart" in r && ms(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
      anchorNode: r.anchorNode,
      anchorOffset: r.anchorOffset,
      focusNode: r.focusNode,
      focusOffset: r.focusOffset
    }), Dr && _r(Dr, r) || (Dr = r, r = Vo(gs, "onSelect"), 0 < r.length && (t = new Pi(
      "onSelect",
      "select",
      null,
      t,
      a
    ), e.push({ event: t, listeners: r }), t.target = Ml)));
  }
  function Ja(e, t) {
    var a = {};
    return a[e.toLowerCase()] = t.toLowerCase(), a["Webkit" + e] = "webkit" + t, a["Moz" + e] = "moz" + t, a;
  }
  var zl = {
    animationend: Ja("Animation", "AnimationEnd"),
    animationiteration: Ja("Animation", "AnimationIteration"),
    animationstart: Ja("Animation", "AnimationStart"),
    transitionrun: Ja("Transition", "TransitionRun"),
    transitionstart: Ja("Transition", "TransitionStart"),
    transitioncancel: Ja("Transition", "TransitionCancel"),
    transitionend: Ja("Transition", "TransitionEnd")
  }, vs = {}, yp = {};
  Yn && (yp = document.createElement("div").style, "AnimationEvent" in window || (delete zl.animationend.animation, delete zl.animationiteration.animation, delete zl.animationstart.animation), "TransitionEvent" in window || delete zl.transitionend.transition);
  function Wa(e) {
    if (vs[e]) return vs[e];
    if (!zl[e]) return e;
    var t = zl[e], a;
    for (a in t)
      if (t.hasOwnProperty(a) && a in yp)
        return vs[e] = t[a];
    return e;
  }
  var vp = Wa("animationend"), bp = Wa("animationiteration"), Sp = Wa("animationstart"), db = Wa("transitionrun"), pb = Wa("transitionstart"), hb = Wa("transitioncancel"), xp = Wa("transitionend"), Ep = /* @__PURE__ */ new Map(), bs = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  bs.push("scrollEnd");
  function Sn(e, t) {
    Ep.set(e, t), Ka(t, [e]);
  }
  var no = typeof reportError == "function" ? reportError : function(e) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
        error: e
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", e);
      return;
    }
    console.error(e);
  }, ln = [], wl = 0, Ss = 0;
  function ao() {
    for (var e = wl, t = Ss = wl = 0; t < e; ) {
      var a = ln[t];
      ln[t++] = null;
      var r = ln[t];
      ln[t++] = null;
      var u = ln[t];
      ln[t++] = null;
      var c = ln[t];
      if (ln[t++] = null, r !== null && u !== null) {
        var p = r.pending;
        p === null ? u.next = u : (u.next = p.next, p.next = u), r.pending = u;
      }
      c !== 0 && Cp(a, u, c);
    }
  }
  function lo(e, t, a, r) {
    ln[wl++] = e, ln[wl++] = t, ln[wl++] = a, ln[wl++] = r, Ss |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
  }
  function xs(e, t, a, r) {
    return lo(e, t, a, r), ro(e);
  }
  function Fa(e, t) {
    return lo(e, null, null, t), ro(e);
  }
  function Cp(e, t, a) {
    e.lanes |= a;
    var r = e.alternate;
    r !== null && (r.lanes |= a);
    for (var u = !1, c = e.return; c !== null; )
      c.childLanes |= a, r = c.alternate, r !== null && (r.childLanes |= a), c.tag === 22 && (e = c.stateNode, e === null || e._visibility & 1 || (u = !0)), e = c, c = c.return;
    return e.tag === 3 ? (c = e.stateNode, u && t !== null && (u = 31 - Yt(a), e = c.hiddenUpdates, r = e[u], r === null ? e[u] = [t] : r.push(t), t.lane = a | 536870912), c) : null;
  }
  function ro(e) {
    if (50 < ei)
      throw ei = 0, wc = null, Error(o(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var _l = {};
  function mb(e, t, a, r) {
    this.tag = e, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Vt(e, t, a, r) {
    return new mb(e, t, a, r);
  }
  function Es(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Gn(e, t) {
    var a = e.alternate;
    return a === null ? (a = Vt(
      e.tag,
      t,
      e.key,
      e.mode
    ), a.elementType = e.elementType, a.type = e.type, a.stateNode = e.stateNode, a.alternate = e, e.alternate = a) : (a.pendingProps = t, a.type = e.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = e.flags & 65011712, a.childLanes = e.childLanes, a.lanes = e.lanes, a.child = e.child, a.memoizedProps = e.memoizedProps, a.memoizedState = e.memoizedState, a.updateQueue = e.updateQueue, t = e.dependencies, a.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, a.sibling = e.sibling, a.index = e.index, a.ref = e.ref, a.refCleanup = e.refCleanup, a;
  }
  function Tp(e, t) {
    e.flags &= 65011714;
    var a = e.alternate;
    return a === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = a.childLanes, e.lanes = a.lanes, e.child = a.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = a.memoizedProps, e.memoizedState = a.memoizedState, e.updateQueue = a.updateQueue, e.type = a.type, t = a.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function io(e, t, a, r, u, c) {
    var p = 0;
    if (r = e, typeof e == "function") Es(e) && (p = 1);
    else if (typeof e == "string")
      p = S1(
        e,
        a,
        ae.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (e) {
        case I:
          return e = Vt(31, a, t, u), e.elementType = I, e.lanes = c, e;
        case E:
          return Ia(a.children, u, c, t);
        case M:
          p = 8, u |= 24;
          break;
        case _:
          return e = Vt(12, a, t, u | 2), e.elementType = _, e.lanes = c, e;
        case z:
          return e = Vt(13, a, t, u), e.elementType = z, e.lanes = c, e;
        case Y:
          return e = Vt(19, a, t, u), e.elementType = Y, e.lanes = c, e;
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case D:
                p = 10;
                break e;
              case H:
                p = 9;
                break e;
              case U:
                p = 11;
                break e;
              case $:
                p = 14;
                break e;
              case F:
                p = 16, r = null;
                break e;
            }
          p = 29, a = Error(
            o(130, e === null ? "null" : typeof e, "")
          ), r = null;
      }
    return t = Vt(p, a, t, u), t.elementType = e, t.type = r, t.lanes = c, t;
  }
  function Ia(e, t, a, r) {
    return e = Vt(7, e, r, t), e.lanes = a, e;
  }
  function Cs(e, t, a) {
    return e = Vt(6, e, null, t), e.lanes = a, e;
  }
  function Rp(e) {
    var t = Vt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function Ts(e, t, a) {
    return t = Vt(
      4,
      e.children !== null ? e.children : [],
      e.key,
      t
    ), t.lanes = a, t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, t;
  }
  var Ap = /* @__PURE__ */ new WeakMap();
  function rn(e, t) {
    if (typeof e == "object" && e !== null) {
      var a = Ap.get(e);
      return a !== void 0 ? a : (t = {
        value: e,
        source: t,
        stack: tt(t)
      }, Ap.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: tt(t)
    };
  }
  var Dl = [], Nl = 0, oo = null, Nr = 0, on = [], un = 0, pa = null, Rn = 1, An = "";
  function Vn(e, t) {
    Dl[Nl++] = Nr, Dl[Nl++] = oo, oo = e, Nr = t;
  }
  function Op(e, t, a) {
    on[un++] = Rn, on[un++] = An, on[un++] = pa, pa = e;
    var r = Rn;
    e = An;
    var u = 32 - Yt(r) - 1;
    r &= ~(1 << u), a += 1;
    var c = 32 - Yt(t) + u;
    if (30 < c) {
      var p = u - u % 5;
      c = (r & (1 << p) - 1).toString(32), r >>= p, u -= p, Rn = 1 << 32 - Yt(t) + u | a << u | r, An = c + e;
    } else
      Rn = 1 << c | a << u | r, An = e;
  }
  function Rs(e) {
    e.return !== null && (Vn(e, 1), Op(e, 1, 0));
  }
  function As(e) {
    for (; e === oo; )
      oo = Dl[--Nl], Dl[Nl] = null, Nr = Dl[--Nl], Dl[Nl] = null;
    for (; e === pa; )
      pa = on[--un], on[un] = null, An = on[--un], on[un] = null, Rn = on[--un], on[un] = null;
  }
  function Mp(e, t) {
    on[un++] = Rn, on[un++] = An, on[un++] = pa, Rn = t.id, An = t.overflow, pa = e;
  }
  var gt = null, Xe = null, Ae = !1, ha = null, sn = !1, Os = Error(o(519));
  function ma(e) {
    var t = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Br(rn(t, e)), Os;
  }
  function zp(e) {
    var t = e.stateNode, a = e.type, r = e.memoizedProps;
    switch (t[mt] = e, t[wt] = r, a) {
      case "dialog":
        Ce("cancel", t), Ce("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        Ce("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < ni.length; a++)
          Ce(ni[a], t);
        break;
      case "source":
        Ce("error", t);
        break;
      case "img":
      case "image":
      case "link":
        Ce("error", t), Ce("load", t);
        break;
      case "details":
        Ce("toggle", t);
        break;
      case "input":
        Ce("invalid", t), Yd(
          t,
          r.value,
          r.defaultValue,
          r.checked,
          r.defaultChecked,
          r.type,
          r.name,
          !0
        );
        break;
      case "select":
        Ce("invalid", t);
        break;
      case "textarea":
        Ce("invalid", t), Vd(t, r.value, r.defaultValue, r.children);
    }
    a = r.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || t.textContent === "" + a || r.suppressHydrationWarning === !0 || Qm(t.textContent, a) ? (r.popover != null && (Ce("beforetoggle", t), Ce("toggle", t)), r.onScroll != null && Ce("scroll", t), r.onScrollEnd != null && Ce("scrollend", t), r.onClick != null && (t.onclick = qn), t = !0) : t = !1, t || ma(e, !0);
  }
  function wp(e) {
    for (gt = e.return; gt; )
      switch (gt.tag) {
        case 5:
        case 31:
        case 13:
          sn = !1;
          return;
        case 27:
        case 3:
          sn = !0;
          return;
        default:
          gt = gt.return;
      }
  }
  function Bl(e) {
    if (e !== gt) return !1;
    if (!Ae) return wp(e), Ae = !0, !1;
    var t = e.tag, a;
    if ((a = t !== 3 && t !== 27) && ((a = t === 5) && (a = e.type, a = !(a !== "form" && a !== "button") || Xc(e.type, e.memoizedProps)), a = !a), a && Xe && ma(e), wp(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      Xe = tg(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      Xe = tg(e);
    } else
      t === 27 ? (t = Xe, za(e.type) ? (e = Wc, Wc = null, Xe = e) : Xe = t) : Xe = gt ? fn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Pa() {
    Xe = gt = null, Ae = !1;
  }
  function Ms() {
    var e = ha;
    return e !== null && (Ut === null ? Ut = e : Ut.push.apply(
      Ut,
      e
    ), ha = null), e;
  }
  function Br(e) {
    ha === null ? ha = [e] : ha.push(e);
  }
  var zs = O(null), el = null, Xn = null;
  function ga(e, t, a) {
    te(zs, t._currentValue), t._currentValue = a;
  }
  function Qn(e) {
    e._currentValue = zs.current, G(zs);
  }
  function ws(e, t, a) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === a) break;
      e = e.return;
    }
  }
  function _s(e, t, a, r) {
    var u = e.child;
    for (u !== null && (u.return = e); u !== null; ) {
      var c = u.dependencies;
      if (c !== null) {
        var p = u.child;
        c = c.firstContext;
        e: for (; c !== null; ) {
          var b = c;
          c = u;
          for (var A = 0; A < t.length; A++)
            if (b.context === t[A]) {
              c.lanes |= a, b = c.alternate, b !== null && (b.lanes |= a), ws(
                c.return,
                a,
                e
              ), r || (p = null);
              break e;
            }
          c = b.next;
        }
      } else if (u.tag === 18) {
        if (p = u.return, p === null) throw Error(o(341));
        p.lanes |= a, c = p.alternate, c !== null && (c.lanes |= a), ws(p, a, e), p = null;
      } else p = u.child;
      if (p !== null) p.return = u;
      else
        for (p = u; p !== null; ) {
          if (p === e) {
            p = null;
            break;
          }
          if (u = p.sibling, u !== null) {
            u.return = p.return, p = u;
            break;
          }
          p = p.return;
        }
      u = p;
    }
  }
  function Ul(e, t, a, r) {
    e = null;
    for (var u = t, c = !1; u !== null; ) {
      if (!c) {
        if ((u.flags & 524288) !== 0) c = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var p = u.alternate;
        if (p === null) throw Error(o(387));
        if (p = p.memoizedProps, p !== null) {
          var b = u.type;
          Gt(u.pendingProps.value, p.value) || (e !== null ? e.push(b) : e = [b]);
        }
      } else if (u === xe.current) {
        if (p = u.alternate, p === null) throw Error(o(387));
        p.memoizedState.memoizedState !== u.memoizedState.memoizedState && (e !== null ? e.push(oi) : e = [oi]);
      }
      u = u.return;
    }
    e !== null && _s(
      t,
      e,
      a,
      r
    ), t.flags |= 262144;
  }
  function uo(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Gt(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function tl(e) {
    el = e, Xn = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function yt(e) {
    return _p(el, e);
  }
  function so(e, t) {
    return el === null && tl(e), _p(e, t);
  }
  function _p(e, t) {
    var a = t._currentValue;
    if (t = { context: t, memoizedValue: a, next: null }, Xn === null) {
      if (e === null) throw Error(o(308));
      Xn = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else Xn = Xn.next = t;
    return a;
  }
  var gb = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(a, r) {
        e.push(r);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(a) {
        return a();
      });
    };
  }, yb = n.unstable_scheduleCallback, vb = n.unstable_NormalPriority, it = {
    $$typeof: D,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Ds() {
    return {
      controller: new gb(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Ur(e) {
    e.refCount--, e.refCount === 0 && yb(vb, function() {
      e.controller.abort();
    });
  }
  var kr = null, Ns = 0, kl = 0, Ll = null;
  function bb(e, t) {
    if (kr === null) {
      var a = kr = [];
      Ns = 0, kl = kc(), Ll = {
        status: "pending",
        value: void 0,
        then: function(r) {
          a.push(r);
        }
      };
    }
    return Ns++, t.then(Dp, Dp), t;
  }
  function Dp() {
    if (--Ns === 0 && kr !== null) {
      Ll !== null && (Ll.status = "fulfilled");
      var e = kr;
      kr = null, kl = 0, Ll = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function Sb(e, t) {
    var a = [], r = {
      status: "pending",
      value: null,
      reason: null,
      then: function(u) {
        a.push(u);
      }
    };
    return e.then(
      function() {
        r.status = "fulfilled", r.value = t;
        for (var u = 0; u < a.length; u++) (0, a[u])(t);
      },
      function(u) {
        for (r.status = "rejected", r.reason = u, u = 0; u < a.length; u++)
          (0, a[u])(void 0);
      }
    ), r;
  }
  var Np = N.S;
  N.S = function(e, t) {
    gm = xt(), typeof t == "object" && t !== null && typeof t.then == "function" && bb(e, t), Np !== null && Np(e, t);
  };
  var nl = O(null);
  function Bs() {
    var e = nl.current;
    return e !== null ? e : qe.pooledCache;
  }
  function co(e, t) {
    t === null ? te(nl, nl.current) : te(nl, t.pool);
  }
  function Bp() {
    var e = Bs();
    return e === null ? null : { parent: it._currentValue, pool: e };
  }
  var jl = Error(o(460)), Us = Error(o(474)), fo = Error(o(542)), po = { then: function() {
  } };
  function Up(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function kp(e, t, a) {
    switch (a = e[a], a === void 0 ? e.push(t) : a !== t && (t.then(qn, qn), t = a), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, jp(e), e;
      default:
        if (typeof t.status == "string") t.then(qn, qn);
        else {
          if (e = qe, e !== null && 100 < e.shellSuspendCounter)
            throw Error(o(482));
          e = t, e.status = "pending", e.then(
            function(r) {
              if (t.status === "pending") {
                var u = t;
                u.status = "fulfilled", u.value = r;
              }
            },
            function(r) {
              if (t.status === "pending") {
                var u = t;
                u.status = "rejected", u.reason = r;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, jp(e), e;
        }
        throw ll = t, jl;
    }
  }
  function al(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function" ? (ll = a, jl) : a;
    }
  }
  var ll = null;
  function Lp() {
    if (ll === null) throw Error(o(459));
    var e = ll;
    return ll = null, e;
  }
  function jp(e) {
    if (e === jl || e === fo)
      throw Error(o(483));
  }
  var Hl = null, Lr = 0;
  function ho(e) {
    var t = Lr;
    return Lr += 1, Hl === null && (Hl = []), kp(Hl, e, t);
  }
  function jr(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function mo(e, t) {
    throw t.$$typeof === C ? Error(o(525)) : (e = Object.prototype.toString.call(t), Error(
      o(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Hp(e) {
    function t(B, w) {
      if (e) {
        var k = B.deletions;
        k === null ? (B.deletions = [w], B.flags |= 16) : k.push(w);
      }
    }
    function a(B, w) {
      if (!e) return null;
      for (; w !== null; )
        t(B, w), w = w.sibling;
      return null;
    }
    function r(B) {
      for (var w = /* @__PURE__ */ new Map(); B !== null; )
        B.key !== null ? w.set(B.key, B) : w.set(B.index, B), B = B.sibling;
      return w;
    }
    function u(B, w) {
      return B = Gn(B, w), B.index = 0, B.sibling = null, B;
    }
    function c(B, w, k) {
      return B.index = k, e ? (k = B.alternate, k !== null ? (k = k.index, k < w ? (B.flags |= 67108866, w) : k) : (B.flags |= 67108866, w)) : (B.flags |= 1048576, w);
    }
    function p(B) {
      return e && B.alternate === null && (B.flags |= 67108866), B;
    }
    function b(B, w, k, Z) {
      return w === null || w.tag !== 6 ? (w = Cs(k, B.mode, Z), w.return = B, w) : (w = u(w, k), w.return = B, w);
    }
    function A(B, w, k, Z) {
      var se = k.type;
      return se === E ? V(
        B,
        w,
        k.props.children,
        Z,
        k.key
      ) : w !== null && (w.elementType === se || typeof se == "object" && se !== null && se.$$typeof === F && al(se) === w.type) ? (w = u(w, k.props), jr(w, k), w.return = B, w) : (w = io(
        k.type,
        k.key,
        k.props,
        null,
        B.mode,
        Z
      ), jr(w, k), w.return = B, w);
    }
    function L(B, w, k, Z) {
      return w === null || w.tag !== 4 || w.stateNode.containerInfo !== k.containerInfo || w.stateNode.implementation !== k.implementation ? (w = Ts(k, B.mode, Z), w.return = B, w) : (w = u(w, k.children || []), w.return = B, w);
    }
    function V(B, w, k, Z, se) {
      return w === null || w.tag !== 7 ? (w = Ia(
        k,
        B.mode,
        Z,
        se
      ), w.return = B, w) : (w = u(w, k), w.return = B, w);
    }
    function J(B, w, k) {
      if (typeof w == "string" && w !== "" || typeof w == "number" || typeof w == "bigint")
        return w = Cs(
          "" + w,
          B.mode,
          k
        ), w.return = B, w;
      if (typeof w == "object" && w !== null) {
        switch (w.$$typeof) {
          case R:
            return k = io(
              w.type,
              w.key,
              w.props,
              null,
              B.mode,
              k
            ), jr(k, w), k.return = B, k;
          case T:
            return w = Ts(
              w,
              B.mode,
              k
            ), w.return = B, w;
          case F:
            return w = al(w), J(B, w, k);
        }
        if (ne(w) || ee(w))
          return w = Ia(
            w,
            B.mode,
            k,
            null
          ), w.return = B, w;
        if (typeof w.then == "function")
          return J(B, ho(w), k);
        if (w.$$typeof === D)
          return J(
            B,
            so(B, w),
            k
          );
        mo(B, w);
      }
      return null;
    }
    function j(B, w, k, Z) {
      var se = w !== null ? w.key : null;
      if (typeof k == "string" && k !== "" || typeof k == "number" || typeof k == "bigint")
        return se !== null ? null : b(B, w, "" + k, Z);
      if (typeof k == "object" && k !== null) {
        switch (k.$$typeof) {
          case R:
            return k.key === se ? A(B, w, k, Z) : null;
          case T:
            return k.key === se ? L(B, w, k, Z) : null;
          case F:
            return k = al(k), j(B, w, k, Z);
        }
        if (ne(k) || ee(k))
          return se !== null ? null : V(B, w, k, Z, null);
        if (typeof k.then == "function")
          return j(
            B,
            w,
            ho(k),
            Z
          );
        if (k.$$typeof === D)
          return j(
            B,
            w,
            so(B, k),
            Z
          );
        mo(B, k);
      }
      return null;
    }
    function q(B, w, k, Z, se) {
      if (typeof Z == "string" && Z !== "" || typeof Z == "number" || typeof Z == "bigint")
        return B = B.get(k) || null, b(w, B, "" + Z, se);
      if (typeof Z == "object" && Z !== null) {
        switch (Z.$$typeof) {
          case R:
            return B = B.get(
              Z.key === null ? k : Z.key
            ) || null, A(w, B, Z, se);
          case T:
            return B = B.get(
              Z.key === null ? k : Z.key
            ) || null, L(w, B, Z, se);
          case F:
            return Z = al(Z), q(
              B,
              w,
              k,
              Z,
              se
            );
        }
        if (ne(Z) || ee(Z))
          return B = B.get(k) || null, V(w, B, Z, se, null);
        if (typeof Z.then == "function")
          return q(
            B,
            w,
            k,
            ho(Z),
            se
          );
        if (Z.$$typeof === D)
          return q(
            B,
            w,
            k,
            so(w, Z),
            se
          );
        mo(w, Z);
      }
      return null;
    }
    function oe(B, w, k, Z) {
      for (var se = null, Oe = null, ue = w, Se = w = 0, Re = null; ue !== null && Se < k.length; Se++) {
        ue.index > Se ? (Re = ue, ue = null) : Re = ue.sibling;
        var Me = j(
          B,
          ue,
          k[Se],
          Z
        );
        if (Me === null) {
          ue === null && (ue = Re);
          break;
        }
        e && ue && Me.alternate === null && t(B, ue), w = c(Me, w, Se), Oe === null ? se = Me : Oe.sibling = Me, Oe = Me, ue = Re;
      }
      if (Se === k.length)
        return a(B, ue), Ae && Vn(B, Se), se;
      if (ue === null) {
        for (; Se < k.length; Se++)
          ue = J(B, k[Se], Z), ue !== null && (w = c(
            ue,
            w,
            Se
          ), Oe === null ? se = ue : Oe.sibling = ue, Oe = ue);
        return Ae && Vn(B, Se), se;
      }
      for (ue = r(ue); Se < k.length; Se++)
        Re = q(
          ue,
          B,
          Se,
          k[Se],
          Z
        ), Re !== null && (e && Re.alternate !== null && ue.delete(
          Re.key === null ? Se : Re.key
        ), w = c(
          Re,
          w,
          Se
        ), Oe === null ? se = Re : Oe.sibling = Re, Oe = Re);
      return e && ue.forEach(function(Ba) {
        return t(B, Ba);
      }), Ae && Vn(B, Se), se;
    }
    function de(B, w, k, Z) {
      if (k == null) throw Error(o(151));
      for (var se = null, Oe = null, ue = w, Se = w = 0, Re = null, Me = k.next(); ue !== null && !Me.done; Se++, Me = k.next()) {
        ue.index > Se ? (Re = ue, ue = null) : Re = ue.sibling;
        var Ba = j(B, ue, Me.value, Z);
        if (Ba === null) {
          ue === null && (ue = Re);
          break;
        }
        e && ue && Ba.alternate === null && t(B, ue), w = c(Ba, w, Se), Oe === null ? se = Ba : Oe.sibling = Ba, Oe = Ba, ue = Re;
      }
      if (Me.done)
        return a(B, ue), Ae && Vn(B, Se), se;
      if (ue === null) {
        for (; !Me.done; Se++, Me = k.next())
          Me = J(B, Me.value, Z), Me !== null && (w = c(Me, w, Se), Oe === null ? se = Me : Oe.sibling = Me, Oe = Me);
        return Ae && Vn(B, Se), se;
      }
      for (ue = r(ue); !Me.done; Se++, Me = k.next())
        Me = q(ue, B, Se, Me.value, Z), Me !== null && (e && Me.alternate !== null && ue.delete(Me.key === null ? Se : Me.key), w = c(Me, w, Se), Oe === null ? se = Me : Oe.sibling = Me, Oe = Me);
      return e && ue.forEach(function(_1) {
        return t(B, _1);
      }), Ae && Vn(B, Se), se;
    }
    function je(B, w, k, Z) {
      if (typeof k == "object" && k !== null && k.type === E && k.key === null && (k = k.props.children), typeof k == "object" && k !== null) {
        switch (k.$$typeof) {
          case R:
            e: {
              for (var se = k.key; w !== null; ) {
                if (w.key === se) {
                  if (se = k.type, se === E) {
                    if (w.tag === 7) {
                      a(
                        B,
                        w.sibling
                      ), Z = u(
                        w,
                        k.props.children
                      ), Z.return = B, B = Z;
                      break e;
                    }
                  } else if (w.elementType === se || typeof se == "object" && se !== null && se.$$typeof === F && al(se) === w.type) {
                    a(
                      B,
                      w.sibling
                    ), Z = u(w, k.props), jr(Z, k), Z.return = B, B = Z;
                    break e;
                  }
                  a(B, w);
                  break;
                } else t(B, w);
                w = w.sibling;
              }
              k.type === E ? (Z = Ia(
                k.props.children,
                B.mode,
                Z,
                k.key
              ), Z.return = B, B = Z) : (Z = io(
                k.type,
                k.key,
                k.props,
                null,
                B.mode,
                Z
              ), jr(Z, k), Z.return = B, B = Z);
            }
            return p(B);
          case T:
            e: {
              for (se = k.key; w !== null; ) {
                if (w.key === se)
                  if (w.tag === 4 && w.stateNode.containerInfo === k.containerInfo && w.stateNode.implementation === k.implementation) {
                    a(
                      B,
                      w.sibling
                    ), Z = u(w, k.children || []), Z.return = B, B = Z;
                    break e;
                  } else {
                    a(B, w);
                    break;
                  }
                else t(B, w);
                w = w.sibling;
              }
              Z = Ts(k, B.mode, Z), Z.return = B, B = Z;
            }
            return p(B);
          case F:
            return k = al(k), je(
              B,
              w,
              k,
              Z
            );
        }
        if (ne(k))
          return oe(
            B,
            w,
            k,
            Z
          );
        if (ee(k)) {
          if (se = ee(k), typeof se != "function") throw Error(o(150));
          return k = se.call(k), de(
            B,
            w,
            k,
            Z
          );
        }
        if (typeof k.then == "function")
          return je(
            B,
            w,
            ho(k),
            Z
          );
        if (k.$$typeof === D)
          return je(
            B,
            w,
            so(B, k),
            Z
          );
        mo(B, k);
      }
      return typeof k == "string" && k !== "" || typeof k == "number" || typeof k == "bigint" ? (k = "" + k, w !== null && w.tag === 6 ? (a(B, w.sibling), Z = u(w, k), Z.return = B, B = Z) : (a(B, w), Z = Cs(k, B.mode, Z), Z.return = B, B = Z), p(B)) : a(B, w);
    }
    return function(B, w, k, Z) {
      try {
        Lr = 0;
        var se = je(
          B,
          w,
          k,
          Z
        );
        return Hl = null, se;
      } catch (ue) {
        if (ue === jl || ue === fo) throw ue;
        var Oe = Vt(29, ue, null, B.mode);
        return Oe.lanes = Z, Oe.return = B, Oe;
      } finally {
      }
    };
  }
  var rl = Hp(!0), $p = Hp(!1), ya = !1;
  function ks(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Ls(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function va(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function ba(e, t, a) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (ze & 2) !== 0) {
      var u = r.pending;
      return u === null ? t.next = t : (t.next = u.next, u.next = t), r.pending = t, t = ro(e), Cp(e, null, a), t;
    }
    return lo(e, r, t, a), ro(e);
  }
  function Hr(e, t, a) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (a & 4194048) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, a |= r, t.lanes = a, _d(e, a);
    }
  }
  function js(e, t) {
    var a = e.updateQueue, r = e.alternate;
    if (r !== null && (r = r.updateQueue, a === r)) {
      var u = null, c = null;
      if (a = a.firstBaseUpdate, a !== null) {
        do {
          var p = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null
          };
          c === null ? u = c = p : c = c.next = p, a = a.next;
        } while (a !== null);
        c === null ? u = c = t : c = c.next = t;
      } else u = c = t;
      a = {
        baseState: r.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: c,
        shared: r.shared,
        callbacks: r.callbacks
      }, e.updateQueue = a;
      return;
    }
    e = a.lastBaseUpdate, e === null ? a.firstBaseUpdate = t : e.next = t, a.lastBaseUpdate = t;
  }
  var Hs = !1;
  function $r() {
    if (Hs) {
      var e = Ll;
      if (e !== null) throw e;
    }
  }
  function qr(e, t, a, r) {
    Hs = !1;
    var u = e.updateQueue;
    ya = !1;
    var c = u.firstBaseUpdate, p = u.lastBaseUpdate, b = u.shared.pending;
    if (b !== null) {
      u.shared.pending = null;
      var A = b, L = A.next;
      A.next = null, p === null ? c = L : p.next = L, p = A;
      var V = e.alternate;
      V !== null && (V = V.updateQueue, b = V.lastBaseUpdate, b !== p && (b === null ? V.firstBaseUpdate = L : b.next = L, V.lastBaseUpdate = A));
    }
    if (c !== null) {
      var J = u.baseState;
      p = 0, V = L = A = null, b = c;
      do {
        var j = b.lane & -536870913, q = j !== b.lane;
        if (q ? (Te & j) === j : (r & j) === j) {
          j !== 0 && j === kl && (Hs = !0), V !== null && (V = V.next = {
            lane: 0,
            tag: b.tag,
            payload: b.payload,
            callback: null,
            next: null
          });
          e: {
            var oe = e, de = b;
            j = t;
            var je = a;
            switch (de.tag) {
              case 1:
                if (oe = de.payload, typeof oe == "function") {
                  J = oe.call(je, J, j);
                  break e;
                }
                J = oe;
                break e;
              case 3:
                oe.flags = oe.flags & -65537 | 128;
              case 0:
                if (oe = de.payload, j = typeof oe == "function" ? oe.call(je, J, j) : oe, j == null) break e;
                J = y({}, J, j);
                break e;
              case 2:
                ya = !0;
            }
          }
          j = b.callback, j !== null && (e.flags |= 64, q && (e.flags |= 8192), q = u.callbacks, q === null ? u.callbacks = [j] : q.push(j));
        } else
          q = {
            lane: j,
            tag: b.tag,
            payload: b.payload,
            callback: b.callback,
            next: null
          }, V === null ? (L = V = q, A = J) : V = V.next = q, p |= j;
        if (b = b.next, b === null) {
          if (b = u.shared.pending, b === null)
            break;
          q = b, b = q.next, q.next = null, u.lastBaseUpdate = q, u.shared.pending = null;
        }
      } while (!0);
      V === null && (A = J), u.baseState = A, u.firstBaseUpdate = L, u.lastBaseUpdate = V, c === null && (u.shared.lanes = 0), Ta |= p, e.lanes = p, e.memoizedState = J;
    }
  }
  function qp(e, t) {
    if (typeof e != "function")
      throw Error(o(191, e));
    e.call(t);
  }
  function Yp(e, t) {
    var a = e.callbacks;
    if (a !== null)
      for (e.callbacks = null, e = 0; e < a.length; e++)
        qp(a[e], t);
  }
  var $l = O(null), go = O(0);
  function Gp(e, t) {
    e = ta, te(go, e), te($l, t), ta = e | t.baseLanes;
  }
  function $s() {
    te(go, ta), te($l, $l.current);
  }
  function qs() {
    ta = go.current, G($l), G(go);
  }
  var Xt = O(null), cn = null;
  function Sa(e) {
    var t = e.alternate;
    te(nt, nt.current & 1), te(Xt, e), cn === null && (t === null || $l.current !== null || t.memoizedState !== null) && (cn = e);
  }
  function Ys(e) {
    te(nt, nt.current), te(Xt, e), cn === null && (cn = e);
  }
  function Vp(e) {
    e.tag === 22 ? (te(nt, nt.current), te(Xt, e), cn === null && (cn = e)) : xa();
  }
  function xa() {
    te(nt, nt.current), te(Xt, Xt.current);
  }
  function Qt(e) {
    G(Xt), cn === e && (cn = null), G(nt);
  }
  var nt = O(0);
  function yo(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var a = t.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || Zc(a) || Jc(a)))
          return t;
      } else if (t.tag === 19 && (t.memoizedProps.revealOrder === "forwards" || t.memoizedProps.revealOrder === "backwards" || t.memoizedProps.revealOrder === "unstable_legacy-backwards" || t.memoizedProps.revealOrder === "together")) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var Kn = 0, be = null, ke = null, ot = null, vo = !1, ql = !1, il = !1, bo = 0, Yr = 0, Yl = null, xb = 0;
  function Fe() {
    throw Error(o(321));
  }
  function Gs(e, t) {
    if (t === null) return !1;
    for (var a = 0; a < t.length && a < e.length; a++)
      if (!Gt(e[a], t[a])) return !1;
    return !0;
  }
  function Vs(e, t, a, r, u, c) {
    return Kn = c, be = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, N.H = e === null || e.memoizedState === null ? Oh : rc, il = !1, c = a(r, u), il = !1, ql && (c = Qp(
      t,
      a,
      r,
      u
    )), Xp(e), c;
  }
  function Xp(e) {
    N.H = Xr;
    var t = ke !== null && ke.next !== null;
    if (Kn = 0, ot = ke = be = null, vo = !1, Yr = 0, Yl = null, t) throw Error(o(300));
    e === null || ut || (e = e.dependencies, e !== null && uo(e) && (ut = !0));
  }
  function Qp(e, t, a, r) {
    be = e;
    var u = 0;
    do {
      if (ql && (Yl = null), Yr = 0, ql = !1, 25 <= u) throw Error(o(301));
      if (u += 1, ot = ke = null, e.updateQueue != null) {
        var c = e.updateQueue;
        c.lastEffect = null, c.events = null, c.stores = null, c.memoCache != null && (c.memoCache.index = 0);
      }
      N.H = Mh, c = t(a, r);
    } while (ql);
    return c;
  }
  function Eb() {
    var e = N.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Gr(t) : t, e = e.useState()[0], (ke !== null ? ke.memoizedState : null) !== e && (be.flags |= 1024), t;
  }
  function Xs() {
    var e = bo !== 0;
    return bo = 0, e;
  }
  function Qs(e, t, a) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~a;
  }
  function Ks(e) {
    if (vo) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      vo = !1;
    }
    Kn = 0, ot = ke = be = null, ql = !1, Yr = bo = 0, Yl = null;
  }
  function Ot() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return ot === null ? be.memoizedState = ot = e : ot = ot.next = e, ot;
  }
  function at() {
    if (ke === null) {
      var e = be.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = ke.next;
    var t = ot === null ? be.memoizedState : ot.next;
    if (t !== null)
      ot = t, ke = e;
    else {
      if (e === null)
        throw be.alternate === null ? Error(o(467)) : Error(o(310));
      ke = e, e = {
        memoizedState: ke.memoizedState,
        baseState: ke.baseState,
        baseQueue: ke.baseQueue,
        queue: ke.queue,
        next: null
      }, ot === null ? be.memoizedState = ot = e : ot = ot.next = e;
    }
    return ot;
  }
  function So() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Gr(e) {
    var t = Yr;
    return Yr += 1, Yl === null && (Yl = []), e = kp(Yl, e, t), t = be, (ot === null ? t.memoizedState : ot.next) === null && (t = t.alternate, N.H = t === null || t.memoizedState === null ? Oh : rc), e;
  }
  function xo(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Gr(e);
      if (e.$$typeof === D) return yt(e);
    }
    throw Error(o(438, String(e)));
  }
  function Zs(e) {
    var t = null, a = be.updateQueue;
    if (a !== null && (t = a.memoCache), t == null) {
      var r = be.alternate;
      r !== null && (r = r.updateQueue, r !== null && (r = r.memoCache, r != null && (t = {
        data: r.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), a === null && (a = So(), be.updateQueue = a), a.memoCache = t, a = t.data[t.index], a === void 0)
      for (a = t.data[t.index] = Array(e), r = 0; r < e; r++)
        a[r] = S;
    return t.index++, a;
  }
  function Zn(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Eo(e) {
    var t = at();
    return Js(t, ke, e);
  }
  function Js(e, t, a) {
    var r = e.queue;
    if (r === null) throw Error(o(311));
    r.lastRenderedReducer = a;
    var u = e.baseQueue, c = r.pending;
    if (c !== null) {
      if (u !== null) {
        var p = u.next;
        u.next = c.next, c.next = p;
      }
      t.baseQueue = u = c, r.pending = null;
    }
    if (c = e.baseState, u === null) e.memoizedState = c;
    else {
      t = u.next;
      var b = p = null, A = null, L = t, V = !1;
      do {
        var J = L.lane & -536870913;
        if (J !== L.lane ? (Te & J) === J : (Kn & J) === J) {
          var j = L.revertLane;
          if (j === 0)
            A !== null && (A = A.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: L.action,
              hasEagerState: L.hasEagerState,
              eagerState: L.eagerState,
              next: null
            }), J === kl && (V = !0);
          else if ((Kn & j) === j) {
            L = L.next, j === kl && (V = !0);
            continue;
          } else
            J = {
              lane: 0,
              revertLane: L.revertLane,
              gesture: null,
              action: L.action,
              hasEagerState: L.hasEagerState,
              eagerState: L.eagerState,
              next: null
            }, A === null ? (b = A = J, p = c) : A = A.next = J, be.lanes |= j, Ta |= j;
          J = L.action, il && a(c, J), c = L.hasEagerState ? L.eagerState : a(c, J);
        } else
          j = {
            lane: J,
            revertLane: L.revertLane,
            gesture: L.gesture,
            action: L.action,
            hasEagerState: L.hasEagerState,
            eagerState: L.eagerState,
            next: null
          }, A === null ? (b = A = j, p = c) : A = A.next = j, be.lanes |= J, Ta |= J;
        L = L.next;
      } while (L !== null && L !== t);
      if (A === null ? p = c : A.next = b, !Gt(c, e.memoizedState) && (ut = !0, V && (a = Ll, a !== null)))
        throw a;
      e.memoizedState = c, e.baseState = p, e.baseQueue = A, r.lastRenderedState = c;
    }
    return u === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
  }
  function Ws(e) {
    var t = at(), a = t.queue;
    if (a === null) throw Error(o(311));
    a.lastRenderedReducer = e;
    var r = a.dispatch, u = a.pending, c = t.memoizedState;
    if (u !== null) {
      a.pending = null;
      var p = u = u.next;
      do
        c = e(c, p.action), p = p.next;
      while (p !== u);
      Gt(c, t.memoizedState) || (ut = !0), t.memoizedState = c, t.baseQueue === null && (t.baseState = c), a.lastRenderedState = c;
    }
    return [c, r];
  }
  function Kp(e, t, a) {
    var r = be, u = at(), c = Ae;
    if (c) {
      if (a === void 0) throw Error(o(407));
      a = a();
    } else a = t();
    var p = !Gt(
      (ke || u).memoizedState,
      a
    );
    if (p && (u.memoizedState = a, ut = !0), u = u.queue, Ps(Wp.bind(null, r, u, e), [
      e
    ]), u.getSnapshot !== t || p || ot !== null && ot.memoizedState.tag & 1) {
      if (r.flags |= 2048, Gl(
        9,
        { destroy: void 0 },
        Jp.bind(
          null,
          r,
          u,
          a,
          t
        ),
        null
      ), qe === null) throw Error(o(349));
      c || (Kn & 127) !== 0 || Zp(r, t, a);
    }
    return a;
  }
  function Zp(e, t, a) {
    e.flags |= 16384, e = { getSnapshot: t, value: a }, t = be.updateQueue, t === null ? (t = So(), be.updateQueue = t, t.stores = [e]) : (a = t.stores, a === null ? t.stores = [e] : a.push(e));
  }
  function Jp(e, t, a, r) {
    t.value = a, t.getSnapshot = r, Fp(t) && Ip(e);
  }
  function Wp(e, t, a) {
    return a(function() {
      Fp(t) && Ip(e);
    });
  }
  function Fp(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var a = t();
      return !Gt(e, a);
    } catch {
      return !0;
    }
  }
  function Ip(e) {
    var t = Fa(e, 2);
    t !== null && kt(t, e, 2);
  }
  function Fs(e) {
    var t = Ot();
    if (typeof e == "function") {
      var a = e;
      if (e = a(), il) {
        ca(!0);
        try {
          a();
        } finally {
          ca(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Zn,
      lastRenderedState: e
    }, t;
  }
  function Pp(e, t, a, r) {
    return e.baseState = a, Js(
      e,
      ke,
      typeof r == "function" ? r : Zn
    );
  }
  function Cb(e, t, a, r, u) {
    if (Ro(e)) throw Error(o(485));
    if (e = t.action, e !== null) {
      var c = {
        payload: u,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(p) {
          c.listeners.push(p);
        }
      };
      N.T !== null ? a(!0) : c.isTransition = !1, r(c), a = t.pending, a === null ? (c.next = t.pending = c, eh(t, c)) : (c.next = a.next, t.pending = a.next = c);
    }
  }
  function eh(e, t) {
    var a = t.action, r = t.payload, u = e.state;
    if (t.isTransition) {
      var c = N.T, p = {};
      N.T = p;
      try {
        var b = a(u, r), A = N.S;
        A !== null && A(p, b), th(e, t, b);
      } catch (L) {
        Is(e, t, L);
      } finally {
        c !== null && p.types !== null && (c.types = p.types), N.T = c;
      }
    } else
      try {
        c = a(u, r), th(e, t, c);
      } catch (L) {
        Is(e, t, L);
      }
  }
  function th(e, t, a) {
    a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(
      function(r) {
        nh(e, t, r);
      },
      function(r) {
        return Is(e, t, r);
      }
    ) : nh(e, t, a);
  }
  function nh(e, t, a) {
    t.status = "fulfilled", t.value = a, ah(t), e.state = a, t = e.pending, t !== null && (a = t.next, a === t ? e.pending = null : (a = a.next, t.next = a, eh(e, a)));
  }
  function Is(e, t, a) {
    var r = e.pending;
    if (e.pending = null, r !== null) {
      r = r.next;
      do
        t.status = "rejected", t.reason = a, ah(t), t = t.next;
      while (t !== r);
    }
    e.action = null;
  }
  function ah(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function lh(e, t) {
    return t;
  }
  function rh(e, t) {
    if (Ae) {
      var a = qe.formState;
      if (a !== null) {
        e: {
          var r = be;
          if (Ae) {
            if (Xe) {
              t: {
                for (var u = Xe, c = sn; u.nodeType !== 8; ) {
                  if (!c) {
                    u = null;
                    break t;
                  }
                  if (u = fn(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break t;
                  }
                }
                c = u.data, u = c === "F!" || c === "F" ? u : null;
              }
              if (u) {
                Xe = fn(
                  u.nextSibling
                ), r = u.data === "F!";
                break e;
              }
            }
            ma(r);
          }
          r = !1;
        }
        r && (t = a[0]);
      }
    }
    return a = Ot(), a.memoizedState = a.baseState = t, r = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: lh,
      lastRenderedState: t
    }, a.queue = r, a = Th.bind(
      null,
      be,
      r
    ), r.dispatch = a, r = Fs(!1), c = lc.bind(
      null,
      be,
      !1,
      r.queue
    ), r = Ot(), u = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, r.queue = u, a = Cb.bind(
      null,
      be,
      u,
      c,
      a
    ), u.dispatch = a, r.memoizedState = e, [t, a, !1];
  }
  function ih(e) {
    var t = at();
    return oh(t, ke, e);
  }
  function oh(e, t, a) {
    if (t = Js(
      e,
      t,
      lh
    )[0], e = Eo(Zn)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var r = Gr(t);
      } catch (p) {
        throw p === jl ? fo : p;
      }
    else r = t;
    t = at();
    var u = t.queue, c = u.dispatch;
    return a !== t.memoizedState && (be.flags |= 2048, Gl(
      9,
      { destroy: void 0 },
      Tb.bind(null, u, a),
      null
    )), [r, c, e];
  }
  function Tb(e, t) {
    e.action = t;
  }
  function uh(e) {
    var t = at(), a = ke;
    if (a !== null)
      return oh(t, a, e);
    at(), t = t.memoizedState, a = at();
    var r = a.queue.dispatch;
    return a.memoizedState = e, [t, r, !1];
  }
  function Gl(e, t, a, r) {
    return e = { tag: e, create: a, deps: r, inst: t, next: null }, t = be.updateQueue, t === null && (t = So(), be.updateQueue = t), a = t.lastEffect, a === null ? t.lastEffect = e.next = e : (r = a.next, a.next = e, e.next = r, t.lastEffect = e), e;
  }
  function sh() {
    return at().memoizedState;
  }
  function Co(e, t, a, r) {
    var u = Ot();
    be.flags |= e, u.memoizedState = Gl(
      1 | t,
      { destroy: void 0 },
      a,
      r === void 0 ? null : r
    );
  }
  function To(e, t, a, r) {
    var u = at();
    r = r === void 0 ? null : r;
    var c = u.memoizedState.inst;
    ke !== null && r !== null && Gs(r, ke.memoizedState.deps) ? u.memoizedState = Gl(t, c, a, r) : (be.flags |= e, u.memoizedState = Gl(
      1 | t,
      c,
      a,
      r
    ));
  }
  function ch(e, t) {
    Co(8390656, 8, e, t);
  }
  function Ps(e, t) {
    To(2048, 8, e, t);
  }
  function Rb(e) {
    be.flags |= 4;
    var t = be.updateQueue;
    if (t === null)
      t = So(), be.updateQueue = t, t.events = [e];
    else {
      var a = t.events;
      a === null ? t.events = [e] : a.push(e);
    }
  }
  function fh(e) {
    var t = at().memoizedState;
    return Rb({ ref: t, nextImpl: e }), function() {
      if ((ze & 2) !== 0) throw Error(o(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function dh(e, t) {
    return To(4, 2, e, t);
  }
  function ph(e, t) {
    return To(4, 4, e, t);
  }
  function hh(e, t) {
    if (typeof t == "function") {
      e = e();
      var a = t(e);
      return function() {
        typeof a == "function" ? a() : t(null);
      };
    }
    if (t != null)
      return e = e(), t.current = e, function() {
        t.current = null;
      };
  }
  function mh(e, t, a) {
    a = a != null ? a.concat([e]) : null, To(4, 4, hh.bind(null, t, e), a);
  }
  function ec() {
  }
  function gh(e, t) {
    var a = at();
    t = t === void 0 ? null : t;
    var r = a.memoizedState;
    return t !== null && Gs(t, r[1]) ? r[0] : (a.memoizedState = [e, t], e);
  }
  function yh(e, t) {
    var a = at();
    t = t === void 0 ? null : t;
    var r = a.memoizedState;
    if (t !== null && Gs(t, r[1]))
      return r[0];
    if (r = e(), il) {
      ca(!0);
      try {
        e();
      } finally {
        ca(!1);
      }
    }
    return a.memoizedState = [r, t], r;
  }
  function tc(e, t, a) {
    return a === void 0 || (Kn & 1073741824) !== 0 && (Te & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = a, e = vm(), be.lanes |= e, Ta |= e, a);
  }
  function vh(e, t, a, r) {
    return Gt(a, t) ? a : $l.current !== null ? (e = tc(e, a, r), Gt(e, t) || (ut = !0), e) : (Kn & 42) === 0 || (Kn & 1073741824) !== 0 && (Te & 261930) === 0 ? (ut = !0, e.memoizedState = a) : (e = vm(), be.lanes |= e, Ta |= e, t);
  }
  function bh(e, t, a, r, u) {
    var c = W.p;
    W.p = c !== 0 && 8 > c ? c : 8;
    var p = N.T, b = {};
    N.T = b, lc(e, !1, t, a);
    try {
      var A = u(), L = N.S;
      if (L !== null && L(b, A), A !== null && typeof A == "object" && typeof A.then == "function") {
        var V = Sb(
          A,
          r
        );
        Vr(
          e,
          t,
          V,
          Jt(e)
        );
      } else
        Vr(
          e,
          t,
          r,
          Jt(e)
        );
    } catch (J) {
      Vr(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: J },
        Jt()
      );
    } finally {
      W.p = c, p !== null && b.types !== null && (p.types = b.types), N.T = p;
    }
  }
  function Ab() {
  }
  function nc(e, t, a, r) {
    if (e.tag !== 5) throw Error(o(476));
    var u = Sh(e).queue;
    bh(
      e,
      u,
      t,
      P,
      a === null ? Ab : function() {
        return xh(e), a(r);
      }
    );
  }
  function Sh(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: P,
      baseState: P,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Zn,
        lastRenderedState: P
      },
      next: null
    };
    var a = {};
    return t.next = {
      memoizedState: a,
      baseState: a,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Zn,
        lastRenderedState: a
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function xh(e) {
    var t = Sh(e);
    t.next === null && (t = e.alternate.memoizedState), Vr(
      e,
      t.next.queue,
      {},
      Jt()
    );
  }
  function ac() {
    return yt(oi);
  }
  function Eh() {
    return at().memoizedState;
  }
  function Ch() {
    return at().memoizedState;
  }
  function Ob(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var a = Jt();
          e = va(a);
          var r = ba(t, e, a);
          r !== null && (kt(r, t, a), Hr(r, t, a)), t = { cache: Ds() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Mb(e, t, a) {
    var r = Jt();
    a = {
      lane: r,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Ro(e) ? Rh(t, a) : (a = xs(e, t, a, r), a !== null && (kt(a, e, r), Ah(a, t, r)));
  }
  function Th(e, t, a) {
    var r = Jt();
    Vr(e, t, a, r);
  }
  function Vr(e, t, a, r) {
    var u = {
      lane: r,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Ro(e)) Rh(t, u);
    else {
      var c = e.alternate;
      if (e.lanes === 0 && (c === null || c.lanes === 0) && (c = t.lastRenderedReducer, c !== null))
        try {
          var p = t.lastRenderedState, b = c(p, a);
          if (u.hasEagerState = !0, u.eagerState = b, Gt(b, p))
            return lo(e, t, u, 0), qe === null && ao(), !1;
        } catch {
        } finally {
        }
      if (a = xs(e, t, u, r), a !== null)
        return kt(a, e, r), Ah(a, t, r), !0;
    }
    return !1;
  }
  function lc(e, t, a, r) {
    if (r = {
      lane: 2,
      revertLane: kc(),
      gesture: null,
      action: r,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Ro(e)) {
      if (t) throw Error(o(479));
    } else
      t = xs(
        e,
        a,
        r,
        2
      ), t !== null && kt(t, e, 2);
  }
  function Ro(e) {
    var t = e.alternate;
    return e === be || t !== null && t === be;
  }
  function Rh(e, t) {
    ql = vo = !0;
    var a = e.pending;
    a === null ? t.next = t : (t.next = a.next, a.next = t), e.pending = t;
  }
  function Ah(e, t, a) {
    if ((a & 4194048) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, a |= r, t.lanes = a, _d(e, a);
    }
  }
  var Xr = {
    readContext: yt,
    use: xo,
    useCallback: Fe,
    useContext: Fe,
    useEffect: Fe,
    useImperativeHandle: Fe,
    useLayoutEffect: Fe,
    useInsertionEffect: Fe,
    useMemo: Fe,
    useReducer: Fe,
    useRef: Fe,
    useState: Fe,
    useDebugValue: Fe,
    useDeferredValue: Fe,
    useTransition: Fe,
    useSyncExternalStore: Fe,
    useId: Fe,
    useHostTransitionStatus: Fe,
    useFormState: Fe,
    useActionState: Fe,
    useOptimistic: Fe,
    useMemoCache: Fe,
    useCacheRefresh: Fe
  };
  Xr.useEffectEvent = Fe;
  var Oh = {
    readContext: yt,
    use: xo,
    useCallback: function(e, t) {
      return Ot().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: yt,
    useEffect: ch,
    useImperativeHandle: function(e, t, a) {
      a = a != null ? a.concat([e]) : null, Co(
        4194308,
        4,
        hh.bind(null, t, e),
        a
      );
    },
    useLayoutEffect: function(e, t) {
      return Co(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      Co(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var a = Ot();
      t = t === void 0 ? null : t;
      var r = e();
      if (il) {
        ca(!0);
        try {
          e();
        } finally {
          ca(!1);
        }
      }
      return a.memoizedState = [r, t], r;
    },
    useReducer: function(e, t, a) {
      var r = Ot();
      if (a !== void 0) {
        var u = a(t);
        if (il) {
          ca(!0);
          try {
            a(t);
          } finally {
            ca(!1);
          }
        }
      } else u = t;
      return r.memoizedState = r.baseState = u, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: u
      }, r.queue = e, e = e.dispatch = Mb.bind(
        null,
        be,
        e
      ), [r.memoizedState, e];
    },
    useRef: function(e) {
      var t = Ot();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = Fs(e);
      var t = e.queue, a = Th.bind(null, be, t);
      return t.dispatch = a, [e.memoizedState, a];
    },
    useDebugValue: ec,
    useDeferredValue: function(e, t) {
      var a = Ot();
      return tc(a, e, t);
    },
    useTransition: function() {
      var e = Fs(!1);
      return e = bh.bind(
        null,
        be,
        e.queue,
        !0,
        !1
      ), Ot().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, a) {
      var r = be, u = Ot();
      if (Ae) {
        if (a === void 0)
          throw Error(o(407));
        a = a();
      } else {
        if (a = t(), qe === null)
          throw Error(o(349));
        (Te & 127) !== 0 || Zp(r, t, a);
      }
      u.memoizedState = a;
      var c = { value: a, getSnapshot: t };
      return u.queue = c, ch(Wp.bind(null, r, c, e), [
        e
      ]), r.flags |= 2048, Gl(
        9,
        { destroy: void 0 },
        Jp.bind(
          null,
          r,
          c,
          a,
          t
        ),
        null
      ), a;
    },
    useId: function() {
      var e = Ot(), t = qe.identifierPrefix;
      if (Ae) {
        var a = An, r = Rn;
        a = (r & ~(1 << 32 - Yt(r) - 1)).toString(32) + a, t = "_" + t + "R_" + a, a = bo++, 0 < a && (t += "H" + a.toString(32)), t += "_";
      } else
        a = xb++, t = "_" + t + "r_" + a.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: ac,
    useFormState: rh,
    useActionState: rh,
    useOptimistic: function(e) {
      var t = Ot();
      t.memoizedState = t.baseState = e;
      var a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = a, t = lc.bind(
        null,
        be,
        !0,
        a
      ), a.dispatch = t, [e, t];
    },
    useMemoCache: Zs,
    useCacheRefresh: function() {
      return Ot().memoizedState = Ob.bind(
        null,
        be
      );
    },
    useEffectEvent: function(e) {
      var t = Ot(), a = { impl: e };
      return t.memoizedState = a, function() {
        if ((ze & 2) !== 0)
          throw Error(o(440));
        return a.impl.apply(void 0, arguments);
      };
    }
  }, rc = {
    readContext: yt,
    use: xo,
    useCallback: gh,
    useContext: yt,
    useEffect: Ps,
    useImperativeHandle: mh,
    useInsertionEffect: dh,
    useLayoutEffect: ph,
    useMemo: yh,
    useReducer: Eo,
    useRef: sh,
    useState: function() {
      return Eo(Zn);
    },
    useDebugValue: ec,
    useDeferredValue: function(e, t) {
      var a = at();
      return vh(
        a,
        ke.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Eo(Zn)[0], t = at().memoizedState;
      return [
        typeof e == "boolean" ? e : Gr(e),
        t
      ];
    },
    useSyncExternalStore: Kp,
    useId: Eh,
    useHostTransitionStatus: ac,
    useFormState: ih,
    useActionState: ih,
    useOptimistic: function(e, t) {
      var a = at();
      return Pp(a, ke, e, t);
    },
    useMemoCache: Zs,
    useCacheRefresh: Ch
  };
  rc.useEffectEvent = fh;
  var Mh = {
    readContext: yt,
    use: xo,
    useCallback: gh,
    useContext: yt,
    useEffect: Ps,
    useImperativeHandle: mh,
    useInsertionEffect: dh,
    useLayoutEffect: ph,
    useMemo: yh,
    useReducer: Ws,
    useRef: sh,
    useState: function() {
      return Ws(Zn);
    },
    useDebugValue: ec,
    useDeferredValue: function(e, t) {
      var a = at();
      return ke === null ? tc(a, e, t) : vh(
        a,
        ke.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Ws(Zn)[0], t = at().memoizedState;
      return [
        typeof e == "boolean" ? e : Gr(e),
        t
      ];
    },
    useSyncExternalStore: Kp,
    useId: Eh,
    useHostTransitionStatus: ac,
    useFormState: uh,
    useActionState: uh,
    useOptimistic: function(e, t) {
      var a = at();
      return ke !== null ? Pp(a, ke, e, t) : (a.baseState = e, [e, a.queue.dispatch]);
    },
    useMemoCache: Zs,
    useCacheRefresh: Ch
  };
  Mh.useEffectEvent = fh;
  function ic(e, t, a, r) {
    t = e.memoizedState, a = a(r, t), a = a == null ? t : y({}, t, a), e.memoizedState = a, e.lanes === 0 && (e.updateQueue.baseState = a);
  }
  var oc = {
    enqueueSetState: function(e, t, a) {
      e = e._reactInternals;
      var r = Jt(), u = va(r);
      u.payload = t, a != null && (u.callback = a), t = ba(e, u, r), t !== null && (kt(t, e, r), Hr(t, e, r));
    },
    enqueueReplaceState: function(e, t, a) {
      e = e._reactInternals;
      var r = Jt(), u = va(r);
      u.tag = 1, u.payload = t, a != null && (u.callback = a), t = ba(e, u, r), t !== null && (kt(t, e, r), Hr(t, e, r));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var a = Jt(), r = va(a);
      r.tag = 2, t != null && (r.callback = t), t = ba(e, r, a), t !== null && (kt(t, e, a), Hr(t, e, a));
    }
  };
  function zh(e, t, a, r, u, c, p) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, c, p) : t.prototype && t.prototype.isPureReactComponent ? !_r(a, r) || !_r(u, c) : !0;
  }
  function wh(e, t, a, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(a, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(a, r), t.state !== e && oc.enqueueReplaceState(t, t.state, null);
  }
  function ol(e, t) {
    var a = t;
    if ("ref" in t) {
      a = {};
      for (var r in t)
        r !== "ref" && (a[r] = t[r]);
    }
    if (e = e.defaultProps) {
      a === t && (a = y({}, a));
      for (var u in e)
        a[u] === void 0 && (a[u] = e[u]);
    }
    return a;
  }
  function _h(e) {
    no(e);
  }
  function Dh(e) {
    console.error(e);
  }
  function Nh(e) {
    no(e);
  }
  function Ao(e, t) {
    try {
      var a = e.onUncaughtError;
      a(t.value, { componentStack: t.stack });
    } catch (r) {
      setTimeout(function() {
        throw r;
      });
    }
  }
  function Bh(e, t, a) {
    try {
      var r = e.onCaughtError;
      r(a.value, {
        componentStack: a.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function uc(e, t, a) {
    return a = va(a), a.tag = 3, a.payload = { element: null }, a.callback = function() {
      Ao(e, t);
    }, a;
  }
  function Uh(e) {
    return e = va(e), e.tag = 3, e;
  }
  function kh(e, t, a, r) {
    var u = a.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var c = r.value;
      e.payload = function() {
        return u(c);
      }, e.callback = function() {
        Bh(t, a, r);
      };
    }
    var p = a.stateNode;
    p !== null && typeof p.componentDidCatch == "function" && (e.callback = function() {
      Bh(t, a, r), typeof u != "function" && (Ra === null ? Ra = /* @__PURE__ */ new Set([this]) : Ra.add(this));
      var b = r.stack;
      this.componentDidCatch(r.value, {
        componentStack: b !== null ? b : ""
      });
    });
  }
  function zb(e, t, a, r, u) {
    if (a.flags |= 32768, r !== null && typeof r == "object" && typeof r.then == "function") {
      if (t = a.alternate, t !== null && Ul(
        t,
        a,
        u,
        !0
      ), a = Xt.current, a !== null) {
        switch (a.tag) {
          case 31:
          case 13:
            return cn === null ? jo() : a.alternate === null && Ie === 0 && (Ie = 3), a.flags &= -257, a.flags |= 65536, a.lanes = u, r === po ? a.flags |= 16384 : (t = a.updateQueue, t === null ? a.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), Nc(e, r, u)), !1;
          case 22:
            return a.flags |= 65536, r === po ? a.flags |= 16384 : (t = a.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([r])
            }, a.updateQueue = t) : (a = t.retryQueue, a === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : a.add(r)), Nc(e, r, u)), !1;
        }
        throw Error(o(435, a.tag));
      }
      return Nc(e, r, u), jo(), !1;
    }
    if (Ae)
      return t = Xt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = u, r !== Os && (e = Error(o(422), { cause: r }), Br(rn(e, a)))) : (r !== Os && (t = Error(o(423), {
        cause: r
      }), Br(
        rn(t, a)
      )), e = e.current.alternate, e.flags |= 65536, u &= -u, e.lanes |= u, r = rn(r, a), u = uc(
        e.stateNode,
        r,
        u
      ), js(e, u), Ie !== 4 && (Ie = 2)), !1;
    var c = Error(o(520), { cause: r });
    if (c = rn(c, a), Pr === null ? Pr = [c] : Pr.push(c), Ie !== 4 && (Ie = 2), t === null) return !0;
    r = rn(r, a), a = t;
    do {
      switch (a.tag) {
        case 3:
          return a.flags |= 65536, e = u & -u, a.lanes |= e, e = uc(a.stateNode, r, e), js(a, e), !1;
        case 1:
          if (t = a.type, c = a.stateNode, (a.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || c !== null && typeof c.componentDidCatch == "function" && (Ra === null || !Ra.has(c))))
            return a.flags |= 65536, u &= -u, a.lanes |= u, u = Uh(u), kh(
              u,
              e,
              a,
              r
            ), js(a, u), !1;
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var sc = Error(o(461)), ut = !1;
  function vt(e, t, a, r) {
    t.child = e === null ? $p(t, null, a, r) : rl(
      t,
      e.child,
      a,
      r
    );
  }
  function Lh(e, t, a, r, u) {
    a = a.render;
    var c = t.ref;
    if ("ref" in r) {
      var p = {};
      for (var b in r)
        b !== "ref" && (p[b] = r[b]);
    } else p = r;
    return tl(t), r = Vs(
      e,
      t,
      a,
      p,
      c,
      u
    ), b = Xs(), e !== null && !ut ? (Qs(e, t, u), Jn(e, t, u)) : (Ae && b && Rs(t), t.flags |= 1, vt(e, t, r, u), t.child);
  }
  function jh(e, t, a, r, u) {
    if (e === null) {
      var c = a.type;
      return typeof c == "function" && !Es(c) && c.defaultProps === void 0 && a.compare === null ? (t.tag = 15, t.type = c, Hh(
        e,
        t,
        c,
        r,
        u
      )) : (e = io(
        a.type,
        null,
        r,
        t,
        t.mode,
        u
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (c = e.child, !yc(e, u)) {
      var p = c.memoizedProps;
      if (a = a.compare, a = a !== null ? a : _r, a(p, r) && e.ref === t.ref)
        return Jn(e, t, u);
    }
    return t.flags |= 1, e = Gn(c, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Hh(e, t, a, r, u) {
    if (e !== null) {
      var c = e.memoizedProps;
      if (_r(c, r) && e.ref === t.ref)
        if (ut = !1, t.pendingProps = r = c, yc(e, u))
          (e.flags & 131072) !== 0 && (ut = !0);
        else
          return t.lanes = e.lanes, Jn(e, t, u);
    }
    return cc(
      e,
      t,
      a,
      r,
      u
    );
  }
  function $h(e, t, a, r) {
    var u = r.children, c = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), r.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (c = c !== null ? c.baseLanes | a : a, e !== null) {
          for (r = t.child = e.child, u = 0; r !== null; )
            u = u | r.lanes | r.childLanes, r = r.sibling;
          r = u & ~c;
        } else r = 0, t.child = null;
        return qh(
          e,
          t,
          c,
          a,
          r
        );
      }
      if ((a & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && co(
          t,
          c !== null ? c.cachePool : null
        ), c !== null ? Gp(t, c) : $s(), Vp(t);
      else
        return r = t.lanes = 536870912, qh(
          e,
          t,
          c !== null ? c.baseLanes | a : a,
          a,
          r
        );
    } else
      c !== null ? (co(t, c.cachePool), Gp(t, c), xa(), t.memoizedState = null) : (e !== null && co(t, null), $s(), xa());
    return vt(e, t, u, a), t.child;
  }
  function Qr(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function qh(e, t, a, r, u) {
    var c = Bs();
    return c = c === null ? null : { parent: it._currentValue, pool: c }, t.memoizedState = {
      baseLanes: a,
      cachePool: c
    }, e !== null && co(t, null), $s(), Vp(t), e !== null && Ul(e, t, r, !0), t.childLanes = u, null;
  }
  function Oo(e, t) {
    return t = zo(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Yh(e, t, a) {
    return rl(t, e.child, null, a), e = Oo(t, t.pendingProps), e.flags |= 2, Qt(t), t.memoizedState = null, e;
  }
  function wb(e, t, a) {
    var r = t.pendingProps, u = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (Ae) {
        if (r.mode === "hidden")
          return e = Oo(t, r), t.lanes = 536870912, Qr(null, e);
        if (Ys(t), (e = Xe) ? (e = eg(
          e,
          sn
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: pa !== null ? { id: Rn, overflow: An } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = Rp(e), a.return = t, t.child = a, gt = t, Xe = null)) : e = null, e === null) throw ma(t);
        return t.lanes = 536870912, null;
      }
      return Oo(t, r);
    }
    var c = e.memoizedState;
    if (c !== null) {
      var p = c.dehydrated;
      if (Ys(t), u)
        if (t.flags & 256)
          t.flags &= -257, t = Yh(
            e,
            t,
            a
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(o(558));
      else if (ut || Ul(e, t, a, !1), u = (a & e.childLanes) !== 0, ut || u) {
        if (r = qe, r !== null && (p = Dd(r, a), p !== 0 && p !== c.retryLane))
          throw c.retryLane = p, Fa(e, p), kt(r, e, p), sc;
        jo(), t = Yh(
          e,
          t,
          a
        );
      } else
        e = c.treeContext, Xe = fn(p.nextSibling), gt = t, Ae = !0, ha = null, sn = !1, e !== null && Mp(t, e), t = Oo(t, r), t.flags |= 4096;
      return t;
    }
    return e = Gn(e.child, {
      mode: r.mode,
      children: r.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Mo(e, t) {
    var a = t.ref;
    if (a === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object")
        throw Error(o(284));
      (e === null || e.ref !== a) && (t.flags |= 4194816);
    }
  }
  function cc(e, t, a, r, u) {
    return tl(t), a = Vs(
      e,
      t,
      a,
      r,
      void 0,
      u
    ), r = Xs(), e !== null && !ut ? (Qs(e, t, u), Jn(e, t, u)) : (Ae && r && Rs(t), t.flags |= 1, vt(e, t, a, u), t.child);
  }
  function Gh(e, t, a, r, u, c) {
    return tl(t), t.updateQueue = null, a = Qp(
      t,
      r,
      a,
      u
    ), Xp(e), r = Xs(), e !== null && !ut ? (Qs(e, t, c), Jn(e, t, c)) : (Ae && r && Rs(t), t.flags |= 1, vt(e, t, a, c), t.child);
  }
  function Vh(e, t, a, r, u) {
    if (tl(t), t.stateNode === null) {
      var c = _l, p = a.contextType;
      typeof p == "object" && p !== null && (c = yt(p)), c = new a(r, c), t.memoizedState = c.state !== null && c.state !== void 0 ? c.state : null, c.updater = oc, t.stateNode = c, c._reactInternals = t, c = t.stateNode, c.props = r, c.state = t.memoizedState, c.refs = {}, ks(t), p = a.contextType, c.context = typeof p == "object" && p !== null ? yt(p) : _l, c.state = t.memoizedState, p = a.getDerivedStateFromProps, typeof p == "function" && (ic(
        t,
        a,
        p,
        r
      ), c.state = t.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof c.getSnapshotBeforeUpdate == "function" || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (p = c.state, typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount(), p !== c.state && oc.enqueueReplaceState(c, c.state, null), qr(t, r, c, u), $r(), c.state = t.memoizedState), typeof c.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
    } else if (e === null) {
      c = t.stateNode;
      var b = t.memoizedProps, A = ol(a, b);
      c.props = A;
      var L = c.context, V = a.contextType;
      p = _l, typeof V == "object" && V !== null && (p = yt(V));
      var J = a.getDerivedStateFromProps;
      V = typeof J == "function" || typeof c.getSnapshotBeforeUpdate == "function", b = t.pendingProps !== b, V || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (b || L !== p) && wh(
        t,
        c,
        r,
        p
      ), ya = !1;
      var j = t.memoizedState;
      c.state = j, qr(t, r, c, u), $r(), L = t.memoizedState, b || j !== L || ya ? (typeof J == "function" && (ic(
        t,
        a,
        J,
        r
      ), L = t.memoizedState), (A = ya || zh(
        t,
        a,
        A,
        r,
        j,
        L,
        p
      )) ? (V || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount()), typeof c.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof c.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = L), c.props = r, c.state = L, c.context = p, r = A) : (typeof c.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      c = t.stateNode, Ls(e, t), p = t.memoizedProps, V = ol(a, p), c.props = V, J = t.pendingProps, j = c.context, L = a.contextType, A = _l, typeof L == "object" && L !== null && (A = yt(L)), b = a.getDerivedStateFromProps, (L = typeof b == "function" || typeof c.getSnapshotBeforeUpdate == "function") || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (p !== J || j !== A) && wh(
        t,
        c,
        r,
        A
      ), ya = !1, j = t.memoizedState, c.state = j, qr(t, r, c, u), $r();
      var q = t.memoizedState;
      p !== J || j !== q || ya || e !== null && e.dependencies !== null && uo(e.dependencies) ? (typeof b == "function" && (ic(
        t,
        a,
        b,
        r
      ), q = t.memoizedState), (V = ya || zh(
        t,
        a,
        V,
        r,
        j,
        q,
        A
      ) || e !== null && e.dependencies !== null && uo(e.dependencies)) ? (L || typeof c.UNSAFE_componentWillUpdate != "function" && typeof c.componentWillUpdate != "function" || (typeof c.componentWillUpdate == "function" && c.componentWillUpdate(r, q, A), typeof c.UNSAFE_componentWillUpdate == "function" && c.UNSAFE_componentWillUpdate(
        r,
        q,
        A
      )), typeof c.componentDidUpdate == "function" && (t.flags |= 4), typeof c.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof c.componentDidUpdate != "function" || p === e.memoizedProps && j === e.memoizedState || (t.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || p === e.memoizedProps && j === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = q), c.props = r, c.state = q, c.context = A, r = V) : (typeof c.componentDidUpdate != "function" || p === e.memoizedProps && j === e.memoizedState || (t.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || p === e.memoizedProps && j === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return c = r, Mo(e, t), r = (t.flags & 128) !== 0, c || r ? (c = t.stateNode, a = r && typeof a.getDerivedStateFromError != "function" ? null : c.render(), t.flags |= 1, e !== null && r ? (t.child = rl(
      t,
      e.child,
      null,
      u
    ), t.child = rl(
      t,
      null,
      a,
      u
    )) : vt(e, t, a, u), t.memoizedState = c.state, e = t.child) : e = Jn(
      e,
      t,
      u
    ), e;
  }
  function Xh(e, t, a, r) {
    return Pa(), t.flags |= 256, vt(e, t, a, r), t.child;
  }
  var fc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function dc(e) {
    return { baseLanes: e, cachePool: Bp() };
  }
  function pc(e, t, a) {
    return e = e !== null ? e.childLanes & ~a : 0, t && (e |= Zt), e;
  }
  function Qh(e, t, a) {
    var r = t.pendingProps, u = !1, c = (t.flags & 128) !== 0, p;
    if ((p = c) || (p = e !== null && e.memoizedState === null ? !1 : (nt.current & 2) !== 0), p && (u = !0, t.flags &= -129), p = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (Ae) {
        if (u ? Sa(t) : xa(), (e = Xe) ? (e = eg(
          e,
          sn
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: pa !== null ? { id: Rn, overflow: An } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = Rp(e), a.return = t, t.child = a, gt = t, Xe = null)) : e = null, e === null) throw ma(t);
        return Jc(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      var b = r.children;
      return r = r.fallback, u ? (xa(), u = t.mode, b = zo(
        { mode: "hidden", children: b },
        u
      ), r = Ia(
        r,
        u,
        a,
        null
      ), b.return = t, r.return = t, b.sibling = r, t.child = b, r = t.child, r.memoizedState = dc(a), r.childLanes = pc(
        e,
        p,
        a
      ), t.memoizedState = fc, Qr(null, r)) : (Sa(t), hc(t, b));
    }
    var A = e.memoizedState;
    if (A !== null && (b = A.dehydrated, b !== null)) {
      if (c)
        t.flags & 256 ? (Sa(t), t.flags &= -257, t = mc(
          e,
          t,
          a
        )) : t.memoizedState !== null ? (xa(), t.child = e.child, t.flags |= 128, t = null) : (xa(), b = r.fallback, u = t.mode, r = zo(
          { mode: "visible", children: r.children },
          u
        ), b = Ia(
          b,
          u,
          a,
          null
        ), b.flags |= 2, r.return = t, b.return = t, r.sibling = b, t.child = r, rl(
          t,
          e.child,
          null,
          a
        ), r = t.child, r.memoizedState = dc(a), r.childLanes = pc(
          e,
          p,
          a
        ), t.memoizedState = fc, t = Qr(null, r));
      else if (Sa(t), Jc(b)) {
        if (p = b.nextSibling && b.nextSibling.dataset, p) var L = p.dgst;
        p = L, r = Error(o(419)), r.stack = "", r.digest = p, Br({ value: r, source: null, stack: null }), t = mc(
          e,
          t,
          a
        );
      } else if (ut || Ul(e, t, a, !1), p = (a & e.childLanes) !== 0, ut || p) {
        if (p = qe, p !== null && (r = Dd(p, a), r !== 0 && r !== A.retryLane))
          throw A.retryLane = r, Fa(e, r), kt(p, e, r), sc;
        Zc(b) || jo(), t = mc(
          e,
          t,
          a
        );
      } else
        Zc(b) ? (t.flags |= 192, t.child = e.child, t = null) : (e = A.treeContext, Xe = fn(
          b.nextSibling
        ), gt = t, Ae = !0, ha = null, sn = !1, e !== null && Mp(t, e), t = hc(
          t,
          r.children
        ), t.flags |= 4096);
      return t;
    }
    return u ? (xa(), b = r.fallback, u = t.mode, A = e.child, L = A.sibling, r = Gn(A, {
      mode: "hidden",
      children: r.children
    }), r.subtreeFlags = A.subtreeFlags & 65011712, L !== null ? b = Gn(
      L,
      b
    ) : (b = Ia(
      b,
      u,
      a,
      null
    ), b.flags |= 2), b.return = t, r.return = t, r.sibling = b, t.child = r, Qr(null, r), r = t.child, b = e.child.memoizedState, b === null ? b = dc(a) : (u = b.cachePool, u !== null ? (A = it._currentValue, u = u.parent !== A ? { parent: A, pool: A } : u) : u = Bp(), b = {
      baseLanes: b.baseLanes | a,
      cachePool: u
    }), r.memoizedState = b, r.childLanes = pc(
      e,
      p,
      a
    ), t.memoizedState = fc, Qr(e.child, r)) : (Sa(t), a = e.child, e = a.sibling, a = Gn(a, {
      mode: "visible",
      children: r.children
    }), a.return = t, a.sibling = null, e !== null && (p = t.deletions, p === null ? (t.deletions = [e], t.flags |= 16) : p.push(e)), t.child = a, t.memoizedState = null, a);
  }
  function hc(e, t) {
    return t = zo(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function zo(e, t) {
    return e = Vt(22, e, null, t), e.lanes = 0, e;
  }
  function mc(e, t, a) {
    return rl(t, e.child, null, a), e = hc(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function Kh(e, t, a) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), ws(e.return, t, a);
  }
  function gc(e, t, a, r, u, c) {
    var p = e.memoizedState;
    p === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: r,
      tail: a,
      tailMode: u,
      treeForkCount: c
    } : (p.isBackwards = t, p.rendering = null, p.renderingStartTime = 0, p.last = r, p.tail = a, p.tailMode = u, p.treeForkCount = c);
  }
  function Zh(e, t, a) {
    var r = t.pendingProps, u = r.revealOrder, c = r.tail;
    r = r.children;
    var p = nt.current, b = (p & 2) !== 0;
    if (b ? (p = p & 1 | 2, t.flags |= 128) : p &= 1, te(nt, p), vt(e, t, r, a), r = Ae ? Nr : 0, !b && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && Kh(e, a, t);
        else if (e.tag === 19)
          Kh(e, a, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t)
            break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    switch (u) {
      case "forwards":
        for (a = t.child, u = null; a !== null; )
          e = a.alternate, e !== null && yo(e) === null && (u = a), a = a.sibling;
        a = u, a === null ? (u = t.child, t.child = null) : (u = a.sibling, a.sibling = null), gc(
          t,
          !1,
          u,
          a,
          c,
          r
        );
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (a = null, u = t.child, t.child = null; u !== null; ) {
          if (e = u.alternate, e !== null && yo(e) === null) {
            t.child = u;
            break;
          }
          e = u.sibling, u.sibling = a, a = u, u = e;
        }
        gc(
          t,
          !0,
          a,
          null,
          c,
          r
        );
        break;
      case "together":
        gc(
          t,
          !1,
          null,
          null,
          void 0,
          r
        );
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function Jn(e, t, a) {
    if (e !== null && (t.dependencies = e.dependencies), Ta |= t.lanes, (a & t.childLanes) === 0)
      if (e !== null) {
        if (Ul(
          e,
          t,
          a,
          !1
        ), (a & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(o(153));
    if (t.child !== null) {
      for (e = t.child, a = Gn(e, e.pendingProps), t.child = a, a.return = t; e.sibling !== null; )
        e = e.sibling, a = a.sibling = Gn(e, e.pendingProps), a.return = t;
      a.sibling = null;
    }
    return t.child;
  }
  function yc(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && uo(e)));
  }
  function _b(e, t, a) {
    switch (t.tag) {
      case 3:
        We(t, t.stateNode.containerInfo), ga(t, it, e.memoizedState.cache), Pa();
        break;
      case 27:
      case 5:
        vn(t);
        break;
      case 4:
        We(t, t.stateNode.containerInfo);
        break;
      case 10:
        ga(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Ys(t), null;
        break;
      case 13:
        var r = t.memoizedState;
        if (r !== null)
          return r.dehydrated !== null ? (Sa(t), t.flags |= 128, null) : (a & t.child.childLanes) !== 0 ? Qh(e, t, a) : (Sa(t), e = Jn(
            e,
            t,
            a
          ), e !== null ? e.sibling : null);
        Sa(t);
        break;
      case 19:
        var u = (e.flags & 128) !== 0;
        if (r = (a & t.childLanes) !== 0, r || (Ul(
          e,
          t,
          a,
          !1
        ), r = (a & t.childLanes) !== 0), u) {
          if (r)
            return Zh(
              e,
              t,
              a
            );
          t.flags |= 128;
        }
        if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), te(nt, nt.current), r) break;
        return null;
      case 22:
        return t.lanes = 0, $h(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        ga(t, it, e.memoizedState.cache);
    }
    return Jn(e, t, a);
  }
  function Jh(e, t, a) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        ut = !0;
      else {
        if (!yc(e, a) && (t.flags & 128) === 0)
          return ut = !1, _b(
            e,
            t,
            a
          );
        ut = (e.flags & 131072) !== 0;
      }
    else
      ut = !1, Ae && (t.flags & 1048576) !== 0 && Op(t, Nr, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var r = t.pendingProps;
          if (e = al(t.elementType), t.type = e, typeof e == "function")
            Es(e) ? (r = ol(e, r), t.tag = 1, t = Vh(
              null,
              t,
              e,
              r,
              a
            )) : (t.tag = 0, t = cc(
              null,
              t,
              e,
              r,
              a
            ));
          else {
            if (e != null) {
              var u = e.$$typeof;
              if (u === U) {
                t.tag = 11, t = Lh(
                  null,
                  t,
                  e,
                  r,
                  a
                );
                break e;
              } else if (u === $) {
                t.tag = 14, t = jh(
                  null,
                  t,
                  e,
                  r,
                  a
                );
                break e;
              }
            }
            throw t = ie(e) || e, Error(o(306, t, ""));
          }
        }
        return t;
      case 0:
        return cc(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 1:
        return r = t.type, u = ol(
          r,
          t.pendingProps
        ), Vh(
          e,
          t,
          r,
          u,
          a
        );
      case 3:
        e: {
          if (We(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(o(387));
          r = t.pendingProps;
          var c = t.memoizedState;
          u = c.element, Ls(e, t), qr(t, r, null, a);
          var p = t.memoizedState;
          if (r = p.cache, ga(t, it, r), r !== c.cache && _s(
            t,
            [it],
            a,
            !0
          ), $r(), r = p.element, c.isDehydrated)
            if (c = {
              element: r,
              isDehydrated: !1,
              cache: p.cache
            }, t.updateQueue.baseState = c, t.memoizedState = c, t.flags & 256) {
              t = Xh(
                e,
                t,
                r,
                a
              );
              break e;
            } else if (r !== u) {
              u = rn(
                Error(o(424)),
                t
              ), Br(u), t = Xh(
                e,
                t,
                r,
                a
              );
              break e;
            } else {
              switch (e = t.stateNode.containerInfo, e.nodeType) {
                case 9:
                  e = e.body;
                  break;
                default:
                  e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
              }
              for (Xe = fn(e.firstChild), gt = t, Ae = !0, ha = null, sn = !0, a = $p(
                t,
                null,
                r,
                a
              ), t.child = a; a; )
                a.flags = a.flags & -3 | 4096, a = a.sibling;
            }
          else {
            if (Pa(), r === u) {
              t = Jn(
                e,
                t,
                a
              );
              break e;
            }
            vt(e, t, r, a);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Mo(e, t), e === null ? (a = ig(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = a : Ae || (a = t.type, e = t.pendingProps, r = Xo(
          he.current
        ).createElement(a), r[mt] = t, r[wt] = e, bt(r, a, e), dt(r), t.stateNode = r) : t.memoizedState = ig(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return vn(t), e === null && Ae && (r = t.stateNode = ag(
          t.type,
          t.pendingProps,
          he.current
        ), gt = t, sn = !0, u = Xe, za(t.type) ? (Wc = u, Xe = fn(r.firstChild)) : Xe = u), vt(
          e,
          t,
          t.pendingProps.children,
          a
        ), Mo(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && Ae && ((u = r = Xe) && (r = o1(
          r,
          t.type,
          t.pendingProps,
          sn
        ), r !== null ? (t.stateNode = r, gt = t, Xe = fn(r.firstChild), sn = !1, u = !0) : u = !1), u || ma(t)), vn(t), u = t.type, c = t.pendingProps, p = e !== null ? e.memoizedProps : null, r = c.children, Xc(u, c) ? r = null : p !== null && Xc(u, p) && (t.flags |= 32), t.memoizedState !== null && (u = Vs(
          e,
          t,
          Eb,
          null,
          null,
          a
        ), oi._currentValue = u), Mo(e, t), vt(e, t, r, a), t.child;
      case 6:
        return e === null && Ae && ((e = a = Xe) && (a = u1(
          a,
          t.pendingProps,
          sn
        ), a !== null ? (t.stateNode = a, gt = t, Xe = null, e = !0) : e = !1), e || ma(t)), null;
      case 13:
        return Qh(e, t, a);
      case 4:
        return We(
          t,
          t.stateNode.containerInfo
        ), r = t.pendingProps, e === null ? t.child = rl(
          t,
          null,
          r,
          a
        ) : vt(e, t, r, a), t.child;
      case 11:
        return Lh(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 7:
        return vt(
          e,
          t,
          t.pendingProps,
          a
        ), t.child;
      case 8:
        return vt(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 12:
        return vt(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 10:
        return r = t.pendingProps, ga(t, t.type, r.value), vt(e, t, r.children, a), t.child;
      case 9:
        return u = t.type._context, r = t.pendingProps.children, tl(t), u = yt(u), r = r(u), t.flags |= 1, vt(e, t, r, a), t.child;
      case 14:
        return jh(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 15:
        return Hh(
          e,
          t,
          t.type,
          t.pendingProps,
          a
        );
      case 19:
        return Zh(e, t, a);
      case 31:
        return wb(e, t, a);
      case 22:
        return $h(
          e,
          t,
          a,
          t.pendingProps
        );
      case 24:
        return tl(t), r = yt(it), e === null ? (u = Bs(), u === null && (u = qe, c = Ds(), u.pooledCache = c, c.refCount++, c !== null && (u.pooledCacheLanes |= a), u = c), t.memoizedState = { parent: r, cache: u }, ks(t), ga(t, it, u)) : ((e.lanes & a) !== 0 && (Ls(e, t), qr(t, null, null, a), $r()), u = e.memoizedState, c = t.memoizedState, u.parent !== r ? (u = { parent: r, cache: r }, t.memoizedState = u, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = u), ga(t, it, r)) : (r = c.cache, ga(t, it, r), r !== u.cache && _s(
          t,
          [it],
          a,
          !0
        ))), vt(
          e,
          t,
          t.pendingProps.children,
          a
        ), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(o(156, t.tag));
  }
  function Wn(e) {
    e.flags |= 4;
  }
  function vc(e, t, a, r, u) {
    if ((t = (e.mode & 32) !== 0) && (t = !1), t) {
      if (e.flags |= 16777216, (u & 335544128) === u)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Em()) e.flags |= 8192;
        else
          throw ll = po, Us;
    } else e.flags &= -16777217;
  }
  function Wh(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !fg(t))
      if (Em()) e.flags |= 8192;
      else
        throw ll = po, Us;
  }
  function wo(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? zd() : 536870912, e.lanes |= t, Kl |= t);
  }
  function Kr(e, t) {
    if (!Ae)
      switch (e.tailMode) {
        case "hidden":
          t = e.tail;
          for (var a = null; t !== null; )
            t.alternate !== null && (a = t), t = t.sibling;
          a === null ? e.tail = null : a.sibling = null;
          break;
        case "collapsed":
          a = e.tail;
          for (var r = null; a !== null; )
            a.alternate !== null && (r = a), a = a.sibling;
          r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
      }
  }
  function Qe(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, a = 0, r = 0;
    if (t)
      for (var u = e.child; u !== null; )
        a |= u.lanes | u.childLanes, r |= u.subtreeFlags & 65011712, r |= u.flags & 65011712, u.return = e, u = u.sibling;
    else
      for (u = e.child; u !== null; )
        a |= u.lanes | u.childLanes, r |= u.subtreeFlags, r |= u.flags, u.return = e, u = u.sibling;
    return e.subtreeFlags |= r, e.childLanes = a, t;
  }
  function Db(e, t, a) {
    var r = t.pendingProps;
    switch (As(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Qe(t), null;
      case 1:
        return Qe(t), null;
      case 3:
        return a = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), Qn(it), $e(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (e === null || e.child === null) && (Bl(t) ? Wn(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Ms())), Qe(t), null;
      case 26:
        var u = t.type, c = t.memoizedState;
        return e === null ? (Wn(t), c !== null ? (Qe(t), Wh(t, c)) : (Qe(t), vc(
          t,
          u,
          null,
          r,
          a
        ))) : c ? c !== e.memoizedState ? (Wn(t), Qe(t), Wh(t, c)) : (Qe(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== r && Wn(t), Qe(t), vc(
          t,
          u,
          e,
          r,
          a
        )), null;
      case 27:
        if (ht(t), a = he.current, u = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== r && Wn(t);
        else {
          if (!r) {
            if (t.stateNode === null)
              throw Error(o(166));
            return Qe(t), null;
          }
          e = ae.current, Bl(t) ? zp(t) : (e = ag(u, r, a), t.stateNode = e, Wn(t));
        }
        return Qe(t), null;
      case 5:
        if (ht(t), u = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== r && Wn(t);
        else {
          if (!r) {
            if (t.stateNode === null)
              throw Error(o(166));
            return Qe(t), null;
          }
          if (c = ae.current, Bl(t))
            zp(t);
          else {
            var p = Xo(
              he.current
            );
            switch (c) {
              case 1:
                c = p.createElementNS(
                  "http://www.w3.org/2000/svg",
                  u
                );
                break;
              case 2:
                c = p.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  u
                );
                break;
              default:
                switch (u) {
                  case "svg":
                    c = p.createElementNS(
                      "http://www.w3.org/2000/svg",
                      u
                    );
                    break;
                  case "math":
                    c = p.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      u
                    );
                    break;
                  case "script":
                    c = p.createElement("div"), c.innerHTML = "<script><\/script>", c = c.removeChild(
                      c.firstChild
                    );
                    break;
                  case "select":
                    c = typeof r.is == "string" ? p.createElement("select", {
                      is: r.is
                    }) : p.createElement("select"), r.multiple ? c.multiple = !0 : r.size && (c.size = r.size);
                    break;
                  default:
                    c = typeof r.is == "string" ? p.createElement(u, { is: r.is }) : p.createElement(u);
                }
            }
            c[mt] = t, c[wt] = r;
            e: for (p = t.child; p !== null; ) {
              if (p.tag === 5 || p.tag === 6)
                c.appendChild(p.stateNode);
              else if (p.tag !== 4 && p.tag !== 27 && p.child !== null) {
                p.child.return = p, p = p.child;
                continue;
              }
              if (p === t) break e;
              for (; p.sibling === null; ) {
                if (p.return === null || p.return === t)
                  break e;
                p = p.return;
              }
              p.sibling.return = p.return, p = p.sibling;
            }
            t.stateNode = c;
            e: switch (bt(c, u, r), u) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                r = !!r.autoFocus;
                break e;
              case "img":
                r = !0;
                break e;
              default:
                r = !1;
            }
            r && Wn(t);
          }
        }
        return Qe(t), vc(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          a
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== r && Wn(t);
        else {
          if (typeof r != "string" && t.stateNode === null)
            throw Error(o(166));
          if (e = he.current, Bl(t)) {
            if (e = t.stateNode, a = t.memoizedProps, r = null, u = gt, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  r = u.memoizedProps;
              }
            e[mt] = t, e = !!(e.nodeValue === a || r !== null && r.suppressHydrationWarning === !0 || Qm(e.nodeValue, a)), e || ma(t, !0);
          } else
            e = Xo(e).createTextNode(
              r
            ), e[mt] = t, t.stateNode = e;
        }
        return Qe(t), null;
      case 31:
        if (a = t.memoizedState, e === null || e.memoizedState !== null) {
          if (r = Bl(t), a !== null) {
            if (e === null) {
              if (!r) throw Error(o(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(557));
              e[mt] = t;
            } else
              Pa(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Qe(t), e = !1;
          } else
            a = Ms(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), e = !0;
          if (!e)
            return t.flags & 256 ? (Qt(t), t) : (Qt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(o(558));
        }
        return Qe(t), null;
      case 13:
        if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (u = Bl(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!u) throw Error(o(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(o(317));
              u[mt] = t;
            } else
              Pa(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Qe(t), u = !1;
          } else
            u = Ms(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return t.flags & 256 ? (Qt(t), t) : (Qt(t), null);
        }
        return Qt(t), (t.flags & 128) !== 0 ? (t.lanes = a, t) : (a = r !== null, e = e !== null && e.memoizedState !== null, a && (r = t.child, u = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (u = r.alternate.memoizedState.cachePool.pool), c = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (c = r.memoizedState.cachePool.pool), c !== u && (r.flags |= 2048)), a !== e && a && (t.child.flags |= 8192), wo(t, t.updateQueue), Qe(t), null);
      case 4:
        return $e(), e === null && $c(t.stateNode.containerInfo), Qe(t), null;
      case 10:
        return Qn(t.type), Qe(t), null;
      case 19:
        if (G(nt), r = t.memoizedState, r === null) return Qe(t), null;
        if (u = (t.flags & 128) !== 0, c = r.rendering, c === null)
          if (u) Kr(r, !1);
          else {
            if (Ie !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (c = yo(e), c !== null) {
                  for (t.flags |= 128, Kr(r, !1), e = c.updateQueue, t.updateQueue = e, wo(t, e), t.subtreeFlags = 0, e = a, a = t.child; a !== null; )
                    Tp(a, e), a = a.sibling;
                  return te(
                    nt,
                    nt.current & 1 | 2
                  ), Ae && Vn(t, r.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            r.tail !== null && xt() > Uo && (t.flags |= 128, u = !0, Kr(r, !1), t.lanes = 4194304);
          }
        else {
          if (!u)
            if (e = yo(c), e !== null) {
              if (t.flags |= 128, u = !0, e = e.updateQueue, t.updateQueue = e, wo(t, e), Kr(r, !0), r.tail === null && r.tailMode === "hidden" && !c.alternate && !Ae)
                return Qe(t), null;
            } else
              2 * xt() - r.renderingStartTime > Uo && a !== 536870912 && (t.flags |= 128, u = !0, Kr(r, !1), t.lanes = 4194304);
          r.isBackwards ? (c.sibling = t.child, t.child = c) : (e = r.last, e !== null ? e.sibling = c : t.child = c, r.last = c);
        }
        return r.tail !== null ? (e = r.tail, r.rendering = e, r.tail = e.sibling, r.renderingStartTime = xt(), e.sibling = null, a = nt.current, te(
          nt,
          u ? a & 1 | 2 : a & 1
        ), Ae && Vn(t, r.treeForkCount), e) : (Qe(t), null);
      case 22:
      case 23:
        return Qt(t), qs(), r = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== r && (t.flags |= 8192) : r && (t.flags |= 8192), r ? (a & 536870912) !== 0 && (t.flags & 128) === 0 && (Qe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Qe(t), a = t.updateQueue, a !== null && wo(t, a.retryQueue), a = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== a && (t.flags |= 2048), e !== null && G(nl), null;
      case 24:
        return a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), Qn(it), Qe(t), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function Nb(e, t) {
    switch (As(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Qn(it), $e(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return ht(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Qt(t), t.alternate === null)
            throw Error(o(340));
          Pa();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Qt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(o(340));
          Pa();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return G(nt), null;
      case 4:
        return $e(), null;
      case 10:
        return Qn(t.type), null;
      case 22:
      case 23:
        return Qt(t), qs(), e !== null && G(nl), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Qn(it), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Fh(e, t) {
    switch (As(t), t.tag) {
      case 3:
        Qn(it), $e();
        break;
      case 26:
      case 27:
      case 5:
        ht(t);
        break;
      case 4:
        $e();
        break;
      case 31:
        t.memoizedState !== null && Qt(t);
        break;
      case 13:
        Qt(t);
        break;
      case 19:
        G(nt);
        break;
      case 10:
        Qn(t.type);
        break;
      case 22:
      case 23:
        Qt(t), qs(), e !== null && G(nl);
        break;
      case 24:
        Qn(it);
    }
  }
  function Zr(e, t) {
    try {
      var a = t.updateQueue, r = a !== null ? a.lastEffect : null;
      if (r !== null) {
        var u = r.next;
        a = u;
        do {
          if ((a.tag & e) === e) {
            r = void 0;
            var c = a.create, p = a.inst;
            r = c(), p.destroy = r;
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (b) {
      Ue(t, t.return, b);
    }
  }
  function Ea(e, t, a) {
    try {
      var r = t.updateQueue, u = r !== null ? r.lastEffect : null;
      if (u !== null) {
        var c = u.next;
        r = c;
        do {
          if ((r.tag & e) === e) {
            var p = r.inst, b = p.destroy;
            if (b !== void 0) {
              p.destroy = void 0, u = t;
              var A = a, L = b;
              try {
                L();
              } catch (V) {
                Ue(
                  u,
                  A,
                  V
                );
              }
            }
          }
          r = r.next;
        } while (r !== c);
      }
    } catch (V) {
      Ue(t, t.return, V);
    }
  }
  function Ih(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var a = e.stateNode;
      try {
        Yp(t, a);
      } catch (r) {
        Ue(e, e.return, r);
      }
    }
  }
  function Ph(e, t, a) {
    a.props = ol(
      e.type,
      e.memoizedProps
    ), a.state = e.memoizedState;
    try {
      a.componentWillUnmount();
    } catch (r) {
      Ue(e, t, r);
    }
  }
  function Jr(e, t) {
    try {
      var a = e.ref;
      if (a !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var r = e.stateNode;
            break;
          case 30:
            r = e.stateNode;
            break;
          default:
            r = e.stateNode;
        }
        typeof a == "function" ? e.refCleanup = a(r) : a.current = r;
      }
    } catch (u) {
      Ue(e, t, u);
    }
  }
  function On(e, t) {
    var a = e.ref, r = e.refCleanup;
    if (a !== null)
      if (typeof r == "function")
        try {
          r();
        } catch (u) {
          Ue(e, t, u);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (u) {
          Ue(e, t, u);
        }
      else a.current = null;
  }
  function em(e) {
    var t = e.type, a = e.memoizedProps, r = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          a.autoFocus && r.focus();
          break e;
        case "img":
          a.src ? r.src = a.src : a.srcSet && (r.srcset = a.srcSet);
      }
    } catch (u) {
      Ue(e, e.return, u);
    }
  }
  function bc(e, t, a) {
    try {
      var r = e.stateNode;
      t1(r, e.type, a, t), r[wt] = t;
    } catch (u) {
      Ue(e, e.return, u);
    }
  }
  function tm(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && za(e.type) || e.tag === 4;
  }
  function Sc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || tm(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && za(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function xc(e, t, a) {
    var r = e.tag;
    if (r === 5 || r === 6)
      e = e.stateNode, t ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(e, t) : (t = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, t.appendChild(e), a = a._reactRootContainer, a != null || t.onclick !== null || (t.onclick = qn));
    else if (r !== 4 && (r === 27 && za(e.type) && (a = e.stateNode, t = null), e = e.child, e !== null))
      for (xc(e, t, a), e = e.sibling; e !== null; )
        xc(e, t, a), e = e.sibling;
  }
  function _o(e, t, a) {
    var r = e.tag;
    if (r === 5 || r === 6)
      e = e.stateNode, t ? a.insertBefore(e, t) : a.appendChild(e);
    else if (r !== 4 && (r === 27 && za(e.type) && (a = e.stateNode), e = e.child, e !== null))
      for (_o(e, t, a), e = e.sibling; e !== null; )
        _o(e, t, a), e = e.sibling;
  }
  function nm(e) {
    var t = e.stateNode, a = e.memoizedProps;
    try {
      for (var r = e.type, u = t.attributes; u.length; )
        t.removeAttributeNode(u[0]);
      bt(t, r, a), t[mt] = e, t[wt] = a;
    } catch (c) {
      Ue(e, e.return, c);
    }
  }
  var Fn = !1, st = !1, Ec = !1, am = typeof WeakSet == "function" ? WeakSet : Set, pt = null;
  function Bb(e, t) {
    if (e = e.containerInfo, Gc = Io, e = mp(e), ms(e)) {
      if ("selectionStart" in e)
        var a = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          a = (a = e.ownerDocument) && a.defaultView || window;
          var r = a.getSelection && a.getSelection();
          if (r && r.rangeCount !== 0) {
            a = r.anchorNode;
            var u = r.anchorOffset, c = r.focusNode;
            r = r.focusOffset;
            try {
              a.nodeType, c.nodeType;
            } catch {
              a = null;
              break e;
            }
            var p = 0, b = -1, A = -1, L = 0, V = 0, J = e, j = null;
            t: for (; ; ) {
              for (var q; J !== a || u !== 0 && J.nodeType !== 3 || (b = p + u), J !== c || r !== 0 && J.nodeType !== 3 || (A = p + r), J.nodeType === 3 && (p += J.nodeValue.length), (q = J.firstChild) !== null; )
                j = J, J = q;
              for (; ; ) {
                if (J === e) break t;
                if (j === a && ++L === u && (b = p), j === c && ++V === r && (A = p), (q = J.nextSibling) !== null) break;
                J = j, j = J.parentNode;
              }
              J = q;
            }
            a = b === -1 || A === -1 ? null : { start: b, end: A };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (Vc = { focusedElem: e, selectionRange: a }, Io = !1, pt = t; pt !== null; )
      if (t = pt, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null)
        e.return = t, pt = e;
      else
        for (; pt !== null; ) {
          switch (t = pt, c = t.alternate, e = t.flags, t.tag) {
            case 0:
              if ((e & 4) !== 0 && (e = t.updateQueue, e = e !== null ? e.events : null, e !== null))
                for (a = 0; a < e.length; a++)
                  u = e[a], u.ref.impl = u.nextImpl;
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((e & 1024) !== 0 && c !== null) {
                e = void 0, a = t, u = c.memoizedProps, c = c.memoizedState, r = a.stateNode;
                try {
                  var oe = ol(
                    a.type,
                    u
                  );
                  e = r.getSnapshotBeforeUpdate(
                    oe,
                    c
                  ), r.__reactInternalSnapshotBeforeUpdate = e;
                } catch (de) {
                  Ue(
                    a,
                    a.return,
                    de
                  );
                }
              }
              break;
            case 3:
              if ((e & 1024) !== 0) {
                if (e = t.stateNode.containerInfo, a = e.nodeType, a === 9)
                  Kc(e);
                else if (a === 1)
                  switch (e.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      Kc(e);
                      break;
                    default:
                      e.textContent = "";
                  }
              }
              break;
            case 5:
            case 26:
            case 27:
            case 6:
            case 4:
            case 17:
              break;
            default:
              if ((e & 1024) !== 0) throw Error(o(163));
          }
          if (e = t.sibling, e !== null) {
            e.return = t.return, pt = e;
            break;
          }
          pt = t.return;
        }
  }
  function lm(e, t, a) {
    var r = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        Pn(e, a), r & 4 && Zr(5, a);
        break;
      case 1:
        if (Pn(e, a), r & 4)
          if (e = a.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (p) {
              Ue(a, a.return, p);
            }
          else {
            var u = ol(
              a.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                u,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (p) {
              Ue(
                a,
                a.return,
                p
              );
            }
          }
        r & 64 && Ih(a), r & 512 && Jr(a, a.return);
        break;
      case 3:
        if (Pn(e, a), r & 64 && (e = a.updateQueue, e !== null)) {
          if (t = null, a.child !== null)
            switch (a.child.tag) {
              case 27:
              case 5:
                t = a.child.stateNode;
                break;
              case 1:
                t = a.child.stateNode;
            }
          try {
            Yp(e, t);
          } catch (p) {
            Ue(a, a.return, p);
          }
        }
        break;
      case 27:
        t === null && r & 4 && nm(a);
      case 26:
      case 5:
        Pn(e, a), t === null && r & 4 && em(a), r & 512 && Jr(a, a.return);
        break;
      case 12:
        Pn(e, a);
        break;
      case 31:
        Pn(e, a), r & 4 && om(e, a);
        break;
      case 13:
        Pn(e, a), r & 4 && um(e, a), r & 64 && (e = a.memoizedState, e !== null && (e = e.dehydrated, e !== null && (a = Gb.bind(
          null,
          a
        ), s1(e, a))));
        break;
      case 22:
        if (r = a.memoizedState !== null || Fn, !r) {
          t = t !== null && t.memoizedState !== null || st, u = Fn;
          var c = st;
          Fn = r, (st = t) && !c ? ea(
            e,
            a,
            (a.subtreeFlags & 8772) !== 0
          ) : Pn(e, a), Fn = u, st = c;
        }
        break;
      case 30:
        break;
      default:
        Pn(e, a);
    }
  }
  function rm(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, rm(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Iu(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Ke = null, Dt = !1;
  function In(e, t, a) {
    for (a = a.child; a !== null; )
      im(e, t, a), a = a.sibling;
  }
  function im(e, t, a) {
    if (qt && typeof qt.onCommitFiberUnmount == "function")
      try {
        qt.onCommitFiberUnmount(At, a);
      } catch {
      }
    switch (a.tag) {
      case 26:
        st || On(a, t), In(
          e,
          t,
          a
        ), a.memoizedState ? a.memoizedState.count-- : a.stateNode && (a = a.stateNode, a.parentNode.removeChild(a));
        break;
      case 27:
        st || On(a, t);
        var r = Ke, u = Dt;
        za(a.type) && (Ke = a.stateNode, Dt = !1), In(
          e,
          t,
          a
        ), li(a.stateNode), Ke = r, Dt = u;
        break;
      case 5:
        st || On(a, t);
      case 6:
        if (r = Ke, u = Dt, Ke = null, In(
          e,
          t,
          a
        ), Ke = r, Dt = u, Ke !== null)
          if (Dt)
            try {
              (Ke.nodeType === 9 ? Ke.body : Ke.nodeName === "HTML" ? Ke.ownerDocument.body : Ke).removeChild(a.stateNode);
            } catch (c) {
              Ue(
                a,
                t,
                c
              );
            }
          else
            try {
              Ke.removeChild(a.stateNode);
            } catch (c) {
              Ue(
                a,
                t,
                c
              );
            }
        break;
      case 18:
        Ke !== null && (Dt ? (e = Ke, Im(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          a.stateNode
        ), tr(e)) : Im(Ke, a.stateNode));
        break;
      case 4:
        r = Ke, u = Dt, Ke = a.stateNode.containerInfo, Dt = !0, In(
          e,
          t,
          a
        ), Ke = r, Dt = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Ea(2, a, t), st || Ea(4, a, t), In(
          e,
          t,
          a
        );
        break;
      case 1:
        st || (On(a, t), r = a.stateNode, typeof r.componentWillUnmount == "function" && Ph(
          a,
          t,
          r
        )), In(
          e,
          t,
          a
        );
        break;
      case 21:
        In(
          e,
          t,
          a
        );
        break;
      case 22:
        st = (r = st) || a.memoizedState !== null, In(
          e,
          t,
          a
        ), st = r;
        break;
      default:
        In(
          e,
          t,
          a
        );
    }
  }
  function om(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        tr(e);
      } catch (a) {
        Ue(t, t.return, a);
      }
    }
  }
  function um(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        tr(e);
      } catch (a) {
        Ue(t, t.return, a);
      }
  }
  function Ub(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new am()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new am()), t;
      default:
        throw Error(o(435, e.tag));
    }
  }
  function Do(e, t) {
    var a = Ub(e);
    t.forEach(function(r) {
      if (!a.has(r)) {
        a.add(r);
        var u = Vb.bind(null, e, r);
        r.then(u, u);
      }
    });
  }
  function Nt(e, t) {
    var a = t.deletions;
    if (a !== null)
      for (var r = 0; r < a.length; r++) {
        var u = a[r], c = e, p = t, b = p;
        e: for (; b !== null; ) {
          switch (b.tag) {
            case 27:
              if (za(b.type)) {
                Ke = b.stateNode, Dt = !1;
                break e;
              }
              break;
            case 5:
              Ke = b.stateNode, Dt = !1;
              break e;
            case 3:
            case 4:
              Ke = b.stateNode.containerInfo, Dt = !0;
              break e;
          }
          b = b.return;
        }
        if (Ke === null) throw Error(o(160));
        im(c, p, u), Ke = null, Dt = !1, c = u.alternate, c !== null && (c.return = null), u.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        sm(t, e), t = t.sibling;
  }
  var xn = null;
  function sm(e, t) {
    var a = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        Nt(t, e), Bt(e), r & 4 && (Ea(3, e, e.return), Zr(3, e), Ea(5, e, e.return));
        break;
      case 1:
        Nt(t, e), Bt(e), r & 512 && (st || a === null || On(a, a.return)), r & 64 && Fn && (e = e.updateQueue, e !== null && (r = e.callbacks, r !== null && (a = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = a === null ? r : a.concat(r))));
        break;
      case 26:
        var u = xn;
        if (Nt(t, e), Bt(e), r & 512 && (st || a === null || On(a, a.return)), r & 4) {
          var c = a !== null ? a.memoizedState : null;
          if (r = e.memoizedState, a === null)
            if (r === null)
              if (e.stateNode === null) {
                e: {
                  r = e.type, a = e.memoizedProps, u = u.ownerDocument || u;
                  t: switch (r) {
                    case "title":
                      c = u.getElementsByTagName("title")[0], (!c || c[Er] || c[mt] || c.namespaceURI === "http://www.w3.org/2000/svg" || c.hasAttribute("itemprop")) && (c = u.createElement(r), u.head.insertBefore(
                        c,
                        u.querySelector("head > title")
                      )), bt(c, r, a), c[mt] = e, dt(c), r = c;
                      break e;
                    case "link":
                      var p = sg(
                        "link",
                        "href",
                        u
                      ).get(r + (a.href || ""));
                      if (p) {
                        for (var b = 0; b < p.length; b++)
                          if (c = p[b], c.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && c.getAttribute("rel") === (a.rel == null ? null : a.rel) && c.getAttribute("title") === (a.title == null ? null : a.title) && c.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                            p.splice(b, 1);
                            break t;
                          }
                      }
                      c = u.createElement(r), bt(c, r, a), u.head.appendChild(c);
                      break;
                    case "meta":
                      if (p = sg(
                        "meta",
                        "content",
                        u
                      ).get(r + (a.content || ""))) {
                        for (b = 0; b < p.length; b++)
                          if (c = p[b], c.getAttribute("content") === (a.content == null ? null : "" + a.content) && c.getAttribute("name") === (a.name == null ? null : a.name) && c.getAttribute("property") === (a.property == null ? null : a.property) && c.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && c.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                            p.splice(b, 1);
                            break t;
                          }
                      }
                      c = u.createElement(r), bt(c, r, a), u.head.appendChild(c);
                      break;
                    default:
                      throw Error(o(468, r));
                  }
                  c[mt] = e, dt(c), r = c;
                }
                e.stateNode = r;
              } else
                cg(
                  u,
                  e.type,
                  e.stateNode
                );
            else
              e.stateNode = ug(
                u,
                r,
                e.memoizedProps
              );
          else
            c !== r ? (c === null ? a.stateNode !== null && (a = a.stateNode, a.parentNode.removeChild(a)) : c.count--, r === null ? cg(
              u,
              e.type,
              e.stateNode
            ) : ug(
              u,
              r,
              e.memoizedProps
            )) : r === null && e.stateNode !== null && bc(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        }
        break;
      case 27:
        Nt(t, e), Bt(e), r & 512 && (st || a === null || On(a, a.return)), a !== null && r & 4 && bc(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (Nt(t, e), Bt(e), r & 512 && (st || a === null || On(a, a.return)), e.flags & 32) {
          u = e.stateNode;
          try {
            Tl(u, "");
          } catch (oe) {
            Ue(e, e.return, oe);
          }
        }
        r & 4 && e.stateNode != null && (u = e.memoizedProps, bc(
          e,
          u,
          a !== null ? a.memoizedProps : u
        )), r & 1024 && (Ec = !0);
        break;
      case 6:
        if (Nt(t, e), Bt(e), r & 4) {
          if (e.stateNode === null)
            throw Error(o(162));
          r = e.memoizedProps, a = e.stateNode;
          try {
            a.nodeValue = r;
          } catch (oe) {
            Ue(e, e.return, oe);
          }
        }
        break;
      case 3:
        if (Zo = null, u = xn, xn = Qo(t.containerInfo), Nt(t, e), xn = u, Bt(e), r & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            tr(t.containerInfo);
          } catch (oe) {
            Ue(e, e.return, oe);
          }
        Ec && (Ec = !1, cm(e));
        break;
      case 4:
        r = xn, xn = Qo(
          e.stateNode.containerInfo
        ), Nt(t, e), Bt(e), xn = r;
        break;
      case 12:
        Nt(t, e), Bt(e);
        break;
      case 31:
        Nt(t, e), Bt(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, Do(e, r)));
        break;
      case 13:
        Nt(t, e), Bt(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Bo = xt()), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, Do(e, r)));
        break;
      case 22:
        u = e.memoizedState !== null;
        var A = a !== null && a.memoizedState !== null, L = Fn, V = st;
        if (Fn = L || u, st = V || A, Nt(t, e), st = V, Fn = L, Bt(e), r & 8192)
          e: for (t = e.stateNode, t._visibility = u ? t._visibility & -2 : t._visibility | 1, u && (a === null || A || Fn || st || ul(e)), a = null, t = e; ; ) {
            if (t.tag === 5 || t.tag === 26) {
              if (a === null) {
                A = a = t;
                try {
                  if (c = A.stateNode, u)
                    p = c.style, typeof p.setProperty == "function" ? p.setProperty("display", "none", "important") : p.display = "none";
                  else {
                    b = A.stateNode;
                    var J = A.memoizedProps.style, j = J != null && J.hasOwnProperty("display") ? J.display : null;
                    b.style.display = j == null || typeof j == "boolean" ? "" : ("" + j).trim();
                  }
                } catch (oe) {
                  Ue(A, A.return, oe);
                }
              }
            } else if (t.tag === 6) {
              if (a === null) {
                A = t;
                try {
                  A.stateNode.nodeValue = u ? "" : A.memoizedProps;
                } catch (oe) {
                  Ue(A, A.return, oe);
                }
              }
            } else if (t.tag === 18) {
              if (a === null) {
                A = t;
                try {
                  var q = A.stateNode;
                  u ? Pm(q, !0) : Pm(A.stateNode, !1);
                } catch (oe) {
                  Ue(A, A.return, oe);
                }
              }
            } else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
              t.child.return = t, t = t.child;
              continue;
            }
            if (t === e) break e;
            for (; t.sibling === null; ) {
              if (t.return === null || t.return === e) break e;
              a === t && (a = null), t = t.return;
            }
            a === t && (a = null), t.sibling.return = t.return, t = t.sibling;
          }
        r & 4 && (r = e.updateQueue, r !== null && (a = r.retryQueue, a !== null && (r.retryQueue = null, Do(e, a))));
        break;
      case 19:
        Nt(t, e), Bt(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, Do(e, r)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        Nt(t, e), Bt(e);
    }
  }
  function Bt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var a, r = e.return; r !== null; ) {
          if (tm(r)) {
            a = r;
            break;
          }
          r = r.return;
        }
        if (a == null) throw Error(o(160));
        switch (a.tag) {
          case 27:
            var u = a.stateNode, c = Sc(e);
            _o(e, c, u);
            break;
          case 5:
            var p = a.stateNode;
            a.flags & 32 && (Tl(p, ""), a.flags &= -33);
            var b = Sc(e);
            _o(e, b, p);
            break;
          case 3:
          case 4:
            var A = a.stateNode.containerInfo, L = Sc(e);
            xc(
              e,
              L,
              A
            );
            break;
          default:
            throw Error(o(161));
        }
      } catch (V) {
        Ue(e, e.return, V);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function cm(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        cm(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
      }
  }
  function Pn(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        lm(e, t.alternate, t), t = t.sibling;
  }
  function ul(e) {
    for (e = e.child; e !== null; ) {
      var t = e;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Ea(4, t, t.return), ul(t);
          break;
        case 1:
          On(t, t.return);
          var a = t.stateNode;
          typeof a.componentWillUnmount == "function" && Ph(
            t,
            t.return,
            a
          ), ul(t);
          break;
        case 27:
          li(t.stateNode);
        case 26:
        case 5:
          On(t, t.return), ul(t);
          break;
        case 22:
          t.memoizedState === null && ul(t);
          break;
        case 30:
          ul(t);
          break;
        default:
          ul(t);
      }
      e = e.sibling;
    }
  }
  function ea(e, t, a) {
    for (a = a && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; ) {
      var r = t.alternate, u = e, c = t, p = c.flags;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          ea(
            u,
            c,
            a
          ), Zr(4, c);
          break;
        case 1:
          if (ea(
            u,
            c,
            a
          ), r = c, u = r.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (L) {
              Ue(r, r.return, L);
            }
          if (r = c, u = r.updateQueue, u !== null) {
            var b = r.stateNode;
            try {
              var A = u.shared.hiddenCallbacks;
              if (A !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < A.length; u++)
                  qp(A[u], b);
            } catch (L) {
              Ue(r, r.return, L);
            }
          }
          a && p & 64 && Ih(c), Jr(c, c.return);
          break;
        case 27:
          nm(c);
        case 26:
        case 5:
          ea(
            u,
            c,
            a
          ), a && r === null && p & 4 && em(c), Jr(c, c.return);
          break;
        case 12:
          ea(
            u,
            c,
            a
          );
          break;
        case 31:
          ea(
            u,
            c,
            a
          ), a && p & 4 && om(u, c);
          break;
        case 13:
          ea(
            u,
            c,
            a
          ), a && p & 4 && um(u, c);
          break;
        case 22:
          c.memoizedState === null && ea(
            u,
            c,
            a
          ), Jr(c, c.return);
          break;
        case 30:
          break;
        default:
          ea(
            u,
            c,
            a
          );
      }
      t = t.sibling;
    }
  }
  function Cc(e, t) {
    var a = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== a && (e != null && e.refCount++, a != null && Ur(a));
  }
  function Tc(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Ur(e));
  }
  function En(e, t, a, r) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        fm(
          e,
          t,
          a,
          r
        ), t = t.sibling;
  }
  function fm(e, t, a, r) {
    var u = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        En(
          e,
          t,
          a,
          r
        ), u & 2048 && Zr(9, t);
        break;
      case 1:
        En(
          e,
          t,
          a,
          r
        );
        break;
      case 3:
        En(
          e,
          t,
          a,
          r
        ), u & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Ur(e)));
        break;
      case 12:
        if (u & 2048) {
          En(
            e,
            t,
            a,
            r
          ), e = t.stateNode;
          try {
            var c = t.memoizedProps, p = c.id, b = c.onPostCommit;
            typeof b == "function" && b(
              p,
              t.alternate === null ? "mount" : "update",
              e.passiveEffectDuration,
              -0
            );
          } catch (A) {
            Ue(t, t.return, A);
          }
        } else
          En(
            e,
            t,
            a,
            r
          );
        break;
      case 31:
        En(
          e,
          t,
          a,
          r
        );
        break;
      case 13:
        En(
          e,
          t,
          a,
          r
        );
        break;
      case 23:
        break;
      case 22:
        c = t.stateNode, p = t.alternate, t.memoizedState !== null ? c._visibility & 2 ? En(
          e,
          t,
          a,
          r
        ) : Wr(e, t) : c._visibility & 2 ? En(
          e,
          t,
          a,
          r
        ) : (c._visibility |= 2, Vl(
          e,
          t,
          a,
          r,
          (t.subtreeFlags & 10256) !== 0 || !1
        )), u & 2048 && Cc(p, t);
        break;
      case 24:
        En(
          e,
          t,
          a,
          r
        ), u & 2048 && Tc(t.alternate, t);
        break;
      default:
        En(
          e,
          t,
          a,
          r
        );
    }
  }
  function Vl(e, t, a, r, u) {
    for (u = u && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var c = e, p = t, b = a, A = r, L = p.flags;
      switch (p.tag) {
        case 0:
        case 11:
        case 15:
          Vl(
            c,
            p,
            b,
            A,
            u
          ), Zr(8, p);
          break;
        case 23:
          break;
        case 22:
          var V = p.stateNode;
          p.memoizedState !== null ? V._visibility & 2 ? Vl(
            c,
            p,
            b,
            A,
            u
          ) : Wr(
            c,
            p
          ) : (V._visibility |= 2, Vl(
            c,
            p,
            b,
            A,
            u
          )), u && L & 2048 && Cc(
            p.alternate,
            p
          );
          break;
        case 24:
          Vl(
            c,
            p,
            b,
            A,
            u
          ), u && L & 2048 && Tc(p.alternate, p);
          break;
        default:
          Vl(
            c,
            p,
            b,
            A,
            u
          );
      }
      t = t.sibling;
    }
  }
  function Wr(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var a = e, r = t, u = r.flags;
        switch (r.tag) {
          case 22:
            Wr(a, r), u & 2048 && Cc(
              r.alternate,
              r
            );
            break;
          case 24:
            Wr(a, r), u & 2048 && Tc(r.alternate, r);
            break;
          default:
            Wr(a, r);
        }
        t = t.sibling;
      }
  }
  var Fr = 8192;
  function Xl(e, t, a) {
    if (e.subtreeFlags & Fr)
      for (e = e.child; e !== null; )
        dm(
          e,
          t,
          a
        ), e = e.sibling;
  }
  function dm(e, t, a) {
    switch (e.tag) {
      case 26:
        Xl(
          e,
          t,
          a
        ), e.flags & Fr && e.memoizedState !== null && x1(
          a,
          xn,
          e.memoizedState,
          e.memoizedProps
        );
        break;
      case 5:
        Xl(
          e,
          t,
          a
        );
        break;
      case 3:
      case 4:
        var r = xn;
        xn = Qo(e.stateNode.containerInfo), Xl(
          e,
          t,
          a
        ), xn = r;
        break;
      case 22:
        e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = Fr, Fr = 16777216, Xl(
          e,
          t,
          a
        ), Fr = r) : Xl(
          e,
          t,
          a
        ));
        break;
      default:
        Xl(
          e,
          t,
          a
        );
    }
  }
  function pm(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function Ir(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var r = t[a];
          pt = r, mm(
            r,
            e
          );
        }
      pm(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        hm(e), e = e.sibling;
  }
  function hm(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Ir(e), e.flags & 2048 && Ea(9, e, e.return);
        break;
      case 3:
        Ir(e);
        break;
      case 12:
        Ir(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, No(e)) : Ir(e);
        break;
      default:
        Ir(e);
    }
  }
  function No(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var r = t[a];
          pt = r, mm(
            r,
            e
          );
        }
      pm(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          Ea(8, t, t.return), No(t);
          break;
        case 22:
          a = t.stateNode, a._visibility & 2 && (a._visibility &= -3, No(t));
          break;
        default:
          No(t);
      }
      e = e.sibling;
    }
  }
  function mm(e, t) {
    for (; pt !== null; ) {
      var a = pt;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          Ea(8, a, t);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var r = a.memoizedState.cachePool.pool;
            r != null && r.refCount++;
          }
          break;
        case 24:
          Ur(a.memoizedState.cache);
      }
      if (r = a.child, r !== null) r.return = a, pt = r;
      else
        e: for (a = e; pt !== null; ) {
          r = pt;
          var u = r.sibling, c = r.return;
          if (rm(r), r === a) {
            pt = null;
            break e;
          }
          if (u !== null) {
            u.return = c, pt = u;
            break e;
          }
          pt = c;
        }
    }
  }
  var kb = {
    getCacheForType: function(e) {
      var t = yt(it), a = t.data.get(e);
      return a === void 0 && (a = e(), t.data.set(e, a)), a;
    },
    cacheSignal: function() {
      return yt(it).controller.signal;
    }
  }, Lb = typeof WeakMap == "function" ? WeakMap : Map, ze = 0, qe = null, Ee = null, Te = 0, Be = 0, Kt = null, Ca = !1, Ql = !1, Rc = !1, ta = 0, Ie = 0, Ta = 0, sl = 0, Ac = 0, Zt = 0, Kl = 0, Pr = null, Ut = null, Oc = !1, Bo = 0, gm = 0, Uo = 1 / 0, ko = null, Ra = null, ft = 0, Aa = null, Zl = null, na = 0, Mc = 0, zc = null, ym = null, ei = 0, wc = null;
  function Jt() {
    return (ze & 2) !== 0 && Te !== 0 ? Te & -Te : N.T !== null ? kc() : Nd();
  }
  function vm() {
    if (Zt === 0)
      if ((Te & 536870912) === 0 || Ae) {
        var e = Gi;
        Gi <<= 1, (Gi & 3932160) === 0 && (Gi = 262144), Zt = e;
      } else Zt = 536870912;
    return e = Xt.current, e !== null && (e.flags |= 32), Zt;
  }
  function kt(e, t, a) {
    (e === qe && (Be === 2 || Be === 9) || e.cancelPendingCommit !== null) && (Jl(e, 0), Oa(
      e,
      Te,
      Zt,
      !1
    )), xr(e, a), ((ze & 2) === 0 || e !== qe) && (e === qe && ((ze & 2) === 0 && (sl |= a), Ie === 4 && Oa(
      e,
      Te,
      Zt,
      !1
    )), Mn(e));
  }
  function bm(e, t, a) {
    if ((ze & 6) !== 0) throw Error(o(327));
    var r = !a && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Sr(e, t), u = r ? $b(e, t) : Dc(e, t, !0), c = r;
    do {
      if (u === 0) {
        Ql && !r && Oa(e, t, 0, !1);
        break;
      } else {
        if (a = e.current.alternate, c && !jb(a)) {
          u = Dc(e, t, !1), c = !1;
          continue;
        }
        if (u === 2) {
          if (c = t, e.errorRecoveryDisabledLanes & c)
            var p = 0;
          else
            p = e.pendingLanes & -536870913, p = p !== 0 ? p : p & 536870912 ? 536870912 : 0;
          if (p !== 0) {
            t = p;
            e: {
              var b = e;
              u = Pr;
              var A = b.current.memoizedState.isDehydrated;
              if (A && (Jl(b, p).flags |= 256), p = Dc(
                b,
                p,
                !1
              ), p !== 2) {
                if (Rc && !A) {
                  b.errorRecoveryDisabledLanes |= c, sl |= c, u = 4;
                  break e;
                }
                c = Ut, Ut = u, c !== null && (Ut === null ? Ut = c : Ut.push.apply(
                  Ut,
                  c
                ));
              }
              u = p;
            }
            if (c = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          Jl(e, 0), Oa(e, t, 0, !0);
          break;
        }
        e: {
          switch (r = e, c = u, c) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((t & 4194048) !== t) break;
            case 6:
              Oa(
                r,
                t,
                Zt,
                !Ca
              );
              break e;
            case 2:
              Ut = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((t & 62914560) === t && (u = Bo + 300 - xt(), 10 < u)) {
            if (Oa(
              r,
              t,
              Zt,
              !Ca
            ), Xi(r, 0, !0) !== 0) break e;
            na = t, r.timeoutHandle = Wm(
              Sm.bind(
                null,
                r,
                a,
                Ut,
                ko,
                Oc,
                t,
                Zt,
                sl,
                Kl,
                Ca,
                c,
                "Throttled",
                -0,
                0
              ),
              u
            );
            break e;
          }
          Sm(
            r,
            a,
            Ut,
            ko,
            Oc,
            t,
            Zt,
            sl,
            Kl,
            Ca,
            c,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Mn(e);
  }
  function Sm(e, t, a, r, u, c, p, b, A, L, V, J, j, q) {
    if (e.timeoutHandle = -1, J = t.subtreeFlags, J & 8192 || (J & 16785408) === 16785408) {
      J = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: qn
      }, dm(
        t,
        c,
        J
      );
      var oe = (c & 62914560) === c ? Bo - xt() : (c & 4194048) === c ? gm - xt() : 0;
      if (oe = E1(
        J,
        oe
      ), oe !== null) {
        na = c, e.cancelPendingCommit = oe(
          Mm.bind(
            null,
            e,
            t,
            c,
            a,
            r,
            u,
            p,
            b,
            A,
            V,
            J,
            null,
            j,
            q
          )
        ), Oa(e, c, p, !L);
        return;
      }
    }
    Mm(
      e,
      t,
      c,
      a,
      r,
      u,
      p,
      b,
      A
    );
  }
  function jb(e) {
    for (var t = e; ; ) {
      var a = t.tag;
      if ((a === 0 || a === 11 || a === 15) && t.flags & 16384 && (a = t.updateQueue, a !== null && (a = a.stores, a !== null)))
        for (var r = 0; r < a.length; r++) {
          var u = a[r], c = u.getSnapshot;
          u = u.value;
          try {
            if (!Gt(c(), u)) return !1;
          } catch {
            return !1;
          }
        }
      if (a = t.child, t.subtreeFlags & 16384 && a !== null)
        a.return = t, t = a;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function Oa(e, t, a, r) {
    t &= ~Ac, t &= ~sl, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
    for (var u = t; 0 < u; ) {
      var c = 31 - Yt(u), p = 1 << c;
      r[c] = -1, u &= ~p;
    }
    a !== 0 && wd(e, a, t);
  }
  function Lo() {
    return (ze & 6) === 0 ? (ti(0), !1) : !0;
  }
  function _c() {
    if (Ee !== null) {
      if (Be === 0)
        var e = Ee.return;
      else
        e = Ee, Xn = el = null, Ks(e), Hl = null, Lr = 0, e = Ee;
      for (; e !== null; )
        Fh(e.alternate, e), e = e.return;
      Ee = null;
    }
  }
  function Jl(e, t) {
    var a = e.timeoutHandle;
    a !== -1 && (e.timeoutHandle = -1, l1(a)), a = e.cancelPendingCommit, a !== null && (e.cancelPendingCommit = null, a()), na = 0, _c(), qe = e, Ee = a = Gn(e.current, null), Te = t, Be = 0, Kt = null, Ca = !1, Ql = Sr(e, t), Rc = !1, Kl = Zt = Ac = sl = Ta = Ie = 0, Ut = Pr = null, Oc = !1, (t & 8) !== 0 && (t |= t & 32);
    var r = e.entangledLanes;
    if (r !== 0)
      for (e = e.entanglements, r &= t; 0 < r; ) {
        var u = 31 - Yt(r), c = 1 << u;
        t |= e[u], r &= ~c;
      }
    return ta = t, ao(), a;
  }
  function xm(e, t) {
    be = null, N.H = Xr, t === jl || t === fo ? (t = Lp(), Be = 3) : t === Us ? (t = Lp(), Be = 4) : Be = t === sc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Kt = t, Ee === null && (Ie = 1, Ao(
      e,
      rn(t, e.current)
    ));
  }
  function Em() {
    var e = Xt.current;
    return e === null ? !0 : (Te & 4194048) === Te ? cn === null : (Te & 62914560) === Te || (Te & 536870912) !== 0 ? e === cn : !1;
  }
  function Cm() {
    var e = N.H;
    return N.H = Xr, e === null ? Xr : e;
  }
  function Tm() {
    var e = N.A;
    return N.A = kb, e;
  }
  function jo() {
    Ie = 4, Ca || (Te & 4194048) !== Te && Xt.current !== null || (Ql = !0), (Ta & 134217727) === 0 && (sl & 134217727) === 0 || qe === null || Oa(
      qe,
      Te,
      Zt,
      !1
    );
  }
  function Dc(e, t, a) {
    var r = ze;
    ze |= 2;
    var u = Cm(), c = Tm();
    (qe !== e || Te !== t) && (ko = null, Jl(e, t)), t = !1;
    var p = Ie;
    e: do
      try {
        if (Be !== 0 && Ee !== null) {
          var b = Ee, A = Kt;
          switch (Be) {
            case 8:
              _c(), p = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              Xt.current === null && (t = !0);
              var L = Be;
              if (Be = 0, Kt = null, Wl(e, b, A, L), a && Ql) {
                p = 0;
                break e;
              }
              break;
            default:
              L = Be, Be = 0, Kt = null, Wl(e, b, A, L);
          }
        }
        Hb(), p = Ie;
        break;
      } catch (V) {
        xm(e, V);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Xn = el = null, ze = r, N.H = u, N.A = c, Ee === null && (qe = null, Te = 0, ao()), p;
  }
  function Hb() {
    for (; Ee !== null; ) Rm(Ee);
  }
  function $b(e, t) {
    var a = ze;
    ze |= 2;
    var r = Cm(), u = Tm();
    qe !== e || Te !== t ? (ko = null, Uo = xt() + 500, Jl(e, t)) : Ql = Sr(
      e,
      t
    );
    e: do
      try {
        if (Be !== 0 && Ee !== null) {
          t = Ee;
          var c = Kt;
          t: switch (Be) {
            case 1:
              Be = 0, Kt = null, Wl(e, t, c, 1);
              break;
            case 2:
            case 9:
              if (Up(c)) {
                Be = 0, Kt = null, Am(t);
                break;
              }
              t = function() {
                Be !== 2 && Be !== 9 || qe !== e || (Be = 7), Mn(e);
              }, c.then(t, t);
              break e;
            case 3:
              Be = 7;
              break e;
            case 4:
              Be = 5;
              break e;
            case 7:
              Up(c) ? (Be = 0, Kt = null, Am(t)) : (Be = 0, Kt = null, Wl(e, t, c, 7));
              break;
            case 5:
              var p = null;
              switch (Ee.tag) {
                case 26:
                  p = Ee.memoizedState;
                case 5:
                case 27:
                  var b = Ee;
                  if (p ? fg(p) : b.stateNode.complete) {
                    Be = 0, Kt = null;
                    var A = b.sibling;
                    if (A !== null) Ee = A;
                    else {
                      var L = b.return;
                      L !== null ? (Ee = L, Ho(L)) : Ee = null;
                    }
                    break t;
                  }
              }
              Be = 0, Kt = null, Wl(e, t, c, 5);
              break;
            case 6:
              Be = 0, Kt = null, Wl(e, t, c, 6);
              break;
            case 8:
              _c(), Ie = 6;
              break e;
            default:
              throw Error(o(462));
          }
        }
        qb();
        break;
      } catch (V) {
        xm(e, V);
      }
    while (!0);
    return Xn = el = null, N.H = r, N.A = u, ze = a, Ee !== null ? 0 : (qe = null, Te = 0, ao(), Ie);
  }
  function qb() {
    for (; Ee !== null && !ge(); )
      Rm(Ee);
  }
  function Rm(e) {
    var t = Jh(e.alternate, e, ta);
    e.memoizedProps = e.pendingProps, t === null ? Ho(e) : Ee = t;
  }
  function Am(e) {
    var t = e, a = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Gh(
          a,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Te
        );
        break;
      case 11:
        t = Gh(
          a,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Te
        );
        break;
      case 5:
        Ks(t);
      default:
        Fh(a, t), t = Ee = Tp(t, ta), t = Jh(a, t, ta);
    }
    e.memoizedProps = e.pendingProps, t === null ? Ho(e) : Ee = t;
  }
  function Wl(e, t, a, r) {
    Xn = el = null, Ks(t), Hl = null, Lr = 0;
    var u = t.return;
    try {
      if (zb(
        e,
        u,
        t,
        a,
        Te
      )) {
        Ie = 1, Ao(
          e,
          rn(a, e.current)
        ), Ee = null;
        return;
      }
    } catch (c) {
      if (u !== null) throw Ee = u, c;
      Ie = 1, Ao(
        e,
        rn(a, e.current)
      ), Ee = null;
      return;
    }
    t.flags & 32768 ? (Ae || r === 1 ? e = !0 : Ql || (Te & 536870912) !== 0 ? e = !1 : (Ca = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = Xt.current, r !== null && r.tag === 13 && (r.flags |= 16384))), Om(t, e)) : Ho(t);
  }
  function Ho(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Om(
          t,
          Ca
        );
        return;
      }
      e = t.return;
      var a = Db(
        t.alternate,
        t,
        ta
      );
      if (a !== null) {
        Ee = a;
        return;
      }
      if (t = t.sibling, t !== null) {
        Ee = t;
        return;
      }
      Ee = t = e;
    } while (t !== null);
    Ie === 0 && (Ie = 5);
  }
  function Om(e, t) {
    do {
      var a = Nb(e.alternate, e);
      if (a !== null) {
        a.flags &= 32767, Ee = a;
        return;
      }
      if (a = e.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !t && (e = e.sibling, e !== null)) {
        Ee = e;
        return;
      }
      Ee = e = a;
    } while (e !== null);
    Ie = 6, Ee = null;
  }
  function Mm(e, t, a, r, u, c, p, b, A) {
    e.cancelPendingCommit = null;
    do
      $o();
    while (ft !== 0);
    if ((ze & 6) !== 0) throw Error(o(327));
    if (t !== null) {
      if (t === e.current) throw Error(o(177));
      if (c = t.lanes | t.childLanes, c |= Ss, Sv(
        e,
        a,
        c,
        p,
        b,
        A
      ), e === qe && (Ee = qe = null, Te = 0), Zl = t, Aa = e, na = a, Mc = c, zc = u, ym = r, (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, Xb(rt, function() {
        return Nm(), null;
      })) : (e.callbackNode = null, e.callbackPriority = 0), r = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || r) {
        r = N.T, N.T = null, u = W.p, W.p = 2, p = ze, ze |= 4;
        try {
          Bb(e, t, a);
        } finally {
          ze = p, W.p = u, N.T = r;
        }
      }
      ft = 1, zm(), wm(), _m();
    }
  }
  function zm() {
    if (ft === 1) {
      ft = 0;
      var e = Aa, t = Zl, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = N.T, N.T = null;
        var r = W.p;
        W.p = 2;
        var u = ze;
        ze |= 4;
        try {
          sm(t, e);
          var c = Vc, p = mp(e.containerInfo), b = c.focusedElem, A = c.selectionRange;
          if (p !== b && b && b.ownerDocument && hp(
            b.ownerDocument.documentElement,
            b
          )) {
            if (A !== null && ms(b)) {
              var L = A.start, V = A.end;
              if (V === void 0 && (V = L), "selectionStart" in b)
                b.selectionStart = L, b.selectionEnd = Math.min(
                  V,
                  b.value.length
                );
              else {
                var J = b.ownerDocument || document, j = J && J.defaultView || window;
                if (j.getSelection) {
                  var q = j.getSelection(), oe = b.textContent.length, de = Math.min(A.start, oe), je = A.end === void 0 ? de : Math.min(A.end, oe);
                  !q.extend && de > je && (p = je, je = de, de = p);
                  var B = pp(
                    b,
                    de
                  ), w = pp(
                    b,
                    je
                  );
                  if (B && w && (q.rangeCount !== 1 || q.anchorNode !== B.node || q.anchorOffset !== B.offset || q.focusNode !== w.node || q.focusOffset !== w.offset)) {
                    var k = J.createRange();
                    k.setStart(B.node, B.offset), q.removeAllRanges(), de > je ? (q.addRange(k), q.extend(w.node, w.offset)) : (k.setEnd(w.node, w.offset), q.addRange(k));
                  }
                }
              }
            }
            for (J = [], q = b; q = q.parentNode; )
              q.nodeType === 1 && J.push({
                element: q,
                left: q.scrollLeft,
                top: q.scrollTop
              });
            for (typeof b.focus == "function" && b.focus(), b = 0; b < J.length; b++) {
              var Z = J[b];
              Z.element.scrollLeft = Z.left, Z.element.scrollTop = Z.top;
            }
          }
          Io = !!Gc, Vc = Gc = null;
        } finally {
          ze = u, W.p = r, N.T = a;
        }
      }
      e.current = t, ft = 2;
    }
  }
  function wm() {
    if (ft === 2) {
      ft = 0;
      var e = Aa, t = Zl, a = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || a) {
        a = N.T, N.T = null;
        var r = W.p;
        W.p = 2;
        var u = ze;
        ze |= 4;
        try {
          lm(e, t.alternate, t);
        } finally {
          ze = u, W.p = r, N.T = a;
        }
      }
      ft = 3;
    }
  }
  function _m() {
    if (ft === 4 || ft === 3) {
      ft = 0, $i();
      var e = Aa, t = Zl, a = na, r = ym;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? ft = 5 : (ft = 0, Zl = Aa = null, Dm(e, e.pendingLanes));
      var u = e.pendingLanes;
      if (u === 0 && (Ra = null), Wu(a), t = t.stateNode, qt && typeof qt.onCommitFiberRoot == "function")
        try {
          qt.onCommitFiberRoot(
            At,
            t,
            void 0,
            (t.current.flags & 128) === 128
          );
        } catch {
        }
      if (r !== null) {
        t = N.T, u = W.p, W.p = 2, N.T = null;
        try {
          for (var c = e.onRecoverableError, p = 0; p < r.length; p++) {
            var b = r[p];
            c(b.value, {
              componentStack: b.stack
            });
          }
        } finally {
          N.T = t, W.p = u;
        }
      }
      (na & 3) !== 0 && $o(), Mn(e), u = e.pendingLanes, (a & 261930) !== 0 && (u & 42) !== 0 ? e === wc ? ei++ : (ei = 0, wc = e) : ei = 0, ti(0);
    }
  }
  function Dm(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Ur(t)));
  }
  function $o() {
    return zm(), wm(), _m(), Nm();
  }
  function Nm() {
    if (ft !== 5) return !1;
    var e = Aa, t = Mc;
    Mc = 0;
    var a = Wu(na), r = N.T, u = W.p;
    try {
      W.p = 32 > a ? 32 : a, N.T = null, a = zc, zc = null;
      var c = Aa, p = na;
      if (ft = 0, Zl = Aa = null, na = 0, (ze & 6) !== 0) throw Error(o(331));
      var b = ze;
      if (ze |= 4, hm(c.current), fm(
        c,
        c.current,
        p,
        a
      ), ze = b, ti(0, !1), qt && typeof qt.onPostCommitFiberRoot == "function")
        try {
          qt.onPostCommitFiberRoot(At, c);
        } catch {
        }
      return !0;
    } finally {
      W.p = u, N.T = r, Dm(e, t);
    }
  }
  function Bm(e, t, a) {
    t = rn(a, t), t = uc(e.stateNode, t, 2), e = ba(e, t, 2), e !== null && (xr(e, 2), Mn(e));
  }
  function Ue(e, t, a) {
    if (e.tag === 3)
      Bm(e, e, a);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Bm(
            t,
            e,
            a
          );
          break;
        } else if (t.tag === 1) {
          var r = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Ra === null || !Ra.has(r))) {
            e = rn(a, e), a = Uh(2), r = ba(t, a, 2), r !== null && (kh(
              a,
              r,
              t,
              e
            ), xr(r, 2), Mn(r));
            break;
          }
        }
        t = t.return;
      }
  }
  function Nc(e, t, a) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new Lb();
      var u = /* @__PURE__ */ new Set();
      r.set(t, u);
    } else
      u = r.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), r.set(t, u));
    u.has(a) || (Rc = !0, u.add(a), e = Yb.bind(null, e, t, a), t.then(e, e));
  }
  function Yb(e, t, a) {
    var r = e.pingCache;
    r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & a, e.warmLanes &= ~a, qe === e && (Te & a) === a && (Ie === 4 || Ie === 3 && (Te & 62914560) === Te && 300 > xt() - Bo ? (ze & 2) === 0 && Jl(e, 0) : Ac |= a, Kl === Te && (Kl = 0)), Mn(e);
  }
  function Um(e, t) {
    t === 0 && (t = zd()), e = Fa(e, t), e !== null && (xr(e, t), Mn(e));
  }
  function Gb(e) {
    var t = e.memoizedState, a = 0;
    t !== null && (a = t.retryLane), Um(e, a);
  }
  function Vb(e, t) {
    var a = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var r = e.stateNode, u = e.memoizedState;
        u !== null && (a = u.retryLane);
        break;
      case 19:
        r = e.stateNode;
        break;
      case 22:
        r = e.stateNode._retryCache;
        break;
      default:
        throw Error(o(314));
    }
    r !== null && r.delete(t), Um(e, a);
  }
  function Xb(e, t) {
    return tn(e, t);
  }
  var qo = null, Fl = null, Bc = !1, Yo = !1, Uc = !1, Ma = 0;
  function Mn(e) {
    e !== Fl && e.next === null && (Fl === null ? qo = Fl = e : Fl = Fl.next = e), Yo = !0, Bc || (Bc = !0, Kb());
  }
  function ti(e, t) {
    if (!Uc && Yo) {
      Uc = !0;
      do
        for (var a = !1, r = qo; r !== null; ) {
          if (e !== 0) {
            var u = r.pendingLanes;
            if (u === 0) var c = 0;
            else {
              var p = r.suspendedLanes, b = r.pingedLanes;
              c = (1 << 31 - Yt(42 | e) + 1) - 1, c &= u & ~(p & ~b), c = c & 201326741 ? c & 201326741 | 1 : c ? c | 2 : 0;
            }
            c !== 0 && (a = !0, Hm(r, c));
          } else
            c = Te, c = Xi(
              r,
              r === qe ? c : 0,
              r.cancelPendingCommit !== null || r.timeoutHandle !== -1
            ), (c & 3) === 0 || Sr(r, c) || (a = !0, Hm(r, c));
          r = r.next;
        }
      while (a);
      Uc = !1;
    }
  }
  function Qb() {
    km();
  }
  function km() {
    Yo = Bc = !1;
    var e = 0;
    Ma !== 0 && a1() && (e = Ma);
    for (var t = xt(), a = null, r = qo; r !== null; ) {
      var u = r.next, c = Lm(r, t);
      c === 0 ? (r.next = null, a === null ? qo = u : a.next = u, u === null && (Fl = a)) : (a = r, (e !== 0 || (c & 3) !== 0) && (Yo = !0)), r = u;
    }
    ft !== 0 && ft !== 5 || ti(e), Ma !== 0 && (Ma = 0);
  }
  function Lm(e, t) {
    for (var a = e.suspendedLanes, r = e.pingedLanes, u = e.expirationTimes, c = e.pendingLanes & -62914561; 0 < c; ) {
      var p = 31 - Yt(c), b = 1 << p, A = u[p];
      A === -1 ? ((b & a) === 0 || (b & r) !== 0) && (u[p] = bv(b, t)) : A <= t && (e.expiredLanes |= b), c &= ~b;
    }
    if (t = qe, a = Te, a = Xi(
      e,
      e === t ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), r = e.callbackNode, a === 0 || e === t && (Be === 2 || Be === 9) || e.cancelPendingCommit !== null)
      return r !== null && r !== null && Va(r), e.callbackNode = null, e.callbackPriority = 0;
    if ((a & 3) === 0 || Sr(e, a)) {
      if (t = a & -a, t === e.callbackPriority) return t;
      switch (r !== null && Va(r), Wu(a)) {
        case 2:
        case 8:
          a = br;
          break;
        case 32:
          a = rt;
          break;
        case 268435456:
          a = Ct;
          break;
        default:
          a = rt;
      }
      return r = jm.bind(null, e), a = tn(a, r), e.callbackPriority = t, e.callbackNode = a, t;
    }
    return r !== null && r !== null && Va(r), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function jm(e, t) {
    if (ft !== 0 && ft !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var a = e.callbackNode;
    if ($o() && e.callbackNode !== a)
      return null;
    var r = Te;
    return r = Xi(
      e,
      e === qe ? r : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), r === 0 ? null : (bm(e, r, t), Lm(e, xt()), e.callbackNode != null && e.callbackNode === a ? jm.bind(null, e) : null);
  }
  function Hm(e, t) {
    if ($o()) return null;
    bm(e, t, !0);
  }
  function Kb() {
    r1(function() {
      (ze & 6) !== 0 ? tn(
        vr,
        Qb
      ) : km();
    });
  }
  function kc() {
    if (Ma === 0) {
      var e = kl;
      e === 0 && (e = Yi, Yi <<= 1, (Yi & 261888) === 0 && (Yi = 256)), Ma = e;
    }
    return Ma;
  }
  function $m(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Ji("" + e);
  }
  function qm(e, t) {
    var a = t.ownerDocument.createElement("input");
    return a.name = t.name, a.value = t.value, e.id && a.setAttribute("form", e.id), t.parentNode.insertBefore(a, t), e = new FormData(e), a.parentNode.removeChild(a), e;
  }
  function Zb(e, t, a, r, u) {
    if (t === "submit" && a && a.stateNode === u) {
      var c = $m(
        (u[wt] || null).action
      ), p = r.submitter;
      p && (t = (t = p[wt] || null) ? $m(t.formAction) : p.getAttribute("formAction"), t !== null && (c = t, p = null));
      var b = new Pi(
        "action",
        "action",
        null,
        r,
        u
      );
      e.push({
        event: b,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (r.defaultPrevented) {
                if (Ma !== 0) {
                  var A = p ? qm(u, p) : new FormData(u);
                  nc(
                    a,
                    {
                      pending: !0,
                      data: A,
                      method: u.method,
                      action: c
                    },
                    null,
                    A
                  );
                }
              } else
                typeof c == "function" && (b.preventDefault(), A = p ? qm(u, p) : new FormData(u), nc(
                  a,
                  {
                    pending: !0,
                    data: A,
                    method: u.method,
                    action: c
                  },
                  c,
                  A
                ));
            },
            currentTarget: u
          }
        ]
      });
    }
  }
  for (var Lc = 0; Lc < bs.length; Lc++) {
    var jc = bs[Lc], Jb = jc.toLowerCase(), Wb = jc[0].toUpperCase() + jc.slice(1);
    Sn(
      Jb,
      "on" + Wb
    );
  }
  Sn(vp, "onAnimationEnd"), Sn(bp, "onAnimationIteration"), Sn(Sp, "onAnimationStart"), Sn("dblclick", "onDoubleClick"), Sn("focusin", "onFocus"), Sn("focusout", "onBlur"), Sn(db, "onTransitionRun"), Sn(pb, "onTransitionStart"), Sn(hb, "onTransitionCancel"), Sn(xp, "onTransitionEnd"), El("onMouseEnter", ["mouseout", "mouseover"]), El("onMouseLeave", ["mouseout", "mouseover"]), El("onPointerEnter", ["pointerout", "pointerover"]), El("onPointerLeave", ["pointerout", "pointerover"]), Ka(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Ka(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Ka("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Ka(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Ka(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Ka(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var ni = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Fb = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ni)
  );
  function Ym(e, t) {
    t = (t & 4) !== 0;
    for (var a = 0; a < e.length; a++) {
      var r = e[a], u = r.event;
      r = r.listeners;
      e: {
        var c = void 0;
        if (t)
          for (var p = r.length - 1; 0 <= p; p--) {
            var b = r[p], A = b.instance, L = b.currentTarget;
            if (b = b.listener, A !== c && u.isPropagationStopped())
              break e;
            c = b, u.currentTarget = L;
            try {
              c(u);
            } catch (V) {
              no(V);
            }
            u.currentTarget = null, c = A;
          }
        else
          for (p = 0; p < r.length; p++) {
            if (b = r[p], A = b.instance, L = b.currentTarget, b = b.listener, A !== c && u.isPropagationStopped())
              break e;
            c = b, u.currentTarget = L;
            try {
              c(u);
            } catch (V) {
              no(V);
            }
            u.currentTarget = null, c = A;
          }
      }
    }
  }
  function Ce(e, t) {
    var a = t[Fu];
    a === void 0 && (a = t[Fu] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    a.has(r) || (Gm(t, e, 2, !1), a.add(r));
  }
  function Hc(e, t, a) {
    var r = 0;
    t && (r |= 4), Gm(
      a,
      e,
      r,
      t
    );
  }
  var Go = "_reactListening" + Math.random().toString(36).slice(2);
  function $c(e) {
    if (!e[Go]) {
      e[Go] = !0, kd.forEach(function(a) {
        a !== "selectionchange" && (Fb.has(a) || Hc(a, !1, e), Hc(a, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Go] || (t[Go] = !0, Hc("selectionchange", !1, t));
    }
  }
  function Gm(e, t, a, r) {
    switch (vg(t)) {
      case 2:
        var u = R1;
        break;
      case 8:
        u = A1;
        break;
      default:
        u = tf;
    }
    a = u.bind(
      null,
      t,
      a,
      e
    ), u = void 0, !is || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (u = !0), r ? u !== void 0 ? e.addEventListener(t, a, {
      capture: !0,
      passive: u
    }) : e.addEventListener(t, a, !0) : u !== void 0 ? e.addEventListener(t, a, {
      passive: u
    }) : e.addEventListener(t, a, !1);
  }
  function qc(e, t, a, r, u) {
    var c = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null)
      e: for (; ; ) {
        if (r === null) return;
        var p = r.tag;
        if (p === 3 || p === 4) {
          var b = r.stateNode.containerInfo;
          if (b === u) break;
          if (p === 4)
            for (p = r.return; p !== null; ) {
              var A = p.tag;
              if ((A === 3 || A === 4) && p.stateNode.containerInfo === u)
                return;
              p = p.return;
            }
          for (; b !== null; ) {
            if (p = bl(b), p === null) return;
            if (A = p.tag, A === 5 || A === 6 || A === 26 || A === 27) {
              r = c = p;
              continue e;
            }
            b = b.parentNode;
          }
        }
        r = r.return;
      }
    Zd(function() {
      var L = c, V = ls(a), J = [];
      e: {
        var j = Ep.get(e);
        if (j !== void 0) {
          var q = Pi, oe = e;
          switch (e) {
            case "keypress":
              if (Fi(a) === 0) break e;
            case "keydown":
            case "keyup":
              q = Vv;
              break;
            case "focusin":
              oe = "focus", q = cs;
              break;
            case "focusout":
              oe = "blur", q = cs;
              break;
            case "beforeblur":
            case "afterblur":
              q = cs;
              break;
            case "click":
              if (a.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              q = Fd;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              q = Dv;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              q = Kv;
              break;
            case vp:
            case bp:
            case Sp:
              q = Uv;
              break;
            case xp:
              q = Jv;
              break;
            case "scroll":
            case "scrollend":
              q = wv;
              break;
            case "wheel":
              q = Fv;
              break;
            case "copy":
            case "cut":
            case "paste":
              q = Lv;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              q = Pd;
              break;
            case "toggle":
            case "beforetoggle":
              q = Pv;
          }
          var de = (t & 4) !== 0, je = !de && (e === "scroll" || e === "scrollend"), B = de ? j !== null ? j + "Capture" : null : j;
          de = [];
          for (var w = L, k; w !== null; ) {
            var Z = w;
            if (k = Z.stateNode, Z = Z.tag, Z !== 5 && Z !== 26 && Z !== 27 || k === null || B === null || (Z = Tr(w, B), Z != null && de.push(
              ai(w, Z, k)
            )), je) break;
            w = w.return;
          }
          0 < de.length && (j = new q(
            j,
            oe,
            null,
            a,
            V
          ), J.push({ event: j, listeners: de }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (j = e === "mouseover" || e === "pointerover", q = e === "mouseout" || e === "pointerout", j && a !== as && (oe = a.relatedTarget || a.fromElement) && (bl(oe) || oe[vl]))
            break e;
          if ((q || j) && (j = V.window === V ? V : (j = V.ownerDocument) ? j.defaultView || j.parentWindow : window, q ? (oe = a.relatedTarget || a.toElement, q = L, oe = oe ? bl(oe) : null, oe !== null && (je = f(oe), de = oe.tag, oe !== je || de !== 5 && de !== 27 && de !== 6) && (oe = null)) : (q = null, oe = L), q !== oe)) {
            if (de = Fd, Z = "onMouseLeave", B = "onMouseEnter", w = "mouse", (e === "pointerout" || e === "pointerover") && (de = Pd, Z = "onPointerLeave", B = "onPointerEnter", w = "pointer"), je = q == null ? j : Cr(q), k = oe == null ? j : Cr(oe), j = new de(
              Z,
              w + "leave",
              q,
              a,
              V
            ), j.target = je, j.relatedTarget = k, Z = null, bl(V) === L && (de = new de(
              B,
              w + "enter",
              oe,
              a,
              V
            ), de.target = k, de.relatedTarget = je, Z = de), je = Z, q && oe)
              t: {
                for (de = Ib, B = q, w = oe, k = 0, Z = B; Z; Z = de(Z))
                  k++;
                Z = 0;
                for (var se = w; se; se = de(se))
                  Z++;
                for (; 0 < k - Z; )
                  B = de(B), k--;
                for (; 0 < Z - k; )
                  w = de(w), Z--;
                for (; k--; ) {
                  if (B === w || w !== null && B === w.alternate) {
                    de = B;
                    break t;
                  }
                  B = de(B), w = de(w);
                }
                de = null;
              }
            else de = null;
            q !== null && Vm(
              J,
              j,
              q,
              de,
              !1
            ), oe !== null && je !== null && Vm(
              J,
              je,
              oe,
              de,
              !0
            );
          }
        }
        e: {
          if (j = L ? Cr(L) : window, q = j.nodeName && j.nodeName.toLowerCase(), q === "select" || q === "input" && j.type === "file")
            var Oe = op;
          else if (rp(j))
            if (up)
              Oe = sb;
            else {
              Oe = ob;
              var ue = ib;
            }
          else
            q = j.nodeName, !q || q.toLowerCase() !== "input" || j.type !== "checkbox" && j.type !== "radio" ? L && ns(L.elementType) && (Oe = op) : Oe = ub;
          if (Oe && (Oe = Oe(e, L))) {
            ip(
              J,
              Oe,
              a,
              V
            );
            break e;
          }
          ue && ue(e, j, L), e === "focusout" && L && j.type === "number" && L.memoizedProps.value != null && ts(j, "number", j.value);
        }
        switch (ue = L ? Cr(L) : window, e) {
          case "focusin":
            (rp(ue) || ue.contentEditable === "true") && (Ml = ue, gs = L, Dr = null);
            break;
          case "focusout":
            Dr = gs = Ml = null;
            break;
          case "mousedown":
            ys = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ys = !1, gp(J, a, V);
            break;
          case "selectionchange":
            if (fb) break;
          case "keydown":
          case "keyup":
            gp(J, a, V);
        }
        var Se;
        if (ds)
          e: {
            switch (e) {
              case "compositionstart":
                var Re = "onCompositionStart";
                break e;
              case "compositionend":
                Re = "onCompositionEnd";
                break e;
              case "compositionupdate":
                Re = "onCompositionUpdate";
                break e;
            }
            Re = void 0;
          }
        else
          Ol ? ap(e, a) && (Re = "onCompositionEnd") : e === "keydown" && a.keyCode === 229 && (Re = "onCompositionStart");
        Re && (ep && a.locale !== "ko" && (Ol || Re !== "onCompositionStart" ? Re === "onCompositionEnd" && Ol && (Se = Jd()) : (da = V, os = "value" in da ? da.value : da.textContent, Ol = !0)), ue = Vo(L, Re), 0 < ue.length && (Re = new Id(
          Re,
          e,
          null,
          a,
          V
        ), J.push({ event: Re, listeners: ue }), Se ? Re.data = Se : (Se = lp(a), Se !== null && (Re.data = Se)))), (Se = tb ? nb(e, a) : ab(e, a)) && (Re = Vo(L, "onBeforeInput"), 0 < Re.length && (ue = new Id(
          "onBeforeInput",
          "beforeinput",
          null,
          a,
          V
        ), J.push({
          event: ue,
          listeners: Re
        }), ue.data = Se)), Zb(
          J,
          e,
          L,
          a,
          V
        );
      }
      Ym(J, t);
    });
  }
  function ai(e, t, a) {
    return {
      instance: e,
      listener: t,
      currentTarget: a
    };
  }
  function Vo(e, t) {
    for (var a = t + "Capture", r = []; e !== null; ) {
      var u = e, c = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || c === null || (u = Tr(e, a), u != null && r.unshift(
        ai(e, u, c)
      ), u = Tr(e, t), u != null && r.push(
        ai(e, u, c)
      )), e.tag === 3) return r;
      e = e.return;
    }
    return [];
  }
  function Ib(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Vm(e, t, a, r, u) {
    for (var c = t._reactName, p = []; a !== null && a !== r; ) {
      var b = a, A = b.alternate, L = b.stateNode;
      if (b = b.tag, A !== null && A === r) break;
      b !== 5 && b !== 26 && b !== 27 || L === null || (A = L, u ? (L = Tr(a, c), L != null && p.unshift(
        ai(a, L, A)
      )) : u || (L = Tr(a, c), L != null && p.push(
        ai(a, L, A)
      ))), a = a.return;
    }
    p.length !== 0 && e.push({ event: t, listeners: p });
  }
  var Pb = /\r\n?/g, e1 = /\u0000|\uFFFD/g;
  function Xm(e) {
    return (typeof e == "string" ? e : "" + e).replace(Pb, `
`).replace(e1, "");
  }
  function Qm(e, t) {
    return t = Xm(t), Xm(e) === t;
  }
  function Le(e, t, a, r, u, c) {
    switch (a) {
      case "children":
        typeof r == "string" ? t === "body" || t === "textarea" && r === "" || Tl(e, r) : (typeof r == "number" || typeof r == "bigint") && t !== "body" && Tl(e, "" + r);
        break;
      case "className":
        Ki(e, "class", r);
        break;
      case "tabIndex":
        Ki(e, "tabindex", r);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Ki(e, a, r);
        break;
      case "style":
        Qd(e, r, c);
        break;
      case "data":
        if (t !== "object") {
          Ki(e, "data", r);
          break;
        }
      case "src":
      case "href":
        if (r === "" && (t !== "a" || a !== "href")) {
          e.removeAttribute(a);
          break;
        }
        if (r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
          e.removeAttribute(a);
          break;
        }
        r = Ji("" + r), e.setAttribute(a, r);
        break;
      case "action":
      case "formAction":
        if (typeof r == "function") {
          e.setAttribute(
            a,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof c == "function" && (a === "formAction" ? (t !== "input" && Le(e, t, "name", u.name, u, null), Le(
            e,
            t,
            "formEncType",
            u.formEncType,
            u,
            null
          ), Le(
            e,
            t,
            "formMethod",
            u.formMethod,
            u,
            null
          ), Le(
            e,
            t,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (Le(e, t, "encType", u.encType, u, null), Le(e, t, "method", u.method, u, null), Le(e, t, "target", u.target, u, null)));
        if (r == null || typeof r == "symbol" || typeof r == "boolean") {
          e.removeAttribute(a);
          break;
        }
        r = Ji("" + r), e.setAttribute(a, r);
        break;
      case "onClick":
        r != null && (e.onclick = qn);
        break;
      case "onScroll":
        r != null && Ce("scroll", e);
        break;
      case "onScrollEnd":
        r != null && Ce("scrollend", e);
        break;
      case "dangerouslySetInnerHTML":
        if (r != null) {
          if (typeof r != "object" || !("__html" in r))
            throw Error(o(61));
          if (a = r.__html, a != null) {
            if (u.children != null) throw Error(o(60));
            e.innerHTML = a;
          }
        }
        break;
      case "multiple":
        e.multiple = r && typeof r != "function" && typeof r != "symbol";
        break;
      case "muted":
        e.muted = r && typeof r != "function" && typeof r != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
          e.removeAttribute("xlink:href");
          break;
        }
        a = Ji("" + r), e.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          a
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(a, "" + r) : e.removeAttribute(a);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(a, "") : e.removeAttribute(a);
        break;
      case "capture":
      case "download":
        r === !0 ? e.setAttribute(a, "") : r !== !1 && r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(a, r) : e.removeAttribute(a);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? e.setAttribute(a, r) : e.removeAttribute(a);
        break;
      case "rowSpan":
      case "start":
        r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(a) : e.setAttribute(a, r);
        break;
      case "popover":
        Ce("beforetoggle", e), Ce("toggle", e), Qi(e, "popover", r);
        break;
      case "xlinkActuate":
        $n(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          r
        );
        break;
      case "xlinkArcrole":
        $n(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          r
        );
        break;
      case "xlinkRole":
        $n(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          r
        );
        break;
      case "xlinkShow":
        $n(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          r
        );
        break;
      case "xlinkTitle":
        $n(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          r
        );
        break;
      case "xlinkType":
        $n(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          r
        );
        break;
      case "xmlBase":
        $n(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          r
        );
        break;
      case "xmlLang":
        $n(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          r
        );
        break;
      case "xmlSpace":
        $n(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          r
        );
        break;
      case "is":
        Qi(e, "is", r);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N") && (a = Mv.get(a) || a, Qi(e, a, r));
    }
  }
  function Yc(e, t, a, r, u, c) {
    switch (a) {
      case "style":
        Qd(e, r, c);
        break;
      case "dangerouslySetInnerHTML":
        if (r != null) {
          if (typeof r != "object" || !("__html" in r))
            throw Error(o(61));
          if (a = r.__html, a != null) {
            if (u.children != null) throw Error(o(60));
            e.innerHTML = a;
          }
        }
        break;
      case "children":
        typeof r == "string" ? Tl(e, r) : (typeof r == "number" || typeof r == "bigint") && Tl(e, "" + r);
        break;
      case "onScroll":
        r != null && Ce("scroll", e);
        break;
      case "onScrollEnd":
        r != null && Ce("scrollend", e);
        break;
      case "onClick":
        r != null && (e.onclick = qn);
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        if (!Ld.hasOwnProperty(a))
          e: {
            if (a[0] === "o" && a[1] === "n" && (u = a.endsWith("Capture"), t = a.slice(2, u ? a.length - 7 : void 0), c = e[wt] || null, c = c != null ? c[a] : null, typeof c == "function" && e.removeEventListener(t, c, u), typeof r == "function")) {
              typeof c != "function" && c !== null && (a in e ? e[a] = null : e.hasAttribute(a) && e.removeAttribute(a)), e.addEventListener(t, r, u);
              break e;
            }
            a in e ? e[a] = r : r === !0 ? e.setAttribute(a, "") : Qi(e, a, r);
          }
    }
  }
  function bt(e, t, a) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        Ce("error", e), Ce("load", e);
        var r = !1, u = !1, c;
        for (c in a)
          if (a.hasOwnProperty(c)) {
            var p = a[c];
            if (p != null)
              switch (c) {
                case "src":
                  r = !0;
                  break;
                case "srcSet":
                  u = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(o(137, t));
                default:
                  Le(e, t, c, p, a, null);
              }
          }
        u && Le(e, t, "srcSet", a.srcSet, a, null), r && Le(e, t, "src", a.src, a, null);
        return;
      case "input":
        Ce("invalid", e);
        var b = c = p = u = null, A = null, L = null;
        for (r in a)
          if (a.hasOwnProperty(r)) {
            var V = a[r];
            if (V != null)
              switch (r) {
                case "name":
                  u = V;
                  break;
                case "type":
                  p = V;
                  break;
                case "checked":
                  A = V;
                  break;
                case "defaultChecked":
                  L = V;
                  break;
                case "value":
                  c = V;
                  break;
                case "defaultValue":
                  b = V;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (V != null)
                    throw Error(o(137, t));
                  break;
                default:
                  Le(e, t, r, V, a, null);
              }
          }
        Yd(
          e,
          c,
          b,
          A,
          L,
          p,
          u,
          !1
        );
        return;
      case "select":
        Ce("invalid", e), r = p = c = null;
        for (u in a)
          if (a.hasOwnProperty(u) && (b = a[u], b != null))
            switch (u) {
              case "value":
                c = b;
                break;
              case "defaultValue":
                p = b;
                break;
              case "multiple":
                r = b;
              default:
                Le(e, t, u, b, a, null);
            }
        t = c, a = p, e.multiple = !!r, t != null ? Cl(e, !!r, t, !1) : a != null && Cl(e, !!r, a, !0);
        return;
      case "textarea":
        Ce("invalid", e), c = u = r = null;
        for (p in a)
          if (a.hasOwnProperty(p) && (b = a[p], b != null))
            switch (p) {
              case "value":
                r = b;
                break;
              case "defaultValue":
                u = b;
                break;
              case "children":
                c = b;
                break;
              case "dangerouslySetInnerHTML":
                if (b != null) throw Error(o(91));
                break;
              default:
                Le(e, t, p, b, a, null);
            }
        Vd(e, r, u, c);
        return;
      case "option":
        for (A in a)
          if (a.hasOwnProperty(A) && (r = a[A], r != null))
            switch (A) {
              case "selected":
                e.selected = r && typeof r != "function" && typeof r != "symbol";
                break;
              default:
                Le(e, t, A, r, a, null);
            }
        return;
      case "dialog":
        Ce("beforetoggle", e), Ce("toggle", e), Ce("cancel", e), Ce("close", e);
        break;
      case "iframe":
      case "object":
        Ce("load", e);
        break;
      case "video":
      case "audio":
        for (r = 0; r < ni.length; r++)
          Ce(ni[r], e);
        break;
      case "image":
        Ce("error", e), Ce("load", e);
        break;
      case "details":
        Ce("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        Ce("error", e), Ce("load", e);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (L in a)
          if (a.hasOwnProperty(L) && (r = a[L], r != null))
            switch (L) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, t));
              default:
                Le(e, t, L, r, a, null);
            }
        return;
      default:
        if (ns(t)) {
          for (V in a)
            a.hasOwnProperty(V) && (r = a[V], r !== void 0 && Yc(
              e,
              t,
              V,
              r,
              a,
              void 0
            ));
          return;
        }
    }
    for (b in a)
      a.hasOwnProperty(b) && (r = a[b], r != null && Le(e, t, b, r, a, null));
  }
  function t1(e, t, a, r) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var u = null, c = null, p = null, b = null, A = null, L = null, V = null;
        for (q in a) {
          var J = a[q];
          if (a.hasOwnProperty(q) && J != null)
            switch (q) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                A = J;
              default:
                r.hasOwnProperty(q) || Le(e, t, q, null, r, J);
            }
        }
        for (var j in r) {
          var q = r[j];
          if (J = a[j], r.hasOwnProperty(j) && (q != null || J != null))
            switch (j) {
              case "type":
                c = q;
                break;
              case "name":
                u = q;
                break;
              case "checked":
                L = q;
                break;
              case "defaultChecked":
                V = q;
                break;
              case "value":
                p = q;
                break;
              case "defaultValue":
                b = q;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (q != null)
                  throw Error(o(137, t));
                break;
              default:
                q !== J && Le(
                  e,
                  t,
                  j,
                  q,
                  r,
                  J
                );
            }
        }
        es(
          e,
          p,
          b,
          A,
          L,
          V,
          c,
          u
        );
        return;
      case "select":
        q = p = b = j = null;
        for (c in a)
          if (A = a[c], a.hasOwnProperty(c) && A != null)
            switch (c) {
              case "value":
                break;
              case "multiple":
                q = A;
              default:
                r.hasOwnProperty(c) || Le(
                  e,
                  t,
                  c,
                  null,
                  r,
                  A
                );
            }
        for (u in r)
          if (c = r[u], A = a[u], r.hasOwnProperty(u) && (c != null || A != null))
            switch (u) {
              case "value":
                j = c;
                break;
              case "defaultValue":
                b = c;
                break;
              case "multiple":
                p = c;
              default:
                c !== A && Le(
                  e,
                  t,
                  u,
                  c,
                  r,
                  A
                );
            }
        t = b, a = p, r = q, j != null ? Cl(e, !!a, j, !1) : !!r != !!a && (t != null ? Cl(e, !!a, t, !0) : Cl(e, !!a, a ? [] : "", !1));
        return;
      case "textarea":
        q = j = null;
        for (b in a)
          if (u = a[b], a.hasOwnProperty(b) && u != null && !r.hasOwnProperty(b))
            switch (b) {
              case "value":
                break;
              case "children":
                break;
              default:
                Le(e, t, b, null, r, u);
            }
        for (p in r)
          if (u = r[p], c = a[p], r.hasOwnProperty(p) && (u != null || c != null))
            switch (p) {
              case "value":
                j = u;
                break;
              case "defaultValue":
                q = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(o(91));
                break;
              default:
                u !== c && Le(e, t, p, u, r, c);
            }
        Gd(e, j, q);
        return;
      case "option":
        for (var oe in a)
          if (j = a[oe], a.hasOwnProperty(oe) && j != null && !r.hasOwnProperty(oe))
            switch (oe) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Le(
                  e,
                  t,
                  oe,
                  null,
                  r,
                  j
                );
            }
        for (A in r)
          if (j = r[A], q = a[A], r.hasOwnProperty(A) && j !== q && (j != null || q != null))
            switch (A) {
              case "selected":
                e.selected = j && typeof j != "function" && typeof j != "symbol";
                break;
              default:
                Le(
                  e,
                  t,
                  A,
                  j,
                  r,
                  q
                );
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var de in a)
          j = a[de], a.hasOwnProperty(de) && j != null && !r.hasOwnProperty(de) && Le(e, t, de, null, r, j);
        for (L in r)
          if (j = r[L], q = a[L], r.hasOwnProperty(L) && j !== q && (j != null || q != null))
            switch (L) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (j != null)
                  throw Error(o(137, t));
                break;
              default:
                Le(
                  e,
                  t,
                  L,
                  j,
                  r,
                  q
                );
            }
        return;
      default:
        if (ns(t)) {
          for (var je in a)
            j = a[je], a.hasOwnProperty(je) && j !== void 0 && !r.hasOwnProperty(je) && Yc(
              e,
              t,
              je,
              void 0,
              r,
              j
            );
          for (V in r)
            j = r[V], q = a[V], !r.hasOwnProperty(V) || j === q || j === void 0 && q === void 0 || Yc(
              e,
              t,
              V,
              j,
              r,
              q
            );
          return;
        }
    }
    for (var B in a)
      j = a[B], a.hasOwnProperty(B) && j != null && !r.hasOwnProperty(B) && Le(e, t, B, null, r, j);
    for (J in r)
      j = r[J], q = a[J], !r.hasOwnProperty(J) || j === q || j == null && q == null || Le(e, t, J, j, r, q);
  }
  function Km(e) {
    switch (e) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function n1() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, a = performance.getEntriesByType("resource"), r = 0; r < a.length; r++) {
        var u = a[r], c = u.transferSize, p = u.initiatorType, b = u.duration;
        if (c && b && Km(p)) {
          for (p = 0, b = u.responseEnd, r += 1; r < a.length; r++) {
            var A = a[r], L = A.startTime;
            if (L > b) break;
            var V = A.transferSize, J = A.initiatorType;
            V && Km(J) && (A = A.responseEnd, p += V * (A < b ? 1 : (b - L) / (A - L)));
          }
          if (--r, t += 8 * (c + p) / (u.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Gc = null, Vc = null;
  function Xo(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Zm(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Jm(e, t) {
    if (e === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function Xc(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Qc = null;
  function a1() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Qc ? !1 : (Qc = e, !0) : (Qc = null, !1);
  }
  var Wm = typeof setTimeout == "function" ? setTimeout : void 0, l1 = typeof clearTimeout == "function" ? clearTimeout : void 0, Fm = typeof Promise == "function" ? Promise : void 0, r1 = typeof queueMicrotask == "function" ? queueMicrotask : typeof Fm < "u" ? function(e) {
    return Fm.resolve(null).then(e).catch(i1);
  } : Wm;
  function i1(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function za(e) {
    return e === "head";
  }
  function Im(e, t) {
    var a = t, r = 0;
    do {
      var u = a.nextSibling;
      if (e.removeChild(a), u && u.nodeType === 8)
        if (a = u.data, a === "/$" || a === "/&") {
          if (r === 0) {
            e.removeChild(u), tr(t);
            return;
          }
          r--;
        } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&")
          r++;
        else if (a === "html")
          li(e.ownerDocument.documentElement);
        else if (a === "head") {
          a = e.ownerDocument.head, li(a);
          for (var c = a.firstChild; c; ) {
            var p = c.nextSibling, b = c.nodeName;
            c[Er] || b === "SCRIPT" || b === "STYLE" || b === "LINK" && c.rel.toLowerCase() === "stylesheet" || a.removeChild(c), c = p;
          }
        } else
          a === "body" && li(e.ownerDocument.body);
      a = u;
    } while (a);
    tr(t);
  }
  function Pm(e, t) {
    var a = e;
    e = 0;
    do {
      var r = a.nextSibling;
      if (a.nodeType === 1 ? t ? (a._stashedDisplay = a.style.display, a.style.display = "none") : (a.style.display = a._stashedDisplay || "", a.getAttribute("style") === "" && a.removeAttribute("style")) : a.nodeType === 3 && (t ? (a._stashedText = a.nodeValue, a.nodeValue = "") : a.nodeValue = a._stashedText || ""), r && r.nodeType === 8)
        if (a = r.data, a === "/$") {
          if (e === 0) break;
          e--;
        } else
          a !== "$" && a !== "$?" && a !== "$~" && a !== "$!" || e++;
      a = r;
    } while (a);
  }
  function Kc(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var a = t;
      switch (t = t.nextSibling, a.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Kc(a), Iu(a);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (a.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(a);
    }
  }
  function o1(e, t, a, r) {
    for (; e.nodeType === 1; ) {
      var u = a;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (r) {
        if (!e[Er])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (c = e.getAttribute("rel"), c === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (c !== u.rel || e.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || e.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || e.getAttribute("title") !== (u.title == null ? null : u.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (c = e.getAttribute("src"), (c !== (u.src == null ? null : u.src) || e.getAttribute("type") !== (u.type == null ? null : u.type) || e.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && c && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var c = u.name == null ? null : "" + u.name;
        if (u.type === "hidden" && e.getAttribute("name") === c)
          return e;
      } else return e;
      if (e = fn(e.nextSibling), e === null) break;
    }
    return null;
  }
  function u1(e, t, a) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !a || (e = fn(e.nextSibling), e === null)) return null;
    return e;
  }
  function eg(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = fn(e.nextSibling), e === null)) return null;
    return e;
  }
  function Zc(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function Jc(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function s1(e, t) {
    var a = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || a.readyState !== "loading")
      t();
    else {
      var r = function() {
        t(), a.removeEventListener("DOMContentLoaded", r);
      };
      a.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
    }
  }
  function fn(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var Wc = null;
  function tg(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "/$" || a === "/&") {
          if (t === 0)
            return fn(e.nextSibling);
          t--;
        } else
          a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function ng(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "$" || a === "$!" || a === "$?" || a === "$~" || a === "&") {
          if (t === 0) return e;
          t--;
        } else a !== "/$" && a !== "/&" || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function ag(e, t, a) {
    switch (t = Xo(a), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(o(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(o(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(o(454));
        return e;
      default:
        throw Error(o(451));
    }
  }
  function li(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    Iu(e);
  }
  var dn = /* @__PURE__ */ new Map(), lg = /* @__PURE__ */ new Set();
  function Qo(e) {
    return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
  }
  var aa = W.d;
  W.d = {
    f: c1,
    r: f1,
    D: d1,
    C: p1,
    L: h1,
    m: m1,
    X: y1,
    S: g1,
    M: v1
  };
  function c1() {
    var e = aa.f(), t = Lo();
    return e || t;
  }
  function f1(e) {
    var t = Sl(e);
    t !== null && t.tag === 5 && t.type === "form" ? xh(t) : aa.r(e);
  }
  var Il = typeof document > "u" ? null : document;
  function rg(e, t, a) {
    var r = Il;
    if (r && typeof t == "string" && t) {
      var u = an(t);
      u = 'link[rel="' + e + '"][href="' + u + '"]', typeof a == "string" && (u += '[crossorigin="' + a + '"]'), lg.has(u) || (lg.add(u), e = { rel: e, crossOrigin: a, href: t }, r.querySelector(u) === null && (t = r.createElement("link"), bt(t, "link", e), dt(t), r.head.appendChild(t)));
    }
  }
  function d1(e) {
    aa.D(e), rg("dns-prefetch", e, null);
  }
  function p1(e, t) {
    aa.C(e, t), rg("preconnect", e, t);
  }
  function h1(e, t, a) {
    aa.L(e, t, a);
    var r = Il;
    if (r && e && t) {
      var u = 'link[rel="preload"][as="' + an(t) + '"]';
      t === "image" && a && a.imageSrcSet ? (u += '[imagesrcset="' + an(
        a.imageSrcSet
      ) + '"]', typeof a.imageSizes == "string" && (u += '[imagesizes="' + an(
        a.imageSizes
      ) + '"]')) : u += '[href="' + an(e) + '"]';
      var c = u;
      switch (t) {
        case "style":
          c = Pl(e);
          break;
        case "script":
          c = er(e);
      }
      dn.has(c) || (e = y(
        {
          rel: "preload",
          href: t === "image" && a && a.imageSrcSet ? void 0 : e,
          as: t
        },
        a
      ), dn.set(c, e), r.querySelector(u) !== null || t === "style" && r.querySelector(ri(c)) || t === "script" && r.querySelector(ii(c)) || (t = r.createElement("link"), bt(t, "link", e), dt(t), r.head.appendChild(t)));
    }
  }
  function m1(e, t) {
    aa.m(e, t);
    var a = Il;
    if (a && e) {
      var r = t && typeof t.as == "string" ? t.as : "script", u = 'link[rel="modulepreload"][as="' + an(r) + '"][href="' + an(e) + '"]', c = u;
      switch (r) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          c = er(e);
      }
      if (!dn.has(c) && (e = y({ rel: "modulepreload", href: e }, t), dn.set(c, e), a.querySelector(u) === null)) {
        switch (r) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(ii(c)))
              return;
        }
        r = a.createElement("link"), bt(r, "link", e), dt(r), a.head.appendChild(r);
      }
    }
  }
  function g1(e, t, a) {
    aa.S(e, t, a);
    var r = Il;
    if (r && e) {
      var u = xl(r).hoistableStyles, c = Pl(e);
      t = t || "default";
      var p = u.get(c);
      if (!p) {
        var b = { loading: 0, preload: null };
        if (p = r.querySelector(
          ri(c)
        ))
          b.loading = 5;
        else {
          e = y(
            { rel: "stylesheet", href: e, "data-precedence": t },
            a
          ), (a = dn.get(c)) && Fc(e, a);
          var A = p = r.createElement("link");
          dt(A), bt(A, "link", e), A._p = new Promise(function(L, V) {
            A.onload = L, A.onerror = V;
          }), A.addEventListener("load", function() {
            b.loading |= 1;
          }), A.addEventListener("error", function() {
            b.loading |= 2;
          }), b.loading |= 4, Ko(p, t, r);
        }
        p = {
          type: "stylesheet",
          instance: p,
          count: 1,
          state: b
        }, u.set(c, p);
      }
    }
  }
  function y1(e, t) {
    aa.X(e, t);
    var a = Il;
    if (a && e) {
      var r = xl(a).hoistableScripts, u = er(e), c = r.get(u);
      c || (c = a.querySelector(ii(u)), c || (e = y({ src: e, async: !0 }, t), (t = dn.get(u)) && Ic(e, t), c = a.createElement("script"), dt(c), bt(c, "link", e), a.head.appendChild(c)), c = {
        type: "script",
        instance: c,
        count: 1,
        state: null
      }, r.set(u, c));
    }
  }
  function v1(e, t) {
    aa.M(e, t);
    var a = Il;
    if (a && e) {
      var r = xl(a).hoistableScripts, u = er(e), c = r.get(u);
      c || (c = a.querySelector(ii(u)), c || (e = y({ src: e, async: !0, type: "module" }, t), (t = dn.get(u)) && Ic(e, t), c = a.createElement("script"), dt(c), bt(c, "link", e), a.head.appendChild(c)), c = {
        type: "script",
        instance: c,
        count: 1,
        state: null
      }, r.set(u, c));
    }
  }
  function ig(e, t, a, r) {
    var u = (u = he.current) ? Qo(u) : null;
    if (!u) throw Error(o(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string" ? (t = Pl(a.href), a = xl(
          u
        ).hoistableStyles, r = a.get(t), r || (r = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, a.set(t, r)), r) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
          e = Pl(a.href);
          var c = xl(
            u
          ).hoistableStyles, p = c.get(e);
          if (p || (u = u.ownerDocument || u, p = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, c.set(e, p), (c = u.querySelector(
            ri(e)
          )) && !c._p && (p.instance = c, p.state.loading = 5), dn.has(e) || (a = {
            rel: "preload",
            as: "style",
            href: a.href,
            crossOrigin: a.crossOrigin,
            integrity: a.integrity,
            media: a.media,
            hrefLang: a.hrefLang,
            referrerPolicy: a.referrerPolicy
          }, dn.set(e, a), c || b1(
            u,
            e,
            a,
            p.state
          ))), t && r === null)
            throw Error(o(528, ""));
          return p;
        }
        if (t && r !== null)
          throw Error(o(529, ""));
        return null;
      case "script":
        return t = a.async, a = a.src, typeof a == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = er(a), a = xl(
          u
        ).hoistableScripts, r = a.get(t), r || (r = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, a.set(t, r)), r) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(o(444, e));
    }
  }
  function Pl(e) {
    return 'href="' + an(e) + '"';
  }
  function ri(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function og(e) {
    return y({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function b1(e, t, a, r) {
    e.querySelector('link[rel="preload"][as="style"][' + t + "]") ? r.loading = 1 : (t = e.createElement("link"), r.preload = t, t.addEventListener("load", function() {
      return r.loading |= 1;
    }), t.addEventListener("error", function() {
      return r.loading |= 2;
    }), bt(t, "link", a), dt(t), e.head.appendChild(t));
  }
  function er(e) {
    return '[src="' + an(e) + '"]';
  }
  function ii(e) {
    return "script[async]" + e;
  }
  function ug(e, t, a) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var r = e.querySelector(
            'style[data-href~="' + an(a.href) + '"]'
          );
          if (r)
            return t.instance = r, dt(r), r;
          var u = y({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null
          });
          return r = (e.ownerDocument || e).createElement(
            "style"
          ), dt(r), bt(r, "style", u), Ko(r, a.precedence, e), t.instance = r;
        case "stylesheet":
          u = Pl(a.href);
          var c = e.querySelector(
            ri(u)
          );
          if (c)
            return t.state.loading |= 4, t.instance = c, dt(c), c;
          r = og(a), (u = dn.get(u)) && Fc(r, u), c = (e.ownerDocument || e).createElement("link"), dt(c);
          var p = c;
          return p._p = new Promise(function(b, A) {
            p.onload = b, p.onerror = A;
          }), bt(c, "link", r), t.state.loading |= 4, Ko(c, a.precedence, e), t.instance = c;
        case "script":
          return c = er(a.src), (u = e.querySelector(
            ii(c)
          )) ? (t.instance = u, dt(u), u) : (r = a, (u = dn.get(c)) && (r = y({}, a), Ic(r, u)), e = e.ownerDocument || e, u = e.createElement("script"), dt(u), bt(u, "link", r), e.head.appendChild(u), t.instance = u);
        case "void":
          return null;
        default:
          throw Error(o(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (r = t.instance, t.state.loading |= 4, Ko(r, a.precedence, e));
    return t.instance;
  }
  function Ko(e, t, a) {
    for (var r = a.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = r.length ? r[r.length - 1] : null, c = u, p = 0; p < r.length; p++) {
      var b = r[p];
      if (b.dataset.precedence === t) c = b;
      else if (c !== u) break;
    }
    c ? c.parentNode.insertBefore(e, c.nextSibling) : (t = a.nodeType === 9 ? a.head : a, t.insertBefore(e, t.firstChild));
  }
  function Fc(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function Ic(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Zo = null;
  function sg(e, t, a) {
    if (Zo === null) {
      var r = /* @__PURE__ */ new Map(), u = Zo = /* @__PURE__ */ new Map();
      u.set(a, r);
    } else
      u = Zo, r = u.get(a), r || (r = /* @__PURE__ */ new Map(), u.set(a, r));
    if (r.has(e)) return r;
    for (r.set(e, null), a = a.getElementsByTagName(e), u = 0; u < a.length; u++) {
      var c = a[u];
      if (!(c[Er] || c[mt] || e === "link" && c.getAttribute("rel") === "stylesheet") && c.namespaceURI !== "http://www.w3.org/2000/svg") {
        var p = c.getAttribute(t) || "";
        p = e + p;
        var b = r.get(p);
        b ? b.push(c) : r.set(p, [c]);
      }
    }
    return r;
  }
  function cg(e, t, a) {
    e = e.ownerDocument || e, e.head.insertBefore(
      a,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function S1(e, t, a) {
    if (a === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
          break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
          break;
        switch (t.rel) {
          case "stylesheet":
            return e = t.disabled, typeof t.precedence == "string" && e == null;
          default:
            return !0;
        }
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function fg(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function x1(e, t, a, r) {
    if (a.type === "stylesheet" && (typeof r.media != "string" || matchMedia(r.media).matches !== !1) && (a.state.loading & 4) === 0) {
      if (a.instance === null) {
        var u = Pl(r.href), c = t.querySelector(
          ri(u)
        );
        if (c) {
          t = c._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Jo.bind(e), t.then(e, e)), a.state.loading |= 4, a.instance = c, dt(c);
          return;
        }
        c = t.ownerDocument || t, r = og(r), (u = dn.get(u)) && Fc(r, u), c = c.createElement("link"), dt(c);
        var p = c;
        p._p = new Promise(function(b, A) {
          p.onload = b, p.onerror = A;
        }), bt(c, "link", r), a.instance = c;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(a, t), (t = a.state.preload) && (a.state.loading & 3) === 0 && (e.count++, a = Jo.bind(e), t.addEventListener("load", a), t.addEventListener("error", a));
    }
  }
  var Pc = 0;
  function E1(e, t) {
    return e.stylesheets && e.count === 0 && Fo(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(a) {
      var r = setTimeout(function() {
        if (e.stylesheets && Fo(e, e.stylesheets), e.unsuspend) {
          var c = e.unsuspend;
          e.unsuspend = null, c();
        }
      }, 6e4 + t);
      0 < e.imgBytes && Pc === 0 && (Pc = 62500 * n1());
      var u = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Fo(e, e.stylesheets), e.unsuspend)) {
            var c = e.unsuspend;
            e.unsuspend = null, c();
          }
        },
        (e.imgBytes > Pc ? 50 : 800) + t
      );
      return e.unsuspend = a, function() {
        e.unsuspend = null, clearTimeout(r), clearTimeout(u);
      };
    } : null;
  }
  function Jo() {
    if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
      if (this.stylesheets) Fo(this, this.stylesheets);
      else if (this.unsuspend) {
        var e = this.unsuspend;
        this.unsuspend = null, e();
      }
    }
  }
  var Wo = null;
  function Fo(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Wo = /* @__PURE__ */ new Map(), t.forEach(C1, e), Wo = null, Jo.call(e));
  }
  function C1(e, t) {
    if (!(t.state.loading & 4)) {
      var a = Wo.get(e);
      if (a) var r = a.get(null);
      else {
        a = /* @__PURE__ */ new Map(), Wo.set(e, a);
        for (var u = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), c = 0; c < u.length; c++) {
          var p = u[c];
          (p.nodeName === "LINK" || p.getAttribute("media") !== "not all") && (a.set(p.dataset.precedence, p), r = p);
        }
        r && a.set(null, r);
      }
      u = t.instance, p = u.getAttribute("data-precedence"), c = a.get(p) || r, c === r && a.set(null, u), a.set(p, u), this.count++, r = Jo.bind(this), u.addEventListener("load", r), u.addEventListener("error", r), c ? c.parentNode.insertBefore(u, c.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(u, e.firstChild)), t.state.loading |= 4;
    }
  }
  var oi = {
    $$typeof: D,
    Provider: null,
    Consumer: null,
    _currentValue: P,
    _currentValue2: P,
    _threadCount: 0
  };
  function T1(e, t, a, r, u, c, p, b, A) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Zu(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Zu(0), this.hiddenUpdates = Zu(null), this.identifierPrefix = r, this.onUncaughtError = u, this.onCaughtError = c, this.onRecoverableError = p, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = A, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function dg(e, t, a, r, u, c, p, b, A, L, V, J) {
    return e = new T1(
      e,
      t,
      a,
      p,
      A,
      L,
      V,
      J,
      b
    ), t = 1, c === !0 && (t |= 24), c = Vt(3, null, null, t), e.current = c, c.stateNode = e, t = Ds(), t.refCount++, e.pooledCache = t, t.refCount++, c.memoizedState = {
      element: r,
      isDehydrated: a,
      cache: t
    }, ks(c), e;
  }
  function pg(e) {
    return e ? (e = _l, e) : _l;
  }
  function hg(e, t, a, r, u, c) {
    u = pg(u), r.context === null ? r.context = u : r.pendingContext = u, r = va(t), r.payload = { element: a }, c = c === void 0 ? null : c, c !== null && (r.callback = c), a = ba(e, r, t), a !== null && (kt(a, e, t), Hr(a, e, t));
  }
  function mg(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var a = e.retryLane;
      e.retryLane = a !== 0 && a < t ? a : t;
    }
  }
  function ef(e, t) {
    mg(e, t), (e = e.alternate) && mg(e, t);
  }
  function gg(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Fa(e, 67108864);
      t !== null && kt(t, e, 67108864), ef(e, 67108864);
    }
  }
  function yg(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Jt();
      t = Ju(t);
      var a = Fa(e, t);
      a !== null && kt(a, e, t), ef(e, t);
    }
  }
  var Io = !0;
  function R1(e, t, a, r) {
    var u = N.T;
    N.T = null;
    var c = W.p;
    try {
      W.p = 2, tf(e, t, a, r);
    } finally {
      W.p = c, N.T = u;
    }
  }
  function A1(e, t, a, r) {
    var u = N.T;
    N.T = null;
    var c = W.p;
    try {
      W.p = 8, tf(e, t, a, r);
    } finally {
      W.p = c, N.T = u;
    }
  }
  function tf(e, t, a, r) {
    if (Io) {
      var u = nf(r);
      if (u === null)
        qc(
          e,
          t,
          r,
          Po,
          a
        ), bg(e, r);
      else if (M1(
        u,
        e,
        t,
        a,
        r
      ))
        r.stopPropagation();
      else if (bg(e, r), t & 4 && -1 < O1.indexOf(e)) {
        for (; u !== null; ) {
          var c = Sl(u);
          if (c !== null)
            switch (c.tag) {
              case 3:
                if (c = c.stateNode, c.current.memoizedState.isDehydrated) {
                  var p = Qa(c.pendingLanes);
                  if (p !== 0) {
                    var b = c;
                    for (b.pendingLanes |= 2, b.entangledLanes |= 2; p; ) {
                      var A = 1 << 31 - Yt(p);
                      b.entanglements[1] |= A, p &= ~A;
                    }
                    Mn(c), (ze & 6) === 0 && (Uo = xt() + 500, ti(0));
                  }
                }
                break;
              case 31:
              case 13:
                b = Fa(c, 2), b !== null && kt(b, c, 2), Lo(), ef(c, 2);
            }
          if (c = nf(r), c === null && qc(
            e,
            t,
            r,
            Po,
            a
          ), c === u) break;
          u = c;
        }
        u !== null && r.stopPropagation();
      } else
        qc(
          e,
          t,
          r,
          null,
          a
        );
    }
  }
  function nf(e) {
    return e = ls(e), af(e);
  }
  var Po = null;
  function af(e) {
    if (Po = null, e = bl(e), e !== null) {
      var t = f(e);
      if (t === null) e = null;
      else {
        var a = t.tag;
        if (a === 13) {
          if (e = d(t), e !== null) return e;
          e = null;
        } else if (a === 31) {
          if (e = h(t), e !== null) return e;
          e = null;
        } else if (a === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return Po = e, null;
  }
  function vg(e) {
    switch (e) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (qi()) {
          case vr:
            return 2;
          case br:
            return 8;
          case rt:
          case Et:
            return 32;
          case Ct:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var lf = !1, wa = null, _a = null, Da = null, ui = /* @__PURE__ */ new Map(), si = /* @__PURE__ */ new Map(), Na = [], O1 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function bg(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        wa = null;
        break;
      case "dragenter":
      case "dragleave":
        _a = null;
        break;
      case "mouseover":
      case "mouseout":
        Da = null;
        break;
      case "pointerover":
      case "pointerout":
        ui.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        si.delete(t.pointerId);
    }
  }
  function ci(e, t, a, r, u, c) {
    return e === null || e.nativeEvent !== c ? (e = {
      blockedOn: t,
      domEventName: a,
      eventSystemFlags: r,
      nativeEvent: c,
      targetContainers: [u]
    }, t !== null && (t = Sl(t), t !== null && gg(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), e);
  }
  function M1(e, t, a, r, u) {
    switch (t) {
      case "focusin":
        return wa = ci(
          wa,
          e,
          t,
          a,
          r,
          u
        ), !0;
      case "dragenter":
        return _a = ci(
          _a,
          e,
          t,
          a,
          r,
          u
        ), !0;
      case "mouseover":
        return Da = ci(
          Da,
          e,
          t,
          a,
          r,
          u
        ), !0;
      case "pointerover":
        var c = u.pointerId;
        return ui.set(
          c,
          ci(
            ui.get(c) || null,
            e,
            t,
            a,
            r,
            u
          )
        ), !0;
      case "gotpointercapture":
        return c = u.pointerId, si.set(
          c,
          ci(
            si.get(c) || null,
            e,
            t,
            a,
            r,
            u
          )
        ), !0;
    }
    return !1;
  }
  function Sg(e) {
    var t = bl(e.target);
    if (t !== null) {
      var a = f(t);
      if (a !== null) {
        if (t = a.tag, t === 13) {
          if (t = d(a), t !== null) {
            e.blockedOn = t, Bd(e.priority, function() {
              yg(a);
            });
            return;
          }
        } else if (t === 31) {
          if (t = h(a), t !== null) {
            e.blockedOn = t, Bd(e.priority, function() {
              yg(a);
            });
            return;
          }
        } else if (t === 3 && a.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function eu(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var a = nf(e.nativeEvent);
      if (a === null) {
        a = e.nativeEvent;
        var r = new a.constructor(
          a.type,
          a
        );
        as = r, a.target.dispatchEvent(r), as = null;
      } else
        return t = Sl(a), t !== null && gg(t), e.blockedOn = a, !1;
      t.shift();
    }
    return !0;
  }
  function xg(e, t, a) {
    eu(e) && a.delete(t);
  }
  function z1() {
    lf = !1, wa !== null && eu(wa) && (wa = null), _a !== null && eu(_a) && (_a = null), Da !== null && eu(Da) && (Da = null), ui.forEach(xg), si.forEach(xg);
  }
  function tu(e, t) {
    e.blockedOn === t && (e.blockedOn = null, lf || (lf = !0, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      z1
    )));
  }
  var nu = null;
  function Eg(e) {
    nu !== e && (nu = e, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      function() {
        nu === e && (nu = null);
        for (var t = 0; t < e.length; t += 3) {
          var a = e[t], r = e[t + 1], u = e[t + 2];
          if (typeof r != "function") {
            if (af(r || a) === null)
              continue;
            break;
          }
          var c = Sl(a);
          c !== null && (e.splice(t, 3), t -= 3, nc(
            c,
            {
              pending: !0,
              data: u,
              method: a.method,
              action: r
            },
            r,
            u
          ));
        }
      }
    ));
  }
  function tr(e) {
    function t(A) {
      return tu(A, e);
    }
    wa !== null && tu(wa, e), _a !== null && tu(_a, e), Da !== null && tu(Da, e), ui.forEach(t), si.forEach(t);
    for (var a = 0; a < Na.length; a++) {
      var r = Na[a];
      r.blockedOn === e && (r.blockedOn = null);
    }
    for (; 0 < Na.length && (a = Na[0], a.blockedOn === null); )
      Sg(a), a.blockedOn === null && Na.shift();
    if (a = (e.ownerDocument || e).$$reactFormReplay, a != null)
      for (r = 0; r < a.length; r += 3) {
        var u = a[r], c = a[r + 1], p = u[wt] || null;
        if (typeof c == "function")
          p || Eg(a);
        else if (p) {
          var b = null;
          if (c && c.hasAttribute("formAction")) {
            if (u = c, p = c[wt] || null)
              b = p.formAction;
            else if (af(u) !== null) continue;
          } else b = p.action;
          typeof b == "function" ? a[r + 1] = b : (a.splice(r, 3), r -= 3), Eg(a);
        }
      }
  }
  function Cg() {
    function e(c) {
      c.canIntercept && c.info === "react-transition" && c.intercept({
        handler: function() {
          return new Promise(function(p) {
            return u = p;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      u !== null && (u(), u = null), r || setTimeout(a, 20);
    }
    function a() {
      if (!r && !navigation.transition) {
        var c = navigation.currentEntry;
        c && c.url != null && navigation.navigate(c.url, {
          state: c.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var r = !1, u = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(a, 100), function() {
        r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), u !== null && (u(), u = null);
      };
    }
  }
  function rf(e) {
    this._internalRoot = e;
  }
  au.prototype.render = rf.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    var a = t.current, r = Jt();
    hg(a, r, e, t, null, null);
  }, au.prototype.unmount = rf.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      hg(e.current, 2, null, e, null, null), Lo(), t[vl] = null;
    }
  };
  function au(e) {
    this._internalRoot = e;
  }
  au.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Nd();
      e = { blockedOn: null, target: e, priority: t };
      for (var a = 0; a < Na.length && t !== 0 && t < Na[a].priority; a++) ;
      Na.splice(a, 0, e), a === 0 && Sg(e);
    }
  };
  var Tg = l.version;
  if (Tg !== "19.2.8")
    throw Error(
      o(
        527,
        Tg,
        "19.2.8"
      )
    );
  W.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = g(t), e = e !== null ? v(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var w1 = {
    bundleType: 0,
    version: "19.2.8",
    rendererPackageName: "react-dom",
    currentDispatcherRef: N,
    reconcilerVersion: "19.2.8"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var lu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!lu.isDisabled && lu.supportsFiber)
      try {
        At = lu.inject(
          w1
        ), qt = lu;
      } catch {
      }
  }
  return gi.createRoot = function(e, t) {
    if (!s(e)) throw Error(o(299));
    var a = !1, r = "", u = _h, c = Dh, p = Nh;
    return t != null && (t.unstable_strictMode === !0 && (a = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (c = t.onCaughtError), t.onRecoverableError !== void 0 && (p = t.onRecoverableError)), t = dg(
      e,
      1,
      !1,
      null,
      null,
      a,
      r,
      null,
      u,
      c,
      p,
      Cg
    ), e[vl] = t.current, $c(e), new rf(t);
  }, gi.hydrateRoot = function(e, t, a) {
    if (!s(e)) throw Error(o(299));
    var r = !1, u = "", c = _h, p = Dh, b = Nh, A = null;
    return a != null && (a.unstable_strictMode === !0 && (r = !0), a.identifierPrefix !== void 0 && (u = a.identifierPrefix), a.onUncaughtError !== void 0 && (c = a.onUncaughtError), a.onCaughtError !== void 0 && (p = a.onCaughtError), a.onRecoverableError !== void 0 && (b = a.onRecoverableError), a.formState !== void 0 && (A = a.formState)), t = dg(
      e,
      1,
      !0,
      t,
      a ?? null,
      r,
      u,
      A,
      c,
      p,
      b,
      Cg
    ), t.context = pg(null), a = t.current, r = Jt(), r = Ju(r), u = va(r), u.callback = null, ba(a, u, r), a = r, t.current.lanes = a, xr(t, a), Mn(t), e[vl] = t.current, $c(e), new au(t);
  }, gi.version = "19.2.8", gi;
}
var Oy;
function pT() {
  if (Oy) return Cf.exports;
  Oy = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (l) {
        console.error(l);
      }
  }
  return n(), Cf.exports = dT(), Cf.exports;
}
var hT = pT();
const mT = /* @__PURE__ */ Qf(hT);
function gT() {
  return $0;
}
const Mt = mC;
function en(n) {
  return pC(n);
}
function yT(n) {
  return Pt("MuiSvgIcon", n);
}
jt("MuiSvgIcon", ["root", "colorPrimary", "colorSecondary", "colorAction", "colorError", "colorDisabled", "fontSizeInherit", "fontSizeSmall", "fontSizeMedium", "fontSizeLarge"]);
const vT = (n) => {
  const {
    color: l,
    fontSize: i,
    classes: o
  } = n, s = {
    root: ["root", l !== "inherit" && `color${pe(l)}`, `fontSize${pe(i)}`]
  };
  return yn(s, yT, o);
}, bT = Ve("svg", {
  name: "MuiSvgIcon",
  slot: "Root",
  overridesResolver: (n, l) => {
    const {
      ownerState: i
    } = n;
    return [l.root, i.color !== "inherit" && l[`color${pe(i.color)}`], l[`fontSize${pe(i.fontSize)}`]];
  }
})(Mt(({
  theme: n
}) => {
  var l, i, o, s, f, d, h, m, g, v, y, C, R, T;
  return {
    userSelect: "none",
    width: "1em",
    height: "1em",
    display: "inline-block",
    flexShrink: 0,
    transition: (s = (l = n.transitions) == null ? void 0 : l.create) == null ? void 0 : s.call(l, "fill", {
      duration: (o = (i = (n.vars ?? n).transitions) == null ? void 0 : i.duration) == null ? void 0 : o.shorter
    }),
    variants: [
      {
        props: (E) => !E.hasSvgAsChild,
        style: {
          // the <svg> will define the property that has `currentColor`
          // for example heroicons uses fill="none" and stroke="currentColor"
          fill: "currentColor"
        }
      },
      {
        props: {
          fontSize: "inherit"
        },
        style: {
          fontSize: "inherit"
        }
      },
      {
        props: {
          fontSize: "small"
        },
        style: {
          fontSize: ((d = (f = n.typography) == null ? void 0 : f.pxToRem) == null ? void 0 : d.call(f, 20)) || "1.25rem"
        }
      },
      {
        props: {
          fontSize: "medium"
        },
        style: {
          fontSize: ((m = (h = n.typography) == null ? void 0 : h.pxToRem) == null ? void 0 : m.call(h, 24)) || "1.5rem"
        }
      },
      {
        props: {
          fontSize: "large"
        },
        style: {
          fontSize: ((v = (g = n.typography) == null ? void 0 : g.pxToRem) == null ? void 0 : v.call(g, 35)) || "2.1875rem"
        }
      },
      // TODO v5 deprecate color prop, v6 remove for sx
      ...Object.entries((n.vars ?? n).palette).filter(([, E]) => E && E.main).map(([E]) => {
        var M, _;
        return {
          props: {
            color: E
          },
          style: {
            color: (_ = (M = (n.vars ?? n).palette) == null ? void 0 : M[E]) == null ? void 0 : _.main
          }
        };
      }),
      {
        props: {
          color: "action"
        },
        style: {
          color: (C = (y = (n.vars ?? n).palette) == null ? void 0 : y.action) == null ? void 0 : C.active
        }
      },
      {
        props: {
          color: "disabled"
        },
        style: {
          color: (T = (R = (n.vars ?? n).palette) == null ? void 0 : R.action) == null ? void 0 : T.disabled
        }
      },
      {
        props: {
          color: "inherit"
        },
        style: {
          color: void 0
        }
      }
    ]
  };
})), $f = /* @__PURE__ */ x.forwardRef(function(l, i) {
  const o = en({
    props: l,
    name: "MuiSvgIcon"
  }), {
    children: s,
    className: f,
    color: d = "inherit",
    component: h = "svg",
    fontSize: m = "medium",
    htmlColor: g,
    inheritViewBox: v = !1,
    titleAccess: y,
    viewBox: C = "0 0 24 24",
    ...R
  } = o, T = /* @__PURE__ */ x.isValidElement(s) && s.type === "svg", E = {
    ...o,
    color: d,
    component: h,
    fontSize: m,
    instanceFontSize: l.fontSize,
    inheritViewBox: v,
    viewBox: C,
    hasSvgAsChild: T
  }, M = {};
  v || (M.viewBox = C);
  const _ = vT(E);
  return /* @__PURE__ */ K.jsxs(bT, {
    as: h,
    className: De(_.root, f),
    focusable: "false",
    color: g,
    "aria-hidden": y ? void 0 : !0,
    role: y ? "img" : void 0,
    ref: i,
    ...M,
    ...R,
    ...T && s.props,
    ownerState: E,
    children: [T ? s.props.children : s, y ? /* @__PURE__ */ K.jsx("title", {
      children: y
    }) : null]
  });
});
$f.muiName = "SvgIcon";
function Ku(n, l) {
  function i(o, s) {
    return /* @__PURE__ */ K.jsx($f, {
      "data-testid": `${l}Icon`,
      ref: s,
      ...o,
      children: n
    });
  }
  return i.muiName = $f.muiName, /* @__PURE__ */ x.memo(/* @__PURE__ */ x.forwardRef(i));
}
function ST(n, l) {
  if (!n)
    return l;
  if (typeof n == "function" || typeof l == "function")
    return (s) => {
      const f = typeof l == "function" ? l(s) : l, d = typeof n == "function" ? n({
        ...s,
        ...f
      }) : n, h = De(s == null ? void 0 : s.className, f == null ? void 0 : f.className, d == null ? void 0 : d.className);
      return {
        ...f,
        ...d,
        ...!!h && {
          className: h
        },
        ...(f == null ? void 0 : f.style) && (d == null ? void 0 : d.style) && {
          style: {
            ...f.style,
            ...d.style
          }
        },
        ...(f == null ? void 0 : f.sx) && (d == null ? void 0 : d.sx) && {
          sx: [...Array.isArray(f.sx) ? f.sx : [f.sx], ...Array.isArray(d.sx) ? d.sx : [d.sx]]
        }
      };
    };
  const i = l, o = De(i == null ? void 0 : i.className, n == null ? void 0 : n.className);
  return {
    ...l,
    ...n,
    ...!!o && {
      className: o
    },
    ...(i == null ? void 0 : i.style) && (n == null ? void 0 : n.style) && {
      style: {
        ...i.style,
        ...n.style
      }
    },
    ...(i == null ? void 0 : i.sx) && (n == null ? void 0 : n.sx) && {
      sx: [...Array.isArray(i.sx) ? i.sx : [i.sx], ...Array.isArray(n.sx) ? n.sx : [n.sx]]
    }
  };
}
function sv(n, l) {
  if (n == null) return {};
  var i = {};
  for (var o in n) if ({}.hasOwnProperty.call(n, o)) {
    if (l.indexOf(o) !== -1) continue;
    i[o] = n[o];
  }
  return i;
}
function qf(n, l) {
  return qf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(i, o) {
    return i.__proto__ = o, i;
  }, qf(n, l);
}
function cv(n, l) {
  n.prototype = Object.create(l.prototype), n.prototype.constructor = n, qf(n, l);
}
const My = {
  disabled: !1
}, Au = ce.createContext(null);
var xT = function(l) {
  return l.scrollTop;
}, bi = "unmounted", fl = "exited", dl = "entering", ur = "entered", Yf = "exiting", Hn = /* @__PURE__ */ (function(n) {
  cv(l, n);
  function l(o, s) {
    var f;
    f = n.call(this, o, s) || this;
    var d = s, h = d && !d.isMounting ? o.enter : o.appear, m;
    return f.appearStatus = null, o.in ? h ? (m = fl, f.appearStatus = dl) : m = ur : o.unmountOnExit || o.mountOnEnter ? m = bi : m = fl, f.state = {
      status: m
    }, f.nextCallback = null, f;
  }
  l.getDerivedStateFromProps = function(s, f) {
    var d = s.in;
    return d && f.status === bi ? {
      status: fl
    } : null;
  };
  var i = l.prototype;
  return i.componentDidMount = function() {
    this.updateStatus(!0, this.appearStatus);
  }, i.componentDidUpdate = function(s) {
    var f = null;
    if (s !== this.props) {
      var d = this.state.status;
      this.props.in ? d !== dl && d !== ur && (f = dl) : (d === dl || d === ur) && (f = Yf);
    }
    this.updateStatus(!1, f);
  }, i.componentWillUnmount = function() {
    this.cancelNextCallback();
  }, i.getTimeouts = function() {
    var s = this.props.timeout, f, d, h;
    return f = d = h = s, s != null && typeof s != "number" && (f = s.exit, d = s.enter, h = s.appear !== void 0 ? s.appear : d), {
      exit: f,
      enter: d,
      appear: h
    };
  }, i.updateStatus = function(s, f) {
    if (s === void 0 && (s = !1), f !== null)
      if (this.cancelNextCallback(), f === dl) {
        if (this.props.unmountOnExit || this.props.mountOnEnter) {
          var d = this.props.nodeRef ? this.props.nodeRef.current : iu.findDOMNode(this);
          d && xT(d);
        }
        this.performEnter(s);
      } else
        this.performExit();
    else this.props.unmountOnExit && this.state.status === fl && this.setState({
      status: bi
    });
  }, i.performEnter = function(s) {
    var f = this, d = this.props.enter, h = this.context ? this.context.isMounting : s, m = this.props.nodeRef ? [h] : [iu.findDOMNode(this), h], g = m[0], v = m[1], y = this.getTimeouts(), C = h ? y.appear : y.enter;
    if (!s && !d || My.disabled) {
      this.safeSetState({
        status: ur
      }, function() {
        f.props.onEntered(g);
      });
      return;
    }
    this.props.onEnter(g, v), this.safeSetState({
      status: dl
    }, function() {
      f.props.onEntering(g, v), f.onTransitionEnd(C, function() {
        f.safeSetState({
          status: ur
        }, function() {
          f.props.onEntered(g, v);
        });
      });
    });
  }, i.performExit = function() {
    var s = this, f = this.props.exit, d = this.getTimeouts(), h = this.props.nodeRef ? void 0 : iu.findDOMNode(this);
    if (!f || My.disabled) {
      this.safeSetState({
        status: fl
      }, function() {
        s.props.onExited(h);
      });
      return;
    }
    this.props.onExit(h), this.safeSetState({
      status: Yf
    }, function() {
      s.props.onExiting(h), s.onTransitionEnd(d.exit, function() {
        s.safeSetState({
          status: fl
        }, function() {
          s.props.onExited(h);
        });
      });
    });
  }, i.cancelNextCallback = function() {
    this.nextCallback !== null && (this.nextCallback.cancel(), this.nextCallback = null);
  }, i.safeSetState = function(s, f) {
    f = this.setNextCallback(f), this.setState(s, f);
  }, i.setNextCallback = function(s) {
    var f = this, d = !0;
    return this.nextCallback = function(h) {
      d && (d = !1, f.nextCallback = null, s(h));
    }, this.nextCallback.cancel = function() {
      d = !1;
    }, this.nextCallback;
  }, i.onTransitionEnd = function(s, f) {
    this.setNextCallback(f);
    var d = this.props.nodeRef ? this.props.nodeRef.current : iu.findDOMNode(this), h = s == null && !this.props.addEndListener;
    if (!d || h) {
      setTimeout(this.nextCallback, 0);
      return;
    }
    if (this.props.addEndListener) {
      var m = this.props.nodeRef ? [this.nextCallback] : [d, this.nextCallback], g = m[0], v = m[1];
      this.props.addEndListener(g, v);
    }
    s != null && setTimeout(this.nextCallback, s);
  }, i.render = function() {
    var s = this.state.status;
    if (s === bi)
      return null;
    var f = this.props, d = f.children;
    f.in, f.mountOnEnter, f.unmountOnExit, f.appear, f.enter, f.exit, f.timeout, f.addEndListener, f.onEnter, f.onEntering, f.onEntered, f.onExit, f.onExiting, f.onExited, f.nodeRef;
    var h = sv(f, ["children", "in", "mountOnEnter", "unmountOnExit", "appear", "enter", "exit", "timeout", "addEndListener", "onEnter", "onEntering", "onEntered", "onExit", "onExiting", "onExited", "nodeRef"]);
    return (
      // allows for nested Transitions
      /* @__PURE__ */ ce.createElement(Au.Provider, {
        value: null
      }, typeof d == "function" ? d(s, h) : ce.cloneElement(ce.Children.only(d), h))
    );
  }, l;
})(ce.Component);
Hn.contextType = Au;
Hn.propTypes = {};
function or() {
}
Hn.defaultProps = {
  in: !1,
  mountOnEnter: !1,
  unmountOnExit: !1,
  appear: !1,
  enter: !0,
  exit: !0,
  onEnter: or,
  onEntering: or,
  onEntered: or,
  onExit: or,
  onExiting: or,
  onExited: or
};
Hn.UNMOUNTED = bi;
Hn.EXITED = fl;
Hn.ENTERING = dl;
Hn.ENTERED = ur;
Hn.EXITING = Yf;
function ET(n) {
  if (n === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return n;
}
function Ad(n, l) {
  var i = function(f) {
    return l && x.isValidElement(f) ? l(f) : f;
  }, o = /* @__PURE__ */ Object.create(null);
  return n && x.Children.map(n, function(s) {
    return s;
  }).forEach(function(s) {
    o[s.key] = i(s);
  }), o;
}
function CT(n, l) {
  n = n || {}, l = l || {};
  function i(v) {
    return v in l ? l[v] : n[v];
  }
  var o = /* @__PURE__ */ Object.create(null), s = [];
  for (var f in n)
    f in l ? s.length && (o[f] = s, s = []) : s.push(f);
  var d, h = {};
  for (var m in l) {
    if (o[m])
      for (d = 0; d < o[m].length; d++) {
        var g = o[m][d];
        h[o[m][d]] = i(g);
      }
    h[m] = i(m);
  }
  for (d = 0; d < s.length; d++)
    h[s[d]] = i(s[d]);
  return h;
}
function hl(n, l, i) {
  return i[l] != null ? i[l] : n.props[l];
}
function TT(n, l) {
  return Ad(n.children, function(i) {
    return x.cloneElement(i, {
      onExited: l.bind(null, i),
      in: !0,
      appear: hl(i, "appear", n),
      enter: hl(i, "enter", n),
      exit: hl(i, "exit", n)
    });
  });
}
function RT(n, l, i) {
  var o = Ad(n.children), s = CT(l, o);
  return Object.keys(s).forEach(function(f) {
    var d = s[f];
    if (x.isValidElement(d)) {
      var h = f in l, m = f in o, g = l[f], v = x.isValidElement(g) && !g.props.in;
      m && (!h || v) ? s[f] = x.cloneElement(d, {
        onExited: i.bind(null, d),
        in: !0,
        exit: hl(d, "exit", n),
        enter: hl(d, "enter", n)
      }) : !m && h && !v ? s[f] = x.cloneElement(d, {
        in: !1
      }) : m && h && x.isValidElement(g) && (s[f] = x.cloneElement(d, {
        onExited: i.bind(null, d),
        in: g.props.in,
        exit: hl(d, "exit", n),
        enter: hl(d, "enter", n)
      }));
    }
  }), s;
}
var AT = Object.values || function(n) {
  return Object.keys(n).map(function(l) {
    return n[l];
  });
}, OT = {
  component: "div",
  childFactory: function(l) {
    return l;
  }
}, Od = /* @__PURE__ */ (function(n) {
  cv(l, n);
  function l(o, s) {
    var f;
    f = n.call(this, o, s) || this;
    var d = f.handleExited.bind(ET(f));
    return f.state = {
      contextValue: {
        isMounting: !0
      },
      handleExited: d,
      firstRender: !0
    }, f;
  }
  var i = l.prototype;
  return i.componentDidMount = function() {
    this.mounted = !0, this.setState({
      contextValue: {
        isMounting: !1
      }
    });
  }, i.componentWillUnmount = function() {
    this.mounted = !1;
  }, l.getDerivedStateFromProps = function(s, f) {
    var d = f.children, h = f.handleExited, m = f.firstRender;
    return {
      children: m ? TT(s, h) : RT(s, d, h),
      firstRender: !1
    };
  }, i.handleExited = function(s, f) {
    var d = Ad(this.props.children);
    s.key in d || (s.props.onExited && s.props.onExited(f), this.mounted && this.setState(function(h) {
      var m = Cu({}, h.children);
      return delete m[s.key], {
        children: m
      };
    }));
  }, i.render = function() {
    var s = this.props, f = s.component, d = s.childFactory, h = sv(s, ["component", "childFactory"]), m = this.state.contextValue, g = AT(this.state.children).map(d);
    return delete h.appear, delete h.enter, delete h.exit, f === null ? /* @__PURE__ */ ce.createElement(Au.Provider, {
      value: m
    }, g) : /* @__PURE__ */ ce.createElement(Au.Provider, {
      value: m
    }, /* @__PURE__ */ ce.createElement(f, h, g));
  }, l;
})(ce.Component);
Od.propTypes = {};
Od.defaultProps = OT;
const fv = (n) => n.scrollTop;
function Ou(n, l) {
  const {
    timeout: i,
    easing: o,
    style: s = {}
  } = n;
  return {
    duration: s.transitionDuration ?? (typeof i == "number" ? i : i[l.mode] || 0),
    easing: s.transitionTimingFunction ?? (typeof o == "object" ? o[l.mode] : o),
    delay: s.transitionDelay
  };
}
function MT(n) {
  return Pt("MuiPaper", n);
}
jt("MuiPaper", ["root", "rounded", "outlined", "elevation", "elevation0", "elevation1", "elevation2", "elevation3", "elevation4", "elevation5", "elevation6", "elevation7", "elevation8", "elevation9", "elevation10", "elevation11", "elevation12", "elevation13", "elevation14", "elevation15", "elevation16", "elevation17", "elevation18", "elevation19", "elevation20", "elevation21", "elevation22", "elevation23", "elevation24"]);
const zT = (n) => {
  const {
    square: l,
    elevation: i,
    variant: o,
    classes: s
  } = n, f = {
    root: ["root", o, !l && "rounded", o === "elevation" && `elevation${i}`]
  };
  return yn(f, MT, s);
}, wT = Ve("div", {
  name: "MuiPaper",
  slot: "Root",
  overridesResolver: (n, l) => {
    const {
      ownerState: i
    } = n;
    return [l.root, l[i.variant], !i.square && l.rounded, i.variant === "elevation" && l[`elevation${i.elevation}`]];
  }
})(Mt(({
  theme: n
}) => ({
  backgroundColor: (n.vars || n).palette.background.paper,
  color: (n.vars || n).palette.text.primary,
  transition: n.transitions.create("box-shadow"),
  variants: [{
    props: ({
      ownerState: l
    }) => !l.square,
    style: {
      borderRadius: n.shape.borderRadius
    }
  }, {
    props: {
      variant: "outlined"
    },
    style: {
      border: `1px solid ${(n.vars || n).palette.divider}`
    }
  }, {
    props: {
      variant: "elevation"
    },
    style: {
      boxShadow: "var(--Paper-shadow)",
      backgroundImage: "var(--Paper-overlay)"
    }
  }]
}))), _T = /* @__PURE__ */ x.forwardRef(function(l, i) {
  var R;
  const o = en({
    props: l,
    name: "MuiPaper"
  }), s = Hi(), {
    className: f,
    component: d = "div",
    elevation: h = 1,
    square: m = !1,
    variant: g = "elevation",
    ...v
  } = o, y = {
    ...o,
    component: d,
    elevation: h,
    square: m,
    variant: g
  }, C = zT(y);
  return /* @__PURE__ */ K.jsx(wT, {
    as: d,
    ownerState: y,
    className: De(C.root, f),
    ref: i,
    ...v,
    style: {
      ...g === "elevation" && {
        "--Paper-shadow": (s.vars || s).shadows[h],
        ...s.vars && {
          "--Paper-overlay": (R = s.vars.overlays) == null ? void 0 : R[h]
        },
        ...!s.vars && s.palette.mode === "dark" && {
          "--Paper-overlay": `linear-gradient(${Nn("#fff", Hf(h))}, ${Nn("#fff", Hf(h))})`
        }
      },
      ...v.style
    }
  });
});
function Bn(n, l) {
  const {
    className: i,
    elementType: o,
    ownerState: s,
    externalForwardedProps: f,
    internalForwardedProps: d,
    shouldForwardComponentProp: h = !1,
    ...m
  } = l, {
    component: g,
    slots: v = {
      [n]: void 0
    },
    slotProps: y = {
      [n]: void 0
    },
    ...C
  } = f, R = v[n] || o, T = lC(y[n], s), {
    props: {
      component: E,
      ...M
    },
    internalRef: _
  } = aC({
    className: i,
    ...m,
    externalForwardedProps: n === "root" ? C : void 0,
    externalSlotProps: T
  }), H = qa(_, T == null ? void 0 : T.ref, l.ref), D = n === "root" ? E || g : E, U = nC(R, {
    ...n === "root" && !g && !v[n] && d,
    ...n !== "root" && !v[n] && d,
    ...M,
    ...D && !h && {
      as: D
    },
    ...D && h && {
      component: D
    },
    ref: H
  }, s);
  return [R, U];
}
class Mu {
  constructor() {
    fi(this, "mountEffect", () => {
      this.shouldMount && !this.didMount && this.ref.current !== null && (this.didMount = !0, this.mounted.resolve());
    });
    this.ref = {
      current: null
    }, this.mounted = null, this.didMount = !1, this.shouldMount = !1, this.setShouldMount = null;
  }
  /** React ref to the ripple instance */
  /** If the ripple component should be mounted */
  /** Promise that resolves when the ripple component is mounted */
  /** If the ripple component has been mounted */
  /** React state hook setter */
  static create() {
    return new Mu();
  }
  static use() {
    const l = Z0(Mu.create).current, [i, o] = x.useState(!1);
    return l.shouldMount = i, l.setShouldMount = o, x.useEffect(l.mountEffect, [i]), l;
  }
  mount() {
    return this.mounted || (this.mounted = NT(), this.shouldMount = !0, this.setShouldMount(this.shouldMount)), this.mounted;
  }
  /* Ripple API */
  start(...l) {
    this.mount().then(() => {
      var i;
      return (i = this.ref.current) == null ? void 0 : i.start(...l);
    });
  }
  stop(...l) {
    this.mount().then(() => {
      var i;
      return (i = this.ref.current) == null ? void 0 : i.stop(...l);
    });
  }
  pulsate(...l) {
    this.mount().then(() => {
      var i;
      return (i = this.ref.current) == null ? void 0 : i.pulsate(...l);
    });
  }
}
function DT() {
  return Mu.use();
}
function NT() {
  let n, l;
  const i = new Promise((o, s) => {
    n = o, l = s;
  });
  return i.resolve = n, i.reject = l, i;
}
function BT(n) {
  const {
    className: l,
    classes: i,
    pulsate: o = !1,
    rippleX: s,
    rippleY: f,
    rippleSize: d,
    in: h,
    onExited: m,
    timeout: g
  } = n, [v, y] = x.useState(!1), C = De(l, i.ripple, i.rippleVisible, o && i.ripplePulsate), R = {
    width: d,
    height: d,
    top: -(d / 2) + f,
    left: -(d / 2) + s
  }, T = De(i.child, v && i.childLeaving, o && i.childPulsate);
  return !h && !v && y(!0), x.useEffect(() => {
    if (!h && m != null) {
      const E = setTimeout(m, g);
      return () => {
        clearTimeout(E);
      };
    }
  }, [m, h, g]), /* @__PURE__ */ K.jsx("span", {
    className: C,
    style: R,
    children: /* @__PURE__ */ K.jsx("span", {
      className: T
    })
  });
}
const pn = jt("MuiTouchRipple", ["root", "ripple", "rippleVisible", "ripplePulsate", "child", "childLeaving", "childPulsate"]), Gf = 550, UT = 80, kT = Ui`
  0% {
    transform: scale(0);
    opacity: 0.1;
  }

  100% {
    transform: scale(1);
    opacity: 0.3;
  }
`, LT = Ui`
  0% {
    opacity: 1;
  }

  100% {
    opacity: 0;
  }
`, jT = Ui`
  0% {
    transform: scale(1);
  }

  50% {
    transform: scale(0.92);
  }

  100% {
    transform: scale(1);
  }
`, HT = Ve("span", {
  name: "MuiTouchRipple",
  slot: "Root"
})({
  overflow: "hidden",
  pointerEvents: "none",
  position: "absolute",
  zIndex: 0,
  top: 0,
  right: 0,
  bottom: 0,
  left: 0,
  borderRadius: "inherit"
}), $T = Ve(BT, {
  name: "MuiTouchRipple",
  slot: "Ripple"
})`
  opacity: 0;
  position: absolute;

  &.${pn.rippleVisible} {
    opacity: 0.3;
    transform: scale(1);
    animation-name: ${kT};
    animation-duration: ${Gf}ms;
    animation-timing-function: ${({
  theme: n
}) => n.transitions.easing.easeInOut};
  }

  &.${pn.ripplePulsate} {
    animation-duration: ${({
  theme: n
}) => n.transitions.duration.shorter}ms;
  }

  & .${pn.child} {
    opacity: 1;
    display: block;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background-color: currentColor;
  }

  & .${pn.childLeaving} {
    opacity: 0;
    animation-name: ${LT};
    animation-duration: ${Gf}ms;
    animation-timing-function: ${({
  theme: n
}) => n.transitions.easing.easeInOut};
  }

  & .${pn.childPulsate} {
    position: absolute;
    /* @noflip */
    left: 0px;
    top: 0;
    animation-name: ${jT};
    animation-duration: 2500ms;
    animation-timing-function: ${({
  theme: n
}) => n.transitions.easing.easeInOut};
    animation-iteration-count: infinite;
    animation-delay: 200ms;
  }
`, qT = /* @__PURE__ */ x.forwardRef(function(l, i) {
  const o = en({
    props: l,
    name: "MuiTouchRipple"
  }), {
    center: s = !1,
    classes: f = {},
    className: d,
    ...h
  } = o, [m, g] = x.useState([]), v = x.useRef(0), y = x.useRef(null);
  x.useEffect(() => {
    y.current && (y.current(), y.current = null);
  }, [m]);
  const C = x.useRef(!1), R = P2(), T = x.useRef(null), E = x.useRef(null), M = x.useCallback((U) => {
    const {
      pulsate: z,
      rippleX: Y,
      rippleY: $,
      rippleSize: F,
      cb: I
    } = U;
    g((S) => [...S, /* @__PURE__ */ K.jsx($T, {
      classes: {
        ripple: De(f.ripple, pn.ripple),
        rippleVisible: De(f.rippleVisible, pn.rippleVisible),
        ripplePulsate: De(f.ripplePulsate, pn.ripplePulsate),
        child: De(f.child, pn.child),
        childLeaving: De(f.childLeaving, pn.childLeaving),
        childPulsate: De(f.childPulsate, pn.childPulsate)
      },
      timeout: Gf,
      pulsate: z,
      rippleX: Y,
      rippleY: $,
      rippleSize: F
    }, v.current)]), v.current += 1, y.current = I;
  }, [f]), _ = x.useCallback((U = {}, z = {}, Y = () => {
  }) => {
    const {
      pulsate: $ = !1,
      center: F = s || z.pulsate,
      fakeElement: I = !1
      // For test purposes
    } = z;
    if ((U == null ? void 0 : U.type) === "mousedown" && C.current) {
      C.current = !1;
      return;
    }
    (U == null ? void 0 : U.type) === "touchstart" && (C.current = !0);
    const S = I ? null : E.current, Q = S ? S.getBoundingClientRect() : {
      width: 0,
      height: 0,
      left: 0,
      top: 0
    };
    let ee, le, ie;
    if (F || U === void 0 || U.clientX === 0 && U.clientY === 0 || !U.clientX && !U.touches)
      ee = Math.round(Q.width / 2), le = Math.round(Q.height / 2);
    else {
      const {
        clientX: ne,
        clientY: N
      } = U.touches && U.touches.length > 0 ? U.touches[0] : U;
      ee = Math.round(ne - Q.left), le = Math.round(N - Q.top);
    }
    if (F)
      ie = Math.sqrt((2 * Q.width ** 2 + Q.height ** 2) / 3), ie % 2 === 0 && (ie += 1);
    else {
      const ne = Math.max(Math.abs((S ? S.clientWidth : 0) - ee), ee) * 2 + 2, N = Math.max(Math.abs((S ? S.clientHeight : 0) - le), le) * 2 + 2;
      ie = Math.sqrt(ne ** 2 + N ** 2);
    }
    U != null && U.touches ? T.current === null && (T.current = () => {
      M({
        pulsate: $,
        rippleX: ee,
        rippleY: le,
        rippleSize: ie,
        cb: Y
      });
    }, R.start(UT, () => {
      T.current && (T.current(), T.current = null);
    })) : M({
      pulsate: $,
      rippleX: ee,
      rippleY: le,
      rippleSize: ie,
      cb: Y
    });
  }, [s, M, R]), H = x.useCallback(() => {
    _({}, {
      pulsate: !0
    });
  }, [_]), D = x.useCallback((U, z) => {
    if (R.clear(), (U == null ? void 0 : U.type) === "touchend" && T.current) {
      T.current(), T.current = null, R.start(0, () => {
        D(U, z);
      });
      return;
    }
    T.current = null, g((Y) => Y.length > 0 ? Y.slice(1) : Y), y.current = z;
  }, [R]);
  return x.useImperativeHandle(i, () => ({
    pulsate: H,
    start: _,
    stop: D
  }), [H, _, D]), /* @__PURE__ */ K.jsx(HT, {
    className: De(pn.root, f.root, d),
    ref: E,
    ...h,
    children: /* @__PURE__ */ K.jsx(Od, {
      component: null,
      exit: !0,
      children: m
    })
  });
});
function YT(n) {
  return Pt("MuiButtonBase", n);
}
const GT = jt("MuiButtonBase", ["root", "disabled", "focusVisible"]), VT = (n) => {
  const {
    disabled: l,
    focusVisible: i,
    focusVisibleClassName: o,
    classes: s
  } = n, d = yn({
    root: ["root", l && "disabled", i && "focusVisible"]
  }, YT, s);
  return i && o && (d.root += ` ${o}`), d;
}, XT = Ve("button", {
  name: "MuiButtonBase",
  slot: "Root",
  overridesResolver: (n, l) => l.root
})({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  position: "relative",
  boxSizing: "border-box",
  WebkitTapHighlightColor: "transparent",
  backgroundColor: "transparent",
  // Reset default value
  // We disable the focus ring for mouse, touch and keyboard users.
  outline: 0,
  border: 0,
  margin: 0,
  // Remove the margin in Safari
  borderRadius: 0,
  padding: 0,
  // Remove the padding in Firefox
  cursor: "pointer",
  userSelect: "none",
  verticalAlign: "middle",
  MozAppearance: "none",
  // Reset
  WebkitAppearance: "none",
  // Reset
  textDecoration: "none",
  // So we take precedent over the style of a native <a /> element.
  color: "inherit",
  "&::-moz-focus-inner": {
    borderStyle: "none"
    // Remove Firefox dotted outline.
  },
  [`&.${GT.disabled}`]: {
    pointerEvents: "none",
    // Disable link interactions
    cursor: "default"
  },
  "@media print": {
    colorAdjust: "exact"
  }
}), Md = /* @__PURE__ */ x.forwardRef(function(l, i) {
  const o = en({
    props: l,
    name: "MuiButtonBase"
  }), {
    action: s,
    centerRipple: f = !1,
    children: d,
    className: h,
    component: m = "button",
    disabled: g = !1,
    disableRipple: v = !1,
    disableTouchRipple: y = !1,
    focusRipple: C = !1,
    focusVisibleClassName: R,
    LinkComponent: T = "a",
    onBlur: E,
    onClick: M,
    onContextMenu: _,
    onDragLeave: H,
    onFocus: D,
    onFocusVisible: U,
    onKeyDown: z,
    onKeyUp: Y,
    onMouseDown: $,
    onMouseLeave: F,
    onMouseUp: I,
    onTouchEnd: S,
    onTouchMove: Q,
    onTouchStart: ee,
    tabIndex: le = 0,
    TouchRippleProps: ie,
    touchRippleRef: ne,
    type: N,
    ...W
  } = o, P = x.useRef(null), re = DT(), me = qa(re.ref, ne), [O, G] = x.useState(!1);
  g && O && G(!1), x.useImperativeHandle(s, () => ({
    focusVisible: () => {
      G(!0), P.current.focus();
    }
  }), []);
  const te = re.shouldMount && !v && !g;
  x.useEffect(() => {
    O && C && !v && re.pulsate();
  }, [v, C, O, re]);
  const ae = ra(re, "start", $, y), fe = ra(re, "stop", _, y), he = ra(re, "stop", H, y), xe = ra(re, "stop", I, y), We = ra(re, "stop", (ge) => {
    O && ge.preventDefault(), F && F(ge);
  }, y), $e = ra(re, "start", ee, y), vn = ra(re, "stop", S, y), ht = ra(re, "stop", Q, y), Ht = ra(re, "stop", (ge) => {
    cy(ge.target) || G(!1), E && E(ge);
  }, !1), Ya = fr((ge) => {
    P.current || (P.current = ge.currentTarget), cy(ge.target) && (G(!0), U && U(ge)), D && D(ge);
  }), zt = () => {
    const ge = P.current;
    return m && m !== "button" && !(ge.tagName === "A" && ge.href);
  }, Ga = fr((ge) => {
    C && !ge.repeat && O && ge.key === " " && re.stop(ge, () => {
      re.start(ge);
    }), ge.target === ge.currentTarget && zt() && ge.key === " " && ge.preventDefault(), z && z(ge), ge.target === ge.currentTarget && zt() && ge.key === "Enter" && !g && (ge.preventDefault(), M && M(ge));
  }), sa = fr((ge) => {
    C && ge.key === " " && O && !ge.defaultPrevented && re.stop(ge, () => {
      re.pulsate(ge);
    }), Y && Y(ge), M && ge.target === ge.currentTarget && zt() && ge.key === " " && !ge.defaultPrevented && M(ge);
  });
  let Tn = m;
  Tn === "button" && (W.href || W.to) && (Tn = T);
  const tt = {};
  Tn === "button" ? (tt.type = N === void 0 ? "button" : N, tt.disabled = g) : (!W.href && !W.to && (tt.role = "button"), g && (tt["aria-disabled"] = g));
  const bn = qa(i, P), tn = {
    ...o,
    centerRipple: f,
    component: m,
    disabled: g,
    disableRipple: v,
    disableTouchRipple: y,
    focusRipple: C,
    tabIndex: le,
    focusVisible: O
  }, Va = VT(tn);
  return /* @__PURE__ */ K.jsxs(XT, {
    as: Tn,
    className: De(Va.root, h),
    ownerState: tn,
    onBlur: Ht,
    onClick: M,
    onContextMenu: fe,
    onFocus: Ya,
    onKeyDown: Ga,
    onKeyUp: sa,
    onMouseDown: ae,
    onMouseLeave: We,
    onMouseUp: xe,
    onDragLeave: he,
    onTouchEnd: vn,
    onTouchMove: ht,
    onTouchStart: $e,
    ref: bn,
    tabIndex: g ? -1 : le,
    type: N,
    ...tt,
    ...W,
    children: [d, te ? /* @__PURE__ */ K.jsx(qT, {
      ref: me,
      center: f,
      ...ie
    }) : null]
  });
});
function ra(n, l, i, o = !1) {
  return fr((s) => (i && i(s), o || n[l](s), !0));
}
function QT(n) {
  return typeof n.main == "string";
}
function KT(n, l = []) {
  if (!QT(n))
    return !1;
  for (const i of l)
    if (!n.hasOwnProperty(i) || typeof n[i] != "string")
      return !1;
  return !0;
}
function yl(n = []) {
  return ([, l]) => l && KT(l, n);
}
function ZT(n) {
  return Pt("MuiCircularProgress", n);
}
jt("MuiCircularProgress", ["root", "determinate", "indeterminate", "colorPrimary", "colorSecondary", "svg", "circle", "circleDeterminate", "circleIndeterminate", "circleDisableShrink"]);
const Ua = 44, Vf = Ui`
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
`, Xf = Ui`
  0% {
    stroke-dasharray: 1px, 200px;
    stroke-dashoffset: 0;
  }

  50% {
    stroke-dasharray: 100px, 200px;
    stroke-dashoffset: -15px;
  }

  100% {
    stroke-dasharray: 1px, 200px;
    stroke-dashoffset: -126px;
  }
`, JT = typeof Vf != "string" ? sd`
        animation: ${Vf} 1.4s linear infinite;
      ` : null, WT = typeof Xf != "string" ? sd`
        animation: ${Xf} 1.4s ease-in-out infinite;
      ` : null, FT = (n) => {
  const {
    classes: l,
    variant: i,
    color: o,
    disableShrink: s
  } = n, f = {
    root: ["root", i, `color${pe(o)}`],
    svg: ["svg"],
    circle: ["circle", `circle${pe(i)}`, s && "circleDisableShrink"]
  };
  return yn(f, ZT, l);
}, IT = Ve("span", {
  name: "MuiCircularProgress",
  slot: "Root",
  overridesResolver: (n, l) => {
    const {
      ownerState: i
    } = n;
    return [l.root, l[i.variant], l[`color${pe(i.color)}`]];
  }
})(Mt(({
  theme: n
}) => ({
  display: "inline-block",
  variants: [{
    props: {
      variant: "determinate"
    },
    style: {
      transition: n.transitions.create("transform")
    }
  }, {
    props: {
      variant: "indeterminate"
    },
    style: JT || {
      animation: `${Vf} 1.4s linear infinite`
    }
  }, ...Object.entries(n.palette).filter(yl()).map(([l]) => ({
    props: {
      color: l
    },
    style: {
      color: (n.vars || n).palette[l].main
    }
  }))]
}))), PT = Ve("svg", {
  name: "MuiCircularProgress",
  slot: "Svg",
  overridesResolver: (n, l) => l.svg
})({
  display: "block"
  // Keeps the progress centered
}), e5 = Ve("circle", {
  name: "MuiCircularProgress",
  slot: "Circle",
  overridesResolver: (n, l) => {
    const {
      ownerState: i
    } = n;
    return [l.circle, l[`circle${pe(i.variant)}`], i.disableShrink && l.circleDisableShrink];
  }
})(Mt(({
  theme: n
}) => ({
  stroke: "currentColor",
  variants: [{
    props: {
      variant: "determinate"
    },
    style: {
      transition: n.transitions.create("stroke-dashoffset")
    }
  }, {
    props: {
      variant: "indeterminate"
    },
    style: {
      // Some default value that looks fine waiting for the animation to kicks in.
      strokeDasharray: "80px, 200px",
      strokeDashoffset: 0
      // Add the unit to fix a Edge 16 and below bug.
    }
  }, {
    props: ({
      ownerState: l
    }) => l.variant === "indeterminate" && !l.disableShrink,
    style: WT || {
      // At runtime for Pigment CSS, `bufferAnimation` will be null and the generated keyframe will be used.
      animation: `${Xf} 1.4s ease-in-out infinite`
    }
  }]
}))), dv = /* @__PURE__ */ x.forwardRef(function(l, i) {
  const o = en({
    props: l,
    name: "MuiCircularProgress"
  }), {
    className: s,
    color: f = "primary",
    disableShrink: d = !1,
    size: h = 40,
    style: m,
    thickness: g = 3.6,
    value: v = 0,
    variant: y = "indeterminate",
    ...C
  } = o, R = {
    ...o,
    color: f,
    disableShrink: d,
    size: h,
    thickness: g,
    value: v,
    variant: y
  }, T = FT(R), E = {}, M = {}, _ = {};
  if (y === "determinate") {
    const H = 2 * Math.PI * ((Ua - g) / 2);
    E.strokeDasharray = H.toFixed(3), _["aria-valuenow"] = Math.round(v), E.strokeDashoffset = `${((100 - v) / 100 * H).toFixed(3)}px`, M.transform = "rotate(-90deg)";
  }
  return /* @__PURE__ */ K.jsx(IT, {
    className: De(T.root, s),
    style: {
      width: h,
      height: h,
      ...M,
      ...m
    },
    ownerState: R,
    ref: i,
    role: "progressbar",
    ..._,
    ...C,
    children: /* @__PURE__ */ K.jsx(PT, {
      className: T.svg,
      ownerState: R,
      viewBox: `${Ua / 2} ${Ua / 2} ${Ua} ${Ua}`,
      children: /* @__PURE__ */ K.jsx(e5, {
        className: T.circle,
        style: E,
        ownerState: R,
        cx: Ua,
        cy: Ua,
        r: (Ua - g) / 2,
        fill: "none",
        strokeWidth: g
      })
    })
  });
});
function t5(n) {
  return Pt("MuiIconButton", n);
}
const zy = jt("MuiIconButton", ["root", "disabled", "colorInherit", "colorPrimary", "colorSecondary", "colorError", "colorInfo", "colorSuccess", "colorWarning", "edgeStart", "edgeEnd", "sizeSmall", "sizeMedium", "sizeLarge", "loading", "loadingIndicator", "loadingWrapper"]), n5 = (n) => {
  const {
    classes: l,
    disabled: i,
    color: o,
    edge: s,
    size: f,
    loading: d
  } = n, h = {
    root: ["root", d && "loading", i && "disabled", o !== "default" && `color${pe(o)}`, s && `edge${pe(s)}`, `size${pe(f)}`],
    loadingIndicator: ["loadingIndicator"],
    loadingWrapper: ["loadingWrapper"]
  };
  return yn(h, t5, l);
}, a5 = Ve(Md, {
  name: "MuiIconButton",
  slot: "Root",
  overridesResolver: (n, l) => {
    const {
      ownerState: i
    } = n;
    return [l.root, i.loading && l.loading, i.color !== "default" && l[`color${pe(i.color)}`], i.edge && l[`edge${pe(i.edge)}`], l[`size${pe(i.size)}`]];
  }
})(Mt(({
  theme: n
}) => ({
  textAlign: "center",
  flex: "0 0 auto",
  fontSize: n.typography.pxToRem(24),
  padding: 8,
  borderRadius: "50%",
  color: (n.vars || n).palette.action.active,
  transition: n.transitions.create("background-color", {
    duration: n.transitions.duration.shortest
  }),
  variants: [{
    props: (l) => !l.disableRipple,
    style: {
      "--IconButton-hoverBg": n.vars ? `rgba(${n.vars.palette.action.activeChannel} / ${n.vars.palette.action.hoverOpacity})` : Nn(n.palette.action.active, n.palette.action.hoverOpacity),
      "&:hover": {
        backgroundColor: "var(--IconButton-hoverBg)",
        // Reset on touch devices, it doesn't add specificity
        "@media (hover: none)": {
          backgroundColor: "transparent"
        }
      }
    }
  }, {
    props: {
      edge: "start"
    },
    style: {
      marginLeft: -12
    }
  }, {
    props: {
      edge: "start",
      size: "small"
    },
    style: {
      marginLeft: -3
    }
  }, {
    props: {
      edge: "end"
    },
    style: {
      marginRight: -12
    }
  }, {
    props: {
      edge: "end",
      size: "small"
    },
    style: {
      marginRight: -3
    }
  }]
})), Mt(({
  theme: n
}) => ({
  variants: [{
    props: {
      color: "inherit"
    },
    style: {
      color: "inherit"
    }
  }, ...Object.entries(n.palette).filter(yl()).map(([l]) => ({
    props: {
      color: l
    },
    style: {
      color: (n.vars || n).palette[l].main
    }
  })), ...Object.entries(n.palette).filter(yl()).map(([l]) => ({
    props: {
      color: l
    },
    style: {
      "--IconButton-hoverBg": n.vars ? `rgba(${(n.vars || n).palette[l].mainChannel} / ${n.vars.palette.action.hoverOpacity})` : Nn((n.vars || n).palette[l].main, n.palette.action.hoverOpacity)
    }
  })), {
    props: {
      size: "small"
    },
    style: {
      padding: 5,
      fontSize: n.typography.pxToRem(18)
    }
  }, {
    props: {
      size: "large"
    },
    style: {
      padding: 12,
      fontSize: n.typography.pxToRem(28)
    }
  }],
  [`&.${zy.disabled}`]: {
    backgroundColor: "transparent",
    color: (n.vars || n).palette.action.disabled
  },
  [`&.${zy.loading}`]: {
    color: "transparent"
  }
}))), l5 = Ve("span", {
  name: "MuiIconButton",
  slot: "LoadingIndicator",
  overridesResolver: (n, l) => l.loadingIndicator
})(({
  theme: n
}) => ({
  display: "none",
  position: "absolute",
  visibility: "visible",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  color: (n.vars || n).palette.action.disabled,
  variants: [{
    props: {
      loading: !0
    },
    style: {
      display: "flex"
    }
  }]
})), r5 = /* @__PURE__ */ x.forwardRef(function(l, i) {
  const o = en({
    props: l,
    name: "MuiIconButton"
  }), {
    edge: s = !1,
    children: f,
    className: d,
    color: h = "default",
    disabled: m = !1,
    disableFocusRipple: g = !1,
    size: v = "medium",
    id: y,
    loading: C = null,
    loadingIndicator: R,
    ...T
  } = o, E = Sd(y), M = R ?? /* @__PURE__ */ K.jsx(dv, {
    "aria-labelledby": E,
    color: "inherit",
    size: 16
  }), _ = {
    ...o,
    edge: s,
    color: h,
    disabled: m,
    disableFocusRipple: g,
    loading: C,
    loadingIndicator: M,
    size: v
  }, H = n5(_);
  return /* @__PURE__ */ K.jsxs(a5, {
    id: C ? E : y,
    className: De(H.root, d),
    centerRipple: !0,
    focusRipple: !g,
    disabled: m || C,
    ref: i,
    ...T,
    ownerState: _,
    children: [typeof C == "boolean" && // use plain HTML span to minimize the runtime overhead
    /* @__PURE__ */ K.jsx("span", {
      className: H.loadingWrapper,
      style: {
        display: "contents"
      },
      children: /* @__PURE__ */ K.jsx(l5, {
        className: H.loadingIndicator,
        ownerState: _,
        children: C && M
      })
    }), f]
  });
});
function i5(n) {
  return Pt("MuiTypography", n);
}
jt("MuiTypography", ["root", "h1", "h2", "h3", "h4", "h5", "h6", "subtitle1", "subtitle2", "body1", "body2", "inherit", "button", "caption", "overline", "alignLeft", "alignRight", "alignCenter", "alignJustify", "noWrap", "gutterBottom", "paragraph"]);
const o5 = {
  primary: !0,
  secondary: !0,
  error: !0,
  info: !0,
  success: !0,
  warning: !0,
  textPrimary: !0,
  textSecondary: !0,
  textDisabled: !0
}, u5 = gT(), s5 = (n) => {
  const {
    align: l,
    gutterBottom: i,
    noWrap: o,
    paragraph: s,
    variant: f,
    classes: d
  } = n, h = {
    root: ["root", f, n.align !== "inherit" && `align${pe(l)}`, i && "gutterBottom", o && "noWrap", s && "paragraph"]
  };
  return yn(h, i5, d);
}, c5 = Ve("span", {
  name: "MuiTypography",
  slot: "Root",
  overridesResolver: (n, l) => {
    const {
      ownerState: i
    } = n;
    return [l.root, i.variant && l[i.variant], i.align !== "inherit" && l[`align${pe(i.align)}`], i.noWrap && l.noWrap, i.gutterBottom && l.gutterBottom, i.paragraph && l.paragraph];
  }
})(Mt(({
  theme: n
}) => {
  var l;
  return {
    margin: 0,
    variants: [{
      props: {
        variant: "inherit"
      },
      style: {
        // Some elements, like <button> on Chrome have default font that doesn't inherit, reset this.
        font: "inherit",
        lineHeight: "inherit",
        letterSpacing: "inherit"
      }
    }, ...Object.entries(n.typography).filter(([i, o]) => i !== "inherit" && o && typeof o == "object").map(([i, o]) => ({
      props: {
        variant: i
      },
      style: o
    })), ...Object.entries(n.palette).filter(yl()).map(([i]) => ({
      props: {
        color: i
      },
      style: {
        color: (n.vars || n).palette[i].main
      }
    })), ...Object.entries(((l = n.palette) == null ? void 0 : l.text) || {}).filter(([, i]) => typeof i == "string").map(([i]) => ({
      props: {
        color: `text${pe(i)}`
      },
      style: {
        color: (n.vars || n).palette.text[i]
      }
    })), {
      props: ({
        ownerState: i
      }) => i.align !== "inherit",
      style: {
        textAlign: "var(--Typography-textAlign)"
      }
    }, {
      props: ({
        ownerState: i
      }) => i.noWrap,
      style: {
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap"
      }
    }, {
      props: ({
        ownerState: i
      }) => i.gutterBottom,
      style: {
        marginBottom: "0.35em"
      }
    }, {
      props: ({
        ownerState: i
      }) => i.paragraph,
      style: {
        marginBottom: 16
      }
    }]
  };
})), wy = {
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  h5: "h5",
  h6: "h6",
  subtitle1: "h6",
  subtitle2: "h6",
  body1: "p",
  body2: "p",
  inherit: "p"
}, f5 = /* @__PURE__ */ x.forwardRef(function(l, i) {
  const {
    color: o,
    ...s
  } = en({
    props: l,
    name: "MuiTypography"
  }), f = !o5[o], d = u5({
    ...s,
    ...f && {
      color: o
    }
  }), {
    align: h = "inherit",
    className: m,
    component: g,
    gutterBottom: v = !1,
    noWrap: y = !1,
    paragraph: C = !1,
    variant: R = "body1",
    variantMapping: T = wy,
    ...E
  } = d, M = {
    ...d,
    align: h,
    color: o,
    className: m,
    component: g,
    gutterBottom: v,
    noWrap: y,
    paragraph: C,
    variant: R,
    variantMapping: T
  }, _ = g || (C ? "p" : T[R] || wy[R]) || "span", H = s5(M);
  return /* @__PURE__ */ K.jsx(c5, {
    as: _,
    ref: i,
    className: De(H.root, m),
    ...E,
    ownerState: M,
    style: {
      ...h !== "inherit" && {
        "--Typography-textAlign": h
      },
      ...E.style
    }
  });
});
function d5(n) {
  return typeof n == "function" ? n() : n;
}
const p5 = /* @__PURE__ */ x.forwardRef(function(l, i) {
  const {
    children: o,
    container: s,
    disablePortal: f = !1
  } = l, [d, h] = x.useState(null), m = qa(/* @__PURE__ */ x.isValidElement(o) ? Xu(o) : null, i);
  if (pr(() => {
    f || h(d5(s) || document.body);
  }, [s, f]), pr(() => {
    if (d && !f)
      return iy(i, d), () => {
        iy(i, null);
      };
  }, [i, d, f]), f) {
    if (/* @__PURE__ */ x.isValidElement(o)) {
      const g = {
        ref: m
      };
      return /* @__PURE__ */ x.cloneElement(o, g);
    }
    return o;
  }
  return d && /* @__PURE__ */ v0.createPortal(o, d);
}), h5 = {
  entering: {
    opacity: 1
  },
  entered: {
    opacity: 1
  }
}, m5 = /* @__PURE__ */ x.forwardRef(function(l, i) {
  const o = Hi(), s = {
    enter: o.transitions.duration.enteringScreen,
    exit: o.transitions.duration.leavingScreen
  }, {
    addEndListener: f,
    appear: d = !0,
    children: h,
    easing: m,
    in: g,
    onEnter: v,
    onEntered: y,
    onEntering: C,
    onExit: R,
    onExited: T,
    onExiting: E,
    style: M,
    timeout: _ = s,
    // eslint-disable-next-line react/prop-types
    TransitionComponent: H = Hn,
    ...D
  } = l, U = x.useRef(null), z = qa(U, Xu(h), i), Y = (ie) => (ne) => {
    if (ie) {
      const N = U.current;
      ne === void 0 ? ie(N) : ie(N, ne);
    }
  }, $ = Y(C), F = Y((ie, ne) => {
    fv(ie);
    const N = Ou({
      style: M,
      timeout: _,
      easing: m
    }, {
      mode: "enter"
    });
    ie.style.webkitTransition = o.transitions.create("opacity", N), ie.style.transition = o.transitions.create("opacity", N), v && v(ie, ne);
  }), I = Y(y), S = Y(E), Q = Y((ie) => {
    const ne = Ou({
      style: M,
      timeout: _,
      easing: m
    }, {
      mode: "exit"
    });
    ie.style.webkitTransition = o.transitions.create("opacity", ne), ie.style.transition = o.transitions.create("opacity", ne), R && R(ie);
  }), ee = Y(T), le = (ie) => {
    f && f(U.current, ie);
  };
  return /* @__PURE__ */ K.jsx(H, {
    appear: d,
    in: g,
    nodeRef: U,
    onEnter: F,
    onEntered: I,
    onEntering: $,
    onExit: Q,
    onExited: ee,
    onExiting: S,
    addEndListener: le,
    timeout: _,
    ...D,
    children: (ie, {
      ownerState: ne,
      ...N
    }) => /* @__PURE__ */ x.cloneElement(h, {
      style: {
        opacity: 0,
        visibility: ie === "exited" && !g ? "hidden" : void 0,
        ...h5[ie],
        ...M,
        ...h.props.style
      },
      ref: z,
      ...N
    })
  });
});
function g5(n) {
  return Pt("MuiBackdrop", n);
}
jt("MuiBackdrop", ["root", "invisible"]);
const y5 = (n) => {
  const {
    classes: l,
    invisible: i
  } = n;
  return yn({
    root: ["root", i && "invisible"]
  }, g5, l);
}, v5 = Ve("div", {
  name: "MuiBackdrop",
  slot: "Root",
  overridesResolver: (n, l) => {
    const {
      ownerState: i
    } = n;
    return [l.root, i.invisible && l.invisible];
  }
})({
  position: "fixed",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  right: 0,
  bottom: 0,
  top: 0,
  left: 0,
  backgroundColor: "rgba(0, 0, 0, 0.5)",
  WebkitTapHighlightColor: "transparent",
  variants: [{
    props: {
      invisible: !0
    },
    style: {
      backgroundColor: "transparent"
    }
  }]
}), b5 = /* @__PURE__ */ x.forwardRef(function(l, i) {
  const o = en({
    props: l,
    name: "MuiBackdrop"
  }), {
    children: s,
    className: f,
    component: d = "div",
    invisible: h = !1,
    open: m,
    components: g = {},
    componentsProps: v = {},
    slotProps: y = {},
    slots: C = {},
    TransitionComponent: R,
    transitionDuration: T,
    ...E
  } = o, M = {
    ...o,
    component: d,
    invisible: h
  }, _ = y5(M), H = {
    transition: R,
    root: g.Root,
    ...C
  }, D = {
    ...v,
    ...y
  }, U = {
    slots: H,
    slotProps: D
  }, [z, Y] = Bn("root", {
    elementType: v5,
    externalForwardedProps: U,
    className: De(_.root, f),
    ownerState: M
  }), [$, F] = Bn("transition", {
    elementType: m5,
    externalForwardedProps: U,
    ownerState: M
  });
  return /* @__PURE__ */ K.jsx($, {
    in: m,
    timeout: T,
    ...E,
    ...F,
    children: /* @__PURE__ */ K.jsx(z, {
      "aria-hidden": !0,
      ...Y,
      classes: _,
      ref: i,
      children: s
    })
  });
});
function S5(n) {
  const {
    badgeContent: l,
    invisible: i = !1,
    max: o = 99,
    showZero: s = !1
  } = n, f = J0({
    badgeContent: l,
    max: o
  });
  let d = i;
  i === !1 && l === 0 && !s && (d = !0);
  const {
    badgeContent: h,
    max: m = o
  } = d ? f : n, g = h && Number(h) > m ? `${m}+` : h;
  return {
    badgeContent: h,
    invisible: d,
    max: m,
    displayValue: g
  };
}
function x5(n) {
  return Pt("MuiBadge", n);
}
const ka = jt("MuiBadge", [
  "root",
  "badge",
  "dot",
  "standard",
  "anchorOriginTopRight",
  "anchorOriginBottomRight",
  "anchorOriginTopLeft",
  "anchorOriginBottomLeft",
  "invisible",
  "colorError",
  "colorInfo",
  "colorPrimary",
  "colorSecondary",
  "colorSuccess",
  "colorWarning",
  "overlapRectangular",
  "overlapCircular",
  // TODO: v6 remove the overlap value from these class keys
  "anchorOriginTopLeftCircular",
  "anchorOriginTopLeftRectangular",
  "anchorOriginTopRightCircular",
  "anchorOriginTopRightRectangular",
  "anchorOriginBottomLeftCircular",
  "anchorOriginBottomLeftRectangular",
  "anchorOriginBottomRightCircular",
  "anchorOriginBottomRightRectangular"
]), Af = 10, Of = 4, E5 = (n) => {
  const {
    color: l,
    anchorOrigin: i,
    invisible: o,
    overlap: s,
    variant: f,
    classes: d = {}
  } = n, h = {
    root: ["root"],
    badge: ["badge", f, o && "invisible", `anchorOrigin${pe(i.vertical)}${pe(i.horizontal)}`, `anchorOrigin${pe(i.vertical)}${pe(i.horizontal)}${pe(s)}`, `overlap${pe(s)}`, l !== "default" && `color${pe(l)}`]
  };
  return yn(h, x5, d);
}, C5 = Ve("span", {
  name: "MuiBadge",
  slot: "Root",
  overridesResolver: (n, l) => l.root
})({
  position: "relative",
  display: "inline-flex",
  // For correct alignment with the text.
  verticalAlign: "middle",
  flexShrink: 0
}), T5 = Ve("span", {
  name: "MuiBadge",
  slot: "Badge",
  overridesResolver: (n, l) => {
    const {
      ownerState: i
    } = n;
    return [l.badge, l[i.variant], l[`anchorOrigin${pe(i.anchorOrigin.vertical)}${pe(i.anchorOrigin.horizontal)}${pe(i.overlap)}`], i.color !== "default" && l[`color${pe(i.color)}`], i.invisible && l.invisible];
  }
})(Mt(({
  theme: n
}) => ({
  display: "flex",
  flexDirection: "row",
  flexWrap: "wrap",
  justifyContent: "center",
  alignContent: "center",
  alignItems: "center",
  position: "absolute",
  boxSizing: "border-box",
  fontFamily: n.typography.fontFamily,
  fontWeight: n.typography.fontWeightMedium,
  fontSize: n.typography.pxToRem(12),
  minWidth: Af * 2,
  lineHeight: 1,
  padding: "0 6px",
  height: Af * 2,
  borderRadius: Af,
  zIndex: 1,
  // Render the badge on top of potential ripples.
  transition: n.transitions.create("transform", {
    easing: n.transitions.easing.easeInOut,
    duration: n.transitions.duration.enteringScreen
  }),
  variants: [...Object.entries(n.palette).filter(yl(["contrastText"])).map(([l]) => ({
    props: {
      color: l
    },
    style: {
      backgroundColor: (n.vars || n).palette[l].main,
      color: (n.vars || n).palette[l].contrastText
    }
  })), {
    props: {
      variant: "dot"
    },
    style: {
      borderRadius: Of,
      height: Of * 2,
      minWidth: Of * 2,
      padding: 0
    }
  }, {
    props: ({
      ownerState: l
    }) => l.anchorOrigin.vertical === "top" && l.anchorOrigin.horizontal === "right" && l.overlap === "rectangular",
    style: {
      top: 0,
      right: 0,
      transform: "scale(1) translate(50%, -50%)",
      transformOrigin: "100% 0%",
      [`&.${ka.invisible}`]: {
        transform: "scale(0) translate(50%, -50%)"
      }
    }
  }, {
    props: ({
      ownerState: l
    }) => l.anchorOrigin.vertical === "bottom" && l.anchorOrigin.horizontal === "right" && l.overlap === "rectangular",
    style: {
      bottom: 0,
      right: 0,
      transform: "scale(1) translate(50%, 50%)",
      transformOrigin: "100% 100%",
      [`&.${ka.invisible}`]: {
        transform: "scale(0) translate(50%, 50%)"
      }
    }
  }, {
    props: ({
      ownerState: l
    }) => l.anchorOrigin.vertical === "top" && l.anchorOrigin.horizontal === "left" && l.overlap === "rectangular",
    style: {
      top: 0,
      left: 0,
      transform: "scale(1) translate(-50%, -50%)",
      transformOrigin: "0% 0%",
      [`&.${ka.invisible}`]: {
        transform: "scale(0) translate(-50%, -50%)"
      }
    }
  }, {
    props: ({
      ownerState: l
    }) => l.anchorOrigin.vertical === "bottom" && l.anchorOrigin.horizontal === "left" && l.overlap === "rectangular",
    style: {
      bottom: 0,
      left: 0,
      transform: "scale(1) translate(-50%, 50%)",
      transformOrigin: "0% 100%",
      [`&.${ka.invisible}`]: {
        transform: "scale(0) translate(-50%, 50%)"
      }
    }
  }, {
    props: ({
      ownerState: l
    }) => l.anchorOrigin.vertical === "top" && l.anchorOrigin.horizontal === "right" && l.overlap === "circular",
    style: {
      top: "14%",
      right: "14%",
      transform: "scale(1) translate(50%, -50%)",
      transformOrigin: "100% 0%",
      [`&.${ka.invisible}`]: {
        transform: "scale(0) translate(50%, -50%)"
      }
    }
  }, {
    props: ({
      ownerState: l
    }) => l.anchorOrigin.vertical === "bottom" && l.anchorOrigin.horizontal === "right" && l.overlap === "circular",
    style: {
      bottom: "14%",
      right: "14%",
      transform: "scale(1) translate(50%, 50%)",
      transformOrigin: "100% 100%",
      [`&.${ka.invisible}`]: {
        transform: "scale(0) translate(50%, 50%)"
      }
    }
  }, {
    props: ({
      ownerState: l
    }) => l.anchorOrigin.vertical === "top" && l.anchorOrigin.horizontal === "left" && l.overlap === "circular",
    style: {
      top: "14%",
      left: "14%",
      transform: "scale(1) translate(-50%, -50%)",
      transformOrigin: "0% 0%",
      [`&.${ka.invisible}`]: {
        transform: "scale(0) translate(-50%, -50%)"
      }
    }
  }, {
    props: ({
      ownerState: l
    }) => l.anchorOrigin.vertical === "bottom" && l.anchorOrigin.horizontal === "left" && l.overlap === "circular",
    style: {
      bottom: "14%",
      left: "14%",
      transform: "scale(1) translate(-50%, 50%)",
      transformOrigin: "0% 100%",
      [`&.${ka.invisible}`]: {
        transform: "scale(0) translate(-50%, 50%)"
      }
    }
  }, {
    props: {
      invisible: !0
    },
    style: {
      transition: n.transitions.create("transform", {
        easing: n.transitions.easing.easeInOut,
        duration: n.transitions.duration.leavingScreen
      })
    }
  }]
})));
function _y(n) {
  return {
    vertical: (n == null ? void 0 : n.vertical) ?? "top",
    horizontal: (n == null ? void 0 : n.horizontal) ?? "right"
  };
}
const R5 = /* @__PURE__ */ x.forwardRef(function(l, i) {
  const o = en({
    props: l,
    name: "MuiBadge"
  }), {
    anchorOrigin: s,
    className: f,
    classes: d,
    component: h,
    components: m = {},
    componentsProps: g = {},
    children: v,
    overlap: y = "rectangular",
    color: C = "default",
    invisible: R = !1,
    max: T = 99,
    badgeContent: E,
    slots: M,
    slotProps: _,
    showZero: H = !1,
    variant: D = "standard",
    ...U
  } = o, {
    badgeContent: z,
    invisible: Y,
    max: $,
    displayValue: F
  } = S5({
    max: T,
    invisible: R,
    badgeContent: E,
    showZero: H
  }), I = J0({
    anchorOrigin: _y(s),
    color: C,
    overlap: y,
    variant: D,
    badgeContent: E
  }), S = Y || z == null && D !== "dot", {
    color: Q = C,
    overlap: ee = y,
    anchorOrigin: le,
    variant: ie = D
  } = S ? I : o, ne = _y(le), N = ie !== "dot" ? F : void 0, W = {
    ...o,
    badgeContent: z,
    invisible: S,
    max: $,
    displayValue: N,
    showZero: H,
    anchorOrigin: ne,
    color: Q,
    overlap: ee,
    variant: ie
  }, P = E5(W), re = {
    slots: {
      root: (M == null ? void 0 : M.root) ?? m.Root,
      badge: (M == null ? void 0 : M.badge) ?? m.Badge
    },
    slotProps: {
      root: (_ == null ? void 0 : _.root) ?? g.root,
      badge: (_ == null ? void 0 : _.badge) ?? g.badge
    }
  }, [me, O] = Bn("root", {
    elementType: C5,
    externalForwardedProps: {
      ...re,
      ...U
    },
    ownerState: W,
    className: De(P.root, f),
    ref: i,
    additionalProps: {
      as: h
    }
  }), [G, te] = Bn("badge", {
    elementType: T5,
    externalForwardedProps: re,
    ownerState: W,
    className: P.badge
  });
  return /* @__PURE__ */ K.jsxs(me, {
    ...O,
    children: [v, /* @__PURE__ */ K.jsx(G, {
      ...te,
      children: N
    })]
  });
}), A5 = jt("MuiBox", ["root"]), O5 = Mi(), Dy = z2({
  themeId: Un,
  defaultTheme: O5,
  defaultClassName: A5.root,
  generateClassName: q0.generate
});
function M5(n) {
  return Pt("MuiButton", n);
}
const cl = jt("MuiButton", ["root", "text", "textInherit", "textPrimary", "textSecondary", "textSuccess", "textError", "textInfo", "textWarning", "outlined", "outlinedInherit", "outlinedPrimary", "outlinedSecondary", "outlinedSuccess", "outlinedError", "outlinedInfo", "outlinedWarning", "contained", "containedInherit", "containedPrimary", "containedSecondary", "containedSuccess", "containedError", "containedInfo", "containedWarning", "disableElevation", "focusVisible", "disabled", "colorInherit", "colorPrimary", "colorSecondary", "colorSuccess", "colorError", "colorInfo", "colorWarning", "textSizeSmall", "textSizeMedium", "textSizeLarge", "outlinedSizeSmall", "outlinedSizeMedium", "outlinedSizeLarge", "containedSizeSmall", "containedSizeMedium", "containedSizeLarge", "sizeMedium", "sizeSmall", "sizeLarge", "fullWidth", "startIcon", "endIcon", "icon", "iconSizeSmall", "iconSizeMedium", "iconSizeLarge", "loading", "loadingWrapper", "loadingIconPlaceholder", "loadingIndicator", "loadingPositionCenter", "loadingPositionStart", "loadingPositionEnd"]), z5 = /* @__PURE__ */ x.createContext({}), w5 = /* @__PURE__ */ x.createContext(void 0), _5 = (n) => {
  const {
    color: l,
    disableElevation: i,
    fullWidth: o,
    size: s,
    variant: f,
    loading: d,
    loadingPosition: h,
    classes: m
  } = n, g = {
    root: ["root", d && "loading", f, `${f}${pe(l)}`, `size${pe(s)}`, `${f}Size${pe(s)}`, `color${pe(l)}`, i && "disableElevation", o && "fullWidth", d && `loadingPosition${pe(h)}`],
    startIcon: ["icon", "startIcon", `iconSize${pe(s)}`],
    endIcon: ["icon", "endIcon", `iconSize${pe(s)}`],
    loadingIndicator: ["loadingIndicator"],
    loadingWrapper: ["loadingWrapper"]
  }, v = yn(g, M5, m);
  return {
    ...m,
    // forward the focused, disabled, etc. classes to the ButtonBase
    ...v
  };
}, pv = [{
  props: {
    size: "small"
  },
  style: {
    "& > *:nth-of-type(1)": {
      fontSize: 18
    }
  }
}, {
  props: {
    size: "medium"
  },
  style: {
    "& > *:nth-of-type(1)": {
      fontSize: 20
    }
  }
}, {
  props: {
    size: "large"
  },
  style: {
    "& > *:nth-of-type(1)": {
      fontSize: 22
    }
  }
}], D5 = Ve(Md, {
  shouldForwardProp: (n) => Qu(n) || n === "classes",
  name: "MuiButton",
  slot: "Root",
  overridesResolver: (n, l) => {
    const {
      ownerState: i
    } = n;
    return [l.root, l[i.variant], l[`${i.variant}${pe(i.color)}`], l[`size${pe(i.size)}`], l[`${i.variant}Size${pe(i.size)}`], i.color === "inherit" && l.colorInherit, i.disableElevation && l.disableElevation, i.fullWidth && l.fullWidth, i.loading && l.loading];
  }
})(Mt(({
  theme: n
}) => {
  const l = n.palette.mode === "light" ? n.palette.grey[300] : n.palette.grey[800], i = n.palette.mode === "light" ? n.palette.grey.A100 : n.palette.grey[700];
  return {
    ...n.typography.button,
    minWidth: 64,
    padding: "6px 16px",
    border: 0,
    borderRadius: (n.vars || n).shape.borderRadius,
    transition: n.transitions.create(["background-color", "box-shadow", "border-color", "color"], {
      duration: n.transitions.duration.short
    }),
    "&:hover": {
      textDecoration: "none"
    },
    [`&.${cl.disabled}`]: {
      color: (n.vars || n).palette.action.disabled
    },
    variants: [{
      props: {
        variant: "contained"
      },
      style: {
        color: "var(--variant-containedColor)",
        backgroundColor: "var(--variant-containedBg)",
        boxShadow: (n.vars || n).shadows[2],
        "&:hover": {
          boxShadow: (n.vars || n).shadows[4],
          // Reset on touch devices, it doesn't add specificity
          "@media (hover: none)": {
            boxShadow: (n.vars || n).shadows[2]
          }
        },
        "&:active": {
          boxShadow: (n.vars || n).shadows[8]
        },
        [`&.${cl.focusVisible}`]: {
          boxShadow: (n.vars || n).shadows[6]
        },
        [`&.${cl.disabled}`]: {
          color: (n.vars || n).palette.action.disabled,
          boxShadow: (n.vars || n).shadows[0],
          backgroundColor: (n.vars || n).palette.action.disabledBackground
        }
      }
    }, {
      props: {
        variant: "outlined"
      },
      style: {
        padding: "5px 15px",
        border: "1px solid currentColor",
        borderColor: "var(--variant-outlinedBorder, currentColor)",
        backgroundColor: "var(--variant-outlinedBg)",
        color: "var(--variant-outlinedColor)",
        [`&.${cl.disabled}`]: {
          border: `1px solid ${(n.vars || n).palette.action.disabledBackground}`
        }
      }
    }, {
      props: {
        variant: "text"
      },
      style: {
        padding: "6px 8px",
        color: "var(--variant-textColor)",
        backgroundColor: "var(--variant-textBg)"
      }
    }, ...Object.entries(n.palette).filter(yl()).map(([o]) => ({
      props: {
        color: o
      },
      style: {
        "--variant-textColor": (n.vars || n).palette[o].main,
        "--variant-outlinedColor": (n.vars || n).palette[o].main,
        "--variant-outlinedBorder": n.vars ? `rgba(${n.vars.palette[o].mainChannel} / 0.5)` : Nn(n.palette[o].main, 0.5),
        "--variant-containedColor": (n.vars || n).palette[o].contrastText,
        "--variant-containedBg": (n.vars || n).palette[o].main,
        "@media (hover: hover)": {
          "&:hover": {
            "--variant-containedBg": (n.vars || n).palette[o].dark,
            "--variant-textBg": n.vars ? `rgba(${n.vars.palette[o].mainChannel} / ${n.vars.palette.action.hoverOpacity})` : Nn(n.palette[o].main, n.palette.action.hoverOpacity),
            "--variant-outlinedBorder": (n.vars || n).palette[o].main,
            "--variant-outlinedBg": n.vars ? `rgba(${n.vars.palette[o].mainChannel} / ${n.vars.palette.action.hoverOpacity})` : Nn(n.palette[o].main, n.palette.action.hoverOpacity)
          }
        }
      }
    })), {
      props: {
        color: "inherit"
      },
      style: {
        color: "inherit",
        borderColor: "currentColor",
        "--variant-containedBg": n.vars ? n.vars.palette.Button.inheritContainedBg : l,
        "@media (hover: hover)": {
          "&:hover": {
            "--variant-containedBg": n.vars ? n.vars.palette.Button.inheritContainedHoverBg : i,
            "--variant-textBg": n.vars ? `rgba(${n.vars.palette.text.primaryChannel} / ${n.vars.palette.action.hoverOpacity})` : Nn(n.palette.text.primary, n.palette.action.hoverOpacity),
            "--variant-outlinedBg": n.vars ? `rgba(${n.vars.palette.text.primaryChannel} / ${n.vars.palette.action.hoverOpacity})` : Nn(n.palette.text.primary, n.palette.action.hoverOpacity)
          }
        }
      }
    }, {
      props: {
        size: "small",
        variant: "text"
      },
      style: {
        padding: "4px 5px",
        fontSize: n.typography.pxToRem(13)
      }
    }, {
      props: {
        size: "large",
        variant: "text"
      },
      style: {
        padding: "8px 11px",
        fontSize: n.typography.pxToRem(15)
      }
    }, {
      props: {
        size: "small",
        variant: "outlined"
      },
      style: {
        padding: "3px 9px",
        fontSize: n.typography.pxToRem(13)
      }
    }, {
      props: {
        size: "large",
        variant: "outlined"
      },
      style: {
        padding: "7px 21px",
        fontSize: n.typography.pxToRem(15)
      }
    }, {
      props: {
        size: "small",
        variant: "contained"
      },
      style: {
        padding: "4px 10px",
        fontSize: n.typography.pxToRem(13)
      }
    }, {
      props: {
        size: "large",
        variant: "contained"
      },
      style: {
        padding: "8px 22px",
        fontSize: n.typography.pxToRem(15)
      }
    }, {
      props: {
        disableElevation: !0
      },
      style: {
        boxShadow: "none",
        "&:hover": {
          boxShadow: "none"
        },
        [`&.${cl.focusVisible}`]: {
          boxShadow: "none"
        },
        "&:active": {
          boxShadow: "none"
        },
        [`&.${cl.disabled}`]: {
          boxShadow: "none"
        }
      }
    }, {
      props: {
        fullWidth: !0
      },
      style: {
        width: "100%"
      }
    }, {
      props: {
        loadingPosition: "center"
      },
      style: {
        transition: n.transitions.create(["background-color", "box-shadow", "border-color"], {
          duration: n.transitions.duration.short
        }),
        [`&.${cl.loading}`]: {
          color: "transparent"
        }
      }
    }]
  };
})), N5 = Ve("span", {
  name: "MuiButton",
  slot: "StartIcon",
  overridesResolver: (n, l) => {
    const {
      ownerState: i
    } = n;
    return [l.startIcon, i.loading && l.startIconLoadingStart, l[`iconSize${pe(i.size)}`]];
  }
})(({
  theme: n
}) => ({
  display: "inherit",
  marginRight: 8,
  marginLeft: -4,
  variants: [{
    props: {
      size: "small"
    },
    style: {
      marginLeft: -2
    }
  }, {
    props: {
      loadingPosition: "start",
      loading: !0
    },
    style: {
      transition: n.transitions.create(["opacity"], {
        duration: n.transitions.duration.short
      }),
      opacity: 0
    }
  }, {
    props: {
      loadingPosition: "start",
      loading: !0,
      fullWidth: !0
    },
    style: {
      marginRight: -8
    }
  }, ...pv]
})), B5 = Ve("span", {
  name: "MuiButton",
  slot: "EndIcon",
  overridesResolver: (n, l) => {
    const {
      ownerState: i
    } = n;
    return [l.endIcon, i.loading && l.endIconLoadingEnd, l[`iconSize${pe(i.size)}`]];
  }
})(({
  theme: n
}) => ({
  display: "inherit",
  marginRight: -4,
  marginLeft: 8,
  variants: [{
    props: {
      size: "small"
    },
    style: {
      marginRight: -2
    }
  }, {
    props: {
      loadingPosition: "end",
      loading: !0
    },
    style: {
      transition: n.transitions.create(["opacity"], {
        duration: n.transitions.duration.short
      }),
      opacity: 0
    }
  }, {
    props: {
      loadingPosition: "end",
      loading: !0,
      fullWidth: !0
    },
    style: {
      marginLeft: -8
    }
  }, ...pv]
})), U5 = Ve("span", {
  name: "MuiButton",
  slot: "LoadingIndicator",
  overridesResolver: (n, l) => l.loadingIndicator
})(({
  theme: n
}) => ({
  display: "none",
  position: "absolute",
  visibility: "visible",
  variants: [{
    props: {
      loading: !0
    },
    style: {
      display: "flex"
    }
  }, {
    props: {
      loadingPosition: "start"
    },
    style: {
      left: 14
    }
  }, {
    props: {
      loadingPosition: "start",
      size: "small"
    },
    style: {
      left: 10
    }
  }, {
    props: {
      variant: "text",
      loadingPosition: "start"
    },
    style: {
      left: 6
    }
  }, {
    props: {
      loadingPosition: "center"
    },
    style: {
      left: "50%",
      transform: "translate(-50%)",
      color: (n.vars || n).palette.action.disabled
    }
  }, {
    props: {
      loadingPosition: "end"
    },
    style: {
      right: 14
    }
  }, {
    props: {
      loadingPosition: "end",
      size: "small"
    },
    style: {
      right: 10
    }
  }, {
    props: {
      variant: "text",
      loadingPosition: "end"
    },
    style: {
      right: 6
    }
  }, {
    props: {
      loadingPosition: "start",
      fullWidth: !0
    },
    style: {
      position: "relative",
      left: -10
    }
  }, {
    props: {
      loadingPosition: "end",
      fullWidth: !0
    },
    style: {
      position: "relative",
      right: -10
    }
  }]
})), Ny = Ve("span", {
  name: "MuiButton",
  slot: "LoadingIconPlaceholder",
  overridesResolver: (n, l) => l.loadingIconPlaceholder
})({
  display: "inline-block",
  width: "1em",
  height: "1em"
}), fu = /* @__PURE__ */ x.forwardRef(function(l, i) {
  const o = x.useContext(z5), s = x.useContext(w5), f = Ai(o, l), d = en({
    props: f,
    name: "MuiButton"
  }), {
    children: h,
    color: m = "primary",
    component: g = "button",
    className: v,
    disabled: y = !1,
    disableElevation: C = !1,
    disableFocusRipple: R = !1,
    endIcon: T,
    focusVisibleClassName: E,
    fullWidth: M = !1,
    id: _,
    loading: H = null,
    loadingIndicator: D,
    loadingPosition: U = "center",
    size: z = "medium",
    startIcon: Y,
    type: $,
    variant: F = "text",
    ...I
  } = d, S = Sd(_), Q = D ?? /* @__PURE__ */ K.jsx(dv, {
    "aria-labelledby": S,
    color: "inherit",
    size: 16
  }), ee = {
    ...d,
    color: m,
    component: g,
    disabled: y,
    disableElevation: C,
    disableFocusRipple: R,
    fullWidth: M,
    loading: H,
    loadingIndicator: Q,
    loadingPosition: U,
    size: z,
    type: $,
    variant: F
  }, le = _5(ee), ie = (Y || H && U === "start") && /* @__PURE__ */ K.jsx(N5, {
    className: le.startIcon,
    ownerState: ee,
    children: Y || /* @__PURE__ */ K.jsx(Ny, {
      className: le.loadingIconPlaceholder,
      ownerState: ee
    })
  }), ne = (T || H && U === "end") && /* @__PURE__ */ K.jsx(B5, {
    className: le.endIcon,
    ownerState: ee,
    children: T || /* @__PURE__ */ K.jsx(Ny, {
      className: le.loadingIconPlaceholder,
      ownerState: ee
    })
  }), N = s || "", W = typeof H == "boolean" ? (
    // use plain HTML span to minimize the runtime overhead
    /* @__PURE__ */ K.jsx("span", {
      className: le.loadingWrapper,
      style: {
        display: "contents"
      },
      children: H && /* @__PURE__ */ K.jsx(U5, {
        className: le.loadingIndicator,
        ownerState: ee,
        children: Q
      })
    })
  ) : null;
  return /* @__PURE__ */ K.jsxs(D5, {
    ownerState: ee,
    className: De(o.className, le.root, v, N),
    component: g,
    disabled: y || H,
    focusRipple: !R,
    focusVisibleClassName: De(le.focusVisible, E),
    ref: i,
    type: $,
    id: H ? S : _,
    ...I,
    classes: le,
    children: [ie, U !== "end" && W, h, U === "end" && W, ne]
  });
});
function k5(n) {
  const l = gl(n);
  return l.body === n ? hr(n).innerWidth > l.documentElement.clientWidth : n.scrollHeight > n.clientHeight;
}
function xi(n, l) {
  l ? n.setAttribute("aria-hidden", "true") : n.removeAttribute("aria-hidden");
}
function By(n) {
  return parseInt(hr(n).getComputedStyle(n).paddingRight, 10) || 0;
}
function L5(n) {
  const i = ["TEMPLATE", "SCRIPT", "STYLE", "LINK", "MAP", "META", "NOSCRIPT", "PICTURE", "COL", "COLGROUP", "PARAM", "SLOT", "SOURCE", "TRACK"].includes(n.tagName), o = n.tagName === "INPUT" && n.getAttribute("type") === "hidden";
  return i || o;
}
function Uy(n, l, i, o, s) {
  const f = [l, i, ...o];
  [].forEach.call(n.children, (d) => {
    const h = !f.includes(d), m = !L5(d);
    h && m && xi(d, s);
  });
}
function Mf(n, l) {
  let i = -1;
  return n.some((o, s) => l(o) ? (i = s, !0) : !1), i;
}
function j5(n, l) {
  const i = [], o = n.container;
  if (!l.disableScrollLock) {
    if (k5(o)) {
      const d = eC(hr(o));
      i.push({
        value: o.style.paddingRight,
        property: "padding-right",
        el: o
      }), o.style.paddingRight = `${By(o) + d}px`;
      const h = gl(o).querySelectorAll(".mui-fixed");
      [].forEach.call(h, (m) => {
        i.push({
          value: m.style.paddingRight,
          property: "padding-right",
          el: m
        }), m.style.paddingRight = `${By(m) + d}px`;
      });
    }
    let f;
    if (o.parentNode instanceof DocumentFragment)
      f = gl(o).body;
    else {
      const d = o.parentElement, h = hr(o);
      f = (d == null ? void 0 : d.nodeName) === "HTML" && h.getComputedStyle(d).overflowY === "scroll" ? d : o;
    }
    i.push({
      value: f.style.overflow,
      property: "overflow",
      el: f
    }, {
      value: f.style.overflowX,
      property: "overflow-x",
      el: f
    }, {
      value: f.style.overflowY,
      property: "overflow-y",
      el: f
    }), f.style.overflow = "hidden";
  }
  return () => {
    i.forEach(({
      value: f,
      el: d,
      property: h
    }) => {
      f ? d.style.setProperty(h, f) : d.style.removeProperty(h);
    });
  };
}
function H5(n) {
  const l = [];
  return [].forEach.call(n.children, (i) => {
    i.getAttribute("aria-hidden") === "true" && l.push(i);
  }), l;
}
class $5 {
  constructor() {
    this.modals = [], this.containers = [];
  }
  add(l, i) {
    let o = this.modals.indexOf(l);
    if (o !== -1)
      return o;
    o = this.modals.length, this.modals.push(l), l.modalRef && xi(l.modalRef, !1);
    const s = H5(i);
    Uy(i, l.mount, l.modalRef, s, !0);
    const f = Mf(this.containers, (d) => d.container === i);
    return f !== -1 ? (this.containers[f].modals.push(l), o) : (this.containers.push({
      modals: [l],
      container: i,
      restore: null,
      hiddenSiblings: s
    }), o);
  }
  mount(l, i) {
    const o = Mf(this.containers, (f) => f.modals.includes(l)), s = this.containers[o];
    s.restore || (s.restore = j5(s, i));
  }
  remove(l, i = !0) {
    const o = this.modals.indexOf(l);
    if (o === -1)
      return o;
    const s = Mf(this.containers, (d) => d.modals.includes(l)), f = this.containers[s];
    if (f.modals.splice(f.modals.indexOf(l), 1), this.modals.splice(o, 1), f.modals.length === 0)
      f.restore && f.restore(), l.modalRef && xi(l.modalRef, i), Uy(f.container, l.mount, l.modalRef, f.hiddenSiblings, !1), this.containers.splice(s, 1);
    else {
      const d = f.modals[f.modals.length - 1];
      d.modalRef && xi(d.modalRef, !1);
    }
    return o;
  }
  isTopModal(l) {
    return this.modals.length > 0 && this.modals[this.modals.length - 1] === l;
  }
}
const q5 = ["input", "select", "textarea", "a[href]", "button", "[tabindex]", "audio[controls]", "video[controls]", '[contenteditable]:not([contenteditable="false"])'].join(",");
function Y5(n) {
  const l = parseInt(n.getAttribute("tabindex") || "", 10);
  return Number.isNaN(l) ? n.contentEditable === "true" || (n.nodeName === "AUDIO" || n.nodeName === "VIDEO" || n.nodeName === "DETAILS") && n.getAttribute("tabindex") === null ? 0 : n.tabIndex : l;
}
function G5(n) {
  if (n.tagName !== "INPUT" || n.type !== "radio" || !n.name)
    return !1;
  const l = (o) => n.ownerDocument.querySelector(`input[type="radio"]${o}`);
  let i = l(`[name="${n.name}"]:checked`);
  return i || (i = l(`[name="${n.name}"]`)), i !== n;
}
function V5(n) {
  return !(n.disabled || n.tagName === "INPUT" && n.type === "hidden" || G5(n));
}
function X5(n) {
  const l = [], i = [];
  return Array.from(n.querySelectorAll(q5)).forEach((o, s) => {
    const f = Y5(o);
    f === -1 || !V5(o) || (f === 0 ? l.push(o) : i.push({
      documentOrder: s,
      tabIndex: f,
      node: o
    }));
  }), i.sort((o, s) => o.tabIndex === s.tabIndex ? o.documentOrder - s.documentOrder : o.tabIndex - s.tabIndex).map((o) => o.node).concat(l);
}
function Q5() {
  return !0;
}
function K5(n) {
  const {
    children: l,
    disableAutoFocus: i = !1,
    disableEnforceFocus: o = !1,
    disableRestoreFocus: s = !1,
    getTabbable: f = X5,
    isEnabled: d = Q5,
    open: h
  } = n, m = x.useRef(!1), g = x.useRef(null), v = x.useRef(null), y = x.useRef(null), C = x.useRef(null), R = x.useRef(!1), T = x.useRef(null), E = qa(Xu(l), T), M = x.useRef(null);
  x.useEffect(() => {
    !h || !T.current || (R.current = !i);
  }, [i, h]), x.useEffect(() => {
    if (!h || !T.current)
      return;
    const D = gl(T.current);
    return T.current.contains(D.activeElement) || (T.current.hasAttribute("tabIndex") || T.current.setAttribute("tabIndex", "-1"), R.current && T.current.focus()), () => {
      s || (y.current && y.current.focus && (m.current = !0, y.current.focus()), y.current = null);
    };
  }, [h]), x.useEffect(() => {
    if (!h || !T.current)
      return;
    const D = gl(T.current), U = ($) => {
      M.current = $, !(o || !d() || $.key !== "Tab") && D.activeElement === T.current && $.shiftKey && (m.current = !0, v.current && v.current.focus());
    }, z = () => {
      var I, S;
      const $ = T.current;
      if ($ === null)
        return;
      if (!D.hasFocus() || !d() || m.current) {
        m.current = !1;
        return;
      }
      if ($.contains(D.activeElement) || o && D.activeElement !== g.current && D.activeElement !== v.current)
        return;
      if (D.activeElement !== C.current)
        C.current = null;
      else if (C.current !== null)
        return;
      if (!R.current)
        return;
      let F = [];
      if ((D.activeElement === g.current || D.activeElement === v.current) && (F = f(T.current)), F.length > 0) {
        const Q = !!((I = M.current) != null && I.shiftKey && ((S = M.current) == null ? void 0 : S.key) === "Tab"), ee = F[0], le = F[F.length - 1];
        typeof ee != "string" && typeof le != "string" && (Q ? le.focus() : ee.focus());
      } else
        $.focus();
    };
    D.addEventListener("focusin", z), D.addEventListener("keydown", U, !0);
    const Y = setInterval(() => {
      D.activeElement && D.activeElement.tagName === "BODY" && z();
    }, 50);
    return () => {
      clearInterval(Y), D.removeEventListener("focusin", z), D.removeEventListener("keydown", U, !0);
    };
  }, [i, o, s, d, h, f]);
  const _ = (D) => {
    y.current === null && (y.current = D.relatedTarget), R.current = !0, C.current = D.target;
    const U = l.props.onFocus;
    U && U(D);
  }, H = (D) => {
    y.current === null && (y.current = D.relatedTarget), R.current = !0;
  };
  return /* @__PURE__ */ K.jsxs(x.Fragment, {
    children: [/* @__PURE__ */ K.jsx("div", {
      tabIndex: h ? 0 : -1,
      onFocus: H,
      ref: g,
      "data-testid": "sentinelStart"
    }), /* @__PURE__ */ x.cloneElement(l, {
      ref: E,
      onFocus: _
    }), /* @__PURE__ */ K.jsx("div", {
      tabIndex: h ? 0 : -1,
      onFocus: H,
      ref: v,
      "data-testid": "sentinelEnd"
    })]
  });
}
function Z5(n) {
  return typeof n == "function" ? n() : n;
}
function J5(n) {
  return n ? n.props.hasOwnProperty("in") : !1;
}
const ky = () => {
}, du = new $5();
function W5(n) {
  const {
    container: l,
    disableEscapeKeyDown: i = !1,
    disableScrollLock: o = !1,
    closeAfterTransition: s = !1,
    onTransitionEnter: f,
    onTransitionExited: d,
    children: h,
    onClose: m,
    open: g,
    rootRef: v
  } = n, y = x.useRef({}), C = x.useRef(null), R = x.useRef(null), T = qa(R, v), [E, M] = x.useState(!g), _ = J5(h);
  let H = !0;
  (n["aria-hidden"] === "false" || n["aria-hidden"] === !1) && (H = !1);
  const D = () => gl(C.current), U = () => (y.current.modalRef = R.current, y.current.mount = C.current, y.current), z = () => {
    du.mount(U(), {
      disableScrollLock: o
    }), R.current && (R.current.scrollTop = 0);
  }, Y = fr(() => {
    const ne = Z5(l) || D().body;
    du.add(U(), ne), R.current && z();
  }), $ = () => du.isTopModal(U()), F = fr((ne) => {
    C.current = ne, ne && (g && $() ? z() : R.current && xi(R.current, H));
  }), I = x.useCallback(() => {
    du.remove(U(), H);
  }, [H]);
  x.useEffect(() => () => {
    I();
  }, [I]), x.useEffect(() => {
    g ? Y() : (!_ || !s) && I();
  }, [g, I, _, s, Y]);
  const S = (ne) => (N) => {
    var W;
    (W = ne.onKeyDown) == null || W.call(ne, N), !(N.key !== "Escape" || N.which === 229 || // Wait until IME is settled.
    !$()) && (i || (N.stopPropagation(), m && m(N, "escapeKeyDown")));
  }, Q = (ne) => (N) => {
    var W;
    (W = ne.onClick) == null || W.call(ne, N), N.target === N.currentTarget && m && m(N, "backdropClick");
  };
  return {
    getRootProps: (ne = {}) => {
      const N = W0(n);
      delete N.onTransitionEnter, delete N.onTransitionExited;
      const W = {
        ...N,
        ...ne
      };
      return {
        /*
         * Marking an element with the role presentation indicates to assistive technology
         * that this element should be ignored; it exists to support the web application and
         * is not meant for humans to interact with directly.
         * https://github.com/evcohen/eslint-plugin-jsx-a11y/blob/master/docs/rules/no-static-element-interactions.md
         */
        role: "presentation",
        ...W,
        onKeyDown: S(W),
        ref: T
      };
    },
    getBackdropProps: (ne = {}) => {
      const N = ne;
      return {
        "aria-hidden": !0,
        ...N,
        onClick: Q(N),
        open: g
      };
    },
    getTransitionProps: () => {
      const ne = () => {
        M(!1), f && f();
      }, N = () => {
        M(!0), d && d(), s && I();
      };
      return {
        onEnter: ry(ne, (h == null ? void 0 : h.props.onEnter) ?? ky),
        onExited: ry(N, (h == null ? void 0 : h.props.onExited) ?? ky)
      };
    },
    rootRef: T,
    portalRef: F,
    isTopModal: $,
    exited: E,
    hasTransition: _
  };
}
function F5(n) {
  return Pt("MuiModal", n);
}
jt("MuiModal", ["root", "hidden", "backdrop"]);
const I5 = (n) => {
  const {
    open: l,
    exited: i,
    classes: o
  } = n;
  return yn({
    root: ["root", !l && i && "hidden"],
    backdrop: ["backdrop"]
  }, F5, o);
}, P5 = Ve("div", {
  name: "MuiModal",
  slot: "Root",
  overridesResolver: (n, l) => {
    const {
      ownerState: i
    } = n;
    return [l.root, !i.open && i.exited && l.hidden];
  }
})(Mt(({
  theme: n
}) => ({
  position: "fixed",
  zIndex: (n.vars || n).zIndex.modal,
  right: 0,
  bottom: 0,
  top: 0,
  left: 0,
  variants: [{
    props: ({
      ownerState: l
    }) => !l.open && l.exited,
    style: {
      visibility: "hidden"
    }
  }]
}))), eR = Ve(b5, {
  name: "MuiModal",
  slot: "Backdrop",
  overridesResolver: (n, l) => l.backdrop
})({
  zIndex: -1
}), tR = /* @__PURE__ */ x.forwardRef(function(l, i) {
  const o = en({
    name: "MuiModal",
    props: l
  }), {
    BackdropComponent: s = eR,
    BackdropProps: f,
    classes: d,
    className: h,
    closeAfterTransition: m = !1,
    children: g,
    container: v,
    component: y,
    components: C = {},
    componentsProps: R = {},
    disableAutoFocus: T = !1,
    disableEnforceFocus: E = !1,
    disableEscapeKeyDown: M = !1,
    disablePortal: _ = !1,
    disableRestoreFocus: H = !1,
    disableScrollLock: D = !1,
    hideBackdrop: U = !1,
    keepMounted: z = !1,
    onBackdropClick: Y,
    onClose: $,
    onTransitionEnter: F,
    onTransitionExited: I,
    open: S,
    slotProps: Q = {},
    slots: ee = {},
    // eslint-disable-next-line react/prop-types
    theme: le,
    ...ie
  } = o, ne = {
    ...o,
    closeAfterTransition: m,
    disableAutoFocus: T,
    disableEnforceFocus: E,
    disableEscapeKeyDown: M,
    disablePortal: _,
    disableRestoreFocus: H,
    disableScrollLock: D,
    hideBackdrop: U,
    keepMounted: z
  }, {
    getRootProps: N,
    getBackdropProps: W,
    getTransitionProps: P,
    portalRef: re,
    isTopModal: me,
    exited: O,
    hasTransition: G
  } = W5({
    ...ne,
    rootRef: i
  }), te = {
    ...ne,
    exited: O
  }, ae = I5(te), fe = {};
  if (g.props.tabIndex === void 0 && (fe.tabIndex = "-1"), G) {
    const {
      onEnter: ht,
      onExited: Ht
    } = P();
    fe.onEnter = ht, fe.onExited = Ht;
  }
  const he = {
    slots: {
      root: C.Root,
      backdrop: C.Backdrop,
      ...ee
    },
    slotProps: {
      ...R,
      ...Q
    }
  }, [xe, We] = Bn("root", {
    ref: i,
    elementType: P5,
    externalForwardedProps: {
      ...he,
      ...ie,
      component: y
    },
    getSlotProps: N,
    ownerState: te,
    className: De(h, ae == null ? void 0 : ae.root, !te.open && te.exited && (ae == null ? void 0 : ae.hidden))
  }), [$e, vn] = Bn("backdrop", {
    ref: f == null ? void 0 : f.ref,
    elementType: s,
    externalForwardedProps: he,
    shouldForwardComponentProp: !0,
    additionalProps: f,
    getSlotProps: (ht) => W({
      ...ht,
      onClick: (Ht) => {
        Y && Y(Ht), ht != null && ht.onClick && ht.onClick(Ht);
      }
    }),
    className: De(f == null ? void 0 : f.className, ae == null ? void 0 : ae.backdrop),
    ownerState: te
  });
  return !z && !S && (!G || O) ? null : /* @__PURE__ */ K.jsx(p5, {
    ref: re,
    container: v,
    disablePortal: _,
    children: /* @__PURE__ */ K.jsxs(xe, {
      ...We,
      children: [!U && s ? /* @__PURE__ */ K.jsx($e, {
        ...vn
      }) : null, /* @__PURE__ */ K.jsx(K5, {
        disableEnforceFocus: E,
        disableAutoFocus: T,
        disableRestoreFocus: H,
        isEnabled: me,
        open: S,
        children: /* @__PURE__ */ x.cloneElement(g, fe)
      })]
    })
  });
});
function nR(n, l, i) {
  const o = l.getBoundingClientRect(), s = i && i.getBoundingClientRect(), f = hr(l);
  let d;
  if (l.fakeTransform)
    d = l.fakeTransform;
  else {
    const g = f.getComputedStyle(l);
    d = g.getPropertyValue("-webkit-transform") || g.getPropertyValue("transform");
  }
  let h = 0, m = 0;
  if (d && d !== "none" && typeof d == "string") {
    const g = d.split("(")[1].split(")")[0].split(",");
    h = parseInt(g[4], 10), m = parseInt(g[5], 10);
  }
  return n === "left" ? s ? `translateX(${s.right + h - o.left}px)` : `translateX(${f.innerWidth + h - o.left}px)` : n === "right" ? s ? `translateX(-${o.right - s.left - h}px)` : `translateX(-${o.left + o.width - h}px)` : n === "up" ? s ? `translateY(${s.bottom + m - o.top}px)` : `translateY(${f.innerHeight + m - o.top}px)` : s ? `translateY(-${o.top - s.top + o.height - m}px)` : `translateY(-${o.top + o.height - m}px)`;
}
function aR(n) {
  return typeof n == "function" ? n() : n;
}
function pu(n, l, i) {
  const o = aR(i), s = nR(n, l, o);
  s && (l.style.webkitTransform = s, l.style.transform = s);
}
const lR = /* @__PURE__ */ x.forwardRef(function(l, i) {
  const o = Hi(), s = {
    enter: o.transitions.easing.easeOut,
    exit: o.transitions.easing.sharp
  }, f = {
    enter: o.transitions.duration.enteringScreen,
    exit: o.transitions.duration.leavingScreen
  }, {
    addEndListener: d,
    appear: h = !0,
    children: m,
    container: g,
    direction: v = "down",
    easing: y = s,
    in: C,
    onEnter: R,
    onEntered: T,
    onEntering: E,
    onExit: M,
    onExited: _,
    onExiting: H,
    style: D,
    timeout: U = f,
    // eslint-disable-next-line react/prop-types
    TransitionComponent: z = Hn,
    ...Y
  } = l, $ = x.useRef(null), F = qa(Xu(m), $, i), I = (P) => (re) => {
    P && (re === void 0 ? P($.current) : P($.current, re));
  }, S = I((P, re) => {
    pu(v, P, g), fv(P), R && R(P, re);
  }), Q = I((P, re) => {
    const me = Ou({
      timeout: U,
      style: D,
      easing: y
    }, {
      mode: "enter"
    });
    P.style.webkitTransition = o.transitions.create("-webkit-transform", {
      ...me
    }), P.style.transition = o.transitions.create("transform", {
      ...me
    }), P.style.webkitTransform = "none", P.style.transform = "none", E && E(P, re);
  }), ee = I(T), le = I(H), ie = I((P) => {
    const re = Ou({
      timeout: U,
      style: D,
      easing: y
    }, {
      mode: "exit"
    });
    P.style.webkitTransition = o.transitions.create("-webkit-transform", re), P.style.transition = o.transitions.create("transform", re), pu(v, P, g), M && M(P);
  }), ne = I((P) => {
    P.style.webkitTransition = "", P.style.transition = "", _ && _(P);
  }), N = (P) => {
    d && d($.current, P);
  }, W = x.useCallback(() => {
    $.current && pu(v, $.current, g);
  }, [v, g]);
  return x.useEffect(() => {
    if (C || v === "down" || v === "right")
      return;
    const P = Z2(() => {
      $.current && pu(v, $.current, g);
    }), re = hr($.current);
    return re.addEventListener("resize", P), () => {
      P.clear(), re.removeEventListener("resize", P);
    };
  }, [v, C, g]), x.useEffect(() => {
    C || W();
  }, [C, W]), /* @__PURE__ */ K.jsx(z, {
    nodeRef: $,
    onEnter: S,
    onEntered: ee,
    onEntering: Q,
    onExit: ie,
    onExited: ne,
    onExiting: le,
    addEndListener: N,
    appear: h,
    in: C,
    timeout: U,
    ...Y,
    children: (P, {
      ownerState: re,
      ...me
    }) => /* @__PURE__ */ x.cloneElement(m, {
      ref: F,
      style: {
        visibility: P === "exited" && !C ? "hidden" : void 0,
        ...D,
        ...m.props.style
      },
      ...me
    })
  });
});
function rR(n) {
  return Pt("MuiDrawer", n);
}
jt("MuiDrawer", ["root", "docked", "paper", "anchorLeft", "anchorRight", "anchorTop", "anchorBottom", "paperAnchorLeft", "paperAnchorRight", "paperAnchorTop", "paperAnchorBottom", "paperAnchorDockedLeft", "paperAnchorDockedRight", "paperAnchorDockedTop", "paperAnchorDockedBottom", "modal"]);
const hv = (n, l) => {
  const {
    ownerState: i
  } = n;
  return [l.root, (i.variant === "permanent" || i.variant === "persistent") && l.docked, l.modal];
}, iR = (n) => {
  const {
    classes: l,
    anchor: i,
    variant: o
  } = n, s = {
    root: ["root", `anchor${pe(i)}`],
    docked: [(o === "permanent" || o === "persistent") && "docked"],
    modal: ["modal"],
    paper: ["paper", `paperAnchor${pe(i)}`, o !== "temporary" && `paperAnchorDocked${pe(i)}`]
  };
  return yn(s, rR, l);
}, oR = Ve(tR, {
  name: "MuiDrawer",
  slot: "Root",
  overridesResolver: hv
})(Mt(({
  theme: n
}) => ({
  zIndex: (n.vars || n).zIndex.drawer
}))), uR = Ve("div", {
  shouldForwardProp: Qu,
  name: "MuiDrawer",
  slot: "Docked",
  skipVariantsResolver: !1,
  overridesResolver: hv
})({
  flex: "0 0 auto"
}), sR = Ve(_T, {
  name: "MuiDrawer",
  slot: "Paper",
  overridesResolver: (n, l) => {
    const {
      ownerState: i
    } = n;
    return [l.paper, l[`paperAnchor${pe(i.anchor)}`], i.variant !== "temporary" && l[`paperAnchorDocked${pe(i.anchor)}`]];
  }
})(Mt(({
  theme: n
}) => ({
  overflowY: "auto",
  display: "flex",
  flexDirection: "column",
  height: "100%",
  flex: "1 0 auto",
  zIndex: (n.vars || n).zIndex.drawer,
  // Add iOS momentum scrolling for iOS < 13.0
  WebkitOverflowScrolling: "touch",
  // temporary style
  position: "fixed",
  top: 0,
  // We disable the focus ring for mouse, touch and keyboard users.
  // At some point, it would be better to keep it for keyboard users.
  // :focus-ring CSS pseudo-class will help.
  outline: 0,
  variants: [{
    props: {
      anchor: "left"
    },
    style: {
      left: 0
    }
  }, {
    props: {
      anchor: "top"
    },
    style: {
      top: 0,
      left: 0,
      right: 0,
      height: "auto",
      maxHeight: "100%"
    }
  }, {
    props: {
      anchor: "right"
    },
    style: {
      right: 0
    }
  }, {
    props: {
      anchor: "bottom"
    },
    style: {
      top: "auto",
      left: 0,
      bottom: 0,
      right: 0,
      height: "auto",
      maxHeight: "100%"
    }
  }, {
    props: ({
      ownerState: l
    }) => l.anchor === "left" && l.variant !== "temporary",
    style: {
      borderRight: `1px solid ${(n.vars || n).palette.divider}`
    }
  }, {
    props: ({
      ownerState: l
    }) => l.anchor === "top" && l.variant !== "temporary",
    style: {
      borderBottom: `1px solid ${(n.vars || n).palette.divider}`
    }
  }, {
    props: ({
      ownerState: l
    }) => l.anchor === "right" && l.variant !== "temporary",
    style: {
      borderLeft: `1px solid ${(n.vars || n).palette.divider}`
    }
  }, {
    props: ({
      ownerState: l
    }) => l.anchor === "bottom" && l.variant !== "temporary",
    style: {
      borderTop: `1px solid ${(n.vars || n).palette.divider}`
    }
  }]
}))), mv = {
  left: "right",
  right: "left",
  top: "down",
  bottom: "up"
};
function cR(n) {
  return ["left", "right"].includes(n);
}
function fR({
  direction: n
}, l) {
  return n === "rtl" && cR(l) ? mv[l] : l;
}
const Ly = /* @__PURE__ */ x.forwardRef(function(l, i) {
  const o = en({
    props: l,
    name: "MuiDrawer"
  }), s = Hi(), f = cC(), d = {
    enter: s.transitions.duration.enteringScreen,
    exit: s.transitions.duration.leavingScreen
  }, {
    anchor: h = "left",
    BackdropProps: m,
    children: g,
    className: v,
    elevation: y = 16,
    hideBackdrop: C = !1,
    ModalProps: {
      BackdropProps: R,
      ...T
    } = {},
    onClose: E,
    open: M = !1,
    PaperProps: _ = {},
    SlideProps: H,
    // eslint-disable-next-line react/prop-types
    TransitionComponent: D,
    transitionDuration: U = d,
    variant: z = "temporary",
    slots: Y = {},
    slotProps: $ = {},
    ...F
  } = o, I = x.useRef(!1);
  x.useEffect(() => {
    I.current = !0;
  }, []);
  const S = fR({
    direction: f ? "rtl" : "ltr"
  }, h), ee = {
    ...o,
    anchor: h,
    elevation: y,
    open: M,
    variant: z,
    ...F
  }, le = iR(ee), ie = {
    slots: {
      transition: D,
      ...Y
    },
    slotProps: {
      paper: _,
      transition: H,
      ...$,
      backdrop: ST($.backdrop || {
        ...m,
        ...R
      }, {
        transitionDuration: U
      })
    }
  }, [ne, N] = Bn("root", {
    ref: i,
    elementType: oR,
    className: De(le.root, le.modal, v),
    shouldForwardComponentProp: !0,
    ownerState: ee,
    externalForwardedProps: {
      ...ie,
      ...F,
      ...T
    },
    additionalProps: {
      open: M,
      onClose: E,
      hideBackdrop: C,
      slots: {
        backdrop: ie.slots.backdrop
      },
      slotProps: {
        backdrop: ie.slotProps.backdrop
      }
    }
  }), [W, P] = Bn("paper", {
    elementType: sR,
    shouldForwardComponentProp: !0,
    className: De(le.paper, _.className),
    ownerState: ee,
    externalForwardedProps: ie,
    additionalProps: {
      elevation: z === "temporary" ? y : 0,
      square: !0
    }
  }), [re, me] = Bn("docked", {
    elementType: uR,
    ref: i,
    className: De(le.root, le.docked, v),
    ownerState: ee,
    externalForwardedProps: ie,
    additionalProps: F
    // pass `other` here because `DockedSlot` is also a root slot for some variants
  }), [O, G] = Bn("transition", {
    elementType: lR,
    ownerState: ee,
    externalForwardedProps: ie,
    additionalProps: {
      in: M,
      direction: mv[S],
      timeout: U,
      appear: I.current
    }
  }), te = /* @__PURE__ */ K.jsx(W, {
    ...P,
    children: g
  });
  if (z === "permanent")
    return /* @__PURE__ */ K.jsx(re, {
      ...me,
      children: te
    });
  const ae = /* @__PURE__ */ K.jsx(O, {
    ...G,
    children: te
  });
  return z === "persistent" ? /* @__PURE__ */ K.jsx(re, {
    ...me,
    children: ae
  }) : /* @__PURE__ */ K.jsx(ne, {
    ...N,
    children: ae
  });
});
function dR(n) {
  return Pt("MuiFab", n);
}
const jy = jt("MuiFab", ["root", "primary", "secondary", "extended", "circular", "focusVisible", "disabled", "colorInherit", "sizeSmall", "sizeMedium", "sizeLarge", "info", "error", "warning", "success"]), pR = (n) => {
  const {
    color: l,
    variant: i,
    classes: o,
    size: s
  } = n, f = {
    root: ["root", i, `size${pe(s)}`, l === "inherit" ? "colorInherit" : l]
  }, d = yn(f, dR, o);
  return {
    ...o,
    // forward the focused, disabled, etc. classes to the ButtonBase
    ...d
  };
}, hR = Ve(Md, {
  name: "MuiFab",
  slot: "Root",
  shouldForwardProp: (n) => Qu(n) || n === "classes",
  overridesResolver: (n, l) => {
    const {
      ownerState: i
    } = n;
    return [l.root, l[i.variant], l[`size${pe(i.size)}`], i.color === "inherit" && l.colorInherit, l[pe(i.size)], l[i.color]];
  }
})(Mt(({
  theme: n
}) => {
  var l, i;
  return {
    ...n.typography.button,
    minHeight: 36,
    transition: n.transitions.create(["background-color", "box-shadow", "border-color"], {
      duration: n.transitions.duration.short
    }),
    borderRadius: "50%",
    padding: 0,
    minWidth: 0,
    width: 56,
    height: 56,
    zIndex: (n.vars || n).zIndex.fab,
    boxShadow: (n.vars || n).shadows[6],
    "&:active": {
      boxShadow: (n.vars || n).shadows[12]
    },
    color: n.vars ? n.vars.palette.text.primary : (i = (l = n.palette).getContrastText) == null ? void 0 : i.call(l, n.palette.grey[300]),
    backgroundColor: (n.vars || n).palette.grey[300],
    "&:hover": {
      backgroundColor: (n.vars || n).palette.grey.A100,
      // Reset on touch devices, it doesn't add specificity
      "@media (hover: none)": {
        backgroundColor: (n.vars || n).palette.grey[300]
      },
      textDecoration: "none"
    },
    [`&.${jy.focusVisible}`]: {
      boxShadow: (n.vars || n).shadows[6]
    },
    variants: [{
      props: {
        size: "small"
      },
      style: {
        width: 40,
        height: 40
      }
    }, {
      props: {
        size: "medium"
      },
      style: {
        width: 48,
        height: 48
      }
    }, {
      props: {
        variant: "extended"
      },
      style: {
        borderRadius: 48 / 2,
        padding: "0 16px",
        width: "auto",
        minHeight: "auto",
        minWidth: 48,
        height: 48
      }
    }, {
      props: {
        variant: "extended",
        size: "small"
      },
      style: {
        width: "auto",
        padding: "0 8px",
        borderRadius: 34 / 2,
        minWidth: 34,
        height: 34
      }
    }, {
      props: {
        variant: "extended",
        size: "medium"
      },
      style: {
        width: "auto",
        padding: "0 16px",
        borderRadius: 40 / 2,
        minWidth: 40,
        height: 40
      }
    }, {
      props: {
        color: "inherit"
      },
      style: {
        color: "inherit"
      }
    }]
  };
}), Mt(({
  theme: n
}) => ({
  variants: [...Object.entries(n.palette).filter(yl(["dark", "contrastText"])).map(([l]) => ({
    props: {
      color: l
    },
    style: {
      color: (n.vars || n).palette[l].contrastText,
      backgroundColor: (n.vars || n).palette[l].main,
      "&:hover": {
        backgroundColor: (n.vars || n).palette[l].dark,
        // Reset on touch devices, it doesn't add specificity
        "@media (hover: none)": {
          backgroundColor: (n.vars || n).palette[l].main
        }
      }
    }
  }))]
})), Mt(({
  theme: n
}) => ({
  [`&.${jy.disabled}`]: {
    color: (n.vars || n).palette.action.disabled,
    boxShadow: (n.vars || n).shadows[0],
    backgroundColor: (n.vars || n).palette.action.disabledBackground
  }
}))), mR = /* @__PURE__ */ x.forwardRef(function(l, i) {
  const o = en({
    props: l,
    name: "MuiFab"
  }), {
    children: s,
    className: f,
    color: d = "default",
    component: h = "button",
    disabled: m = !1,
    disableFocusRipple: g = !1,
    focusVisibleClassName: v,
    size: y = "large",
    variant: C = "circular",
    ...R
  } = o, T = {
    ...o,
    color: d,
    component: h,
    disabled: m,
    disableFocusRipple: g,
    size: y,
    variant: C
  }, E = pR(T);
  return /* @__PURE__ */ K.jsx(hR, {
    className: De(E.root, f),
    component: h,
    disabled: m,
    focusRipple: !g,
    focusVisibleClassName: De(E.focusVisible, v),
    ownerState: T,
    ref: i,
    ...R,
    classes: E,
    children: s
  });
}), gR = Q0({
  themeId: Un
}), yR = Ku(/* @__PURE__ */ K.jsx("path", {
  d: "M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"
}), "Add"), Hy = Ku(/* @__PURE__ */ K.jsx("path", {
  d: "M10 18h4v-2h-4zM3 6v2h18V6zm3 7h12v-2H6z"
}), "FilterList"), vR = Ku([/* @__PURE__ */ K.jsx("path", {
  d: "M15.5 5H11l5 7-5 7h4.5l5-7z"
}, "0"), /* @__PURE__ */ K.jsx("path", {
  d: "M8.5 5H4l5 7-5 7h4.5l5-7z"
}, "1")], "DoubleArrow"), bR = Ku(/* @__PURE__ */ K.jsx("path", {
  d: "M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"
}), "Close");
function zu() {
  return zu = Object.assign ? Object.assign.bind() : function(n) {
    for (var l = 1; l < arguments.length; l++) {
      var i = arguments[l];
      for (var o in i) ({}).hasOwnProperty.call(i, o) && (n[o] = i[o]);
    }
    return n;
  }, zu.apply(null, arguments);
}
const SR = { default: { palette: { mode: "light" }, typography: {}, shape: { borderRadius: 12 } }, light: { components: { MuiTableRow: { styleOverrides: { head: { background: "#EEEEEE" } } } }, palette: { primary: { main: "#F05F40" }, secondary: { main: "#40f0bb" }, mode: "light", background: { default: "#F5F5F5", cardContainer: "#fafafa" }, customShadow: "0px 6px 9px 0px #00000014" }, typography: {}, shape: { borderRadius: 12 } }, dark: { components: { MuiTableRow: { styleOverrides: { head: { background: "#212121" } } }, MuiCard: { styleOverrides: { root: { backgroundColor: "#424242", backgroundImage: "none" } } }, MuiPaper: { styleOverrides: { root: { backgroundColor: "#424242", backgroundImage: "none" } } } }, palette: { primary: { main: "#F05F40" }, mode: "dark", background: { default: "#303030", paper: "#424242", cardContainer: "#424242" }, customShadow: "0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)" }, typography: {}, shape: { borderRadius: 12 } }, lightsOut: { components: { MuiTableRow: { styleOverrides: { head: { background: "#212121" } } }, MuiCard: { styleOverrides: { root: { backgroundColor: "#000", backgroundImage: "none" } } }, MuiPaper: { styleOverrides: { root: { backgroundColor: "#000", backgroundImage: "none" } } } }, palette: { primary: { main: "#F05F40" }, mode: "dark", background: { default: "#000", paper: "#000", cardContainer: "#000" } }, shadows: Array(25).fill("0px 4px 12px #888888"), typography: {}, shape: { borderRadius: 12 } } };
let zf = null;
function $y(n, l, i, o, s) {
  const f = document.getElementById("root");
  zf || (zf = mT.createRoot(f));
  const d = location.pathname.indexOf(l) < 0 ? "" : location.pathname.slice(0, location.pathname.indexOf(l));
  zf.render(ce.createElement(n, { baseURL: l, basename: d, searchData: i, UIOptions: o, deployedBackendURL: s }));
}
function xR(n, l, i) {
  window.onmessage = function(f) {
    if (f.data.type === "dataRefresh") {
      const d = f.data.searchData && f.data.searchData[0];
      $y(n, l, d, f.data.UIOptions, i);
    }
  }, $y(n, l, {}, {}, i);
  const o = new ResizeObserver((f) => {
    if (f.length > 0) {
      const d = f[0].target.clientHeight;
      window.parent.postMessage({ type: "resizeIframe", height: d }, "*");
    }
  }), s = document.getElementById("root");
  s && o.observe(s);
}
const ER = Ve(mR)(({ theme: n }) => ({ zIndex: "5", position: "fixed", bottom: 58, right: 10, opacity: 0.8, width: "48px", height: "48px", [n.breakpoints.up("lg")]: { bottom: 58, right: "calc(100% - 1140px)" } })), qy = Ve("div")(({ theme: n }) => ({ display: "flex", justifyContent: "space-evenly", cursor: "pointer", position: "sticky", bottom: 0, backgroundColor: n.palette.background.default, zIndex: 1e3 }));
var CR = x.memo((n) => {
  var D;
  const { isMdUp: l } = n, [i, o] = x.useState(l), [s, f] = x.useState(!1);
  x.useEffect(() => {
    o(l);
  }, [l]);
  const { menu: d, componentFullWidth: h, fullHeight: m, applyBtnMdUp: g, applyBtnMdUpOnClick: v, applyBtnSmDown: y, applyBtnSmDownOnClick: C, filters: R, noOfFilters: T, preventAutoClose: E } = n.secondaryMenu, M = () => {
    o(!i), f(!s);
  }, _ = (U) => {
    M(), U();
  }, H = () => {
    M();
  };
  return x.useEffect(() => {
    var U;
    if ((U = n.secondaryMenu) != null && U.menu && document.getElementById("secondaryMenu")) {
      const z = document.getElementById("secondaryMenu").clientHeight > window.innerHeight;
      n.setHeightOverflow(z);
    }
  }, [(D = n.secondaryMenu) == null ? void 0 : D.menu]), ce.createElement(ce.Fragment, null, !i && ce.createElement(ER, { onClick: M, color: "primary", className: h ? "fabButtonClose" : "fabButton" }, R ? T ? ce.createElement(R5, { badgeContent: T, color: "primary" }, ce.createElement(Hy, null)) : ce.createElement(Hy, null) : ce.createElement(yR, null)), l && i && ce.createElement(Ly, { variant: "persistent", anchor: "right", open: i, PaperProps: { elevation: 1, id: "secondaryMenu", sx: { boxSizing: "border-box", paddingTop: "4px", width: i ? "100%" : 0, position: "static", height: m ? "inherit" : "auto" } } }, d, g && v ? ce.createElement(qy, null, ce.createElement(fu, { variant: "outlined", sx: { width: "50%" }, color: "primary", onClick: H }, "Close"), ce.createElement(fu, { variant: "contained", sx: { width: "50%" }, color: "primary", onClick: () => _(v) }, "Apply")) : ce.createElement(Dy, { sx: { display: "flex", padding: "16px", cursor: "pointer" }, onClick: M }, ce.createElement(f5, { variant: "caption" }, "Hide Menu"), ce.createElement(vR, { sx: { color: "grey", width: 16, height: 20 } }))), !l && ce.createElement(Ly, { anchor: "right", open: s, onClose: M, PaperProps: { sx: { width: "80%" } } }, ce.createElement("div", { tabIndex: 0, role: "button", onClick: y && C || E ? void 0 : M, onKeyDown: y && C || E ? void 0 : M }, E && ce.createElement(Dy, { sx: { display: "flex", justifyContent: "flex-start", padding: "10px" } }, ce.createElement(r5, { onClick: M, edge: "end", "aria-label": "close", size: "large" }, ce.createElement(bR, null))), d, y && C && ce.createElement(qy, null, ce.createElement(fu, { variant: "outlined", color: "primary", style: { width: "50%" }, onClick: H }, "Close"), ce.createElement(fu, { variant: "contained", color: "primary", style: { width: "50%" }, onClick: () => _(C) }, "Apply")))));
});
const TR = ({ secondaryMenuProps: n, isMdUp: l }) => {
  const [i, o] = x.useState(!1), [s, f] = x.useState({ scrollPos: 0, top: 0 }), d = x.useRef(null);
  return x.useEffect(() => {
    const h = () => {
      var v;
      const m = (v = d == null ? void 0 : d.current) == null ? void 0 : v.offsetHeight, g = window.innerHeight;
      f((y) => {
        const C = y.scrollPos - window.scrollY;
        let R = y.top + C;
        return R > 0 && (R = 0), R < g - m && (R = g - m), { top: R, scrollPos: window.scrollY };
      });
    };
    return window.addEventListener("scroll", h), () => {
      window.removeEventListener("scroll", h);
    };
  }, []), n && n !== "" && n.menu !== "" ? ce.createElement("div", { ref: d, style: { position: "sticky", top: 0, bottom: "auto", display: "flex", flexDirection: "column", top: i ? s == null ? void 0 : s.top : 0, width: l ? "240px" : 0, height: "100%" } }, ce.createElement(CR, { setHeightOverflow: o, secondaryMenu: n, isMdUp: l })) : null;
}, Yy = (n) => ({ MuiCard: { styleOverrides: { root: ({ theme: l }) => {
  var i, o;
  return { backgroundColor: l.palette.mode === "dark" ? ((o = (i = n.palette) == null ? void 0 : i.background) == null ? void 0 : o.cardContainer) || "#424242" : void 0, backgroundImage: "none" };
} } }, MuiPaper: { styleOverrides: { root: ({ theme: l }) => {
  var i, o;
  return { backgroundColor: l.palette.mode === "dark" ? ((o = (i = n.palette) == null ? void 0 : i.background) == null ? void 0 : o.paper) || "#424242" : void 0, backgroundImage: "none" };
} } } });
class RR extends x.Component {
  constructor(l) {
    super(l), this.state = { themeName: l.themeName || "light" }, this.themeSource = l.theme || SR;
    const i = this.themeSource[this.state.themeName];
    this.theme = Mi({ ...yy(i), components: { ...Yy(i) } });
  }
  componentDidUpdate(l) {
    if (this.props.themeName !== l.themeName) {
      const i = this.themeSource[this.props.themeName];
      this.theme = Mi({ ...yy(i), components: { ...Yy(i) } }), this.setState({ themeName: this.props.themeName });
    }
  }
  render() {
    return ce.createElement(AE, { injectFirst: !0 }, ce.createElement(sT, { theme: this.theme }, this.props.children));
  }
}
const Gy = (n) => {
  var D, U;
  const l = x.useRef(!1), i = s0(), o = jn(), s = Hi(), f = gR(s.breakpoints.up("md")), [d, h] = x.useState(null), { format: m, UIOptions: g, searchData: v, baseURL: y = "", basename: C = "" } = n, R = m === "fullscreen", T = C + y, { componentStyles: E, ...M } = g || {};
  let _ = { setWebsearchHeader: (z) => {
    window.parent.postMessage({ type: "setWebsearchHeader", header: z }, "*");
  }, secondaryMenu: (z) => {
    h(z);
  }, searchQuery: (z) => {
    window.parent.postMessage({ type: "searchQuery", query: z }, "*");
  }, switchFullScreen: (z = !0, Y = !1) => {
    window.parent.postMessage({ type: "switchFullScreen", fullScreen: z, navigatedViaRoute: Y }, "*");
  }, componentLoaded: () => {
    window.parent.postMessage({ type: "componentLoaded" });
  }, loadAiGeneratedResponse: (z) => new Promise((Y, $) => {
    const F = Date.now();
    window.addEventListener("message", function I(S) {
      var Q, ee;
      ((Q = S.data) == null ? void 0 : Q.type) === "loadAiGeneratedResponseResult" && ((ee = S.data) == null ? void 0 : ee.requestId) === F && (window.removeEventListener("message", I), S.data.error ? $(new Error(S.data.error)) : Y(S.data.response));
    }), window.parent.postMessage({ type: "loadAiGeneratedResponse", payload: z, requestId: F }, "*");
  }), unload: (z = "") => {
    window.parent.postMessage({ type: "unload", message: z });
  } };
  x.useEffect(() => {
    if (!R) return;
    const z = (Y) => {
      Y.key !== "/" && Y.code !== "Slash" || window.parent.postMessage({ type: "searchShortcutPressed", event: { key: Y.key, code: Y.code } }, "*");
    };
    return document.addEventListener("keydown", z), () => {
      document.removeEventListener("keydown", z);
    };
  }, [R]), x.useEffect(() => {
    if (n.searchData && n.searchData.componentPath) {
      const z = n.searchData.componentPath, Y = z.startsWith(T) ? z.substring(T.length) : z;
      i(Y, { replace: !0 });
    }
  }, [(D = n == null ? void 0 : n.searchData) == null ? void 0 : D.componentPath]), x.useEffect(() => {
    const z = T + o.pathname + o.search;
    o.pathname, o.search, l.current ? z && (!n.searchData || !n.searchData.componentPath || n.searchData && n.searchData.componentPath && z !== n.searchData.componentPath) && window.parent.postMessage({ type: "updateComponentPath", componentPath: z }, "*") : l.current = !0;
  }, [o == null ? void 0 : o.pathname, o == null ? void 0 : o.search]);
  const H = v && typeof v == "object" && "componentPath" in v ? (({ componentPath: z, ...Y }) => Object.keys(Y).length > 0 ? Y : {})(v) : v;
  return ce.createElement("div", { style: { display: "flex", position: "relative", flexDirection: "row", width: "100%" } }, ce.createElement("div", { style: { width: f && R && d && d.menu !== "" ? "calc(100% - 400px)" : "100%", maxWidth: f && R && d && d.menu !== "" ? "966px" : "1160px", margin: f && R && ((U = g == null ? void 0 : g.componentStyles) == null ? void 0 : U.margin) || "" } }, ce.createElement(n.comp, zu({}, n, { UIOptions: M, searchData: H, messageHandlers: _ }))), R ? ((z, Y) => ce.createElement(TR, { secondaryMenuProps: z, isMdUp: Y }))(d, f) : null);
}, AR = (n) => {
  const l = (i) => {
    let { quickPanel: o, basename: s, searchData: f, UIOptions: d, ...h } = i ? { ...i } : {};
    o = o || !0, s = s || "", h.search = h.search || ((v) => console.log("New query = ", v));
    const m = f && (typeof f == "object" || Array.isArray(f) && f.length > 0);
    let g = !0;
    try {
      g = window.self !== window.top;
    } catch {
      g = !0;
    }
    return ce.createElement(x.Fragment, null, m || d && d.sandbox || !g ? i.match ? ce.createElement(Gy, i) : ce.createElement(yx, { basename: s + i.baseURL }, ce.createElement(RR, { themeName: d && d.themeName, theme: d && d.theme }, ce.createElement(KS, null, ce.createElement(p0, { path: "*", element: ce.createElement(Gy, zu({}, i, { comp: n, quickPanel: o, format: d.format })) })))) : ce.createElement(ce.Fragment, null), !m && d && d.sandbox ? ce.createElement("div", { style: { position: "fixed", top: 0, width: "100%", display: "flex", justifyContent: "center", backgroundColor: "red", color: "white" } }, ce.createElement("h6", { style: { margin: "5px" } }, " No search data received. Component will not be loaded... ")) : ce.createElement(ce.Fragment, null));
  };
  return l.initHD = xR, l;
};
(function(n, l) {
  l === void 0 && (l = {});
  var i = l.insertAt;
  if (typeof document < "u") {
    var o = document.head || document.getElementsByTagName("head")[0], s = document.createElement("style");
    s.type = "text/css", i === "top" && o.firstChild ? o.insertBefore(s, o.firstChild) : o.appendChild(s), s.styleSheet ? s.styleSheet.cssText = n : s.appendChild(document.createTextNode(n));
  }
})(`/* placeholder animations */
.imgComponentStyles_placeholder__GXJke {
    margin: 0 auto;
    width: 100%;
    height: 18px;
    border-radius: 8px;
    background-color: #eee;
}

@keyframes imgComponentStyles_placeHolderShimmer__5-fnD {
    0% {
        background-position: -468px 0
    }

    100% {
        background-position: 468px 0
    }
}

.imgComponentStyles_animated-background__vGXc6 {
    animation-duration: 1s;
    animation-fill-mode: forwards;
    animation-iteration-count: infinite;
    animation-name: imgComponentStyles_placeHolderShimmer__5-fnD;
    animation-timing-function: linear;
    background: darkgray;
    background: linear-gradient(to right, #eeeeee 15%, #b2b2b2 18%, #eeeeee 33%);
    background-size: 800px 104px;
    height: 100%;
    border-radius: 20px;
    position: relative;
}

/* blinking dot */
@keyframes imgComponentStyles_up-right__Y-xzl {
    0% {
        transform: scale(1);
        opacity: .25
    }

    50% {
        transform: scale (1, 5);
        opacity: 1;
    }

    100% {
        transform: scale(1);
        opacity: .25;
    }
}

.imgComponentStyles_border__Lvjsc {
    border-radius: 50%;
    width: 8px;
    height: 8px;
    opacity: .25;
}

.imgComponentStyles_dot-animation__T9Onq {
    background-color: white;
    position: relative;
    top: -12px;
    left: 30px;
    -webkit-animation: imgComponentStyles_up-right__Y-xzl 1s infinite;
    -moz-animation: imgComponentStyles_up-right__Y-xzl 1s infinite;
    -o-animation: imgComponentStyles_up-right__Y-xzl 1s infinite;
    animation: imgComponentStyles_up-right__Y-xzl 1s infinite;
}`);
const MR = AR(Z1);
export {
  MR as default
};
