var commonjsGlobal = typeof globalThis !== "undefined" ? globalThis : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : {};
function getDefaultExportFromCjs(x) {
  return x && x.__esModule && Object.prototype.hasOwnProperty.call(x, "default") ? x["default"] : x;
}
function getAugmentedNamespace(n) {
  if (Object.prototype.hasOwnProperty.call(n, "__esModule")) return n;
  var f = n.default;
  if (typeof f == "function") {
    var a = function a2() {
      var isInstance = false;
      try {
        isInstance = this instanceof a2;
      } catch {
      }
      if (isInstance) {
        return Reflect.construct(f, arguments, this.constructor);
      }
      return f.apply(this, arguments);
    };
    a.prototype = f.prototype;
  } else a = {};
  Object.defineProperty(a, "__esModule", { value: true });
  Object.keys(n).forEach(function(k) {
    var d = Object.getOwnPropertyDescriptor(n, k);
    Object.defineProperty(a, k, d.get ? d : {
      enumerable: true,
      get: function() {
        return n[k];
      }
    });
  });
  return a;
}
var jsxRuntime = { exports: {} };
var reactJsxRuntime_production_min = {};
var react = { exports: {} };
var react_production_min = {};
var objectAssign;
var hasRequiredObjectAssign;
function requireObjectAssign() {
  if (hasRequiredObjectAssign) return objectAssign;
  hasRequiredObjectAssign = 1;
  var getOwnPropertySymbols = Object.getOwnPropertySymbols;
  var hasOwnProperty = Object.prototype.hasOwnProperty;
  var propIsEnumerable = Object.prototype.propertyIsEnumerable;
  function toObject(val) {
    if (val === null || val === void 0) {
      throw new TypeError("Object.assign cannot be called with null or undefined");
    }
    return Object(val);
  }
  function shouldUseNative() {
    try {
      if (!Object.assign) {
        return false;
      }
      var test1 = new String("abc");
      test1[5] = "de";
      if (Object.getOwnPropertyNames(test1)[0] === "5") {
        return false;
      }
      var test2 = {};
      for (var i = 0; i < 10; i++) {
        test2["_" + String.fromCharCode(i)] = i;
      }
      var order2 = Object.getOwnPropertyNames(test2).map(function(n) {
        return test2[n];
      });
      if (order2.join("") !== "0123456789") {
        return false;
      }
      var test3 = {};
      "abcdefghijklmnopqrst".split("").forEach(function(letter) {
        test3[letter] = letter;
      });
      if (Object.keys(Object.assign({}, test3)).join("") !== "abcdefghijklmnopqrst") {
        return false;
      }
      return true;
    } catch (err) {
      return false;
    }
  }
  objectAssign = shouldUseNative() ? Object.assign : function(target, source) {
    var from;
    var to = toObject(target);
    var symbols;
    for (var s = 1; s < arguments.length; s++) {
      from = Object(arguments[s]);
      for (var key in from) {
        if (hasOwnProperty.call(from, key)) {
          to[key] = from[key];
        }
      }
      if (getOwnPropertySymbols) {
        symbols = getOwnPropertySymbols(from);
        for (var i = 0; i < symbols.length; i++) {
          if (propIsEnumerable.call(from, symbols[i])) {
            to[symbols[i]] = from[symbols[i]];
          }
        }
      }
    }
    return to;
  };
  return objectAssign;
}
var hasRequiredReact_production_min;
function requireReact_production_min() {
  if (hasRequiredReact_production_min) return react_production_min;
  hasRequiredReact_production_min = 1;
  var l = requireObjectAssign(), n = "function" === typeof Symbol && Symbol.for, p = n ? /* @__PURE__ */ Symbol.for("react.element") : 60103, q = n ? /* @__PURE__ */ Symbol.for("react.portal") : 60106, r = n ? /* @__PURE__ */ Symbol.for("react.fragment") : 60107, t = n ? /* @__PURE__ */ Symbol.for("react.strict_mode") : 60108, u = n ? /* @__PURE__ */ Symbol.for("react.profiler") : 60114, v = n ? /* @__PURE__ */ Symbol.for("react.provider") : 60109, w = n ? /* @__PURE__ */ Symbol.for("react.context") : 60110, x = n ? /* @__PURE__ */ Symbol.for("react.forward_ref") : 60112, y = n ? /* @__PURE__ */ Symbol.for("react.suspense") : 60113, z = n ? /* @__PURE__ */ Symbol.for("react.memo") : 60115, A = n ? /* @__PURE__ */ Symbol.for("react.lazy") : 60116, B = "function" === typeof Symbol && Symbol.iterator;
  function C(a) {
    for (var b = "https://reactjs.org/docs/error-decoder.html?invariant=" + a, c = 1; c < arguments.length; c++) b += "&args[]=" + encodeURIComponent(arguments[c]);
    return "Minified React error #" + a + "; visit " + b + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var D = { isMounted: function() {
    return false;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, E = {};
  function F(a, b, c) {
    this.props = a;
    this.context = b;
    this.refs = E;
    this.updater = c || D;
  }
  F.prototype.isReactComponent = {};
  F.prototype.setState = function(a, b) {
    if ("object" !== typeof a && "function" !== typeof a && null != a) throw Error(C(85));
    this.updater.enqueueSetState(this, a, b, "setState");
  };
  F.prototype.forceUpdate = function(a) {
    this.updater.enqueueForceUpdate(this, a, "forceUpdate");
  };
  function G() {
  }
  G.prototype = F.prototype;
  function H(a, b, c) {
    this.props = a;
    this.context = b;
    this.refs = E;
    this.updater = c || D;
  }
  var I = H.prototype = new G();
  I.constructor = H;
  l(I, F.prototype);
  I.isPureReactComponent = true;
  var J = { current: null }, K = Object.prototype.hasOwnProperty, L = { key: true, ref: true, __self: true, __source: true };
  function M(a, b, c) {
    var e, d = {}, g = null, k = null;
    if (null != b) for (e in void 0 !== b.ref && (k = b.ref), void 0 !== b.key && (g = "" + b.key), b) K.call(b, e) && !L.hasOwnProperty(e) && (d[e] = b[e]);
    var f = arguments.length - 2;
    if (1 === f) d.children = c;
    else if (1 < f) {
      for (var h = Array(f), m = 0; m < f; m++) h[m] = arguments[m + 2];
      d.children = h;
    }
    if (a && a.defaultProps) for (e in f = a.defaultProps, f) void 0 === d[e] && (d[e] = f[e]);
    return { $$typeof: p, type: a, key: g, ref: k, props: d, _owner: J.current };
  }
  function N(a, b) {
    return { $$typeof: p, type: a.type, key: b, ref: a.ref, props: a.props, _owner: a._owner };
  }
  function O(a) {
    return "object" === typeof a && null !== a && a.$$typeof === p;
  }
  function escape(a) {
    var b = { "=": "=0", ":": "=2" };
    return "$" + ("" + a).replace(/[=:]/g, function(a2) {
      return b[a2];
    });
  }
  var P = /\/+/g, Q = [];
  function R(a, b, c, e) {
    if (Q.length) {
      var d = Q.pop();
      d.result = a;
      d.keyPrefix = b;
      d.func = c;
      d.context = e;
      d.count = 0;
      return d;
    }
    return { result: a, keyPrefix: b, func: c, context: e, count: 0 };
  }
  function S(a) {
    a.result = null;
    a.keyPrefix = null;
    a.func = null;
    a.context = null;
    a.count = 0;
    10 > Q.length && Q.push(a);
  }
  function T(a, b, c, e) {
    var d = typeof a;
    if ("undefined" === d || "boolean" === d) a = null;
    var g = false;
    if (null === a) g = true;
    else switch (d) {
      case "string":
      case "number":
        g = true;
        break;
      case "object":
        switch (a.$$typeof) {
          case p:
          case q:
            g = true;
        }
    }
    if (g) return c(e, a, "" === b ? "." + U(a, 0) : b), 1;
    g = 0;
    b = "" === b ? "." : b + ":";
    if (Array.isArray(a)) for (var k = 0; k < a.length; k++) {
      d = a[k];
      var f = b + U(d, k);
      g += T(d, f, c, e);
    }
    else if (null === a || "object" !== typeof a ? f = null : (f = B && a[B] || a["@@iterator"], f = "function" === typeof f ? f : null), "function" === typeof f) for (a = f.call(a), k = 0; !(d = a.next()).done; ) d = d.value, f = b + U(d, k++), g += T(d, f, c, e);
    else if ("object" === d) throw c = "" + a, Error(C(31, "[object Object]" === c ? "object with keys {" + Object.keys(a).join(", ") + "}" : c, ""));
    return g;
  }
  function V(a, b, c) {
    return null == a ? 0 : T(a, "", b, c);
  }
  function U(a, b) {
    return "object" === typeof a && null !== a && null != a.key ? escape(a.key) : b.toString(36);
  }
  function W(a, b) {
    a.func.call(a.context, b, a.count++);
  }
  function aa(a, b, c) {
    var e = a.result, d = a.keyPrefix;
    a = a.func.call(a.context, b, a.count++);
    Array.isArray(a) ? X(a, e, c, function(a2) {
      return a2;
    }) : null != a && (O(a) && (a = N(a, d + (!a.key || b && b.key === a.key ? "" : ("" + a.key).replace(P, "$&/") + "/") + c)), e.push(a));
  }
  function X(a, b, c, e, d) {
    var g = "";
    null != c && (g = ("" + c).replace(P, "$&/") + "/");
    b = R(b, g, e, d);
    V(a, aa, b);
    S(b);
  }
  var Y = { current: null };
  function Z() {
    var a = Y.current;
    if (null === a) throw Error(C(321));
    return a;
  }
  var ba = { ReactCurrentDispatcher: Y, ReactCurrentBatchConfig: { suspense: null }, ReactCurrentOwner: J, IsSomeRendererActing: { current: false }, assign: l };
  react_production_min.Children = { map: function(a, b, c) {
    if (null == a) return a;
    var e = [];
    X(a, e, null, b, c);
    return e;
  }, forEach: function(a, b, c) {
    if (null == a) return a;
    b = R(null, null, b, c);
    V(a, W, b);
    S(b);
  }, count: function(a) {
    return V(a, function() {
      return null;
    }, null);
  }, toArray: function(a) {
    var b = [];
    X(a, b, null, function(a2) {
      return a2;
    });
    return b;
  }, only: function(a) {
    if (!O(a)) throw Error(C(143));
    return a;
  } };
  react_production_min.Component = F;
  react_production_min.Fragment = r;
  react_production_min.Profiler = u;
  react_production_min.PureComponent = H;
  react_production_min.StrictMode = t;
  react_production_min.Suspense = y;
  react_production_min.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = ba;
  react_production_min.cloneElement = function(a, b, c) {
    if (null === a || void 0 === a) throw Error(C(267, a));
    var e = l({}, a.props), d = a.key, g = a.ref, k = a._owner;
    if (null != b) {
      void 0 !== b.ref && (g = b.ref, k = J.current);
      void 0 !== b.key && (d = "" + b.key);
      if (a.type && a.type.defaultProps) var f = a.type.defaultProps;
      for (h in b) K.call(b, h) && !L.hasOwnProperty(h) && (e[h] = void 0 === b[h] && void 0 !== f ? f[h] : b[h]);
    }
    var h = arguments.length - 2;
    if (1 === h) e.children = c;
    else if (1 < h) {
      f = Array(h);
      for (var m = 0; m < h; m++) f[m] = arguments[m + 2];
      e.children = f;
    }
    return {
      $$typeof: p,
      type: a.type,
      key: d,
      ref: g,
      props: e,
      _owner: k
    };
  };
  react_production_min.createContext = function(a, b) {
    void 0 === b && (b = null);
    a = { $$typeof: w, _calculateChangedBits: b, _currentValue: a, _currentValue2: a, _threadCount: 0, Provider: null, Consumer: null };
    a.Provider = { $$typeof: v, _context: a };
    return a.Consumer = a;
  };
  react_production_min.createElement = M;
  react_production_min.createFactory = function(a) {
    var b = M.bind(null, a);
    b.type = a;
    return b;
  };
  react_production_min.createRef = function() {
    return { current: null };
  };
  react_production_min.forwardRef = function(a) {
    return { $$typeof: x, render: a };
  };
  react_production_min.isValidElement = O;
  react_production_min.lazy = function(a) {
    return { $$typeof: A, _ctor: a, _status: -1, _result: null };
  };
  react_production_min.memo = function(a, b) {
    return { $$typeof: z, type: a, compare: void 0 === b ? null : b };
  };
  react_production_min.useCallback = function(a, b) {
    return Z().useCallback(a, b);
  };
  react_production_min.useContext = function(a, b) {
    return Z().useContext(a, b);
  };
  react_production_min.useDebugValue = function() {
  };
  react_production_min.useEffect = function(a, b) {
    return Z().useEffect(a, b);
  };
  react_production_min.useImperativeHandle = function(a, b, c) {
    return Z().useImperativeHandle(a, b, c);
  };
  react_production_min.useLayoutEffect = function(a, b) {
    return Z().useLayoutEffect(a, b);
  };
  react_production_min.useMemo = function(a, b) {
    return Z().useMemo(a, b);
  };
  react_production_min.useReducer = function(a, b, c) {
    return Z().useReducer(a, b, c);
  };
  react_production_min.useRef = function(a) {
    return Z().useRef(a);
  };
  react_production_min.useState = function(a) {
    return Z().useState(a);
  };
  react_production_min.version = "16.14.0";
  return react_production_min;
}
var hasRequiredReact;
function requireReact() {
  if (hasRequiredReact) return react.exports;
  hasRequiredReact = 1;
  {
    react.exports = requireReact_production_min();
  }
  return react.exports;
}
var hasRequiredReactJsxRuntime_production_min;
function requireReactJsxRuntime_production_min() {
  if (hasRequiredReactJsxRuntime_production_min) return reactJsxRuntime_production_min;
  hasRequiredReactJsxRuntime_production_min = 1;
  var f = requireReact(), g = 60103;
  reactJsxRuntime_production_min.Fragment = 60107;
  if ("function" === typeof Symbol && Symbol.for) {
    var h = Symbol.for;
    g = h("react.element");
    reactJsxRuntime_production_min.Fragment = h("react.fragment");
  }
  var m = f.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, n = Object.prototype.hasOwnProperty, p = { key: true, ref: true, __self: true, __source: true };
  function q(c, a, k) {
    var b, d = {}, e = null, l = null;
    void 0 !== k && (e = "" + k);
    void 0 !== a.key && (e = "" + a.key);
    void 0 !== a.ref && (l = a.ref);
    for (b in a) n.call(a, b) && !p.hasOwnProperty(b) && (d[b] = a[b]);
    if (c && c.defaultProps) for (b in a = c.defaultProps, a) void 0 === d[b] && (d[b] = a[b]);
    return { $$typeof: g, type: c, key: e, ref: l, props: d, _owner: m.current };
  }
  reactJsxRuntime_production_min.jsx = q;
  reactJsxRuntime_production_min.jsxs = q;
  return reactJsxRuntime_production_min;
}
var hasRequiredJsxRuntime;
function requireJsxRuntime() {
  if (hasRequiredJsxRuntime) return jsxRuntime.exports;
  hasRequiredJsxRuntime = 1;
  {
    jsxRuntime.exports = requireReactJsxRuntime_production_min();
  }
  return jsxRuntime.exports;
}
var jsxRuntimeExports = requireJsxRuntime();
var reactDom = { exports: {} };
var reactDom_production_min = {};
var scheduler = { exports: {} };
var scheduler_production_min = {};
var hasRequiredScheduler_production_min;
function requireScheduler_production_min() {
  if (hasRequiredScheduler_production_min) return scheduler_production_min;
  hasRequiredScheduler_production_min = 1;
  (function(exports$1) {
    var f, g, h, k, l;
    if ("undefined" === typeof window || "function" !== typeof MessageChannel) {
      var p = null, q = null, t = function() {
        if (null !== p) try {
          var a = exports$1.unstable_now();
          p(true, a);
          p = null;
        } catch (b) {
          throw setTimeout(t, 0), b;
        }
      }, u = Date.now();
      exports$1.unstable_now = function() {
        return Date.now() - u;
      };
      f = function(a) {
        null !== p ? setTimeout(f, 0, a) : (p = a, setTimeout(t, 0));
      };
      g = function(a, b) {
        q = setTimeout(a, b);
      };
      h = function() {
        clearTimeout(q);
      };
      k = function() {
        return false;
      };
      l = exports$1.unstable_forceFrameRate = function() {
      };
    } else {
      var w = window.performance, x = window.Date, y = window.setTimeout, z = window.clearTimeout;
      if ("undefined" !== typeof console) {
        var A = window.cancelAnimationFrame;
        "function" !== typeof window.requestAnimationFrame && console.error("This browser doesn't support requestAnimationFrame. Make sure that you load a polyfill in older browsers. https://fb.me/react-polyfills");
        "function" !== typeof A && console.error("This browser doesn't support cancelAnimationFrame. Make sure that you load a polyfill in older browsers. https://fb.me/react-polyfills");
      }
      if ("object" === typeof w && "function" === typeof w.now) exports$1.unstable_now = function() {
        return w.now();
      };
      else {
        var B = x.now();
        exports$1.unstable_now = function() {
          return x.now() - B;
        };
      }
      var C = false, D = null, E = -1, F = 5, G = 0;
      k = function() {
        return exports$1.unstable_now() >= G;
      };
      l = function() {
      };
      exports$1.unstable_forceFrameRate = function(a) {
        0 > a || 125 < a ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing framerates higher than 125 fps is not unsupported") : F = 0 < a ? Math.floor(1e3 / a) : 5;
      };
      var H = new MessageChannel(), I = H.port2;
      H.port1.onmessage = function() {
        if (null !== D) {
          var a = exports$1.unstable_now();
          G = a + F;
          try {
            D(true, a) ? I.postMessage(null) : (C = false, D = null);
          } catch (b) {
            throw I.postMessage(null), b;
          }
        } else C = false;
      };
      f = function(a) {
        D = a;
        C || (C = true, I.postMessage(null));
      };
      g = function(a, b) {
        E = y(function() {
          a(exports$1.unstable_now());
        }, b);
      };
      h = function() {
        z(E);
        E = -1;
      };
    }
    function J(a, b) {
      var c = a.length;
      a.push(b);
      a: for (; ; ) {
        var d = c - 1 >>> 1, e = a[d];
        if (void 0 !== e && 0 < K(e, b)) a[d] = b, a[c] = e, c = d;
        else break a;
      }
    }
    function L(a) {
      a = a[0];
      return void 0 === a ? null : a;
    }
    function M(a) {
      var b = a[0];
      if (void 0 !== b) {
        var c = a.pop();
        if (c !== b) {
          a[0] = c;
          a: for (var d = 0, e = a.length; d < e; ) {
            var m = 2 * (d + 1) - 1, n = a[m], v = m + 1, r = a[v];
            if (void 0 !== n && 0 > K(n, c)) void 0 !== r && 0 > K(r, n) ? (a[d] = r, a[v] = c, d = v) : (a[d] = n, a[m] = c, d = m);
            else if (void 0 !== r && 0 > K(r, c)) a[d] = r, a[v] = c, d = v;
            else break a;
          }
        }
        return b;
      }
      return null;
    }
    function K(a, b) {
      var c = a.sortIndex - b.sortIndex;
      return 0 !== c ? c : a.id - b.id;
    }
    var N = [], O = [], P = 1, Q = null, R = 3, S = false, T = false, U = false;
    function V(a) {
      for (var b = L(O); null !== b; ) {
        if (null === b.callback) M(O);
        else if (b.startTime <= a) M(O), b.sortIndex = b.expirationTime, J(N, b);
        else break;
        b = L(O);
      }
    }
    function W(a) {
      U = false;
      V(a);
      if (!T) if (null !== L(N)) T = true, f(X);
      else {
        var b = L(O);
        null !== b && g(W, b.startTime - a);
      }
    }
    function X(a, b) {
      T = false;
      U && (U = false, h());
      S = true;
      var c = R;
      try {
        V(b);
        for (Q = L(N); null !== Q && (!(Q.expirationTime > b) || a && !k()); ) {
          var d = Q.callback;
          if (null !== d) {
            Q.callback = null;
            R = Q.priorityLevel;
            var e = d(Q.expirationTime <= b);
            b = exports$1.unstable_now();
            "function" === typeof e ? Q.callback = e : Q === L(N) && M(N);
            V(b);
          } else M(N);
          Q = L(N);
        }
        if (null !== Q) var m = true;
        else {
          var n = L(O);
          null !== n && g(W, n.startTime - b);
          m = false;
        }
        return m;
      } finally {
        Q = null, R = c, S = false;
      }
    }
    function Y(a) {
      switch (a) {
        case 1:
          return -1;
        case 2:
          return 250;
        case 5:
          return 1073741823;
        case 4:
          return 1e4;
        default:
          return 5e3;
      }
    }
    var Z = l;
    exports$1.unstable_IdlePriority = 5;
    exports$1.unstable_ImmediatePriority = 1;
    exports$1.unstable_LowPriority = 4;
    exports$1.unstable_NormalPriority = 3;
    exports$1.unstable_Profiling = null;
    exports$1.unstable_UserBlockingPriority = 2;
    exports$1.unstable_cancelCallback = function(a) {
      a.callback = null;
    };
    exports$1.unstable_continueExecution = function() {
      T || S || (T = true, f(X));
    };
    exports$1.unstable_getCurrentPriorityLevel = function() {
      return R;
    };
    exports$1.unstable_getFirstCallbackNode = function() {
      return L(N);
    };
    exports$1.unstable_next = function(a) {
      switch (R) {
        case 1:
        case 2:
        case 3:
          var b = 3;
          break;
        default:
          b = R;
      }
      var c = R;
      R = b;
      try {
        return a();
      } finally {
        R = c;
      }
    };
    exports$1.unstable_pauseExecution = function() {
    };
    exports$1.unstable_requestPaint = Z;
    exports$1.unstable_runWithPriority = function(a, b) {
      switch (a) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          a = 3;
      }
      var c = R;
      R = a;
      try {
        return b();
      } finally {
        R = c;
      }
    };
    exports$1.unstable_scheduleCallback = function(a, b, c) {
      var d = exports$1.unstable_now();
      if ("object" === typeof c && null !== c) {
        var e = c.delay;
        e = "number" === typeof e && 0 < e ? d + e : d;
        c = "number" === typeof c.timeout ? c.timeout : Y(a);
      } else c = Y(a), e = d;
      c = e + c;
      a = { id: P++, callback: b, priorityLevel: a, startTime: e, expirationTime: c, sortIndex: -1 };
      e > d ? (a.sortIndex = e, J(O, a), null === L(N) && a === L(O) && (U ? h() : U = true, g(W, e - d))) : (a.sortIndex = c, J(N, a), T || S || (T = true, f(X)));
      return a;
    };
    exports$1.unstable_shouldYield = function() {
      var a = exports$1.unstable_now();
      V(a);
      var b = L(N);
      return b !== Q && null !== Q && null !== b && null !== b.callback && b.startTime <= a && b.expirationTime < Q.expirationTime || k();
    };
    exports$1.unstable_wrapCallback = function(a) {
      var b = R;
      return function() {
        var c = R;
        R = b;
        try {
          return a.apply(this, arguments);
        } finally {
          R = c;
        }
      };
    };
  })(scheduler_production_min);
  return scheduler_production_min;
}
var hasRequiredScheduler;
function requireScheduler() {
  if (hasRequiredScheduler) return scheduler.exports;
  hasRequiredScheduler = 1;
  {
    scheduler.exports = requireScheduler_production_min();
  }
  return scheduler.exports;
}
var hasRequiredReactDom_production_min;
function requireReactDom_production_min() {
  if (hasRequiredReactDom_production_min) return reactDom_production_min;
  hasRequiredReactDom_production_min = 1;
  var aa = requireReact(), n = requireObjectAssign(), r = requireScheduler();
  function u(a) {
    for (var b = "https://reactjs.org/docs/error-decoder.html?invariant=" + a, c = 1; c < arguments.length; c++) b += "&args[]=" + encodeURIComponent(arguments[c]);
    return "Minified React error #" + a + "; visit " + b + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  if (!aa) throw Error(u(227));
  function ba(a, b, c, d, e, f, g, h, k) {
    var l = Array.prototype.slice.call(arguments, 3);
    try {
      b.apply(c, l);
    } catch (m) {
      this.onError(m);
    }
  }
  var da = false, ea = null, fa = false, ha = null, ia = { onError: function(a) {
    da = true;
    ea = a;
  } };
  function ja(a, b, c, d, e, f, g, h, k) {
    da = false;
    ea = null;
    ba.apply(ia, arguments);
  }
  function ka(a, b, c, d, e, f, g, h, k) {
    ja.apply(this, arguments);
    if (da) {
      if (da) {
        var l = ea;
        da = false;
        ea = null;
      } else throw Error(u(198));
      fa || (fa = true, ha = l);
    }
  }
  var la = null, ma = null, na = null;
  function oa(a, b, c) {
    var d = a.type || "unknown-event";
    a.currentTarget = na(c);
    ka(d, b, void 0, a);
    a.currentTarget = null;
  }
  var pa = null, qa = {};
  function ra() {
    if (pa) for (var a in qa) {
      var b = qa[a], c = pa.indexOf(a);
      if (!(-1 < c)) throw Error(u(96, a));
      if (!sa[c]) {
        if (!b.extractEvents) throw Error(u(97, a));
        sa[c] = b;
        c = b.eventTypes;
        for (var d in c) {
          var e = void 0;
          var f = c[d], g = b, h = d;
          if (ta.hasOwnProperty(h)) throw Error(u(99, h));
          ta[h] = f;
          var k = f.phasedRegistrationNames;
          if (k) {
            for (e in k) k.hasOwnProperty(e) && ua(k[e], g, h);
            e = true;
          } else f.registrationName ? (ua(f.registrationName, g, h), e = true) : e = false;
          if (!e) throw Error(u(98, d, a));
        }
      }
    }
  }
  function ua(a, b, c) {
    if (va[a]) throw Error(u(100, a));
    va[a] = b;
    wa[a] = b.eventTypes[c].dependencies;
  }
  var sa = [], ta = {}, va = {}, wa = {};
  function xa(a) {
    var b = false, c;
    for (c in a) if (a.hasOwnProperty(c)) {
      var d = a[c];
      if (!qa.hasOwnProperty(c) || qa[c] !== d) {
        if (qa[c]) throw Error(u(102, c));
        qa[c] = d;
        b = true;
      }
    }
    b && ra();
  }
  var ya = !("undefined" === typeof window || "undefined" === typeof window.document || "undefined" === typeof window.document.createElement), za = null, Aa = null, Ba = null;
  function Ca(a) {
    if (a = ma(a)) {
      if ("function" !== typeof za) throw Error(u(280));
      var b = a.stateNode;
      b && (b = la(b), za(a.stateNode, a.type, b));
    }
  }
  function Da(a) {
    Aa ? Ba ? Ba.push(a) : Ba = [a] : Aa = a;
  }
  function Ea() {
    if (Aa) {
      var a = Aa, b = Ba;
      Ba = Aa = null;
      Ca(a);
      if (b) for (a = 0; a < b.length; a++) Ca(b[a]);
    }
  }
  function Fa(a, b) {
    return a(b);
  }
  function Ga(a, b, c, d, e) {
    return a(b, c, d, e);
  }
  function Ha() {
  }
  var Ia = Fa, Ja = false, Ka = false;
  function La() {
    if (null !== Aa || null !== Ba) Ha(), Ea();
  }
  function Ma(a, b, c) {
    if (Ka) return a(b, c);
    Ka = true;
    try {
      return Ia(a, b, c);
    } finally {
      Ka = false, La();
    }
  }
  var Na = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, Oa = Object.prototype.hasOwnProperty, Pa = {}, Qa = {};
  function Ra(a) {
    if (Oa.call(Qa, a)) return true;
    if (Oa.call(Pa, a)) return false;
    if (Na.test(a)) return Qa[a] = true;
    Pa[a] = true;
    return false;
  }
  function Sa(a, b, c, d) {
    if (null !== c && 0 === c.type) return false;
    switch (typeof b) {
      case "function":
      case "symbol":
        return true;
      case "boolean":
        if (d) return false;
        if (null !== c) return !c.acceptsBooleans;
        a = a.toLowerCase().slice(0, 5);
        return "data-" !== a && "aria-" !== a;
      default:
        return false;
    }
  }
  function Ta(a, b, c, d) {
    if (null === b || "undefined" === typeof b || Sa(a, b, c, d)) return true;
    if (d) return false;
    if (null !== c) switch (c.type) {
      case 3:
        return !b;
      case 4:
        return false === b;
      case 5:
        return isNaN(b);
      case 6:
        return isNaN(b) || 1 > b;
    }
    return false;
  }
  function v(a, b, c, d, e, f) {
    this.acceptsBooleans = 2 === b || 3 === b || 4 === b;
    this.attributeName = d;
    this.attributeNamespace = e;
    this.mustUseProperty = c;
    this.propertyName = a;
    this.type = b;
    this.sanitizeURL = f;
  }
  var C = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(a) {
    C[a] = new v(a, 0, false, a, null, false);
  });
  [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(a) {
    var b = a[0];
    C[b] = new v(b, 1, false, a[1], null, false);
  });
  ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(a) {
    C[a] = new v(a, 2, false, a.toLowerCase(), null, false);
  });
  ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(a) {
    C[a] = new v(a, 2, false, a, null, false);
  });
  "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(a) {
    C[a] = new v(a, 3, false, a.toLowerCase(), null, false);
  });
  ["checked", "multiple", "muted", "selected"].forEach(function(a) {
    C[a] = new v(a, 3, true, a, null, false);
  });
  ["capture", "download"].forEach(function(a) {
    C[a] = new v(a, 4, false, a, null, false);
  });
  ["cols", "rows", "size", "span"].forEach(function(a) {
    C[a] = new v(a, 6, false, a, null, false);
  });
  ["rowSpan", "start"].forEach(function(a) {
    C[a] = new v(a, 5, false, a.toLowerCase(), null, false);
  });
  var Ua = /[\-:]([a-z])/g;
  function Va(a) {
    return a[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(a) {
    var b = a.replace(
      Ua,
      Va
    );
    C[b] = new v(b, 1, false, a, null, false);
  });
  "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(a) {
    var b = a.replace(Ua, Va);
    C[b] = new v(b, 1, false, a, "http://www.w3.org/1999/xlink", false);
  });
  ["xml:base", "xml:lang", "xml:space"].forEach(function(a) {
    var b = a.replace(Ua, Va);
    C[b] = new v(b, 1, false, a, "http://www.w3.org/XML/1998/namespace", false);
  });
  ["tabIndex", "crossOrigin"].forEach(function(a) {
    C[a] = new v(a, 1, false, a.toLowerCase(), null, false);
  });
  C.xlinkHref = new v("xlinkHref", 1, false, "xlink:href", "http://www.w3.org/1999/xlink", true);
  ["src", "href", "action", "formAction"].forEach(function(a) {
    C[a] = new v(a, 1, false, a.toLowerCase(), null, true);
  });
  var Wa = aa.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
  Wa.hasOwnProperty("ReactCurrentDispatcher") || (Wa.ReactCurrentDispatcher = { current: null });
  Wa.hasOwnProperty("ReactCurrentBatchConfig") || (Wa.ReactCurrentBatchConfig = { suspense: null });
  function Xa(a, b, c, d) {
    var e = C.hasOwnProperty(b) ? C[b] : null;
    var f = null !== e ? 0 === e.type : d ? false : !(2 < b.length) || "o" !== b[0] && "O" !== b[0] || "n" !== b[1] && "N" !== b[1] ? false : true;
    f || (Ta(b, c, e, d) && (c = null), d || null === e ? Ra(b) && (null === c ? a.removeAttribute(b) : a.setAttribute(b, "" + c)) : e.mustUseProperty ? a[e.propertyName] = null === c ? 3 === e.type ? false : "" : c : (b = e.attributeName, d = e.attributeNamespace, null === c ? a.removeAttribute(b) : (e = e.type, c = 3 === e || 4 === e && true === c ? "" : "" + c, d ? a.setAttributeNS(d, b, c) : a.setAttribute(b, c))));
  }
  var Ya = /^(.*)[\\\/]/, E = "function" === typeof Symbol && Symbol.for, Za = E ? /* @__PURE__ */ Symbol.for("react.element") : 60103, $a = E ? /* @__PURE__ */ Symbol.for("react.portal") : 60106, ab = E ? /* @__PURE__ */ Symbol.for("react.fragment") : 60107, bb = E ? /* @__PURE__ */ Symbol.for("react.strict_mode") : 60108, cb = E ? /* @__PURE__ */ Symbol.for("react.profiler") : 60114, db = E ? /* @__PURE__ */ Symbol.for("react.provider") : 60109, eb = E ? /* @__PURE__ */ Symbol.for("react.context") : 60110, fb = E ? /* @__PURE__ */ Symbol.for("react.concurrent_mode") : 60111, gb = E ? /* @__PURE__ */ Symbol.for("react.forward_ref") : 60112, hb = E ? /* @__PURE__ */ Symbol.for("react.suspense") : 60113, ib = E ? /* @__PURE__ */ Symbol.for("react.suspense_list") : 60120, jb = E ? /* @__PURE__ */ Symbol.for("react.memo") : 60115, kb = E ? /* @__PURE__ */ Symbol.for("react.lazy") : 60116, lb = E ? /* @__PURE__ */ Symbol.for("react.block") : 60121, mb = "function" === typeof Symbol && Symbol.iterator;
  function nb(a) {
    if (null === a || "object" !== typeof a) return null;
    a = mb && a[mb] || a["@@iterator"];
    return "function" === typeof a ? a : null;
  }
  function ob(a) {
    if (-1 === a._status) {
      a._status = 0;
      var b = a._ctor;
      b = b();
      a._result = b;
      b.then(function(b2) {
        0 === a._status && (b2 = b2.default, a._status = 1, a._result = b2);
      }, function(b2) {
        0 === a._status && (a._status = 2, a._result = b2);
      });
    }
  }
  function pb(a) {
    if (null == a) return null;
    if ("function" === typeof a) return a.displayName || a.name || null;
    if ("string" === typeof a) return a;
    switch (a) {
      case ab:
        return "Fragment";
      case $a:
        return "Portal";
      case cb:
        return "Profiler";
      case bb:
        return "StrictMode";
      case hb:
        return "Suspense";
      case ib:
        return "SuspenseList";
    }
    if ("object" === typeof a) switch (a.$$typeof) {
      case eb:
        return "Context.Consumer";
      case db:
        return "Context.Provider";
      case gb:
        var b = a.render;
        b = b.displayName || b.name || "";
        return a.displayName || ("" !== b ? "ForwardRef(" + b + ")" : "ForwardRef");
      case jb:
        return pb(a.type);
      case lb:
        return pb(a.render);
      case kb:
        if (a = 1 === a._status ? a._result : null) return pb(a);
    }
    return null;
  }
  function qb(a) {
    var b = "";
    do {
      a: switch (a.tag) {
        case 3:
        case 4:
        case 6:
        case 7:
        case 10:
        case 9:
          var c = "";
          break a;
        default:
          var d = a._debugOwner, e = a._debugSource, f = pb(a.type);
          c = null;
          d && (c = pb(d.type));
          d = f;
          f = "";
          e ? f = " (at " + e.fileName.replace(Ya, "") + ":" + e.lineNumber + ")" : c && (f = " (created by " + c + ")");
          c = "\n    in " + (d || "Unknown") + f;
      }
      b += c;
      a = a.return;
    } while (a);
    return b;
  }
  function rb(a) {
    switch (typeof a) {
      case "boolean":
      case "number":
      case "object":
      case "string":
      case "undefined":
        return a;
      default:
        return "";
    }
  }
  function sb(a) {
    var b = a.type;
    return (a = a.nodeName) && "input" === a.toLowerCase() && ("checkbox" === b || "radio" === b);
  }
  function tb(a) {
    var b = sb(a) ? "checked" : "value", c = Object.getOwnPropertyDescriptor(a.constructor.prototype, b), d = "" + a[b];
    if (!a.hasOwnProperty(b) && "undefined" !== typeof c && "function" === typeof c.get && "function" === typeof c.set) {
      var e = c.get, f = c.set;
      Object.defineProperty(a, b, { configurable: true, get: function() {
        return e.call(this);
      }, set: function(a2) {
        d = "" + a2;
        f.call(this, a2);
      } });
      Object.defineProperty(a, b, { enumerable: c.enumerable });
      return { getValue: function() {
        return d;
      }, setValue: function(a2) {
        d = "" + a2;
      }, stopTracking: function() {
        a._valueTracker = null;
        delete a[b];
      } };
    }
  }
  function xb(a) {
    a._valueTracker || (a._valueTracker = tb(a));
  }
  function yb(a) {
    if (!a) return false;
    var b = a._valueTracker;
    if (!b) return true;
    var c = b.getValue();
    var d = "";
    a && (d = sb(a) ? a.checked ? "true" : "false" : a.value);
    a = d;
    return a !== c ? (b.setValue(a), true) : false;
  }
  function zb(a, b) {
    var c = b.checked;
    return n({}, b, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: null != c ? c : a._wrapperState.initialChecked });
  }
  function Ab(a, b) {
    var c = null == b.defaultValue ? "" : b.defaultValue, d = null != b.checked ? b.checked : b.defaultChecked;
    c = rb(null != b.value ? b.value : c);
    a._wrapperState = { initialChecked: d, initialValue: c, controlled: "checkbox" === b.type || "radio" === b.type ? null != b.checked : null != b.value };
  }
  function Bb(a, b) {
    b = b.checked;
    null != b && Xa(a, "checked", b, false);
  }
  function Cb(a, b) {
    Bb(a, b);
    var c = rb(b.value), d = b.type;
    if (null != c) if ("number" === d) {
      if (0 === c && "" === a.value || a.value != c) a.value = "" + c;
    } else a.value !== "" + c && (a.value = "" + c);
    else if ("submit" === d || "reset" === d) {
      a.removeAttribute("value");
      return;
    }
    b.hasOwnProperty("value") ? Db(a, b.type, c) : b.hasOwnProperty("defaultValue") && Db(a, b.type, rb(b.defaultValue));
    null == b.checked && null != b.defaultChecked && (a.defaultChecked = !!b.defaultChecked);
  }
  function Eb(a, b, c) {
    if (b.hasOwnProperty("value") || b.hasOwnProperty("defaultValue")) {
      var d = b.type;
      if (!("submit" !== d && "reset" !== d || void 0 !== b.value && null !== b.value)) return;
      b = "" + a._wrapperState.initialValue;
      c || b === a.value || (a.value = b);
      a.defaultValue = b;
    }
    c = a.name;
    "" !== c && (a.name = "");
    a.defaultChecked = !!a._wrapperState.initialChecked;
    "" !== c && (a.name = c);
  }
  function Db(a, b, c) {
    if ("number" !== b || a.ownerDocument.activeElement !== a) null == c ? a.defaultValue = "" + a._wrapperState.initialValue : a.defaultValue !== "" + c && (a.defaultValue = "" + c);
  }
  function Fb(a) {
    var b = "";
    aa.Children.forEach(a, function(a2) {
      null != a2 && (b += a2);
    });
    return b;
  }
  function Gb(a, b) {
    a = n({ children: void 0 }, b);
    if (b = Fb(b.children)) a.children = b;
    return a;
  }
  function Hb(a, b, c, d) {
    a = a.options;
    if (b) {
      b = {};
      for (var e = 0; e < c.length; e++) b["$" + c[e]] = true;
      for (c = 0; c < a.length; c++) e = b.hasOwnProperty("$" + a[c].value), a[c].selected !== e && (a[c].selected = e), e && d && (a[c].defaultSelected = true);
    } else {
      c = "" + rb(c);
      b = null;
      for (e = 0; e < a.length; e++) {
        if (a[e].value === c) {
          a[e].selected = true;
          d && (a[e].defaultSelected = true);
          return;
        }
        null !== b || a[e].disabled || (b = a[e]);
      }
      null !== b && (b.selected = true);
    }
  }
  function Ib(a, b) {
    if (null != b.dangerouslySetInnerHTML) throw Error(u(91));
    return n({}, b, { value: void 0, defaultValue: void 0, children: "" + a._wrapperState.initialValue });
  }
  function Jb(a, b) {
    var c = b.value;
    if (null == c) {
      c = b.children;
      b = b.defaultValue;
      if (null != c) {
        if (null != b) throw Error(u(92));
        if (Array.isArray(c)) {
          if (!(1 >= c.length)) throw Error(u(93));
          c = c[0];
        }
        b = c;
      }
      null == b && (b = "");
      c = b;
    }
    a._wrapperState = { initialValue: rb(c) };
  }
  function Kb(a, b) {
    var c = rb(b.value), d = rb(b.defaultValue);
    null != c && (c = "" + c, c !== a.value && (a.value = c), null == b.defaultValue && a.defaultValue !== c && (a.defaultValue = c));
    null != d && (a.defaultValue = "" + d);
  }
  function Lb(a) {
    var b = a.textContent;
    b === a._wrapperState.initialValue && "" !== b && null !== b && (a.value = b);
  }
  var Mb = { html: "http://www.w3.org/1999/xhtml", svg: "http://www.w3.org/2000/svg" };
  function Nb(a) {
    switch (a) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function Ob(a, b) {
    return null == a || "http://www.w3.org/1999/xhtml" === a ? Nb(b) : "http://www.w3.org/2000/svg" === a && "foreignObject" === b ? "http://www.w3.org/1999/xhtml" : a;
  }
  var Pb, Qb = (function(a) {
    return "undefined" !== typeof MSApp && MSApp.execUnsafeLocalFunction ? function(b, c, d, e) {
      MSApp.execUnsafeLocalFunction(function() {
        return a(b, c, d, e);
      });
    } : a;
  })(function(a, b) {
    if (a.namespaceURI !== Mb.svg || "innerHTML" in a) a.innerHTML = b;
    else {
      Pb = Pb || document.createElement("div");
      Pb.innerHTML = "<svg>" + b.valueOf().toString() + "</svg>";
      for (b = Pb.firstChild; a.firstChild; ) a.removeChild(a.firstChild);
      for (; b.firstChild; ) a.appendChild(b.firstChild);
    }
  });
  function Rb(a, b) {
    if (b) {
      var c = a.firstChild;
      if (c && c === a.lastChild && 3 === c.nodeType) {
        c.nodeValue = b;
        return;
      }
    }
    a.textContent = b;
  }
  function Sb(a, b) {
    var c = {};
    c[a.toLowerCase()] = b.toLowerCase();
    c["Webkit" + a] = "webkit" + b;
    c["Moz" + a] = "moz" + b;
    return c;
  }
  var Tb = { animationend: Sb("Animation", "AnimationEnd"), animationiteration: Sb("Animation", "AnimationIteration"), animationstart: Sb("Animation", "AnimationStart"), transitionend: Sb("Transition", "TransitionEnd") }, Ub = {}, Vb = {};
  ya && (Vb = document.createElement("div").style, "AnimationEvent" in window || (delete Tb.animationend.animation, delete Tb.animationiteration.animation, delete Tb.animationstart.animation), "TransitionEvent" in window || delete Tb.transitionend.transition);
  function Wb(a) {
    if (Ub[a]) return Ub[a];
    if (!Tb[a]) return a;
    var b = Tb[a], c;
    for (c in b) if (b.hasOwnProperty(c) && c in Vb) return Ub[a] = b[c];
    return a;
  }
  var Xb = Wb("animationend"), Yb = Wb("animationiteration"), Zb = Wb("animationstart"), $b = Wb("transitionend"), ac = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), bc = new ("function" === typeof WeakMap ? WeakMap : Map)();
  function cc(a) {
    var b = bc.get(a);
    void 0 === b && (b = /* @__PURE__ */ new Map(), bc.set(a, b));
    return b;
  }
  function dc(a) {
    var b = a, c = a;
    if (a.alternate) for (; b.return; ) b = b.return;
    else {
      a = b;
      do
        b = a, 0 !== (b.effectTag & 1026) && (c = b.return), a = b.return;
      while (a);
    }
    return 3 === b.tag ? c : null;
  }
  function ec(a) {
    if (13 === a.tag) {
      var b = a.memoizedState;
      null === b && (a = a.alternate, null !== a && (b = a.memoizedState));
      if (null !== b) return b.dehydrated;
    }
    return null;
  }
  function fc(a) {
    if (dc(a) !== a) throw Error(u(188));
  }
  function gc(a) {
    var b = a.alternate;
    if (!b) {
      b = dc(a);
      if (null === b) throw Error(u(188));
      return b !== a ? null : a;
    }
    for (var c = a, d = b; ; ) {
      var e = c.return;
      if (null === e) break;
      var f = e.alternate;
      if (null === f) {
        d = e.return;
        if (null !== d) {
          c = d;
          continue;
        }
        break;
      }
      if (e.child === f.child) {
        for (f = e.child; f; ) {
          if (f === c) return fc(e), a;
          if (f === d) return fc(e), b;
          f = f.sibling;
        }
        throw Error(u(188));
      }
      if (c.return !== d.return) c = e, d = f;
      else {
        for (var g = false, h = e.child; h; ) {
          if (h === c) {
            g = true;
            c = e;
            d = f;
            break;
          }
          if (h === d) {
            g = true;
            d = e;
            c = f;
            break;
          }
          h = h.sibling;
        }
        if (!g) {
          for (h = f.child; h; ) {
            if (h === c) {
              g = true;
              c = f;
              d = e;
              break;
            }
            if (h === d) {
              g = true;
              d = f;
              c = e;
              break;
            }
            h = h.sibling;
          }
          if (!g) throw Error(u(189));
        }
      }
      if (c.alternate !== d) throw Error(u(190));
    }
    if (3 !== c.tag) throw Error(u(188));
    return c.stateNode.current === c ? a : b;
  }
  function hc(a) {
    a = gc(a);
    if (!a) return null;
    for (var b = a; ; ) {
      if (5 === b.tag || 6 === b.tag) return b;
      if (b.child) b.child.return = b, b = b.child;
      else {
        if (b === a) break;
        for (; !b.sibling; ) {
          if (!b.return || b.return === a) return null;
          b = b.return;
        }
        b.sibling.return = b.return;
        b = b.sibling;
      }
    }
    return null;
  }
  function ic(a, b) {
    if (null == b) throw Error(u(30));
    if (null == a) return b;
    if (Array.isArray(a)) {
      if (Array.isArray(b)) return a.push.apply(a, b), a;
      a.push(b);
      return a;
    }
    return Array.isArray(b) ? [a].concat(b) : [a, b];
  }
  function jc(a, b, c) {
    Array.isArray(a) ? a.forEach(b, c) : a && b.call(c, a);
  }
  var kc = null;
  function lc(a) {
    if (a) {
      var b = a._dispatchListeners, c = a._dispatchInstances;
      if (Array.isArray(b)) for (var d = 0; d < b.length && !a.isPropagationStopped(); d++) oa(a, b[d], c[d]);
      else b && oa(a, b, c);
      a._dispatchListeners = null;
      a._dispatchInstances = null;
      a.isPersistent() || a.constructor.release(a);
    }
  }
  function mc(a) {
    null !== a && (kc = ic(kc, a));
    a = kc;
    kc = null;
    if (a) {
      jc(a, lc);
      if (kc) throw Error(u(95));
      if (fa) throw a = ha, fa = false, ha = null, a;
    }
  }
  function nc(a) {
    a = a.target || a.srcElement || window;
    a.correspondingUseElement && (a = a.correspondingUseElement);
    return 3 === a.nodeType ? a.parentNode : a;
  }
  function oc(a) {
    if (!ya) return false;
    a = "on" + a;
    var b = a in document;
    b || (b = document.createElement("div"), b.setAttribute(a, "return;"), b = "function" === typeof b[a]);
    return b;
  }
  var pc = [];
  function qc(a) {
    a.topLevelType = null;
    a.nativeEvent = null;
    a.targetInst = null;
    a.ancestors.length = 0;
    10 > pc.length && pc.push(a);
  }
  function rc(a, b, c, d) {
    if (pc.length) {
      var e = pc.pop();
      e.topLevelType = a;
      e.eventSystemFlags = d;
      e.nativeEvent = b;
      e.targetInst = c;
      return e;
    }
    return { topLevelType: a, eventSystemFlags: d, nativeEvent: b, targetInst: c, ancestors: [] };
  }
  function sc(a) {
    var b = a.targetInst, c = b;
    do {
      if (!c) {
        a.ancestors.push(c);
        break;
      }
      var d = c;
      if (3 === d.tag) d = d.stateNode.containerInfo;
      else {
        for (; d.return; ) d = d.return;
        d = 3 !== d.tag ? null : d.stateNode.containerInfo;
      }
      if (!d) break;
      b = c.tag;
      5 !== b && 6 !== b || a.ancestors.push(c);
      c = tc(d);
    } while (c);
    for (c = 0; c < a.ancestors.length; c++) {
      b = a.ancestors[c];
      var e = nc(a.nativeEvent);
      d = a.topLevelType;
      var f = a.nativeEvent, g = a.eventSystemFlags;
      0 === c && (g |= 64);
      for (var h = null, k = 0; k < sa.length; k++) {
        var l = sa[k];
        l && (l = l.extractEvents(d, b, f, e, g)) && (h = ic(h, l));
      }
      mc(h);
    }
  }
  function uc(a, b, c) {
    if (!c.has(a)) {
      switch (a) {
        case "scroll":
          vc(b, "scroll", true);
          break;
        case "focus":
        case "blur":
          vc(b, "focus", true);
          vc(b, "blur", true);
          c.set("blur", null);
          c.set("focus", null);
          break;
        case "cancel":
        case "close":
          oc(a) && vc(b, a, true);
          break;
        case "invalid":
        case "submit":
        case "reset":
          break;
        default:
          -1 === ac.indexOf(a) && F(a, b);
      }
      c.set(a, null);
    }
  }
  var wc, xc, yc, zc = false, Ac = [], Bc = null, Cc = null, Dc = null, Ec = /* @__PURE__ */ new Map(), Fc = /* @__PURE__ */ new Map(), Gc = [], Hc = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput close cancel copy cut paste click change contextmenu reset submit".split(" "), Ic = "focus blur dragenter dragleave mouseover mouseout pointerover pointerout gotpointercapture lostpointercapture".split(" ");
  function Jc(a, b) {
    var c = cc(b);
    Hc.forEach(function(a2) {
      uc(a2, b, c);
    });
    Ic.forEach(function(a2) {
      uc(a2, b, c);
    });
  }
  function Kc(a, b, c, d, e) {
    return { blockedOn: a, topLevelType: b, eventSystemFlags: c | 32, nativeEvent: e, container: d };
  }
  function Lc(a, b) {
    switch (a) {
      case "focus":
      case "blur":
        Bc = null;
        break;
      case "dragenter":
      case "dragleave":
        Cc = null;
        break;
      case "mouseover":
      case "mouseout":
        Dc = null;
        break;
      case "pointerover":
      case "pointerout":
        Ec.delete(b.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Fc.delete(b.pointerId);
    }
  }
  function Mc(a, b, c, d, e, f) {
    if (null === a || a.nativeEvent !== f) return a = Kc(b, c, d, e, f), null !== b && (b = Nc(b), null !== b && xc(b)), a;
    a.eventSystemFlags |= d;
    return a;
  }
  function Oc(a, b, c, d, e) {
    switch (b) {
      case "focus":
        return Bc = Mc(Bc, a, b, c, d, e), true;
      case "dragenter":
        return Cc = Mc(Cc, a, b, c, d, e), true;
      case "mouseover":
        return Dc = Mc(Dc, a, b, c, d, e), true;
      case "pointerover":
        var f = e.pointerId;
        Ec.set(f, Mc(Ec.get(f) || null, a, b, c, d, e));
        return true;
      case "gotpointercapture":
        return f = e.pointerId, Fc.set(f, Mc(Fc.get(f) || null, a, b, c, d, e)), true;
    }
    return false;
  }
  function Pc(a) {
    var b = tc(a.target);
    if (null !== b) {
      var c = dc(b);
      if (null !== c) {
        if (b = c.tag, 13 === b) {
          if (b = ec(c), null !== b) {
            a.blockedOn = b;
            r.unstable_runWithPriority(a.priority, function() {
              yc(c);
            });
            return;
          }
        } else if (3 === b && c.stateNode.hydrate) {
          a.blockedOn = 3 === c.tag ? c.stateNode.containerInfo : null;
          return;
        }
      }
    }
    a.blockedOn = null;
  }
  function Qc(a) {
    if (null !== a.blockedOn) return false;
    var b = Rc(a.topLevelType, a.eventSystemFlags, a.container, a.nativeEvent);
    if (null !== b) {
      var c = Nc(b);
      null !== c && xc(c);
      a.blockedOn = b;
      return false;
    }
    return true;
  }
  function Sc(a, b, c) {
    Qc(a) && c.delete(b);
  }
  function Tc() {
    for (zc = false; 0 < Ac.length; ) {
      var a = Ac[0];
      if (null !== a.blockedOn) {
        a = Nc(a.blockedOn);
        null !== a && wc(a);
        break;
      }
      var b = Rc(a.topLevelType, a.eventSystemFlags, a.container, a.nativeEvent);
      null !== b ? a.blockedOn = b : Ac.shift();
    }
    null !== Bc && Qc(Bc) && (Bc = null);
    null !== Cc && Qc(Cc) && (Cc = null);
    null !== Dc && Qc(Dc) && (Dc = null);
    Ec.forEach(Sc);
    Fc.forEach(Sc);
  }
  function Uc(a, b) {
    a.blockedOn === b && (a.blockedOn = null, zc || (zc = true, r.unstable_scheduleCallback(r.unstable_NormalPriority, Tc)));
  }
  function Vc(a) {
    function b(b2) {
      return Uc(b2, a);
    }
    if (0 < Ac.length) {
      Uc(Ac[0], a);
      for (var c = 1; c < Ac.length; c++) {
        var d = Ac[c];
        d.blockedOn === a && (d.blockedOn = null);
      }
    }
    null !== Bc && Uc(Bc, a);
    null !== Cc && Uc(Cc, a);
    null !== Dc && Uc(Dc, a);
    Ec.forEach(b);
    Fc.forEach(b);
    for (c = 0; c < Gc.length; c++) d = Gc[c], d.blockedOn === a && (d.blockedOn = null);
    for (; 0 < Gc.length && (c = Gc[0], null === c.blockedOn); ) Pc(c), null === c.blockedOn && Gc.shift();
  }
  var Wc = {}, Yc = /* @__PURE__ */ new Map(), Zc = /* @__PURE__ */ new Map(), $c = [
    "abort",
    "abort",
    Xb,
    "animationEnd",
    Yb,
    "animationIteration",
    Zb,
    "animationStart",
    "canplay",
    "canPlay",
    "canplaythrough",
    "canPlayThrough",
    "durationchange",
    "durationChange",
    "emptied",
    "emptied",
    "encrypted",
    "encrypted",
    "ended",
    "ended",
    "error",
    "error",
    "gotpointercapture",
    "gotPointerCapture",
    "load",
    "load",
    "loadeddata",
    "loadedData",
    "loadedmetadata",
    "loadedMetadata",
    "loadstart",
    "loadStart",
    "lostpointercapture",
    "lostPointerCapture",
    "playing",
    "playing",
    "progress",
    "progress",
    "seeking",
    "seeking",
    "stalled",
    "stalled",
    "suspend",
    "suspend",
    "timeupdate",
    "timeUpdate",
    $b,
    "transitionEnd",
    "waiting",
    "waiting"
  ];
  function ad(a, b) {
    for (var c = 0; c < a.length; c += 2) {
      var d = a[c], e = a[c + 1], f = "on" + (e[0].toUpperCase() + e.slice(1));
      f = { phasedRegistrationNames: { bubbled: f, captured: f + "Capture" }, dependencies: [d], eventPriority: b };
      Zc.set(d, b);
      Yc.set(d, f);
      Wc[e] = f;
    }
  }
  ad("blur blur cancel cancel click click close close contextmenu contextMenu copy copy cut cut auxclick auxClick dblclick doubleClick dragend dragEnd dragstart dragStart drop drop focus focus input input invalid invalid keydown keyDown keypress keyPress keyup keyUp mousedown mouseDown mouseup mouseUp paste paste pause pause play play pointercancel pointerCancel pointerdown pointerDown pointerup pointerUp ratechange rateChange reset reset seeked seeked submit submit touchcancel touchCancel touchend touchEnd touchstart touchStart volumechange volumeChange".split(" "), 0);
  ad("drag drag dragenter dragEnter dragexit dragExit dragleave dragLeave dragover dragOver mousemove mouseMove mouseout mouseOut mouseover mouseOver pointermove pointerMove pointerout pointerOut pointerover pointerOver scroll scroll toggle toggle touchmove touchMove wheel wheel".split(" "), 1);
  ad($c, 2);
  for (var bd = "change selectionchange textInput compositionstart compositionend compositionupdate".split(" "), cd = 0; cd < bd.length; cd++) Zc.set(bd[cd], 0);
  var dd = r.unstable_UserBlockingPriority, ed = r.unstable_runWithPriority, fd = true;
  function F(a, b) {
    vc(b, a, false);
  }
  function vc(a, b, c) {
    var d = Zc.get(b);
    switch (void 0 === d ? 2 : d) {
      case 0:
        d = gd.bind(null, b, 1, a);
        break;
      case 1:
        d = hd.bind(null, b, 1, a);
        break;
      default:
        d = id.bind(null, b, 1, a);
    }
    c ? a.addEventListener(b, d, true) : a.addEventListener(b, d, false);
  }
  function gd(a, b, c, d) {
    Ja || Ha();
    var e = id, f = Ja;
    Ja = true;
    try {
      Ga(e, a, b, c, d);
    } finally {
      (Ja = f) || La();
    }
  }
  function hd(a, b, c, d) {
    ed(dd, id.bind(null, a, b, c, d));
  }
  function id(a, b, c, d) {
    if (fd) if (0 < Ac.length && -1 < Hc.indexOf(a)) a = Kc(null, a, b, c, d), Ac.push(a);
    else {
      var e = Rc(a, b, c, d);
      if (null === e) Lc(a, d);
      else if (-1 < Hc.indexOf(a)) a = Kc(e, a, b, c, d), Ac.push(a);
      else if (!Oc(e, a, b, c, d)) {
        Lc(a, d);
        a = rc(a, d, null, b);
        try {
          Ma(sc, a);
        } finally {
          qc(a);
        }
      }
    }
  }
  function Rc(a, b, c, d) {
    c = nc(d);
    c = tc(c);
    if (null !== c) {
      var e = dc(c);
      if (null === e) c = null;
      else {
        var f = e.tag;
        if (13 === f) {
          c = ec(e);
          if (null !== c) return c;
          c = null;
        } else if (3 === f) {
          if (e.stateNode.hydrate) return 3 === e.tag ? e.stateNode.containerInfo : null;
          c = null;
        } else e !== c && (c = null);
      }
    }
    a = rc(a, d, c, b);
    try {
      Ma(sc, a);
    } finally {
      qc(a);
    }
    return null;
  }
  var jd = {
    animationIterationCount: true,
    borderImageOutset: true,
    borderImageSlice: true,
    borderImageWidth: true,
    boxFlex: true,
    boxFlexGroup: true,
    boxOrdinalGroup: true,
    columnCount: true,
    columns: true,
    flex: true,
    flexGrow: true,
    flexPositive: true,
    flexShrink: true,
    flexNegative: true,
    flexOrder: true,
    gridArea: true,
    gridRow: true,
    gridRowEnd: true,
    gridRowSpan: true,
    gridRowStart: true,
    gridColumn: true,
    gridColumnEnd: true,
    gridColumnSpan: true,
    gridColumnStart: true,
    fontWeight: true,
    lineClamp: true,
    lineHeight: true,
    opacity: true,
    order: true,
    orphans: true,
    tabSize: true,
    widows: true,
    zIndex: true,
    zoom: true,
    fillOpacity: true,
    floodOpacity: true,
    stopOpacity: true,
    strokeDasharray: true,
    strokeDashoffset: true,
    strokeMiterlimit: true,
    strokeOpacity: true,
    strokeWidth: true
  }, kd = ["Webkit", "ms", "Moz", "O"];
  Object.keys(jd).forEach(function(a) {
    kd.forEach(function(b) {
      b = b + a.charAt(0).toUpperCase() + a.substring(1);
      jd[b] = jd[a];
    });
  });
  function ld(a, b, c) {
    return null == b || "boolean" === typeof b || "" === b ? "" : c || "number" !== typeof b || 0 === b || jd.hasOwnProperty(a) && jd[a] ? ("" + b).trim() : b + "px";
  }
  function md(a, b) {
    a = a.style;
    for (var c in b) if (b.hasOwnProperty(c)) {
      var d = 0 === c.indexOf("--"), e = ld(c, b[c], d);
      "float" === c && (c = "cssFloat");
      d ? a.setProperty(c, e) : a[c] = e;
    }
  }
  var nd = n({ menuitem: true }, { area: true, base: true, br: true, col: true, embed: true, hr: true, img: true, input: true, keygen: true, link: true, meta: true, param: true, source: true, track: true, wbr: true });
  function od(a, b) {
    if (b) {
      if (nd[a] && (null != b.children || null != b.dangerouslySetInnerHTML)) throw Error(u(137, a, ""));
      if (null != b.dangerouslySetInnerHTML) {
        if (null != b.children) throw Error(u(60));
        if (!("object" === typeof b.dangerouslySetInnerHTML && "__html" in b.dangerouslySetInnerHTML)) throw Error(u(61));
      }
      if (null != b.style && "object" !== typeof b.style) throw Error(u(62, ""));
    }
  }
  function pd(a, b) {
    if (-1 === a.indexOf("-")) return "string" === typeof b.is;
    switch (a) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return false;
      default:
        return true;
    }
  }
  var qd = Mb.html;
  function rd(a, b) {
    a = 9 === a.nodeType || 11 === a.nodeType ? a : a.ownerDocument;
    var c = cc(a);
    b = wa[b];
    for (var d = 0; d < b.length; d++) uc(b[d], a, c);
  }
  function sd() {
  }
  function td(a) {
    a = a || ("undefined" !== typeof document ? document : void 0);
    if ("undefined" === typeof a) return null;
    try {
      return a.activeElement || a.body;
    } catch (b) {
      return a.body;
    }
  }
  function ud(a) {
    for (; a && a.firstChild; ) a = a.firstChild;
    return a;
  }
  function vd(a, b) {
    var c = ud(a);
    a = 0;
    for (var d; c; ) {
      if (3 === c.nodeType) {
        d = a + c.textContent.length;
        if (a <= b && d >= b) return { node: c, offset: b - a };
        a = d;
      }
      a: {
        for (; c; ) {
          if (c.nextSibling) {
            c = c.nextSibling;
            break a;
          }
          c = c.parentNode;
        }
        c = void 0;
      }
      c = ud(c);
    }
  }
  function wd(a, b) {
    return a && b ? a === b ? true : a && 3 === a.nodeType ? false : b && 3 === b.nodeType ? wd(a, b.parentNode) : "contains" in a ? a.contains(b) : a.compareDocumentPosition ? !!(a.compareDocumentPosition(b) & 16) : false : false;
  }
  function xd() {
    for (var a = window, b = td(); b instanceof a.HTMLIFrameElement; ) {
      try {
        var c = "string" === typeof b.contentWindow.location.href;
      } catch (d) {
        c = false;
      }
      if (c) a = b.contentWindow;
      else break;
      b = td(a.document);
    }
    return b;
  }
  function yd(a) {
    var b = a && a.nodeName && a.nodeName.toLowerCase();
    return b && ("input" === b && ("text" === a.type || "search" === a.type || "tel" === a.type || "url" === a.type || "password" === a.type) || "textarea" === b || "true" === a.contentEditable);
  }
  var zd = "$", Ad = "/$", Bd = "$?", Cd = "$!", Dd = null, Ed = null;
  function Fd(a, b) {
    switch (a) {
      case "button":
      case "input":
      case "select":
      case "textarea":
        return !!b.autoFocus;
    }
    return false;
  }
  function Gd(a, b) {
    return "textarea" === a || "option" === a || "noscript" === a || "string" === typeof b.children || "number" === typeof b.children || "object" === typeof b.dangerouslySetInnerHTML && null !== b.dangerouslySetInnerHTML && null != b.dangerouslySetInnerHTML.__html;
  }
  var Hd = "function" === typeof setTimeout ? setTimeout : void 0, Id = "function" === typeof clearTimeout ? clearTimeout : void 0;
  function Jd(a) {
    for (; null != a; a = a.nextSibling) {
      var b = a.nodeType;
      if (1 === b || 3 === b) break;
    }
    return a;
  }
  function Kd(a) {
    a = a.previousSibling;
    for (var b = 0; a; ) {
      if (8 === a.nodeType) {
        var c = a.data;
        if (c === zd || c === Cd || c === Bd) {
          if (0 === b) return a;
          b--;
        } else c === Ad && b++;
      }
      a = a.previousSibling;
    }
    return null;
  }
  var Ld = Math.random().toString(36).slice(2), Md = "__reactInternalInstance$" + Ld, Nd = "__reactEventHandlers$" + Ld, Od = "__reactContainere$" + Ld;
  function tc(a) {
    var b = a[Md];
    if (b) return b;
    for (var c = a.parentNode; c; ) {
      if (b = c[Od] || c[Md]) {
        c = b.alternate;
        if (null !== b.child || null !== c && null !== c.child) for (a = Kd(a); null !== a; ) {
          if (c = a[Md]) return c;
          a = Kd(a);
        }
        return b;
      }
      a = c;
      c = a.parentNode;
    }
    return null;
  }
  function Nc(a) {
    a = a[Md] || a[Od];
    return !a || 5 !== a.tag && 6 !== a.tag && 13 !== a.tag && 3 !== a.tag ? null : a;
  }
  function Pd(a) {
    if (5 === a.tag || 6 === a.tag) return a.stateNode;
    throw Error(u(33));
  }
  function Qd(a) {
    return a[Nd] || null;
  }
  function Rd(a) {
    do
      a = a.return;
    while (a && 5 !== a.tag);
    return a ? a : null;
  }
  function Sd(a, b) {
    var c = a.stateNode;
    if (!c) return null;
    var d = la(c);
    if (!d) return null;
    c = d[b];
    a: switch (b) {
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
        (d = !d.disabled) || (a = a.type, d = !("button" === a || "input" === a || "select" === a || "textarea" === a));
        a = !d;
        break a;
      default:
        a = false;
    }
    if (a) return null;
    if (c && "function" !== typeof c) throw Error(u(
      231,
      b,
      typeof c
    ));
    return c;
  }
  function Td(a, b, c) {
    if (b = Sd(a, c.dispatchConfig.phasedRegistrationNames[b])) c._dispatchListeners = ic(c._dispatchListeners, b), c._dispatchInstances = ic(c._dispatchInstances, a);
  }
  function Ud(a) {
    if (a && a.dispatchConfig.phasedRegistrationNames) {
      for (var b = a._targetInst, c = []; b; ) c.push(b), b = Rd(b);
      for (b = c.length; 0 < b--; ) Td(c[b], "captured", a);
      for (b = 0; b < c.length; b++) Td(c[b], "bubbled", a);
    }
  }
  function Vd(a, b, c) {
    a && c && c.dispatchConfig.registrationName && (b = Sd(a, c.dispatchConfig.registrationName)) && (c._dispatchListeners = ic(c._dispatchListeners, b), c._dispatchInstances = ic(c._dispatchInstances, a));
  }
  function Wd(a) {
    a && a.dispatchConfig.registrationName && Vd(a._targetInst, null, a);
  }
  function Xd(a) {
    jc(a, Ud);
  }
  var Yd = null, Zd = null, $d = null;
  function ae() {
    if ($d) return $d;
    var a, b = Zd, c = b.length, d, e = "value" in Yd ? Yd.value : Yd.textContent, f = e.length;
    for (a = 0; a < c && b[a] === e[a]; a++) ;
    var g = c - a;
    for (d = 1; d <= g && b[c - d] === e[f - d]; d++) ;
    return $d = e.slice(a, 1 < d ? 1 - d : void 0);
  }
  function be() {
    return true;
  }
  function ce() {
    return false;
  }
  function G(a, b, c, d) {
    this.dispatchConfig = a;
    this._targetInst = b;
    this.nativeEvent = c;
    a = this.constructor.Interface;
    for (var e in a) a.hasOwnProperty(e) && ((b = a[e]) ? this[e] = b(c) : "target" === e ? this.target = d : this[e] = c[e]);
    this.isDefaultPrevented = (null != c.defaultPrevented ? c.defaultPrevented : false === c.returnValue) ? be : ce;
    this.isPropagationStopped = ce;
    return this;
  }
  n(G.prototype, { preventDefault: function() {
    this.defaultPrevented = true;
    var a = this.nativeEvent;
    a && (a.preventDefault ? a.preventDefault() : "unknown" !== typeof a.returnValue && (a.returnValue = false), this.isDefaultPrevented = be);
  }, stopPropagation: function() {
    var a = this.nativeEvent;
    a && (a.stopPropagation ? a.stopPropagation() : "unknown" !== typeof a.cancelBubble && (a.cancelBubble = true), this.isPropagationStopped = be);
  }, persist: function() {
    this.isPersistent = be;
  }, isPersistent: ce, destructor: function() {
    var a = this.constructor.Interface, b;
    for (b in a) this[b] = null;
    this.nativeEvent = this._targetInst = this.dispatchConfig = null;
    this.isPropagationStopped = this.isDefaultPrevented = ce;
    this._dispatchInstances = this._dispatchListeners = null;
  } });
  G.Interface = { type: null, target: null, currentTarget: function() {
    return null;
  }, eventPhase: null, bubbles: null, cancelable: null, timeStamp: function(a) {
    return a.timeStamp || Date.now();
  }, defaultPrevented: null, isTrusted: null };
  G.extend = function(a) {
    function b() {
    }
    function c() {
      return d.apply(this, arguments);
    }
    var d = this;
    b.prototype = d.prototype;
    var e = new b();
    n(e, c.prototype);
    c.prototype = e;
    c.prototype.constructor = c;
    c.Interface = n({}, d.Interface, a);
    c.extend = d.extend;
    de(c);
    return c;
  };
  de(G);
  function ee(a, b, c, d) {
    if (this.eventPool.length) {
      var e = this.eventPool.pop();
      this.call(e, a, b, c, d);
      return e;
    }
    return new this(a, b, c, d);
  }
  function fe(a) {
    if (!(a instanceof this)) throw Error(u(279));
    a.destructor();
    10 > this.eventPool.length && this.eventPool.push(a);
  }
  function de(a) {
    a.eventPool = [];
    a.getPooled = ee;
    a.release = fe;
  }
  var ge = G.extend({ data: null }), he = G.extend({ data: null }), ie = [9, 13, 27, 32], je = ya && "CompositionEvent" in window, ke = null;
  ya && "documentMode" in document && (ke = document.documentMode);
  var le = ya && "TextEvent" in window && !ke, me = ya && (!je || ke && 8 < ke && 11 >= ke), ne = String.fromCharCode(32), oe = { beforeInput: { phasedRegistrationNames: { bubbled: "onBeforeInput", captured: "onBeforeInputCapture" }, dependencies: ["compositionend", "keypress", "textInput", "paste"] }, compositionEnd: { phasedRegistrationNames: { bubbled: "onCompositionEnd", captured: "onCompositionEndCapture" }, dependencies: "blur compositionend keydown keypress keyup mousedown".split(" ") }, compositionStart: { phasedRegistrationNames: {
    bubbled: "onCompositionStart",
    captured: "onCompositionStartCapture"
  }, dependencies: "blur compositionstart keydown keypress keyup mousedown".split(" ") }, compositionUpdate: { phasedRegistrationNames: { bubbled: "onCompositionUpdate", captured: "onCompositionUpdateCapture" }, dependencies: "blur compositionupdate keydown keypress keyup mousedown".split(" ") } }, pe = false;
  function qe(a, b) {
    switch (a) {
      case "keyup":
        return -1 !== ie.indexOf(b.keyCode);
      case "keydown":
        return 229 !== b.keyCode;
      case "keypress":
      case "mousedown":
      case "blur":
        return true;
      default:
        return false;
    }
  }
  function re(a) {
    a = a.detail;
    return "object" === typeof a && "data" in a ? a.data : null;
  }
  var se = false;
  function te(a, b) {
    switch (a) {
      case "compositionend":
        return re(b);
      case "keypress":
        if (32 !== b.which) return null;
        pe = true;
        return ne;
      case "textInput":
        return a = b.data, a === ne && pe ? null : a;
      default:
        return null;
    }
  }
  function ue(a, b) {
    if (se) return "compositionend" === a || !je && qe(a, b) ? (a = ae(), $d = Zd = Yd = null, se = false, a) : null;
    switch (a) {
      case "paste":
        return null;
      case "keypress":
        if (!(b.ctrlKey || b.altKey || b.metaKey) || b.ctrlKey && b.altKey) {
          if (b.char && 1 < b.char.length) return b.char;
          if (b.which) return String.fromCharCode(b.which);
        }
        return null;
      case "compositionend":
        return me && "ko" !== b.locale ? null : b.data;
      default:
        return null;
    }
  }
  var ve = { eventTypes: oe, extractEvents: function(a, b, c, d) {
    var e;
    if (je) b: {
      switch (a) {
        case "compositionstart":
          var f = oe.compositionStart;
          break b;
        case "compositionend":
          f = oe.compositionEnd;
          break b;
        case "compositionupdate":
          f = oe.compositionUpdate;
          break b;
      }
      f = void 0;
    }
    else se ? qe(a, c) && (f = oe.compositionEnd) : "keydown" === a && 229 === c.keyCode && (f = oe.compositionStart);
    f ? (me && "ko" !== c.locale && (se || f !== oe.compositionStart ? f === oe.compositionEnd && se && (e = ae()) : (Yd = d, Zd = "value" in Yd ? Yd.value : Yd.textContent, se = true)), f = ge.getPooled(
      f,
      b,
      c,
      d
    ), e ? f.data = e : (e = re(c), null !== e && (f.data = e)), Xd(f), e = f) : e = null;
    (a = le ? te(a, c) : ue(a, c)) ? (b = he.getPooled(oe.beforeInput, b, c, d), b.data = a, Xd(b)) : b = null;
    return null === e ? b : null === b ? e : [e, b];
  } }, we = { color: true, date: true, datetime: true, "datetime-local": true, email: true, month: true, number: true, password: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true };
  function xe(a) {
    var b = a && a.nodeName && a.nodeName.toLowerCase();
    return "input" === b ? !!we[a.type] : "textarea" === b ? true : false;
  }
  var ye = { change: { phasedRegistrationNames: { bubbled: "onChange", captured: "onChangeCapture" }, dependencies: "blur change click focus input keydown keyup selectionchange".split(" ") } };
  function ze(a, b, c) {
    a = G.getPooled(ye.change, a, b, c);
    a.type = "change";
    Da(c);
    Xd(a);
    return a;
  }
  var Ae = null, Be = null;
  function Ce(a) {
    mc(a);
  }
  function De(a) {
    var b = Pd(a);
    if (yb(b)) return a;
  }
  function Ee(a, b) {
    if ("change" === a) return b;
  }
  var Fe = false;
  ya && (Fe = oc("input") && (!document.documentMode || 9 < document.documentMode));
  function Ge() {
    Ae && (Ae.detachEvent("onpropertychange", He), Be = Ae = null);
  }
  function He(a) {
    if ("value" === a.propertyName && De(Be)) if (a = ze(Be, a, nc(a)), Ja) mc(a);
    else {
      Ja = true;
      try {
        Fa(Ce, a);
      } finally {
        Ja = false, La();
      }
    }
  }
  function Ie(a, b, c) {
    "focus" === a ? (Ge(), Ae = b, Be = c, Ae.attachEvent("onpropertychange", He)) : "blur" === a && Ge();
  }
  function Je(a) {
    if ("selectionchange" === a || "keyup" === a || "keydown" === a) return De(Be);
  }
  function Ke(a, b) {
    if ("click" === a) return De(b);
  }
  function Le(a, b) {
    if ("input" === a || "change" === a) return De(b);
  }
  var Me = { eventTypes: ye, _isInputEventSupported: Fe, extractEvents: function(a, b, c, d) {
    var e = b ? Pd(b) : window, f = e.nodeName && e.nodeName.toLowerCase();
    if ("select" === f || "input" === f && "file" === e.type) var g = Ee;
    else if (xe(e)) if (Fe) g = Le;
    else {
      g = Je;
      var h = Ie;
    }
    else (f = e.nodeName) && "input" === f.toLowerCase() && ("checkbox" === e.type || "radio" === e.type) && (g = Ke);
    if (g && (g = g(a, b))) return ze(g, c, d);
    h && h(a, e, b);
    "blur" === a && (a = e._wrapperState) && a.controlled && "number" === e.type && Db(e, "number", e.value);
  } }, Ne = G.extend({ view: null, detail: null }), Oe = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function Pe(a) {
    var b = this.nativeEvent;
    return b.getModifierState ? b.getModifierState(a) : (a = Oe[a]) ? !!b[a] : false;
  }
  function Qe() {
    return Pe;
  }
  var Re = 0, Se = 0, Te = false, Ue = false, Ve = Ne.extend({ screenX: null, screenY: null, clientX: null, clientY: null, pageX: null, pageY: null, ctrlKey: null, shiftKey: null, altKey: null, metaKey: null, getModifierState: Qe, button: null, buttons: null, relatedTarget: function(a) {
    return a.relatedTarget || (a.fromElement === a.srcElement ? a.toElement : a.fromElement);
  }, movementX: function(a) {
    if ("movementX" in a) return a.movementX;
    var b = Re;
    Re = a.screenX;
    return Te ? "mousemove" === a.type ? a.screenX - b : 0 : (Te = true, 0);
  }, movementY: function(a) {
    if ("movementY" in a) return a.movementY;
    var b = Se;
    Se = a.screenY;
    return Ue ? "mousemove" === a.type ? a.screenY - b : 0 : (Ue = true, 0);
  } }), We = Ve.extend({ pointerId: null, width: null, height: null, pressure: null, tangentialPressure: null, tiltX: null, tiltY: null, twist: null, pointerType: null, isPrimary: null }), Xe = { mouseEnter: { registrationName: "onMouseEnter", dependencies: ["mouseout", "mouseover"] }, mouseLeave: { registrationName: "onMouseLeave", dependencies: ["mouseout", "mouseover"] }, pointerEnter: { registrationName: "onPointerEnter", dependencies: ["pointerout", "pointerover"] }, pointerLeave: {
    registrationName: "onPointerLeave",
    dependencies: ["pointerout", "pointerover"]
  } }, Ye = { eventTypes: Xe, extractEvents: function(a, b, c, d, e) {
    var f = "mouseover" === a || "pointerover" === a, g = "mouseout" === a || "pointerout" === a;
    if (f && 0 === (e & 32) && (c.relatedTarget || c.fromElement) || !g && !f) return null;
    f = d.window === d ? d : (f = d.ownerDocument) ? f.defaultView || f.parentWindow : window;
    if (g) {
      if (g = b, b = (b = c.relatedTarget || c.toElement) ? tc(b) : null, null !== b) {
        var h = dc(b);
        if (b !== h || 5 !== b.tag && 6 !== b.tag) b = null;
      }
    } else g = null;
    if (g === b) return null;
    if ("mouseout" === a || "mouseover" === a) {
      var k = Ve;
      var l = Xe.mouseLeave;
      var m = Xe.mouseEnter;
      var p = "mouse";
    } else if ("pointerout" === a || "pointerover" === a) k = We, l = Xe.pointerLeave, m = Xe.pointerEnter, p = "pointer";
    a = null == g ? f : Pd(g);
    f = null == b ? f : Pd(b);
    l = k.getPooled(l, g, c, d);
    l.type = p + "leave";
    l.target = a;
    l.relatedTarget = f;
    c = k.getPooled(m, b, c, d);
    c.type = p + "enter";
    c.target = f;
    c.relatedTarget = a;
    d = g;
    p = b;
    if (d && p) a: {
      k = d;
      m = p;
      g = 0;
      for (a = k; a; a = Rd(a)) g++;
      a = 0;
      for (b = m; b; b = Rd(b)) a++;
      for (; 0 < g - a; ) k = Rd(k), g--;
      for (; 0 < a - g; ) m = Rd(m), a--;
      for (; g--; ) {
        if (k === m || k === m.alternate) break a;
        k = Rd(k);
        m = Rd(m);
      }
      k = null;
    }
    else k = null;
    m = k;
    for (k = []; d && d !== m; ) {
      g = d.alternate;
      if (null !== g && g === m) break;
      k.push(d);
      d = Rd(d);
    }
    for (d = []; p && p !== m; ) {
      g = p.alternate;
      if (null !== g && g === m) break;
      d.push(p);
      p = Rd(p);
    }
    for (p = 0; p < k.length; p++) Vd(k[p], "bubbled", l);
    for (p = d.length; 0 < p--; ) Vd(d[p], "captured", c);
    return 0 === (e & 64) ? [l] : [l, c];
  } };
  function Ze(a, b) {
    return a === b && (0 !== a || 1 / a === 1 / b) || a !== a && b !== b;
  }
  var $e = "function" === typeof Object.is ? Object.is : Ze, af = Object.prototype.hasOwnProperty;
  function bf(a, b) {
    if ($e(a, b)) return true;
    if ("object" !== typeof a || null === a || "object" !== typeof b || null === b) return false;
    var c = Object.keys(a), d = Object.keys(b);
    if (c.length !== d.length) return false;
    for (d = 0; d < c.length; d++) if (!af.call(b, c[d]) || !$e(a[c[d]], b[c[d]])) return false;
    return true;
  }
  var cf = ya && "documentMode" in document && 11 >= document.documentMode, df = { select: { phasedRegistrationNames: { bubbled: "onSelect", captured: "onSelectCapture" }, dependencies: "blur contextmenu dragend focus keydown keyup mousedown mouseup selectionchange".split(" ") } }, ef = null, ff = null, gf = null, hf = false;
  function jf(a, b) {
    var c = b.window === b ? b.document : 9 === b.nodeType ? b : b.ownerDocument;
    if (hf || null == ef || ef !== td(c)) return null;
    c = ef;
    "selectionStart" in c && yd(c) ? c = { start: c.selectionStart, end: c.selectionEnd } : (c = (c.ownerDocument && c.ownerDocument.defaultView || window).getSelection(), c = { anchorNode: c.anchorNode, anchorOffset: c.anchorOffset, focusNode: c.focusNode, focusOffset: c.focusOffset });
    return gf && bf(gf, c) ? null : (gf = c, a = G.getPooled(df.select, ff, a, b), a.type = "select", a.target = ef, Xd(a), a);
  }
  var kf = { eventTypes: df, extractEvents: function(a, b, c, d, e, f) {
    e = f || (d.window === d ? d.document : 9 === d.nodeType ? d : d.ownerDocument);
    if (!(f = !e)) {
      a: {
        e = cc(e);
        f = wa.onSelect;
        for (var g = 0; g < f.length; g++) if (!e.has(f[g])) {
          e = false;
          break a;
        }
        e = true;
      }
      f = !e;
    }
    if (f) return null;
    e = b ? Pd(b) : window;
    switch (a) {
      case "focus":
        if (xe(e) || "true" === e.contentEditable) ef = e, ff = b, gf = null;
        break;
      case "blur":
        gf = ff = ef = null;
        break;
      case "mousedown":
        hf = true;
        break;
      case "contextmenu":
      case "mouseup":
      case "dragend":
        return hf = false, jf(c, d);
      case "selectionchange":
        if (cf) break;
      case "keydown":
      case "keyup":
        return jf(c, d);
    }
    return null;
  } }, lf = G.extend({ animationName: null, elapsedTime: null, pseudoElement: null }), mf = G.extend({ clipboardData: function(a) {
    return "clipboardData" in a ? a.clipboardData : window.clipboardData;
  } }), nf = Ne.extend({ relatedTarget: null });
  function of(a) {
    var b = a.keyCode;
    "charCode" in a ? (a = a.charCode, 0 === a && 13 === b && (a = 13)) : a = b;
    10 === a && (a = 13);
    return 32 <= a || 13 === a ? a : 0;
  }
  var pf = { Esc: "Escape", Spacebar: " ", Left: "ArrowLeft", Up: "ArrowUp", Right: "ArrowRight", Down: "ArrowDown", Del: "Delete", Win: "OS", Menu: "ContextMenu", Apps: "ContextMenu", Scroll: "ScrollLock", MozPrintableKey: "Unidentified" }, qf = {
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
  }, rf = Ne.extend({ key: function(a) {
    if (a.key) {
      var b = pf[a.key] || a.key;
      if ("Unidentified" !== b) return b;
    }
    return "keypress" === a.type ? (a = of(a), 13 === a ? "Enter" : String.fromCharCode(a)) : "keydown" === a.type || "keyup" === a.type ? qf[a.keyCode] || "Unidentified" : "";
  }, location: null, ctrlKey: null, shiftKey: null, altKey: null, metaKey: null, repeat: null, locale: null, getModifierState: Qe, charCode: function(a) {
    return "keypress" === a.type ? of(a) : 0;
  }, keyCode: function(a) {
    return "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
  }, which: function(a) {
    return "keypress" === a.type ? of(a) : "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
  } }), sf = Ve.extend({ dataTransfer: null }), tf = Ne.extend({ touches: null, targetTouches: null, changedTouches: null, altKey: null, metaKey: null, ctrlKey: null, shiftKey: null, getModifierState: Qe }), uf = G.extend({ propertyName: null, elapsedTime: null, pseudoElement: null }), vf = Ve.extend({ deltaX: function(a) {
    return "deltaX" in a ? a.deltaX : "wheelDeltaX" in a ? -a.wheelDeltaX : 0;
  }, deltaY: function(a) {
    return "deltaY" in a ? a.deltaY : "wheelDeltaY" in a ? -a.wheelDeltaY : "wheelDelta" in a ? -a.wheelDelta : 0;
  }, deltaZ: null, deltaMode: null }), wf = { eventTypes: Wc, extractEvents: function(a, b, c, d) {
    var e = Yc.get(a);
    if (!e) return null;
    switch (a) {
      case "keypress":
        if (0 === of(c)) return null;
      case "keydown":
      case "keyup":
        a = rf;
        break;
      case "blur":
      case "focus":
        a = nf;
        break;
      case "click":
        if (2 === c.button) return null;
      case "auxclick":
      case "dblclick":
      case "mousedown":
      case "mousemove":
      case "mouseup":
      case "mouseout":
      case "mouseover":
      case "contextmenu":
        a = Ve;
        break;
      case "drag":
      case "dragend":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "dragstart":
      case "drop":
        a = sf;
        break;
      case "touchcancel":
      case "touchend":
      case "touchmove":
      case "touchstart":
        a = tf;
        break;
      case Xb:
      case Yb:
      case Zb:
        a = lf;
        break;
      case $b:
        a = uf;
        break;
      case "scroll":
        a = Ne;
        break;
      case "wheel":
        a = vf;
        break;
      case "copy":
      case "cut":
      case "paste":
        a = mf;
        break;
      case "gotpointercapture":
      case "lostpointercapture":
      case "pointercancel":
      case "pointerdown":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "pointerup":
        a = We;
        break;
      default:
        a = G;
    }
    b = a.getPooled(e, b, c, d);
    Xd(b);
    return b;
  } };
  if (pa) throw Error(u(101));
  pa = Array.prototype.slice.call("ResponderEventPlugin SimpleEventPlugin EnterLeaveEventPlugin ChangeEventPlugin SelectEventPlugin BeforeInputEventPlugin".split(" "));
  ra();
  var xf = Nc;
  la = Qd;
  ma = xf;
  na = Pd;
  xa({ SimpleEventPlugin: wf, EnterLeaveEventPlugin: Ye, ChangeEventPlugin: Me, SelectEventPlugin: kf, BeforeInputEventPlugin: ve });
  var yf = [], zf = -1;
  function H(a) {
    0 > zf || (a.current = yf[zf], yf[zf] = null, zf--);
  }
  function I(a, b) {
    zf++;
    yf[zf] = a.current;
    a.current = b;
  }
  var Af = {}, J = { current: Af }, K = { current: false }, Bf = Af;
  function Cf(a, b) {
    var c = a.type.contextTypes;
    if (!c) return Af;
    var d = a.stateNode;
    if (d && d.__reactInternalMemoizedUnmaskedChildContext === b) return d.__reactInternalMemoizedMaskedChildContext;
    var e = {}, f;
    for (f in c) e[f] = b[f];
    d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = b, a.__reactInternalMemoizedMaskedChildContext = e);
    return e;
  }
  function L(a) {
    a = a.childContextTypes;
    return null !== a && void 0 !== a;
  }
  function Df() {
    H(K);
    H(J);
  }
  function Ef(a, b, c) {
    if (J.current !== Af) throw Error(u(168));
    I(J, b);
    I(K, c);
  }
  function Ff(a, b, c) {
    var d = a.stateNode;
    a = b.childContextTypes;
    if ("function" !== typeof d.getChildContext) return c;
    d = d.getChildContext();
    for (var e in d) if (!(e in a)) throw Error(u(108, pb(b) || "Unknown", e));
    return n({}, c, {}, d);
  }
  function Gf(a) {
    a = (a = a.stateNode) && a.__reactInternalMemoizedMergedChildContext || Af;
    Bf = J.current;
    I(J, a);
    I(K, K.current);
    return true;
  }
  function Hf(a, b, c) {
    var d = a.stateNode;
    if (!d) throw Error(u(169));
    c ? (a = Ff(a, b, Bf), d.__reactInternalMemoizedMergedChildContext = a, H(K), H(J), I(J, a)) : H(K);
    I(K, c);
  }
  var If = r.unstable_runWithPriority, Jf = r.unstable_scheduleCallback, Kf = r.unstable_cancelCallback, Lf = r.unstable_requestPaint, Mf = r.unstable_now, Nf = r.unstable_getCurrentPriorityLevel, Of = r.unstable_ImmediatePriority, Pf = r.unstable_UserBlockingPriority, Qf = r.unstable_NormalPriority, Rf = r.unstable_LowPriority, Sf = r.unstable_IdlePriority, Tf = {}, Uf = r.unstable_shouldYield, Vf = void 0 !== Lf ? Lf : function() {
  }, Wf = null, Xf = null, Yf = false, Zf = Mf(), $f = 1e4 > Zf ? Mf : function() {
    return Mf() - Zf;
  };
  function ag() {
    switch (Nf()) {
      case Of:
        return 99;
      case Pf:
        return 98;
      case Qf:
        return 97;
      case Rf:
        return 96;
      case Sf:
        return 95;
      default:
        throw Error(u(332));
    }
  }
  function bg(a) {
    switch (a) {
      case 99:
        return Of;
      case 98:
        return Pf;
      case 97:
        return Qf;
      case 96:
        return Rf;
      case 95:
        return Sf;
      default:
        throw Error(u(332));
    }
  }
  function cg(a, b) {
    a = bg(a);
    return If(a, b);
  }
  function dg(a, b, c) {
    a = bg(a);
    return Jf(a, b, c);
  }
  function eg(a) {
    null === Wf ? (Wf = [a], Xf = Jf(Of, fg)) : Wf.push(a);
    return Tf;
  }
  function gg() {
    if (null !== Xf) {
      var a = Xf;
      Xf = null;
      Kf(a);
    }
    fg();
  }
  function fg() {
    if (!Yf && null !== Wf) {
      Yf = true;
      var a = 0;
      try {
        var b = Wf;
        cg(99, function() {
          for (; a < b.length; a++) {
            var c = b[a];
            do
              c = c(true);
            while (null !== c);
          }
        });
        Wf = null;
      } catch (c) {
        throw null !== Wf && (Wf = Wf.slice(a + 1)), Jf(Of, gg), c;
      } finally {
        Yf = false;
      }
    }
  }
  function hg(a, b, c) {
    c /= 10;
    return 1073741821 - (((1073741821 - a + b / 10) / c | 0) + 1) * c;
  }
  function ig(a, b) {
    if (a && a.defaultProps) {
      b = n({}, b);
      a = a.defaultProps;
      for (var c in a) void 0 === b[c] && (b[c] = a[c]);
    }
    return b;
  }
  var jg = { current: null }, kg = null, lg = null, mg = null;
  function ng() {
    mg = lg = kg = null;
  }
  function og(a) {
    var b = jg.current;
    H(jg);
    a.type._context._currentValue = b;
  }
  function pg(a, b) {
    for (; null !== a; ) {
      var c = a.alternate;
      if (a.childExpirationTime < b) a.childExpirationTime = b, null !== c && c.childExpirationTime < b && (c.childExpirationTime = b);
      else if (null !== c && c.childExpirationTime < b) c.childExpirationTime = b;
      else break;
      a = a.return;
    }
  }
  function qg(a, b) {
    kg = a;
    mg = lg = null;
    a = a.dependencies;
    null !== a && null !== a.firstContext && (a.expirationTime >= b && (rg = true), a.firstContext = null);
  }
  function sg(a, b) {
    if (mg !== a && false !== b && 0 !== b) {
      if ("number" !== typeof b || 1073741823 === b) mg = a, b = 1073741823;
      b = { context: a, observedBits: b, next: null };
      if (null === lg) {
        if (null === kg) throw Error(u(308));
        lg = b;
        kg.dependencies = { expirationTime: 0, firstContext: b, responders: null };
      } else lg = lg.next = b;
    }
    return a._currentValue;
  }
  var tg = false;
  function ug(a) {
    a.updateQueue = { baseState: a.memoizedState, baseQueue: null, shared: { pending: null }, effects: null };
  }
  function vg(a, b) {
    a = a.updateQueue;
    b.updateQueue === a && (b.updateQueue = { baseState: a.baseState, baseQueue: a.baseQueue, shared: a.shared, effects: a.effects });
  }
  function wg(a, b) {
    a = { expirationTime: a, suspenseConfig: b, tag: 0, payload: null, callback: null, next: null };
    return a.next = a;
  }
  function xg(a, b) {
    a = a.updateQueue;
    if (null !== a) {
      a = a.shared;
      var c = a.pending;
      null === c ? b.next = b : (b.next = c.next, c.next = b);
      a.pending = b;
    }
  }
  function yg(a, b) {
    var c = a.alternate;
    null !== c && vg(c, a);
    a = a.updateQueue;
    c = a.baseQueue;
    null === c ? (a.baseQueue = b.next = b, b.next = b) : (b.next = c.next, c.next = b);
  }
  function zg(a, b, c, d) {
    var e = a.updateQueue;
    tg = false;
    var f = e.baseQueue, g = e.shared.pending;
    if (null !== g) {
      if (null !== f) {
        var h = f.next;
        f.next = g.next;
        g.next = h;
      }
      f = g;
      e.shared.pending = null;
      h = a.alternate;
      null !== h && (h = h.updateQueue, null !== h && (h.baseQueue = g));
    }
    if (null !== f) {
      h = f.next;
      var k = e.baseState, l = 0, m = null, p = null, x = null;
      if (null !== h) {
        var z = h;
        do {
          g = z.expirationTime;
          if (g < d) {
            var ca = { expirationTime: z.expirationTime, suspenseConfig: z.suspenseConfig, tag: z.tag, payload: z.payload, callback: z.callback, next: null };
            null === x ? (p = x = ca, m = k) : x = x.next = ca;
            g > l && (l = g);
          } else {
            null !== x && (x = x.next = { expirationTime: 1073741823, suspenseConfig: z.suspenseConfig, tag: z.tag, payload: z.payload, callback: z.callback, next: null });
            Ag(g, z.suspenseConfig);
            a: {
              var D = a, t = z;
              g = b;
              ca = c;
              switch (t.tag) {
                case 1:
                  D = t.payload;
                  if ("function" === typeof D) {
                    k = D.call(ca, k, g);
                    break a;
                  }
                  k = D;
                  break a;
                case 3:
                  D.effectTag = D.effectTag & -4097 | 64;
                case 0:
                  D = t.payload;
                  g = "function" === typeof D ? D.call(ca, k, g) : D;
                  if (null === g || void 0 === g) break a;
                  k = n({}, k, g);
                  break a;
                case 2:
                  tg = true;
              }
            }
            null !== z.callback && (a.effectTag |= 32, g = e.effects, null === g ? e.effects = [z] : g.push(z));
          }
          z = z.next;
          if (null === z || z === h) if (g = e.shared.pending, null === g) break;
          else z = f.next = g.next, g.next = h, e.baseQueue = f = g, e.shared.pending = null;
        } while (1);
      }
      null === x ? m = k : x.next = p;
      e.baseState = m;
      e.baseQueue = x;
      Bg(l);
      a.expirationTime = l;
      a.memoizedState = k;
    }
  }
  function Cg(a, b, c) {
    a = b.effects;
    b.effects = null;
    if (null !== a) for (b = 0; b < a.length; b++) {
      var d = a[b], e = d.callback;
      if (null !== e) {
        d.callback = null;
        d = e;
        e = c;
        if ("function" !== typeof d) throw Error(u(191, d));
        d.call(e);
      }
    }
  }
  var Dg = Wa.ReactCurrentBatchConfig, Eg = new aa.Component().refs;
  function Fg(a, b, c, d) {
    b = a.memoizedState;
    c = c(d, b);
    c = null === c || void 0 === c ? b : n({}, b, c);
    a.memoizedState = c;
    0 === a.expirationTime && (a.updateQueue.baseState = c);
  }
  var Jg = { isMounted: function(a) {
    return (a = a._reactInternalFiber) ? dc(a) === a : false;
  }, enqueueSetState: function(a, b, c) {
    a = a._reactInternalFiber;
    var d = Gg(), e = Dg.suspense;
    d = Hg(d, a, e);
    e = wg(d, e);
    e.payload = b;
    void 0 !== c && null !== c && (e.callback = c);
    xg(a, e);
    Ig(a, d);
  }, enqueueReplaceState: function(a, b, c) {
    a = a._reactInternalFiber;
    var d = Gg(), e = Dg.suspense;
    d = Hg(d, a, e);
    e = wg(d, e);
    e.tag = 1;
    e.payload = b;
    void 0 !== c && null !== c && (e.callback = c);
    xg(a, e);
    Ig(a, d);
  }, enqueueForceUpdate: function(a, b) {
    a = a._reactInternalFiber;
    var c = Gg(), d = Dg.suspense;
    c = Hg(c, a, d);
    d = wg(c, d);
    d.tag = 2;
    void 0 !== b && null !== b && (d.callback = b);
    xg(a, d);
    Ig(a, c);
  } };
  function Kg(a, b, c, d, e, f, g) {
    a = a.stateNode;
    return "function" === typeof a.shouldComponentUpdate ? a.shouldComponentUpdate(d, f, g) : b.prototype && b.prototype.isPureReactComponent ? !bf(c, d) || !bf(e, f) : true;
  }
  function Lg(a, b, c) {
    var d = false, e = Af;
    var f = b.contextType;
    "object" === typeof f && null !== f ? f = sg(f) : (e = L(b) ? Bf : J.current, d = b.contextTypes, f = (d = null !== d && void 0 !== d) ? Cf(a, e) : Af);
    b = new b(c, f);
    a.memoizedState = null !== b.state && void 0 !== b.state ? b.state : null;
    b.updater = Jg;
    a.stateNode = b;
    b._reactInternalFiber = a;
    d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = e, a.__reactInternalMemoizedMaskedChildContext = f);
    return b;
  }
  function Mg(a, b, c, d) {
    a = b.state;
    "function" === typeof b.componentWillReceiveProps && b.componentWillReceiveProps(c, d);
    "function" === typeof b.UNSAFE_componentWillReceiveProps && b.UNSAFE_componentWillReceiveProps(c, d);
    b.state !== a && Jg.enqueueReplaceState(b, b.state, null);
  }
  function Ng(a, b, c, d) {
    var e = a.stateNode;
    e.props = c;
    e.state = a.memoizedState;
    e.refs = Eg;
    ug(a);
    var f = b.contextType;
    "object" === typeof f && null !== f ? e.context = sg(f) : (f = L(b) ? Bf : J.current, e.context = Cf(a, f));
    zg(a, c, e, d);
    e.state = a.memoizedState;
    f = b.getDerivedStateFromProps;
    "function" === typeof f && (Fg(a, b, f, c), e.state = a.memoizedState);
    "function" === typeof b.getDerivedStateFromProps || "function" === typeof e.getSnapshotBeforeUpdate || "function" !== typeof e.UNSAFE_componentWillMount && "function" !== typeof e.componentWillMount || (b = e.state, "function" === typeof e.componentWillMount && e.componentWillMount(), "function" === typeof e.UNSAFE_componentWillMount && e.UNSAFE_componentWillMount(), b !== e.state && Jg.enqueueReplaceState(e, e.state, null), zg(a, c, e, d), e.state = a.memoizedState);
    "function" === typeof e.componentDidMount && (a.effectTag |= 4);
  }
  var Og = Array.isArray;
  function Pg(a, b, c) {
    a = c.ref;
    if (null !== a && "function" !== typeof a && "object" !== typeof a) {
      if (c._owner) {
        c = c._owner;
        if (c) {
          if (1 !== c.tag) throw Error(u(309));
          var d = c.stateNode;
        }
        if (!d) throw Error(u(147, a));
        var e = "" + a;
        if (null !== b && null !== b.ref && "function" === typeof b.ref && b.ref._stringRef === e) return b.ref;
        b = function(a2) {
          var b2 = d.refs;
          b2 === Eg && (b2 = d.refs = {});
          null === a2 ? delete b2[e] : b2[e] = a2;
        };
        b._stringRef = e;
        return b;
      }
      if ("string" !== typeof a) throw Error(u(284));
      if (!c._owner) throw Error(u(290, a));
    }
    return a;
  }
  function Qg(a, b) {
    if ("textarea" !== a.type) throw Error(u(31, "[object Object]" === Object.prototype.toString.call(b) ? "object with keys {" + Object.keys(b).join(", ") + "}" : b, ""));
  }
  function Rg(a) {
    function b(b2, c2) {
      if (a) {
        var d2 = b2.lastEffect;
        null !== d2 ? (d2.nextEffect = c2, b2.lastEffect = c2) : b2.firstEffect = b2.lastEffect = c2;
        c2.nextEffect = null;
        c2.effectTag = 8;
      }
    }
    function c(c2, d2) {
      if (!a) return null;
      for (; null !== d2; ) b(c2, d2), d2 = d2.sibling;
      return null;
    }
    function d(a2, b2) {
      for (a2 = /* @__PURE__ */ new Map(); null !== b2; ) null !== b2.key ? a2.set(b2.key, b2) : a2.set(b2.index, b2), b2 = b2.sibling;
      return a2;
    }
    function e(a2, b2) {
      a2 = Sg(a2, b2);
      a2.index = 0;
      a2.sibling = null;
      return a2;
    }
    function f(b2, c2, d2) {
      b2.index = d2;
      if (!a) return c2;
      d2 = b2.alternate;
      if (null !== d2) return d2 = d2.index, d2 < c2 ? (b2.effectTag = 2, c2) : d2;
      b2.effectTag = 2;
      return c2;
    }
    function g(b2) {
      a && null === b2.alternate && (b2.effectTag = 2);
      return b2;
    }
    function h(a2, b2, c2, d2) {
      if (null === b2 || 6 !== b2.tag) return b2 = Tg(c2, a2.mode, d2), b2.return = a2, b2;
      b2 = e(b2, c2);
      b2.return = a2;
      return b2;
    }
    function k(a2, b2, c2, d2) {
      if (null !== b2 && b2.elementType === c2.type) return d2 = e(b2, c2.props), d2.ref = Pg(a2, b2, c2), d2.return = a2, d2;
      d2 = Ug(c2.type, c2.key, c2.props, null, a2.mode, d2);
      d2.ref = Pg(a2, b2, c2);
      d2.return = a2;
      return d2;
    }
    function l(a2, b2, c2, d2) {
      if (null === b2 || 4 !== b2.tag || b2.stateNode.containerInfo !== c2.containerInfo || b2.stateNode.implementation !== c2.implementation) return b2 = Vg(c2, a2.mode, d2), b2.return = a2, b2;
      b2 = e(b2, c2.children || []);
      b2.return = a2;
      return b2;
    }
    function m(a2, b2, c2, d2, f2) {
      if (null === b2 || 7 !== b2.tag) return b2 = Wg(c2, a2.mode, d2, f2), b2.return = a2, b2;
      b2 = e(b2, c2);
      b2.return = a2;
      return b2;
    }
    function p(a2, b2, c2) {
      if ("string" === typeof b2 || "number" === typeof b2) return b2 = Tg("" + b2, a2.mode, c2), b2.return = a2, b2;
      if ("object" === typeof b2 && null !== b2) {
        switch (b2.$$typeof) {
          case Za:
            return c2 = Ug(b2.type, b2.key, b2.props, null, a2.mode, c2), c2.ref = Pg(a2, null, b2), c2.return = a2, c2;
          case $a:
            return b2 = Vg(b2, a2.mode, c2), b2.return = a2, b2;
        }
        if (Og(b2) || nb(b2)) return b2 = Wg(b2, a2.mode, c2, null), b2.return = a2, b2;
        Qg(a2, b2);
      }
      return null;
    }
    function x(a2, b2, c2, d2) {
      var e2 = null !== b2 ? b2.key : null;
      if ("string" === typeof c2 || "number" === typeof c2) return null !== e2 ? null : h(a2, b2, "" + c2, d2);
      if ("object" === typeof c2 && null !== c2) {
        switch (c2.$$typeof) {
          case Za:
            return c2.key === e2 ? c2.type === ab ? m(a2, b2, c2.props.children, d2, e2) : k(a2, b2, c2, d2) : null;
          case $a:
            return c2.key === e2 ? l(a2, b2, c2, d2) : null;
        }
        if (Og(c2) || nb(c2)) return null !== e2 ? null : m(a2, b2, c2, d2, null);
        Qg(a2, c2);
      }
      return null;
    }
    function z(a2, b2, c2, d2, e2) {
      if ("string" === typeof d2 || "number" === typeof d2) return a2 = a2.get(c2) || null, h(b2, a2, "" + d2, e2);
      if ("object" === typeof d2 && null !== d2) {
        switch (d2.$$typeof) {
          case Za:
            return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, d2.type === ab ? m(b2, a2, d2.props.children, e2, d2.key) : k(b2, a2, d2, e2);
          case $a:
            return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, l(b2, a2, d2, e2);
        }
        if (Og(d2) || nb(d2)) return a2 = a2.get(c2) || null, m(b2, a2, d2, e2, null);
        Qg(b2, d2);
      }
      return null;
    }
    function ca(e2, g2, h2, k2) {
      for (var l2 = null, t = null, m2 = g2, y = g2 = 0, A = null; null !== m2 && y < h2.length; y++) {
        m2.index > y ? (A = m2, m2 = null) : A = m2.sibling;
        var q = x(e2, m2, h2[y], k2);
        if (null === q) {
          null === m2 && (m2 = A);
          break;
        }
        a && m2 && null === q.alternate && b(e2, m2);
        g2 = f(q, g2, y);
        null === t ? l2 = q : t.sibling = q;
        t = q;
        m2 = A;
      }
      if (y === h2.length) return c(e2, m2), l2;
      if (null === m2) {
        for (; y < h2.length; y++) m2 = p(e2, h2[y], k2), null !== m2 && (g2 = f(m2, g2, y), null === t ? l2 = m2 : t.sibling = m2, t = m2);
        return l2;
      }
      for (m2 = d(e2, m2); y < h2.length; y++) A = z(m2, e2, y, h2[y], k2), null !== A && (a && null !== A.alternate && m2.delete(null === A.key ? y : A.key), g2 = f(A, g2, y), null === t ? l2 = A : t.sibling = A, t = A);
      a && m2.forEach(function(a2) {
        return b(e2, a2);
      });
      return l2;
    }
    function D(e2, g2, h2, l2) {
      var k2 = nb(h2);
      if ("function" !== typeof k2) throw Error(u(150));
      h2 = k2.call(h2);
      if (null == h2) throw Error(u(151));
      for (var m2 = k2 = null, t = g2, y = g2 = 0, A = null, q = h2.next(); null !== t && !q.done; y++, q = h2.next()) {
        t.index > y ? (A = t, t = null) : A = t.sibling;
        var D2 = x(e2, t, q.value, l2);
        if (null === D2) {
          null === t && (t = A);
          break;
        }
        a && t && null === D2.alternate && b(e2, t);
        g2 = f(D2, g2, y);
        null === m2 ? k2 = D2 : m2.sibling = D2;
        m2 = D2;
        t = A;
      }
      if (q.done) return c(e2, t), k2;
      if (null === t) {
        for (; !q.done; y++, q = h2.next()) q = p(e2, q.value, l2), null !== q && (g2 = f(q, g2, y), null === m2 ? k2 = q : m2.sibling = q, m2 = q);
        return k2;
      }
      for (t = d(e2, t); !q.done; y++, q = h2.next()) q = z(t, e2, y, q.value, l2), null !== q && (a && null !== q.alternate && t.delete(null === q.key ? y : q.key), g2 = f(q, g2, y), null === m2 ? k2 = q : m2.sibling = q, m2 = q);
      a && t.forEach(function(a2) {
        return b(e2, a2);
      });
      return k2;
    }
    return function(a2, d2, f2, h2) {
      var k2 = "object" === typeof f2 && null !== f2 && f2.type === ab && null === f2.key;
      k2 && (f2 = f2.props.children);
      var l2 = "object" === typeof f2 && null !== f2;
      if (l2) switch (f2.$$typeof) {
        case Za:
          a: {
            l2 = f2.key;
            for (k2 = d2; null !== k2; ) {
              if (k2.key === l2) {
                switch (k2.tag) {
                  case 7:
                    if (f2.type === ab) {
                      c(a2, k2.sibling);
                      d2 = e(k2, f2.props.children);
                      d2.return = a2;
                      a2 = d2;
                      break a;
                    }
                    break;
                  default:
                    if (k2.elementType === f2.type) {
                      c(
                        a2,
                        k2.sibling
                      );
                      d2 = e(k2, f2.props);
                      d2.ref = Pg(a2, k2, f2);
                      d2.return = a2;
                      a2 = d2;
                      break a;
                    }
                }
                c(a2, k2);
                break;
              } else b(a2, k2);
              k2 = k2.sibling;
            }
            f2.type === ab ? (d2 = Wg(f2.props.children, a2.mode, h2, f2.key), d2.return = a2, a2 = d2) : (h2 = Ug(f2.type, f2.key, f2.props, null, a2.mode, h2), h2.ref = Pg(a2, d2, f2), h2.return = a2, a2 = h2);
          }
          return g(a2);
        case $a:
          a: {
            for (k2 = f2.key; null !== d2; ) {
              if (d2.key === k2) if (4 === d2.tag && d2.stateNode.containerInfo === f2.containerInfo && d2.stateNode.implementation === f2.implementation) {
                c(a2, d2.sibling);
                d2 = e(d2, f2.children || []);
                d2.return = a2;
                a2 = d2;
                break a;
              } else {
                c(a2, d2);
                break;
              }
              else b(a2, d2);
              d2 = d2.sibling;
            }
            d2 = Vg(f2, a2.mode, h2);
            d2.return = a2;
            a2 = d2;
          }
          return g(a2);
      }
      if ("string" === typeof f2 || "number" === typeof f2) return f2 = "" + f2, null !== d2 && 6 === d2.tag ? (c(a2, d2.sibling), d2 = e(d2, f2), d2.return = a2, a2 = d2) : (c(a2, d2), d2 = Tg(f2, a2.mode, h2), d2.return = a2, a2 = d2), g(a2);
      if (Og(f2)) return ca(a2, d2, f2, h2);
      if (nb(f2)) return D(a2, d2, f2, h2);
      l2 && Qg(a2, f2);
      if ("undefined" === typeof f2 && !k2) switch (a2.tag) {
        case 1:
        case 0:
          throw a2 = a2.type, Error(u(152, a2.displayName || a2.name || "Component"));
      }
      return c(a2, d2);
    };
  }
  var Xg = Rg(true), Yg = Rg(false), Zg = {}, $g = { current: Zg }, ah = { current: Zg }, bh = { current: Zg };
  function ch(a) {
    if (a === Zg) throw Error(u(174));
    return a;
  }
  function dh(a, b) {
    I(bh, b);
    I(ah, a);
    I($g, Zg);
    a = b.nodeType;
    switch (a) {
      case 9:
      case 11:
        b = (b = b.documentElement) ? b.namespaceURI : Ob(null, "");
        break;
      default:
        a = 8 === a ? b.parentNode : b, b = a.namespaceURI || null, a = a.tagName, b = Ob(b, a);
    }
    H($g);
    I($g, b);
  }
  function eh() {
    H($g);
    H(ah);
    H(bh);
  }
  function fh(a) {
    ch(bh.current);
    var b = ch($g.current);
    var c = Ob(b, a.type);
    b !== c && (I(ah, a), I($g, c));
  }
  function gh(a) {
    ah.current === a && (H($g), H(ah));
  }
  var M = { current: 0 };
  function hh(a) {
    for (var b = a; null !== b; ) {
      if (13 === b.tag) {
        var c = b.memoizedState;
        if (null !== c && (c = c.dehydrated, null === c || c.data === Bd || c.data === Cd)) return b;
      } else if (19 === b.tag && void 0 !== b.memoizedProps.revealOrder) {
        if (0 !== (b.effectTag & 64)) return b;
      } else if (null !== b.child) {
        b.child.return = b;
        b = b.child;
        continue;
      }
      if (b === a) break;
      for (; null === b.sibling; ) {
        if (null === b.return || b.return === a) return null;
        b = b.return;
      }
      b.sibling.return = b.return;
      b = b.sibling;
    }
    return null;
  }
  function ih(a, b) {
    return { responder: a, props: b };
  }
  var jh = Wa.ReactCurrentDispatcher, kh = Wa.ReactCurrentBatchConfig, lh = 0, N = null, O = null, P = null, mh = false;
  function Q() {
    throw Error(u(321));
  }
  function nh(a, b) {
    if (null === b) return false;
    for (var c = 0; c < b.length && c < a.length; c++) if (!$e(a[c], b[c])) return false;
    return true;
  }
  function oh(a, b, c, d, e, f) {
    lh = f;
    N = b;
    b.memoizedState = null;
    b.updateQueue = null;
    b.expirationTime = 0;
    jh.current = null === a || null === a.memoizedState ? ph : qh;
    a = c(d, e);
    if (b.expirationTime === lh) {
      f = 0;
      do {
        b.expirationTime = 0;
        if (!(25 > f)) throw Error(u(301));
        f += 1;
        P = O = null;
        b.updateQueue = null;
        jh.current = rh;
        a = c(d, e);
      } while (b.expirationTime === lh);
    }
    jh.current = sh;
    b = null !== O && null !== O.next;
    lh = 0;
    P = O = N = null;
    mh = false;
    if (b) throw Error(u(300));
    return a;
  }
  function th() {
    var a = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    null === P ? N.memoizedState = P = a : P = P.next = a;
    return P;
  }
  function uh() {
    if (null === O) {
      var a = N.alternate;
      a = null !== a ? a.memoizedState : null;
    } else a = O.next;
    var b = null === P ? N.memoizedState : P.next;
    if (null !== b) P = b, O = a;
    else {
      if (null === a) throw Error(u(310));
      O = a;
      a = { memoizedState: O.memoizedState, baseState: O.baseState, baseQueue: O.baseQueue, queue: O.queue, next: null };
      null === P ? N.memoizedState = P = a : P = P.next = a;
    }
    return P;
  }
  function vh(a, b) {
    return "function" === typeof b ? b(a) : b;
  }
  function wh(a) {
    var b = uh(), c = b.queue;
    if (null === c) throw Error(u(311));
    c.lastRenderedReducer = a;
    var d = O, e = d.baseQueue, f = c.pending;
    if (null !== f) {
      if (null !== e) {
        var g = e.next;
        e.next = f.next;
        f.next = g;
      }
      d.baseQueue = e = f;
      c.pending = null;
    }
    if (null !== e) {
      e = e.next;
      d = d.baseState;
      var h = g = f = null, k = e;
      do {
        var l = k.expirationTime;
        if (l < lh) {
          var m = { expirationTime: k.expirationTime, suspenseConfig: k.suspenseConfig, action: k.action, eagerReducer: k.eagerReducer, eagerState: k.eagerState, next: null };
          null === h ? (g = h = m, f = d) : h = h.next = m;
          l > N.expirationTime && (N.expirationTime = l, Bg(l));
        } else null !== h && (h = h.next = { expirationTime: 1073741823, suspenseConfig: k.suspenseConfig, action: k.action, eagerReducer: k.eagerReducer, eagerState: k.eagerState, next: null }), Ag(l, k.suspenseConfig), d = k.eagerReducer === a ? k.eagerState : a(d, k.action);
        k = k.next;
      } while (null !== k && k !== e);
      null === h ? f = d : h.next = g;
      $e(d, b.memoizedState) || (rg = true);
      b.memoizedState = d;
      b.baseState = f;
      b.baseQueue = h;
      c.lastRenderedState = d;
    }
    return [b.memoizedState, c.dispatch];
  }
  function xh(a) {
    var b = uh(), c = b.queue;
    if (null === c) throw Error(u(311));
    c.lastRenderedReducer = a;
    var d = c.dispatch, e = c.pending, f = b.memoizedState;
    if (null !== e) {
      c.pending = null;
      var g = e = e.next;
      do
        f = a(f, g.action), g = g.next;
      while (g !== e);
      $e(f, b.memoizedState) || (rg = true);
      b.memoizedState = f;
      null === b.baseQueue && (b.baseState = f);
      c.lastRenderedState = f;
    }
    return [f, d];
  }
  function yh(a) {
    var b = th();
    "function" === typeof a && (a = a());
    b.memoizedState = b.baseState = a;
    a = b.queue = { pending: null, dispatch: null, lastRenderedReducer: vh, lastRenderedState: a };
    a = a.dispatch = zh.bind(null, N, a);
    return [b.memoizedState, a];
  }
  function Ah(a, b, c, d) {
    a = { tag: a, create: b, destroy: c, deps: d, next: null };
    b = N.updateQueue;
    null === b ? (b = { lastEffect: null }, N.updateQueue = b, b.lastEffect = a.next = a) : (c = b.lastEffect, null === c ? b.lastEffect = a.next = a : (d = c.next, c.next = a, a.next = d, b.lastEffect = a));
    return a;
  }
  function Bh() {
    return uh().memoizedState;
  }
  function Ch(a, b, c, d) {
    var e = th();
    N.effectTag |= a;
    e.memoizedState = Ah(1 | b, c, void 0, void 0 === d ? null : d);
  }
  function Dh(a, b, c, d) {
    var e = uh();
    d = void 0 === d ? null : d;
    var f = void 0;
    if (null !== O) {
      var g = O.memoizedState;
      f = g.destroy;
      if (null !== d && nh(d, g.deps)) {
        Ah(b, c, f, d);
        return;
      }
    }
    N.effectTag |= a;
    e.memoizedState = Ah(1 | b, c, f, d);
  }
  function Eh(a, b) {
    return Ch(516, 4, a, b);
  }
  function Fh(a, b) {
    return Dh(516, 4, a, b);
  }
  function Gh(a, b) {
    return Dh(4, 2, a, b);
  }
  function Hh(a, b) {
    if ("function" === typeof b) return a = a(), b(a), function() {
      b(null);
    };
    if (null !== b && void 0 !== b) return a = a(), b.current = a, function() {
      b.current = null;
    };
  }
  function Ih(a, b, c) {
    c = null !== c && void 0 !== c ? c.concat([a]) : null;
    return Dh(4, 2, Hh.bind(null, b, a), c);
  }
  function Jh() {
  }
  function Kh(a, b) {
    th().memoizedState = [a, void 0 === b ? null : b];
    return a;
  }
  function Lh(a, b) {
    var c = uh();
    b = void 0 === b ? null : b;
    var d = c.memoizedState;
    if (null !== d && null !== b && nh(b, d[1])) return d[0];
    c.memoizedState = [a, b];
    return a;
  }
  function Mh(a, b) {
    var c = uh();
    b = void 0 === b ? null : b;
    var d = c.memoizedState;
    if (null !== d && null !== b && nh(b, d[1])) return d[0];
    a = a();
    c.memoizedState = [a, b];
    return a;
  }
  function Nh(a, b, c) {
    var d = ag();
    cg(98 > d ? 98 : d, function() {
      a(true);
    });
    cg(97 < d ? 97 : d, function() {
      var d2 = kh.suspense;
      kh.suspense = void 0 === b ? null : b;
      try {
        a(false), c();
      } finally {
        kh.suspense = d2;
      }
    });
  }
  function zh(a, b, c) {
    var d = Gg(), e = Dg.suspense;
    d = Hg(d, a, e);
    e = { expirationTime: d, suspenseConfig: e, action: c, eagerReducer: null, eagerState: null, next: null };
    var f = b.pending;
    null === f ? e.next = e : (e.next = f.next, f.next = e);
    b.pending = e;
    f = a.alternate;
    if (a === N || null !== f && f === N) mh = true, e.expirationTime = lh, N.expirationTime = lh;
    else {
      if (0 === a.expirationTime && (null === f || 0 === f.expirationTime) && (f = b.lastRenderedReducer, null !== f)) try {
        var g = b.lastRenderedState, h = f(g, c);
        e.eagerReducer = f;
        e.eagerState = h;
        if ($e(h, g)) return;
      } catch (k) {
      } finally {
      }
      Ig(
        a,
        d
      );
    }
  }
  var sh = { readContext: sg, useCallback: Q, useContext: Q, useEffect: Q, useImperativeHandle: Q, useLayoutEffect: Q, useMemo: Q, useReducer: Q, useRef: Q, useState: Q, useDebugValue: Q, useResponder: Q, useDeferredValue: Q, useTransition: Q }, ph = { readContext: sg, useCallback: Kh, useContext: sg, useEffect: Eh, useImperativeHandle: function(a, b, c) {
    c = null !== c && void 0 !== c ? c.concat([a]) : null;
    return Ch(4, 2, Hh.bind(null, b, a), c);
  }, useLayoutEffect: function(a, b) {
    return Ch(4, 2, a, b);
  }, useMemo: function(a, b) {
    var c = th();
    b = void 0 === b ? null : b;
    a = a();
    c.memoizedState = [
      a,
      b
    ];
    return a;
  }, useReducer: function(a, b, c) {
    var d = th();
    b = void 0 !== c ? c(b) : b;
    d.memoizedState = d.baseState = b;
    a = d.queue = { pending: null, dispatch: null, lastRenderedReducer: a, lastRenderedState: b };
    a = a.dispatch = zh.bind(null, N, a);
    return [d.memoizedState, a];
  }, useRef: function(a) {
    var b = th();
    a = { current: a };
    return b.memoizedState = a;
  }, useState: yh, useDebugValue: Jh, useResponder: ih, useDeferredValue: function(a, b) {
    var c = yh(a), d = c[0], e = c[1];
    Eh(function() {
      var c2 = kh.suspense;
      kh.suspense = void 0 === b ? null : b;
      try {
        e(a);
      } finally {
        kh.suspense = c2;
      }
    }, [a, b]);
    return d;
  }, useTransition: function(a) {
    var b = yh(false), c = b[0];
    b = b[1];
    return [Kh(Nh.bind(null, b, a), [b, a]), c];
  } }, qh = { readContext: sg, useCallback: Lh, useContext: sg, useEffect: Fh, useImperativeHandle: Ih, useLayoutEffect: Gh, useMemo: Mh, useReducer: wh, useRef: Bh, useState: function() {
    return wh(vh);
  }, useDebugValue: Jh, useResponder: ih, useDeferredValue: function(a, b) {
    var c = wh(vh), d = c[0], e = c[1];
    Fh(function() {
      var c2 = kh.suspense;
      kh.suspense = void 0 === b ? null : b;
      try {
        e(a);
      } finally {
        kh.suspense = c2;
      }
    }, [a, b]);
    return d;
  }, useTransition: function(a) {
    var b = wh(vh), c = b[0];
    b = b[1];
    return [Lh(Nh.bind(null, b, a), [b, a]), c];
  } }, rh = { readContext: sg, useCallback: Lh, useContext: sg, useEffect: Fh, useImperativeHandle: Ih, useLayoutEffect: Gh, useMemo: Mh, useReducer: xh, useRef: Bh, useState: function() {
    return xh(vh);
  }, useDebugValue: Jh, useResponder: ih, useDeferredValue: function(a, b) {
    var c = xh(vh), d = c[0], e = c[1];
    Fh(function() {
      var c2 = kh.suspense;
      kh.suspense = void 0 === b ? null : b;
      try {
        e(a);
      } finally {
        kh.suspense = c2;
      }
    }, [a, b]);
    return d;
  }, useTransition: function(a) {
    var b = xh(vh), c = b[0];
    b = b[1];
    return [Lh(Nh.bind(
      null,
      b,
      a
    ), [b, a]), c];
  } }, Oh = null, Ph = null, Qh = false;
  function Rh(a, b) {
    var c = Sh(5, null, null, 0);
    c.elementType = "DELETED";
    c.type = "DELETED";
    c.stateNode = b;
    c.return = a;
    c.effectTag = 8;
    null !== a.lastEffect ? (a.lastEffect.nextEffect = c, a.lastEffect = c) : a.firstEffect = a.lastEffect = c;
  }
  function Th(a, b) {
    switch (a.tag) {
      case 5:
        var c = a.type;
        b = 1 !== b.nodeType || c.toLowerCase() !== b.nodeName.toLowerCase() ? null : b;
        return null !== b ? (a.stateNode = b, true) : false;
      case 6:
        return b = "" === a.pendingProps || 3 !== b.nodeType ? null : b, null !== b ? (a.stateNode = b, true) : false;
      case 13:
        return false;
      default:
        return false;
    }
  }
  function Uh(a) {
    if (Qh) {
      var b = Ph;
      if (b) {
        var c = b;
        if (!Th(a, b)) {
          b = Jd(c.nextSibling);
          if (!b || !Th(a, b)) {
            a.effectTag = a.effectTag & -1025 | 2;
            Qh = false;
            Oh = a;
            return;
          }
          Rh(Oh, c);
        }
        Oh = a;
        Ph = Jd(b.firstChild);
      } else a.effectTag = a.effectTag & -1025 | 2, Qh = false, Oh = a;
    }
  }
  function Vh(a) {
    for (a = a.return; null !== a && 5 !== a.tag && 3 !== a.tag && 13 !== a.tag; ) a = a.return;
    Oh = a;
  }
  function Wh(a) {
    if (a !== Oh) return false;
    if (!Qh) return Vh(a), Qh = true, false;
    var b = a.type;
    if (5 !== a.tag || "head" !== b && "body" !== b && !Gd(b, a.memoizedProps)) for (b = Ph; b; ) Rh(a, b), b = Jd(b.nextSibling);
    Vh(a);
    if (13 === a.tag) {
      a = a.memoizedState;
      a = null !== a ? a.dehydrated : null;
      if (!a) throw Error(u(317));
      a: {
        a = a.nextSibling;
        for (b = 0; a; ) {
          if (8 === a.nodeType) {
            var c = a.data;
            if (c === Ad) {
              if (0 === b) {
                Ph = Jd(a.nextSibling);
                break a;
              }
              b--;
            } else c !== zd && c !== Cd && c !== Bd || b++;
          }
          a = a.nextSibling;
        }
        Ph = null;
      }
    } else Ph = Oh ? Jd(a.stateNode.nextSibling) : null;
    return true;
  }
  function Xh() {
    Ph = Oh = null;
    Qh = false;
  }
  var Yh = Wa.ReactCurrentOwner, rg = false;
  function R(a, b, c, d) {
    b.child = null === a ? Yg(b, null, c, d) : Xg(b, a.child, c, d);
  }
  function Zh(a, b, c, d, e) {
    c = c.render;
    var f = b.ref;
    qg(b, e);
    d = oh(a, b, c, d, f, e);
    if (null !== a && !rg) return b.updateQueue = a.updateQueue, b.effectTag &= -517, a.expirationTime <= e && (a.expirationTime = 0), $h(a, b, e);
    b.effectTag |= 1;
    R(a, b, d, e);
    return b.child;
  }
  function ai(a, b, c, d, e, f) {
    if (null === a) {
      var g = c.type;
      if ("function" === typeof g && !bi(g) && void 0 === g.defaultProps && null === c.compare && void 0 === c.defaultProps) return b.tag = 15, b.type = g, ci(a, b, g, d, e, f);
      a = Ug(c.type, null, d, null, b.mode, f);
      a.ref = b.ref;
      a.return = b;
      return b.child = a;
    }
    g = a.child;
    if (e < f && (e = g.memoizedProps, c = c.compare, c = null !== c ? c : bf, c(e, d) && a.ref === b.ref)) return $h(a, b, f);
    b.effectTag |= 1;
    a = Sg(g, d);
    a.ref = b.ref;
    a.return = b;
    return b.child = a;
  }
  function ci(a, b, c, d, e, f) {
    return null !== a && bf(a.memoizedProps, d) && a.ref === b.ref && (rg = false, e < f) ? (b.expirationTime = a.expirationTime, $h(a, b, f)) : di(a, b, c, d, f);
  }
  function ei(a, b) {
    var c = b.ref;
    if (null === a && null !== c || null !== a && a.ref !== c) b.effectTag |= 128;
  }
  function di(a, b, c, d, e) {
    var f = L(c) ? Bf : J.current;
    f = Cf(b, f);
    qg(b, e);
    c = oh(a, b, c, d, f, e);
    if (null !== a && !rg) return b.updateQueue = a.updateQueue, b.effectTag &= -517, a.expirationTime <= e && (a.expirationTime = 0), $h(a, b, e);
    b.effectTag |= 1;
    R(a, b, c, e);
    return b.child;
  }
  function fi(a, b, c, d, e) {
    if (L(c)) {
      var f = true;
      Gf(b);
    } else f = false;
    qg(b, e);
    if (null === b.stateNode) null !== a && (a.alternate = null, b.alternate = null, b.effectTag |= 2), Lg(b, c, d), Ng(b, c, d, e), d = true;
    else if (null === a) {
      var g = b.stateNode, h = b.memoizedProps;
      g.props = h;
      var k = g.context, l = c.contextType;
      "object" === typeof l && null !== l ? l = sg(l) : (l = L(c) ? Bf : J.current, l = Cf(b, l));
      var m = c.getDerivedStateFromProps, p = "function" === typeof m || "function" === typeof g.getSnapshotBeforeUpdate;
      p || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h !== d || k !== l) && Mg(b, g, d, l);
      tg = false;
      var x = b.memoizedState;
      g.state = x;
      zg(b, d, g, e);
      k = b.memoizedState;
      h !== d || x !== k || K.current || tg ? ("function" === typeof m && (Fg(b, c, m, d), k = b.memoizedState), (h = tg || Kg(b, c, h, d, x, k, l)) ? (p || "function" !== typeof g.UNSAFE_componentWillMount && "function" !== typeof g.componentWillMount || ("function" === typeof g.componentWillMount && g.componentWillMount(), "function" === typeof g.UNSAFE_componentWillMount && g.UNSAFE_componentWillMount()), "function" === typeof g.componentDidMount && (b.effectTag |= 4)) : ("function" === typeof g.componentDidMount && (b.effectTag |= 4), b.memoizedProps = d, b.memoizedState = k), g.props = d, g.state = k, g.context = l, d = h) : ("function" === typeof g.componentDidMount && (b.effectTag |= 4), d = false);
    } else g = b.stateNode, vg(a, b), h = b.memoizedProps, g.props = b.type === b.elementType ? h : ig(b.type, h), k = g.context, l = c.contextType, "object" === typeof l && null !== l ? l = sg(l) : (l = L(c) ? Bf : J.current, l = Cf(b, l)), m = c.getDerivedStateFromProps, (p = "function" === typeof m || "function" === typeof g.getSnapshotBeforeUpdate) || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h !== d || k !== l) && Mg(b, g, d, l), tg = false, k = b.memoizedState, g.state = k, zg(b, d, g, e), x = b.memoizedState, h !== d || k !== x || K.current || tg ? ("function" === typeof m && (Fg(b, c, m, d), x = b.memoizedState), (m = tg || Kg(b, c, h, d, k, x, l)) ? (p || "function" !== typeof g.UNSAFE_componentWillUpdate && "function" !== typeof g.componentWillUpdate || ("function" === typeof g.componentWillUpdate && g.componentWillUpdate(
      d,
      x,
      l
    ), "function" === typeof g.UNSAFE_componentWillUpdate && g.UNSAFE_componentWillUpdate(d, x, l)), "function" === typeof g.componentDidUpdate && (b.effectTag |= 4), "function" === typeof g.getSnapshotBeforeUpdate && (b.effectTag |= 256)) : ("function" !== typeof g.componentDidUpdate || h === a.memoizedProps && k === a.memoizedState || (b.effectTag |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h === a.memoizedProps && k === a.memoizedState || (b.effectTag |= 256), b.memoizedProps = d, b.memoizedState = x), g.props = d, g.state = x, g.context = l, d = m) : ("function" !== typeof g.componentDidUpdate || h === a.memoizedProps && k === a.memoizedState || (b.effectTag |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h === a.memoizedProps && k === a.memoizedState || (b.effectTag |= 256), d = false);
    return gi(a, b, c, d, f, e);
  }
  function gi(a, b, c, d, e, f) {
    ei(a, b);
    var g = 0 !== (b.effectTag & 64);
    if (!d && !g) return e && Hf(b, c, false), $h(a, b, f);
    d = b.stateNode;
    Yh.current = b;
    var h = g && "function" !== typeof c.getDerivedStateFromError ? null : d.render();
    b.effectTag |= 1;
    null !== a && g ? (b.child = Xg(b, a.child, null, f), b.child = Xg(b, null, h, f)) : R(a, b, h, f);
    b.memoizedState = d.state;
    e && Hf(b, c, true);
    return b.child;
  }
  function hi(a) {
    var b = a.stateNode;
    b.pendingContext ? Ef(a, b.pendingContext, b.pendingContext !== b.context) : b.context && Ef(a, b.context, false);
    dh(a, b.containerInfo);
  }
  var ii = { dehydrated: null, retryTime: 0 };
  function ji(a, b, c) {
    var d = b.mode, e = b.pendingProps, f = M.current, g = false, h;
    (h = 0 !== (b.effectTag & 64)) || (h = 0 !== (f & 2) && (null === a || null !== a.memoizedState));
    h ? (g = true, b.effectTag &= -65) : null !== a && null === a.memoizedState || void 0 === e.fallback || true === e.unstable_avoidThisFallback || (f |= 1);
    I(M, f & 1);
    if (null === a) {
      void 0 !== e.fallback && Uh(b);
      if (g) {
        g = e.fallback;
        e = Wg(null, d, 0, null);
        e.return = b;
        if (0 === (b.mode & 2)) for (a = null !== b.memoizedState ? b.child.child : b.child, e.child = a; null !== a; ) a.return = e, a = a.sibling;
        c = Wg(g, d, c, null);
        c.return = b;
        e.sibling = c;
        b.memoizedState = ii;
        b.child = e;
        return c;
      }
      d = e.children;
      b.memoizedState = null;
      return b.child = Yg(b, null, d, c);
    }
    if (null !== a.memoizedState) {
      a = a.child;
      d = a.sibling;
      if (g) {
        e = e.fallback;
        c = Sg(a, a.pendingProps);
        c.return = b;
        if (0 === (b.mode & 2) && (g = null !== b.memoizedState ? b.child.child : b.child, g !== a.child)) for (c.child = g; null !== g; ) g.return = c, g = g.sibling;
        d = Sg(d, e);
        d.return = b;
        c.sibling = d;
        c.childExpirationTime = 0;
        b.memoizedState = ii;
        b.child = c;
        return d;
      }
      c = Xg(b, a.child, e.children, c);
      b.memoizedState = null;
      return b.child = c;
    }
    a = a.child;
    if (g) {
      g = e.fallback;
      e = Wg(null, d, 0, null);
      e.return = b;
      e.child = a;
      null !== a && (a.return = e);
      if (0 === (b.mode & 2)) for (a = null !== b.memoizedState ? b.child.child : b.child, e.child = a; null !== a; ) a.return = e, a = a.sibling;
      c = Wg(g, d, c, null);
      c.return = b;
      e.sibling = c;
      c.effectTag |= 2;
      e.childExpirationTime = 0;
      b.memoizedState = ii;
      b.child = e;
      return c;
    }
    b.memoizedState = null;
    return b.child = Xg(b, a, e.children, c);
  }
  function ki(a, b) {
    a.expirationTime < b && (a.expirationTime = b);
    var c = a.alternate;
    null !== c && c.expirationTime < b && (c.expirationTime = b);
    pg(a.return, b);
  }
  function li(a, b, c, d, e, f) {
    var g = a.memoizedState;
    null === g ? a.memoizedState = { isBackwards: b, rendering: null, renderingStartTime: 0, last: d, tail: c, tailExpiration: 0, tailMode: e, lastEffect: f } : (g.isBackwards = b, g.rendering = null, g.renderingStartTime = 0, g.last = d, g.tail = c, g.tailExpiration = 0, g.tailMode = e, g.lastEffect = f);
  }
  function mi(a, b, c) {
    var d = b.pendingProps, e = d.revealOrder, f = d.tail;
    R(a, b, d.children, c);
    d = M.current;
    if (0 !== (d & 2)) d = d & 1 | 2, b.effectTag |= 64;
    else {
      if (null !== a && 0 !== (a.effectTag & 64)) a: for (a = b.child; null !== a; ) {
        if (13 === a.tag) null !== a.memoizedState && ki(a, c);
        else if (19 === a.tag) ki(a, c);
        else if (null !== a.child) {
          a.child.return = a;
          a = a.child;
          continue;
        }
        if (a === b) break a;
        for (; null === a.sibling; ) {
          if (null === a.return || a.return === b) break a;
          a = a.return;
        }
        a.sibling.return = a.return;
        a = a.sibling;
      }
      d &= 1;
    }
    I(M, d);
    if (0 === (b.mode & 2)) b.memoizedState = null;
    else switch (e) {
      case "forwards":
        c = b.child;
        for (e = null; null !== c; ) a = c.alternate, null !== a && null === hh(a) && (e = c), c = c.sibling;
        c = e;
        null === c ? (e = b.child, b.child = null) : (e = c.sibling, c.sibling = null);
        li(b, false, e, c, f, b.lastEffect);
        break;
      case "backwards":
        c = null;
        e = b.child;
        for (b.child = null; null !== e; ) {
          a = e.alternate;
          if (null !== a && null === hh(a)) {
            b.child = e;
            break;
          }
          a = e.sibling;
          e.sibling = c;
          c = e;
          e = a;
        }
        li(b, true, c, null, f, b.lastEffect);
        break;
      case "together":
        li(b, false, null, null, void 0, b.lastEffect);
        break;
      default:
        b.memoizedState = null;
    }
    return b.child;
  }
  function $h(a, b, c) {
    null !== a && (b.dependencies = a.dependencies);
    var d = b.expirationTime;
    0 !== d && Bg(d);
    if (b.childExpirationTime < c) return null;
    if (null !== a && b.child !== a.child) throw Error(u(153));
    if (null !== b.child) {
      a = b.child;
      c = Sg(a, a.pendingProps);
      b.child = c;
      for (c.return = b; null !== a.sibling; ) a = a.sibling, c = c.sibling = Sg(a, a.pendingProps), c.return = b;
      c.sibling = null;
    }
    return b.child;
  }
  var ni, oi, pi, qi;
  ni = function(a, b) {
    for (var c = b.child; null !== c; ) {
      if (5 === c.tag || 6 === c.tag) a.appendChild(c.stateNode);
      else if (4 !== c.tag && null !== c.child) {
        c.child.return = c;
        c = c.child;
        continue;
      }
      if (c === b) break;
      for (; null === c.sibling; ) {
        if (null === c.return || c.return === b) return;
        c = c.return;
      }
      c.sibling.return = c.return;
      c = c.sibling;
    }
  };
  oi = function() {
  };
  pi = function(a, b, c, d, e) {
    var f = a.memoizedProps;
    if (f !== d) {
      var g = b.stateNode;
      ch($g.current);
      a = null;
      switch (c) {
        case "input":
          f = zb(g, f);
          d = zb(g, d);
          a = [];
          break;
        case "option":
          f = Gb(g, f);
          d = Gb(g, d);
          a = [];
          break;
        case "select":
          f = n({}, f, { value: void 0 });
          d = n({}, d, { value: void 0 });
          a = [];
          break;
        case "textarea":
          f = Ib(g, f);
          d = Ib(g, d);
          a = [];
          break;
        default:
          "function" !== typeof f.onClick && "function" === typeof d.onClick && (g.onclick = sd);
      }
      od(c, d);
      var h, k;
      c = null;
      for (h in f) if (!d.hasOwnProperty(h) && f.hasOwnProperty(h) && null != f[h]) if ("style" === h) for (k in g = f[h], g) g.hasOwnProperty(k) && (c || (c = {}), c[k] = "");
      else "dangerouslySetInnerHTML" !== h && "children" !== h && "suppressContentEditableWarning" !== h && "suppressHydrationWarning" !== h && "autoFocus" !== h && (va.hasOwnProperty(h) ? a || (a = []) : (a = a || []).push(h, null));
      for (h in d) {
        var l = d[h];
        g = null != f ? f[h] : void 0;
        if (d.hasOwnProperty(h) && l !== g && (null != l || null != g)) if ("style" === h) if (g) {
          for (k in g) !g.hasOwnProperty(k) || l && l.hasOwnProperty(k) || (c || (c = {}), c[k] = "");
          for (k in l) l.hasOwnProperty(k) && g[k] !== l[k] && (c || (c = {}), c[k] = l[k]);
        } else c || (a || (a = []), a.push(h, c)), c = l;
        else "dangerouslySetInnerHTML" === h ? (l = l ? l.__html : void 0, g = g ? g.__html : void 0, null != l && g !== l && (a = a || []).push(h, l)) : "children" === h ? g === l || "string" !== typeof l && "number" !== typeof l || (a = a || []).push(h, "" + l) : "suppressContentEditableWarning" !== h && "suppressHydrationWarning" !== h && (va.hasOwnProperty(h) ? (null != l && rd(e, h), a || g === l || (a = [])) : (a = a || []).push(h, l));
      }
      c && (a = a || []).push("style", c);
      e = a;
      if (b.updateQueue = e) b.effectTag |= 4;
    }
  };
  qi = function(a, b, c, d) {
    c !== d && (b.effectTag |= 4);
  };
  function ri(a, b) {
    switch (a.tailMode) {
      case "hidden":
        b = a.tail;
        for (var c = null; null !== b; ) null !== b.alternate && (c = b), b = b.sibling;
        null === c ? a.tail = null : c.sibling = null;
        break;
      case "collapsed":
        c = a.tail;
        for (var d = null; null !== c; ) null !== c.alternate && (d = c), c = c.sibling;
        null === d ? b || null === a.tail ? a.tail = null : a.tail.sibling = null : d.sibling = null;
    }
  }
  function si(a, b, c) {
    var d = b.pendingProps;
    switch (b.tag) {
      case 2:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return null;
      case 1:
        return L(b.type) && Df(), null;
      case 3:
        return eh(), H(K), H(J), c = b.stateNode, c.pendingContext && (c.context = c.pendingContext, c.pendingContext = null), null !== a && null !== a.child || !Wh(b) || (b.effectTag |= 4), oi(b), null;
      case 5:
        gh(b);
        c = ch(bh.current);
        var e = b.type;
        if (null !== a && null != b.stateNode) pi(a, b, e, d, c), a.ref !== b.ref && (b.effectTag |= 128);
        else {
          if (!d) {
            if (null === b.stateNode) throw Error(u(166));
            return null;
          }
          a = ch($g.current);
          if (Wh(b)) {
            d = b.stateNode;
            e = b.type;
            var f = b.memoizedProps;
            d[Md] = b;
            d[Nd] = f;
            switch (e) {
              case "iframe":
              case "object":
              case "embed":
                F("load", d);
                break;
              case "video":
              case "audio":
                for (a = 0; a < ac.length; a++) F(ac[a], d);
                break;
              case "source":
                F("error", d);
                break;
              case "img":
              case "image":
              case "link":
                F("error", d);
                F("load", d);
                break;
              case "form":
                F("reset", d);
                F("submit", d);
                break;
              case "details":
                F("toggle", d);
                break;
              case "input":
                Ab(d, f);
                F("invalid", d);
                rd(c, "onChange");
                break;
              case "select":
                d._wrapperState = { wasMultiple: !!f.multiple };
                F("invalid", d);
                rd(c, "onChange");
                break;
              case "textarea":
                Jb(d, f), F("invalid", d), rd(c, "onChange");
            }
            od(e, f);
            a = null;
            for (var g in f) if (f.hasOwnProperty(g)) {
              var h = f[g];
              "children" === g ? "string" === typeof h ? d.textContent !== h && (a = ["children", h]) : "number" === typeof h && d.textContent !== "" + h && (a = ["children", "" + h]) : va.hasOwnProperty(g) && null != h && rd(c, g);
            }
            switch (e) {
              case "input":
                xb(d);
                Eb(d, f, true);
                break;
              case "textarea":
                xb(d);
                Lb(d);
                break;
              case "select":
              case "option":
                break;
              default:
                "function" === typeof f.onClick && (d.onclick = sd);
            }
            c = a;
            b.updateQueue = c;
            null !== c && (b.effectTag |= 4);
          } else {
            g = 9 === c.nodeType ? c : c.ownerDocument;
            a === qd && (a = Nb(e));
            a === qd ? "script" === e ? (a = g.createElement("div"), a.innerHTML = "<script><\/script>", a = a.removeChild(a.firstChild)) : "string" === typeof d.is ? a = g.createElement(e, { is: d.is }) : (a = g.createElement(e), "select" === e && (g = a, d.multiple ? g.multiple = true : d.size && (g.size = d.size))) : a = g.createElementNS(a, e);
            a[Md] = b;
            a[Nd] = d;
            ni(a, b, false, false);
            b.stateNode = a;
            g = pd(e, d);
            switch (e) {
              case "iframe":
              case "object":
              case "embed":
                F(
                  "load",
                  a
                );
                h = d;
                break;
              case "video":
              case "audio":
                for (h = 0; h < ac.length; h++) F(ac[h], a);
                h = d;
                break;
              case "source":
                F("error", a);
                h = d;
                break;
              case "img":
              case "image":
              case "link":
                F("error", a);
                F("load", a);
                h = d;
                break;
              case "form":
                F("reset", a);
                F("submit", a);
                h = d;
                break;
              case "details":
                F("toggle", a);
                h = d;
                break;
              case "input":
                Ab(a, d);
                h = zb(a, d);
                F("invalid", a);
                rd(c, "onChange");
                break;
              case "option":
                h = Gb(a, d);
                break;
              case "select":
                a._wrapperState = { wasMultiple: !!d.multiple };
                h = n({}, d, { value: void 0 });
                F("invalid", a);
                rd(c, "onChange");
                break;
              case "textarea":
                Jb(
                  a,
                  d
                );
                h = Ib(a, d);
                F("invalid", a);
                rd(c, "onChange");
                break;
              default:
                h = d;
            }
            od(e, h);
            var k = h;
            for (f in k) if (k.hasOwnProperty(f)) {
              var l = k[f];
              "style" === f ? md(a, l) : "dangerouslySetInnerHTML" === f ? (l = l ? l.__html : void 0, null != l && Qb(a, l)) : "children" === f ? "string" === typeof l ? ("textarea" !== e || "" !== l) && Rb(a, l) : "number" === typeof l && Rb(a, "" + l) : "suppressContentEditableWarning" !== f && "suppressHydrationWarning" !== f && "autoFocus" !== f && (va.hasOwnProperty(f) ? null != l && rd(c, f) : null != l && Xa(a, f, l, g));
            }
            switch (e) {
              case "input":
                xb(a);
                Eb(a, d, false);
                break;
              case "textarea":
                xb(a);
                Lb(a);
                break;
              case "option":
                null != d.value && a.setAttribute("value", "" + rb(d.value));
                break;
              case "select":
                a.multiple = !!d.multiple;
                c = d.value;
                null != c ? Hb(a, !!d.multiple, c, false) : null != d.defaultValue && Hb(a, !!d.multiple, d.defaultValue, true);
                break;
              default:
                "function" === typeof h.onClick && (a.onclick = sd);
            }
            Fd(e, d) && (b.effectTag |= 4);
          }
          null !== b.ref && (b.effectTag |= 128);
        }
        return null;
      case 6:
        if (a && null != b.stateNode) qi(a, b, a.memoizedProps, d);
        else {
          if ("string" !== typeof d && null === b.stateNode) throw Error(u(166));
          c = ch(bh.current);
          ch($g.current);
          Wh(b) ? (c = b.stateNode, d = b.memoizedProps, c[Md] = b, c.nodeValue !== d && (b.effectTag |= 4)) : (c = (9 === c.nodeType ? c : c.ownerDocument).createTextNode(d), c[Md] = b, b.stateNode = c);
        }
        return null;
      case 13:
        H(M);
        d = b.memoizedState;
        if (0 !== (b.effectTag & 64)) return b.expirationTime = c, b;
        c = null !== d;
        d = false;
        null === a ? void 0 !== b.memoizedProps.fallback && Wh(b) : (e = a.memoizedState, d = null !== e, c || null === e || (e = a.child.sibling, null !== e && (f = b.firstEffect, null !== f ? (b.firstEffect = e, e.nextEffect = f) : (b.firstEffect = b.lastEffect = e, e.nextEffect = null), e.effectTag = 8)));
        if (c && !d && 0 !== (b.mode & 2)) if (null === a && true !== b.memoizedProps.unstable_avoidThisFallback || 0 !== (M.current & 1)) S === ti && (S = ui);
        else {
          if (S === ti || S === ui) S = vi;
          0 !== wi && null !== T && (xi(T, U), yi(T, wi));
        }
        if (c || d) b.effectTag |= 4;
        return null;
      case 4:
        return eh(), oi(b), null;
      case 10:
        return og(b), null;
      case 17:
        return L(b.type) && Df(), null;
      case 19:
        H(M);
        d = b.memoizedState;
        if (null === d) return null;
        e = 0 !== (b.effectTag & 64);
        f = d.rendering;
        if (null === f) if (e) ri(d, false);
        else {
          if (S !== ti || null !== a && 0 !== (a.effectTag & 64)) for (f = b.child; null !== f; ) {
            a = hh(f);
            if (null !== a) {
              b.effectTag |= 64;
              ri(d, false);
              e = a.updateQueue;
              null !== e && (b.updateQueue = e, b.effectTag |= 4);
              null === d.lastEffect && (b.firstEffect = null);
              b.lastEffect = d.lastEffect;
              for (d = b.child; null !== d; ) e = d, f = c, e.effectTag &= 2, e.nextEffect = null, e.firstEffect = null, e.lastEffect = null, a = e.alternate, null === a ? (e.childExpirationTime = 0, e.expirationTime = f, e.child = null, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null) : (e.childExpirationTime = a.childExpirationTime, e.expirationTime = a.expirationTime, e.child = a.child, e.memoizedProps = a.memoizedProps, e.memoizedState = a.memoizedState, e.updateQueue = a.updateQueue, f = a.dependencies, e.dependencies = null === f ? null : { expirationTime: f.expirationTime, firstContext: f.firstContext, responders: f.responders }), d = d.sibling;
              I(M, M.current & 1 | 2);
              return b.child;
            }
            f = f.sibling;
          }
        }
        else {
          if (!e) if (a = hh(f), null !== a) {
            if (b.effectTag |= 64, e = true, c = a.updateQueue, null !== c && (b.updateQueue = c, b.effectTag |= 4), ri(d, true), null === d.tail && "hidden" === d.tailMode && !f.alternate) return b = b.lastEffect = d.lastEffect, null !== b && (b.nextEffect = null), null;
          } else 2 * $f() - d.renderingStartTime > d.tailExpiration && 1 < c && (b.effectTag |= 64, e = true, ri(d, false), b.expirationTime = b.childExpirationTime = c - 1);
          d.isBackwards ? (f.sibling = b.child, b.child = f) : (c = d.last, null !== c ? c.sibling = f : b.child = f, d.last = f);
        }
        return null !== d.tail ? (0 === d.tailExpiration && (d.tailExpiration = $f() + 500), c = d.tail, d.rendering = c, d.tail = c.sibling, d.lastEffect = b.lastEffect, d.renderingStartTime = $f(), c.sibling = null, b = M.current, I(M, e ? b & 1 | 2 : b & 1), c) : null;
    }
    throw Error(u(
      156,
      b.tag
    ));
  }
  function zi(a) {
    switch (a.tag) {
      case 1:
        L(a.type) && Df();
        var b = a.effectTag;
        return b & 4096 ? (a.effectTag = b & -4097 | 64, a) : null;
      case 3:
        eh();
        H(K);
        H(J);
        b = a.effectTag;
        if (0 !== (b & 64)) throw Error(u(285));
        a.effectTag = b & -4097 | 64;
        return a;
      case 5:
        return gh(a), null;
      case 13:
        return H(M), b = a.effectTag, b & 4096 ? (a.effectTag = b & -4097 | 64, a) : null;
      case 19:
        return H(M), null;
      case 4:
        return eh(), null;
      case 10:
        return og(a), null;
      default:
        return null;
    }
  }
  function Ai(a, b) {
    return { value: a, source: b, stack: qb(b) };
  }
  var Bi = "function" === typeof WeakSet ? WeakSet : Set;
  function Ci(a, b) {
    var c = b.source, d = b.stack;
    null === d && null !== c && (d = qb(c));
    null !== c && pb(c.type);
    b = b.value;
    null !== a && 1 === a.tag && pb(a.type);
    try {
      console.error(b);
    } catch (e) {
      setTimeout(function() {
        throw e;
      });
    }
  }
  function Di(a, b) {
    try {
      b.props = a.memoizedProps, b.state = a.memoizedState, b.componentWillUnmount();
    } catch (c) {
      Ei(a, c);
    }
  }
  function Fi(a) {
    var b = a.ref;
    if (null !== b) if ("function" === typeof b) try {
      b(null);
    } catch (c) {
      Ei(a, c);
    }
    else b.current = null;
  }
  function Gi(a, b) {
    switch (b.tag) {
      case 0:
      case 11:
      case 15:
      case 22:
        return;
      case 1:
        if (b.effectTag & 256 && null !== a) {
          var c = a.memoizedProps, d = a.memoizedState;
          a = b.stateNode;
          b = a.getSnapshotBeforeUpdate(b.elementType === b.type ? c : ig(b.type, c), d);
          a.__reactInternalSnapshotBeforeUpdate = b;
        }
        return;
      case 3:
      case 5:
      case 6:
      case 4:
      case 17:
        return;
    }
    throw Error(u(163));
  }
  function Hi(a, b) {
    b = b.updateQueue;
    b = null !== b ? b.lastEffect : null;
    if (null !== b) {
      var c = b = b.next;
      do {
        if ((c.tag & a) === a) {
          var d = c.destroy;
          c.destroy = void 0;
          void 0 !== d && d();
        }
        c = c.next;
      } while (c !== b);
    }
  }
  function Ii(a, b) {
    b = b.updateQueue;
    b = null !== b ? b.lastEffect : null;
    if (null !== b) {
      var c = b = b.next;
      do {
        if ((c.tag & a) === a) {
          var d = c.create;
          c.destroy = d();
        }
        c = c.next;
      } while (c !== b);
    }
  }
  function Ji(a, b, c) {
    switch (c.tag) {
      case 0:
      case 11:
      case 15:
      case 22:
        Ii(3, c);
        return;
      case 1:
        a = c.stateNode;
        if (c.effectTag & 4) if (null === b) a.componentDidMount();
        else {
          var d = c.elementType === c.type ? b.memoizedProps : ig(c.type, b.memoizedProps);
          a.componentDidUpdate(d, b.memoizedState, a.__reactInternalSnapshotBeforeUpdate);
        }
        b = c.updateQueue;
        null !== b && Cg(c, b, a);
        return;
      case 3:
        b = c.updateQueue;
        if (null !== b) {
          a = null;
          if (null !== c.child) switch (c.child.tag) {
            case 5:
              a = c.child.stateNode;
              break;
            case 1:
              a = c.child.stateNode;
          }
          Cg(c, b, a);
        }
        return;
      case 5:
        a = c.stateNode;
        null === b && c.effectTag & 4 && Fd(c.type, c.memoizedProps) && a.focus();
        return;
      case 6:
        return;
      case 4:
        return;
      case 12:
        return;
      case 13:
        null === c.memoizedState && (c = c.alternate, null !== c && (c = c.memoizedState, null !== c && (c = c.dehydrated, null !== c && Vc(c))));
        return;
      case 19:
      case 17:
      case 20:
      case 21:
        return;
    }
    throw Error(u(163));
  }
  function Ki(a, b, c) {
    "function" === typeof Li && Li(b);
    switch (b.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
      case 22:
        a = b.updateQueue;
        if (null !== a && (a = a.lastEffect, null !== a)) {
          var d = a.next;
          cg(97 < c ? 97 : c, function() {
            var a2 = d;
            do {
              var c2 = a2.destroy;
              if (void 0 !== c2) {
                var g = b;
                try {
                  c2();
                } catch (h) {
                  Ei(g, h);
                }
              }
              a2 = a2.next;
            } while (a2 !== d);
          });
        }
        break;
      case 1:
        Fi(b);
        c = b.stateNode;
        "function" === typeof c.componentWillUnmount && Di(b, c);
        break;
      case 5:
        Fi(b);
        break;
      case 4:
        Mi(a, b, c);
    }
  }
  function Ni(a) {
    var b = a.alternate;
    a.return = null;
    a.child = null;
    a.memoizedState = null;
    a.updateQueue = null;
    a.dependencies = null;
    a.alternate = null;
    a.firstEffect = null;
    a.lastEffect = null;
    a.pendingProps = null;
    a.memoizedProps = null;
    a.stateNode = null;
    null !== b && Ni(b);
  }
  function Oi(a) {
    return 5 === a.tag || 3 === a.tag || 4 === a.tag;
  }
  function Pi(a) {
    a: {
      for (var b = a.return; null !== b; ) {
        if (Oi(b)) {
          var c = b;
          break a;
        }
        b = b.return;
      }
      throw Error(u(160));
    }
    b = c.stateNode;
    switch (c.tag) {
      case 5:
        var d = false;
        break;
      case 3:
        b = b.containerInfo;
        d = true;
        break;
      case 4:
        b = b.containerInfo;
        d = true;
        break;
      default:
        throw Error(u(161));
    }
    c.effectTag & 16 && (Rb(b, ""), c.effectTag &= -17);
    a: b: for (c = a; ; ) {
      for (; null === c.sibling; ) {
        if (null === c.return || Oi(c.return)) {
          c = null;
          break a;
        }
        c = c.return;
      }
      c.sibling.return = c.return;
      for (c = c.sibling; 5 !== c.tag && 6 !== c.tag && 18 !== c.tag; ) {
        if (c.effectTag & 2) continue b;
        if (null === c.child || 4 === c.tag) continue b;
        else c.child.return = c, c = c.child;
      }
      if (!(c.effectTag & 2)) {
        c = c.stateNode;
        break a;
      }
    }
    d ? Qi(a, c, b) : Ri(a, c, b);
  }
  function Qi(a, b, c) {
    var d = a.tag, e = 5 === d || 6 === d;
    if (e) a = e ? a.stateNode : a.stateNode.instance, b ? 8 === c.nodeType ? c.parentNode.insertBefore(a, b) : c.insertBefore(a, b) : (8 === c.nodeType ? (b = c.parentNode, b.insertBefore(a, c)) : (b = c, b.appendChild(a)), c = c._reactRootContainer, null !== c && void 0 !== c || null !== b.onclick || (b.onclick = sd));
    else if (4 !== d && (a = a.child, null !== a)) for (Qi(a, b, c), a = a.sibling; null !== a; ) Qi(a, b, c), a = a.sibling;
  }
  function Ri(a, b, c) {
    var d = a.tag, e = 5 === d || 6 === d;
    if (e) a = e ? a.stateNode : a.stateNode.instance, b ? c.insertBefore(a, b) : c.appendChild(a);
    else if (4 !== d && (a = a.child, null !== a)) for (Ri(a, b, c), a = a.sibling; null !== a; ) Ri(a, b, c), a = a.sibling;
  }
  function Mi(a, b, c) {
    for (var d = b, e = false, f, g; ; ) {
      if (!e) {
        e = d.return;
        a: for (; ; ) {
          if (null === e) throw Error(u(160));
          f = e.stateNode;
          switch (e.tag) {
            case 5:
              g = false;
              break a;
            case 3:
              f = f.containerInfo;
              g = true;
              break a;
            case 4:
              f = f.containerInfo;
              g = true;
              break a;
          }
          e = e.return;
        }
        e = true;
      }
      if (5 === d.tag || 6 === d.tag) {
        a: for (var h = a, k = d, l = c, m = k; ; ) if (Ki(h, m, l), null !== m.child && 4 !== m.tag) m.child.return = m, m = m.child;
        else {
          if (m === k) break a;
          for (; null === m.sibling; ) {
            if (null === m.return || m.return === k) break a;
            m = m.return;
          }
          m.sibling.return = m.return;
          m = m.sibling;
        }
        g ? (h = f, k = d.stateNode, 8 === h.nodeType ? h.parentNode.removeChild(k) : h.removeChild(k)) : f.removeChild(d.stateNode);
      } else if (4 === d.tag) {
        if (null !== d.child) {
          f = d.stateNode.containerInfo;
          g = true;
          d.child.return = d;
          d = d.child;
          continue;
        }
      } else if (Ki(a, d, c), null !== d.child) {
        d.child.return = d;
        d = d.child;
        continue;
      }
      if (d === b) break;
      for (; null === d.sibling; ) {
        if (null === d.return || d.return === b) return;
        d = d.return;
        4 === d.tag && (e = false);
      }
      d.sibling.return = d.return;
      d = d.sibling;
    }
  }
  function Si(a, b) {
    switch (b.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
      case 22:
        Hi(3, b);
        return;
      case 1:
        return;
      case 5:
        var c = b.stateNode;
        if (null != c) {
          var d = b.memoizedProps, e = null !== a ? a.memoizedProps : d;
          a = b.type;
          var f = b.updateQueue;
          b.updateQueue = null;
          if (null !== f) {
            c[Nd] = d;
            "input" === a && "radio" === d.type && null != d.name && Bb(c, d);
            pd(a, e);
            b = pd(a, d);
            for (e = 0; e < f.length; e += 2) {
              var g = f[e], h = f[e + 1];
              "style" === g ? md(c, h) : "dangerouslySetInnerHTML" === g ? Qb(c, h) : "children" === g ? Rb(c, h) : Xa(c, g, h, b);
            }
            switch (a) {
              case "input":
                Cb(c, d);
                break;
              case "textarea":
                Kb(c, d);
                break;
              case "select":
                b = c._wrapperState.wasMultiple, c._wrapperState.wasMultiple = !!d.multiple, a = d.value, null != a ? Hb(c, !!d.multiple, a, false) : b !== !!d.multiple && (null != d.defaultValue ? Hb(c, !!d.multiple, d.defaultValue, true) : Hb(c, !!d.multiple, d.multiple ? [] : "", false));
            }
          }
        }
        return;
      case 6:
        if (null === b.stateNode) throw Error(u(162));
        b.stateNode.nodeValue = b.memoizedProps;
        return;
      case 3:
        b = b.stateNode;
        b.hydrate && (b.hydrate = false, Vc(b.containerInfo));
        return;
      case 12:
        return;
      case 13:
        c = b;
        null === b.memoizedState ? d = false : (d = true, c = b.child, Ti = $f());
        if (null !== c) a: for (a = c; ; ) {
          if (5 === a.tag) f = a.stateNode, d ? (f = f.style, "function" === typeof f.setProperty ? f.setProperty("display", "none", "important") : f.display = "none") : (f = a.stateNode, e = a.memoizedProps.style, e = void 0 !== e && null !== e && e.hasOwnProperty("display") ? e.display : null, f.style.display = ld("display", e));
          else if (6 === a.tag) a.stateNode.nodeValue = d ? "" : a.memoizedProps;
          else if (13 === a.tag && null !== a.memoizedState && null === a.memoizedState.dehydrated) {
            f = a.child.sibling;
            f.return = a;
            a = f;
            continue;
          } else if (null !== a.child) {
            a.child.return = a;
            a = a.child;
            continue;
          }
          if (a === c) break;
          for (; null === a.sibling; ) {
            if (null === a.return || a.return === c) break a;
            a = a.return;
          }
          a.sibling.return = a.return;
          a = a.sibling;
        }
        Ui(b);
        return;
      case 19:
        Ui(b);
        return;
      case 17:
        return;
    }
    throw Error(u(163));
  }
  function Ui(a) {
    var b = a.updateQueue;
    if (null !== b) {
      a.updateQueue = null;
      var c = a.stateNode;
      null === c && (c = a.stateNode = new Bi());
      b.forEach(function(b2) {
        var d = Vi.bind(null, a, b2);
        c.has(b2) || (c.add(b2), b2.then(d, d));
      });
    }
  }
  var Wi = "function" === typeof WeakMap ? WeakMap : Map;
  function Xi(a, b, c) {
    c = wg(c, null);
    c.tag = 3;
    c.payload = { element: null };
    var d = b.value;
    c.callback = function() {
      Yi || (Yi = true, Zi = d);
      Ci(a, b);
    };
    return c;
  }
  function $i(a, b, c) {
    c = wg(c, null);
    c.tag = 3;
    var d = a.type.getDerivedStateFromError;
    if ("function" === typeof d) {
      var e = b.value;
      c.payload = function() {
        Ci(a, b);
        return d(e);
      };
    }
    var f = a.stateNode;
    null !== f && "function" === typeof f.componentDidCatch && (c.callback = function() {
      "function" !== typeof d && (null === aj ? aj = /* @__PURE__ */ new Set([this]) : aj.add(this), Ci(a, b));
      var c2 = b.stack;
      this.componentDidCatch(b.value, { componentStack: null !== c2 ? c2 : "" });
    });
    return c;
  }
  var bj = Math.ceil, cj = Wa.ReactCurrentDispatcher, dj = Wa.ReactCurrentOwner, V = 0, ej = 8, fj = 16, gj = 32, ti = 0, hj = 1, ij = 2, ui = 3, vi = 4, jj = 5, W = V, T = null, X = null, U = 0, S = ti, kj = null, lj = 1073741823, mj = 1073741823, nj = null, wi = 0, oj = false, Ti = 0, pj = 500, Y = null, Yi = false, Zi = null, aj = null, qj = false, rj = null, sj = 90, tj = null, uj = 0, vj = null, wj = 0;
  function Gg() {
    return (W & (fj | gj)) !== V ? 1073741821 - ($f() / 10 | 0) : 0 !== wj ? wj : wj = 1073741821 - ($f() / 10 | 0);
  }
  function Hg(a, b, c) {
    b = b.mode;
    if (0 === (b & 2)) return 1073741823;
    var d = ag();
    if (0 === (b & 4)) return 99 === d ? 1073741823 : 1073741822;
    if ((W & fj) !== V) return U;
    if (null !== c) a = hg(a, c.timeoutMs | 0 || 5e3, 250);
    else switch (d) {
      case 99:
        a = 1073741823;
        break;
      case 98:
        a = hg(a, 150, 100);
        break;
      case 97:
      case 96:
        a = hg(a, 5e3, 250);
        break;
      case 95:
        a = 2;
        break;
      default:
        throw Error(u(326));
    }
    null !== T && a === U && --a;
    return a;
  }
  function Ig(a, b) {
    if (50 < uj) throw uj = 0, vj = null, Error(u(185));
    a = xj(a, b);
    if (null !== a) {
      var c = ag();
      1073741823 === b ? (W & ej) !== V && (W & (fj | gj)) === V ? yj(a) : (Z(a), W === V && gg()) : Z(a);
      (W & 4) === V || 98 !== c && 99 !== c || (null === tj ? tj = /* @__PURE__ */ new Map([[a, b]]) : (c = tj.get(a), (void 0 === c || c > b) && tj.set(a, b)));
    }
  }
  function xj(a, b) {
    a.expirationTime < b && (a.expirationTime = b);
    var c = a.alternate;
    null !== c && c.expirationTime < b && (c.expirationTime = b);
    var d = a.return, e = null;
    if (null === d && 3 === a.tag) e = a.stateNode;
    else for (; null !== d; ) {
      c = d.alternate;
      d.childExpirationTime < b && (d.childExpirationTime = b);
      null !== c && c.childExpirationTime < b && (c.childExpirationTime = b);
      if (null === d.return && 3 === d.tag) {
        e = d.stateNode;
        break;
      }
      d = d.return;
    }
    null !== e && (T === e && (Bg(b), S === vi && xi(e, U)), yi(e, b));
    return e;
  }
  function zj(a) {
    var b = a.lastExpiredTime;
    if (0 !== b) return b;
    b = a.firstPendingTime;
    if (!Aj(a, b)) return b;
    var c = a.lastPingedTime;
    a = a.nextKnownPendingLevel;
    a = c > a ? c : a;
    return 2 >= a && b !== a ? 0 : a;
  }
  function Z(a) {
    if (0 !== a.lastExpiredTime) a.callbackExpirationTime = 1073741823, a.callbackPriority = 99, a.callbackNode = eg(yj.bind(null, a));
    else {
      var b = zj(a), c = a.callbackNode;
      if (0 === b) null !== c && (a.callbackNode = null, a.callbackExpirationTime = 0, a.callbackPriority = 90);
      else {
        var d = Gg();
        1073741823 === b ? d = 99 : 1 === b || 2 === b ? d = 95 : (d = 10 * (1073741821 - b) - 10 * (1073741821 - d), d = 0 >= d ? 99 : 250 >= d ? 98 : 5250 >= d ? 97 : 95);
        if (null !== c) {
          var e = a.callbackPriority;
          if (a.callbackExpirationTime === b && e >= d) return;
          c !== Tf && Kf(c);
        }
        a.callbackExpirationTime = b;
        a.callbackPriority = d;
        b = 1073741823 === b ? eg(yj.bind(null, a)) : dg(d, Bj.bind(null, a), { timeout: 10 * (1073741821 - b) - $f() });
        a.callbackNode = b;
      }
    }
  }
  function Bj(a, b) {
    wj = 0;
    if (b) return b = Gg(), Cj(a, b), Z(a), null;
    var c = zj(a);
    if (0 !== c) {
      b = a.callbackNode;
      if ((W & (fj | gj)) !== V) throw Error(u(327));
      Dj();
      a === T && c === U || Ej(a, c);
      if (null !== X) {
        var d = W;
        W |= fj;
        var e = Fj();
        do
          try {
            Gj();
            break;
          } catch (h) {
            Hj(a, h);
          }
        while (1);
        ng();
        W = d;
        cj.current = e;
        if (S === hj) throw b = kj, Ej(a, c), xi(a, c), Z(a), b;
        if (null === X) switch (e = a.finishedWork = a.current.alternate, a.finishedExpirationTime = c, d = S, T = null, d) {
          case ti:
          case hj:
            throw Error(u(345));
          case ij:
            Cj(a, 2 < c ? 2 : c);
            break;
          case ui:
            xi(a, c);
            d = a.lastSuspendedTime;
            c === d && (a.nextKnownPendingLevel = Ij(e));
            if (1073741823 === lj && (e = Ti + pj - $f(), 10 < e)) {
              if (oj) {
                var f = a.lastPingedTime;
                if (0 === f || f >= c) {
                  a.lastPingedTime = c;
                  Ej(a, c);
                  break;
                }
              }
              f = zj(a);
              if (0 !== f && f !== c) break;
              if (0 !== d && d !== c) {
                a.lastPingedTime = d;
                break;
              }
              a.timeoutHandle = Hd(Jj.bind(null, a), e);
              break;
            }
            Jj(a);
            break;
          case vi:
            xi(a, c);
            d = a.lastSuspendedTime;
            c === d && (a.nextKnownPendingLevel = Ij(e));
            if (oj && (e = a.lastPingedTime, 0 === e || e >= c)) {
              a.lastPingedTime = c;
              Ej(a, c);
              break;
            }
            e = zj(a);
            if (0 !== e && e !== c) break;
            if (0 !== d && d !== c) {
              a.lastPingedTime = d;
              break;
            }
            1073741823 !== mj ? d = 10 * (1073741821 - mj) - $f() : 1073741823 === lj ? d = 0 : (d = 10 * (1073741821 - lj) - 5e3, e = $f(), c = 10 * (1073741821 - c) - e, d = e - d, 0 > d && (d = 0), d = (120 > d ? 120 : 480 > d ? 480 : 1080 > d ? 1080 : 1920 > d ? 1920 : 3e3 > d ? 3e3 : 4320 > d ? 4320 : 1960 * bj(d / 1960)) - d, c < d && (d = c));
            if (10 < d) {
              a.timeoutHandle = Hd(Jj.bind(null, a), d);
              break;
            }
            Jj(a);
            break;
          case jj:
            if (1073741823 !== lj && null !== nj) {
              f = lj;
              var g = nj;
              d = g.busyMinDurationMs | 0;
              0 >= d ? d = 0 : (e = g.busyDelayMs | 0, f = $f() - (10 * (1073741821 - f) - (g.timeoutMs | 0 || 5e3)), d = f <= e ? 0 : e + d - f);
              if (10 < d) {
                xi(a, c);
                a.timeoutHandle = Hd(Jj.bind(null, a), d);
                break;
              }
            }
            Jj(a);
            break;
          default:
            throw Error(u(329));
        }
        Z(a);
        if (a.callbackNode === b) return Bj.bind(null, a);
      }
    }
    return null;
  }
  function yj(a) {
    var b = a.lastExpiredTime;
    b = 0 !== b ? b : 1073741823;
    if ((W & (fj | gj)) !== V) throw Error(u(327));
    Dj();
    a === T && b === U || Ej(a, b);
    if (null !== X) {
      var c = W;
      W |= fj;
      var d = Fj();
      do
        try {
          Kj();
          break;
        } catch (e) {
          Hj(a, e);
        }
      while (1);
      ng();
      W = c;
      cj.current = d;
      if (S === hj) throw c = kj, Ej(a, b), xi(a, b), Z(a), c;
      if (null !== X) throw Error(u(261));
      a.finishedWork = a.current.alternate;
      a.finishedExpirationTime = b;
      T = null;
      Jj(a);
      Z(a);
    }
    return null;
  }
  function Lj() {
    if (null !== tj) {
      var a = tj;
      tj = null;
      a.forEach(function(a2, c) {
        Cj(c, a2);
        Z(c);
      });
      gg();
    }
  }
  function Mj(a, b) {
    var c = W;
    W |= 1;
    try {
      return a(b);
    } finally {
      W = c, W === V && gg();
    }
  }
  function Nj(a, b) {
    var c = W;
    W &= -2;
    W |= ej;
    try {
      return a(b);
    } finally {
      W = c, W === V && gg();
    }
  }
  function Ej(a, b) {
    a.finishedWork = null;
    a.finishedExpirationTime = 0;
    var c = a.timeoutHandle;
    -1 !== c && (a.timeoutHandle = -1, Id(c));
    if (null !== X) for (c = X.return; null !== c; ) {
      var d = c;
      switch (d.tag) {
        case 1:
          d = d.type.childContextTypes;
          null !== d && void 0 !== d && Df();
          break;
        case 3:
          eh();
          H(K);
          H(J);
          break;
        case 5:
          gh(d);
          break;
        case 4:
          eh();
          break;
        case 13:
          H(M);
          break;
        case 19:
          H(M);
          break;
        case 10:
          og(d);
      }
      c = c.return;
    }
    T = a;
    X = Sg(a.current, null);
    U = b;
    S = ti;
    kj = null;
    mj = lj = 1073741823;
    nj = null;
    wi = 0;
    oj = false;
  }
  function Hj(a, b) {
    do {
      try {
        ng();
        jh.current = sh;
        if (mh) for (var c = N.memoizedState; null !== c; ) {
          var d = c.queue;
          null !== d && (d.pending = null);
          c = c.next;
        }
        lh = 0;
        P = O = N = null;
        mh = false;
        if (null === X || null === X.return) return S = hj, kj = b, X = null;
        a: {
          var e = a, f = X.return, g = X, h = b;
          b = U;
          g.effectTag |= 2048;
          g.firstEffect = g.lastEffect = null;
          if (null !== h && "object" === typeof h && "function" === typeof h.then) {
            var k = h;
            if (0 === (g.mode & 2)) {
              var l = g.alternate;
              l ? (g.updateQueue = l.updateQueue, g.memoizedState = l.memoizedState, g.expirationTime = l.expirationTime) : (g.updateQueue = null, g.memoizedState = null);
            }
            var m = 0 !== (M.current & 1), p = f;
            do {
              var x;
              if (x = 13 === p.tag) {
                var z = p.memoizedState;
                if (null !== z) x = null !== z.dehydrated ? true : false;
                else {
                  var ca = p.memoizedProps;
                  x = void 0 === ca.fallback ? false : true !== ca.unstable_avoidThisFallback ? true : m ? false : true;
                }
              }
              if (x) {
                var D = p.updateQueue;
                if (null === D) {
                  var t = /* @__PURE__ */ new Set();
                  t.add(k);
                  p.updateQueue = t;
                } else D.add(k);
                if (0 === (p.mode & 2)) {
                  p.effectTag |= 64;
                  g.effectTag &= -2981;
                  if (1 === g.tag) if (null === g.alternate) g.tag = 17;
                  else {
                    var y = wg(1073741823, null);
                    y.tag = 2;
                    xg(g, y);
                  }
                  g.expirationTime = 1073741823;
                  break a;
                }
                h = void 0;
                g = b;
                var A = e.pingCache;
                null === A ? (A = e.pingCache = new Wi(), h = /* @__PURE__ */ new Set(), A.set(k, h)) : (h = A.get(k), void 0 === h && (h = /* @__PURE__ */ new Set(), A.set(k, h)));
                if (!h.has(g)) {
                  h.add(g);
                  var q = Oj.bind(null, e, k, g);
                  k.then(q, q);
                }
                p.effectTag |= 4096;
                p.expirationTime = b;
                break a;
              }
              p = p.return;
            } while (null !== p);
            h = Error((pb(g.type) || "A React component") + " suspended while rendering, but no fallback UI was specified.\n\nAdd a <Suspense fallback=...> component higher in the tree to provide a loading indicator or placeholder to display." + qb(g));
          }
          S !== jj && (S = ij);
          h = Ai(h, g);
          p = f;
          do {
            switch (p.tag) {
              case 3:
                k = h;
                p.effectTag |= 4096;
                p.expirationTime = b;
                var B = Xi(p, k, b);
                yg(p, B);
                break a;
              case 1:
                k = h;
                var w = p.type, ub = p.stateNode;
                if (0 === (p.effectTag & 64) && ("function" === typeof w.getDerivedStateFromError || null !== ub && "function" === typeof ub.componentDidCatch && (null === aj || !aj.has(ub)))) {
                  p.effectTag |= 4096;
                  p.expirationTime = b;
                  var vb = $i(p, k, b);
                  yg(p, vb);
                  break a;
                }
            }
            p = p.return;
          } while (null !== p);
        }
        X = Pj(X);
      } catch (Xc) {
        b = Xc;
        continue;
      }
      break;
    } while (1);
  }
  function Fj() {
    var a = cj.current;
    cj.current = sh;
    return null === a ? sh : a;
  }
  function Ag(a, b) {
    a < lj && 2 < a && (lj = a);
    null !== b && a < mj && 2 < a && (mj = a, nj = b);
  }
  function Bg(a) {
    a > wi && (wi = a);
  }
  function Kj() {
    for (; null !== X; ) X = Qj(X);
  }
  function Gj() {
    for (; null !== X && !Uf(); ) X = Qj(X);
  }
  function Qj(a) {
    var b = Rj(a.alternate, a, U);
    a.memoizedProps = a.pendingProps;
    null === b && (b = Pj(a));
    dj.current = null;
    return b;
  }
  function Pj(a) {
    X = a;
    do {
      var b = X.alternate;
      a = X.return;
      if (0 === (X.effectTag & 2048)) {
        b = si(b, X, U);
        if (1 === U || 1 !== X.childExpirationTime) {
          for (var c = 0, d = X.child; null !== d; ) {
            var e = d.expirationTime, f = d.childExpirationTime;
            e > c && (c = e);
            f > c && (c = f);
            d = d.sibling;
          }
          X.childExpirationTime = c;
        }
        if (null !== b) return b;
        null !== a && 0 === (a.effectTag & 2048) && (null === a.firstEffect && (a.firstEffect = X.firstEffect), null !== X.lastEffect && (null !== a.lastEffect && (a.lastEffect.nextEffect = X.firstEffect), a.lastEffect = X.lastEffect), 1 < X.effectTag && (null !== a.lastEffect ? a.lastEffect.nextEffect = X : a.firstEffect = X, a.lastEffect = X));
      } else {
        b = zi(X);
        if (null !== b) return b.effectTag &= 2047, b;
        null !== a && (a.firstEffect = a.lastEffect = null, a.effectTag |= 2048);
      }
      b = X.sibling;
      if (null !== b) return b;
      X = a;
    } while (null !== X);
    S === ti && (S = jj);
    return null;
  }
  function Ij(a) {
    var b = a.expirationTime;
    a = a.childExpirationTime;
    return b > a ? b : a;
  }
  function Jj(a) {
    var b = ag();
    cg(99, Sj.bind(null, a, b));
    return null;
  }
  function Sj(a, b) {
    do
      Dj();
    while (null !== rj);
    if ((W & (fj | gj)) !== V) throw Error(u(327));
    var c = a.finishedWork, d = a.finishedExpirationTime;
    if (null === c) return null;
    a.finishedWork = null;
    a.finishedExpirationTime = 0;
    if (c === a.current) throw Error(u(177));
    a.callbackNode = null;
    a.callbackExpirationTime = 0;
    a.callbackPriority = 90;
    a.nextKnownPendingLevel = 0;
    var e = Ij(c);
    a.firstPendingTime = e;
    d <= a.lastSuspendedTime ? a.firstSuspendedTime = a.lastSuspendedTime = a.nextKnownPendingLevel = 0 : d <= a.firstSuspendedTime && (a.firstSuspendedTime = d - 1);
    d <= a.lastPingedTime && (a.lastPingedTime = 0);
    d <= a.lastExpiredTime && (a.lastExpiredTime = 0);
    a === T && (X = T = null, U = 0);
    1 < c.effectTag ? null !== c.lastEffect ? (c.lastEffect.nextEffect = c, e = c.firstEffect) : e = c : e = c.firstEffect;
    if (null !== e) {
      var f = W;
      W |= gj;
      dj.current = null;
      Dd = fd;
      var g = xd();
      if (yd(g)) {
        if ("selectionStart" in g) var h = { start: g.selectionStart, end: g.selectionEnd };
        else a: {
          h = (h = g.ownerDocument) && h.defaultView || window;
          var k = h.getSelection && h.getSelection();
          if (k && 0 !== k.rangeCount) {
            h = k.anchorNode;
            var l = k.anchorOffset, m = k.focusNode;
            k = k.focusOffset;
            try {
              h.nodeType, m.nodeType;
            } catch (wb) {
              h = null;
              break a;
            }
            var p = 0, x = -1, z = -1, ca = 0, D = 0, t = g, y = null;
            b: for (; ; ) {
              for (var A; ; ) {
                t !== h || 0 !== l && 3 !== t.nodeType || (x = p + l);
                t !== m || 0 !== k && 3 !== t.nodeType || (z = p + k);
                3 === t.nodeType && (p += t.nodeValue.length);
                if (null === (A = t.firstChild)) break;
                y = t;
                t = A;
              }
              for (; ; ) {
                if (t === g) break b;
                y === h && ++ca === l && (x = p);
                y === m && ++D === k && (z = p);
                if (null !== (A = t.nextSibling)) break;
                t = y;
                y = t.parentNode;
              }
              t = A;
            }
            h = -1 === x || -1 === z ? null : { start: x, end: z };
          } else h = null;
        }
        h = h || { start: 0, end: 0 };
      } else h = null;
      Ed = { activeElementDetached: null, focusedElem: g, selectionRange: h };
      fd = false;
      Y = e;
      do
        try {
          Tj();
        } catch (wb) {
          if (null === Y) throw Error(u(330));
          Ei(Y, wb);
          Y = Y.nextEffect;
        }
      while (null !== Y);
      Y = e;
      do
        try {
          for (g = a, h = b; null !== Y; ) {
            var q = Y.effectTag;
            q & 16 && Rb(Y.stateNode, "");
            if (q & 128) {
              var B = Y.alternate;
              if (null !== B) {
                var w = B.ref;
                null !== w && ("function" === typeof w ? w(null) : w.current = null);
              }
            }
            switch (q & 1038) {
              case 2:
                Pi(Y);
                Y.effectTag &= -3;
                break;
              case 6:
                Pi(Y);
                Y.effectTag &= -3;
                Si(Y.alternate, Y);
                break;
              case 1024:
                Y.effectTag &= -1025;
                break;
              case 1028:
                Y.effectTag &= -1025;
                Si(Y.alternate, Y);
                break;
              case 4:
                Si(Y.alternate, Y);
                break;
              case 8:
                l = Y, Mi(g, l, h), Ni(l);
            }
            Y = Y.nextEffect;
          }
        } catch (wb) {
          if (null === Y) throw Error(u(330));
          Ei(Y, wb);
          Y = Y.nextEffect;
        }
      while (null !== Y);
      w = Ed;
      B = xd();
      q = w.focusedElem;
      h = w.selectionRange;
      if (B !== q && q && q.ownerDocument && wd(q.ownerDocument.documentElement, q)) {
        null !== h && yd(q) && (B = h.start, w = h.end, void 0 === w && (w = B), "selectionStart" in q ? (q.selectionStart = B, q.selectionEnd = Math.min(w, q.value.length)) : (w = (B = q.ownerDocument || document) && B.defaultView || window, w.getSelection && (w = w.getSelection(), l = q.textContent.length, g = Math.min(h.start, l), h = void 0 === h.end ? g : Math.min(h.end, l), !w.extend && g > h && (l = h, h = g, g = l), l = vd(q, g), m = vd(q, h), l && m && (1 !== w.rangeCount || w.anchorNode !== l.node || w.anchorOffset !== l.offset || w.focusNode !== m.node || w.focusOffset !== m.offset) && (B = B.createRange(), B.setStart(l.node, l.offset), w.removeAllRanges(), g > h ? (w.addRange(B), w.extend(m.node, m.offset)) : (B.setEnd(m.node, m.offset), w.addRange(B))))));
        B = [];
        for (w = q; w = w.parentNode; ) 1 === w.nodeType && B.push({
          element: w,
          left: w.scrollLeft,
          top: w.scrollTop
        });
        "function" === typeof q.focus && q.focus();
        for (q = 0; q < B.length; q++) w = B[q], w.element.scrollLeft = w.left, w.element.scrollTop = w.top;
      }
      fd = !!Dd;
      Ed = Dd = null;
      a.current = c;
      Y = e;
      do
        try {
          for (q = a; null !== Y; ) {
            var ub = Y.effectTag;
            ub & 36 && Ji(q, Y.alternate, Y);
            if (ub & 128) {
              B = void 0;
              var vb = Y.ref;
              if (null !== vb) {
                var Xc = Y.stateNode;
                switch (Y.tag) {
                  case 5:
                    B = Xc;
                    break;
                  default:
                    B = Xc;
                }
                "function" === typeof vb ? vb(B) : vb.current = B;
              }
            }
            Y = Y.nextEffect;
          }
        } catch (wb) {
          if (null === Y) throw Error(u(330));
          Ei(Y, wb);
          Y = Y.nextEffect;
        }
      while (null !== Y);
      Y = null;
      Vf();
      W = f;
    } else a.current = c;
    if (qj) qj = false, rj = a, sj = b;
    else for (Y = e; null !== Y; ) b = Y.nextEffect, Y.nextEffect = null, Y = b;
    b = a.firstPendingTime;
    0 === b && (aj = null);
    1073741823 === b ? a === vj ? uj++ : (uj = 0, vj = a) : uj = 0;
    "function" === typeof Uj && Uj(c.stateNode, d);
    Z(a);
    if (Yi) throw Yi = false, a = Zi, Zi = null, a;
    if ((W & ej) !== V) return null;
    gg();
    return null;
  }
  function Tj() {
    for (; null !== Y; ) {
      var a = Y.effectTag;
      0 !== (a & 256) && Gi(Y.alternate, Y);
      0 === (a & 512) || qj || (qj = true, dg(97, function() {
        Dj();
        return null;
      }));
      Y = Y.nextEffect;
    }
  }
  function Dj() {
    if (90 !== sj) {
      var a = 97 < sj ? 97 : sj;
      sj = 90;
      return cg(a, Vj);
    }
  }
  function Vj() {
    if (null === rj) return false;
    var a = rj;
    rj = null;
    if ((W & (fj | gj)) !== V) throw Error(u(331));
    var b = W;
    W |= gj;
    for (a = a.current.firstEffect; null !== a; ) {
      try {
        var c = a;
        if (0 !== (c.effectTag & 512)) switch (c.tag) {
          case 0:
          case 11:
          case 15:
          case 22:
            Hi(5, c), Ii(5, c);
        }
      } catch (d) {
        if (null === a) throw Error(u(330));
        Ei(a, d);
      }
      c = a.nextEffect;
      a.nextEffect = null;
      a = c;
    }
    W = b;
    gg();
    return true;
  }
  function Wj(a, b, c) {
    b = Ai(c, b);
    b = Xi(a, b, 1073741823);
    xg(a, b);
    a = xj(a, 1073741823);
    null !== a && Z(a);
  }
  function Ei(a, b) {
    if (3 === a.tag) Wj(a, a, b);
    else for (var c = a.return; null !== c; ) {
      if (3 === c.tag) {
        Wj(c, a, b);
        break;
      } else if (1 === c.tag) {
        var d = c.stateNode;
        if ("function" === typeof c.type.getDerivedStateFromError || "function" === typeof d.componentDidCatch && (null === aj || !aj.has(d))) {
          a = Ai(b, a);
          a = $i(c, a, 1073741823);
          xg(c, a);
          c = xj(c, 1073741823);
          null !== c && Z(c);
          break;
        }
      }
      c = c.return;
    }
  }
  function Oj(a, b, c) {
    var d = a.pingCache;
    null !== d && d.delete(b);
    T === a && U === c ? S === vi || S === ui && 1073741823 === lj && $f() - Ti < pj ? Ej(a, U) : oj = true : Aj(a, c) && (b = a.lastPingedTime, 0 !== b && b < c || (a.lastPingedTime = c, Z(a)));
  }
  function Vi(a, b) {
    var c = a.stateNode;
    null !== c && c.delete(b);
    b = 0;
    0 === b && (b = Gg(), b = Hg(b, a, null));
    a = xj(a, b);
    null !== a && Z(a);
  }
  var Rj;
  Rj = function(a, b, c) {
    var d = b.expirationTime;
    if (null !== a) {
      var e = b.pendingProps;
      if (a.memoizedProps !== e || K.current) rg = true;
      else {
        if (d < c) {
          rg = false;
          switch (b.tag) {
            case 3:
              hi(b);
              Xh();
              break;
            case 5:
              fh(b);
              if (b.mode & 4 && 1 !== c && e.hidden) return b.expirationTime = b.childExpirationTime = 1, null;
              break;
            case 1:
              L(b.type) && Gf(b);
              break;
            case 4:
              dh(b, b.stateNode.containerInfo);
              break;
            case 10:
              d = b.memoizedProps.value;
              e = b.type._context;
              I(jg, e._currentValue);
              e._currentValue = d;
              break;
            case 13:
              if (null !== b.memoizedState) {
                d = b.child.childExpirationTime;
                if (0 !== d && d >= c) return ji(a, b, c);
                I(M, M.current & 1);
                b = $h(a, b, c);
                return null !== b ? b.sibling : null;
              }
              I(M, M.current & 1);
              break;
            case 19:
              d = b.childExpirationTime >= c;
              if (0 !== (a.effectTag & 64)) {
                if (d) return mi(a, b, c);
                b.effectTag |= 64;
              }
              e = b.memoizedState;
              null !== e && (e.rendering = null, e.tail = null);
              I(M, M.current);
              if (!d) return null;
          }
          return $h(a, b, c);
        }
        rg = false;
      }
    } else rg = false;
    b.expirationTime = 0;
    switch (b.tag) {
      case 2:
        d = b.type;
        null !== a && (a.alternate = null, b.alternate = null, b.effectTag |= 2);
        a = b.pendingProps;
        e = Cf(b, J.current);
        qg(b, c);
        e = oh(
          null,
          b,
          d,
          a,
          e,
          c
        );
        b.effectTag |= 1;
        if ("object" === typeof e && null !== e && "function" === typeof e.render && void 0 === e.$$typeof) {
          b.tag = 1;
          b.memoizedState = null;
          b.updateQueue = null;
          if (L(d)) {
            var f = true;
            Gf(b);
          } else f = false;
          b.memoizedState = null !== e.state && void 0 !== e.state ? e.state : null;
          ug(b);
          var g = d.getDerivedStateFromProps;
          "function" === typeof g && Fg(b, d, g, a);
          e.updater = Jg;
          b.stateNode = e;
          e._reactInternalFiber = b;
          Ng(b, d, a, c);
          b = gi(null, b, d, true, f, c);
        } else b.tag = 0, R(null, b, e, c), b = b.child;
        return b;
      case 16:
        a: {
          e = b.elementType;
          null !== a && (a.alternate = null, b.alternate = null, b.effectTag |= 2);
          a = b.pendingProps;
          ob(e);
          if (1 !== e._status) throw e._result;
          e = e._result;
          b.type = e;
          f = b.tag = Xj(e);
          a = ig(e, a);
          switch (f) {
            case 0:
              b = di(null, b, e, a, c);
              break a;
            case 1:
              b = fi(null, b, e, a, c);
              break a;
            case 11:
              b = Zh(null, b, e, a, c);
              break a;
            case 14:
              b = ai(null, b, e, ig(e.type, a), d, c);
              break a;
          }
          throw Error(u(306, e, ""));
        }
        return b;
      case 0:
        return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : ig(d, e), di(a, b, d, e, c);
      case 1:
        return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : ig(d, e), fi(a, b, d, e, c);
      case 3:
        hi(b);
        d = b.updateQueue;
        if (null === a || null === d) throw Error(u(282));
        d = b.pendingProps;
        e = b.memoizedState;
        e = null !== e ? e.element : null;
        vg(a, b);
        zg(b, d, null, c);
        d = b.memoizedState.element;
        if (d === e) Xh(), b = $h(a, b, c);
        else {
          if (e = b.stateNode.hydrate) Ph = Jd(b.stateNode.containerInfo.firstChild), Oh = b, e = Qh = true;
          if (e) for (c = Yg(b, null, d, c), b.child = c; c; ) c.effectTag = c.effectTag & -3 | 1024, c = c.sibling;
          else R(a, b, d, c), Xh();
          b = b.child;
        }
        return b;
      case 5:
        return fh(b), null === a && Uh(b), d = b.type, e = b.pendingProps, f = null !== a ? a.memoizedProps : null, g = e.children, Gd(d, e) ? g = null : null !== f && Gd(d, f) && (b.effectTag |= 16), ei(a, b), b.mode & 4 && 1 !== c && e.hidden ? (b.expirationTime = b.childExpirationTime = 1, b = null) : (R(a, b, g, c), b = b.child), b;
      case 6:
        return null === a && Uh(b), null;
      case 13:
        return ji(a, b, c);
      case 4:
        return dh(b, b.stateNode.containerInfo), d = b.pendingProps, null === a ? b.child = Xg(b, null, d, c) : R(a, b, d, c), b.child;
      case 11:
        return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : ig(d, e), Zh(a, b, d, e, c);
      case 7:
        return R(a, b, b.pendingProps, c), b.child;
      case 8:
        return R(
          a,
          b,
          b.pendingProps.children,
          c
        ), b.child;
      case 12:
        return R(a, b, b.pendingProps.children, c), b.child;
      case 10:
        a: {
          d = b.type._context;
          e = b.pendingProps;
          g = b.memoizedProps;
          f = e.value;
          var h = b.type._context;
          I(jg, h._currentValue);
          h._currentValue = f;
          if (null !== g) if (h = g.value, f = $e(h, f) ? 0 : ("function" === typeof d._calculateChangedBits ? d._calculateChangedBits(h, f) : 1073741823) | 0, 0 === f) {
            if (g.children === e.children && !K.current) {
              b = $h(a, b, c);
              break a;
            }
          } else for (h = b.child, null !== h && (h.return = b); null !== h; ) {
            var k = h.dependencies;
            if (null !== k) {
              g = h.child;
              for (var l = k.firstContext; null !== l; ) {
                if (l.context === d && 0 !== (l.observedBits & f)) {
                  1 === h.tag && (l = wg(c, null), l.tag = 2, xg(h, l));
                  h.expirationTime < c && (h.expirationTime = c);
                  l = h.alternate;
                  null !== l && l.expirationTime < c && (l.expirationTime = c);
                  pg(h.return, c);
                  k.expirationTime < c && (k.expirationTime = c);
                  break;
                }
                l = l.next;
              }
            } else g = 10 === h.tag ? h.type === b.type ? null : h.child : h.child;
            if (null !== g) g.return = h;
            else for (g = h; null !== g; ) {
              if (g === b) {
                g = null;
                break;
              }
              h = g.sibling;
              if (null !== h) {
                h.return = g.return;
                g = h;
                break;
              }
              g = g.return;
            }
            h = g;
          }
          R(a, b, e.children, c);
          b = b.child;
        }
        return b;
      case 9:
        return e = b.type, f = b.pendingProps, d = f.children, qg(b, c), e = sg(e, f.unstable_observedBits), d = d(e), b.effectTag |= 1, R(a, b, d, c), b.child;
      case 14:
        return e = b.type, f = ig(e, b.pendingProps), f = ig(e.type, f), ai(a, b, e, f, d, c);
      case 15:
        return ci(a, b, b.type, b.pendingProps, d, c);
      case 17:
        return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : ig(d, e), null !== a && (a.alternate = null, b.alternate = null, b.effectTag |= 2), b.tag = 1, L(d) ? (a = true, Gf(b)) : a = false, qg(b, c), Lg(b, d, e), Ng(b, d, e, c), gi(
          null,
          b,
          d,
          true,
          a,
          c
        );
      case 19:
        return mi(a, b, c);
    }
    throw Error(u(156, b.tag));
  };
  var Uj = null, Li = null;
  function Yj(a) {
    if ("undefined" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) return false;
    var b = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (b.isDisabled || !b.supportsFiber) return true;
    try {
      var c = b.inject(a);
      Uj = function(a2) {
        try {
          b.onCommitFiberRoot(c, a2, void 0, 64 === (a2.current.effectTag & 64));
        } catch (e) {
        }
      };
      Li = function(a2) {
        try {
          b.onCommitFiberUnmount(c, a2);
        } catch (e) {
        }
      };
    } catch (d) {
    }
    return true;
  }
  function Zj(a, b, c, d) {
    this.tag = a;
    this.key = c;
    this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null;
    this.index = 0;
    this.ref = null;
    this.pendingProps = b;
    this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null;
    this.mode = d;
    this.effectTag = 0;
    this.lastEffect = this.firstEffect = this.nextEffect = null;
    this.childExpirationTime = this.expirationTime = 0;
    this.alternate = null;
  }
  function Sh(a, b, c, d) {
    return new Zj(a, b, c, d);
  }
  function bi(a) {
    a = a.prototype;
    return !(!a || !a.isReactComponent);
  }
  function Xj(a) {
    if ("function" === typeof a) return bi(a) ? 1 : 0;
    if (void 0 !== a && null !== a) {
      a = a.$$typeof;
      if (a === gb) return 11;
      if (a === jb) return 14;
    }
    return 2;
  }
  function Sg(a, b) {
    var c = a.alternate;
    null === c ? (c = Sh(a.tag, b, a.key, a.mode), c.elementType = a.elementType, c.type = a.type, c.stateNode = a.stateNode, c.alternate = a, a.alternate = c) : (c.pendingProps = b, c.effectTag = 0, c.nextEffect = null, c.firstEffect = null, c.lastEffect = null);
    c.childExpirationTime = a.childExpirationTime;
    c.expirationTime = a.expirationTime;
    c.child = a.child;
    c.memoizedProps = a.memoizedProps;
    c.memoizedState = a.memoizedState;
    c.updateQueue = a.updateQueue;
    b = a.dependencies;
    c.dependencies = null === b ? null : {
      expirationTime: b.expirationTime,
      firstContext: b.firstContext,
      responders: b.responders
    };
    c.sibling = a.sibling;
    c.index = a.index;
    c.ref = a.ref;
    return c;
  }
  function Ug(a, b, c, d, e, f) {
    var g = 2;
    d = a;
    if ("function" === typeof a) bi(a) && (g = 1);
    else if ("string" === typeof a) g = 5;
    else a: switch (a) {
      case ab:
        return Wg(c.children, e, f, b);
      case fb:
        g = 8;
        e |= 7;
        break;
      case bb:
        g = 8;
        e |= 1;
        break;
      case cb:
        return a = Sh(12, c, b, e | 8), a.elementType = cb, a.type = cb, a.expirationTime = f, a;
      case hb:
        return a = Sh(13, c, b, e), a.type = hb, a.elementType = hb, a.expirationTime = f, a;
      case ib:
        return a = Sh(19, c, b, e), a.elementType = ib, a.expirationTime = f, a;
      default:
        if ("object" === typeof a && null !== a) switch (a.$$typeof) {
          case db:
            g = 10;
            break a;
          case eb:
            g = 9;
            break a;
          case gb:
            g = 11;
            break a;
          case jb:
            g = 14;
            break a;
          case kb:
            g = 16;
            d = null;
            break a;
          case lb:
            g = 22;
            break a;
        }
        throw Error(u(130, null == a ? a : typeof a, ""));
    }
    b = Sh(g, c, b, e);
    b.elementType = a;
    b.type = d;
    b.expirationTime = f;
    return b;
  }
  function Wg(a, b, c, d) {
    a = Sh(7, a, d, b);
    a.expirationTime = c;
    return a;
  }
  function Tg(a, b, c) {
    a = Sh(6, a, null, b);
    a.expirationTime = c;
    return a;
  }
  function Vg(a, b, c) {
    b = Sh(4, null !== a.children ? a.children : [], a.key, b);
    b.expirationTime = c;
    b.stateNode = { containerInfo: a.containerInfo, pendingChildren: null, implementation: a.implementation };
    return b;
  }
  function ak(a, b, c) {
    this.tag = b;
    this.current = null;
    this.containerInfo = a;
    this.pingCache = this.pendingChildren = null;
    this.finishedExpirationTime = 0;
    this.finishedWork = null;
    this.timeoutHandle = -1;
    this.pendingContext = this.context = null;
    this.hydrate = c;
    this.callbackNode = null;
    this.callbackPriority = 90;
    this.lastExpiredTime = this.lastPingedTime = this.nextKnownPendingLevel = this.lastSuspendedTime = this.firstSuspendedTime = this.firstPendingTime = 0;
  }
  function Aj(a, b) {
    var c = a.firstSuspendedTime;
    a = a.lastSuspendedTime;
    return 0 !== c && c >= b && a <= b;
  }
  function xi(a, b) {
    var c = a.firstSuspendedTime, d = a.lastSuspendedTime;
    c < b && (a.firstSuspendedTime = b);
    if (d > b || 0 === c) a.lastSuspendedTime = b;
    b <= a.lastPingedTime && (a.lastPingedTime = 0);
    b <= a.lastExpiredTime && (a.lastExpiredTime = 0);
  }
  function yi(a, b) {
    b > a.firstPendingTime && (a.firstPendingTime = b);
    var c = a.firstSuspendedTime;
    0 !== c && (b >= c ? a.firstSuspendedTime = a.lastSuspendedTime = a.nextKnownPendingLevel = 0 : b >= a.lastSuspendedTime && (a.lastSuspendedTime = b + 1), b > a.nextKnownPendingLevel && (a.nextKnownPendingLevel = b));
  }
  function Cj(a, b) {
    var c = a.lastExpiredTime;
    if (0 === c || c > b) a.lastExpiredTime = b;
  }
  function bk(a, b, c, d) {
    var e = b.current, f = Gg(), g = Dg.suspense;
    f = Hg(f, e, g);
    a: if (c) {
      c = c._reactInternalFiber;
      b: {
        if (dc(c) !== c || 1 !== c.tag) throw Error(u(170));
        var h = c;
        do {
          switch (h.tag) {
            case 3:
              h = h.stateNode.context;
              break b;
            case 1:
              if (L(h.type)) {
                h = h.stateNode.__reactInternalMemoizedMergedChildContext;
                break b;
              }
          }
          h = h.return;
        } while (null !== h);
        throw Error(u(171));
      }
      if (1 === c.tag) {
        var k = c.type;
        if (L(k)) {
          c = Ff(c, k, h);
          break a;
        }
      }
      c = h;
    } else c = Af;
    null === b.context ? b.context = c : b.pendingContext = c;
    b = wg(f, g);
    b.payload = { element: a };
    d = void 0 === d ? null : d;
    null !== d && (b.callback = d);
    xg(e, b);
    Ig(e, f);
    return f;
  }
  function ck(a) {
    a = a.current;
    if (!a.child) return null;
    switch (a.child.tag) {
      case 5:
        return a.child.stateNode;
      default:
        return a.child.stateNode;
    }
  }
  function dk(a, b) {
    a = a.memoizedState;
    null !== a && null !== a.dehydrated && a.retryTime < b && (a.retryTime = b);
  }
  function ek(a, b) {
    dk(a, b);
    (a = a.alternate) && dk(a, b);
  }
  function fk(a, b, c) {
    c = null != c && true === c.hydrate;
    var d = new ak(a, b, c), e = Sh(3, null, null, 2 === b ? 7 : 1 === b ? 3 : 0);
    d.current = e;
    e.stateNode = d;
    ug(e);
    a[Od] = d.current;
    c && 0 !== b && Jc(a, 9 === a.nodeType ? a : a.ownerDocument);
    this._internalRoot = d;
  }
  fk.prototype.render = function(a) {
    bk(a, this._internalRoot, null, null);
  };
  fk.prototype.unmount = function() {
    var a = this._internalRoot, b = a.containerInfo;
    bk(null, a, null, function() {
      b[Od] = null;
    });
  };
  function gk(a) {
    return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType && (8 !== a.nodeType || " react-mount-point-unstable " !== a.nodeValue));
  }
  function hk(a, b) {
    b || (b = a ? 9 === a.nodeType ? a.documentElement : a.firstChild : null, b = !(!b || 1 !== b.nodeType || !b.hasAttribute("data-reactroot")));
    if (!b) for (var c; c = a.lastChild; ) a.removeChild(c);
    return new fk(a, 0, b ? { hydrate: true } : void 0);
  }
  function ik(a, b, c, d, e) {
    var f = c._reactRootContainer;
    if (f) {
      var g = f._internalRoot;
      if ("function" === typeof e) {
        var h = e;
        e = function() {
          var a2 = ck(g);
          h.call(a2);
        };
      }
      bk(b, g, a, e);
    } else {
      f = c._reactRootContainer = hk(c, d);
      g = f._internalRoot;
      if ("function" === typeof e) {
        var k = e;
        e = function() {
          var a2 = ck(g);
          k.call(a2);
        };
      }
      Nj(function() {
        bk(b, g, a, e);
      });
    }
    return ck(g);
  }
  function jk(a, b, c) {
    var d = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
    return { $$typeof: $a, key: null == d ? null : "" + d, children: a, containerInfo: b, implementation: c };
  }
  wc = function(a) {
    if (13 === a.tag) {
      var b = hg(Gg(), 150, 100);
      Ig(a, b);
      ek(a, b);
    }
  };
  xc = function(a) {
    13 === a.tag && (Ig(a, 3), ek(a, 3));
  };
  yc = function(a) {
    if (13 === a.tag) {
      var b = Gg();
      b = Hg(b, a, null);
      Ig(a, b);
      ek(a, b);
    }
  };
  za = function(a, b, c) {
    switch (b) {
      case "input":
        Cb(a, c);
        b = c.name;
        if ("radio" === c.type && null != b) {
          for (c = a; c.parentNode; ) c = c.parentNode;
          c = c.querySelectorAll("input[name=" + JSON.stringify("" + b) + '][type="radio"]');
          for (b = 0; b < c.length; b++) {
            var d = c[b];
            if (d !== a && d.form === a.form) {
              var e = Qd(d);
              if (!e) throw Error(u(90));
              yb(d);
              Cb(d, e);
            }
          }
        }
        break;
      case "textarea":
        Kb(a, c);
        break;
      case "select":
        b = c.value, null != b && Hb(a, !!c.multiple, b, false);
    }
  };
  Fa = Mj;
  Ga = function(a, b, c, d, e) {
    var f = W;
    W |= 4;
    try {
      return cg(98, a.bind(null, b, c, d, e));
    } finally {
      W = f, W === V && gg();
    }
  };
  Ha = function() {
    (W & (1 | fj | gj)) === V && (Lj(), Dj());
  };
  Ia = function(a, b) {
    var c = W;
    W |= 2;
    try {
      return a(b);
    } finally {
      W = c, W === V && gg();
    }
  };
  function kk(a, b) {
    var c = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
    if (!gk(b)) throw Error(u(200));
    return jk(a, b, null, c);
  }
  var lk = { Events: [Nc, Pd, Qd, xa, ta, Xd, function(a) {
    jc(a, Wd);
  }, Da, Ea, id, mc, Dj, { current: false }] };
  (function(a) {
    var b = a.findFiberByHostInstance;
    return Yj(n({}, a, { overrideHookState: null, overrideProps: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: Wa.ReactCurrentDispatcher, findHostInstanceByFiber: function(a2) {
      a2 = hc(a2);
      return null === a2 ? null : a2.stateNode;
    }, findFiberByHostInstance: function(a2) {
      return b ? b(a2) : null;
    }, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null }));
  })({
    findFiberByHostInstance: tc,
    bundleType: 0,
    version: "16.14.0",
    rendererPackageName: "react-dom"
  });
  reactDom_production_min.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = lk;
  reactDom_production_min.createPortal = kk;
  reactDom_production_min.findDOMNode = function(a) {
    if (null == a) return null;
    if (1 === a.nodeType) return a;
    var b = a._reactInternalFiber;
    if (void 0 === b) {
      if ("function" === typeof a.render) throw Error(u(188));
      throw Error(u(268, Object.keys(a)));
    }
    a = hc(b);
    a = null === a ? null : a.stateNode;
    return a;
  };
  reactDom_production_min.flushSync = function(a, b) {
    if ((W & (fj | gj)) !== V) throw Error(u(187));
    var c = W;
    W |= 1;
    try {
      return cg(99, a.bind(null, b));
    } finally {
      W = c, gg();
    }
  };
  reactDom_production_min.hydrate = function(a, b, c) {
    if (!gk(b)) throw Error(u(200));
    return ik(null, a, b, true, c);
  };
  reactDom_production_min.render = function(a, b, c) {
    if (!gk(b)) throw Error(u(200));
    return ik(null, a, b, false, c);
  };
  reactDom_production_min.unmountComponentAtNode = function(a) {
    if (!gk(a)) throw Error(u(40));
    return a._reactRootContainer ? (Nj(function() {
      ik(null, null, a, false, function() {
        a._reactRootContainer = null;
        a[Od] = null;
      });
    }), true) : false;
  };
  reactDom_production_min.unstable_batchedUpdates = Mj;
  reactDom_production_min.unstable_createPortal = function(a, b) {
    return kk(a, b, 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null);
  };
  reactDom_production_min.unstable_renderSubtreeIntoContainer = function(a, b, c, d) {
    if (!gk(c)) throw Error(u(200));
    if (null == a || void 0 === a._reactInternalFiber) throw Error(u(38));
    return ik(a, b, c, false, d);
  };
  reactDom_production_min.version = "16.14.0";
  return reactDom_production_min;
}
var hasRequiredReactDom;
function requireReactDom() {
  if (hasRequiredReactDom) return reactDom.exports;
  hasRequiredReactDom = 1;
  function checkDCE() {
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") {
      return;
    }
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
    } catch (err) {
      console.error(err);
    }
  }
  {
    checkDCE();
    reactDom.exports = requireReactDom_production_min();
  }
  return reactDom.exports;
}
var reactDomExports = requireReactDom();
var reactExports = requireReact();
const React = /* @__PURE__ */ getDefaultExportFromCjs(reactExports);
function _setPrototypeOf(t, e) {
  return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t2, e2) {
    return t2.__proto__ = e2, t2;
  }, _setPrototypeOf(t, e);
}
function _inheritsLoose(t, o) {
  t.prototype = Object.create(o.prototype), t.prototype.constructor = t, _setPrototypeOf(t, o);
}
var propTypes = { exports: {} };
var ReactPropTypesSecret_1;
var hasRequiredReactPropTypesSecret;
function requireReactPropTypesSecret() {
  if (hasRequiredReactPropTypesSecret) return ReactPropTypesSecret_1;
  hasRequiredReactPropTypesSecret = 1;
  var ReactPropTypesSecret = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
  ReactPropTypesSecret_1 = ReactPropTypesSecret;
  return ReactPropTypesSecret_1;
}
var factoryWithThrowingShims;
var hasRequiredFactoryWithThrowingShims;
function requireFactoryWithThrowingShims() {
  if (hasRequiredFactoryWithThrowingShims) return factoryWithThrowingShims;
  hasRequiredFactoryWithThrowingShims = 1;
  var ReactPropTypesSecret = /* @__PURE__ */ requireReactPropTypesSecret();
  function emptyFunction() {
  }
  function emptyFunctionWithReset() {
  }
  emptyFunctionWithReset.resetWarningCache = emptyFunction;
  factoryWithThrowingShims = function() {
    function shim(props, propName, componentName, location, propFullName, secret) {
      if (secret === ReactPropTypesSecret) {
        return;
      }
      var err = new Error(
        "Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types"
      );
      err.name = "Invariant Violation";
      throw err;
    }
    shim.isRequired = shim;
    function getShim() {
      return shim;
    }
    var ReactPropTypes = {
      array: shim,
      bigint: shim,
      bool: shim,
      func: shim,
      number: shim,
      object: shim,
      string: shim,
      symbol: shim,
      any: shim,
      arrayOf: getShim,
      element: shim,
      elementType: shim,
      instanceOf: getShim,
      node: shim,
      objectOf: getShim,
      oneOf: getShim,
      oneOfType: getShim,
      shape: getShim,
      exact: getShim,
      checkPropTypes: emptyFunctionWithReset,
      resetWarningCache: emptyFunction
    };
    ReactPropTypes.PropTypes = ReactPropTypes;
    return ReactPropTypes;
  };
  return factoryWithThrowingShims;
}
var hasRequiredPropTypes;
function requirePropTypes() {
  if (hasRequiredPropTypes) return propTypes.exports;
  hasRequiredPropTypes = 1;
  {
    propTypes.exports = /* @__PURE__ */ requireFactoryWithThrowingShims()();
  }
  return propTypes.exports;
}
var propTypesExports = /* @__PURE__ */ requirePropTypes();
const PropTypes = /* @__PURE__ */ getDefaultExportFromCjs(propTypesExports);
var subscriptionShape = PropTypes.shape({
  trySubscribe: PropTypes.func.isRequired,
  tryUnsubscribe: PropTypes.func.isRequired,
  notifyNestedSubs: PropTypes.func.isRequired,
  isSubscribed: PropTypes.func.isRequired
});
var storeShape = PropTypes.shape({
  subscribe: PropTypes.func.isRequired,
  dispatch: PropTypes.func.isRequired,
  getState: PropTypes.func.isRequired
});
typeof React.forwardRef !== "undefined";
function createProvider(storeKey) {
  var _Provider$childContex;
  if (storeKey === void 0) {
    storeKey = "store";
  }
  var subscriptionKey = storeKey + "Subscription";
  var Provider2 = /* @__PURE__ */ (function(_Component) {
    _inheritsLoose(Provider22, _Component);
    var _proto = Provider22.prototype;
    _proto.getChildContext = function getChildContext() {
      var _ref;
      return _ref = {}, _ref[storeKey] = this[storeKey], _ref[subscriptionKey] = null, _ref;
    };
    function Provider22(props, context) {
      var _this;
      _this = _Component.call(this, props, context) || this;
      _this[storeKey] = props.store;
      return _this;
    }
    _proto.render = function render() {
      return reactExports.Children.only(this.props.children);
    };
    return Provider22;
  })(reactExports.Component);
  Provider2.propTypes = {
    store: storeShape.isRequired,
    children: PropTypes.element.isRequired
  };
  Provider2.childContextTypes = (_Provider$childContex = {}, _Provider$childContex[storeKey] = storeShape.isRequired, _Provider$childContex[subscriptionKey] = subscriptionShape, _Provider$childContex);
  return Provider2;
}
const Provider = createProvider();
function _assertThisInitialized(e) {
  if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return e;
}
function _extends$5() {
  return _extends$5 = Object.assign ? Object.assign.bind() : function(n) {
    for (var e = 1; e < arguments.length; e++) {
      var t = arguments[e];
      for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
    }
    return n;
  }, _extends$5.apply(null, arguments);
}
function _objectWithoutPropertiesLoose(r, e) {
  if (null == r) return {};
  var t = {};
  for (var n in r) if ({}.hasOwnProperty.call(r, n)) {
    if (-1 !== e.indexOf(n)) continue;
    t[n] = r[n];
  }
  return t;
}
var reactIs = { exports: {} };
var reactIs_production_min = {};
var hasRequiredReactIs_production_min;
function requireReactIs_production_min() {
  if (hasRequiredReactIs_production_min) return reactIs_production_min;
  hasRequiredReactIs_production_min = 1;
  var b = "function" === typeof Symbol && Symbol.for, c = b ? /* @__PURE__ */ Symbol.for("react.element") : 60103, d = b ? /* @__PURE__ */ Symbol.for("react.portal") : 60106, e = b ? /* @__PURE__ */ Symbol.for("react.fragment") : 60107, f = b ? /* @__PURE__ */ Symbol.for("react.strict_mode") : 60108, g = b ? /* @__PURE__ */ Symbol.for("react.profiler") : 60114, h = b ? /* @__PURE__ */ Symbol.for("react.provider") : 60109, k = b ? /* @__PURE__ */ Symbol.for("react.context") : 60110, l = b ? /* @__PURE__ */ Symbol.for("react.async_mode") : 60111, m = b ? /* @__PURE__ */ Symbol.for("react.concurrent_mode") : 60111, n = b ? /* @__PURE__ */ Symbol.for("react.forward_ref") : 60112, p = b ? /* @__PURE__ */ Symbol.for("react.suspense") : 60113, q = b ? /* @__PURE__ */ Symbol.for("react.suspense_list") : 60120, r = b ? /* @__PURE__ */ Symbol.for("react.memo") : 60115, t = b ? /* @__PURE__ */ Symbol.for("react.lazy") : 60116, v = b ? /* @__PURE__ */ Symbol.for("react.block") : 60121, w = b ? /* @__PURE__ */ Symbol.for("react.fundamental") : 60117, x = b ? /* @__PURE__ */ Symbol.for("react.responder") : 60118, y = b ? /* @__PURE__ */ Symbol.for("react.scope") : 60119;
  function z(a) {
    if ("object" === typeof a && null !== a) {
      var u = a.$$typeof;
      switch (u) {
        case c:
          switch (a = a.type, a) {
            case l:
            case m:
            case e:
            case g:
            case f:
            case p:
              return a;
            default:
              switch (a = a && a.$$typeof, a) {
                case k:
                case n:
                case t:
                case r:
                case h:
                  return a;
                default:
                  return u;
              }
          }
        case d:
          return u;
      }
    }
  }
  function A(a) {
    return z(a) === m;
  }
  reactIs_production_min.AsyncMode = l;
  reactIs_production_min.ConcurrentMode = m;
  reactIs_production_min.ContextConsumer = k;
  reactIs_production_min.ContextProvider = h;
  reactIs_production_min.Element = c;
  reactIs_production_min.ForwardRef = n;
  reactIs_production_min.Fragment = e;
  reactIs_production_min.Lazy = t;
  reactIs_production_min.Memo = r;
  reactIs_production_min.Portal = d;
  reactIs_production_min.Profiler = g;
  reactIs_production_min.StrictMode = f;
  reactIs_production_min.Suspense = p;
  reactIs_production_min.isAsyncMode = function(a) {
    return A(a) || z(a) === l;
  };
  reactIs_production_min.isConcurrentMode = A;
  reactIs_production_min.isContextConsumer = function(a) {
    return z(a) === k;
  };
  reactIs_production_min.isContextProvider = function(a) {
    return z(a) === h;
  };
  reactIs_production_min.isElement = function(a) {
    return "object" === typeof a && null !== a && a.$$typeof === c;
  };
  reactIs_production_min.isForwardRef = function(a) {
    return z(a) === n;
  };
  reactIs_production_min.isFragment = function(a) {
    return z(a) === e;
  };
  reactIs_production_min.isLazy = function(a) {
    return z(a) === t;
  };
  reactIs_production_min.isMemo = function(a) {
    return z(a) === r;
  };
  reactIs_production_min.isPortal = function(a) {
    return z(a) === d;
  };
  reactIs_production_min.isProfiler = function(a) {
    return z(a) === g;
  };
  reactIs_production_min.isStrictMode = function(a) {
    return z(a) === f;
  };
  reactIs_production_min.isSuspense = function(a) {
    return z(a) === p;
  };
  reactIs_production_min.isValidElementType = function(a) {
    return "string" === typeof a || "function" === typeof a || a === e || a === m || a === g || a === f || a === p || a === q || "object" === typeof a && null !== a && (a.$$typeof === t || a.$$typeof === r || a.$$typeof === h || a.$$typeof === k || a.$$typeof === n || a.$$typeof === w || a.$$typeof === x || a.$$typeof === y || a.$$typeof === v);
  };
  reactIs_production_min.typeOf = z;
  return reactIs_production_min;
}
var hasRequiredReactIs;
function requireReactIs() {
  if (hasRequiredReactIs) return reactIs.exports;
  hasRequiredReactIs = 1;
  {
    reactIs.exports = requireReactIs_production_min();
  }
  return reactIs.exports;
}
var hoistNonReactStatics_cjs$1;
var hasRequiredHoistNonReactStatics_cjs$1;
function requireHoistNonReactStatics_cjs$1() {
  if (hasRequiredHoistNonReactStatics_cjs$1) return hoistNonReactStatics_cjs$1;
  hasRequiredHoistNonReactStatics_cjs$1 = 1;
  var reactIs2 = requireReactIs();
  var REACT_STATICS = {
    childContextTypes: true,
    contextType: true,
    contextTypes: true,
    defaultProps: true,
    displayName: true,
    getDefaultProps: true,
    getDerivedStateFromError: true,
    getDerivedStateFromProps: true,
    mixins: true,
    propTypes: true,
    type: true
  };
  var KNOWN_STATICS = {
    name: true,
    length: true,
    prototype: true,
    caller: true,
    callee: true,
    arguments: true,
    arity: true
  };
  var FORWARD_REF_STATICS = {
    "$$typeof": true,
    render: true,
    defaultProps: true,
    displayName: true,
    propTypes: true
  };
  var MEMO_STATICS = {
    "$$typeof": true,
    compare: true,
    defaultProps: true,
    displayName: true,
    propTypes: true,
    type: true
  };
  var TYPE_STATICS = {};
  TYPE_STATICS[reactIs2.ForwardRef] = FORWARD_REF_STATICS;
  TYPE_STATICS[reactIs2.Memo] = MEMO_STATICS;
  function getStatics(component) {
    if (reactIs2.isMemo(component)) {
      return MEMO_STATICS;
    }
    return TYPE_STATICS[component["$$typeof"]] || REACT_STATICS;
  }
  var defineProperty = Object.defineProperty;
  var getOwnPropertyNames = Object.getOwnPropertyNames;
  var getOwnPropertySymbols = Object.getOwnPropertySymbols;
  var getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
  var getPrototypeOf = Object.getPrototypeOf;
  var objectPrototype = Object.prototype;
  function hoistNonReactStatics(targetComponent, sourceComponent, blacklist) {
    if (typeof sourceComponent !== "string") {
      if (objectPrototype) {
        var inheritedComponent = getPrototypeOf(sourceComponent);
        if (inheritedComponent && inheritedComponent !== objectPrototype) {
          hoistNonReactStatics(targetComponent, inheritedComponent, blacklist);
        }
      }
      var keys = getOwnPropertyNames(sourceComponent);
      if (getOwnPropertySymbols) {
        keys = keys.concat(getOwnPropertySymbols(sourceComponent));
      }
      var targetStatics = getStatics(targetComponent);
      var sourceStatics = getStatics(sourceComponent);
      for (var i = 0; i < keys.length; ++i) {
        var key = keys[i];
        if (!KNOWN_STATICS[key] && !(blacklist && blacklist[key]) && !(sourceStatics && sourceStatics[key]) && !(targetStatics && targetStatics[key])) {
          var descriptor = getOwnPropertyDescriptor(sourceComponent, key);
          try {
            defineProperty(targetComponent, key, descriptor);
          } catch (e) {
          }
        }
      }
    }
    return targetComponent;
  }
  hoistNonReactStatics_cjs$1 = hoistNonReactStatics;
  return hoistNonReactStatics_cjs$1;
}
var hoistNonReactStatics_cjsExports$1 = requireHoistNonReactStatics_cjs$1();
const hoistStatics$1 = /* @__PURE__ */ getDefaultExportFromCjs(hoistNonReactStatics_cjsExports$1);
var browser;
var hasRequiredBrowser;
function requireBrowser() {
  if (hasRequiredBrowser) return browser;
  hasRequiredBrowser = 1;
  var invariant2 = function(condition, format, a, b, c, d, e, f) {
    if (!condition) {
      var error;
      if (format === void 0) {
        error = new Error(
          "Minified exception occurred; use the non-minified dev environment for the full error message and additional helpful warnings."
        );
      } else {
        var args = [a, b, c, d, e, f];
        var argIndex = 0;
        error = new Error(
          format.replace(/%s/g, function() {
            return args[argIndex++];
          })
        );
        error.name = "Invariant Violation";
      }
      error.framesToPop = 1;
      throw error;
    }
  };
  browser = invariant2;
  return browser;
}
var browserExports = requireBrowser();
const invariant$1 = /* @__PURE__ */ getDefaultExportFromCjs(browserExports);
var reactIsExports = requireReactIs();
var CLEARED = null;
var nullListeners = {
  notify: function notify() {
  }
};
function createListenerCollection() {
  var current = [];
  var next = [];
  return {
    clear: function clear() {
      next = CLEARED;
      current = CLEARED;
    },
    notify: function notify2() {
      var listeners = current = next;
      for (var i = 0; i < listeners.length; i++) {
        listeners[i]();
      }
    },
    get: function get() {
      return next;
    },
    subscribe: function subscribe(listener) {
      var isSubscribed = true;
      if (next === current) next = current.slice();
      next.push(listener);
      return function unsubscribe() {
        if (!isSubscribed || current === CLEARED) return;
        isSubscribed = false;
        if (next === current) next = current.slice();
        next.splice(next.indexOf(listener), 1);
      };
    }
  };
}
var Subscription = /* @__PURE__ */ (function() {
  function Subscription2(store2, parentSub, onStateChange) {
    this.store = store2;
    this.parentSub = parentSub;
    this.onStateChange = onStateChange;
    this.unsubscribe = null;
    this.listeners = nullListeners;
  }
  var _proto = Subscription2.prototype;
  _proto.addNestedSub = function addNestedSub(listener) {
    this.trySubscribe();
    return this.listeners.subscribe(listener);
  };
  _proto.notifyNestedSubs = function notifyNestedSubs() {
    this.listeners.notify();
  };
  _proto.isSubscribed = function isSubscribed() {
    return Boolean(this.unsubscribe);
  };
  _proto.trySubscribe = function trySubscribe() {
    if (!this.unsubscribe) {
      this.unsubscribe = this.parentSub ? this.parentSub.addNestedSub(this.onStateChange) : this.store.subscribe(this.onStateChange);
      this.listeners = createListenerCollection();
    }
  };
  _proto.tryUnsubscribe = function tryUnsubscribe() {
    if (this.unsubscribe) {
      this.unsubscribe();
      this.unsubscribe = null;
      this.listeners.clear();
      this.listeners = nullListeners;
    }
  };
  return Subscription2;
})();
var prefixUnsafeLifecycleMethods = typeof React.forwardRef !== "undefined";
var hotReloadingVersion = 0;
var dummyState = {};
function noop$1() {
}
function makeSelectorStateful(sourceSelector, store2) {
  var selector = {
    run: function runComponentSelector(props) {
      try {
        var nextProps = sourceSelector(store2.getState(), props);
        if (nextProps !== selector.props || selector.error) {
          selector.shouldComponentUpdate = true;
          selector.props = nextProps;
          selector.error = null;
        }
      } catch (error) {
        selector.shouldComponentUpdate = true;
        selector.error = error;
      }
    }
  };
  return selector;
}
function connectAdvanced(selectorFactory, _ref) {
  var _contextTypes, _childContextTypes;
  if (_ref === void 0) {
    _ref = {};
  }
  var _ref2 = _ref, _ref2$getDisplayName = _ref2.getDisplayName, getDisplayName = _ref2$getDisplayName === void 0 ? function(name) {
    return "ConnectAdvanced(" + name + ")";
  } : _ref2$getDisplayName, _ref2$methodName = _ref2.methodName, methodName = _ref2$methodName === void 0 ? "connectAdvanced" : _ref2$methodName, _ref2$renderCountProp = _ref2.renderCountProp, renderCountProp = _ref2$renderCountProp === void 0 ? void 0 : _ref2$renderCountProp, _ref2$shouldHandleSta = _ref2.shouldHandleStateChanges, shouldHandleStateChanges = _ref2$shouldHandleSta === void 0 ? true : _ref2$shouldHandleSta, _ref2$storeKey = _ref2.storeKey, storeKey = _ref2$storeKey === void 0 ? "store" : _ref2$storeKey, _ref2$withRef = _ref2.withRef, withRef = _ref2$withRef === void 0 ? false : _ref2$withRef, connectOptions = _objectWithoutPropertiesLoose(_ref2, ["getDisplayName", "methodName", "renderCountProp", "shouldHandleStateChanges", "storeKey", "withRef"]);
  var subscriptionKey = storeKey + "Subscription";
  var version = hotReloadingVersion++;
  var contextTypes = (_contextTypes = {}, _contextTypes[storeKey] = storeShape, _contextTypes[subscriptionKey] = subscriptionShape, _contextTypes);
  var childContextTypes = (_childContextTypes = {}, _childContextTypes[subscriptionKey] = subscriptionShape, _childContextTypes);
  return function wrapWithConnect(WrappedComponent) {
    invariant$1(reactIsExports.isValidElementType(WrappedComponent), "You must pass a component to the function returned by " + (methodName + ". Instead received " + JSON.stringify(WrappedComponent)));
    var wrappedComponentName = WrappedComponent.displayName || WrappedComponent.name || "Component";
    var displayName = getDisplayName(wrappedComponentName);
    var selectorFactoryOptions = _extends$5({}, connectOptions, {
      getDisplayName,
      methodName,
      renderCountProp,
      shouldHandleStateChanges,
      storeKey,
      withRef,
      displayName,
      wrappedComponentName,
      WrappedComponent
      // TODO Actually fix our use of componentWillReceiveProps
      /* eslint-disable react/no-deprecated */
    });
    var Connect = /* @__PURE__ */ (function(_Component) {
      _inheritsLoose(Connect2, _Component);
      function Connect2(props, context) {
        var _this;
        _this = _Component.call(this, props, context) || this;
        _this.version = version;
        _this.state = {};
        _this.renderCount = 0;
        _this.store = props[storeKey] || context[storeKey];
        _this.propsMode = Boolean(props[storeKey]);
        _this.setWrappedInstance = _this.setWrappedInstance.bind(_assertThisInitialized(_assertThisInitialized(_this)));
        invariant$1(_this.store, 'Could not find "' + storeKey + '" in either the context or props of ' + ('"' + displayName + '". Either wrap the root component in a <Provider>, ') + ('or explicitly pass "' + storeKey + '" as a prop to "' + displayName + '".'));
        _this.initSelector();
        _this.initSubscription();
        return _this;
      }
      var _proto = Connect2.prototype;
      _proto.getChildContext = function getChildContext() {
        var _ref3;
        var subscription = this.propsMode ? null : this.subscription;
        return _ref3 = {}, _ref3[subscriptionKey] = subscription || this.context[subscriptionKey], _ref3;
      };
      _proto.componentDidMount = function componentDidMount() {
        if (!shouldHandleStateChanges) return;
        this.subscription.trySubscribe();
        this.selector.run(this.props);
        if (this.selector.shouldComponentUpdate) this.forceUpdate();
      };
      _proto.componentWillReceiveProps = function componentWillReceiveProps(nextProps) {
        this.selector.run(nextProps);
      };
      _proto.shouldComponentUpdate = function shouldComponentUpdate() {
        return this.selector.shouldComponentUpdate;
      };
      _proto.componentWillUnmount = function componentWillUnmount() {
        if (this.subscription) this.subscription.tryUnsubscribe();
        this.subscription = null;
        this.notifyNestedSubs = noop$1;
        this.store = null;
        this.selector.run = noop$1;
        this.selector.shouldComponentUpdate = false;
      };
      _proto.getWrappedInstance = function getWrappedInstance() {
        invariant$1(withRef, "To access the wrapped instance, you need to specify " + ("{ withRef: true } in the options argument of the " + methodName + "() call."));
        return this.wrappedInstance;
      };
      _proto.setWrappedInstance = function setWrappedInstance(ref) {
        this.wrappedInstance = ref;
      };
      _proto.initSelector = function initSelector() {
        var sourceSelector = selectorFactory(this.store.dispatch, selectorFactoryOptions);
        this.selector = makeSelectorStateful(sourceSelector, this.store);
        this.selector.run(this.props);
      };
      _proto.initSubscription = function initSubscription() {
        if (!shouldHandleStateChanges) return;
        var parentSub = (this.propsMode ? this.props : this.context)[subscriptionKey];
        this.subscription = new Subscription(this.store, parentSub, this.onStateChange.bind(this));
        this.notifyNestedSubs = this.subscription.notifyNestedSubs.bind(this.subscription);
      };
      _proto.onStateChange = function onStateChange() {
        this.selector.run(this.props);
        if (!this.selector.shouldComponentUpdate) {
          this.notifyNestedSubs();
        } else {
          this.componentDidUpdate = this.notifyNestedSubsOnComponentDidUpdate;
          this.setState(dummyState);
        }
      };
      _proto.notifyNestedSubsOnComponentDidUpdate = function notifyNestedSubsOnComponentDidUpdate() {
        this.componentDidUpdate = void 0;
        this.notifyNestedSubs();
      };
      _proto.isSubscribed = function isSubscribed() {
        return Boolean(this.subscription) && this.subscription.isSubscribed();
      };
      _proto.addExtraProps = function addExtraProps(props) {
        if (!withRef && !renderCountProp && !(this.propsMode && this.subscription)) return props;
        var withExtras = _extends$5({}, props);
        if (withRef) withExtras.ref = this.setWrappedInstance;
        if (renderCountProp) withExtras[renderCountProp] = this.renderCount++;
        if (this.propsMode && this.subscription) withExtras[subscriptionKey] = this.subscription;
        return withExtras;
      };
      _proto.render = function render() {
        var selector = this.selector;
        selector.shouldComponentUpdate = false;
        if (selector.error) {
          throw selector.error;
        } else {
          return reactExports.createElement(WrappedComponent, this.addExtraProps(selector.props));
        }
      };
      return Connect2;
    })(reactExports.Component);
    if (prefixUnsafeLifecycleMethods) {
      Connect.prototype.UNSAFE_componentWillReceiveProps = Connect.prototype.componentWillReceiveProps;
      delete Connect.prototype.componentWillReceiveProps;
    }
    Connect.WrappedComponent = WrappedComponent;
    Connect.displayName = displayName;
    Connect.childContextTypes = childContextTypes;
    Connect.contextTypes = contextTypes;
    Connect.propTypes = contextTypes;
    return hoistStatics$1(Connect, WrappedComponent);
  };
}
var hasOwn = Object.prototype.hasOwnProperty;
function is(x, y) {
  if (x === y) {
    return x !== 0 || y !== 0 || 1 / x === 1 / y;
  } else {
    return x !== x && y !== y;
  }
}
function shallowEqual(objA, objB) {
  if (is(objA, objB)) return true;
  if (typeof objA !== "object" || objA === null || typeof objB !== "object" || objB === null) {
    return false;
  }
  var keysA = Object.keys(objA);
  var keysB = Object.keys(objB);
  if (keysA.length !== keysB.length) return false;
  for (var i = 0; i < keysA.length; i++) {
    if (!hasOwn.call(objB, keysA[i]) || !is(objA[keysA[i]], objB[keysA[i]])) {
      return false;
    }
  }
  return true;
}
function _typeof(o) {
  "@babel/helpers - typeof";
  return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
    return typeof o2;
  } : function(o2) {
    return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
  }, _typeof(o);
}
function toPrimitive(t, r) {
  if ("object" != _typeof(t) || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (void 0 !== e) {
    var i = e.call(t, r);
    if ("object" != _typeof(i)) return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === r ? String : Number)(t);
}
function toPropertyKey(t) {
  var i = toPrimitive(t, "string");
  return "symbol" == _typeof(i) ? i : i + "";
}
function _defineProperty(e, r, t) {
  return (r = toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
    value: t,
    enumerable: true,
    configurable: true,
    writable: true
  }) : e[r] = t, e;
}
function ownKeys(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r && (o = o.filter(function(r2) {
      return Object.getOwnPropertyDescriptor(e, r2).enumerable;
    })), t.push.apply(t, o);
  }
  return t;
}
function _objectSpread2(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = null != arguments[r] ? arguments[r] : {};
    r % 2 ? ownKeys(Object(t), true).forEach(function(r2) {
      _defineProperty(e, r2, t[r2]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r2) {
      Object.defineProperty(e, r2, Object.getOwnPropertyDescriptor(t, r2));
    });
  }
  return e;
}
function formatProdErrorMessage(code) {
  return "Minified Redux error #" + code + "; visit https://redux.js.org/Errors?code=" + code + " for the full message or use the non-minified dev environment for full errors. ";
}
var $$observable = (function() {
  return typeof Symbol === "function" && Symbol.observable || "@@observable";
})();
var randomString = function randomString2() {
  return Math.random().toString(36).substring(7).split("").join(".");
};
var ActionTypes = {
  INIT: "@@redux/INIT" + randomString(),
  REPLACE: "@@redux/REPLACE" + randomString(),
  PROBE_UNKNOWN_ACTION: function PROBE_UNKNOWN_ACTION() {
    return "@@redux/PROBE_UNKNOWN_ACTION" + randomString();
  }
};
function isPlainObject(obj) {
  if (typeof obj !== "object" || obj === null) return false;
  var proto = obj;
  while (Object.getPrototypeOf(proto) !== null) {
    proto = Object.getPrototypeOf(proto);
  }
  return Object.getPrototypeOf(obj) === proto;
}
function createStore(reducer2, preloadedState, enhancer2) {
  var _ref2;
  if (typeof preloadedState === "function" && typeof enhancer2 === "function" || typeof enhancer2 === "function" && typeof arguments[3] === "function") {
    throw new Error(formatProdErrorMessage(0));
  }
  if (typeof preloadedState === "function" && typeof enhancer2 === "undefined") {
    enhancer2 = preloadedState;
    preloadedState = void 0;
  }
  if (typeof enhancer2 !== "undefined") {
    if (typeof enhancer2 !== "function") {
      throw new Error(formatProdErrorMessage(1));
    }
    return enhancer2(createStore)(reducer2, preloadedState);
  }
  if (typeof reducer2 !== "function") {
    throw new Error(formatProdErrorMessage(2));
  }
  var currentReducer = reducer2;
  var currentState = preloadedState;
  var currentListeners = [];
  var nextListeners = currentListeners;
  var isDispatching = false;
  function ensureCanMutateNextListeners() {
    if (nextListeners === currentListeners) {
      nextListeners = currentListeners.slice();
    }
  }
  function getState() {
    if (isDispatching) {
      throw new Error(formatProdErrorMessage(3));
    }
    return currentState;
  }
  function subscribe(listener) {
    if (typeof listener !== "function") {
      throw new Error(formatProdErrorMessage(4));
    }
    if (isDispatching) {
      throw new Error(formatProdErrorMessage(5));
    }
    var isSubscribed = true;
    ensureCanMutateNextListeners();
    nextListeners.push(listener);
    return function unsubscribe() {
      if (!isSubscribed) {
        return;
      }
      if (isDispatching) {
        throw new Error(formatProdErrorMessage(6));
      }
      isSubscribed = false;
      ensureCanMutateNextListeners();
      var index = nextListeners.indexOf(listener);
      nextListeners.splice(index, 1);
      currentListeners = null;
    };
  }
  function dispatch(action) {
    if (!isPlainObject(action)) {
      throw new Error(formatProdErrorMessage(7));
    }
    if (typeof action.type === "undefined") {
      throw new Error(formatProdErrorMessage(8));
    }
    if (isDispatching) {
      throw new Error(formatProdErrorMessage(9));
    }
    try {
      isDispatching = true;
      currentState = currentReducer(currentState, action);
    } finally {
      isDispatching = false;
    }
    var listeners = currentListeners = nextListeners;
    for (var i = 0; i < listeners.length; i++) {
      var listener = listeners[i];
      listener();
    }
    return action;
  }
  function replaceReducer(nextReducer) {
    if (typeof nextReducer !== "function") {
      throw new Error(formatProdErrorMessage(10));
    }
    currentReducer = nextReducer;
    dispatch({
      type: ActionTypes.REPLACE
    });
  }
  function observable() {
    var _ref;
    var outerSubscribe = subscribe;
    return _ref = {
      /**
       * The minimal observable subscription method.
       * @param {Object} observer Any object that can be used as an observer.
       * The observer object should have a `next` method.
       * @returns {subscription} An object with an `unsubscribe` method that can
       * be used to unsubscribe the observable from the store, and prevent further
       * emission of values from the observable.
       */
      subscribe: function subscribe2(observer) {
        if (typeof observer !== "object" || observer === null) {
          throw new Error(formatProdErrorMessage(11));
        }
        function observeState() {
          if (observer.next) {
            observer.next(getState());
          }
        }
        observeState();
        var unsubscribe = outerSubscribe(observeState);
        return {
          unsubscribe
        };
      }
    }, _ref[$$observable] = function() {
      return this;
    }, _ref;
  }
  dispatch({
    type: ActionTypes.INIT
  });
  return _ref2 = {
    dispatch,
    subscribe,
    getState,
    replaceReducer
  }, _ref2[$$observable] = observable, _ref2;
}
function assertReducerShape(reducers) {
  Object.keys(reducers).forEach(function(key) {
    var reducer2 = reducers[key];
    var initialState = reducer2(void 0, {
      type: ActionTypes.INIT
    });
    if (typeof initialState === "undefined") {
      throw new Error(formatProdErrorMessage(12));
    }
    if (typeof reducer2(void 0, {
      type: ActionTypes.PROBE_UNKNOWN_ACTION()
    }) === "undefined") {
      throw new Error(formatProdErrorMessage(13));
    }
  });
}
function combineReducers(reducers) {
  var reducerKeys = Object.keys(reducers);
  var finalReducers = {};
  for (var i = 0; i < reducerKeys.length; i++) {
    var key = reducerKeys[i];
    if (typeof reducers[key] === "function") {
      finalReducers[key] = reducers[key];
    }
  }
  var finalReducerKeys = Object.keys(finalReducers);
  var shapeAssertionError;
  try {
    assertReducerShape(finalReducers);
  } catch (e) {
    shapeAssertionError = e;
  }
  return function combination(state, action) {
    if (state === void 0) {
      state = {};
    }
    if (shapeAssertionError) {
      throw shapeAssertionError;
    }
    var hasChanged = false;
    var nextState = {};
    for (var _i = 0; _i < finalReducerKeys.length; _i++) {
      var _key = finalReducerKeys[_i];
      var reducer2 = finalReducers[_key];
      var previousStateForKey = state[_key];
      var nextStateForKey = reducer2(previousStateForKey, action);
      if (typeof nextStateForKey === "undefined") {
        action && action.type;
        throw new Error(formatProdErrorMessage(14));
      }
      nextState[_key] = nextStateForKey;
      hasChanged = hasChanged || nextStateForKey !== previousStateForKey;
    }
    hasChanged = hasChanged || finalReducerKeys.length !== Object.keys(state).length;
    return hasChanged ? nextState : state;
  };
}
function bindActionCreator(actionCreator, dispatch) {
  return function() {
    return dispatch(actionCreator.apply(this, arguments));
  };
}
function bindActionCreators(actionCreators, dispatch) {
  if (typeof actionCreators === "function") {
    return bindActionCreator(actionCreators, dispatch);
  }
  if (typeof actionCreators !== "object" || actionCreators === null) {
    throw new Error(formatProdErrorMessage(16));
  }
  var boundActionCreators = {};
  for (var key in actionCreators) {
    var actionCreator = actionCreators[key];
    if (typeof actionCreator === "function") {
      boundActionCreators[key] = bindActionCreator(actionCreator, dispatch);
    }
  }
  return boundActionCreators;
}
function compose() {
  for (var _len = arguments.length, funcs = new Array(_len), _key = 0; _key < _len; _key++) {
    funcs[_key] = arguments[_key];
  }
  if (funcs.length === 0) {
    return function(arg) {
      return arg;
    };
  }
  if (funcs.length === 1) {
    return funcs[0];
  }
  return funcs.reduce(function(a, b) {
    return function() {
      return a(b.apply(void 0, arguments));
    };
  });
}
function applyMiddleware() {
  for (var _len = arguments.length, middlewares = new Array(_len), _key = 0; _key < _len; _key++) {
    middlewares[_key] = arguments[_key];
  }
  return function(createStore2) {
    return function() {
      var store2 = createStore2.apply(void 0, arguments);
      var _dispatch = function dispatch() {
        throw new Error(formatProdErrorMessage(15));
      };
      var middlewareAPI = {
        getState: store2.getState,
        dispatch: function dispatch() {
          return _dispatch.apply(void 0, arguments);
        }
      };
      var chain = middlewares.map(function(middleware2) {
        return middleware2(middlewareAPI);
      });
      _dispatch = compose.apply(void 0, chain)(store2.dispatch);
      return _objectSpread2(_objectSpread2({}, store2), {}, {
        dispatch: _dispatch
      });
    };
  };
}
function wrapMapToPropsConstant(getConstant) {
  return function initConstantSelector(dispatch, options) {
    var constant = getConstant(dispatch, options);
    function constantSelector() {
      return constant;
    }
    constantSelector.dependsOnOwnProps = false;
    return constantSelector;
  };
}
function getDependsOnOwnProps(mapToProps) {
  return mapToProps.dependsOnOwnProps !== null && mapToProps.dependsOnOwnProps !== void 0 ? Boolean(mapToProps.dependsOnOwnProps) : mapToProps.length !== 1;
}
function wrapMapToPropsFunc(mapToProps, methodName) {
  return function initProxySelector(dispatch, _ref) {
    _ref.displayName;
    var proxy = function mapToPropsProxy(stateOrDispatch, ownProps) {
      return proxy.dependsOnOwnProps ? proxy.mapToProps(stateOrDispatch, ownProps) : proxy.mapToProps(stateOrDispatch);
    };
    proxy.dependsOnOwnProps = true;
    proxy.mapToProps = function detectFactoryAndVerify(stateOrDispatch, ownProps) {
      proxy.mapToProps = mapToProps;
      proxy.dependsOnOwnProps = getDependsOnOwnProps(mapToProps);
      var props = proxy(stateOrDispatch, ownProps);
      if (typeof props === "function") {
        proxy.mapToProps = props;
        proxy.dependsOnOwnProps = getDependsOnOwnProps(props);
        props = proxy(stateOrDispatch, ownProps);
      }
      return props;
    };
    return proxy;
  };
}
function whenMapDispatchToPropsIsFunction(mapDispatchToProps) {
  return typeof mapDispatchToProps === "function" ? wrapMapToPropsFunc(mapDispatchToProps) : void 0;
}
function whenMapDispatchToPropsIsMissing(mapDispatchToProps) {
  return !mapDispatchToProps ? wrapMapToPropsConstant(function(dispatch) {
    return {
      dispatch
    };
  }) : void 0;
}
function whenMapDispatchToPropsIsObject(mapDispatchToProps) {
  return mapDispatchToProps && typeof mapDispatchToProps === "object" ? wrapMapToPropsConstant(function(dispatch) {
    return bindActionCreators(mapDispatchToProps, dispatch);
  }) : void 0;
}
const defaultMapDispatchToPropsFactories = [whenMapDispatchToPropsIsFunction, whenMapDispatchToPropsIsMissing, whenMapDispatchToPropsIsObject];
function whenMapStateToPropsIsFunction(mapStateToProps) {
  return typeof mapStateToProps === "function" ? wrapMapToPropsFunc(mapStateToProps) : void 0;
}
function whenMapStateToPropsIsMissing(mapStateToProps) {
  return !mapStateToProps ? wrapMapToPropsConstant(function() {
    return {};
  }) : void 0;
}
const defaultMapStateToPropsFactories = [whenMapStateToPropsIsFunction, whenMapStateToPropsIsMissing];
function defaultMergeProps(stateProps, dispatchProps, ownProps) {
  return _extends$5({}, ownProps, stateProps, dispatchProps);
}
function wrapMergePropsFunc(mergeProps) {
  return function initMergePropsProxy(dispatch, _ref) {
    _ref.displayName;
    var pure = _ref.pure, areMergedPropsEqual = _ref.areMergedPropsEqual;
    var hasRunOnce = false;
    var mergedProps;
    return function mergePropsProxy(stateProps, dispatchProps, ownProps) {
      var nextMergedProps = mergeProps(stateProps, dispatchProps, ownProps);
      if (hasRunOnce) {
        if (!pure || !areMergedPropsEqual(nextMergedProps, mergedProps)) mergedProps = nextMergedProps;
      } else {
        hasRunOnce = true;
        mergedProps = nextMergedProps;
      }
      return mergedProps;
    };
  };
}
function whenMergePropsIsFunction(mergeProps) {
  return typeof mergeProps === "function" ? wrapMergePropsFunc(mergeProps) : void 0;
}
function whenMergePropsIsOmitted(mergeProps) {
  return !mergeProps ? function() {
    return defaultMergeProps;
  } : void 0;
}
const defaultMergePropsFactories = [whenMergePropsIsFunction, whenMergePropsIsOmitted];
function impureFinalPropsSelectorFactory(mapStateToProps, mapDispatchToProps, mergeProps, dispatch) {
  return function impureFinalPropsSelector(state, ownProps) {
    return mergeProps(mapStateToProps(state, ownProps), mapDispatchToProps(dispatch, ownProps), ownProps);
  };
}
function pureFinalPropsSelectorFactory(mapStateToProps, mapDispatchToProps, mergeProps, dispatch, _ref) {
  var areStatesEqual = _ref.areStatesEqual, areOwnPropsEqual = _ref.areOwnPropsEqual, areStatePropsEqual = _ref.areStatePropsEqual;
  var hasRunAtLeastOnce = false;
  var state;
  var ownProps;
  var stateProps;
  var dispatchProps;
  var mergedProps;
  function handleFirstCall(firstState, firstOwnProps) {
    state = firstState;
    ownProps = firstOwnProps;
    stateProps = mapStateToProps(state, ownProps);
    dispatchProps = mapDispatchToProps(dispatch, ownProps);
    mergedProps = mergeProps(stateProps, dispatchProps, ownProps);
    hasRunAtLeastOnce = true;
    return mergedProps;
  }
  function handleNewPropsAndNewState() {
    stateProps = mapStateToProps(state, ownProps);
    if (mapDispatchToProps.dependsOnOwnProps) dispatchProps = mapDispatchToProps(dispatch, ownProps);
    mergedProps = mergeProps(stateProps, dispatchProps, ownProps);
    return mergedProps;
  }
  function handleNewProps() {
    if (mapStateToProps.dependsOnOwnProps) stateProps = mapStateToProps(state, ownProps);
    if (mapDispatchToProps.dependsOnOwnProps) dispatchProps = mapDispatchToProps(dispatch, ownProps);
    mergedProps = mergeProps(stateProps, dispatchProps, ownProps);
    return mergedProps;
  }
  function handleNewState() {
    var nextStateProps = mapStateToProps(state, ownProps);
    var statePropsChanged = !areStatePropsEqual(nextStateProps, stateProps);
    stateProps = nextStateProps;
    if (statePropsChanged) mergedProps = mergeProps(stateProps, dispatchProps, ownProps);
    return mergedProps;
  }
  function handleSubsequentCalls(nextState, nextOwnProps) {
    var propsChanged = !areOwnPropsEqual(nextOwnProps, ownProps);
    var stateChanged = !areStatesEqual(nextState, state);
    state = nextState;
    ownProps = nextOwnProps;
    if (propsChanged && stateChanged) return handleNewPropsAndNewState();
    if (propsChanged) return handleNewProps();
    if (stateChanged) return handleNewState();
    return mergedProps;
  }
  return function pureFinalPropsSelector(nextState, nextOwnProps) {
    return hasRunAtLeastOnce ? handleSubsequentCalls(nextState, nextOwnProps) : handleFirstCall(nextState, nextOwnProps);
  };
}
function finalPropsSelectorFactory(dispatch, _ref2) {
  var initMapStateToProps = _ref2.initMapStateToProps, initMapDispatchToProps = _ref2.initMapDispatchToProps, initMergeProps = _ref2.initMergeProps, options = _objectWithoutPropertiesLoose(_ref2, ["initMapStateToProps", "initMapDispatchToProps", "initMergeProps"]);
  var mapStateToProps = initMapStateToProps(dispatch, options);
  var mapDispatchToProps = initMapDispatchToProps(dispatch, options);
  var mergeProps = initMergeProps(dispatch, options);
  var selectorFactory = options.pure ? pureFinalPropsSelectorFactory : impureFinalPropsSelectorFactory;
  return selectorFactory(mapStateToProps, mapDispatchToProps, mergeProps, dispatch, options);
}
function match(arg, factories, name) {
  for (var i = factories.length - 1; i >= 0; i--) {
    var result = factories[i](arg);
    if (result) return result;
  }
  return function(dispatch, options) {
    throw new Error("Invalid value of type " + typeof arg + " for " + name + " argument when connecting component " + options.wrappedComponentName + ".");
  };
}
function strictEqual(a, b) {
  return a === b;
}
function createConnect(_temp) {
  var _ref = {}, _ref$connectHOC = _ref.connectHOC, connectHOC = _ref$connectHOC === void 0 ? connectAdvanced : _ref$connectHOC, _ref$mapStateToPropsF = _ref.mapStateToPropsFactories, mapStateToPropsFactories = _ref$mapStateToPropsF === void 0 ? defaultMapStateToPropsFactories : _ref$mapStateToPropsF, _ref$mapDispatchToPro = _ref.mapDispatchToPropsFactories, mapDispatchToPropsFactories = _ref$mapDispatchToPro === void 0 ? defaultMapDispatchToPropsFactories : _ref$mapDispatchToPro, _ref$mergePropsFactor = _ref.mergePropsFactories, mergePropsFactories = _ref$mergePropsFactor === void 0 ? defaultMergePropsFactories : _ref$mergePropsFactor, _ref$selectorFactory = _ref.selectorFactory, selectorFactory = _ref$selectorFactory === void 0 ? finalPropsSelectorFactory : _ref$selectorFactory;
  return function connect2(mapStateToProps, mapDispatchToProps, mergeProps, _ref2) {
    if (_ref2 === void 0) {
      _ref2 = {};
    }
    var _ref3 = _ref2, _ref3$pure = _ref3.pure, pure = _ref3$pure === void 0 ? true : _ref3$pure, _ref3$areStatesEqual = _ref3.areStatesEqual, areStatesEqual = _ref3$areStatesEqual === void 0 ? strictEqual : _ref3$areStatesEqual, _ref3$areOwnPropsEqua = _ref3.areOwnPropsEqual, areOwnPropsEqual = _ref3$areOwnPropsEqua === void 0 ? shallowEqual : _ref3$areOwnPropsEqua, _ref3$areStatePropsEq = _ref3.areStatePropsEqual, areStatePropsEqual = _ref3$areStatePropsEq === void 0 ? shallowEqual : _ref3$areStatePropsEq, _ref3$areMergedPropsE = _ref3.areMergedPropsEqual, areMergedPropsEqual = _ref3$areMergedPropsE === void 0 ? shallowEqual : _ref3$areMergedPropsE, extraOptions = _objectWithoutPropertiesLoose(_ref3, ["pure", "areStatesEqual", "areOwnPropsEqual", "areStatePropsEqual", "areMergedPropsEqual"]);
    var initMapStateToProps = match(mapStateToProps, mapStateToPropsFactories, "mapStateToProps");
    var initMapDispatchToProps = match(mapDispatchToProps, mapDispatchToPropsFactories, "mapDispatchToProps");
    var initMergeProps = match(mergeProps, mergePropsFactories, "mergeProps");
    return connectHOC(selectorFactory, _extends$5({
      // used in error messages
      methodName: "connect",
      // used to compute Connect's displayName from the wrapped component's displayName.
      getDisplayName: function getDisplayName(name) {
        return "Connect(" + name + ")";
      },
      // if mapStateToProps is falsy, the Connect component doesn't subscribe to store state changes
      shouldHandleStateChanges: Boolean(mapStateToProps),
      // passed through to selectorFactory
      initMapStateToProps,
      initMapDispatchToProps,
      initMergeProps,
      pure,
      areStatesEqual,
      areOwnPropsEqual,
      areStatePropsEqual,
      areMergedPropsEqual
    }, extraOptions));
  };
}
const connect = createConnect();
const es$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Provider,
  connect,
  connectAdvanced,
  createProvider
}, Symbol.toStringTag, { value: "Module" }));
var lib = {};
var createAll = {};
var actions = {};
var hasRequiredActions;
function requireActions() {
  if (hasRequiredActions) return actions;
  hasRequiredActions = 1;
  Object.defineProperty(actions, "__esModule", {
    value: true
  });
  var _typeof2 = typeof Symbol === "function" && typeof Symbol.iterator === "symbol" ? function(obj) {
    return typeof obj;
  } : function(obj) {
    return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj;
  };
  var LOCATION_CHANGE = actions.LOCATION_CHANGE = "@@router/LOCATION_CHANGE";
  actions.onLocationChanged = function onLocationChanged(location, action) {
    return {
      type: _get__("LOCATION_CHANGE"),
      payload: {
        location,
        action
      }
    };
  };
  var CALL_HISTORY_METHOD = actions.CALL_HISTORY_METHOD = "@@router/CALL_HISTORY_METHOD";
  var updateLocation = function updateLocation2(method) {
    return function() {
      for (var _len = arguments.length, args = Array(_len), _key = 0; _key < _len; _key++) {
        args[_key] = arguments[_key];
      }
      return {
        type: _get__("CALL_HISTORY_METHOD"),
        payload: {
          method,
          args
        }
      };
    };
  };
  var push = actions.push = _get__("updateLocation")("push");
  var replace = actions.replace = _get__("updateLocation")("replace");
  var go = actions.go = _get__("updateLocation")("go");
  var goBack = actions.goBack = _get__("updateLocation")("goBack");
  var goForward = actions.goForward = _get__("updateLocation")("goForward");
  actions.routerActions = { push: _get__("push"), replace: _get__("replace"), go: _get__("go"), goBack: _get__("goBack"), goForward: _get__("goForward") };
  function _getGlobalObject() {
    try {
      if (!!commonjsGlobal) {
        return commonjsGlobal;
      }
    } catch (e) {
      try {
        if (!!window) {
          return window;
        }
      } catch (e2) {
        return this;
      }
    }
  }
  var _RewireModuleId__ = null;
  function _getRewireModuleId__() {
    if (_RewireModuleId__ === null) {
      var globalVariable = _getGlobalObject();
      if (!globalVariable.__$$GLOBAL_REWIRE_NEXT_MODULE_ID__) {
        globalVariable.__$$GLOBAL_REWIRE_NEXT_MODULE_ID__ = 0;
      }
      _RewireModuleId__ = __$$GLOBAL_REWIRE_NEXT_MODULE_ID__++;
    }
    return _RewireModuleId__;
  }
  function _getRewireRegistry__() {
    var theGlobalVariable = _getGlobalObject();
    if (!theGlobalVariable.__$$GLOBAL_REWIRE_REGISTRY__) {
      theGlobalVariable.__$$GLOBAL_REWIRE_REGISTRY__ = /* @__PURE__ */ Object.create(null);
    }
    return __$$GLOBAL_REWIRE_REGISTRY__;
  }
  function _getRewiredData__() {
    var moduleId = _getRewireModuleId__();
    var registry = _getRewireRegistry__();
    var rewireData = registry[moduleId];
    if (!rewireData) {
      registry[moduleId] = /* @__PURE__ */ Object.create(null);
      rewireData = registry[moduleId];
    }
    return rewireData;
  }
  (function registerResetAll() {
    var theGlobalVariable = _getGlobalObject();
    if (!theGlobalVariable["__rewire_reset_all__"]) {
      theGlobalVariable["__rewire_reset_all__"] = function() {
        theGlobalVariable.__$$GLOBAL_REWIRE_REGISTRY__ = /* @__PURE__ */ Object.create(null);
      };
    }
  })();
  var INTENTIONAL_UNDEFINED = "__INTENTIONAL_UNDEFINED__";
  var _RewireAPI__ = {};
  (function() {
    function addPropertyToAPIObject(name, value) {
      Object.defineProperty(_RewireAPI__, name, {
        value,
        enumerable: false,
        configurable: true
      });
    }
    addPropertyToAPIObject("__get__", _get__);
    addPropertyToAPIObject("__GetDependency__", _get__);
    addPropertyToAPIObject("__Rewire__", _set__);
    addPropertyToAPIObject("__set__", _set__);
    addPropertyToAPIObject("__reset__", _reset__);
    addPropertyToAPIObject("__ResetDependency__", _reset__);
    addPropertyToAPIObject("__with__", _with__);
  })();
  function _get__(variableName) {
    var rewireData = _getRewiredData__();
    if (rewireData[variableName] === void 0) {
      return _get_original__(variableName);
    } else {
      var value = rewireData[variableName];
      if (value === INTENTIONAL_UNDEFINED) {
        return void 0;
      } else {
        return value;
      }
    }
  }
  function _get_original__(variableName) {
    switch (variableName) {
      case "LOCATION_CHANGE":
        return LOCATION_CHANGE;
      case "CALL_HISTORY_METHOD":
        return CALL_HISTORY_METHOD;
      case "updateLocation":
        return updateLocation;
      case "push":
        return push;
      case "replace":
        return replace;
      case "go":
        return go;
      case "goBack":
        return goBack;
      case "goForward":
        return goForward;
    }
    return void 0;
  }
  function _set__(variableName, value) {
    var rewireData = _getRewiredData__();
    if ((typeof variableName === "undefined" ? "undefined" : _typeof2(variableName)) === "object") {
      Object.keys(variableName).forEach(function(name) {
        rewireData[name] = variableName[name];
      });
    } else {
      if (value === void 0) {
        rewireData[variableName] = INTENTIONAL_UNDEFINED;
      } else {
        rewireData[variableName] = value;
      }
      return function() {
        _reset__(variableName);
      };
    }
  }
  function _reset__(variableName) {
    var rewireData = _getRewiredData__();
    delete rewireData[variableName];
    if (Object.keys(rewireData).length == 0) {
      delete _getRewireRegistry__()[_getRewireModuleId__];
    }
  }
  function _with__(object) {
    var rewireData = _getRewiredData__();
    var rewiredVariableNames = Object.keys(object);
    var previousValues = {};
    function reset() {
      rewiredVariableNames.forEach(function(variableName) {
        rewireData[variableName] = previousValues[variableName];
      });
    }
    return function(callback) {
      rewiredVariableNames.forEach(function(variableName) {
        previousValues[variableName] = rewireData[variableName];
        rewireData[variableName] = object[variableName];
      });
      var result = callback();
      if (!!result && typeof result.then == "function") {
        result.then(reset).catch(reset);
      } else {
        reset();
      }
      return result;
    };
  }
  actions.__get__ = _get__;
  actions.__GetDependency__ = _get__;
  actions.__Rewire__ = _set__;
  actions.__set__ = _set__;
  actions.__ResetDependency__ = _reset__;
  actions.__RewireAPI__ = _RewireAPI__;
  actions.default = _RewireAPI__;
  return actions;
}
var ConnectedRouter = {};
const require$$2 = /* @__PURE__ */ getAugmentedNamespace(es$1);
var warning_1;
var hasRequiredWarning;
function requireWarning() {
  if (hasRequiredWarning) return warning_1;
  hasRequiredWarning = 1;
  var warning2 = function() {
  };
  warning_1 = warning2;
  return warning_1;
}
var warningExports = requireWarning();
const warning = /* @__PURE__ */ getDefaultExportFromCjs(warningExports);
function isAbsolute(pathname) {
  return pathname.charAt(0) === "/";
}
function spliceOne(list, index) {
  for (var i = index, k = i + 1, n = list.length; k < n; i += 1, k += 1) {
    list[i] = list[k];
  }
  list.pop();
}
function resolvePathname(to, from) {
  if (from === void 0) from = "";
  var toParts = to && to.split("/") || [];
  var fromParts = from && from.split("/") || [];
  var isToAbs = to && isAbsolute(to);
  var isFromAbs = from && isAbsolute(from);
  var mustEndAbs = isToAbs || isFromAbs;
  if (to && isAbsolute(to)) {
    fromParts = toParts;
  } else if (toParts.length) {
    fromParts.pop();
    fromParts = fromParts.concat(toParts);
  }
  if (!fromParts.length) return "/";
  var hasTrailingSlash;
  if (fromParts.length) {
    var last = fromParts[fromParts.length - 1];
    hasTrailingSlash = last === "." || last === ".." || last === "";
  } else {
    hasTrailingSlash = false;
  }
  var up = 0;
  for (var i = fromParts.length; i >= 0; i--) {
    var part = fromParts[i];
    if (part === ".") {
      spliceOne(fromParts, i);
    } else if (part === "..") {
      spliceOne(fromParts, i);
      up++;
    } else if (up) {
      spliceOne(fromParts, i);
      up--;
    }
  }
  if (!mustEndAbs) for (; up--; up) fromParts.unshift("..");
  if (mustEndAbs && fromParts[0] !== "" && (!fromParts[0] || !isAbsolute(fromParts[0])))
    fromParts.unshift("");
  var result = fromParts.join("/");
  if (hasTrailingSlash && result.substr(-1) !== "/") result += "/";
  return result;
}
function valueOf(obj) {
  return obj.valueOf ? obj.valueOf() : Object.prototype.valueOf.call(obj);
}
function valueEqual(a, b) {
  if (a === b) return true;
  if (a == null || b == null) return false;
  if (Array.isArray(a)) {
    return Array.isArray(b) && a.length === b.length && a.every(function(item, index) {
      return valueEqual(item, b[index]);
    });
  }
  if (typeof a === "object" || typeof b === "object") {
    var aValue = valueOf(a);
    var bValue = valueOf(b);
    if (aValue !== a || bValue !== b) return valueEqual(aValue, bValue);
    return Object.keys(Object.assign({}, a, b)).every(function(key) {
      return valueEqual(a[key], b[key]);
    });
  }
  return false;
}
var prefix = "Invariant failed";
function invariant(condition, message) {
  {
    throw new Error(prefix);
  }
}
function addLeadingSlash$1(path) {
  return path.charAt(0) === "/" ? path : "/" + path;
}
function stripLeadingSlash(path) {
  return path.charAt(0) === "/" ? path.substr(1) : path;
}
function hasBasename(path, prefix2) {
  return path.toLowerCase().indexOf(prefix2.toLowerCase()) === 0 && "/?#".indexOf(path.charAt(prefix2.length)) !== -1;
}
function stripBasename$1(path, prefix2) {
  return hasBasename(path, prefix2) ? path.substr(prefix2.length) : path;
}
function stripTrailingSlash(path) {
  return path.charAt(path.length - 1) === "/" ? path.slice(0, -1) : path;
}
function parsePath(path) {
  var pathname = path || "/";
  var search = "";
  var hash = "";
  var hashIndex = pathname.indexOf("#");
  if (hashIndex !== -1) {
    hash = pathname.substr(hashIndex);
    pathname = pathname.substr(0, hashIndex);
  }
  var searchIndex = pathname.indexOf("?");
  if (searchIndex !== -1) {
    search = pathname.substr(searchIndex);
    pathname = pathname.substr(0, searchIndex);
  }
  return {
    pathname,
    search: search === "?" ? "" : search,
    hash: hash === "#" ? "" : hash
  };
}
function createPath(location) {
  var pathname = location.pathname, search = location.search, hash = location.hash;
  var path = pathname || "/";
  if (search && search !== "?") path += search.charAt(0) === "?" ? search : "?" + search;
  if (hash && hash !== "#") path += hash.charAt(0) === "#" ? hash : "#" + hash;
  return path;
}
function createLocation(path, state, key, currentLocation) {
  var location;
  if (typeof path === "string") {
    location = parsePath(path);
    location.state = state;
  } else {
    location = _extends$5({}, path);
    if (location.pathname === void 0) location.pathname = "";
    if (location.search) {
      if (location.search.charAt(0) !== "?") location.search = "?" + location.search;
    } else {
      location.search = "";
    }
    if (location.hash) {
      if (location.hash.charAt(0) !== "#") location.hash = "#" + location.hash;
    } else {
      location.hash = "";
    }
    if (state !== void 0 && location.state === void 0) location.state = state;
  }
  try {
    location.pathname = decodeURI(location.pathname);
  } catch (e) {
    if (e instanceof URIError) {
      throw new URIError('Pathname "' + location.pathname + '" could not be decoded. This is likely caused by an invalid percent-encoding.');
    } else {
      throw e;
    }
  }
  if (key) location.key = key;
  if (currentLocation) {
    if (!location.pathname) {
      location.pathname = currentLocation.pathname;
    } else if (location.pathname.charAt(0) !== "/") {
      location.pathname = resolvePathname(location.pathname, currentLocation.pathname);
    }
  } else {
    if (!location.pathname) {
      location.pathname = "/";
    }
  }
  return location;
}
function locationsAreEqual(a, b) {
  return a.pathname === b.pathname && a.search === b.search && a.hash === b.hash && a.key === b.key && valueEqual(a.state, b.state);
}
function createTransitionManager() {
  var prompt = null;
  function setPrompt(nextPrompt) {
    prompt = nextPrompt;
    return function() {
      if (prompt === nextPrompt) prompt = null;
    };
  }
  function confirmTransitionTo(location, action, getUserConfirmation, callback) {
    if (prompt != null) {
      var result = typeof prompt === "function" ? prompt(location, action) : prompt;
      if (typeof result === "string") {
        if (typeof getUserConfirmation === "function") {
          getUserConfirmation(result, callback);
        } else {
          callback(true);
        }
      } else {
        callback(result !== false);
      }
    } else {
      callback(true);
    }
  }
  var listeners = [];
  function appendListener(fn) {
    var isActive = true;
    function listener() {
      if (isActive) fn.apply(void 0, arguments);
    }
    listeners.push(listener);
    return function() {
      isActive = false;
      listeners = listeners.filter(function(item) {
        return item !== listener;
      });
    };
  }
  function notifyListeners() {
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    listeners.forEach(function(listener) {
      return listener.apply(void 0, args);
    });
  }
  return {
    setPrompt,
    confirmTransitionTo,
    appendListener,
    notifyListeners
  };
}
var canUseDOM = !!(typeof window !== "undefined" && window.document && window.document.createElement);
function getConfirmation(message, callback) {
  callback(window.confirm(message));
}
function supportsGoWithoutReloadUsingHash() {
  return window.navigator.userAgent.indexOf("Firefox") === -1;
}
var HashChangeEvent$1 = "hashchange";
var HashPathCoders = {
  hashbang: {
    encodePath: function encodePath(path) {
      return path.charAt(0) === "!" ? path : "!/" + stripLeadingSlash(path);
    },
    decodePath: function decodePath(path) {
      return path.charAt(0) === "!" ? path.substr(1) : path;
    }
  },
  noslash: {
    encodePath: stripLeadingSlash,
    decodePath: addLeadingSlash$1
  },
  slash: {
    encodePath: addLeadingSlash$1,
    decodePath: addLeadingSlash$1
  }
};
function stripHash(url) {
  var hashIndex = url.indexOf("#");
  return hashIndex === -1 ? url : url.slice(0, hashIndex);
}
function getHashPath() {
  var href = window.location.href;
  var hashIndex = href.indexOf("#");
  return hashIndex === -1 ? "" : href.substring(hashIndex + 1);
}
function pushHashPath(path) {
  window.location.hash = path;
}
function replaceHashPath(path) {
  window.location.replace(stripHash(window.location.href) + "#" + path);
}
function createHashHistory(props) {
  if (props === void 0) {
    props = {};
  }
  !canUseDOM ? invariant() : void 0;
  var globalHistory = window.history;
  supportsGoWithoutReloadUsingHash();
  var _props = props, _props$getUserConfirm = _props.getUserConfirmation, getUserConfirmation = _props$getUserConfirm === void 0 ? getConfirmation : _props$getUserConfirm, _props$hashType = _props.hashType, hashType = _props$hashType === void 0 ? "slash" : _props$hashType;
  var basename = props.basename ? stripTrailingSlash(addLeadingSlash$1(props.basename)) : "";
  var _HashPathCoders$hashT = HashPathCoders[hashType], encodePath2 = _HashPathCoders$hashT.encodePath, decodePath2 = _HashPathCoders$hashT.decodePath;
  function getDOMLocation() {
    var path2 = decodePath2(getHashPath());
    if (basename) path2 = stripBasename$1(path2, basename);
    return createLocation(path2);
  }
  var transitionManager = createTransitionManager();
  function setState(nextState) {
    _extends$5(history2, nextState);
    history2.length = globalHistory.length;
    transitionManager.notifyListeners(history2.location, history2.action);
  }
  var forceNextPop = false;
  var ignorePath = null;
  function locationsAreEqual$$1(a, b) {
    return a.pathname === b.pathname && a.search === b.search && a.hash === b.hash;
  }
  function handleHashChange() {
    var path2 = getHashPath();
    var encodedPath2 = encodePath2(path2);
    if (path2 !== encodedPath2) {
      replaceHashPath(encodedPath2);
    } else {
      var location = getDOMLocation();
      var prevLocation = history2.location;
      if (!forceNextPop && locationsAreEqual$$1(prevLocation, location)) return;
      if (ignorePath === createPath(location)) return;
      ignorePath = null;
      handlePop(location);
    }
  }
  function handlePop(location) {
    if (forceNextPop) {
      forceNextPop = false;
      setState();
    } else {
      var action = "POP";
      transitionManager.confirmTransitionTo(location, action, getUserConfirmation, function(ok) {
        if (ok) {
          setState({
            action,
            location
          });
        } else {
          revertPop(location);
        }
      });
    }
  }
  function revertPop(fromLocation) {
    var toLocation = history2.location;
    var toIndex = allPaths.lastIndexOf(createPath(toLocation));
    if (toIndex === -1) toIndex = 0;
    var fromIndex = allPaths.lastIndexOf(createPath(fromLocation));
    if (fromIndex === -1) fromIndex = 0;
    var delta = toIndex - fromIndex;
    if (delta) {
      forceNextPop = true;
      go(delta);
    }
  }
  var path = getHashPath();
  var encodedPath = encodePath2(path);
  if (path !== encodedPath) replaceHashPath(encodedPath);
  var initialLocation = getDOMLocation();
  var allPaths = [createPath(initialLocation)];
  function createHref(location) {
    var baseTag = document.querySelector("base");
    var href = "";
    if (baseTag && baseTag.getAttribute("href")) {
      href = stripHash(window.location.href);
    }
    return href + "#" + encodePath2(basename + createPath(location));
  }
  function push(path2, state) {
    var action = "PUSH";
    var location = createLocation(path2, void 0, void 0, history2.location);
    transitionManager.confirmTransitionTo(location, action, getUserConfirmation, function(ok) {
      if (!ok) return;
      var path3 = createPath(location);
      var encodedPath2 = encodePath2(basename + path3);
      var hashChanged = getHashPath() !== encodedPath2;
      if (hashChanged) {
        ignorePath = path3;
        pushHashPath(encodedPath2);
        var prevIndex = allPaths.lastIndexOf(createPath(history2.location));
        var nextPaths = allPaths.slice(0, prevIndex + 1);
        nextPaths.push(path3);
        allPaths = nextPaths;
        setState({
          action,
          location
        });
      } else {
        setState();
      }
    });
  }
  function replace(path2, state) {
    var action = "REPLACE";
    var location = createLocation(path2, void 0, void 0, history2.location);
    transitionManager.confirmTransitionTo(location, action, getUserConfirmation, function(ok) {
      if (!ok) return;
      var path3 = createPath(location);
      var encodedPath2 = encodePath2(basename + path3);
      var hashChanged = getHashPath() !== encodedPath2;
      if (hashChanged) {
        ignorePath = path3;
        replaceHashPath(encodedPath2);
      }
      var prevIndex = allPaths.indexOf(createPath(history2.location));
      if (prevIndex !== -1) allPaths[prevIndex] = path3;
      setState({
        action,
        location
      });
    });
  }
  function go(n) {
    globalHistory.go(n);
  }
  function goBack() {
    go(-1);
  }
  function goForward() {
    go(1);
  }
  var listenerCount = 0;
  function checkDOMListeners(delta) {
    listenerCount += delta;
    if (listenerCount === 1 && delta === 1) {
      window.addEventListener(HashChangeEvent$1, handleHashChange);
    } else if (listenerCount === 0) {
      window.removeEventListener(HashChangeEvent$1, handleHashChange);
    }
  }
  var isBlocked = false;
  function block(prompt) {
    if (prompt === void 0) {
      prompt = false;
    }
    var unblock = transitionManager.setPrompt(prompt);
    if (!isBlocked) {
      checkDOMListeners(1);
      isBlocked = true;
    }
    return function() {
      if (isBlocked) {
        isBlocked = false;
        checkDOMListeners(-1);
      }
      return unblock();
    };
  }
  function listen(listener) {
    var unlisten = transitionManager.appendListener(listener);
    checkDOMListeners(1);
    return function() {
      checkDOMListeners(-1);
      unlisten();
    };
  }
  var history2 = {
    length: globalHistory.length,
    action: "POP",
    location: initialLocation,
    createHref,
    push,
    replace,
    go,
    goBack,
    goForward,
    block,
    listen
  };
  return history2;
}
function clamp(n, lowerBound, upperBound) {
  return Math.min(Math.max(n, lowerBound), upperBound);
}
function createMemoryHistory(props) {
  if (props === void 0) {
    props = {};
  }
  var _props = props, getUserConfirmation = _props.getUserConfirmation, _props$initialEntries = _props.initialEntries, initialEntries = _props$initialEntries === void 0 ? ["/"] : _props$initialEntries, _props$initialIndex = _props.initialIndex, initialIndex = _props$initialIndex === void 0 ? 0 : _props$initialIndex, _props$keyLength = _props.keyLength, keyLength = _props$keyLength === void 0 ? 6 : _props$keyLength;
  var transitionManager = createTransitionManager();
  function setState(nextState) {
    _extends$5(history2, nextState);
    history2.length = history2.entries.length;
    transitionManager.notifyListeners(history2.location, history2.action);
  }
  function createKey() {
    return Math.random().toString(36).substr(2, keyLength);
  }
  var index = clamp(initialIndex, 0, initialEntries.length - 1);
  var entries = initialEntries.map(function(entry) {
    return typeof entry === "string" ? createLocation(entry, void 0, createKey()) : createLocation(entry, void 0, entry.key || createKey());
  });
  var createHref = createPath;
  function push(path, state) {
    var action = "PUSH";
    var location = createLocation(path, state, createKey(), history2.location);
    transitionManager.confirmTransitionTo(location, action, getUserConfirmation, function(ok) {
      if (!ok) return;
      var prevIndex = history2.index;
      var nextIndex = prevIndex + 1;
      var nextEntries = history2.entries.slice(0);
      if (nextEntries.length > nextIndex) {
        nextEntries.splice(nextIndex, nextEntries.length - nextIndex, location);
      } else {
        nextEntries.push(location);
      }
      setState({
        action,
        location,
        index: nextIndex,
        entries: nextEntries
      });
    });
  }
  function replace(path, state) {
    var action = "REPLACE";
    var location = createLocation(path, state, createKey(), history2.location);
    transitionManager.confirmTransitionTo(location, action, getUserConfirmation, function(ok) {
      if (!ok) return;
      history2.entries[history2.index] = location;
      setState({
        action,
        location
      });
    });
  }
  function go(n) {
    var nextIndex = clamp(history2.index + n, 0, history2.entries.length - 1);
    var action = "POP";
    var location = history2.entries[nextIndex];
    transitionManager.confirmTransitionTo(location, action, getUserConfirmation, function(ok) {
      if (ok) {
        setState({
          action,
          location,
          index: nextIndex
        });
      } else {
        setState();
      }
    });
  }
  function goBack() {
    go(-1);
  }
  function goForward() {
    go(1);
  }
  function canGo(n) {
    var nextIndex = history2.index + n;
    return nextIndex >= 0 && nextIndex < history2.entries.length;
  }
  function block(prompt) {
    if (prompt === void 0) {
      prompt = false;
    }
    return transitionManager.setPrompt(prompt);
  }
  function listen(listener) {
    return transitionManager.appendListener(listener);
  }
  var history2 = {
    length: entries.length,
    action: "POP",
    location: entries[index],
    index,
    entries,
    createHref,
    push,
    replace,
    go,
    goBack,
    goForward,
    canGo,
    block,
    listen
  };
  return history2;
}
var _extends$4 = Object.assign || function(target) {
  for (var i = 1; i < arguments.length; i++) {
    var source = arguments[i];
    for (var key in source) {
      if (Object.prototype.hasOwnProperty.call(source, key)) {
        target[key] = source[key];
      }
    }
  }
  return target;
};
function _classCallCheck$6(instance, Constructor) {
  if (!(instance instanceof Constructor)) {
    throw new TypeError("Cannot call a class as a function");
  }
}
function _possibleConstructorReturn$6(self2, call) {
  if (!self2) {
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  }
  return call && (typeof call === "object" || typeof call === "function") ? call : self2;
}
function _inherits$6(subClass, superClass) {
  if (typeof superClass !== "function" && superClass !== null) {
    throw new TypeError("Super expression must either be null or a function, not " + typeof superClass);
  }
  subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, enumerable: false, writable: true, configurable: true } });
  if (superClass) Object.setPrototypeOf ? Object.setPrototypeOf(subClass, superClass) : subClass.__proto__ = superClass;
}
var Router = (function(_React$Component) {
  _inherits$6(Router2, _React$Component);
  function Router2() {
    var _temp, _this, _ret;
    _classCallCheck$6(this, Router2);
    for (var _len = arguments.length, args = Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    return _ret = (_temp = (_this = _possibleConstructorReturn$6(this, _React$Component.call.apply(_React$Component, [this].concat(args))), _this), _this.state = {
      match: _this.computeMatch(_this.props.history.location.pathname)
    }, _temp), _possibleConstructorReturn$6(_this, _ret);
  }
  Router2.prototype.getChildContext = function getChildContext() {
    return {
      router: _extends$4({}, this.context.router, {
        history: this.props.history,
        route: {
          location: this.props.history.location,
          match: this.state.match
        }
      })
    };
  };
  Router2.prototype.computeMatch = function computeMatch(pathname) {
    return {
      path: "/",
      url: "/",
      params: {},
      isExact: pathname === "/"
    };
  };
  Router2.prototype.componentWillMount = function componentWillMount() {
    var _this2 = this;
    var _props = this.props, children = _props.children, history2 = _props.history;
    invariant$1(children == null || React.Children.count(children) === 1, "A <Router> may have only one child element");
    this.unlisten = history2.listen(function() {
      _this2.setState({
        match: _this2.computeMatch(history2.location.pathname)
      });
    });
  };
  Router2.prototype.componentWillReceiveProps = function componentWillReceiveProps(nextProps) {
    warning(this.props.history === nextProps.history, "You cannot change <Router history>");
  };
  Router2.prototype.componentWillUnmount = function componentWillUnmount() {
    this.unlisten();
  };
  Router2.prototype.render = function render() {
    var children = this.props.children;
    return children ? React.Children.only(children) : null;
  };
  return Router2;
})(React.Component);
Router.propTypes = {
  history: PropTypes.object.isRequired,
  children: PropTypes.node
};
Router.contextTypes = {
  router: PropTypes.object
};
Router.childContextTypes = {
  router: PropTypes.object.isRequired
};
function _classCallCheck$5(instance, Constructor) {
  if (!(instance instanceof Constructor)) {
    throw new TypeError("Cannot call a class as a function");
  }
}
function _possibleConstructorReturn$5(self2, call) {
  if (!self2) {
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  }
  return call && (typeof call === "object" || typeof call === "function") ? call : self2;
}
function _inherits$5(subClass, superClass) {
  if (typeof superClass !== "function" && superClass !== null) {
    throw new TypeError("Super expression must either be null or a function, not " + typeof superClass);
  }
  subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, enumerable: false, writable: true, configurable: true } });
  if (superClass) Object.setPrototypeOf ? Object.setPrototypeOf(subClass, superClass) : subClass.__proto__ = superClass;
}
var MemoryRouter = (function(_React$Component) {
  _inherits$5(MemoryRouter2, _React$Component);
  function MemoryRouter2() {
    var _temp, _this, _ret;
    _classCallCheck$5(this, MemoryRouter2);
    for (var _len = arguments.length, args = Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    return _ret = (_temp = (_this = _possibleConstructorReturn$5(this, _React$Component.call.apply(_React$Component, [this].concat(args))), _this), _this.history = createMemoryHistory(_this.props), _temp), _possibleConstructorReturn$5(_this, _ret);
  }
  MemoryRouter2.prototype.componentWillMount = function componentWillMount() {
    warning(!this.props.history, "<MemoryRouter> ignores the history prop. To use a custom history, use `import { Router }` instead of `import { MemoryRouter as Router }`.");
  };
  MemoryRouter2.prototype.render = function render() {
    return React.createElement(Router, { history: this.history, children: this.props.children });
  };
  return MemoryRouter2;
})(React.Component);
MemoryRouter.propTypes = {
  initialEntries: PropTypes.array,
  initialIndex: PropTypes.number,
  getUserConfirmation: PropTypes.func,
  keyLength: PropTypes.number,
  children: PropTypes.node
};
function _classCallCheck$4(instance, Constructor) {
  if (!(instance instanceof Constructor)) {
    throw new TypeError("Cannot call a class as a function");
  }
}
function _possibleConstructorReturn$4(self2, call) {
  if (!self2) {
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  }
  return call && (typeof call === "object" || typeof call === "function") ? call : self2;
}
function _inherits$4(subClass, superClass) {
  if (typeof superClass !== "function" && superClass !== null) {
    throw new TypeError("Super expression must either be null or a function, not " + typeof superClass);
  }
  subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, enumerable: false, writable: true, configurable: true } });
  if (superClass) Object.setPrototypeOf ? Object.setPrototypeOf(subClass, superClass) : subClass.__proto__ = superClass;
}
var Prompt = (function(_React$Component) {
  _inherits$4(Prompt2, _React$Component);
  function Prompt2() {
    _classCallCheck$4(this, Prompt2);
    return _possibleConstructorReturn$4(this, _React$Component.apply(this, arguments));
  }
  Prompt2.prototype.enable = function enable(message) {
    if (this.unblock) this.unblock();
    this.unblock = this.context.router.history.block(message);
  };
  Prompt2.prototype.disable = function disable() {
    if (this.unblock) {
      this.unblock();
      this.unblock = null;
    }
  };
  Prompt2.prototype.componentWillMount = function componentWillMount() {
    invariant$1(this.context.router, "You should not use <Prompt> outside a <Router>");
    if (this.props.when) this.enable(this.props.message);
  };
  Prompt2.prototype.componentWillReceiveProps = function componentWillReceiveProps(nextProps) {
    if (nextProps.when) {
      if (!this.props.when || this.props.message !== nextProps.message) this.enable(nextProps.message);
    } else {
      this.disable();
    }
  };
  Prompt2.prototype.componentWillUnmount = function componentWillUnmount() {
    this.disable();
  };
  Prompt2.prototype.render = function render() {
    return null;
  };
  return Prompt2;
})(React.Component);
Prompt.propTypes = {
  when: PropTypes.bool,
  message: PropTypes.oneOfType([PropTypes.func, PropTypes.string]).isRequired
};
Prompt.defaultProps = {
  when: true
};
Prompt.contextTypes = {
  router: PropTypes.shape({
    history: PropTypes.shape({
      block: PropTypes.func.isRequired
    }).isRequired
  }).isRequired
};
var pathToRegexp$1 = { exports: {} };
var isarray;
var hasRequiredIsarray;
function requireIsarray() {
  if (hasRequiredIsarray) return isarray;
  hasRequiredIsarray = 1;
  isarray = Array.isArray || function(arr) {
    return Object.prototype.toString.call(arr) == "[object Array]";
  };
  return isarray;
}
var hasRequiredPathToRegexp;
function requirePathToRegexp() {
  if (hasRequiredPathToRegexp) return pathToRegexp$1.exports;
  hasRequiredPathToRegexp = 1;
  var isarray2 = requireIsarray();
  pathToRegexp$1.exports = pathToRegexp2;
  pathToRegexp$1.exports.parse = parse;
  pathToRegexp$1.exports.compile = compile;
  pathToRegexp$1.exports.tokensToFunction = tokensToFunction;
  pathToRegexp$1.exports.tokensToRegExp = tokensToRegExp;
  var PATH_REGEXP = new RegExp([
    // Match escaped characters that would otherwise appear in future matches.
    // This allows the user to escape special characters that won't transform.
    "(\\\\.)",
    // Match Express-style parameters and un-named parameters with a prefix
    // and optional suffixes. Matches appear as:
    //
    // "/:test(\\d+)?" => ["/", "test", "\d+", undefined, "?", undefined]
    // "/route(\\d+)"  => [undefined, undefined, undefined, "\d+", undefined, undefined]
    // "/*"            => ["/", undefined, undefined, undefined, undefined, "*"]
    "([\\/.])?(?:(?:\\:(\\w+)(?:\\(((?:\\\\.|[^\\\\()])+)\\))?|\\(((?:\\\\.|[^\\\\()])+)\\))([+*?])?|(\\*))"
  ].join("|"), "g");
  function parse(str, options) {
    var tokens = [];
    var key = 0;
    var index = 0;
    var path = "";
    var defaultDelimiter = options && options.delimiter || "/";
    var res;
    while ((res = PATH_REGEXP.exec(str)) != null) {
      var m = res[0];
      var escaped = res[1];
      var offset = res.index;
      path += str.slice(index, offset);
      index = offset + m.length;
      if (escaped) {
        path += escaped[1];
        continue;
      }
      var next = str[index];
      var prefix2 = res[2];
      var name = res[3];
      var capture = res[4];
      var group = res[5];
      var modifier = res[6];
      var asterisk = res[7];
      if (path) {
        tokens.push(path);
        path = "";
      }
      var partial = prefix2 != null && next != null && next !== prefix2;
      var repeat = modifier === "+" || modifier === "*";
      var optional = modifier === "?" || modifier === "*";
      var delimiter = prefix2 || defaultDelimiter;
      var pattern = capture || group;
      var prevText = prefix2 || (typeof tokens[tokens.length - 1] === "string" ? tokens[tokens.length - 1] : "");
      tokens.push({
        name: name || key++,
        prefix: prefix2 || "",
        delimiter,
        optional,
        repeat,
        partial,
        asterisk: !!asterisk,
        pattern: pattern ? escapeGroup(pattern) : asterisk ? ".*" : restrictBacktrack(delimiter, prevText)
      });
    }
    if (index < str.length) {
      path += str.substr(index);
    }
    if (path) {
      tokens.push(path);
    }
    return tokens;
  }
  function restrictBacktrack(delimiter, prevText) {
    if (!prevText || prevText.indexOf(delimiter) > -1) {
      return "[^" + escapeString(delimiter) + "]+?";
    }
    return escapeString(prevText) + "|(?:(?!" + escapeString(prevText) + ")[^" + escapeString(delimiter) + "])+?";
  }
  function compile(str, options) {
    return tokensToFunction(parse(str, options), options);
  }
  function encodeURIComponentPretty(str) {
    return encodeURI(str).replace(/[\/?#]/g, function(c) {
      return "%" + c.charCodeAt(0).toString(16).toUpperCase();
    });
  }
  function encodeAsterisk(str) {
    return encodeURI(str).replace(/[?#]/g, function(c) {
      return "%" + c.charCodeAt(0).toString(16).toUpperCase();
    });
  }
  function tokensToFunction(tokens, options) {
    var matches = new Array(tokens.length);
    for (var i = 0; i < tokens.length; i++) {
      if (typeof tokens[i] === "object") {
        matches[i] = new RegExp("^(?:" + tokens[i].pattern + ")$", flags(options));
      }
    }
    return function(obj, opts) {
      var path = "";
      var data = obj || {};
      var options2 = opts || {};
      var encode = options2.pretty ? encodeURIComponentPretty : encodeURIComponent;
      for (var i2 = 0; i2 < tokens.length; i2++) {
        var token = tokens[i2];
        if (typeof token === "string") {
          path += token;
          continue;
        }
        var value = data[token.name];
        var segment;
        if (value == null) {
          if (token.optional) {
            if (token.partial) {
              path += token.prefix;
            }
            continue;
          } else {
            throw new TypeError('Expected "' + token.name + '" to be defined');
          }
        }
        if (isarray2(value)) {
          if (!token.repeat) {
            throw new TypeError('Expected "' + token.name + '" to not repeat, but received `' + JSON.stringify(value) + "`");
          }
          if (value.length === 0) {
            if (token.optional) {
              continue;
            } else {
              throw new TypeError('Expected "' + token.name + '" to not be empty');
            }
          }
          for (var j = 0; j < value.length; j++) {
            segment = encode(value[j]);
            if (!matches[i2].test(segment)) {
              throw new TypeError('Expected all "' + token.name + '" to match "' + token.pattern + '", but received `' + JSON.stringify(segment) + "`");
            }
            path += (j === 0 ? token.prefix : token.delimiter) + segment;
          }
          continue;
        }
        segment = token.asterisk ? encodeAsterisk(value) : encode(value);
        if (!matches[i2].test(segment)) {
          throw new TypeError('Expected "' + token.name + '" to match "' + token.pattern + '", but received "' + segment + '"');
        }
        path += token.prefix + segment;
      }
      return path;
    };
  }
  function escapeString(str) {
    return str.replace(/([.+*?=^!:${}()[\]|\/\\])/g, "\\$1");
  }
  function escapeGroup(group) {
    return group.replace(/([=!:$\/()])/g, "\\$1");
  }
  function attachKeys(re, keys) {
    re.keys = keys;
    return re;
  }
  function flags(options) {
    return options && options.sensitive ? "" : "i";
  }
  function regexpToRegexp(path, keys) {
    var groups = path.source.match(/\((?!\?)/g);
    if (groups) {
      for (var i = 0; i < groups.length; i++) {
        keys.push({
          name: i,
          prefix: null,
          delimiter: null,
          optional: false,
          repeat: false,
          partial: false,
          asterisk: false,
          pattern: null
        });
      }
    }
    return attachKeys(path, keys);
  }
  function arrayToRegexp(path, keys, options) {
    var parts = [];
    for (var i = 0; i < path.length; i++) {
      parts.push(pathToRegexp2(path[i], keys, options).source);
    }
    var regexp = new RegExp("(?:" + parts.join("|") + ")", flags(options));
    return attachKeys(regexp, keys);
  }
  function stringToRegexp(path, keys, options) {
    return tokensToRegExp(parse(path, options), keys, options);
  }
  function tokensToRegExp(tokens, keys, options) {
    if (!isarray2(keys)) {
      options = /** @type {!Object} */
      keys || options;
      keys = [];
    }
    options = options || {};
    var strict = options.strict;
    var end = options.end !== false;
    var route = "";
    for (var i = 0; i < tokens.length; i++) {
      var token = tokens[i];
      if (typeof token === "string") {
        route += escapeString(token);
      } else {
        var prefix2 = escapeString(token.prefix);
        var capture = "(?:" + token.pattern + ")";
        keys.push(token);
        if (token.repeat) {
          capture += "(?:" + prefix2 + capture + ")*";
        }
        if (token.optional) {
          if (!token.partial) {
            capture = "(?:" + prefix2 + "(" + capture + "))?";
          } else {
            capture = prefix2 + "(" + capture + ")?";
          }
        } else {
          capture = prefix2 + "(" + capture + ")";
        }
        route += capture;
      }
    }
    var delimiter = escapeString(options.delimiter || "/");
    var endsWithDelimiter = route.slice(-delimiter.length) === delimiter;
    if (!strict) {
      route = (endsWithDelimiter ? route.slice(0, -delimiter.length) : route) + "(?:" + delimiter + "(?=$))?";
    }
    if (end) {
      route += "$";
    } else {
      route += strict && endsWithDelimiter ? "" : "(?=" + delimiter + "|$)";
    }
    return attachKeys(new RegExp("^" + route, flags(options)), keys);
  }
  function pathToRegexp2(path, keys, options) {
    if (!isarray2(keys)) {
      options = /** @type {!Object} */
      keys || options;
      keys = [];
    }
    options = options || {};
    if (path instanceof RegExp) {
      return regexpToRegexp(
        path,
        /** @type {!Array} */
        keys
      );
    }
    if (isarray2(path)) {
      return arrayToRegexp(
        /** @type {!Array} */
        path,
        /** @type {!Array} */
        keys,
        options
      );
    }
    return stringToRegexp(
      /** @type {string} */
      path,
      /** @type {!Array} */
      keys,
      options
    );
  }
  return pathToRegexp$1.exports;
}
var pathToRegexpExports = requirePathToRegexp();
const pathToRegexp = /* @__PURE__ */ getDefaultExportFromCjs(pathToRegexpExports);
var patternCache$1 = {};
var cacheLimit$1 = 1e4;
var cacheCount$1 = 0;
var compileGenerator = function compileGenerator2(pattern) {
  var cacheKey = pattern;
  var cache = patternCache$1[cacheKey] || (patternCache$1[cacheKey] = {});
  if (cache[pattern]) return cache[pattern];
  var compiledGenerator = pathToRegexp.compile(pattern);
  if (cacheCount$1 < cacheLimit$1) {
    cache[pattern] = compiledGenerator;
    cacheCount$1++;
  }
  return compiledGenerator;
};
var generatePath = function generatePath2() {
  var pattern = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "/";
  var params = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  if (pattern === "/") {
    return pattern;
  }
  var generator = compileGenerator(pattern);
  return generator(params, { pretty: true });
};
var _extends$3 = Object.assign || function(target) {
  for (var i = 1; i < arguments.length; i++) {
    var source = arguments[i];
    for (var key in source) {
      if (Object.prototype.hasOwnProperty.call(source, key)) {
        target[key] = source[key];
      }
    }
  }
  return target;
};
function _classCallCheck$3(instance, Constructor) {
  if (!(instance instanceof Constructor)) {
    throw new TypeError("Cannot call a class as a function");
  }
}
function _possibleConstructorReturn$3(self2, call) {
  if (!self2) {
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  }
  return call && (typeof call === "object" || typeof call === "function") ? call : self2;
}
function _inherits$3(subClass, superClass) {
  if (typeof superClass !== "function" && superClass !== null) {
    throw new TypeError("Super expression must either be null or a function, not " + typeof superClass);
  }
  subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, enumerable: false, writable: true, configurable: true } });
  if (superClass) Object.setPrototypeOf ? Object.setPrototypeOf(subClass, superClass) : subClass.__proto__ = superClass;
}
var Redirect = (function(_React$Component) {
  _inherits$3(Redirect2, _React$Component);
  function Redirect2() {
    _classCallCheck$3(this, Redirect2);
    return _possibleConstructorReturn$3(this, _React$Component.apply(this, arguments));
  }
  Redirect2.prototype.isStatic = function isStatic() {
    return this.context.router && this.context.router.staticContext;
  };
  Redirect2.prototype.componentWillMount = function componentWillMount() {
    invariant$1(this.context.router, "You should not use <Redirect> outside a <Router>");
    if (this.isStatic()) this.perform();
  };
  Redirect2.prototype.componentDidMount = function componentDidMount() {
    if (!this.isStatic()) this.perform();
  };
  Redirect2.prototype.componentDidUpdate = function componentDidUpdate(prevProps) {
    var prevTo = createLocation(prevProps.to);
    var nextTo = createLocation(this.props.to);
    if (locationsAreEqual(prevTo, nextTo)) {
      warning(false, "You tried to redirect to the same route you're currently on: " + ('"' + nextTo.pathname + nextTo.search + '"'));
      return;
    }
    this.perform();
  };
  Redirect2.prototype.computeTo = function computeTo(_ref) {
    var computedMatch = _ref.computedMatch, to = _ref.to;
    if (computedMatch) {
      if (typeof to === "string") {
        return generatePath(to, computedMatch.params);
      } else {
        return _extends$3({}, to, {
          pathname: generatePath(to.pathname, computedMatch.params)
        });
      }
    }
    return to;
  };
  Redirect2.prototype.perform = function perform() {
    var history2 = this.context.router.history;
    var push = this.props.push;
    var to = this.computeTo(this.props);
    if (push) {
      history2.push(to);
    } else {
      history2.replace(to);
    }
  };
  Redirect2.prototype.render = function render() {
    return null;
  };
  return Redirect2;
})(React.Component);
Redirect.propTypes = {
  computedMatch: PropTypes.object,
  // private, from <Switch>
  push: PropTypes.bool,
  from: PropTypes.string,
  to: PropTypes.oneOfType([PropTypes.string, PropTypes.object]).isRequired
};
Redirect.defaultProps = {
  push: false
};
Redirect.contextTypes = {
  router: PropTypes.shape({
    history: PropTypes.shape({
      push: PropTypes.func.isRequired,
      replace: PropTypes.func.isRequired
    }).isRequired,
    staticContext: PropTypes.object
  }).isRequired
};
var patternCache = {};
var cacheLimit = 1e4;
var cacheCount = 0;
var compilePath = function compilePath2(pattern, options) {
  var cacheKey = "" + options.end + options.strict + options.sensitive;
  var cache = patternCache[cacheKey] || (patternCache[cacheKey] = {});
  if (cache[pattern]) return cache[pattern];
  var keys = [];
  var re = pathToRegexp(pattern, keys, options);
  var compiledPattern = { re, keys };
  if (cacheCount < cacheLimit) {
    cache[pattern] = compiledPattern;
    cacheCount++;
  }
  return compiledPattern;
};
var matchPath = function matchPath2(pathname) {
  var options = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  var parent = arguments[2];
  if (typeof options === "string") options = { path: options };
  var _options = options, path = _options.path, _options$exact = _options.exact, exact = _options$exact === void 0 ? false : _options$exact, _options$strict = _options.strict, strict = _options$strict === void 0 ? false : _options$strict, _options$sensitive = _options.sensitive, sensitive = _options$sensitive === void 0 ? false : _options$sensitive;
  if (path == null) return parent;
  var _compilePath = compilePath(path, { end: exact, strict, sensitive }), re = _compilePath.re, keys = _compilePath.keys;
  var match2 = re.exec(pathname);
  if (!match2) return null;
  var url = match2[0], values = match2.slice(1);
  var isExact = pathname === url;
  if (exact && !isExact) return null;
  return {
    path,
    // the path pattern used to match
    url: path === "/" && url === "" ? "/" : url,
    // the matched portion of the URL
    isExact,
    // whether or not we matched exactly
    params: keys.reduce(function(memo, key, index) {
      memo[key.name] = values[index];
      return memo;
    }, {})
  };
};
var _extends$2 = Object.assign || function(target) {
  for (var i = 1; i < arguments.length; i++) {
    var source = arguments[i];
    for (var key in source) {
      if (Object.prototype.hasOwnProperty.call(source, key)) {
        target[key] = source[key];
      }
    }
  }
  return target;
};
function _classCallCheck$2(instance, Constructor) {
  if (!(instance instanceof Constructor)) {
    throw new TypeError("Cannot call a class as a function");
  }
}
function _possibleConstructorReturn$2(self2, call) {
  if (!self2) {
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  }
  return call && (typeof call === "object" || typeof call === "function") ? call : self2;
}
function _inherits$2(subClass, superClass) {
  if (typeof superClass !== "function" && superClass !== null) {
    throw new TypeError("Super expression must either be null or a function, not " + typeof superClass);
  }
  subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, enumerable: false, writable: true, configurable: true } });
  if (superClass) Object.setPrototypeOf ? Object.setPrototypeOf(subClass, superClass) : subClass.__proto__ = superClass;
}
var isEmptyChildren = function isEmptyChildren2(children) {
  return React.Children.count(children) === 0;
};
var Route = (function(_React$Component) {
  _inherits$2(Route2, _React$Component);
  function Route2() {
    var _temp, _this, _ret;
    _classCallCheck$2(this, Route2);
    for (var _len = arguments.length, args = Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    return _ret = (_temp = (_this = _possibleConstructorReturn$2(this, _React$Component.call.apply(_React$Component, [this].concat(args))), _this), _this.state = {
      match: _this.computeMatch(_this.props, _this.context.router)
    }, _temp), _possibleConstructorReturn$2(_this, _ret);
  }
  Route2.prototype.getChildContext = function getChildContext() {
    return {
      router: _extends$2({}, this.context.router, {
        route: {
          location: this.props.location || this.context.router.route.location,
          match: this.state.match
        }
      })
    };
  };
  Route2.prototype.computeMatch = function computeMatch(_ref, router2) {
    var computedMatch = _ref.computedMatch, location = _ref.location, path = _ref.path, strict = _ref.strict, exact = _ref.exact, sensitive = _ref.sensitive;
    if (computedMatch) return computedMatch;
    invariant$1(router2, "You should not use <Route> or withRouter() outside a <Router>");
    var route = router2.route;
    var pathname = (location || route.location).pathname;
    return matchPath(pathname, { path, strict, exact, sensitive }, route.match);
  };
  Route2.prototype.componentWillMount = function componentWillMount() {
    warning(!(this.props.component && this.props.render), "You should not use <Route component> and <Route render> in the same route; <Route render> will be ignored");
    warning(!(this.props.component && this.props.children && !isEmptyChildren(this.props.children)), "You should not use <Route component> and <Route children> in the same route; <Route children> will be ignored");
    warning(!(this.props.render && this.props.children && !isEmptyChildren(this.props.children)), "You should not use <Route render> and <Route children> in the same route; <Route children> will be ignored");
  };
  Route2.prototype.componentWillReceiveProps = function componentWillReceiveProps(nextProps, nextContext) {
    warning(!(nextProps.location && !this.props.location), '<Route> elements should not change from uncontrolled to controlled (or vice versa). You initially used no "location" prop and then provided one on a subsequent render.');
    warning(!(!nextProps.location && this.props.location), '<Route> elements should not change from controlled to uncontrolled (or vice versa). You provided a "location" prop initially but omitted it on a subsequent render.');
    this.setState({
      match: this.computeMatch(nextProps, nextContext.router)
    });
  };
  Route2.prototype.render = function render() {
    var match2 = this.state.match;
    var _props = this.props, children = _props.children, component = _props.component, render2 = _props.render;
    var _context$router = this.context.router, history2 = _context$router.history, route = _context$router.route, staticContext = _context$router.staticContext;
    var location = this.props.location || route.location;
    var props = { match: match2, location, history: history2, staticContext };
    if (component) return match2 ? React.createElement(component, props) : null;
    if (render2) return match2 ? render2(props) : null;
    if (typeof children === "function") return children(props);
    if (children && !isEmptyChildren(children)) return React.Children.only(children);
    return null;
  };
  return Route2;
})(React.Component);
Route.propTypes = {
  computedMatch: PropTypes.object,
  // private, from <Switch>
  path: PropTypes.string,
  exact: PropTypes.bool,
  strict: PropTypes.bool,
  sensitive: PropTypes.bool,
  component: PropTypes.func,
  render: PropTypes.func,
  children: PropTypes.oneOfType([PropTypes.func, PropTypes.node]),
  location: PropTypes.object
};
Route.contextTypes = {
  router: PropTypes.shape({
    history: PropTypes.object.isRequired,
    route: PropTypes.object.isRequired,
    staticContext: PropTypes.object
  })
};
Route.childContextTypes = {
  router: PropTypes.object.isRequired
};
var _extends$1 = Object.assign || function(target) {
  for (var i = 1; i < arguments.length; i++) {
    var source = arguments[i];
    for (var key in source) {
      if (Object.prototype.hasOwnProperty.call(source, key)) {
        target[key] = source[key];
      }
    }
  }
  return target;
};
function _objectWithoutProperties$1(obj, keys) {
  var target = {};
  for (var i in obj) {
    if (keys.indexOf(i) >= 0) continue;
    if (!Object.prototype.hasOwnProperty.call(obj, i)) continue;
    target[i] = obj[i];
  }
  return target;
}
function _classCallCheck$1(instance, Constructor) {
  if (!(instance instanceof Constructor)) {
    throw new TypeError("Cannot call a class as a function");
  }
}
function _possibleConstructorReturn$1(self2, call) {
  if (!self2) {
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  }
  return call && (typeof call === "object" || typeof call === "function") ? call : self2;
}
function _inherits$1(subClass, superClass) {
  if (typeof superClass !== "function" && superClass !== null) {
    throw new TypeError("Super expression must either be null or a function, not " + typeof superClass);
  }
  subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, enumerable: false, writable: true, configurable: true } });
  if (superClass) Object.setPrototypeOf ? Object.setPrototypeOf(subClass, superClass) : subClass.__proto__ = superClass;
}
var addLeadingSlash = function addLeadingSlash2(path) {
  return path.charAt(0) === "/" ? path : "/" + path;
};
var addBasename = function addBasename2(basename, location) {
  if (!basename) return location;
  return _extends$1({}, location, {
    pathname: addLeadingSlash(basename) + location.pathname
  });
};
var stripBasename = function stripBasename2(basename, location) {
  if (!basename) return location;
  var base = addLeadingSlash(basename);
  if (location.pathname.indexOf(base) !== 0) return location;
  return _extends$1({}, location, {
    pathname: location.pathname.substr(base.length)
  });
};
var createURL = function createURL2(location) {
  return typeof location === "string" ? location : createPath(location);
};
var staticHandler = function staticHandler2(methodName) {
  return function() {
    invariant$1(false, "You cannot %s with <StaticRouter>", methodName);
  };
};
var noop = function noop2() {
};
var StaticRouter = (function(_React$Component) {
  _inherits$1(StaticRouter2, _React$Component);
  function StaticRouter2() {
    var _temp, _this, _ret;
    _classCallCheck$1(this, StaticRouter2);
    for (var _len = arguments.length, args = Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    return _ret = (_temp = (_this = _possibleConstructorReturn$1(this, _React$Component.call.apply(_React$Component, [this].concat(args))), _this), _this.createHref = function(path) {
      return addLeadingSlash(_this.props.basename + createURL(path));
    }, _this.handlePush = function(location) {
      var _this$props = _this.props, basename = _this$props.basename, context = _this$props.context;
      context.action = "PUSH";
      context.location = addBasename(basename, createLocation(location));
      context.url = createURL(context.location);
    }, _this.handleReplace = function(location) {
      var _this$props2 = _this.props, basename = _this$props2.basename, context = _this$props2.context;
      context.action = "REPLACE";
      context.location = addBasename(basename, createLocation(location));
      context.url = createURL(context.location);
    }, _this.handleListen = function() {
      return noop;
    }, _this.handleBlock = function() {
      return noop;
    }, _temp), _possibleConstructorReturn$1(_this, _ret);
  }
  StaticRouter2.prototype.getChildContext = function getChildContext() {
    return {
      router: {
        staticContext: this.props.context
      }
    };
  };
  StaticRouter2.prototype.componentWillMount = function componentWillMount() {
    warning(!this.props.history, "<StaticRouter> ignores the history prop. To use a custom history, use `import { Router }` instead of `import { StaticRouter as Router }`.");
  };
  StaticRouter2.prototype.render = function render() {
    var _props = this.props, basename = _props.basename;
    _props.context;
    var location = _props.location, props = _objectWithoutProperties$1(_props, ["basename", "context", "location"]);
    var history2 = {
      createHref: this.createHref,
      action: "POP",
      location: stripBasename(basename, createLocation(location)),
      push: this.handlePush,
      replace: this.handleReplace,
      go: staticHandler("go"),
      goBack: staticHandler("goBack"),
      goForward: staticHandler("goForward"),
      listen: this.handleListen,
      block: this.handleBlock
    };
    return React.createElement(Router, _extends$1({}, props, { history: history2 }));
  };
  return StaticRouter2;
})(React.Component);
StaticRouter.propTypes = {
  basename: PropTypes.string,
  context: PropTypes.object.isRequired,
  location: PropTypes.oneOfType([PropTypes.string, PropTypes.object])
};
StaticRouter.defaultProps = {
  basename: "",
  location: "/"
};
StaticRouter.childContextTypes = {
  router: PropTypes.object.isRequired
};
function _classCallCheck(instance, Constructor) {
  if (!(instance instanceof Constructor)) {
    throw new TypeError("Cannot call a class as a function");
  }
}
function _possibleConstructorReturn(self2, call) {
  if (!self2) {
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  }
  return call && (typeof call === "object" || typeof call === "function") ? call : self2;
}
function _inherits(subClass, superClass) {
  if (typeof superClass !== "function" && superClass !== null) {
    throw new TypeError("Super expression must either be null or a function, not " + typeof superClass);
  }
  subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, enumerable: false, writable: true, configurable: true } });
  if (superClass) Object.setPrototypeOf ? Object.setPrototypeOf(subClass, superClass) : subClass.__proto__ = superClass;
}
var Switch = (function(_React$Component) {
  _inherits(Switch2, _React$Component);
  function Switch2() {
    _classCallCheck(this, Switch2);
    return _possibleConstructorReturn(this, _React$Component.apply(this, arguments));
  }
  Switch2.prototype.componentWillMount = function componentWillMount() {
    invariant$1(this.context.router, "You should not use <Switch> outside a <Router>");
  };
  Switch2.prototype.componentWillReceiveProps = function componentWillReceiveProps(nextProps) {
    warning(!(nextProps.location && !this.props.location), '<Switch> elements should not change from uncontrolled to controlled (or vice versa). You initially used no "location" prop and then provided one on a subsequent render.');
    warning(!(!nextProps.location && this.props.location), '<Switch> elements should not change from controlled to uncontrolled (or vice versa). You provided a "location" prop initially but omitted it on a subsequent render.');
  };
  Switch2.prototype.render = function render() {
    var route = this.context.router.route;
    var children = this.props.children;
    var location = this.props.location || route.location;
    var match2 = void 0, child = void 0;
    React.Children.forEach(children, function(element) {
      if (match2 == null && React.isValidElement(element)) {
        var _element$props = element.props, pathProp = _element$props.path, exact = _element$props.exact, strict = _element$props.strict, sensitive = _element$props.sensitive, from = _element$props.from;
        var path = pathProp || from;
        child = element;
        match2 = matchPath(location.pathname, { path, exact, strict, sensitive }, route.match);
      }
    });
    return match2 ? React.cloneElement(child, { location, computedMatch: match2 }) : null;
  };
  return Switch2;
})(React.Component);
Switch.contextTypes = {
  router: PropTypes.shape({
    route: PropTypes.object.isRequired
  }).isRequired
};
Switch.propTypes = {
  children: PropTypes.node,
  location: PropTypes.object
};
var hoistNonReactStatics_cjs;
var hasRequiredHoistNonReactStatics_cjs;
function requireHoistNonReactStatics_cjs() {
  if (hasRequiredHoistNonReactStatics_cjs) return hoistNonReactStatics_cjs;
  hasRequiredHoistNonReactStatics_cjs = 1;
  var REACT_STATICS = {
    childContextTypes: true,
    contextTypes: true,
    defaultProps: true,
    displayName: true,
    getDefaultProps: true,
    getDerivedStateFromProps: true,
    mixins: true,
    propTypes: true,
    type: true
  };
  var KNOWN_STATICS = {
    name: true,
    length: true,
    prototype: true,
    caller: true,
    callee: true,
    arguments: true,
    arity: true
  };
  var defineProperty = Object.defineProperty;
  var getOwnPropertyNames = Object.getOwnPropertyNames;
  var getOwnPropertySymbols = Object.getOwnPropertySymbols;
  var getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
  var getPrototypeOf = Object.getPrototypeOf;
  var objectPrototype = getPrototypeOf && getPrototypeOf(Object);
  function hoistNonReactStatics(targetComponent, sourceComponent, blacklist) {
    if (typeof sourceComponent !== "string") {
      if (objectPrototype) {
        var inheritedComponent = getPrototypeOf(sourceComponent);
        if (inheritedComponent && inheritedComponent !== objectPrototype) {
          hoistNonReactStatics(targetComponent, inheritedComponent, blacklist);
        }
      }
      var keys = getOwnPropertyNames(sourceComponent);
      if (getOwnPropertySymbols) {
        keys = keys.concat(getOwnPropertySymbols(sourceComponent));
      }
      for (var i = 0; i < keys.length; ++i) {
        var key = keys[i];
        if (!REACT_STATICS[key] && !KNOWN_STATICS[key] && (!blacklist || !blacklist[key])) {
          var descriptor = getOwnPropertyDescriptor(sourceComponent, key);
          try {
            defineProperty(targetComponent, key, descriptor);
          } catch (e) {
          }
        }
      }
      return targetComponent;
    }
    return targetComponent;
  }
  hoistNonReactStatics_cjs = hoistNonReactStatics;
  return hoistNonReactStatics_cjs;
}
var hoistNonReactStatics_cjsExports = requireHoistNonReactStatics_cjs();
const hoistStatics = /* @__PURE__ */ getDefaultExportFromCjs(hoistNonReactStatics_cjsExports);
var _extends = Object.assign || function(target) {
  for (var i = 1; i < arguments.length; i++) {
    var source = arguments[i];
    for (var key in source) {
      if (Object.prototype.hasOwnProperty.call(source, key)) {
        target[key] = source[key];
      }
    }
  }
  return target;
};
function _objectWithoutProperties(obj, keys) {
  var target = {};
  for (var i in obj) {
    if (keys.indexOf(i) >= 0) continue;
    if (!Object.prototype.hasOwnProperty.call(obj, i)) continue;
    target[i] = obj[i];
  }
  return target;
}
var withRouter = function withRouter2(Component) {
  var C = function C2(props) {
    var wrappedComponentRef = props.wrappedComponentRef, remainingProps = _objectWithoutProperties(props, ["wrappedComponentRef"]);
    return React.createElement(Route, {
      children: function children(routeComponentProps) {
        return React.createElement(Component, _extends({}, remainingProps, routeComponentProps, {
          ref: wrappedComponentRef
        }));
      }
    });
  };
  C.displayName = "withRouter(" + (Component.displayName || Component.name) + ")";
  C.WrappedComponent = Component;
  C.propTypes = {
    wrappedComponentRef: PropTypes.func
  };
  return hoistStatics(C, Component);
};
const es = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  MemoryRouter,
  Prompt,
  Redirect,
  Route,
  Router,
  StaticRouter,
  Switch,
  generatePath,
  matchPath,
  withRouter
}, Symbol.toStringTag, { value: "Module" }));
const require$$0 = /* @__PURE__ */ getAugmentedNamespace(es);
var hasRequiredConnectedRouter;
function requireConnectedRouter() {
  if (hasRequiredConnectedRouter) return ConnectedRouter;
  hasRequiredConnectedRouter = 1;
  Object.defineProperty(ConnectedRouter, "__esModule", {
    value: true
  });
  ConnectedRouter.__RewireAPI__ = ConnectedRouter.__ResetDependency__ = ConnectedRouter.__set__ = ConnectedRouter.__Rewire__ = ConnectedRouter.__GetDependency__ = ConnectedRouter.__get__ = void 0;
  var _typeof2 = typeof Symbol === "function" && typeof Symbol.iterator === "symbol" ? function(obj) {
    return typeof obj;
  } : function(obj) {
    return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj;
  };
  var _createClass = /* @__PURE__ */ (function() {
    function defineProperties(target, props) {
      for (var i = 0; i < props.length; i++) {
        var descriptor = props[i];
        descriptor.enumerable = descriptor.enumerable || false;
        descriptor.configurable = true;
        if ("value" in descriptor) descriptor.writable = true;
        Object.defineProperty(target, descriptor.key, descriptor);
      }
    }
    return function(Constructor, protoProps, staticProps) {
      if (protoProps) defineProperties(Constructor.prototype, protoProps);
      if (staticProps) defineProperties(Constructor, staticProps);
      return Constructor;
    };
  })();
  var _react = requireReact();
  var _react2 = _interopRequireDefault(_react);
  var _propTypes = /* @__PURE__ */ requirePropTypes();
  var _propTypes2 = _interopRequireDefault(_propTypes);
  var _reactRedux = require$$2;
  var _reactRouter = require$$0;
  var _actions = requireActions();
  function _interopRequireDefault(obj) {
    return obj && obj.__esModule ? obj : { default: obj };
  }
  function _classCallCheck2(instance, Constructor) {
    if (!(instance instanceof Constructor)) {
      throw new TypeError("Cannot call a class as a function");
    }
  }
  function _possibleConstructorReturn2(self2, call) {
    if (!self2) {
      throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    }
    return call && (typeof call === "object" || typeof call === "function") ? call : self2;
  }
  function _inherits2(subClass, superClass) {
    if (typeof superClass !== "function" && superClass !== null) {
      throw new TypeError("Super expression must either be null or a function, not " + typeof superClass);
    }
    subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, enumerable: false, writable: true, configurable: true } });
    if (superClass) Object.setPrototypeOf ? Object.setPrototypeOf(subClass, superClass) : subClass.__proto__ = superClass;
  }
  var createConnectedRouter = function createConnectedRouter2(structure) {
    var getIn2 = structure.getIn, toJS = structure.toJS;
    var ConnectedRouter2 = (function(_get__2) {
      _inherits2(ConnectedRouter3, _get__2);
      function ConnectedRouter3(props, context) {
        _classCallCheck2(this, ConnectedRouter3);
        var _this = _possibleConstructorReturn2(this, (ConnectedRouter3.__proto__ || Object.getPrototypeOf(ConnectedRouter3)).call(this, props));
        _this.inTimeTravelling = false;
        _this.unsubscribe = context.store.subscribe(function() {
          var _toJS = toJS(getIn2(context.store.getState(), ["router", "location"])), pathnameInStore = _toJS.pathname, searchInStore = _toJS.search, hashInStore = _toJS.hash;
          var _props$history$locati = props.history.location, pathnameInHistory = _props$history$locati.pathname, searchInHistory = _props$history$locati.search, hashInHistory = _props$history$locati.hash;
          if (pathnameInHistory !== pathnameInStore || searchInHistory !== searchInStore || hashInHistory !== hashInStore) {
            _this.inTimeTravelling = true;
            props.history.push({
              pathname: pathnameInStore,
              search: searchInStore,
              hash: hashInStore
            });
          }
        });
        var handleLocationChange = function handleLocationChange2(location, action) {
          if (!_this.inTimeTravelling) {
            props.onLocationChanged(location, action);
          } else {
            _this.inTimeTravelling = false;
          }
        };
        _this.unlisten = props.history.listen(handleLocationChange);
        handleLocationChange(props.history.location, props.history.action);
        return _this;
      }
      _createClass(ConnectedRouter3, [{
        key: "componentWillUnmount",
        value: function componentWillUnmount() {
          this.unlisten();
          this.unsubscribe();
        }
      }, {
        key: "render",
        value: function render() {
          var _props = this.props, history2 = _props.history, children = _props.children;
          return _get__("React").createElement(
            _get__("Router"),
            { history: history2 },
            children
          );
        }
      }]);
      return ConnectedRouter3;
    })(_get__("Component"));
    ConnectedRouter2.contextTypes = {
      store: _get__("PropTypes").shape({
        getState: _get__("PropTypes").func.isRequired,
        subscribe: _get__("PropTypes").func.isRequired
      }).isRequired
    };
    ConnectedRouter2.propTypes = {
      history: _get__("PropTypes").shape({
        action: _get__("PropTypes").string.isRequired,
        listen: _get__("PropTypes").func.isRequired,
        location: _get__("PropTypes").object.isRequired,
        push: _get__("PropTypes").func.isRequired
      }).isRequired,
      location: _get__("PropTypes").oneOfType([_get__("PropTypes").object, _get__("PropTypes").string]).isRequired,
      action: _get__("PropTypes").string.isRequired,
      basename: _get__("PropTypes").string,
      children: _get__("PropTypes").oneOfType([_get__("PropTypes").func, _get__("PropTypes").node]),
      onLocationChanged: _get__("PropTypes").func.isRequired
    };
    var mapStateToProps = function mapStateToProps2(state) {
      return {
        action: getIn2(state, ["router", "action"]),
        location: getIn2(state, ["router", "location"])
      };
    };
    var mapDispatchToProps = function mapDispatchToProps2(dispatch) {
      return {
        onLocationChanged: function onLocationChanged(location, action) {
          return dispatch(_get__("onLocationChanged")(location, action));
        }
      };
    };
    return _get__("connect")(mapStateToProps, mapDispatchToProps)(ConnectedRouter2);
  };
  ConnectedRouter.default = _get__("createConnectedRouter");
  function _getGlobalObject() {
    try {
      if (!!commonjsGlobal) {
        return commonjsGlobal;
      }
    } catch (e) {
      try {
        if (!!window) {
          return window;
        }
      } catch (e2) {
        return this;
      }
    }
  }
  var _RewireModuleId__ = null;
  function _getRewireModuleId__() {
    if (_RewireModuleId__ === null) {
      var globalVariable = _getGlobalObject();
      if (!globalVariable.__$$GLOBAL_REWIRE_NEXT_MODULE_ID__) {
        globalVariable.__$$GLOBAL_REWIRE_NEXT_MODULE_ID__ = 0;
      }
      _RewireModuleId__ = __$$GLOBAL_REWIRE_NEXT_MODULE_ID__++;
    }
    return _RewireModuleId__;
  }
  function _getRewireRegistry__() {
    var theGlobalVariable = _getGlobalObject();
    if (!theGlobalVariable.__$$GLOBAL_REWIRE_REGISTRY__) {
      theGlobalVariable.__$$GLOBAL_REWIRE_REGISTRY__ = /* @__PURE__ */ Object.create(null);
    }
    return __$$GLOBAL_REWIRE_REGISTRY__;
  }
  function _getRewiredData__() {
    var moduleId = _getRewireModuleId__();
    var registry = _getRewireRegistry__();
    var rewireData = registry[moduleId];
    if (!rewireData) {
      registry[moduleId] = /* @__PURE__ */ Object.create(null);
      rewireData = registry[moduleId];
    }
    return rewireData;
  }
  (function registerResetAll() {
    var theGlobalVariable = _getGlobalObject();
    if (!theGlobalVariable["__rewire_reset_all__"]) {
      theGlobalVariable["__rewire_reset_all__"] = function() {
        theGlobalVariable.__$$GLOBAL_REWIRE_REGISTRY__ = /* @__PURE__ */ Object.create(null);
      };
    }
  })();
  var INTENTIONAL_UNDEFINED = "__INTENTIONAL_UNDEFINED__";
  var _RewireAPI__ = {};
  (function() {
    function addPropertyToAPIObject(name, value) {
      Object.defineProperty(_RewireAPI__, name, {
        value,
        enumerable: false,
        configurable: true
      });
    }
    addPropertyToAPIObject("__get__", _get__);
    addPropertyToAPIObject("__GetDependency__", _get__);
    addPropertyToAPIObject("__Rewire__", _set__);
    addPropertyToAPIObject("__set__", _set__);
    addPropertyToAPIObject("__reset__", _reset__);
    addPropertyToAPIObject("__ResetDependency__", _reset__);
    addPropertyToAPIObject("__with__", _with__);
  })();
  function _get__(variableName) {
    var rewireData = _getRewiredData__();
    if (rewireData[variableName] === void 0) {
      return _get_original__(variableName);
    } else {
      var value = rewireData[variableName];
      if (value === INTENTIONAL_UNDEFINED) {
        return void 0;
      } else {
        return value;
      }
    }
  }
  function _get_original__(variableName) {
    switch (variableName) {
      case "Component":
        return _react.Component;
      case "PropTypes":
        return _propTypes2.default;
      case "onLocationChanged":
        return _actions.onLocationChanged;
      case "connect":
        return _reactRedux.connect;
      case "createConnectedRouter":
        return createConnectedRouter;
      case "React":
        return _react2.default;
      case "Router":
        return _reactRouter.Router;
    }
    return void 0;
  }
  function _set__(variableName, value) {
    var rewireData = _getRewiredData__();
    if ((typeof variableName === "undefined" ? "undefined" : _typeof2(variableName)) === "object") {
      Object.keys(variableName).forEach(function(name) {
        rewireData[name] = variableName[name];
      });
    } else {
      if (value === void 0) {
        rewireData[variableName] = INTENTIONAL_UNDEFINED;
      } else {
        rewireData[variableName] = value;
      }
      return function() {
        _reset__(variableName);
      };
    }
  }
  function _reset__(variableName) {
    var rewireData = _getRewiredData__();
    delete rewireData[variableName];
    if (Object.keys(rewireData).length == 0) {
      delete _getRewireRegistry__()[_getRewireModuleId__];
    }
  }
  function _with__(object) {
    var rewireData = _getRewiredData__();
    var rewiredVariableNames = Object.keys(object);
    var previousValues = {};
    function reset() {
      rewiredVariableNames.forEach(function(variableName) {
        rewireData[variableName] = previousValues[variableName];
      });
    }
    return function(callback) {
      rewiredVariableNames.forEach(function(variableName) {
        previousValues[variableName] = rewireData[variableName];
        rewireData[variableName] = object[variableName];
      });
      var result = callback();
      if (!!result && typeof result.then == "function") {
        result.then(reset).catch(reset);
      } else {
        reset();
      }
      return result;
    };
  }
  var _typeOfOriginalExport = typeof createConnectedRouter === "undefined" ? "undefined" : _typeof2(createConnectedRouter);
  function addNonEnumerableProperty(name, value) {
    Object.defineProperty(createConnectedRouter, name, {
      value,
      enumerable: false,
      configurable: true
    });
  }
  if ((_typeOfOriginalExport === "object" || _typeOfOriginalExport === "function") && Object.isExtensible(createConnectedRouter)) {
    addNonEnumerableProperty("__get__", _get__);
    addNonEnumerableProperty("__GetDependency__", _get__);
    addNonEnumerableProperty("__Rewire__", _set__);
    addNonEnumerableProperty("__set__", _set__);
    addNonEnumerableProperty("__reset__", _reset__);
    addNonEnumerableProperty("__ResetDependency__", _reset__);
    addNonEnumerableProperty("__with__", _with__);
    addNonEnumerableProperty("__RewireAPI__", _RewireAPI__);
  }
  ConnectedRouter.__get__ = _get__;
  ConnectedRouter.__GetDependency__ = _get__;
  ConnectedRouter.__Rewire__ = _set__;
  ConnectedRouter.__set__ = _set__;
  ConnectedRouter.__ResetDependency__ = _reset__;
  ConnectedRouter.__RewireAPI__ = _RewireAPI__;
  return ConnectedRouter;
}
var reducer = {};
var hasRequiredReducer;
function requireReducer() {
  if (hasRequiredReducer) return reducer;
  hasRequiredReducer = 1;
  Object.defineProperty(reducer, "__esModule", {
    value: true
  });
  reducer.__RewireAPI__ = reducer.__ResetDependency__ = reducer.__set__ = reducer.__Rewire__ = reducer.__GetDependency__ = reducer.__get__ = void 0;
  var _typeof2 = typeof Symbol === "function" && typeof Symbol.iterator === "symbol" ? function(obj) {
    return typeof obj;
  } : function(obj) {
    return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj;
  };
  var _actions = requireActions();
  var createConnectRouter = function createConnectRouter2(structure) {
    var fromJS = structure.fromJS, merge = structure.merge;
    var createRouterReducer = function createRouterReducer2(history2) {
      var initialRouterState = fromJS({
        location: history2.location,
        action: history2.action
      });
      return function() {
        var state = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : initialRouterState;
        var _ref = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, type = _ref.type, payload = _ref.payload;
        if (type === _get__("LOCATION_CHANGE")) {
          return merge(state, payload);
        }
        return state;
      };
    };
    return createRouterReducer;
  };
  reducer.default = _get__("createConnectRouter");
  function _getGlobalObject() {
    try {
      if (!!commonjsGlobal) {
        return commonjsGlobal;
      }
    } catch (e) {
      try {
        if (!!window) {
          return window;
        }
      } catch (e2) {
        return this;
      }
    }
  }
  var _RewireModuleId__ = null;
  function _getRewireModuleId__() {
    if (_RewireModuleId__ === null) {
      var globalVariable = _getGlobalObject();
      if (!globalVariable.__$$GLOBAL_REWIRE_NEXT_MODULE_ID__) {
        globalVariable.__$$GLOBAL_REWIRE_NEXT_MODULE_ID__ = 0;
      }
      _RewireModuleId__ = __$$GLOBAL_REWIRE_NEXT_MODULE_ID__++;
    }
    return _RewireModuleId__;
  }
  function _getRewireRegistry__() {
    var theGlobalVariable = _getGlobalObject();
    if (!theGlobalVariable.__$$GLOBAL_REWIRE_REGISTRY__) {
      theGlobalVariable.__$$GLOBAL_REWIRE_REGISTRY__ = /* @__PURE__ */ Object.create(null);
    }
    return __$$GLOBAL_REWIRE_REGISTRY__;
  }
  function _getRewiredData__() {
    var moduleId = _getRewireModuleId__();
    var registry = _getRewireRegistry__();
    var rewireData = registry[moduleId];
    if (!rewireData) {
      registry[moduleId] = /* @__PURE__ */ Object.create(null);
      rewireData = registry[moduleId];
    }
    return rewireData;
  }
  (function registerResetAll() {
    var theGlobalVariable = _getGlobalObject();
    if (!theGlobalVariable["__rewire_reset_all__"]) {
      theGlobalVariable["__rewire_reset_all__"] = function() {
        theGlobalVariable.__$$GLOBAL_REWIRE_REGISTRY__ = /* @__PURE__ */ Object.create(null);
      };
    }
  })();
  var INTENTIONAL_UNDEFINED = "__INTENTIONAL_UNDEFINED__";
  var _RewireAPI__ = {};
  (function() {
    function addPropertyToAPIObject(name, value) {
      Object.defineProperty(_RewireAPI__, name, {
        value,
        enumerable: false,
        configurable: true
      });
    }
    addPropertyToAPIObject("__get__", _get__);
    addPropertyToAPIObject("__GetDependency__", _get__);
    addPropertyToAPIObject("__Rewire__", _set__);
    addPropertyToAPIObject("__set__", _set__);
    addPropertyToAPIObject("__reset__", _reset__);
    addPropertyToAPIObject("__ResetDependency__", _reset__);
    addPropertyToAPIObject("__with__", _with__);
  })();
  function _get__(variableName) {
    var rewireData = _getRewiredData__();
    if (rewireData[variableName] === void 0) {
      return _get_original__(variableName);
    } else {
      var value = rewireData[variableName];
      if (value === INTENTIONAL_UNDEFINED) {
        return void 0;
      } else {
        return value;
      }
    }
  }
  function _get_original__(variableName) {
    switch (variableName) {
      case "LOCATION_CHANGE":
        return _actions.LOCATION_CHANGE;
      case "createConnectRouter":
        return createConnectRouter;
    }
    return void 0;
  }
  function _set__(variableName, value) {
    var rewireData = _getRewiredData__();
    if ((typeof variableName === "undefined" ? "undefined" : _typeof2(variableName)) === "object") {
      Object.keys(variableName).forEach(function(name) {
        rewireData[name] = variableName[name];
      });
    } else {
      if (value === void 0) {
        rewireData[variableName] = INTENTIONAL_UNDEFINED;
      } else {
        rewireData[variableName] = value;
      }
      return function() {
        _reset__(variableName);
      };
    }
  }
  function _reset__(variableName) {
    var rewireData = _getRewiredData__();
    delete rewireData[variableName];
    if (Object.keys(rewireData).length == 0) {
      delete _getRewireRegistry__()[_getRewireModuleId__];
    }
  }
  function _with__(object) {
    var rewireData = _getRewiredData__();
    var rewiredVariableNames = Object.keys(object);
    var previousValues = {};
    function reset() {
      rewiredVariableNames.forEach(function(variableName) {
        rewireData[variableName] = previousValues[variableName];
      });
    }
    return function(callback) {
      rewiredVariableNames.forEach(function(variableName) {
        previousValues[variableName] = rewireData[variableName];
        rewireData[variableName] = object[variableName];
      });
      var result = callback();
      if (!!result && typeof result.then == "function") {
        result.then(reset).catch(reset);
      } else {
        reset();
      }
      return result;
    };
  }
  var _typeOfOriginalExport = typeof createConnectRouter === "undefined" ? "undefined" : _typeof2(createConnectRouter);
  function addNonEnumerableProperty(name, value) {
    Object.defineProperty(createConnectRouter, name, {
      value,
      enumerable: false,
      configurable: true
    });
  }
  if ((_typeOfOriginalExport === "object" || _typeOfOriginalExport === "function") && Object.isExtensible(createConnectRouter)) {
    addNonEnumerableProperty("__get__", _get__);
    addNonEnumerableProperty("__GetDependency__", _get__);
    addNonEnumerableProperty("__Rewire__", _set__);
    addNonEnumerableProperty("__set__", _set__);
    addNonEnumerableProperty("__reset__", _reset__);
    addNonEnumerableProperty("__ResetDependency__", _reset__);
    addNonEnumerableProperty("__with__", _with__);
    addNonEnumerableProperty("__RewireAPI__", _RewireAPI__);
  }
  reducer.__get__ = _get__;
  reducer.__GetDependency__ = _get__;
  reducer.__Rewire__ = _set__;
  reducer.__set__ = _set__;
  reducer.__ResetDependency__ = _reset__;
  reducer.__RewireAPI__ = _RewireAPI__;
  return reducer;
}
var middleware = {};
var hasRequiredMiddleware;
function requireMiddleware() {
  if (hasRequiredMiddleware) return middleware;
  hasRequiredMiddleware = 1;
  Object.defineProperty(middleware, "__esModule", {
    value: true
  });
  middleware.__RewireAPI__ = middleware.__ResetDependency__ = middleware.__set__ = middleware.__Rewire__ = middleware.__GetDependency__ = middleware.__get__ = void 0;
  var _typeof2 = typeof Symbol === "function" && typeof Symbol.iterator === "symbol" ? function(obj) {
    return typeof obj;
  } : function(obj) {
    return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj;
  };
  var _actions = requireActions();
  function _toConsumableArray(arr) {
    if (Array.isArray(arr)) {
      for (var i = 0, arr2 = Array(arr.length); i < arr.length; i++) {
        arr2[i] = arr[i];
      }
      return arr2;
    } else {
      return Array.from(arr);
    }
  }
  var routerMiddleware = function routerMiddleware2(history2) {
    return function(store2) {
      return function(next) {
        return function(action) {
          if (action.type !== _get__("CALL_HISTORY_METHOD")) {
            return next(action);
          }
          var _action$payload = action.payload, method = _action$payload.method, args = _action$payload.args;
          history2[method].apply(history2, _toConsumableArray(args));
        };
      };
    };
  };
  middleware.default = _get__("routerMiddleware");
  function _getGlobalObject() {
    try {
      if (!!commonjsGlobal) {
        return commonjsGlobal;
      }
    } catch (e) {
      try {
        if (!!window) {
          return window;
        }
      } catch (e2) {
        return this;
      }
    }
  }
  var _RewireModuleId__ = null;
  function _getRewireModuleId__() {
    if (_RewireModuleId__ === null) {
      var globalVariable = _getGlobalObject();
      if (!globalVariable.__$$GLOBAL_REWIRE_NEXT_MODULE_ID__) {
        globalVariable.__$$GLOBAL_REWIRE_NEXT_MODULE_ID__ = 0;
      }
      _RewireModuleId__ = __$$GLOBAL_REWIRE_NEXT_MODULE_ID__++;
    }
    return _RewireModuleId__;
  }
  function _getRewireRegistry__() {
    var theGlobalVariable = _getGlobalObject();
    if (!theGlobalVariable.__$$GLOBAL_REWIRE_REGISTRY__) {
      theGlobalVariable.__$$GLOBAL_REWIRE_REGISTRY__ = /* @__PURE__ */ Object.create(null);
    }
    return __$$GLOBAL_REWIRE_REGISTRY__;
  }
  function _getRewiredData__() {
    var moduleId = _getRewireModuleId__();
    var registry = _getRewireRegistry__();
    var rewireData = registry[moduleId];
    if (!rewireData) {
      registry[moduleId] = /* @__PURE__ */ Object.create(null);
      rewireData = registry[moduleId];
    }
    return rewireData;
  }
  (function registerResetAll() {
    var theGlobalVariable = _getGlobalObject();
    if (!theGlobalVariable["__rewire_reset_all__"]) {
      theGlobalVariable["__rewire_reset_all__"] = function() {
        theGlobalVariable.__$$GLOBAL_REWIRE_REGISTRY__ = /* @__PURE__ */ Object.create(null);
      };
    }
  })();
  var INTENTIONAL_UNDEFINED = "__INTENTIONAL_UNDEFINED__";
  var _RewireAPI__ = {};
  (function() {
    function addPropertyToAPIObject(name, value) {
      Object.defineProperty(_RewireAPI__, name, {
        value,
        enumerable: false,
        configurable: true
      });
    }
    addPropertyToAPIObject("__get__", _get__);
    addPropertyToAPIObject("__GetDependency__", _get__);
    addPropertyToAPIObject("__Rewire__", _set__);
    addPropertyToAPIObject("__set__", _set__);
    addPropertyToAPIObject("__reset__", _reset__);
    addPropertyToAPIObject("__ResetDependency__", _reset__);
    addPropertyToAPIObject("__with__", _with__);
  })();
  function _get__(variableName) {
    var rewireData = _getRewiredData__();
    if (rewireData[variableName] === void 0) {
      return _get_original__(variableName);
    } else {
      var value = rewireData[variableName];
      if (value === INTENTIONAL_UNDEFINED) {
        return void 0;
      } else {
        return value;
      }
    }
  }
  function _get_original__(variableName) {
    switch (variableName) {
      case "CALL_HISTORY_METHOD":
        return _actions.CALL_HISTORY_METHOD;
      case "routerMiddleware":
        return routerMiddleware;
    }
    return void 0;
  }
  function _set__(variableName, value) {
    var rewireData = _getRewiredData__();
    if ((typeof variableName === "undefined" ? "undefined" : _typeof2(variableName)) === "object") {
      Object.keys(variableName).forEach(function(name) {
        rewireData[name] = variableName[name];
      });
    } else {
      if (value === void 0) {
        rewireData[variableName] = INTENTIONAL_UNDEFINED;
      } else {
        rewireData[variableName] = value;
      }
      return function() {
        _reset__(variableName);
      };
    }
  }
  function _reset__(variableName) {
    var rewireData = _getRewiredData__();
    delete rewireData[variableName];
    if (Object.keys(rewireData).length == 0) {
      delete _getRewireRegistry__()[_getRewireModuleId__];
    }
  }
  function _with__(object) {
    var rewireData = _getRewiredData__();
    var rewiredVariableNames = Object.keys(object);
    var previousValues = {};
    function reset() {
      rewiredVariableNames.forEach(function(variableName) {
        rewireData[variableName] = previousValues[variableName];
      });
    }
    return function(callback) {
      rewiredVariableNames.forEach(function(variableName) {
        previousValues[variableName] = rewireData[variableName];
        rewireData[variableName] = object[variableName];
      });
      var result = callback();
      if (!!result && typeof result.then == "function") {
        result.then(reset).catch(reset);
      } else {
        reset();
      }
      return result;
    };
  }
  var _typeOfOriginalExport = typeof routerMiddleware === "undefined" ? "undefined" : _typeof2(routerMiddleware);
  function addNonEnumerableProperty(name, value) {
    Object.defineProperty(routerMiddleware, name, {
      value,
      enumerable: false,
      configurable: true
    });
  }
  if ((_typeOfOriginalExport === "object" || _typeOfOriginalExport === "function") && Object.isExtensible(routerMiddleware)) {
    addNonEnumerableProperty("__get__", _get__);
    addNonEnumerableProperty("__GetDependency__", _get__);
    addNonEnumerableProperty("__Rewire__", _set__);
    addNonEnumerableProperty("__set__", _set__);
    addNonEnumerableProperty("__reset__", _reset__);
    addNonEnumerableProperty("__ResetDependency__", _reset__);
    addNonEnumerableProperty("__with__", _with__);
    addNonEnumerableProperty("__RewireAPI__", _RewireAPI__);
  }
  middleware.__get__ = _get__;
  middleware.__GetDependency__ = _get__;
  middleware.__Rewire__ = _set__;
  middleware.__set__ = _set__;
  middleware.__ResetDependency__ = _reset__;
  middleware.__RewireAPI__ = _RewireAPI__;
  return middleware;
}
var selectors = {};
var hasRequiredSelectors;
function requireSelectors() {
  if (hasRequiredSelectors) return selectors;
  hasRequiredSelectors = 1;
  Object.defineProperty(selectors, "__esModule", {
    value: true
  });
  selectors.__RewireAPI__ = selectors.__ResetDependency__ = selectors.__set__ = selectors.__Rewire__ = selectors.__GetDependency__ = selectors.__get__ = void 0;
  var _typeof2 = typeof Symbol === "function" && typeof Symbol.iterator === "symbol" ? function(obj) {
    return typeof obj;
  } : function(obj) {
    return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj;
  };
  var _reactRouter = require$$0;
  var createSelectors = function createSelectors2(structure) {
    var getIn2 = structure.getIn, toJS = structure.toJS;
    var getLocation = function getLocation2(state) {
      return toJS(getIn2(state, ["router", "location"]));
    };
    var getAction = function getAction2(state) {
      return toJS(getIn2(state, ["router", "action"]));
    };
    var createMatchSelector = function createMatchSelector2(path) {
      var lastPathname = null;
      var lastMatch = null;
      return function(state) {
        var _ref = getLocation(state) || {}, pathname = _ref.pathname;
        if (pathname === lastPathname) {
          return lastMatch;
        }
        lastPathname = pathname;
        var match2 = _get__("matchPath")(pathname, path);
        if (!match2 || !lastMatch || match2.url !== lastMatch.url) {
          lastMatch = match2;
        }
        return lastMatch;
      };
    };
    return { getLocation, getAction, createMatchSelector };
  };
  selectors.default = _get__("createSelectors");
  function _getGlobalObject() {
    try {
      if (!!commonjsGlobal) {
        return commonjsGlobal;
      }
    } catch (e) {
      try {
        if (!!window) {
          return window;
        }
      } catch (e2) {
        return this;
      }
    }
  }
  var _RewireModuleId__ = null;
  function _getRewireModuleId__() {
    if (_RewireModuleId__ === null) {
      var globalVariable = _getGlobalObject();
      if (!globalVariable.__$$GLOBAL_REWIRE_NEXT_MODULE_ID__) {
        globalVariable.__$$GLOBAL_REWIRE_NEXT_MODULE_ID__ = 0;
      }
      _RewireModuleId__ = __$$GLOBAL_REWIRE_NEXT_MODULE_ID__++;
    }
    return _RewireModuleId__;
  }
  function _getRewireRegistry__() {
    var theGlobalVariable = _getGlobalObject();
    if (!theGlobalVariable.__$$GLOBAL_REWIRE_REGISTRY__) {
      theGlobalVariable.__$$GLOBAL_REWIRE_REGISTRY__ = /* @__PURE__ */ Object.create(null);
    }
    return __$$GLOBAL_REWIRE_REGISTRY__;
  }
  function _getRewiredData__() {
    var moduleId = _getRewireModuleId__();
    var registry = _getRewireRegistry__();
    var rewireData = registry[moduleId];
    if (!rewireData) {
      registry[moduleId] = /* @__PURE__ */ Object.create(null);
      rewireData = registry[moduleId];
    }
    return rewireData;
  }
  (function registerResetAll() {
    var theGlobalVariable = _getGlobalObject();
    if (!theGlobalVariable["__rewire_reset_all__"]) {
      theGlobalVariable["__rewire_reset_all__"] = function() {
        theGlobalVariable.__$$GLOBAL_REWIRE_REGISTRY__ = /* @__PURE__ */ Object.create(null);
      };
    }
  })();
  var INTENTIONAL_UNDEFINED = "__INTENTIONAL_UNDEFINED__";
  var _RewireAPI__ = {};
  (function() {
    function addPropertyToAPIObject(name, value) {
      Object.defineProperty(_RewireAPI__, name, {
        value,
        enumerable: false,
        configurable: true
      });
    }
    addPropertyToAPIObject("__get__", _get__);
    addPropertyToAPIObject("__GetDependency__", _get__);
    addPropertyToAPIObject("__Rewire__", _set__);
    addPropertyToAPIObject("__set__", _set__);
    addPropertyToAPIObject("__reset__", _reset__);
    addPropertyToAPIObject("__ResetDependency__", _reset__);
    addPropertyToAPIObject("__with__", _with__);
  })();
  function _get__(variableName) {
    var rewireData = _getRewiredData__();
    if (rewireData[variableName] === void 0) {
      return _get_original__(variableName);
    } else {
      var value = rewireData[variableName];
      if (value === INTENTIONAL_UNDEFINED) {
        return void 0;
      } else {
        return value;
      }
    }
  }
  function _get_original__(variableName) {
    switch (variableName) {
      case "matchPath":
        return _reactRouter.matchPath;
      case "createSelectors":
        return createSelectors;
    }
    return void 0;
  }
  function _set__(variableName, value) {
    var rewireData = _getRewiredData__();
    if ((typeof variableName === "undefined" ? "undefined" : _typeof2(variableName)) === "object") {
      Object.keys(variableName).forEach(function(name) {
        rewireData[name] = variableName[name];
      });
    } else {
      if (value === void 0) {
        rewireData[variableName] = INTENTIONAL_UNDEFINED;
      } else {
        rewireData[variableName] = value;
      }
      return function() {
        _reset__(variableName);
      };
    }
  }
  function _reset__(variableName) {
    var rewireData = _getRewiredData__();
    delete rewireData[variableName];
    if (Object.keys(rewireData).length == 0) {
      delete _getRewireRegistry__()[_getRewireModuleId__];
    }
  }
  function _with__(object) {
    var rewireData = _getRewiredData__();
    var rewiredVariableNames = Object.keys(object);
    var previousValues = {};
    function reset() {
      rewiredVariableNames.forEach(function(variableName) {
        rewireData[variableName] = previousValues[variableName];
      });
    }
    return function(callback) {
      rewiredVariableNames.forEach(function(variableName) {
        previousValues[variableName] = rewireData[variableName];
        rewireData[variableName] = object[variableName];
      });
      var result = callback();
      if (!!result && typeof result.then == "function") {
        result.then(reset).catch(reset);
      } else {
        reset();
      }
      return result;
    };
  }
  var _typeOfOriginalExport = typeof createSelectors === "undefined" ? "undefined" : _typeof2(createSelectors);
  function addNonEnumerableProperty(name, value) {
    Object.defineProperty(createSelectors, name, {
      value,
      enumerable: false,
      configurable: true
    });
  }
  if ((_typeOfOriginalExport === "object" || _typeOfOriginalExport === "function") && Object.isExtensible(createSelectors)) {
    addNonEnumerableProperty("__get__", _get__);
    addNonEnumerableProperty("__GetDependency__", _get__);
    addNonEnumerableProperty("__Rewire__", _set__);
    addNonEnumerableProperty("__set__", _set__);
    addNonEnumerableProperty("__reset__", _reset__);
    addNonEnumerableProperty("__ResetDependency__", _reset__);
    addNonEnumerableProperty("__with__", _with__);
    addNonEnumerableProperty("__RewireAPI__", _RewireAPI__);
  }
  selectors.__get__ = _get__;
  selectors.__GetDependency__ = _get__;
  selectors.__Rewire__ = _set__;
  selectors.__set__ = _set__;
  selectors.__ResetDependency__ = _reset__;
  selectors.__RewireAPI__ = _RewireAPI__;
  return selectors;
}
var hasRequiredCreateAll;
function requireCreateAll() {
  if (hasRequiredCreateAll) return createAll;
  hasRequiredCreateAll = 1;
  Object.defineProperty(createAll, "__esModule", {
    value: true
  });
  createAll.__RewireAPI__ = createAll.__ResetDependency__ = createAll.__set__ = createAll.__Rewire__ = createAll.__GetDependency__ = createAll.__get__ = void 0;
  var _typeof2 = typeof Symbol === "function" && typeof Symbol.iterator === "symbol" ? function(obj) {
    return typeof obj;
  } : function(obj) {
    return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj;
  };
  var _extends2 = Object.assign || function(target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i];
      for (var key in source) {
        if (Object.prototype.hasOwnProperty.call(source, key)) {
          target[key] = source[key];
        }
      }
    }
    return target;
  };
  var _actions = requireActions();
  var actions2 = _interopRequireWildcard(_actions);
  var _ConnectedRouter = requireConnectedRouter();
  var _ConnectedRouter2 = _interopRequireDefault(_ConnectedRouter);
  var _reducer = requireReducer();
  var _reducer2 = _interopRequireDefault(_reducer);
  var _middleware = requireMiddleware();
  var _middleware2 = _interopRequireDefault(_middleware);
  var _selectors = requireSelectors();
  var _selectors2 = _interopRequireDefault(_selectors);
  function _interopRequireDefault(obj) {
    return obj && obj.__esModule ? obj : { default: obj };
  }
  function _interopRequireWildcard(obj) {
    if (obj && obj.__esModule) {
      return obj;
    } else {
      var newObj = {};
      if (obj != null) {
        for (var key in obj) {
          if (Object.prototype.hasOwnProperty.call(obj, key)) newObj[key] = obj[key];
        }
      }
      newObj.default = obj;
      return newObj;
    }
  }
  var createAll$1 = function createAll2(structure) {
    return _extends2({}, _get__("actions"), _get__("createSelectors")(structure), {
      ConnectedRouter: _get__("createConnectedRouter")(structure),
      connectRouter: _get__("createConnectRouter")(structure),
      routerMiddleware: _get__("routerMiddleware")
    });
  };
  createAll.default = _get__("createAll");
  function _getGlobalObject() {
    try {
      if (!!commonjsGlobal) {
        return commonjsGlobal;
      }
    } catch (e) {
      try {
        if (!!window) {
          return window;
        }
      } catch (e2) {
        return this;
      }
    }
  }
  var _RewireModuleId__ = null;
  function _getRewireModuleId__() {
    if (_RewireModuleId__ === null) {
      var globalVariable = _getGlobalObject();
      if (!globalVariable.__$$GLOBAL_REWIRE_NEXT_MODULE_ID__) {
        globalVariable.__$$GLOBAL_REWIRE_NEXT_MODULE_ID__ = 0;
      }
      _RewireModuleId__ = __$$GLOBAL_REWIRE_NEXT_MODULE_ID__++;
    }
    return _RewireModuleId__;
  }
  function _getRewireRegistry__() {
    var theGlobalVariable = _getGlobalObject();
    if (!theGlobalVariable.__$$GLOBAL_REWIRE_REGISTRY__) {
      theGlobalVariable.__$$GLOBAL_REWIRE_REGISTRY__ = /* @__PURE__ */ Object.create(null);
    }
    return __$$GLOBAL_REWIRE_REGISTRY__;
  }
  function _getRewiredData__() {
    var moduleId = _getRewireModuleId__();
    var registry = _getRewireRegistry__();
    var rewireData = registry[moduleId];
    if (!rewireData) {
      registry[moduleId] = /* @__PURE__ */ Object.create(null);
      rewireData = registry[moduleId];
    }
    return rewireData;
  }
  (function registerResetAll() {
    var theGlobalVariable = _getGlobalObject();
    if (!theGlobalVariable["__rewire_reset_all__"]) {
      theGlobalVariable["__rewire_reset_all__"] = function() {
        theGlobalVariable.__$$GLOBAL_REWIRE_REGISTRY__ = /* @__PURE__ */ Object.create(null);
      };
    }
  })();
  var INTENTIONAL_UNDEFINED = "__INTENTIONAL_UNDEFINED__";
  var _RewireAPI__ = {};
  (function() {
    function addPropertyToAPIObject(name, value) {
      Object.defineProperty(_RewireAPI__, name, {
        value,
        enumerable: false,
        configurable: true
      });
    }
    addPropertyToAPIObject("__get__", _get__);
    addPropertyToAPIObject("__GetDependency__", _get__);
    addPropertyToAPIObject("__Rewire__", _set__);
    addPropertyToAPIObject("__set__", _set__);
    addPropertyToAPIObject("__reset__", _reset__);
    addPropertyToAPIObject("__ResetDependency__", _reset__);
    addPropertyToAPIObject("__with__", _with__);
  })();
  function _get__(variableName) {
    var rewireData = _getRewiredData__();
    if (rewireData[variableName] === void 0) {
      return _get_original__(variableName);
    } else {
      var value = rewireData[variableName];
      if (value === INTENTIONAL_UNDEFINED) {
        return void 0;
      } else {
        return value;
      }
    }
  }
  function _get_original__(variableName) {
    switch (variableName) {
      case "actions":
        return _filterWildcardImport__(actions2);
      case "createSelectors":
        return _selectors2.default;
      case "createConnectedRouter":
        return _ConnectedRouter2.default;
      case "createConnectRouter":
        return _reducer2.default;
      case "routerMiddleware":
        return _middleware2.default;
      case "createAll":
        return createAll$1;
    }
    return void 0;
  }
  function _set__(variableName, value) {
    var rewireData = _getRewiredData__();
    if ((typeof variableName === "undefined" ? "undefined" : _typeof2(variableName)) === "object") {
      Object.keys(variableName).forEach(function(name) {
        rewireData[name] = variableName[name];
      });
    } else {
      if (value === void 0) {
        rewireData[variableName] = INTENTIONAL_UNDEFINED;
      } else {
        rewireData[variableName] = value;
      }
      return function() {
        _reset__(variableName);
      };
    }
  }
  function _reset__(variableName) {
    var rewireData = _getRewiredData__();
    delete rewireData[variableName];
    if (Object.keys(rewireData).length == 0) {
      delete _getRewireRegistry__()[_getRewireModuleId__];
    }
  }
  function _with__(object) {
    var rewireData = _getRewiredData__();
    var rewiredVariableNames = Object.keys(object);
    var previousValues = {};
    function reset() {
      rewiredVariableNames.forEach(function(variableName) {
        rewireData[variableName] = previousValues[variableName];
      });
    }
    return function(callback) {
      rewiredVariableNames.forEach(function(variableName) {
        previousValues[variableName] = rewireData[variableName];
        rewireData[variableName] = object[variableName];
      });
      var result = callback();
      if (!!result && typeof result.then == "function") {
        result.then(reset).catch(reset);
      } else {
        reset();
      }
      return result;
    };
  }
  var _typeOfOriginalExport = typeof createAll$1 === "undefined" ? "undefined" : _typeof2(createAll$1);
  function addNonEnumerableProperty(name, value) {
    Object.defineProperty(createAll$1, name, {
      value,
      enumerable: false,
      configurable: true
    });
  }
  if ((_typeOfOriginalExport === "object" || _typeOfOriginalExport === "function") && Object.isExtensible(createAll$1)) {
    addNonEnumerableProperty("__get__", _get__);
    addNonEnumerableProperty("__GetDependency__", _get__);
    addNonEnumerableProperty("__Rewire__", _set__);
    addNonEnumerableProperty("__set__", _set__);
    addNonEnumerableProperty("__reset__", _reset__);
    addNonEnumerableProperty("__ResetDependency__", _reset__);
    addNonEnumerableProperty("__with__", _with__);
    addNonEnumerableProperty("__RewireAPI__", _RewireAPI__);
  }
  function _filterWildcardImport__() {
    var wildcardImport = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    var validPropertyNames = Object.keys(wildcardImport).filter(function(propertyName) {
      return propertyName !== "__get__" && propertyName !== "__set__" && propertyName !== "__reset__" && propertyName !== "__with__" && propertyName !== "__GetDependency__" && propertyName !== "__Rewire__" && propertyName !== "__ResetDependency__" && propertyName !== "__RewireAPI__";
    });
    return validPropertyNames.reduce(function(filteredWildcardImport, propertyName) {
      filteredWildcardImport[propertyName] = wildcardImport[propertyName];
      return filteredWildcardImport;
    }, {});
  }
  createAll.__get__ = _get__;
  createAll.__GetDependency__ = _get__;
  createAll.__Rewire__ = _set__;
  createAll.__set__ = _set__;
  createAll.__ResetDependency__ = _reset__;
  createAll.__RewireAPI__ = _RewireAPI__;
  return createAll;
}
var plain = {};
var getIn = {};
var hasRequiredGetIn;
function requireGetIn() {
  if (hasRequiredGetIn) return getIn;
  hasRequiredGetIn = 1;
  Object.defineProperty(getIn, "__esModule", {
    value: true
  });
  var _typeof2 = typeof Symbol === "function" && typeof Symbol.iterator === "symbol" ? function(obj) {
    return typeof obj;
  } : function(obj) {
    return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj;
  };
  var getIn$1 = function getIn2(state, path) {
    if (!state) {
      return state;
    }
    var length = path.length;
    if (!length) {
      return void 0;
    }
    var result = state;
    for (var i = 0; i < length && !!result; ++i) {
      result = result[path[i]];
    }
    return result;
  };
  getIn.default = _get__("getIn");
  function _getGlobalObject() {
    try {
      if (!!commonjsGlobal) {
        return commonjsGlobal;
      }
    } catch (e) {
      try {
        if (!!window) {
          return window;
        }
      } catch (e2) {
        return this;
      }
    }
  }
  var _RewireModuleId__ = null;
  function _getRewireModuleId__() {
    if (_RewireModuleId__ === null) {
      var globalVariable = _getGlobalObject();
      if (!globalVariable.__$$GLOBAL_REWIRE_NEXT_MODULE_ID__) {
        globalVariable.__$$GLOBAL_REWIRE_NEXT_MODULE_ID__ = 0;
      }
      _RewireModuleId__ = __$$GLOBAL_REWIRE_NEXT_MODULE_ID__++;
    }
    return _RewireModuleId__;
  }
  function _getRewireRegistry__() {
    var theGlobalVariable = _getGlobalObject();
    if (!theGlobalVariable.__$$GLOBAL_REWIRE_REGISTRY__) {
      theGlobalVariable.__$$GLOBAL_REWIRE_REGISTRY__ = /* @__PURE__ */ Object.create(null);
    }
    return __$$GLOBAL_REWIRE_REGISTRY__;
  }
  function _getRewiredData__() {
    var moduleId = _getRewireModuleId__();
    var registry = _getRewireRegistry__();
    var rewireData = registry[moduleId];
    if (!rewireData) {
      registry[moduleId] = /* @__PURE__ */ Object.create(null);
      rewireData = registry[moduleId];
    }
    return rewireData;
  }
  (function registerResetAll() {
    var theGlobalVariable = _getGlobalObject();
    if (!theGlobalVariable["__rewire_reset_all__"]) {
      theGlobalVariable["__rewire_reset_all__"] = function() {
        theGlobalVariable.__$$GLOBAL_REWIRE_REGISTRY__ = /* @__PURE__ */ Object.create(null);
      };
    }
  })();
  var INTENTIONAL_UNDEFINED = "__INTENTIONAL_UNDEFINED__";
  var _RewireAPI__ = {};
  (function() {
    function addPropertyToAPIObject(name, value) {
      Object.defineProperty(_RewireAPI__, name, {
        value,
        enumerable: false,
        configurable: true
      });
    }
    addPropertyToAPIObject("__get__", _get__);
    addPropertyToAPIObject("__GetDependency__", _get__);
    addPropertyToAPIObject("__Rewire__", _set__);
    addPropertyToAPIObject("__set__", _set__);
    addPropertyToAPIObject("__reset__", _reset__);
    addPropertyToAPIObject("__ResetDependency__", _reset__);
    addPropertyToAPIObject("__with__", _with__);
  })();
  function _get__(variableName) {
    var rewireData = _getRewiredData__();
    if (rewireData[variableName] === void 0) {
      return _get_original__(variableName);
    } else {
      var value = rewireData[variableName];
      if (value === INTENTIONAL_UNDEFINED) {
        return void 0;
      } else {
        return value;
      }
    }
  }
  function _get_original__(variableName) {
    switch (variableName) {
      case "getIn":
        return getIn$1;
    }
    return void 0;
  }
  function _set__(variableName, value) {
    var rewireData = _getRewiredData__();
    if ((typeof variableName === "undefined" ? "undefined" : _typeof2(variableName)) === "object") {
      Object.keys(variableName).forEach(function(name) {
        rewireData[name] = variableName[name];
      });
    } else {
      if (value === void 0) {
        rewireData[variableName] = INTENTIONAL_UNDEFINED;
      } else {
        rewireData[variableName] = value;
      }
      return function() {
        _reset__(variableName);
      };
    }
  }
  function _reset__(variableName) {
    var rewireData = _getRewiredData__();
    delete rewireData[variableName];
    if (Object.keys(rewireData).length == 0) {
      delete _getRewireRegistry__()[_getRewireModuleId__];
    }
  }
  function _with__(object) {
    var rewireData = _getRewiredData__();
    var rewiredVariableNames = Object.keys(object);
    var previousValues = {};
    function reset() {
      rewiredVariableNames.forEach(function(variableName) {
        rewireData[variableName] = previousValues[variableName];
      });
    }
    return function(callback) {
      rewiredVariableNames.forEach(function(variableName) {
        previousValues[variableName] = rewireData[variableName];
        rewireData[variableName] = object[variableName];
      });
      var result = callback();
      if (!!result && typeof result.then == "function") {
        result.then(reset).catch(reset);
      } else {
        reset();
      }
      return result;
    };
  }
  var _typeOfOriginalExport = typeof getIn$1 === "undefined" ? "undefined" : _typeof2(getIn$1);
  function addNonEnumerableProperty(name, value) {
    Object.defineProperty(getIn$1, name, {
      value,
      enumerable: false,
      configurable: true
    });
  }
  if ((_typeOfOriginalExport === "object" || _typeOfOriginalExport === "function") && Object.isExtensible(getIn$1)) {
    addNonEnumerableProperty("__get__", _get__);
    addNonEnumerableProperty("__GetDependency__", _get__);
    addNonEnumerableProperty("__Rewire__", _set__);
    addNonEnumerableProperty("__set__", _set__);
    addNonEnumerableProperty("__reset__", _reset__);
    addNonEnumerableProperty("__ResetDependency__", _reset__);
    addNonEnumerableProperty("__with__", _with__);
    addNonEnumerableProperty("__RewireAPI__", _RewireAPI__);
  }
  getIn.__get__ = _get__;
  getIn.__GetDependency__ = _get__;
  getIn.__Rewire__ = _set__;
  getIn.__set__ = _set__;
  getIn.__ResetDependency__ = _reset__;
  getIn.__RewireAPI__ = _RewireAPI__;
  return getIn;
}
var hasRequiredPlain;
function requirePlain() {
  if (hasRequiredPlain) return plain;
  hasRequiredPlain = 1;
  Object.defineProperty(plain, "__esModule", {
    value: true
  });
  plain.__RewireAPI__ = plain.__ResetDependency__ = plain.__set__ = plain.__Rewire__ = plain.__GetDependency__ = plain.__get__ = void 0;
  var _typeof2 = typeof Symbol === "function" && typeof Symbol.iterator === "symbol" ? function(obj) {
    return typeof obj;
  } : function(obj) {
    return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj;
  };
  var _extends2 = Object.assign || function(target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i];
      for (var key in source) {
        if (Object.prototype.hasOwnProperty.call(source, key)) {
          target[key] = source[key];
        }
      }
    }
    return target;
  };
  var _getIn = requireGetIn();
  var _getIn2 = _interopRequireDefault(_getIn);
  function _interopRequireDefault(obj) {
    return obj && obj.__esModule ? obj : { default: obj };
  }
  var structure = {
    fromJS: function fromJS(value) {
      return value;
    },
    getIn: _get__("getIn"),
    merge: function merge(state, payload) {
      return _extends2({}, state, payload);
    },
    toJS: function toJS(value) {
      return value;
    }
  };
  plain.default = _get__("structure");
  function _getGlobalObject() {
    try {
      if (!!commonjsGlobal) {
        return commonjsGlobal;
      }
    } catch (e) {
      try {
        if (!!window) {
          return window;
        }
      } catch (e2) {
        return this;
      }
    }
  }
  var _RewireModuleId__ = null;
  function _getRewireModuleId__() {
    if (_RewireModuleId__ === null) {
      var globalVariable = _getGlobalObject();
      if (!globalVariable.__$$GLOBAL_REWIRE_NEXT_MODULE_ID__) {
        globalVariable.__$$GLOBAL_REWIRE_NEXT_MODULE_ID__ = 0;
      }
      _RewireModuleId__ = __$$GLOBAL_REWIRE_NEXT_MODULE_ID__++;
    }
    return _RewireModuleId__;
  }
  function _getRewireRegistry__() {
    var theGlobalVariable = _getGlobalObject();
    if (!theGlobalVariable.__$$GLOBAL_REWIRE_REGISTRY__) {
      theGlobalVariable.__$$GLOBAL_REWIRE_REGISTRY__ = /* @__PURE__ */ Object.create(null);
    }
    return __$$GLOBAL_REWIRE_REGISTRY__;
  }
  function _getRewiredData__() {
    var moduleId = _getRewireModuleId__();
    var registry = _getRewireRegistry__();
    var rewireData = registry[moduleId];
    if (!rewireData) {
      registry[moduleId] = /* @__PURE__ */ Object.create(null);
      rewireData = registry[moduleId];
    }
    return rewireData;
  }
  (function registerResetAll() {
    var theGlobalVariable = _getGlobalObject();
    if (!theGlobalVariable["__rewire_reset_all__"]) {
      theGlobalVariable["__rewire_reset_all__"] = function() {
        theGlobalVariable.__$$GLOBAL_REWIRE_REGISTRY__ = /* @__PURE__ */ Object.create(null);
      };
    }
  })();
  var INTENTIONAL_UNDEFINED = "__INTENTIONAL_UNDEFINED__";
  var _RewireAPI__ = {};
  (function() {
    function addPropertyToAPIObject(name, value) {
      Object.defineProperty(_RewireAPI__, name, {
        value,
        enumerable: false,
        configurable: true
      });
    }
    addPropertyToAPIObject("__get__", _get__);
    addPropertyToAPIObject("__GetDependency__", _get__);
    addPropertyToAPIObject("__Rewire__", _set__);
    addPropertyToAPIObject("__set__", _set__);
    addPropertyToAPIObject("__reset__", _reset__);
    addPropertyToAPIObject("__ResetDependency__", _reset__);
    addPropertyToAPIObject("__with__", _with__);
  })();
  function _get__(variableName) {
    var rewireData = _getRewiredData__();
    if (rewireData[variableName] === void 0) {
      return _get_original__(variableName);
    } else {
      var value = rewireData[variableName];
      if (value === INTENTIONAL_UNDEFINED) {
        return void 0;
      } else {
        return value;
      }
    }
  }
  function _get_original__(variableName) {
    switch (variableName) {
      case "getIn":
        return _getIn2.default;
      case "structure":
        return structure;
    }
    return void 0;
  }
  function _set__(variableName, value) {
    var rewireData = _getRewiredData__();
    if ((typeof variableName === "undefined" ? "undefined" : _typeof2(variableName)) === "object") {
      Object.keys(variableName).forEach(function(name) {
        rewireData[name] = variableName[name];
      });
    } else {
      if (value === void 0) {
        rewireData[variableName] = INTENTIONAL_UNDEFINED;
      } else {
        rewireData[variableName] = value;
      }
      return function() {
        _reset__(variableName);
      };
    }
  }
  function _reset__(variableName) {
    var rewireData = _getRewiredData__();
    delete rewireData[variableName];
    if (Object.keys(rewireData).length == 0) {
      delete _getRewireRegistry__()[_getRewireModuleId__];
    }
  }
  function _with__(object) {
    var rewireData = _getRewiredData__();
    var rewiredVariableNames = Object.keys(object);
    var previousValues = {};
    function reset() {
      rewiredVariableNames.forEach(function(variableName) {
        rewireData[variableName] = previousValues[variableName];
      });
    }
    return function(callback) {
      rewiredVariableNames.forEach(function(variableName) {
        previousValues[variableName] = rewireData[variableName];
        rewireData[variableName] = object[variableName];
      });
      var result = callback();
      if (!!result && typeof result.then == "function") {
        result.then(reset).catch(reset);
      } else {
        reset();
      }
      return result;
    };
  }
  var _typeOfOriginalExport = typeof structure === "undefined" ? "undefined" : _typeof2(structure);
  function addNonEnumerableProperty(name, value) {
    Object.defineProperty(structure, name, {
      value,
      enumerable: false,
      configurable: true
    });
  }
  if ((_typeOfOriginalExport === "object" || _typeOfOriginalExport === "function") && Object.isExtensible(structure)) {
    addNonEnumerableProperty("__get__", _get__);
    addNonEnumerableProperty("__GetDependency__", _get__);
    addNonEnumerableProperty("__Rewire__", _set__);
    addNonEnumerableProperty("__set__", _set__);
    addNonEnumerableProperty("__reset__", _reset__);
    addNonEnumerableProperty("__ResetDependency__", _reset__);
    addNonEnumerableProperty("__with__", _with__);
    addNonEnumerableProperty("__RewireAPI__", _RewireAPI__);
  }
  plain.__get__ = _get__;
  plain.__GetDependency__ = _get__;
  plain.__Rewire__ = _set__;
  plain.__set__ = _set__;
  plain.__ResetDependency__ = _reset__;
  plain.__RewireAPI__ = _RewireAPI__;
  return plain;
}
var hasRequiredLib;
function requireLib() {
  if (hasRequiredLib) return lib;
  hasRequiredLib = 1;
  Object.defineProperty(lib, "__esModule", {
    value: true
  });
  lib.__RewireAPI__ = lib.__ResetDependency__ = lib.__set__ = lib.__Rewire__ = lib.__GetDependency__ = lib.__get__ = lib.createMatchSelector = lib.getAction = lib.getLocation = lib.routerMiddleware = lib.connectRouter = lib.ConnectedRouter = lib.routerActions = lib.goForward = lib.goBack = lib.go = lib.replace = lib.push = lib.CALL_HISTORY_METHOD = lib.LOCATION_CHANGE = void 0;
  var _typeof2 = typeof Symbol === "function" && typeof Symbol.iterator === "symbol" ? function(obj) {
    return typeof obj;
  } : function(obj) {
    return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj;
  };
  var _createAll = requireCreateAll();
  var _createAll2 = _interopRequireDefault(_createAll);
  var _plain = requirePlain();
  var _plain2 = _interopRequireDefault(_plain);
  function _interopRequireDefault(obj) {
    return obj && obj.__esModule ? obj : { default: obj };
  }
  var _get__2 = _get__("createAll")(_get__("plainStructure"));
  var LOCATION_CHANGE = _get__2.LOCATION_CHANGE, CALL_HISTORY_METHOD = _get__2.CALL_HISTORY_METHOD, push = _get__2.push, replace = _get__2.replace, go = _get__2.go, goBack = _get__2.goBack, goForward = _get__2.goForward, routerActions = _get__2.routerActions, ConnectedRouter2 = _get__2.ConnectedRouter, connectRouter = _get__2.connectRouter, routerMiddleware = _get__2.routerMiddleware, getLocation = _get__2.getLocation, getAction = _get__2.getAction, createMatchSelector = _get__2.createMatchSelector;
  lib.LOCATION_CHANGE = LOCATION_CHANGE;
  lib.CALL_HISTORY_METHOD = CALL_HISTORY_METHOD;
  lib.push = push;
  lib.replace = replace;
  lib.go = go;
  lib.goBack = goBack;
  lib.goForward = goForward;
  lib.routerActions = routerActions;
  lib.ConnectedRouter = ConnectedRouter2;
  lib.connectRouter = connectRouter;
  lib.routerMiddleware = routerMiddleware;
  lib.getLocation = getLocation;
  lib.getAction = getAction;
  lib.createMatchSelector = createMatchSelector;
  function _getGlobalObject() {
    try {
      if (!!commonjsGlobal) {
        return commonjsGlobal;
      }
    } catch (e) {
      try {
        if (!!window) {
          return window;
        }
      } catch (e2) {
        return this;
      }
    }
  }
  var _RewireModuleId__ = null;
  function _getRewireModuleId__() {
    if (_RewireModuleId__ === null) {
      var globalVariable = _getGlobalObject();
      if (!globalVariable.__$$GLOBAL_REWIRE_NEXT_MODULE_ID__) {
        globalVariable.__$$GLOBAL_REWIRE_NEXT_MODULE_ID__ = 0;
      }
      _RewireModuleId__ = __$$GLOBAL_REWIRE_NEXT_MODULE_ID__++;
    }
    return _RewireModuleId__;
  }
  function _getRewireRegistry__() {
    var theGlobalVariable = _getGlobalObject();
    if (!theGlobalVariable.__$$GLOBAL_REWIRE_REGISTRY__) {
      theGlobalVariable.__$$GLOBAL_REWIRE_REGISTRY__ = /* @__PURE__ */ Object.create(null);
    }
    return __$$GLOBAL_REWIRE_REGISTRY__;
  }
  function _getRewiredData__() {
    var moduleId = _getRewireModuleId__();
    var registry = _getRewireRegistry__();
    var rewireData = registry[moduleId];
    if (!rewireData) {
      registry[moduleId] = /* @__PURE__ */ Object.create(null);
      rewireData = registry[moduleId];
    }
    return rewireData;
  }
  (function registerResetAll() {
    var theGlobalVariable = _getGlobalObject();
    if (!theGlobalVariable["__rewire_reset_all__"]) {
      theGlobalVariable["__rewire_reset_all__"] = function() {
        theGlobalVariable.__$$GLOBAL_REWIRE_REGISTRY__ = /* @__PURE__ */ Object.create(null);
      };
    }
  })();
  var INTENTIONAL_UNDEFINED = "__INTENTIONAL_UNDEFINED__";
  var _RewireAPI__ = {};
  (function() {
    function addPropertyToAPIObject(name, value) {
      Object.defineProperty(_RewireAPI__, name, {
        value,
        enumerable: false,
        configurable: true
      });
    }
    addPropertyToAPIObject("__get__", _get__);
    addPropertyToAPIObject("__GetDependency__", _get__);
    addPropertyToAPIObject("__Rewire__", _set__);
    addPropertyToAPIObject("__set__", _set__);
    addPropertyToAPIObject("__reset__", _reset__);
    addPropertyToAPIObject("__ResetDependency__", _reset__);
    addPropertyToAPIObject("__with__", _with__);
  })();
  function _get__(variableName) {
    var rewireData = _getRewiredData__();
    if (rewireData[variableName] === void 0) {
      return _get_original__(variableName);
    } else {
      var value = rewireData[variableName];
      if (value === INTENTIONAL_UNDEFINED) {
        return void 0;
      } else {
        return value;
      }
    }
  }
  function _get_original__(variableName) {
    switch (variableName) {
      case "createAll":
        return _createAll2.default;
      case "plainStructure":
        return _plain2.default;
    }
    return void 0;
  }
  function _set__(variableName, value) {
    var rewireData = _getRewiredData__();
    if ((typeof variableName === "undefined" ? "undefined" : _typeof2(variableName)) === "object") {
      Object.keys(variableName).forEach(function(name) {
        rewireData[name] = variableName[name];
      });
    } else {
      if (value === void 0) {
        rewireData[variableName] = INTENTIONAL_UNDEFINED;
      } else {
        rewireData[variableName] = value;
      }
      return function() {
        _reset__(variableName);
      };
    }
  }
  function _reset__(variableName) {
    var rewireData = _getRewiredData__();
    delete rewireData[variableName];
    if (Object.keys(rewireData).length == 0) {
      delete _getRewireRegistry__()[_getRewireModuleId__];
    }
  }
  function _with__(object) {
    var rewireData = _getRewiredData__();
    var rewiredVariableNames = Object.keys(object);
    var previousValues = {};
    function reset() {
      rewiredVariableNames.forEach(function(variableName) {
        rewireData[variableName] = previousValues[variableName];
      });
    }
    return function(callback) {
      rewiredVariableNames.forEach(function(variableName) {
        previousValues[variableName] = rewireData[variableName];
        rewireData[variableName] = object[variableName];
      });
      var result = callback();
      if (!!result && typeof result.then == "function") {
        result.then(reset).catch(reset);
      } else {
        reset();
      }
      return result;
    };
  }
  lib.__get__ = _get__;
  lib.__GetDependency__ = _get__;
  lib.__Rewire__ = _set__;
  lib.__set__ = _set__;
  lib.__ResetDependency__ = _reset__;
  lib.__RewireAPI__ = _RewireAPI__;
  lib.default = _RewireAPI__;
  return lib;
}
var libExports = requireLib();
const routes = {
  HOME: "/"
};
var extendStatics = function(d, b) {
  extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d2, b2) {
    d2.__proto__ = b2;
  } || function(d2, b2) {
    for (var p in b2) if (b2.hasOwnProperty(p)) d2[p] = b2[p];
  };
  return extendStatics(d, b);
};
function __extends(d, b) {
  extendStatics(d, b);
  function __() {
    this.constructor = d;
  }
  d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
}
var VIEWBOX_WIDTH = 100;
var VIEWBOX_HEIGHT = 100;
var VIEWBOX_HEIGHT_HALF = 50;
var VIEWBOX_CENTER_X = 50;
var VIEWBOX_CENTER_Y = 50;
var MIN_PERCENTAGE = 0;
var MAX_PERCENTAGE = 100;
function Path(_a) {
  var className = _a.className, counterClockwise = _a.counterClockwise, pathRadius = _a.pathRadius, percentage = _a.percentage, strokeWidth = _a.strokeWidth, style = _a.style;
  return React.createElement("path", { className, style: Object.assign({}, style, getDashStyle({ pathRadius, percentage, counterClockwise })), d: getPathDescription({
    pathRadius,
    counterClockwise
  }), strokeWidth, fillOpacity: 0 });
}
function getPathDescription(_a) {
  var pathRadius = _a.pathRadius, counterClockwise = _a.counterClockwise;
  var radius = pathRadius;
  var rotation = counterClockwise ? 1 : 0;
  return "\n      M " + VIEWBOX_CENTER_X + "," + VIEWBOX_CENTER_Y + "\n      m 0,-" + radius + "\n      a " + radius + "," + radius + " " + rotation + " 1 1 0," + 2 * radius + "\n      a " + radius + "," + radius + " " + rotation + " 1 1 0,-" + 2 * radius + "\n    ";
}
function getDashStyle(_a) {
  var pathRadius = _a.pathRadius, percentage = _a.percentage, counterClockwise = _a.counterClockwise;
  var diameter = Math.PI * 2 * pathRadius;
  var truncatedPercentage = Math.min(Math.max(percentage, MIN_PERCENTAGE), MAX_PERCENTAGE);
  var gapLength = (1 - truncatedPercentage / 100) * diameter;
  return {
    strokeDasharray: diameter + "px " + diameter + "px",
    strokeDashoffset: (counterClockwise ? -gapLength : gapLength) + "px"
  };
}
var CircularProgressbar = (function(_super) {
  __extends(CircularProgressbar2, _super);
  function CircularProgressbar2(props) {
    var _this = _super.call(this, props) || this;
    _this.initialTimeout = void 0;
    _this.requestAnimationFrame = void 0;
    _this.state = {
      percentage: props.initialAnimation ? 0 : props.percentage
    };
    return _this;
  }
  CircularProgressbar2.prototype.componentDidMount = function() {
    var _this = this;
    if (this.props.initialAnimation) {
      this.initialTimeout = window.setTimeout(function() {
        _this.requestAnimationFrame = window.requestAnimationFrame(function() {
          _this.setState({
            percentage: _this.props.percentage
          });
        });
      }, 0);
    }
  };
  CircularProgressbar2.prototype.componentWillReceiveProps = function(nextProps) {
    this.setState({
      percentage: nextProps.percentage
    });
  };
  CircularProgressbar2.prototype.componentWillUnmount = function() {
    clearTimeout(this.initialTimeout);
    if (this.requestAnimationFrame) {
      window.cancelAnimationFrame(this.requestAnimationFrame);
    }
  };
  CircularProgressbar2.prototype.getBackgroundPadding = function() {
    if (this.props.background) {
      if (this.props.backgroundPadding == null) {
        return this.props.strokeWidth;
      }
      return this.props.backgroundPadding;
    }
    return 0;
  };
  CircularProgressbar2.prototype.getPathRadius = function() {
    return VIEWBOX_HEIGHT_HALF - this.props.strokeWidth / 2 - this.getBackgroundPadding();
  };
  CircularProgressbar2.prototype.render = function() {
    var _a = this.props, className = _a.className, classes = _a.classes, counterClockwise = _a.counterClockwise, percentage = _a.percentage, styles2 = _a.styles, strokeWidth = _a.strokeWidth, text = _a.text, circleRatio = _a.circleRatio;
    var pathRadius = this.getPathRadius();
    return React.createElement(
      "svg",
      { className: classes.root + " " + className, style: styles2.root, viewBox: "0 0 " + VIEWBOX_WIDTH + " " + VIEWBOX_HEIGHT },
      this.props.background ? React.createElement("circle", { className: classes.background, style: styles2.background, cx: VIEWBOX_CENTER_X, cy: VIEWBOX_CENTER_Y, r: VIEWBOX_HEIGHT_HALF }) : null,
      React.createElement(Path, { className: classes.trail, counterClockwise, pathRadius, percentage: 100 * circleRatio, strokeWidth, style: styles2.trail }),
      React.createElement(Path, { className: classes.path, counterClockwise, pathRadius, percentage: percentage * circleRatio, strokeWidth, style: styles2.path }),
      text ? React.createElement("text", { className: classes.text, style: styles2.text, x: VIEWBOX_CENTER_X, y: VIEWBOX_CENTER_Y }, text) : null
    );
  };
  CircularProgressbar2.defaultProps = {
    strokeWidth: 8,
    className: "",
    text: "",
    background: false,
    backgroundPadding: 0,
    initialAnimation: false,
    counterClockwise: false,
    circleRatio: 1,
    classes: {
      root: "CircularProgressbar",
      trail: "CircularProgressbar-trail",
      path: "CircularProgressbar-path",
      text: "CircularProgressbar-text",
      background: "CircularProgressbar-background"
    },
    styles: {
      root: {},
      trail: {},
      path: {},
      text: {},
      background: {}
    }
  };
  return CircularProgressbar2;
})(React.Component);
var gifshot$1 = { exports: {} };
var hasRequiredGifshot;
function requireGifshot() {
  if (hasRequiredGifshot) return gifshot$1.exports;
  hasRequiredGifshot = 1;
  (function(module, exports$1) {
    (function(window2, document2, navigator, undefined$1) {
      var utils = {
        URL: window2.URL || window2.webkitURL || window2.mozURL || window2.msURL,
        getUserMedia: (function() {
          var getUserMedia = navigator.getUserMedia || navigator.webkitGetUserMedia || navigator.mozGetUserMedia || navigator.msGetUserMedia;
          return getUserMedia ? getUserMedia.bind(navigator) : getUserMedia;
        })(),
        requestAnimFrame: window2.requestAnimationFrame || window2.webkitRequestAnimationFrame || window2.mozRequestAnimationFrame || window2.oRequestAnimationFrame || window2.msRequestAnimationFrame,
        requestTimeout: function requestTimeout(callback, delay) {
          callback = callback || utils.noop;
          delay = delay || 0;
          if (!utils.requestAnimFrame) {
            return setTimeout(callback, delay);
          }
          var start = (/* @__PURE__ */ new Date()).getTime();
          var handle = new Object();
          var requestAnimFrame = utils.requestAnimFrame;
          var loop = function loop2() {
            var current = (/* @__PURE__ */ new Date()).getTime();
            var delta = current - start;
            delta >= delay ? callback.call() : handle.value = requestAnimFrame(loop2);
          };
          handle.value = requestAnimFrame(loop);
          return handle;
        },
        Blob: window2.Blob || window2.BlobBuilder || window2.WebKitBlobBuilder || window2.MozBlobBuilder || window2.MSBlobBuilder,
        btoa: (function() {
          var btoa = window2.btoa || function(input) {
            var output = "";
            var i = 0;
            var l = input.length;
            var key = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
            var chr1 = void 0;
            var chr2 = void 0;
            var chr3 = void 0;
            var enc1 = void 0;
            var enc2 = void 0;
            var enc3 = void 0;
            var enc4 = void 0;
            while (i < l) {
              chr1 = input.charCodeAt(i++);
              chr2 = input.charCodeAt(i++);
              chr3 = input.charCodeAt(i++);
              enc1 = chr1 >> 2;
              enc2 = (chr1 & 3) << 4 | chr2 >> 4;
              enc3 = (chr2 & 15) << 2 | chr3 >> 6;
              enc4 = chr3 & 63;
              if (isNaN(chr2)) {
                enc3 = enc4 = 64;
              } else if (isNaN(chr3)) {
                enc4 = 64;
              }
              output = output + key.charAt(enc1) + key.charAt(enc2) + key.charAt(enc3) + key.charAt(enc4);
            }
            return output;
          };
          return btoa ? btoa.bind(window2) : utils.noop;
        })(),
        isObject: function isObject(obj) {
          return obj && Object.prototype.toString.call(obj) === "[object Object]";
        },
        isEmptyObject: function isEmptyObject(obj) {
          return utils.isObject(obj) && !Object.keys(obj).length;
        },
        isArray: function isArray(arr) {
          return arr && Array.isArray(arr);
        },
        isFunction: function isFunction(func) {
          return func && typeof func === "function";
        },
        isElement: function isElement(elem) {
          return elem && elem.nodeType === 1;
        },
        isString: function isString(value) {
          return typeof value === "string" || Object.prototype.toString.call(value) === "[object String]";
        },
        isSupported: {
          canvas: function canvas() {
            var el = document2.createElement("canvas");
            return el && el.getContext && el.getContext("2d");
          },
          webworkers: function webworkers() {
            return window2.Worker;
          },
          blob: function blob() {
            return utils.Blob;
          },
          Uint8Array: function Uint8Array2() {
            return window2.Uint8Array;
          },
          Uint32Array: function Uint32Array2() {
            return window2.Uint32Array;
          },
          videoCodecs: (function() {
            var testEl = document2.createElement("video");
            var supportObj = {
              "mp4": false,
              "h264": false,
              "ogv": false,
              "ogg": false,
              "webm": false
            };
            try {
              if (testEl && testEl.canPlayType) {
                supportObj.mp4 = testEl.canPlayType('video/mp4; codecs="mp4v.20.8"') !== "";
                supportObj.h264 = (testEl.canPlayType('video/mp4; codecs="avc1.42E01E"') || testEl.canPlayType('video/mp4; codecs="avc1.42E01E, mp4a.40.2"')) !== "";
                supportObj.ogv = testEl.canPlayType('video/ogg; codecs="theora"') !== "";
                supportObj.ogg = testEl.canPlayType('video/ogg; codecs="theora"') !== "";
                supportObj.webm = testEl.canPlayType('video/webm; codecs="vp8, vorbis"') !== -1;
              }
            } catch (e) {
            }
            return supportObj;
          })()
        },
        noop: function noop4() {
        },
        each: function each(collection, callback) {
          var x = void 0;
          var len = void 0;
          if (utils.isArray(collection)) {
            x = -1;
            len = collection.length;
            while (++x < len) {
              if (callback(x, collection[x]) === false) {
                break;
              }
            }
          } else if (utils.isObject(collection)) {
            for (x in collection) {
              if (collection.hasOwnProperty(x)) {
                if (callback(x, collection[x]) === false) {
                  break;
                }
              }
            }
          }
        },
        mergeOptions: function mergeOptions(defaultOptions2, userOptions) {
          if (!utils.isObject(defaultOptions2) || !utils.isObject(userOptions) || !Object.keys) {
            return;
          }
          var newObj = {};
          utils.each(defaultOptions2, function(key, val) {
            newObj[key] = defaultOptions2[key];
          });
          utils.each(userOptions, function(key, val) {
            var currentUserOption = userOptions[key];
            if (!utils.isObject(currentUserOption)) {
              newObj[key] = currentUserOption;
            } else {
              if (!defaultOptions2[key]) {
                newObj[key] = currentUserOption;
              } else {
                newObj[key] = utils.mergeOptions(defaultOptions2[key], currentUserOption);
              }
            }
          });
          return newObj;
        },
        setCSSAttr: function setCSSAttr(elem, attr, val) {
          if (!utils.isElement(elem)) {
            return;
          }
          if (utils.isString(attr) && utils.isString(val)) {
            elem.style[attr] = val;
          } else if (utils.isObject(attr)) {
            utils.each(attr, function(key, val2) {
              elem.style[key] = val2;
            });
          }
        },
        removeElement: function removeElement(node) {
          if (!utils.isElement(node)) {
            return;
          }
          if (node.parentNode) {
            node.parentNode.removeChild(node);
          }
        },
        createWebWorker: function createWebWorker(content) {
          if (!utils.isString(content)) {
            return {};
          }
          try {
            var blob = new utils.Blob([content], {
              "type": "text/javascript"
            });
            var objectUrl = utils.URL.createObjectURL(blob);
            var worker = new Worker(objectUrl);
            return {
              "objectUrl": objectUrl,
              "worker": worker
            };
          } catch (e) {
            return "" + e;
          }
        },
        getExtension: function getExtension(src) {
          return src.substr(src.lastIndexOf(".") + 1, src.length);
        },
        getFontSize: function getFontSize() {
          var options = arguments.length > 0 && arguments[0] !== undefined$1 ? arguments[0] : {};
          if (!document2.body || options.resizeFont === false) {
            return options.fontSize;
          }
          var text = options.text;
          var containerWidth = options.gifWidth;
          var fontSize = parseInt(options.fontSize, 10);
          var minFontSize = parseInt(options.minFontSize, 10);
          var div = document2.createElement("div");
          var span = document2.createElement("span");
          div.setAttribute("width", containerWidth);
          div.appendChild(span);
          span.innerHTML = text;
          span.style.fontSize = fontSize + "px";
          span.style.textIndent = "-9999px";
          span.style.visibility = "hidden";
          document2.body.appendChild(span);
          while (span.offsetWidth > containerWidth && fontSize >= minFontSize) {
            span.style.fontSize = --fontSize + "px";
          }
          document2.body.removeChild(span);
          return fontSize + "px";
        },
        webWorkerError: false
      };
      var utils$2 = Object.freeze({
        default: utils
      });
      var error = {
        validate: function validate(skipObj) {
          skipObj = utils.isObject(skipObj) ? skipObj : {};
          var errorObj = {};
          utils.each(error.validators, function(indece, currentValidator) {
            var errorCode = currentValidator.errorCode;
            if (!skipObj[errorCode] && !currentValidator.condition) {
              errorObj = currentValidator;
              errorObj.error = true;
              return false;
            }
          });
          delete errorObj.condition;
          return errorObj;
        },
        isValid: function isValid(skipObj) {
          var errorObj = error.validate(skipObj);
          var isValid2 = errorObj.error !== true ? true : false;
          return isValid2;
        },
        validators: [{
          condition: utils.isFunction(utils.getUserMedia),
          errorCode: "getUserMedia",
          errorMsg: "The getUserMedia API is not supported in your browser"
        }, {
          condition: utils.isSupported.canvas(),
          errorCode: "canvas",
          errorMsg: "Canvas elements are not supported in your browser"
        }, {
          condition: utils.isSupported.webworkers(),
          errorCode: "webworkers",
          errorMsg: "The Web Workers API is not supported in your browser"
        }, {
          condition: utils.isFunction(utils.URL),
          errorCode: "window.URL",
          errorMsg: "The window.URL API is not supported in your browser"
        }, {
          condition: utils.isSupported.blob(),
          errorCode: "window.Blob",
          errorMsg: "The window.Blob File API is not supported in your browser"
        }, {
          condition: utils.isSupported.Uint8Array(),
          errorCode: "window.Uint8Array",
          errorMsg: "The window.Uint8Array function constructor is not supported in your browser"
        }, {
          condition: utils.isSupported.Uint32Array(),
          errorCode: "window.Uint32Array",
          errorMsg: "The window.Uint32Array function constructor is not supported in your browser"
        }],
        messages: {
          videoCodecs: {
            errorCode: "videocodec",
            errorMsg: "The video codec you are trying to use is not supported in your browser"
          }
        }
      };
      var error$2 = Object.freeze({
        default: error
      });
      var noop3 = function noop4() {
      };
      var defaultOptions = {
        sampleInterval: 10,
        numWorkers: 2,
        filter: "",
        gifWidth: 200,
        gifHeight: 200,
        interval: 0.1,
        numFrames: 10,
        frameDuration: 1,
        keepCameraOn: false,
        images: [],
        video: null,
        webcamVideoElement: null,
        cameraStream: null,
        text: "",
        fontWeight: "normal",
        fontSize: "16px",
        minFontSize: "10px",
        resizeFont: false,
        fontFamily: "sans-serif",
        fontColor: "#ffffff",
        textAlign: "center",
        textBaseline: "bottom",
        textXCoordinate: null,
        textYCoordinate: null,
        progressCallback: noop3,
        completeCallback: noop3,
        saveRenderingContexts: false,
        savedRenderingContexts: [],
        crossOrigin: "Anonymous"
      };
      var defaultOptions$2 = Object.freeze({
        default: defaultOptions
      });
      function isSupported() {
        return error.isValid();
      }
      function isWebCamGIFSupported() {
        return error.isValid();
      }
      function isSupported$1() {
        var options = {
          getUserMedia: true
        };
        return error.isValid(options);
      }
      function isExistingVideoGIFSupported(codecs) {
        var hasValidCodec = false;
        if (utils.isArray(codecs) && codecs.length) {
          utils.each(codecs, function(indece, currentCodec) {
            if (utils.isSupported.videoCodecs[currentCodec]) {
              hasValidCodec = true;
            }
          });
          if (!hasValidCodec) {
            return false;
          }
        } else if (utils.isString(codecs) && codecs.length) {
          if (!utils.isSupported.videoCodecs[codecs]) {
            return false;
          }
        }
        return error.isValid({
          "getUserMedia": true
        });
      }
      function NeuQuant() {
        var netsize = 256;
        var prime1 = 499;
        var prime2 = 491;
        var prime3 = 487;
        var prime4 = 503;
        var minpicturebytes = 3 * prime4;
        var maxnetpos = netsize - 1;
        var netbiasshift = 4;
        var ncycles = 100;
        var intbiasshift = 16;
        var intbias = 1 << intbiasshift;
        var gammashift = 10;
        var betashift = 10;
        var beta = intbias >> betashift;
        var betagamma = intbias << gammashift - betashift;
        var initrad = netsize >> 3;
        var radiusbiasshift = 6;
        var radiusbias = 1 << radiusbiasshift;
        var initradius = initrad * radiusbias;
        var radiusdec = 30;
        var alphabiasshift = 10;
        var initalpha = 1 << alphabiasshift;
        var alphadec;
        var radbiasshift = 8;
        var radbias = 1 << radbiasshift;
        var alpharadbshift = alphabiasshift + radbiasshift;
        var alpharadbias = 1 << alpharadbshift;
        var thepicture;
        var lengthcount;
        var samplefac;
        var network;
        var netindex = [];
        var bias = [];
        var freq = [];
        var radpower = [];
        function NeuQuantConstructor(thepic, len, sample) {
          var i;
          var p;
          thepicture = thepic;
          lengthcount = len;
          samplefac = sample;
          network = new Array(netsize);
          for (i = 0; i < netsize; i++) {
            network[i] = new Array(4);
            p = network[i];
            p[0] = p[1] = p[2] = (i << netbiasshift + 8) / netsize | 0;
            freq[i] = intbias / netsize | 0;
            bias[i] = 0;
          }
        }
        function colorMap() {
          var map2 = [];
          var index = new Array(netsize);
          for (var i = 0; i < netsize; i++) {
            index[network[i][3]] = i;
          }
          var k = 0;
          for (var l = 0; l < netsize; l++) {
            var j = index[l];
            map2[k++] = network[j][0];
            map2[k++] = network[j][1];
            map2[k++] = network[j][2];
          }
          return map2;
        }
        function inxbuild() {
          var i;
          var j;
          var smallpos;
          var smallval;
          var p;
          var q;
          var previouscol;
          var startpos;
          previouscol = 0;
          startpos = 0;
          for (i = 0; i < netsize; i++) {
            p = network[i];
            smallpos = i;
            smallval = p[1];
            for (j = i + 1; j < netsize; j++) {
              q = network[j];
              if (q[1] < smallval) {
                smallpos = j;
                smallval = q[1];
              }
            }
            q = network[smallpos];
            if (i != smallpos) {
              j = q[0];
              q[0] = p[0];
              p[0] = j;
              j = q[1];
              q[1] = p[1];
              p[1] = j;
              j = q[2];
              q[2] = p[2];
              p[2] = j;
              j = q[3];
              q[3] = p[3];
              p[3] = j;
            }
            if (smallval != previouscol) {
              netindex[previouscol] = startpos + i >> 1;
              for (j = previouscol + 1; j < smallval; j++) {
                netindex[j] = i;
              }
              previouscol = smallval;
              startpos = i;
            }
          }
          netindex[previouscol] = startpos + maxnetpos >> 1;
          for (j = previouscol + 1; j < 256; j++) {
            netindex[j] = maxnetpos;
          }
        }
        function learn() {
          var i;
          var j;
          var b;
          var g;
          var r;
          var radius;
          var rad;
          var alpha;
          var step;
          var delta;
          var samplepixels;
          var p;
          var pix;
          var lim;
          if (lengthcount < minpicturebytes) {
            samplefac = 1;
          }
          alphadec = 30 + (samplefac - 1) / 3;
          p = thepicture;
          pix = 0;
          lim = lengthcount;
          samplepixels = lengthcount / (3 * samplefac);
          delta = samplepixels / ncycles | 0;
          alpha = initalpha;
          radius = initradius;
          rad = radius >> radiusbiasshift;
          if (rad <= 1) {
            rad = 0;
          }
          for (i = 0; i < rad; i++) {
            radpower[i] = alpha * ((rad * rad - i * i) * radbias / (rad * rad));
          }
          if (lengthcount < minpicturebytes) {
            step = 3;
          } else if (lengthcount % prime1 !== 0) {
            step = 3 * prime1;
          } else {
            if (lengthcount % prime2 !== 0) {
              step = 3 * prime2;
            } else {
              if (lengthcount % prime3 !== 0) {
                step = 3 * prime3;
              } else {
                step = 3 * prime4;
              }
            }
          }
          i = 0;
          while (i < samplepixels) {
            b = (p[pix + 0] & 255) << netbiasshift;
            g = (p[pix + 1] & 255) << netbiasshift;
            r = (p[pix + 2] & 255) << netbiasshift;
            j = contest(b, g, r);
            altersingle(alpha, j, b, g, r);
            if (rad !== 0) {
              alterneigh(rad, j, b, g, r);
            }
            pix += step;
            if (pix >= lim) {
              pix -= lengthcount;
            }
            i++;
            if (delta === 0) {
              delta = 1;
            }
            if (i % delta === 0) {
              alpha -= alpha / alphadec;
              radius -= radius / radiusdec;
              rad = radius >> radiusbiasshift;
              if (rad <= 1) {
                rad = 0;
              }
              for (j = 0; j < rad; j++) {
                radpower[j] = alpha * ((rad * rad - j * j) * radbias / (rad * rad));
              }
            }
          }
        }
        function map(b, g, r) {
          var i;
          var j;
          var dist;
          var a;
          var bestd;
          var p;
          var best;
          bestd = 1e3;
          best = -1;
          i = netindex[g];
          j = i - 1;
          while (i < netsize || j >= 0) {
            if (i < netsize) {
              p = network[i];
              dist = p[1] - g;
              if (dist >= bestd) {
                i = netsize;
              } else {
                i++;
                if (dist < 0) {
                  dist = -dist;
                }
                a = p[0] - b;
                if (a < 0) {
                  a = -a;
                }
                dist += a;
                if (dist < bestd) {
                  a = p[2] - r;
                  if (a < 0) {
                    a = -a;
                  }
                  dist += a;
                  if (dist < bestd) {
                    bestd = dist;
                    best = p[3];
                  }
                }
              }
            }
            if (j >= 0) {
              p = network[j];
              dist = g - p[1];
              if (dist >= bestd) {
                j = -1;
              } else {
                j--;
                if (dist < 0) {
                  dist = -dist;
                }
                a = p[0] - b;
                if (a < 0) {
                  a = -a;
                }
                dist += a;
                if (dist < bestd) {
                  a = p[2] - r;
                  if (a < 0) {
                    a = -a;
                  }
                  dist += a;
                  if (dist < bestd) {
                    bestd = dist;
                    best = p[3];
                  }
                }
              }
            }
          }
          return best;
        }
        function process() {
          learn();
          unbiasnet();
          inxbuild();
          return colorMap();
        }
        function unbiasnet() {
          var i;
          for (i = 0; i < netsize; i++) {
            network[i][0] >>= netbiasshift;
            network[i][1] >>= netbiasshift;
            network[i][2] >>= netbiasshift;
            network[i][3] = i;
          }
        }
        function alterneigh(rad, i, b, g, r) {
          var j;
          var k;
          var lo;
          var hi;
          var a;
          var m;
          var p;
          lo = i - rad;
          if (lo < -1) {
            lo = -1;
          }
          hi = i + rad;
          if (hi > netsize) {
            hi = netsize;
          }
          j = i + 1;
          k = i - 1;
          m = 1;
          while (j < hi || k > lo) {
            a = radpower[m++];
            if (j < hi) {
              p = network[j++];
              try {
                p[0] -= a * (p[0] - b) / alpharadbias | 0;
                p[1] -= a * (p[1] - g) / alpharadbias | 0;
                p[2] -= a * (p[2] - r) / alpharadbias | 0;
              } catch (e) {
              }
            }
            if (k > lo) {
              p = network[k--];
              try {
                p[0] -= a * (p[0] - b) / alpharadbias | 0;
                p[1] -= a * (p[1] - g) / alpharadbias | 0;
                p[2] -= a * (p[2] - r) / alpharadbias | 0;
              } catch (e) {
              }
            }
          }
        }
        function altersingle(alpha, i, b, g, r) {
          var n = network[i];
          var alphaMult = alpha / initalpha;
          n[0] -= alphaMult * (n[0] - b) | 0;
          n[1] -= alphaMult * (n[1] - g) | 0;
          n[2] -= alphaMult * (n[2] - r) | 0;
        }
        function contest(b, g, r) {
          var i;
          var dist;
          var a;
          var biasdist;
          var betafreq;
          var bestpos;
          var bestbiaspos;
          var bestd;
          var bestbiasd;
          var n;
          bestd = 2147483647;
          bestbiasd = bestd;
          bestpos = -1;
          bestbiaspos = bestpos;
          for (i = 0; i < netsize; i++) {
            n = network[i];
            dist = n[0] - b;
            if (dist < 0) {
              dist = -dist;
            }
            a = n[1] - g;
            if (a < 0) {
              a = -a;
            }
            dist += a;
            a = n[2] - r;
            if (a < 0) {
              a = -a;
            }
            dist += a;
            if (dist < bestd) {
              bestd = dist;
              bestpos = i;
            }
            biasdist = dist - (bias[i] >> intbiasshift - netbiasshift);
            if (biasdist < bestbiasd) {
              bestbiasd = biasdist;
              bestbiaspos = i;
            }
            betafreq = freq[i] >> betashift;
            freq[i] -= betafreq;
            bias[i] += betafreq << gammashift;
          }
          freq[bestpos] += beta;
          bias[bestpos] -= betagamma;
          return bestbiaspos;
        }
        NeuQuantConstructor.apply(this, arguments);
        var exports$12 = {};
        exports$12.map = map;
        exports$12.process = process;
        return exports$12;
      }
      function workerCode() {
        var self2 = this;
        try {
          self2.onmessage = function(ev) {
            var data = ev.data || {};
            var response;
            if (data.gifshot) {
              response = workerMethods.run(data);
              postMessage(response);
            }
          };
        } catch (e) {
        }
        var workerMethods = {
          dataToRGB: function dataToRGB(data, width, height) {
            var length = width * height * 4;
            var i = 0;
            var rgb = [];
            while (i < length) {
              rgb.push(data[i++]);
              rgb.push(data[i++]);
              rgb.push(data[i++]);
              i++;
            }
            return rgb;
          },
          componentizedPaletteToArray: function componentizedPaletteToArray(paletteRGB) {
            paletteRGB = paletteRGB || [];
            var paletteArray = [];
            for (var i = 0; i < paletteRGB.length; i += 3) {
              var r = paletteRGB[i];
              var g = paletteRGB[i + 1];
              var b = paletteRGB[i + 2];
              paletteArray.push(r << 16 | g << 8 | b);
            }
            return paletteArray;
          },
          // This is the "traditional" Animated_GIF style of going from RGBA to indexed color frames
          "processFrameWithQuantizer": function processFrameWithQuantizer(imageData, width, height, sampleInterval) {
            var rgbComponents = this.dataToRGB(imageData, width, height);
            var nq = new NeuQuant(rgbComponents, rgbComponents.length, sampleInterval);
            var paletteRGB = nq.process();
            var paletteArray = new Uint32Array(this.componentizedPaletteToArray(paletteRGB));
            var numberPixels = width * height;
            var indexedPixels = new Uint8Array(numberPixels);
            var k = 0;
            for (var i = 0; i < numberPixels; i++) {
              var r = rgbComponents[k++];
              var g = rgbComponents[k++];
              var b = rgbComponents[k++];
              indexedPixels[i] = nq.map(r, g, b);
            }
            return {
              pixels: indexedPixels,
              palette: paletteArray
            };
          },
          "run": function run(frame) {
            frame = frame || {};
            var _frame = frame, height = _frame.height;
            _frame.palette;
            var sampleInterval = _frame.sampleInterval, width = _frame.width;
            var imageData = frame.data;
            return this.processFrameWithQuantizer(imageData, width, height, sampleInterval);
          }
        };
        return workerMethods;
      }
      function gifWriter(buf, width, height, gopts) {
        var p = 0;
        gopts = gopts === undefined$1 ? {} : gopts;
        var loop_count = gopts.loop === undefined$1 ? null : gopts.loop;
        var global_palette = gopts.palette === undefined$1 ? null : gopts.palette;
        if (width <= 0 || height <= 0 || width > 65535 || height > 65535) throw "Width/Height invalid.";
        function check_palette_and_num_colors(palette) {
          var num_colors = palette.length;
          if (num_colors < 2 || num_colors > 256 || num_colors & num_colors - 1) throw "Invalid code/color length, must be power of 2 and 2 .. 256.";
          return num_colors;
        }
        buf[p++] = 71;
        buf[p++] = 73;
        buf[p++] = 70;
        buf[p++] = 56;
        buf[p++] = 57;
        buf[p++] = 97;
        var gp_num_colors_pow2 = 0;
        var background = 0;
        buf[p++] = width & 255;
        buf[p++] = width >> 8 & 255;
        buf[p++] = height & 255;
        buf[p++] = height >> 8 & 255;
        buf[p++] = (global_palette !== null ? 128 : 0) | // Global Color Table Flag.
        gp_num_colors_pow2;
        buf[p++] = background;
        buf[p++] = 0;
        if (loop_count !== null) {
          if (loop_count < 0 || loop_count > 65535) throw "Loop count invalid.";
          buf[p++] = 33;
          buf[p++] = 255;
          buf[p++] = 11;
          buf[p++] = 78;
          buf[p++] = 69;
          buf[p++] = 84;
          buf[p++] = 83;
          buf[p++] = 67;
          buf[p++] = 65;
          buf[p++] = 80;
          buf[p++] = 69;
          buf[p++] = 50;
          buf[p++] = 46;
          buf[p++] = 48;
          buf[p++] = 3;
          buf[p++] = 1;
          buf[p++] = loop_count & 255;
          buf[p++] = loop_count >> 8 & 255;
          buf[p++] = 0;
        }
        var ended = false;
        this.addFrame = function(x, y, w, h, indexed_pixels, opts) {
          if (ended === true) {
            --p;
            ended = false;
          }
          opts = opts === undefined$1 ? {} : opts;
          if (x < 0 || y < 0 || x > 65535 || y > 65535) throw "x/y invalid.";
          if (w <= 0 || h <= 0 || w > 65535 || h > 65535) throw "Width/Height invalid.";
          if (indexed_pixels.length < w * h) throw "Not enough pixels for the frame size.";
          var using_local_palette = true;
          var palette = opts.palette;
          if (palette === undefined$1 || palette === null) {
            using_local_palette = false;
            palette = global_palette;
          }
          if (palette === undefined$1 || palette === null) throw "Must supply either a local or global palette.";
          var num_colors = check_palette_and_num_colors(palette);
          var min_code_size = 0;
          while (num_colors >>= 1) {
            ++min_code_size;
          }
          num_colors = 1 << min_code_size;
          var delay = opts.delay === undefined$1 ? 0 : opts.delay;
          var disposal = opts.disposal === undefined$1 ? 0 : opts.disposal;
          if (disposal < 0 || disposal > 3)
            throw "Disposal out of range.";
          var use_transparency = false;
          var transparent_index = 0;
          if (opts.transparent !== undefined$1 && opts.transparent !== null) {
            use_transparency = true;
            transparent_index = opts.transparent;
            if (transparent_index < 0 || transparent_index >= num_colors) throw "Transparent color index.";
          }
          if (disposal !== 0 || use_transparency || delay !== 0) {
            buf[p++] = 33;
            buf[p++] = 249;
            buf[p++] = 4;
            buf[p++] = disposal << 2 | (use_transparency === true ? 1 : 0);
            buf[p++] = delay & 255;
            buf[p++] = delay >> 8 & 255;
            buf[p++] = transparent_index;
            buf[p++] = 0;
          }
          buf[p++] = 44;
          buf[p++] = x & 255;
          buf[p++] = x >> 8 & 255;
          buf[p++] = y & 255;
          buf[p++] = y >> 8 & 255;
          buf[p++] = w & 255;
          buf[p++] = w >> 8 & 255;
          buf[p++] = h & 255;
          buf[p++] = h >> 8 & 255;
          buf[p++] = using_local_palette === true ? 128 | min_code_size - 1 : 0;
          if (using_local_palette === true) {
            for (var i = 0, il = palette.length; i < il; ++i) {
              var rgb = palette[i];
              buf[p++] = rgb >> 16 & 255;
              buf[p++] = rgb >> 8 & 255;
              buf[p++] = rgb & 255;
            }
          }
          p = GifWriterOutputLZWCodeStream(buf, p, min_code_size < 2 ? 2 : min_code_size, indexed_pixels);
        };
        this.end = function() {
          if (ended === false) {
            buf[p++] = 59;
            ended = true;
          }
          return p;
        };
        function GifWriterOutputLZWCodeStream(buf2, p2, min_code_size, index_stream) {
          buf2[p2++] = min_code_size;
          var cur_subblock = p2++;
          var clear_code = 1 << min_code_size;
          var code_mask = clear_code - 1;
          var eoi_code = clear_code + 1;
          var next_code = eoi_code + 1;
          var cur_code_size = min_code_size + 1;
          var cur_shift = 0;
          var cur = 0;
          function emit_bytes_to_buffer(bit_block_size) {
            while (cur_shift >= bit_block_size) {
              buf2[p2++] = cur & 255;
              cur >>= 8;
              cur_shift -= 8;
              if (p2 === cur_subblock + 256) {
                buf2[cur_subblock] = 255;
                cur_subblock = p2++;
              }
            }
          }
          function emit_code(c) {
            cur |= c << cur_shift;
            cur_shift += cur_code_size;
            emit_bytes_to_buffer(8);
          }
          var ib_code = index_stream[0] & code_mask;
          var code_table = {};
          emit_code(clear_code);
          for (var i = 1, il = index_stream.length; i < il; ++i) {
            var k = index_stream[i] & code_mask;
            var cur_key = ib_code << 8 | k;
            var cur_code = code_table[cur_key];
            if (cur_code === undefined$1) {
              cur |= ib_code << cur_shift;
              cur_shift += cur_code_size;
              while (cur_shift >= 8) {
                buf2[p2++] = cur & 255;
                cur >>= 8;
                cur_shift -= 8;
                if (p2 === cur_subblock + 256) {
                  buf2[cur_subblock] = 255;
                  cur_subblock = p2++;
                }
              }
              if (next_code === 4096) {
                emit_code(clear_code);
                next_code = eoi_code + 1;
                cur_code_size = min_code_size + 1;
                code_table = {};
              } else {
                if (next_code >= 1 << cur_code_size) ++cur_code_size;
                code_table[cur_key] = next_code++;
              }
              ib_code = k;
            } else {
              ib_code = cur_code;
            }
          }
          emit_code(ib_code);
          emit_code(eoi_code);
          emit_bytes_to_buffer(1);
          if (cur_subblock + 1 === p2) {
            buf2[cur_subblock] = 0;
          } else {
            buf2[cur_subblock] = p2 - cur_subblock - 1;
            buf2[p2++] = 0;
          }
          return p2;
        }
      }
      var noop$2 = function noop4() {
      };
      var AnimatedGIF = function AnimatedGIF2(options) {
        this.canvas = null;
        this.ctx = null;
        this.repeat = 0;
        this.frames = [];
        this.numRenderedFrames = 0;
        this.onRenderCompleteCallback = noop$2;
        this.onRenderProgressCallback = noop$2;
        this.workers = [];
        this.availableWorkers = [];
        this.generatingGIF = false;
        this.options = options;
        this.initializeWebWorkers(options);
      };
      AnimatedGIF.prototype = {
        "workerMethods": workerCode(),
        "initializeWebWorkers": function initializeWebWorkers(options) {
          var self2 = this;
          var processFrameWorkerCode = NeuQuant.toString() + "(" + workerCode.toString() + "());";
          var webWorkerObj = void 0;
          var objectUrl = void 0;
          var webWorker = void 0;
          var numWorkers = void 0;
          var x = -1;
          var workerError = "";
          numWorkers = options.numWorkers;
          while (++x < numWorkers) {
            webWorkerObj = utils.createWebWorker(processFrameWorkerCode);
            if (utils.isObject(webWorkerObj)) {
              objectUrl = webWorkerObj.objectUrl;
              webWorker = webWorkerObj.worker;
              self2.workers.push({
                worker: webWorker,
                objectUrl
              });
              self2.availableWorkers.push(webWorker);
            } else {
              workerError = webWorkerObj;
              utils.webWorkerError = !!webWorkerObj;
            }
          }
          this.workerError = workerError;
          this.canvas = document2.createElement("canvas");
          this.canvas.width = options.gifWidth;
          this.canvas.height = options.gifHeight;
          this.ctx = this.canvas.getContext("2d");
          this.frames = [];
        },
        // Return a worker for processing a frame
        getWorker: function getWorker() {
          return this.availableWorkers.pop();
        },
        // Restores a worker to the pool
        freeWorker: function freeWorker(worker) {
          this.availableWorkers.push(worker);
        },
        byteMap: (function() {
          var byteMap = [];
          for (var i = 0; i < 256; i++) {
            byteMap[i] = String.fromCharCode(i);
          }
          return byteMap;
        })(),
        bufferToString: function bufferToString(buffer) {
          var numberValues = buffer.length;
          var str = "";
          var x = -1;
          while (++x < numberValues) {
            str += this.byteMap[buffer[x]];
          }
          return str;
        },
        onFrameFinished: function onFrameFinished(progressCallback) {
          var self2 = this;
          var frames = self2.frames;
          var options = self2.options;
          var hasExistingImages = !!(options.images || []).length;
          var allDone = frames.every(function(frame) {
            return !frame.beingProcessed && frame.done;
          });
          self2.numRenderedFrames++;
          if (hasExistingImages) {
            progressCallback(self2.numRenderedFrames / frames.length);
          }
          self2.onRenderProgressCallback(self2.numRenderedFrames * 0.75 / frames.length);
          if (allDone) {
            if (!self2.generatingGIF) {
              self2.generateGIF(frames, self2.onRenderCompleteCallback);
            }
          } else {
            utils.requestTimeout(function() {
              self2.processNextFrame();
            }, 1);
          }
        },
        processFrame: function processFrame(position) {
          var AnimatedGifContext = this;
          this.options;
          var _options = this.options, progressCallback = _options.progressCallback, sampleInterval = _options.sampleInterval;
          var frames = this.frames;
          var frame = void 0;
          var worker = void 0;
          var done = function done2() {
            var ev = arguments.length > 0 && arguments[0] !== undefined$1 ? arguments[0] : {};
            var data = ev.data;
            delete frame.data;
            frame.pixels = Array.prototype.slice.call(data.pixels);
            frame.palette = Array.prototype.slice.call(data.palette);
            frame.done = true;
            frame.beingProcessed = false;
            AnimatedGifContext.freeWorker(worker);
            AnimatedGifContext.onFrameFinished(progressCallback);
          };
          frame = frames[position];
          if (frame.beingProcessed || frame.done) {
            this.onFrameFinished();
            return;
          }
          frame.sampleInterval = sampleInterval;
          frame.beingProcessed = true;
          frame.gifshot = true;
          worker = this.getWorker();
          if (worker) {
            worker.onmessage = done;
            worker.postMessage(frame);
          } else {
            done({
              "data": AnimatedGifContext.workerMethods.run(frame)
            });
          }
        },
        startRendering: function startRendering(completeCallback) {
          this.onRenderCompleteCallback = completeCallback;
          for (var i = 0; i < this.options.numWorkers && i < this.frames.length; i++) {
            this.processFrame(i);
          }
        },
        processNextFrame: function processNextFrame() {
          var position = -1;
          for (var i = 0; i < this.frames.length; i++) {
            var frame = this.frames[i];
            if (!frame.done && !frame.beingProcessed) {
              position = i;
              break;
            }
          }
          if (position >= 0) {
            this.processFrame(position);
          }
        },
        // Takes the already processed data in frames and feeds it to a new
        // GifWriter instance in order to get the binary GIF file
        generateGIF: function generateGIF(frames, callback) {
          var buffer = [];
          var gifOptions = {
            loop: this.repeat
          };
          var options = this.options;
          var interval = options.interval;
          var frameDuration = options.frameDuration;
          var existingImages2 = options.images;
          var hasExistingImages = !!existingImages2.length;
          var height = options.gifHeight;
          var width = options.gifWidth;
          var gifWriter$$1 = new gifWriter(buffer, width, height, gifOptions);
          var onRenderProgressCallback = this.onRenderProgressCallback;
          var delay = hasExistingImages ? interval * 100 : 0;
          var bufferToString = void 0;
          var gif = void 0;
          this.generatingGIF = true;
          utils.each(frames, function(iterator, frame) {
            var framePalette = frame.palette;
            onRenderProgressCallback(0.75 + 0.25 * frame.position * 1 / frames.length);
            for (var i = 0; i < frameDuration; i++) {
              gifWriter$$1.addFrame(0, 0, width, height, frame.pixels, {
                palette: framePalette,
                delay
              });
            }
          });
          gifWriter$$1.end();
          onRenderProgressCallback(1);
          this.frames = [];
          this.generatingGIF = false;
          if (utils.isFunction(callback)) {
            bufferToString = this.bufferToString(buffer);
            gif = "data:image/gif;base64," + utils.btoa(bufferToString);
            callback(gif);
          }
        },
        // From GIF: 0 = loop forever, null = not looping, n > 0 = loop n times and stop
        setRepeat: function setRepeat(r) {
          this.repeat = r;
        },
        addFrame: function addFrame(element, gifshotOptions) {
          gifshotOptions = utils.isObject(gifshotOptions) ? gifshotOptions : {};
          var self2 = this;
          var ctx = self2.ctx;
          var options = self2.options;
          var width = options.gifWidth;
          var height = options.gifHeight;
          var fontSize = utils.getFontSize(gifshotOptions);
          var _gifshotOptions = gifshotOptions, filter = _gifshotOptions.filter, fontColor = _gifshotOptions.fontColor, fontFamily = _gifshotOptions.fontFamily, fontWeight = _gifshotOptions.fontWeight;
          _gifshotOptions.gifHeight;
          _gifshotOptions.gifWidth;
          var text = _gifshotOptions.text, textAlign = _gifshotOptions.textAlign, textBaseline = _gifshotOptions.textBaseline;
          var textXCoordinate = gifshotOptions.textXCoordinate ? gifshotOptions.textXCoordinate : textAlign === "left" ? 1 : textAlign === "right" ? width : width / 2;
          var textYCoordinate = gifshotOptions.textYCoordinate ? gifshotOptions.textYCoordinate : textBaseline === "top" ? 1 : textBaseline === "center" ? height / 2 : height;
          var font = fontWeight + " " + fontSize + " " + fontFamily;
          var imageData = void 0;
          try {
            ctx.filter = filter;
            ctx.drawImage(element, 0, 0, width, height);
            if (text) {
              ctx.font = font;
              ctx.fillStyle = fontColor;
              ctx.textAlign = textAlign;
              ctx.textBaseline = textBaseline;
              ctx.fillText(text, textXCoordinate, textYCoordinate);
            }
            imageData = ctx.getImageData(0, 0, width, height);
            self2.addFrameImageData(imageData);
          } catch (e) {
            return "" + e;
          }
        },
        addFrameImageData: function addFrameImageData() {
          var imageData = arguments.length > 0 && arguments[0] !== undefined$1 ? arguments[0] : {};
          var frames = this.frames;
          var imageDataArray = imageData.data;
          this.frames.push({
            "data": imageDataArray,
            "width": imageData.width,
            "height": imageData.height,
            "palette": null,
            "dithering": null,
            "done": false,
            "beingProcessed": false,
            "position": frames.length
          });
        },
        onRenderProgress: function onRenderProgress(callback) {
          this.onRenderProgressCallback = callback;
        },
        isRendering: function isRendering() {
          return this.generatingGIF;
        },
        getBase64GIF: function getBase64GIF2(completeCallback) {
          var self2 = this;
          var onRenderComplete = function onRenderComplete2(gif) {
            self2.destroyWorkers();
            utils.requestTimeout(function() {
              completeCallback(gif);
            }, 0);
          };
          self2.startRendering(onRenderComplete);
        },
        destroyWorkers: function destroyWorkers() {
          if (this.workerError) {
            return;
          }
          var workers = this.workers;
          utils.each(workers, function(iterator, workerObj) {
            var worker = workerObj.worker;
            var objectUrl = workerObj.objectUrl;
            worker.terminate();
            utils.URL.revokeObjectURL(objectUrl);
          });
        }
      };
      function getBase64GIF(animatedGifInstance, callback) {
        animatedGifInstance.getBase64GIF(function(image) {
          callback({
            error: false,
            errorCode: "",
            errorMsg: "",
            image
          });
        });
      }
      function existingImages() {
        var obj = arguments.length > 0 && arguments[0] !== undefined$1 ? arguments[0] : {};
        var callback = obj.callback, images = obj.images, options = obj.options;
        var imagesLength = obj.imagesLength;
        var skipObj = {
          "getUserMedia": true,
          "window.URL": true
        };
        var errorObj = error.validate(skipObj);
        var loadedImages = [];
        var loadedImagesLength = 0;
        var tempImage = void 0;
        var ag = void 0;
        if (errorObj.error) {
          return callback(errorObj);
        }
        ag = new AnimatedGIF(options);
        utils.each(images, function(index, image) {
          var currentImage = image;
          if (image.src) {
            currentImage = currentImage.src;
          }
          if (utils.isElement(currentImage)) {
            if (options.crossOrigin) {
              currentImage.crossOrigin = options.crossOrigin;
            }
            loadedImages[index] = currentImage;
            loadedImagesLength += 1;
            if (loadedImagesLength === imagesLength) {
              addLoadedImagesToGif();
            }
          } else if (utils.isString(currentImage)) {
            tempImage = new Image();
            if (options.crossOrigin) {
              tempImage.crossOrigin = options.crossOrigin;
            }
            (function(tempImage2) {
              if (image.text) {
                tempImage2.text = image.text;
              }
              tempImage2.onerror = function(e) {
                var obj2 = void 0;
                --imagesLength;
                if (imagesLength === 0) {
                  obj2 = {};
                  obj2.error = "None of the requested images was capable of being retrieved";
                  return callback(obj2);
                }
              };
              tempImage2.onload = function(e) {
                if (image.text) {
                  loadedImages[index] = {
                    img: tempImage2,
                    text: tempImage2.text
                  };
                } else {
                  loadedImages[index] = tempImage2;
                }
                loadedImagesLength += 1;
                if (loadedImagesLength === imagesLength) {
                  addLoadedImagesToGif();
                }
                utils.removeElement(tempImage2);
              };
              tempImage2.src = currentImage;
            })(tempImage);
            utils.setCSSAttr(tempImage, {
              position: "fixed",
              opacity: "0"
            });
            document2.body.appendChild(tempImage);
          }
        });
        function addLoadedImagesToGif() {
          utils.each(loadedImages, function(index, loadedImage) {
            if (loadedImage) {
              if (loadedImage.text) {
                ag.addFrame(loadedImage.img, options, loadedImage.text);
              } else {
                ag.addFrame(loadedImage, options);
              }
            }
          });
          getBase64GIF(ag, callback);
        }
      }
      var noop$3 = function noop4() {
      };
      var screenShot = {
        getGIF: function getGIF() {
          var options = arguments.length > 0 && arguments[0] !== undefined$1 ? arguments[0] : {};
          var callback = arguments[1];
          callback = utils.isFunction(callback) ? callback : noop$3;
          var canvas = document2.createElement("canvas");
          var context = void 0;
          var existingImages2 = options.images;
          var hasExistingImages = !!existingImages2.length;
          var cameraStream = options.cameraStream, crop = options.crop, filter = options.filter, fontColor = options.fontColor, fontFamily = options.fontFamily, fontWeight = options.fontWeight, keepCameraOn = options.keepCameraOn;
          options.numWorkers;
          var progressCallback = options.progressCallback, saveRenderingContexts = options.saveRenderingContexts, savedRenderingContexts = options.savedRenderingContexts, text = options.text, textAlign = options.textAlign, textBaseline = options.textBaseline, videoElement = options.videoElement, videoHeight = options.videoHeight, videoWidth = options.videoWidth, webcamVideoElement = options.webcamVideoElement;
          var gifWidth = Number(options.gifWidth);
          var gifHeight = Number(options.gifHeight);
          var interval = Number(options.interval);
          Number(options.sampleInterval);
          var waitBetweenFrames = hasExistingImages ? 0 : interval * 1e3;
          var renderingContextsToSave = [];
          var numFrames = savedRenderingContexts.length ? savedRenderingContexts.length : options.numFrames;
          var pendingFrames = numFrames;
          var ag = new AnimatedGIF(options);
          var fontSize = utils.getFontSize(options);
          var textXCoordinate = options.textXCoordinate ? options.textXCoordinate : textAlign === "left" ? 1 : textAlign === "right" ? gifWidth : gifWidth / 2;
          var textYCoordinate = options.textYCoordinate ? options.textYCoordinate : textBaseline === "top" ? 1 : textBaseline === "center" ? gifHeight / 2 : gifHeight;
          var font = fontWeight + " " + fontSize + " " + fontFamily;
          var sourceX = crop ? Math.floor(crop.scaledWidth / 2) : 0;
          var sourceWidth = crop ? videoWidth - crop.scaledWidth : 0;
          var sourceY = crop ? Math.floor(crop.scaledHeight / 2) : 0;
          var sourceHeight = crop ? videoHeight - crop.scaledHeight : 0;
          var captureFrames = function captureSingleFrame() {
            var framesLeft = pendingFrames - 1;
            if (savedRenderingContexts.length) {
              context.putImageData(savedRenderingContexts[numFrames - pendingFrames], 0, 0);
              finishCapture();
            } else {
              drawVideo();
            }
            function drawVideo() {
              try {
                if (sourceWidth > videoWidth) {
                  sourceWidth = videoWidth;
                }
                if (sourceHeight > videoHeight) {
                  sourceHeight = videoHeight;
                }
                if (sourceX < 0) {
                  sourceX = 0;
                }
                if (sourceY < 0) {
                  sourceY = 0;
                }
                context.filter = filter;
                context.drawImage(videoElement, sourceX, sourceY, sourceWidth, sourceHeight, 0, 0, gifWidth, gifHeight);
                finishCapture();
              } catch (e) {
                if (e.name === "NS_ERROR_NOT_AVAILABLE") {
                  utils.requestTimeout(drawVideo, 100);
                } else {
                  throw e;
                }
              }
            }
            function finishCapture() {
              var imageData = void 0;
              if (saveRenderingContexts) {
                renderingContextsToSave.push(context.getImageData(0, 0, gifWidth, gifHeight));
              }
              if (text) {
                context.font = font;
                context.fillStyle = fontColor;
                context.textAlign = textAlign;
                context.textBaseline = textBaseline;
                context.fillText(text, textXCoordinate, textYCoordinate);
              }
              imageData = context.getImageData(0, 0, gifWidth, gifHeight);
              ag.addFrameImageData(imageData);
              pendingFrames = framesLeft;
              progressCallback((numFrames - pendingFrames) / numFrames);
              if (framesLeft > 0) {
                utils.requestTimeout(captureSingleFrame, waitBetweenFrames);
              }
              if (!pendingFrames) {
                ag.getBase64GIF(function(image) {
                  callback({
                    "error": false,
                    "errorCode": "",
                    "errorMsg": "",
                    "image": image,
                    "cameraStream": cameraStream,
                    "videoElement": videoElement,
                    "webcamVideoElement": webcamVideoElement,
                    "savedRenderingContexts": renderingContextsToSave,
                    "keepCameraOn": keepCameraOn
                  });
                });
              }
            }
          };
          numFrames = numFrames !== undefined$1 ? numFrames : 10;
          interval = interval !== undefined$1 ? interval : 0.1;
          canvas.width = gifWidth;
          canvas.height = gifHeight;
          context = canvas.getContext("2d");
          (function capture() {
            if (!savedRenderingContexts.length && videoElement.currentTime === 0) {
              utils.requestTimeout(capture, 100);
              return;
            }
            captureFrames();
          })();
        },
        getCropDimensions: function getCropDimensions() {
          var obj = arguments.length > 0 && arguments[0] !== undefined$1 ? arguments[0] : {};
          var width = obj.videoWidth;
          var height = obj.videoHeight;
          var gifWidth = obj.gifWidth;
          var gifHeight = obj.gifHeight;
          var result = {
            width: 0,
            height: 0,
            scaledWidth: 0,
            scaledHeight: 0
          };
          if (width > height) {
            result.width = Math.round(width * (gifHeight / height)) - gifWidth;
            result.scaledWidth = Math.round(result.width * (height / gifHeight));
          } else {
            result.height = Math.round(height * (gifWidth / width)) - gifHeight;
            result.scaledHeight = Math.round(result.height * (width / gifWidth));
          }
          return result;
        }
      };
      var videoStream = {
        loadedData: false,
        defaultVideoDimensions: {
          width: 640,
          height: 480
        },
        findVideoSize: function findVideoSizeMethod(obj) {
          findVideoSizeMethod.attempts = findVideoSizeMethod.attempts || 0;
          var cameraStream = obj.cameraStream, completedCallback = obj.completedCallback, videoElement = obj.videoElement;
          if (!videoElement) {
            return;
          }
          if (videoElement.videoWidth > 0 && videoElement.videoHeight > 0) {
            videoElement.removeEventListener("loadeddata", videoStream.findVideoSize);
            completedCallback({
              videoElement,
              cameraStream,
              videoWidth: videoElement.videoWidth,
              videoHeight: videoElement.videoHeight
            });
          } else {
            if (findVideoSizeMethod.attempts < 10) {
              findVideoSizeMethod.attempts += 1;
              utils.requestTimeout(function() {
                videoStream.findVideoSize(obj);
              }, 400);
            } else {
              completedCallback({
                videoElement,
                cameraStream,
                videoWidth: videoStream.defaultVideoDimensions.width,
                videoHeight: videoStream.defaultVideoDimensions.height
              });
            }
          }
        },
        onStreamingTimeout: function onStreamingTimeout(callback) {
          if (utils.isFunction(callback)) {
            callback({
              error: true,
              errorCode: "getUserMedia",
              errorMsg: "There was an issue with the getUserMedia API - Timed out while trying to start streaming",
              image: null,
              cameraStream: {}
            });
          }
        },
        stream: function stream(obj) {
          var existingVideo2 = utils.isArray(obj.existingVideo) ? obj.existingVideo[0] : obj.existingVideo;
          var cameraStream = obj.cameraStream, completedCallback = obj.completedCallback, streamedCallback = obj.streamedCallback, videoElement = obj.videoElement;
          if (utils.isFunction(streamedCallback)) {
            streamedCallback();
          }
          if (existingVideo2) {
            if (utils.isString(existingVideo2)) {
              videoElement.src = existingVideo2;
              videoElement.innerHTML = '<source src="' + existingVideo2 + '" type="video/' + utils.getExtension(existingVideo2) + '" />';
            } else if (existingVideo2 instanceof Blob) {
              try {
                videoElement.src = utils.URL.createObjectURL(existingVideo2);
              } catch (e) {
              }
              videoElement.innerHTML = '<source src="' + existingVideo2 + '" type="' + existingVideo2.type + '" />';
            }
          } else if (videoElement.mozSrcObject) {
            videoElement.mozSrcObject = cameraStream;
          } else if (utils.URL) {
            try {
              videoElement.srcObject = cameraStream;
              videoElement.src = utils.URL.createObjectURL(cameraStream);
            } catch (e) {
              videoElement.srcObject = cameraStream;
            }
          }
          videoElement.play();
          utils.requestTimeout(function checkLoadedData() {
            checkLoadedData.count = checkLoadedData.count || 0;
            if (videoStream.loadedData === true) {
              videoStream.findVideoSize({
                videoElement,
                cameraStream,
                completedCallback
              });
              videoStream.loadedData = false;
            } else {
              checkLoadedData.count += 1;
              if (checkLoadedData.count > 10) {
                videoStream.findVideoSize({
                  videoElement,
                  cameraStream,
                  completedCallback
                });
              } else {
                checkLoadedData();
              }
            }
          }, 0);
        },
        startStreaming: function startStreaming(obj) {
          var errorCallback = utils.isFunction(obj.error) ? obj.error : utils.noop;
          var streamedCallback = utils.isFunction(obj.streamed) ? obj.streamed : utils.noop;
          var completedCallback = utils.isFunction(obj.completed) ? obj.completed : utils.noop;
          var crossOrigin = obj.crossOrigin, existingVideo2 = obj.existingVideo, lastCameraStream = obj.lastCameraStream, options = obj.options, webcamVideoElement = obj.webcamVideoElement;
          var videoElement = utils.isElement(existingVideo2) ? existingVideo2 : webcamVideoElement ? webcamVideoElement : document2.createElement("video");
          if (crossOrigin) {
            videoElement.crossOrigin = options.crossOrigin;
          }
          videoElement.autoplay = true;
          videoElement.loop = true;
          videoElement.muted = true;
          videoElement.addEventListener("loadeddata", function(event) {
            videoStream.loadedData = true;
            if (options.offset) {
              videoElement.currentTime = options.offset;
            }
          });
          if (existingVideo2) {
            videoStream.stream({
              videoElement,
              existingVideo: existingVideo2,
              completedCallback
            });
          } else if (lastCameraStream) {
            videoStream.stream({
              videoElement,
              cameraStream: lastCameraStream,
              streamedCallback,
              completedCallback
            });
          } else {
            utils.getUserMedia({
              video: true
            }, function(stream) {
              videoStream.stream({
                videoElement,
                cameraStream: stream,
                streamedCallback,
                completedCallback
              });
            }, errorCallback);
          }
        },
        startVideoStreaming: function startVideoStreaming(callback) {
          var options = arguments.length > 1 && arguments[1] !== undefined$1 ? arguments[1] : {};
          var timeoutLength = options.timeout !== undefined$1 ? options.timeout : 0;
          var originalCallback = options.callback;
          var webcamVideoElement = options.webcamVideoElement;
          var noGetUserMediaSupportTimeout = void 0;
          if (timeoutLength > 0) {
            noGetUserMediaSupportTimeout = utils.requestTimeout(function() {
              videoStream.onStreamingTimeout(originalCallback);
            }, 1e4);
          }
          videoStream.startStreaming({
            error: function error2() {
              originalCallback({
                error: true,
                errorCode: "getUserMedia",
                errorMsg: "There was an issue with the getUserMedia API - the user probably denied permission",
                image: null,
                cameraStream: {}
              });
            },
            streamed: function streamed() {
              clearTimeout(noGetUserMediaSupportTimeout);
            },
            completed: function completed() {
              var obj = arguments.length > 0 && arguments[0] !== undefined$1 ? arguments[0] : {};
              var cameraStream = obj.cameraStream, videoElement = obj.videoElement, videoHeight = obj.videoHeight, videoWidth = obj.videoWidth;
              callback({
                cameraStream,
                videoElement,
                videoHeight,
                videoWidth
              });
            },
            lastCameraStream: options.lastCameraStream,
            webcamVideoElement,
            crossOrigin: options.crossOrigin,
            options
          });
        },
        stopVideoStreaming: function stopVideoStreaming2(obj) {
          obj = utils.isObject(obj) ? obj : {};
          var _obj = obj, keepCameraOn = _obj.keepCameraOn, videoElement = _obj.videoElement, webcamVideoElement = _obj.webcamVideoElement;
          var cameraStream = obj.cameraStream || {};
          var cameraStreamTracks = cameraStream.getTracks ? cameraStream.getTracks() || [] : [];
          var hasCameraStreamTracks = !!cameraStreamTracks.length;
          var firstCameraStreamTrack = cameraStreamTracks[0];
          if (!keepCameraOn && hasCameraStreamTracks) {
            if (utils.isFunction(firstCameraStreamTrack.stop)) {
              firstCameraStreamTrack.stop();
            }
          }
          if (utils.isElement(videoElement) && !webcamVideoElement) {
            videoElement.pause();
            if (utils.isFunction(utils.URL.revokeObjectURL) && !utils.webWorkerError) {
              if (videoElement.src) {
                utils.URL.revokeObjectURL(videoElement.src);
              }
            }
            utils.removeElement(videoElement);
          }
        }
      };
      function stopVideoStreaming(options) {
        options = utils.isObject(options) ? options : {};
        videoStream.stopVideoStreaming(options);
      }
      function createAndGetGIF(obj, callback) {
        var options = obj.options || {};
        var images = options.images, video = options.video;
        var gifWidth = Number(options.gifWidth);
        var gifHeight = Number(options.gifHeight);
        Number(options.numFrames);
        var cameraStream = obj.cameraStream, videoElement = obj.videoElement, videoWidth = obj.videoWidth, videoHeight = obj.videoHeight;
        var cropDimensions = screenShot.getCropDimensions({
          videoWidth,
          videoHeight,
          gifHeight,
          gifWidth
        });
        var completeCallback = callback;
        options.crop = cropDimensions;
        options.videoElement = videoElement;
        options.videoWidth = videoWidth;
        options.videoHeight = videoHeight;
        options.cameraStream = cameraStream;
        if (!utils.isElement(videoElement)) {
          return;
        }
        videoElement.width = gifWidth + cropDimensions.width;
        videoElement.height = gifHeight + cropDimensions.height;
        if (!options.webcamVideoElement) {
          utils.setCSSAttr(videoElement, {
            position: "fixed",
            opacity: "0"
          });
          document2.body.appendChild(videoElement);
        }
        videoElement.play();
        screenShot.getGIF(options, function(obj2) {
          if ((!images || !images.length) && (!video || !video.length)) {
            stopVideoStreaming(obj2);
          }
          completeCallback(obj2);
        });
      }
      function existingVideo() {
        var obj = arguments.length > 0 && arguments[0] !== undefined$1 ? arguments[0] : {};
        var callback = obj.callback, existingVideo2 = obj.existingVideo, options = obj.options;
        var skipObj = {
          getUserMedia: true,
          "window.URL": true
        };
        var errorObj = error.validate(skipObj);
        var videoType = void 0;
        var videoSrc = void 0;
        if (errorObj.error) {
          return callback(errorObj);
        }
        if (utils.isElement(existingVideo2) && existingVideo2.src) {
          videoSrc = existingVideo2.src;
          videoType = utils.getExtension(videoSrc);
          if (!utils.isSupported.videoCodecs[videoType]) {
            return callback(error.messages.videoCodecs);
          }
        } else if (utils.isArray(existingVideo2)) {
          utils.each(existingVideo2, function(iterator, videoSrc2) {
            if (videoSrc2 instanceof Blob) {
              videoType = videoSrc2.type.substr(videoSrc2.type.lastIndexOf("/") + 1, videoSrc2.length);
            } else {
              videoType = videoSrc2.substr(videoSrc2.lastIndexOf(".") + 1, videoSrc2.length);
            }
            if (utils.isSupported.videoCodecs[videoType]) {
              existingVideo2 = videoSrc2;
              return false;
            }
          });
        }
        videoStream.startStreaming({
          completed: function completed(obj2) {
            obj2.options = options || {};
            createAndGetGIF(obj2, callback);
          },
          existingVideo: existingVideo2,
          crossOrigin: options.crossOrigin,
          options
        });
      }
      function existingWebcam() {
        var obj = arguments.length > 0 && arguments[0] !== undefined$1 ? arguments[0] : {};
        var callback = obj.callback, lastCameraStream = obj.lastCameraStream, options = obj.options, webcamVideoElement = obj.webcamVideoElement;
        if (!isWebCamGIFSupported()) {
          return callback(error.validate());
        }
        if (options.savedRenderingContexts.length) {
          screenShot.getGIF(options, function(obj2) {
            callback(obj2);
          });
          return;
        }
        videoStream.startVideoStreaming(function() {
          var obj2 = arguments.length > 0 && arguments[0] !== undefined$1 ? arguments[0] : {};
          obj2.options = options || {};
          createAndGetGIF(obj2, callback);
        }, {
          lastCameraStream,
          callback,
          webcamVideoElement,
          crossOrigin: options.crossOrigin
        });
      }
      function createGIF(userOptions, callback) {
        callback = utils.isFunction(userOptions) ? userOptions : callback;
        userOptions = utils.isObject(userOptions) ? userOptions : {};
        if (!utils.isFunction(callback)) {
          return;
        }
        var options = utils.mergeOptions(defaultOptions, userOptions) || {};
        var lastCameraStream = userOptions.cameraStream;
        var images = options.images;
        var imagesLength = images ? images.length : 0;
        var video = options.video;
        var webcamVideoElement = options.webcamVideoElement;
        options = utils.mergeOptions(options, {
          "gifWidth": Math.floor(options.gifWidth),
          "gifHeight": Math.floor(options.gifHeight)
        });
        if (imagesLength) {
          existingImages({
            "images": images,
            "imagesLength": imagesLength,
            "callback": callback,
            "options": options
          });
        } else if (video) {
          existingVideo({
            "existingVideo": video,
            callback,
            options
          });
        } else {
          existingWebcam({
            lastCameraStream,
            callback,
            webcamVideoElement,
            options
          });
        }
      }
      function takeSnapShot(userOptions, callback) {
        callback = utils.isFunction(userOptions) ? userOptions : callback;
        userOptions = utils.isObject(userOptions) ? userOptions : {};
        if (!utils.isFunction(callback)) {
          return;
        }
        var mergedOptions = utils.mergeOptions(defaultOptions, userOptions);
        var options = utils.mergeOptions(mergedOptions, {
          "interval": 0.1,
          "numFrames": 1,
          "gifWidth": Math.floor(mergedOptions.gifWidth),
          "gifHeight": Math.floor(mergedOptions.gifHeight)
        });
        createGIF(options, callback);
      }
      var API = {
        "utils": utils$2,
        "error": error$2,
        "defaultOptions": defaultOptions$2,
        "createGIF": createGIF,
        "takeSnapShot": takeSnapShot,
        "stopVideoStreaming": stopVideoStreaming,
        "isSupported": isSupported,
        "isWebCamGIFSupported": isWebCamGIFSupported,
        "isExistingVideoGIFSupported": isExistingVideoGIFSupported,
        "isExistingImagesGIFSupported": isSupported$1,
        "VERSION": "0.4.5"
      };
      {
        module.exports = API;
      }
    })(typeof window !== "undefined" ? window : {}, typeof document !== "undefined" ? document : { createElement: function() {
    } }, typeof window !== "undefined" ? window.navigator : {});
  })(gifshot$1);
  return gifshot$1.exports;
}
var gifshotExports = requireGifshot();
const gifshot = /* @__PURE__ */ getDefaultExportFromCjs(gifshotExports);
const container$1 = "_container_j616a_1";
const centerText = "_centerText_j616a_13";
const progressbarWrapper = "_progressbarWrapper_j616a_22";
const styles = {
  container: container$1,
  centerText,
  progressbarWrapper
};
class Index extends reactExports.Component {
  constructor(props) {
    super(props);
    this.state = {
      activeDropZone: false,
      captureProgress: null,
      saving: false
    };
  }
  ondragover = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const { activeDropZone } = this.state;
    if (e.dataTransfer.types.includes("Files") && e.dataTransfer.items.length === 1) {
      if (!activeDropZone) {
        this.setState({ activeDropZone: true });
      }
    }
    return false;
  };
  ondrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const { activeDropZone, saving } = this.state;
    if (activeDropZone) {
      this.setState({ activeDropZone: false });
    }
    if (!window.electronAPI) {
      console.error(
        "electronAPI is not available. Make sure preload script is loaded."
      );
      alert("electronAPI is not available. Please check the console for details.");
      return;
    }
    if (!e.dataTransfer.files || e.dataTransfer.files.length === 0) {
      console.error("No files dropped");
      return;
    }
    const file = e.dataTransfer.files[0];
    const filePath = file.path;
    if (!filePath) {
      console.error("File path is not available. File:", file);
      alert("Cannot get file path. Please try again.");
      return;
    }
    console.log("Dropped file path:", filePath);
    const pathParts = window.electronAPI.pathSplit(filePath);
    const outputPath = window.electronAPI.pathJoin(...pathParts.slice(0, -1));
    console.log("Processing video file:", filePath);
    window.electronAPI.getVideoDimensions(filePath).then(({ width, height }) => {
      return window.electronAPI.getVideoDuration(filePath).then((videoDuration) => {
        gifshot.createGIF(
          {
            gifWidth: width,
            gifHeight: height,
            video: filePath,
            numFrames: Math.round(videoDuration) * 1e3 / 100 - Math.round(videoDuration) * 2,
            progressCallback: (captureProgress) => {
              this.setState({ captureProgress });
              if (captureProgress === 1) {
                this.setState({ captureProgress: null });
              }
              if (!saving) {
                this.setState({ saving: true });
              }
            }
          },
          (obj) => {
            if (!obj.error) {
              let outputFileName = "";
              const gifPath = `${filePath}.gif`;
              if (window.electronAPI.fileExists(gifPath)) {
                const fileName = window.electronAPI.pathBasename(filePath);
                outputFileName = `${fileName}-${Math.floor(
                  Math.random() * 899999 + 1e5
                )}`;
              } else {
                outputFileName = window.electronAPI.pathBasename(filePath);
              }
              window.electronAPI.saveGifFile(
                obj.image,
                outputPath,
                outputFileName,
                () => {
                  this.setState({ saving: false });
                }
              );
            }
          }
        );
        return true;
      }).catch((error) => {
        console.log(error);
      });
    }).catch((error) => {
      console.log(error);
    });
  };
  ondragleave = (e) => {
    e.preventDefault();
    const { activeDropZone } = this.state;
    if (activeDropZone) {
      this.setState({ activeDropZone: false });
    }
    return false;
  };
  render() {
    const { activeDropZone, captureProgress, saving } = this.state;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        onDragEnter: (e) => {
          e.preventDefault();
          e.stopPropagation();
        },
        onDragOver: this.ondragover,
        onDrop: this.ondrop,
        onDragLeave: this.ondragleave,
        className: `${styles.container}`,
        style: { border: activeDropZone ? "5px solid #2f7cf6" : "none" },
        children: [
          captureProgress && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: styles.progressbarWrapper, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            CircularProgressbar,
            {
              percentage: Math.round(captureProgress * 100 * 10) / 10,
              text: `${Math.round(captureProgress * 100 * 10) / 10}%`,
              strokeWidth: 2.5,
              styles: {
                text: {
                  fill: "#2f7cf6",
                  dominantBaseline: "middle",
                  textAnchor: "middle",
                  fontSize: 18
                },
                path: {
                  stroke: "#2f7cf6"
                },
                trail: {
                  stroke: "transparent"
                }
              }
            }
          ) }),
          saving && !captureProgress && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: styles.centerText, children: "Saving..." }),
          !saving && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: styles.centerText, children: "Drop a Video to Convert to GIF" })
        ]
      }
    );
  }
}
const Routes = () => /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: routes.HOME, component: Index }) });
class Root extends reactExports.Component {
  render() {
    const { store: store2, history: history2 } = this.props;
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Provider, { store: store2, children: /* @__PURE__ */ jsxRuntimeExports.jsx(libExports.ConnectedRouter, { history: history2, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Routes, {}) }) });
  }
}
function createThunkMiddleware(extraArgument) {
  var middleware2 = function middleware3(_ref) {
    var dispatch = _ref.dispatch, getState = _ref.getState;
    return function(next) {
      return function(action) {
        if (typeof action === "function") {
          return action(dispatch, getState, extraArgument);
        }
        return next(action);
      };
    };
  };
  return middleware2;
}
var thunk = createThunkMiddleware();
thunk.withExtraArgument = createThunkMiddleware;
var reduxLogger$1 = { exports: {} };
var reduxLogger = reduxLogger$1.exports;
var hasRequiredReduxLogger;
function requireReduxLogger() {
  if (hasRequiredReduxLogger) return reduxLogger$1.exports;
  hasRequiredReduxLogger = 1;
  (function(module, exports$1) {
    !(function(e, t) {
      t(exports$1);
    })(reduxLogger, function(e) {
      function t(e2, t2) {
        e2.super_ = t2, e2.prototype = Object.create(t2.prototype, { constructor: { value: e2, enumerable: false, writable: true, configurable: true } });
      }
      function r(e2, t2) {
        Object.defineProperty(this, "kind", { value: e2, enumerable: true }), t2 && t2.length && Object.defineProperty(this, "path", { value: t2, enumerable: true });
      }
      function n(e2, t2, r2) {
        n.super_.call(this, "E", e2), Object.defineProperty(this, "lhs", { value: t2, enumerable: true }), Object.defineProperty(this, "rhs", { value: r2, enumerable: true });
      }
      function o(e2, t2) {
        o.super_.call(this, "N", e2), Object.defineProperty(this, "rhs", { value: t2, enumerable: true });
      }
      function i(e2, t2) {
        i.super_.call(this, "D", e2), Object.defineProperty(this, "lhs", { value: t2, enumerable: true });
      }
      function a(e2, t2, r2) {
        a.super_.call(this, "A", e2), Object.defineProperty(this, "index", { value: t2, enumerable: true }), Object.defineProperty(this, "item", { value: r2, enumerable: true });
      }
      function f(e2, t2, r2) {
        var n2 = e2.slice(t2 + 1 || e2.length);
        return e2.length = t2 < 0 ? e2.length + t2 : t2, e2.push.apply(e2, n2), e2;
      }
      function u(e2) {
        var t2 = "undefined" == typeof e2 ? "undefined" : N(e2);
        return "object" !== t2 ? t2 : e2 === Math ? "math" : null === e2 ? "null" : Array.isArray(e2) ? "array" : "[object Date]" === Object.prototype.toString.call(e2) ? "date" : "function" == typeof e2.toString && /^\/.*\//.test(e2.toString()) ? "regexp" : "object";
      }
      function l(e2, t2, r2, c2, s2, d2, p2) {
        s2 = s2 || [], p2 = p2 || [];
        var g2 = s2.slice(0);
        if ("undefined" != typeof d2) {
          if (c2) {
            if ("function" == typeof c2 && c2(g2, d2)) return;
            if ("object" === ("undefined" == typeof c2 ? "undefined" : N(c2))) {
              if (c2.prefilter && c2.prefilter(g2, d2)) return;
              if (c2.normalize) {
                var h2 = c2.normalize(g2, d2, e2, t2);
                h2 && (e2 = h2[0], t2 = h2[1]);
              }
            }
          }
          g2.push(d2);
        }
        "regexp" === u(e2) && "regexp" === u(t2) && (e2 = e2.toString(), t2 = t2.toString());
        var y2 = "undefined" == typeof e2 ? "undefined" : N(e2), v2 = "undefined" == typeof t2 ? "undefined" : N(t2), b2 = "undefined" !== y2 || p2 && p2[p2.length - 1].lhs && p2[p2.length - 1].lhs.hasOwnProperty(d2), m2 = "undefined" !== v2 || p2 && p2[p2.length - 1].rhs && p2[p2.length - 1].rhs.hasOwnProperty(d2);
        if (!b2 && m2) r2(new o(g2, t2));
        else if (!m2 && b2) r2(new i(g2, e2));
        else if (u(e2) !== u(t2)) r2(new n(g2, e2, t2));
        else if ("date" === u(e2) && e2 - t2 !== 0) r2(new n(g2, e2, t2));
        else if ("object" === y2 && null !== e2 && null !== t2) if (p2.filter(function(t3) {
          return t3.lhs === e2;
        }).length) e2 !== t2 && r2(new n(g2, e2, t2));
        else {
          if (p2.push({ lhs: e2, rhs: t2 }), Array.isArray(e2)) {
            var w2;
            e2.length;
            for (w2 = 0; w2 < e2.length; w2++) w2 >= t2.length ? r2(new a(g2, w2, new i(void 0, e2[w2]))) : l(e2[w2], t2[w2], r2, c2, g2, w2, p2);
            for (; w2 < t2.length; ) r2(new a(g2, w2, new o(void 0, t2[w2++])));
          } else {
            var x2 = Object.keys(e2), S2 = Object.keys(t2);
            x2.forEach(function(n2, o2) {
              var i2 = S2.indexOf(n2);
              i2 >= 0 ? (l(e2[n2], t2[n2], r2, c2, g2, n2, p2), S2 = f(S2, i2)) : l(e2[n2], void 0, r2, c2, g2, n2, p2);
            }), S2.forEach(function(e3) {
              l(void 0, t2[e3], r2, c2, g2, e3, p2);
            });
          }
          p2.length = p2.length - 1;
        }
        else e2 !== t2 && ("number" === y2 && isNaN(e2) && isNaN(t2) || r2(new n(g2, e2, t2)));
      }
      function c(e2, t2, r2, n2) {
        return n2 = n2 || [], l(e2, t2, function(e3) {
          e3 && n2.push(e3);
        }, r2), n2.length ? n2 : void 0;
      }
      function s(e2, t2, r2) {
        if (r2.path && r2.path.length) {
          var n2, o2 = e2[t2], i2 = r2.path.length - 1;
          for (n2 = 0; n2 < i2; n2++) o2 = o2[r2.path[n2]];
          switch (r2.kind) {
            case "A":
              s(o2[r2.path[n2]], r2.index, r2.item);
              break;
            case "D":
              delete o2[r2.path[n2]];
              break;
            case "E":
            case "N":
              o2[r2.path[n2]] = r2.rhs;
          }
        } else switch (r2.kind) {
          case "A":
            s(e2[t2], r2.index, r2.item);
            break;
          case "D":
            e2 = f(e2, t2);
            break;
          case "E":
          case "N":
            e2[t2] = r2.rhs;
        }
        return e2;
      }
      function d(e2, t2, r2) {
        if (e2 && t2 && r2 && r2.kind) {
          for (var n2 = e2, o2 = -1, i2 = r2.path ? r2.path.length - 1 : 0; ++o2 < i2; ) "undefined" == typeof n2[r2.path[o2]] && (n2[r2.path[o2]] = "number" == typeof r2.path[o2] ? [] : {}), n2 = n2[r2.path[o2]];
          switch (r2.kind) {
            case "A":
              s(r2.path ? n2[r2.path[o2]] : n2, r2.index, r2.item);
              break;
            case "D":
              delete n2[r2.path[o2]];
              break;
            case "E":
            case "N":
              n2[r2.path[o2]] = r2.rhs;
          }
        }
      }
      function p(e2, t2, r2) {
        if (r2.path && r2.path.length) {
          var n2, o2 = e2[t2], i2 = r2.path.length - 1;
          for (n2 = 0; n2 < i2; n2++) o2 = o2[r2.path[n2]];
          switch (r2.kind) {
            case "A":
              p(o2[r2.path[n2]], r2.index, r2.item);
              break;
            case "D":
              o2[r2.path[n2]] = r2.lhs;
              break;
            case "E":
              o2[r2.path[n2]] = r2.lhs;
              break;
            case "N":
              delete o2[r2.path[n2]];
          }
        } else switch (r2.kind) {
          case "A":
            p(e2[t2], r2.index, r2.item);
            break;
          case "D":
            e2[t2] = r2.lhs;
            break;
          case "E":
            e2[t2] = r2.lhs;
            break;
          case "N":
            e2 = f(e2, t2);
        }
        return e2;
      }
      function g(e2, t2, r2) {
        if (e2 && t2 && r2 && r2.kind) {
          var n2, o2, i2 = e2;
          for (o2 = r2.path.length - 1, n2 = 0; n2 < o2; n2++) "undefined" == typeof i2[r2.path[n2]] && (i2[r2.path[n2]] = {}), i2 = i2[r2.path[n2]];
          switch (r2.kind) {
            case "A":
              p(i2[r2.path[n2]], r2.index, r2.item);
              break;
            case "D":
              i2[r2.path[n2]] = r2.lhs;
              break;
            case "E":
              i2[r2.path[n2]] = r2.lhs;
              break;
            case "N":
              delete i2[r2.path[n2]];
          }
        }
      }
      function h(e2, t2, r2) {
        if (e2 && t2) {
          var n2 = function(n3) {
            r2 && !r2(e2, t2, n3) || d(e2, t2, n3);
          };
          l(e2, t2, n2);
        }
      }
      function y(e2) {
        return "color: " + F[e2].color + "; font-weight: bold";
      }
      function v(e2) {
        var t2 = e2.kind, r2 = e2.path, n2 = e2.lhs, o2 = e2.rhs, i2 = e2.index, a2 = e2.item;
        switch (t2) {
          case "E":
            return [r2.join("."), n2, "→", o2];
          case "N":
            return [r2.join("."), o2];
          case "D":
            return [r2.join(".")];
          case "A":
            return [r2.join(".") + "[" + i2 + "]", a2];
          default:
            return [];
        }
      }
      function b(e2, t2, r2, n2) {
        var o2 = c(e2, t2);
        try {
          n2 ? r2.groupCollapsed("diff") : r2.group("diff");
        } catch (e3) {
          r2.log("diff");
        }
        o2 ? o2.forEach(function(e3) {
          var t3 = e3.kind, n3 = v(e3);
          r2.log.apply(r2, ["%c " + F[t3].text, y(t3)].concat(P(n3)));
        }) : r2.log("—— no diff ——");
        try {
          r2.groupEnd();
        } catch (e3) {
          r2.log("—— diff end —— ");
        }
      }
      function m(e2, t2, r2, n2) {
        switch ("undefined" == typeof e2 ? "undefined" : N(e2)) {
          case "object":
            return "function" == typeof e2[n2] ? e2[n2].apply(e2, P(r2)) : e2[n2];
          case "function":
            return e2(t2);
          default:
            return e2;
        }
      }
      function w(e2) {
        var t2 = e2.timestamp, r2 = e2.duration;
        return function(e3, n2, o2) {
          var i2 = ["action"];
          return i2.push("%c" + String(e3.type)), t2 && i2.push("%c@ " + n2), r2 && i2.push("%c(in " + o2.toFixed(2) + " ms)"), i2.join(" ");
        };
      }
      function x(e2, t2) {
        var r2 = t2.logger, n2 = t2.actionTransformer, o2 = t2.titleFormatter, i2 = void 0 === o2 ? w(t2) : o2, a2 = t2.collapsed, f2 = t2.colors, u2 = t2.level, l2 = t2.diff, c2 = "undefined" == typeof t2.titleFormatter;
        e2.forEach(function(o3, s2) {
          var d2 = o3.started, p2 = o3.startedTime, g2 = o3.action, h2 = o3.prevState, y2 = o3.error, v2 = o3.took, w2 = o3.nextState, x2 = e2[s2 + 1];
          x2 && (w2 = x2.prevState, v2 = x2.started - d2);
          var S2 = n2(g2), k2 = "function" == typeof a2 ? a2(function() {
            return w2;
          }, g2, o3) : a2, j2 = D(p2), E2 = f2.title ? "color: " + f2.title(S2) + ";" : "", A2 = ["color: gray; font-weight: lighter;"];
          A2.push(E2), t2.timestamp && A2.push("color: gray; font-weight: lighter;"), t2.duration && A2.push("color: gray; font-weight: lighter;");
          var O2 = i2(S2, j2, v2);
          try {
            k2 ? f2.title && c2 ? r2.groupCollapsed.apply(r2, ["%c " + O2].concat(A2)) : r2.groupCollapsed(O2) : f2.title && c2 ? r2.group.apply(r2, ["%c " + O2].concat(A2)) : r2.group(O2);
          } catch (e3) {
            r2.log(O2);
          }
          var N2 = m(u2, S2, [h2], "prevState"), P2 = m(u2, S2, [S2], "action"), C2 = m(u2, S2, [y2, h2], "error"), F2 = m(u2, S2, [w2], "nextState");
          if (N2) if (f2.prevState) {
            var L2 = "color: " + f2.prevState(h2) + "; font-weight: bold";
            r2[N2]("%c prev state", L2, h2);
          } else r2[N2]("prev state", h2);
          if (P2) if (f2.action) {
            var T2 = "color: " + f2.action(S2) + "; font-weight: bold";
            r2[P2]("%c action    ", T2, S2);
          } else r2[P2]("action    ", S2);
          if (y2 && C2) if (f2.error) {
            var M = "color: " + f2.error(y2, h2) + "; font-weight: bold;";
            r2[C2]("%c error     ", M, y2);
          } else r2[C2]("error     ", y2);
          if (F2) if (f2.nextState) {
            var _ = "color: " + f2.nextState(w2) + "; font-weight: bold";
            r2[F2]("%c next state", _, w2);
          } else r2[F2]("next state", w2);
          l2 && b(h2, w2, r2, k2);
          try {
            r2.groupEnd();
          } catch (e3) {
            r2.log("—— log end ——");
          }
        });
      }
      function S() {
        var e2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, t2 = Object.assign({}, L, e2), r2 = t2.logger, n2 = t2.stateTransformer, o2 = t2.errorTransformer, i2 = t2.predicate, a2 = t2.logErrors, f2 = t2.diffPredicate;
        if ("undefined" == typeof r2) return function() {
          return function(e3) {
            return function(t3) {
              return e3(t3);
            };
          };
        };
        if (e2.getState && e2.dispatch) return console.error("[redux-logger] redux-logger not installed. Make sure to pass logger instance as middleware:\n// Logger with default options\nimport { logger } from 'redux-logger'\nconst store = createStore(\n  reducer,\n  applyMiddleware(logger)\n)\n// Or you can create your own logger with custom options http://bit.ly/redux-logger-options\nimport createLogger from 'redux-logger'\nconst logger = createLogger({\n  // ...options\n});\nconst store = createStore(\n  reducer,\n  applyMiddleware(logger)\n)\n"), function() {
          return function(e3) {
            return function(t3) {
              return e3(t3);
            };
          };
        };
        var u2 = [];
        return function(e3) {
          var r3 = e3.getState;
          return function(e4) {
            return function(l2) {
              if ("function" == typeof i2 && !i2(r3, l2)) return e4(l2);
              var c2 = {};
              u2.push(c2), c2.started = O.now(), c2.startedTime = /* @__PURE__ */ new Date(), c2.prevState = n2(r3()), c2.action = l2;
              var s2 = void 0;
              if (a2) try {
                s2 = e4(l2);
              } catch (e5) {
                c2.error = o2(e5);
              }
              else s2 = e4(l2);
              c2.took = O.now() - c2.started, c2.nextState = n2(r3());
              var d2 = t2.diff && "function" == typeof f2 ? f2(r3, l2) : t2.diff;
              if (x(u2, Object.assign({}, t2, { diff: d2 })), u2.length = 0, c2.error) throw c2.error;
              return s2;
            };
          };
        };
      }
      var k, j, E = function(e2, t2) {
        return new Array(t2 + 1).join(e2);
      }, A = function(e2, t2) {
        return E("0", t2 - e2.toString().length) + e2;
      }, D = function(e2) {
        return A(e2.getHours(), 2) + ":" + A(e2.getMinutes(), 2) + ":" + A(e2.getSeconds(), 2) + "." + A(e2.getMilliseconds(), 3);
      }, O = "undefined" != typeof performance && null !== performance && "function" == typeof performance.now ? performance : Date, N = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e2) {
        return typeof e2;
      } : function(e2) {
        return e2 && "function" == typeof Symbol && e2.constructor === Symbol && e2 !== Symbol.prototype ? "symbol" : typeof e2;
      }, P = function(e2) {
        if (Array.isArray(e2)) {
          for (var t2 = 0, r2 = Array(e2.length); t2 < e2.length; t2++) r2[t2] = e2[t2];
          return r2;
        }
        return Array.from(e2);
      }, C = [];
      k = "object" === ("undefined" == typeof commonjsGlobal ? "undefined" : N(commonjsGlobal)) && commonjsGlobal ? commonjsGlobal : "undefined" != typeof window ? window : {}, j = k.DeepDiff, j && C.push(function() {
        "undefined" != typeof j && k.DeepDiff === c && (k.DeepDiff = j, j = void 0);
      }), t(n, r), t(o, r), t(i, r), t(a, r), Object.defineProperties(c, { diff: { value: c, enumerable: true }, observableDiff: { value: l, enumerable: true }, applyDiff: { value: h, enumerable: true }, applyChange: { value: d, enumerable: true }, revertChange: { value: g, enumerable: true }, isConflict: { value: function() {
        return "undefined" != typeof j;
      }, enumerable: true }, noConflict: { value: function() {
        return C && (C.forEach(function(e2) {
          e2();
        }), C = null), c;
      }, enumerable: true } });
      var F = { E: { color: "#2196F3", text: "CHANGED:" }, N: { color: "#4CAF50", text: "ADDED:" }, D: { color: "#F44336", text: "DELETED:" }, A: { color: "#2196F3", text: "ARRAY:" } }, L = { level: "log", logger: console, logErrors: true, collapsed: void 0, predicate: void 0, duration: false, timestamp: true, stateTransformer: function(e2) {
        return e2;
      }, actionTransformer: function(e2) {
        return e2;
      }, errorTransformer: function(e2) {
        return e2;
      }, colors: { title: function() {
        return "inherit";
      }, prevState: function() {
        return "#9E9E9E";
      }, action: function() {
        return "#03A9F4";
      }, nextState: function() {
        return "#4CAF50";
      }, error: function() {
        return "#F20404";
      } }, diff: false, diffPredicate: void 0, transformer: void 0 }, T = function() {
        var e2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, t2 = e2.dispatch, r2 = e2.getState;
        return "function" == typeof t2 || "function" == typeof r2 ? S()({ dispatch: t2, getState: r2 }) : void console.error("\n[redux-logger v3] BREAKING CHANGE\n[redux-logger v3] Since 3.0.0 redux-logger exports by default logger with default settings.\n[redux-logger v3] Change\n[redux-logger v3] import createLogger from 'redux-logger'\n[redux-logger v3] to\n[redux-logger v3] import { createLogger } from 'redux-logger'\n");
      };
      e.defaults = L, e.createLogger = S, e.logger = T, e.default = T, Object.defineProperty(e, "__esModule", { value: true });
    });
  })(reduxLogger$1, reduxLogger$1.exports);
  return reduxLogger$1.exports;
}
var reduxLoggerExports = requireReduxLogger();
const INCREMENT_COUNTER = "INCREMENT_COUNTER";
const DECREMENT_COUNTER = "DECREMENT_COUNTER";
function increment() {
  return {
    type: INCREMENT_COUNTER
  };
}
function decrement() {
  return {
    type: DECREMENT_COUNTER
  };
}
function incrementIfOdd() {
  return (dispatch, getState) => {
    const state = getState();
    const counter2 = state.counter;
    if (counter2 % 2 === 0) {
      return;
    }
    dispatch(increment());
  };
}
function incrementAsync(delay = 1e3) {
  return (dispatch) => {
    setTimeout(() => {
      dispatch(increment());
    }, delay);
  };
}
const counterActions = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  DECREMENT_COUNTER,
  INCREMENT_COUNTER,
  decrement,
  increment,
  incrementAsync,
  incrementIfOdd
}, Symbol.toStringTag, { value: "Module" }));
function counter(state = 0, action) {
  switch (action.type) {
    case INCREMENT_COUNTER:
      return state + 1;
    case DECREMENT_COUNTER:
      return state - 1;
    default:
      return state;
  }
}
function createRootReducer(history2) {
  return combineReducers({
    router: libExports.connectRouter(history2),
    counter
  });
}
const history$2 = createHashHistory();
const rootReducer$1 = createRootReducer(history$2);
const configureStore$2 = (initialState) => {
  const middleware2 = [];
  const enhancers = [];
  middleware2.push(thunk);
  const logger = reduxLoggerExports.createLogger({
    level: "info",
    collapsed: true
  });
  {
    middleware2.push(logger);
  }
  const router2 = libExports.routerMiddleware(history$2);
  middleware2.push(router2);
  const actionCreators = {
    ...counterActions,
    ...libExports.routerActions
  };
  const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ ? window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__({
    // Options: http://extension.remotedev.io/docs/API/Arguments.html
    actionCreators
  }) : compose;
  enhancers.push(applyMiddleware(...middleware2));
  const enhancer2 = composeEnhancers(...enhancers);
  const store2 = createStore(rootReducer$1, initialState, enhancer2);
  return store2;
};
const configureStoreDev = { configureStore: configureStore$2, history: history$2 };
const history$1 = createHashHistory();
const rootReducer = createRootReducer(history$1);
const router = libExports.routerMiddleware(history$1);
const enhancer = applyMiddleware(thunk, router);
function configureStore$1(initialState) {
  return createStore(rootReducer, initialState, enhancer);
}
const configureStoreProd = { configureStore: configureStore$1, history: history$1 };
const isProduction = typeof import.meta !== "undefined" && true;
const selectedConfigureStore = isProduction ? configureStoreProd : configureStoreDev;
const { configureStore } = selectedConfigureStore;
const { history } = selectedConfigureStore;
const store = configureStore();
const container = document.getElementById("root");
if (!container) {
  throw new Error("Root element not found");
}
reactDomExports.render(/* @__PURE__ */ jsxRuntimeExports.jsx(Root, { store, history }), container);
