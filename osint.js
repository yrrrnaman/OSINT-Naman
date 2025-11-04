(function() {
    const _ = document.createElement("link").relList;
    if (_ && _.supports && _.supports("modulepreload"))
        return;
    for (const p of document.querySelectorAll('link[rel="modulepreload"]'))
        o(p);
    new MutationObserver(p => {
        for (const b of p)
            if (b.type === "childList")
                for (const C of b.addedNodes)
                    C.tagName === "LINK" && C.rel === "modulepreload" && o(C)
    }
    ).observe(document, {
        childList: !0,
        subtree: !0
    });
    function A(p) {
        const b = {};
        return p.integrity && (b.integrity = p.integrity),
        p.referrerPolicy && (b.referrerPolicy = p.referrerPolicy),
        p.crossOrigin === "use-credentials" ? b.credentials = "include" : p.crossOrigin === "anonymous" ? b.credentials = "omit" : b.credentials = "same-origin",
        b
    }
    function o(p) {
        if (p.ep)
            return;
        p.ep = !0;
        const b = A(p);
        fetch(p.href, b)
    }
}
)();
function M0(f) {
    return f && f.__esModule && Object.prototype.hasOwnProperty.call(f, "default") ? f.default : f
}
var ff = {
    exports: {}
}
  , Au = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var b0;
function th() {
    if (b0)
        return Au;
    b0 = 1;
    var f = Symbol.for("react.transitional.element")
      , _ = Symbol.for("react.fragment");
    function A(o, p, b) {
        var C = null;
        if (b !== void 0 && (C = "" + b),
        p.key !== void 0 && (C = "" + p.key),
        "key"in p) {
            b = {};
            for (var L in p)
                L !== "key" && (b[L] = p[L])
        } else
            b = p;
        return p = b.ref,
        {
            $$typeof: f,
            type: o,
            key: C,
            ref: p !== void 0 ? p : null,
            props: b
        }
    }
    return Au.Fragment = _,
    Au.jsx = A,
    Au.jsxs = A,
    Au
}
var S0;
function eh() {
    return S0 || (S0 = 1,
    ff.exports = th()),
    ff.exports
}
var y = eh()
  , sf = {
    exports: {}
}
  , w = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var p0;
function ah() {
    if (p0)
        return w;
    p0 = 1;
    var f = Symbol.for("react.transitional.element")
      , _ = Symbol.for("react.portal")
      , A = Symbol.for("react.fragment")
      , o = Symbol.for("react.strict_mode")
      , p = Symbol.for("react.profiler")
      , b = Symbol.for("react.consumer")
      , C = Symbol.for("react.context")
      , L = Symbol.for("react.forward_ref")
      , E = Symbol.for("react.suspense")
      , r = Symbol.for("react.memo")
      , j = Symbol.for("react.lazy")
      , M = Symbol.for("react.activity")
      , Q = Symbol.iterator;
    function cl(m) {
        return m === null || typeof m != "object" ? null : (m = Q && m[Q] || m["@@iterator"],
        typeof m == "function" ? m : null)
    }
    var Sl = {
        isMounted: function() {
            return !1
        },
        enqueueForceUpdate: function() {},
        enqueueReplaceState: function() {},
        enqueueSetState: function() {}
    }
      , Bl = Object.assign
      , Jl = {};
    function Vl(m, D, U) {
        this.props = m,
        this.context = D,
        this.refs = Jl,
        this.updater = U || Sl
    }
    Vl.prototype.isReactComponent = {},
    Vl.prototype.setState = function(m, D) {
        if (typeof m != "object" && typeof m != "function" && m != null)
            throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, m, D, "setState")
    }
    ,
    Vl.prototype.forceUpdate = function(m) {
        this.updater.enqueueForceUpdate(this, m, "forceUpdate")
    }
    ;
    function Dt() {}
    Dt.prototype = Vl.prototype;
    function Rl(m, D, U) {
        this.props = m,
        this.context = D,
        this.refs = Jl,
        this.updater = U || Sl
    }
    var $l = Rl.prototype = new Dt;
    $l.constructor = Rl,
    Bl($l, Vl.prototype),
    $l.isPureReactComponent = !0;
    var mt = Array.isArray;
    function vl() {}
    var Z = {
        H: null,
        A: null,
        T: null,
        S: null
    }
      , ml = Object.prototype.hasOwnProperty;
    function fl(m, D, U) {
        var Y = U.ref;
        return {
            $$typeof: f,
            type: m,
            key: D,
            ref: Y !== void 0 ? Y : null,
            props: U
        }
    }
    function kl(m, D) {
        return fl(m.type, D, m.props)
    }
    function Ol(m) {
        return typeof m == "object" && m !== null && m.$$typeof === f
    }
    function Al(m) {
        var D = {
            "=": "=0",
            ":": "=2"
        };
        return "$" + m.replace(/[=:]/g, function(U) {
            return D[U]
        })
    }
    var xe = /\/+/g;
    function Ut(m, D) {
        return typeof m == "object" && m !== null && m.key != null ? Al("" + m.key) : D.toString(36)
    }
    function xt(m) {
        switch (m.status) {
        case "fulfilled":
            return m.value;
        case "rejected":
            throw m.reason;
        default:
            switch (typeof m.status == "string" ? m.then(vl, vl) : (m.status = "pending",
            m.then(function(D) {
                m.status === "pending" && (m.status = "fulfilled",
                m.value = D)
            }, function(D) {
                m.status === "pending" && (m.status = "rejected",
                m.reason = D)
            })),
            m.status) {
            case "fulfilled":
                return m.value;
            case "rejected":
                throw m.reason
            }
        }
        throw m
    }
    function N(m, D, U, Y, K) {
        var k = typeof m;
        (k === "undefined" || k === "boolean") && (m = null);
        var ul = !1;
        if (m === null)
            ul = !0;
        else
            switch (k) {
            case "bigint":
            case "string":
            case "number":
                ul = !0;
                break;
            case "object":
                switch (m.$$typeof) {
                case f:
                case _:
                    ul = !0;
                    break;
                case j:
                    return ul = m._init,
                    N(ul(m._payload), D, U, Y, K)
                }
            }
        if (ul)
            return K = K(m),
            ul = Y === "" ? "." + Ut(m, 0) : Y,
            mt(K) ? (U = "",
            ul != null && (U = ul.replace(xe, "$&/") + "/"),
            N(K, D, U, "", function(Da) {
                return Da
            })) : K != null && (Ol(K) && (K = kl(K, U + (K.key == null || m && m.key === K.key ? "" : ("" + K.key).replace(xe, "$&/") + "/") + ul)),
            D.push(K)),
            1;
        ul = 0;
        var wl = Y === "" ? "." : Y + ":";
        if (mt(m))
            for (var xl = 0; xl < m.length; xl++)
                Y = m[xl],
                k = wl + Ut(Y, xl),
                ul += N(Y, D, U, k, K);
        else if (xl = cl(m),
        typeof xl == "function")
            for (m = xl.call(m),
            xl = 0; !(Y = m.next()).done; )
                Y = Y.value,
                k = wl + Ut(Y, xl++),
                ul += N(Y, D, U, k, K);
        else if (k === "object") {
            if (typeof m.then == "function")
                return N(xt(m), D, U, Y, K);
            throw D = String(m),
            Error("Objects are not valid as a React child (found: " + (D === "[object Object]" ? "object with keys {" + Object.keys(m).join(", ") + "}" : D) + "). If you meant to render a collection of children, use an array instead.")
        }
        return ul
    }
    function R(m, D, U) {
        if (m == null)
            return m;
        var Y = []
          , K = 0;
        return N(m, Y, "", "", function(k) {
            return D.call(U, k, K++)
        }),
        Y
    }
    function V(m) {
        if (m._status === -1) {
            var D = m._result;
            D = D(),
            D.then(function(U) {
                (m._status === 0 || m._status === -1) && (m._status = 1,
                m._result = U)
            }, function(U) {
                (m._status === 0 || m._status === -1) && (m._status = 2,
                m._result = U)
            }),
            m._status === -1 && (m._status = 0,
            m._result = D)
        }
        if (m._status === 1)
            return m._result.default;
        throw m._result
    }
    var sl = typeof reportError == "function" ? reportError : function(m) {
        if (typeof window == "object" && typeof window.ErrorEvent == "function") {
            var D = new window.ErrorEvent("error",{
                bubbles: !0,
                cancelable: !0,
                message: typeof m == "object" && m !== null && typeof m.message == "string" ? String(m.message) : String(m),
                error: m
            });
            if (!window.dispatchEvent(D))
                return
        } else if (typeof process == "object" && typeof process.emit == "function") {
            process.emit("uncaughtException", m);
            return
        }
        console.error(m)
    }
      , hl = {
        map: R,
        forEach: function(m, D, U) {
            R(m, function() {
                D.apply(this, arguments)
            }, U)
        },
        count: function(m) {
            var D = 0;
            return R(m, function() {
                D++
            }),
            D
        },
        toArray: function(m) {
            return R(m, function(D) {
                return D
            }) || []
        },
        only: function(m) {
            if (!Ol(m))
                throw Error("React.Children.only expected to receive a single React element child.");
            return m
        }
    };
    return w.Activity = M,
    w.Children = hl,
    w.Component = Vl,
    w.Fragment = A,
    w.Profiler = p,
    w.PureComponent = Rl,
    w.StrictMode = o,
    w.Suspense = E,
    w.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Z,
    w.__COMPILER_RUNTIME = {
        __proto__: null,
        c: function(m) {
            return Z.H.useMemoCache(m)
        }
    },
    w.cache = function(m) {
        return function() {
            return m.apply(null, arguments)
        }
    }
    ,
    w.cacheSignal = function() {
        return null
    }
    ,
    w.cloneElement = function(m, D, U) {
        if (m == null)
            throw Error("The argument must be a React element, but you passed " + m + ".");
        var Y = Bl({}, m.props)
          , K = m.key;
        if (D != null)
            for (k in D.key !== void 0 && (K = "" + D.key),
            D)
                !ml.call(D, k) || k === "key" || k === "__self" || k === "__source" || k === "ref" && D.ref === void 0 || (Y[k] = D[k]);
        var k = arguments.length - 2;
        if (k === 1)
            Y.children = U;
        else if (1 < k) {
            for (var ul = Array(k), wl = 0; wl < k; wl++)
                ul[wl] = arguments[wl + 2];
            Y.children = ul
        }
        return fl(m.type, K, Y)
    }
    ,
    w.createContext = function(m) {
        return m = {
            $$typeof: C,
            _currentValue: m,
            _currentValue2: m,
            _threadCount: 0,
            Provider: null,
            Consumer: null
        },
        m.Provider = m,
        m.Consumer = {
            $$typeof: b,
            _context: m
        },
        m
    }
    ,
    w.createElement = function(m, D, U) {
        var Y, K = {}, k = null;
        if (D != null)
            for (Y in D.key !== void 0 && (k = "" + D.key),
            D)
                ml.call(D, Y) && Y !== "key" && Y !== "__self" && Y !== "__source" && (K[Y] = D[Y]);
        var ul = arguments.length - 2;
        if (ul === 1)
            K.children = U;
        else if (1 < ul) {
            for (var wl = Array(ul), xl = 0; xl < ul; xl++)
                wl[xl] = arguments[xl + 2];
            K.children = wl
        }
        if (m && m.defaultProps)
            for (Y in ul = m.defaultProps,
            ul)
                K[Y] === void 0 && (K[Y] = ul[Y]);
        return fl(m, k, K)
    }
    ,
    w.createRef = function() {
        return {
            current: null
        }
    }
    ,
    w.forwardRef = function(m) {
        return {
            $$typeof: L,
            render: m
        }
    }
    ,
    w.isValidElement = Ol,
    w.lazy = function(m) {
        return {
            $$typeof: j,
            _payload: {
                _status: -1,
                _result: m
            },
            _init: V
        }
    }
    ,
    w.memo = function(m, D) {
        return {
            $$typeof: r,
            type: m,
            compare: D === void 0 ? null : D
        }
    }
    ,
    w.startTransition = function(m) {
        var D = Z.T
          , U = {};
        Z.T = U;
        try {
            var Y = m()
              , K = Z.S;
            K !== null && K(U, Y),
            typeof Y == "object" && Y !== null && typeof Y.then == "function" && Y.then(vl, sl)
        } catch (k) {
            sl(k)
        } finally {
            D !== null && U.types !== null && (D.types = U.types),
            Z.T = D
        }
    }
    ,
    w.unstable_useCacheRefresh = function() {
        return Z.H.useCacheRefresh()
    }
    ,
    w.use = function(m) {
        return Z.H.use(m)
    }
    ,
    w.useActionState = function(m, D, U) {
        return Z.H.useActionState(m, D, U)
    }
    ,
    w.useCallback = function(m, D) {
        return Z.H.useCallback(m, D)
    }
    ,
    w.useContext = function(m) {
        return Z.H.useContext(m)
    }
    ,
    w.useDebugValue = function() {}
    ,
    w.useDeferredValue = function(m, D) {
        return Z.H.useDeferredValue(m, D)
    }
    ,
    w.useEffect = function(m, D) {
        return Z.H.useEffect(m, D)
    }
    ,
    w.useEffectEvent = function(m) {
        return Z.H.useEffectEvent(m)
    }
    ,
    w.useId = function() {
        return Z.H.useId()
    }
    ,
    w.useImperativeHandle = function(m, D, U) {
        return Z.H.useImperativeHandle(m, D, U)
    }
    ,
    w.useInsertionEffect = function(m, D) {
        return Z.H.useInsertionEffect(m, D)
    }
    ,
    w.useLayoutEffect = function(m, D) {
        return Z.H.useLayoutEffect(m, D)
    }
    ,
    w.useMemo = function(m, D) {
        return Z.H.useMemo(m, D)
    }
    ,
    w.useOptimistic = function(m, D) {
        return Z.H.useOptimistic(m, D)
    }
    ,
    w.useReducer = function(m, D, U) {
        return Z.H.useReducer(m, D, U)
    }
    ,
    w.useRef = function(m) {
        return Z.H.useRef(m)
    }
    ,
    w.useState = function(m) {
        return Z.H.useState(m)
    }
    ,
    w.useSyncExternalStore = function(m, D, U) {
        return Z.H.useSyncExternalStore(m, D, U)
    }
    ,
    w.useTransition = function() {
        return Z.H.useTransition()
    }
    ,
    w.version = "19.2.0",
    w
}
var A0;
function yf() {
    return A0 || (A0 = 1,
    sf.exports = ah()),
    sf.exports
}
var Ll = yf();
const uh = M0(Ll);
var of = {
    exports: {}
}
  , Tu = {}
  , rf = {
    exports: {}
}
  , df = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var T0;
function nh() {
    return T0 || (T0 = 1,
    (function(f) {
        function _(N, R) {
            var V = N.length;
            N.push(R);
            l: for (; 0 < V; ) {
                var sl = V - 1 >>> 1
                  , hl = N[sl];
                if (0 < p(hl, R))
                    N[sl] = R,
                    N[V] = hl,
                    V = sl;
                else
                    break l
            }
        }
        function A(N) {
            return N.length === 0 ? null : N[0]
        }
        function o(N) {
            if (N.length === 0)
                return null;
            var R = N[0]
              , V = N.pop();
            if (V !== R) {
                N[0] = V;
                l: for (var sl = 0, hl = N.length, m = hl >>> 1; sl < m; ) {
                    var D = 2 * (sl + 1) - 1
                      , U = N[D]
                      , Y = D + 1
                      , K = N[Y];
                    if (0 > p(U, V))
                        Y < hl && 0 > p(K, U) ? (N[sl] = K,
                        N[Y] = V,
                        sl = Y) : (N[sl] = U,
                        N[D] = V,
                        sl = D);
                    else if (Y < hl && 0 > p(K, V))
                        N[sl] = K,
                        N[Y] = V,
                        sl = Y;
                    else
                        break l
                }
            }
            return R
        }
        function p(N, R) {
            var V = N.sortIndex - R.sortIndex;
            return V !== 0 ? V : N.id - R.id
        }
        if (f.unstable_now = void 0,
        typeof performance == "object" && typeof performance.now == "function") {
            var b = performance;
            f.unstable_now = function() {
                return b.now()
            }
        } else {
            var C = Date
              , L = C.now();
            f.unstable_now = function() {
                return C.now() - L
            }
        }
        var E = []
          , r = []
          , j = 1
          , M = null
          , Q = 3
          , cl = !1
          , Sl = !1
          , Bl = !1
          , Jl = !1
          , Vl = typeof setTimeout == "function" ? setTimeout : null
          , Dt = typeof clearTimeout == "function" ? clearTimeout : null
          , Rl = typeof setImmediate < "u" ? setImmediate : null;
        function $l(N) {
            for (var R = A(r); R !== null; ) {
                if (R.callback === null)
                    o(r);
                else if (R.startTime <= N)
                    o(r),
                    R.sortIndex = R.expirationTime,
                    _(E, R);
                else
                    break;
                R = A(r)
            }
        }
        function mt(N) {
            if (Bl = !1,
            $l(N),
            !Sl)
                if (A(E) !== null)
                    Sl = !0,
                    vl || (vl = !0,
                    Al());
                else {
                    var R = A(r);
                    R !== null && xt(mt, R.startTime - N)
                }
        }
        var vl = !1
          , Z = -1
          , ml = 5
          , fl = -1;
        function kl() {
            return Jl ? !0 : !(f.unstable_now() - fl < ml)
        }
        function Ol() {
            if (Jl = !1,
            vl) {
                var N = f.unstable_now();
                fl = N;
                var R = !0;
                try {
                    l: {
                        Sl = !1,
                        Bl && (Bl = !1,
                        Dt(Z),
                        Z = -1),
                        cl = !0;
                        var V = Q;
                        try {
                            t: {
                                for ($l(N),
                                M = A(E); M !== null && !(M.expirationTime > N && kl()); ) {
                                    var sl = M.callback;
                                    if (typeof sl == "function") {
                                        M.callback = null,
                                        Q = M.priorityLevel;
                                        var hl = sl(M.expirationTime <= N);
                                        if (N = f.unstable_now(),
                                        typeof hl == "function") {
                                            M.callback = hl,
                                            $l(N),
                                            R = !0;
                                            break t
                                        }
                                        M === A(E) && o(E),
                                        $l(N)
                                    } else
                                        o(E);
                                    M = A(E)
                                }
                                if (M !== null)
                                    R = !0;
                                else {
                                    var m = A(r);
                                    m !== null && xt(mt, m.startTime - N),
                                    R = !1
                                }
                            }
                            break l
                        } finally {
                            M = null,
                            Q = V,
                            cl = !1
                        }
                        R = void 0
                    }
                } finally {
                    R ? Al() : vl = !1
                }
            }
        }
        var Al;
        if (typeof Rl == "function")
            Al = function() {
                Rl(Ol)
            }
            ;
        else if (typeof MessageChannel < "u") {
            var xe = new MessageChannel
              , Ut = xe.port2;
            xe.port1.onmessage = Ol,
            Al = function() {
                Ut.postMessage(null)
            }
        } else
            Al = function() {
                Vl(Ol, 0)
            }
            ;
        function xt(N, R) {
            Z = Vl(function() {
                N(f.unstable_now())
            }, R)
        }
        f.unstable_IdlePriority = 5,
        f.unstable_ImmediatePriority = 1,
        f.unstable_LowPriority = 4,
        f.unstable_NormalPriority = 3,
        f.unstable_Profiling = null,
        f.unstable_UserBlockingPriority = 2,
        f.unstable_cancelCallback = function(N) {
            N.callback = null
        }
        ,
        f.unstable_forceFrameRate = function(N) {
            0 > N || 125 < N ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : ml = 0 < N ? Math.floor(1e3 / N) : 5
        }
        ,
        f.unstable_getCurrentPriorityLevel = function() {
            return Q
        }
        ,
        f.unstable_next = function(N) {
            switch (Q) {
            case 1:
            case 2:
            case 3:
                var R = 3;
                break;
            default:
                R = Q
            }
            var V = Q;
            Q = R;
            try {
                return N()
            } finally {
                Q = V
            }
        }
        ,
        f.unstable_requestPaint = function() {
            Jl = !0
        }
        ,
        f.unstable_runWithPriority = function(N, R) {
            switch (N) {
            case 1:
            case 2:
            case 3:
            case 4:
            case 5:
                break;
            default:
                N = 3
            }
            var V = Q;
            Q = N;
            try {
                return R()
            } finally {
                Q = V
            }
        }
        ,
        f.unstable_scheduleCallback = function(N, R, V) {
            var sl = f.unstable_now();
            switch (typeof V == "object" && V !== null ? (V = V.delay,
            V = typeof V == "number" && 0 < V ? sl + V : sl) : V = sl,
            N) {
            case 1:
                var hl = -1;
                break;
            case 2:
                hl = 250;
                break;
            case 5:
                hl = 1073741823;
                break;
            case 4:
                hl = 1e4;
                break;
            default:
                hl = 5e3
            }
            return hl = V + hl,
            N = {
                id: j++,
                callback: R,
                priorityLevel: N,
                startTime: V,
                expirationTime: hl,
                sortIndex: -1
            },
            V > sl ? (N.sortIndex = V,
            _(r, N),
            A(E) === null && N === A(r) && (Bl ? (Dt(Z),
            Z = -1) : Bl = !0,
            xt(mt, V - sl))) : (N.sortIndex = hl,
            _(E, N),
            Sl || cl || (Sl = !0,
            vl || (vl = !0,
            Al()))),
            N
        }
        ,
        f.unstable_shouldYield = kl,
        f.unstable_wrapCallback = function(N) {
            var R = Q;
            return function() {
                var V = Q;
                Q = R;
                try {
                    return N.apply(this, arguments)
                } finally {
                    Q = V
                }
            }
        }
    }
    )(df)),
    df
}
var E0;
function ih() {
    return E0 || (E0 = 1,
    rf.exports = nh()),
    rf.exports
}
var mf = {
    exports: {}
}
  , Zl = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var x0;
function ch() {
    if (x0)
        return Zl;
    x0 = 1;
    var f = yf();
    function _(E) {
        var r = "https://react.dev/errors/" + E;
        if (1 < arguments.length) {
            r += "?args[]=" + encodeURIComponent(arguments[1]);
            for (var j = 2; j < arguments.length; j++)
                r += "&args[]=" + encodeURIComponent(arguments[j])
        }
        return "Minified React error #" + E + "; visit " + r + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }
    function A() {}
    var o = {
        d: {
            f: A,
            r: function() {
                throw Error(_(522))
            },
            D: A,
            C: A,
            L: A,
            m: A,
            X: A,
            S: A,
            M: A
        },
        p: 0,
        findDOMNode: null
    }
      , p = Symbol.for("react.portal");
    function b(E, r, j) {
        var M = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
        return {
            $$typeof: p,
            key: M == null ? null : "" + M,
            children: E,
            containerInfo: r,
            implementation: j
        }
    }
    var C = f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function L(E, r) {
        if (E === "font")
            return "";
        if (typeof r == "string")
            return r === "use-credentials" ? r : ""
    }
    return Zl.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o,
    Zl.createPortal = function(E, r) {
        var j = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
        if (!r || r.nodeType !== 1 && r.nodeType !== 9 && r.nodeType !== 11)
            throw Error(_(299));
        return b(E, r, null, j)
    }
    ,
    Zl.flushSync = function(E) {
        var r = C.T
          , j = o.p;
        try {
            if (C.T = null,
            o.p = 2,
            E)
                return E()
        } finally {
            C.T = r,
            o.p = j,
            o.d.f()
        }
    }
    ,
    Zl.preconnect = function(E, r) {
        typeof E == "string" && (r ? (r = r.crossOrigin,
        r = typeof r == "string" ? r === "use-credentials" ? r : "" : void 0) : r = null,
        o.d.C(E, r))
    }
    ,
    Zl.prefetchDNS = function(E) {
        typeof E == "string" && o.d.D(E)
    }
    ,
    Zl.preinit = function(E, r) {
        if (typeof E == "string" && r && typeof r.as == "string") {
            var j = r.as
              , M = L(j, r.crossOrigin)
              , Q = typeof r.integrity == "string" ? r.integrity : void 0
              , cl = typeof r.fetchPriority == "string" ? r.fetchPriority : void 0;
            j === "style" ? o.d.S(E, typeof r.precedence == "string" ? r.precedence : void 0, {
                crossOrigin: M,
                integrity: Q,
                fetchPriority: cl
            }) : j === "script" && o.d.X(E, {
                crossOrigin: M,
                integrity: Q,
                fetchPriority: cl,
                nonce: typeof r.nonce == "string" ? r.nonce : void 0
            })
        }
    }
    ,
    Zl.preinitModule = function(E, r) {
        if (typeof E == "string")
            if (typeof r == "object" && r !== null) {
                if (r.as == null || r.as === "script") {
                    var j = L(r.as, r.crossOrigin);
                    o.d.M(E, {
                        crossOrigin: j,
                        integrity: typeof r.integrity == "string" ? r.integrity : void 0,
                        nonce: typeof r.nonce == "string" ? r.nonce : void 0
                    })
                }
            } else
                r == null && o.d.M(E)
    }
    ,
    Zl.preload = function(E, r) {
        if (typeof E == "string" && typeof r == "object" && r !== null && typeof r.as == "string") {
            var j = r.as
              , M = L(j, r.crossOrigin);
            o.d.L(E, j, {
                crossOrigin: M,
                integrity: typeof r.integrity == "string" ? r.integrity : void 0,
                nonce: typeof r.nonce == "string" ? r.nonce : void 0,
                type: typeof r.type == "string" ? r.type : void 0,
                fetchPriority: typeof r.fetchPriority == "string" ? r.fetchPriority : void 0,
                referrerPolicy: typeof r.referrerPolicy == "string" ? r.referrerPolicy : void 0,
                imageSrcSet: typeof r.imageSrcSet == "string" ? r.imageSrcSet : void 0,
                imageSizes: typeof r.imageSizes == "string" ? r.imageSizes : void 0,
                media: typeof r.media == "string" ? r.media : void 0
            })
        }
    }
    ,
    Zl.preloadModule = function(E, r) {
        if (typeof E == "string")
            if (r) {
                var j = L(r.as, r.crossOrigin);
                o.d.m(E, {
                    as: typeof r.as == "string" && r.as !== "script" ? r.as : void 0,
                    crossOrigin: j,
                    integrity: typeof r.integrity == "string" ? r.integrity : void 0
                })
            } else
                o.d.m(E)
    }
    ,
    Zl.requestFormReset = function(E) {
        o.d.r(E)
    }
    ,
    Zl.unstable_batchedUpdates = function(E, r) {
        return E(r)
    }
    ,
    Zl.useFormState = function(E, r, j) {
        return C.H.useFormState(E, r, j)
    }
    ,
    Zl.useFormStatus = function() {
        return C.H.useHostTransitionStatus()
    }
    ,
    Zl.version = "19.2.0",
    Zl
}
var N0;
function fh() {
    if (N0)
        return mf.exports;
    N0 = 1;
    function f() {
        if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
            try {
                __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(f)
            } catch (_) {
                console.error(_)
            }
    }
    return f(),
    mf.exports = ch(),
    mf.exports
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
var z0;
function sh() {
    if (z0)
        return Tu;
    z0 = 1;
    var f = ih()
      , _ = yf()
      , A = fh();
    function o(l) {
        var t = "https://react.dev/errors/" + l;
        if (1 < arguments.length) {
            t += "?args[]=" + encodeURIComponent(arguments[1]);
            for (var e = 2; e < arguments.length; e++)
                t += "&args[]=" + encodeURIComponent(arguments[e])
        }
        return "Minified React error #" + l + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }
    function p(l) {
        return !(!l || l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11)
    }
    function b(l) {
        var t = l
          , e = l;
        if (l.alternate)
            for (; t.return; )
                t = t.return;
        else {
            l = t;
            do
                t = l,
                (t.flags & 4098) !== 0 && (e = t.return),
                l = t.return;
            while (l)
        }
        return t.tag === 3 ? e : null
    }
    function C(l) {
        if (l.tag === 13) {
            var t = l.memoizedState;
            if (t === null && (l = l.alternate,
            l !== null && (t = l.memoizedState)),
            t !== null)
                return t.dehydrated
        }
        return null
    }
    function L(l) {
        if (l.tag === 31) {
            var t = l.memoizedState;
            if (t === null && (l = l.alternate,
            l !== null && (t = l.memoizedState)),
            t !== null)
                return t.dehydrated
        }
        return null
    }
    function E(l) {
        if (b(l) !== l)
            throw Error(o(188))
    }
    function r(l) {
        var t = l.alternate;
        if (!t) {
            if (t = b(l),
            t === null)
                throw Error(o(188));
            return t !== l ? null : l
        }
        for (var e = l, a = t; ; ) {
            var u = e.return;
            if (u === null)
                break;
            var n = u.alternate;
            if (n === null) {
                if (a = u.return,
                a !== null) {
                    e = a;
                    continue
                }
                break
            }
            if (u.child === n.child) {
                for (n = u.child; n; ) {
                    if (n === e)
                        return E(u),
                        l;
                    if (n === a)
                        return E(u),
                        t;
                    n = n.sibling
                }
                throw Error(o(188))
            }
            if (e.return !== a.return)
                e = u,
                a = n;
            else {
                for (var i = !1, c = u.child; c; ) {
                    if (c === e) {
                        i = !0,
                        e = u,
                        a = n;
                        break
                    }
                    if (c === a) {
                        i = !0,
                        a = u,
                        e = n;
                        break
                    }
                    c = c.sibling
                }
                if (!i) {
                    for (c = n.child; c; ) {
                        if (c === e) {
                            i = !0,
                            e = n,
                            a = u;
                            break
                        }
                        if (c === a) {
                            i = !0,
                            a = n,
                            e = u;
                            break
                        }
                        c = c.sibling
                    }
                    if (!i)
                        throw Error(o(189))
                }
            }
            if (e.alternate !== a)
                throw Error(o(190))
        }
        if (e.tag !== 3)
            throw Error(o(188));
        return e.stateNode.current === e ? l : t
    }
    function j(l) {
        var t = l.tag;
        if (t === 5 || t === 26 || t === 27 || t === 6)
            return l;
        for (l = l.child; l !== null; ) {
            if (t = j(l),
            t !== null)
                return t;
            l = l.sibling
        }
        return null
    }
    var M = Object.assign
      , Q = Symbol.for("react.element")
      , cl = Symbol.for("react.transitional.element")
      , Sl = Symbol.for("react.portal")
      , Bl = Symbol.for("react.fragment")
      , Jl = Symbol.for("react.strict_mode")
      , Vl = Symbol.for("react.profiler")
      , Dt = Symbol.for("react.consumer")
      , Rl = Symbol.for("react.context")
      , $l = Symbol.for("react.forward_ref")
      , mt = Symbol.for("react.suspense")
      , vl = Symbol.for("react.suspense_list")
      , Z = Symbol.for("react.memo")
      , ml = Symbol.for("react.lazy")
      , fl = Symbol.for("react.activity")
      , kl = Symbol.for("react.memo_cache_sentinel")
      , Ol = Symbol.iterator;
    function Al(l) {
        return l === null || typeof l != "object" ? null : (l = Ol && l[Ol] || l["@@iterator"],
        typeof l == "function" ? l : null)
    }
    var xe = Symbol.for("react.client.reference");
    function Ut(l) {
        if (l == null)
            return null;
        if (typeof l == "function")
            return l.$$typeof === xe ? null : l.displayName || l.name || null;
        if (typeof l == "string")
            return l;
        switch (l) {
        case Bl:
            return "Fragment";
        case Vl:
            return "Profiler";
        case Jl:
            return "StrictMode";
        case mt:
            return "Suspense";
        case vl:
            return "SuspenseList";
        case fl:
            return "Activity"
        }
        if (typeof l == "object")
            switch (l.$$typeof) {
            case Sl:
                return "Portal";
            case Rl:
                return l.displayName || "Context";
            case Dt:
                return (l._context.displayName || "Context") + ".Consumer";
            case $l:
                var t = l.render;
                return l = l.displayName,
                l || (l = t.displayName || t.name || "",
                l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef"),
                l;
            case Z:
                return t = l.displayName || null,
                t !== null ? t : Ut(l.type) || "Memo";
            case ml:
                t = l._payload,
                l = l._init;
                try {
                    return Ut(l(t))
                } catch {}
            }
        return null
    }
    var xt = Array.isArray
      , N = _.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE
      , R = A.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE
      , V = {
        pending: !1,
        data: null,
        method: null,
        action: null
    }
      , sl = []
      , hl = -1;
    function m(l) {
        return {
            current: l
        }
    }
    function D(l) {
        0 > hl || (l.current = sl[hl],
        sl[hl] = null,
        hl--)
    }
    function U(l, t) {
        hl++,
        sl[hl] = l.current,
        l.current = t
    }
    var Y = m(null)
      , K = m(null)
      , k = m(null)
      , ul = m(null);
    function wl(l, t) {
        switch (U(k, t),
        U(K, l),
        U(Y, null),
        t.nodeType) {
        case 9:
        case 11:
            l = (l = t.documentElement) && (l = l.namespaceURI) ? Xr(l) : 0;
            break;
        default:
            if (l = t.tagName,
            t = t.namespaceURI)
                t = Xr(t),
                l = Qr(t, l);
            else
                switch (l) {
                case "svg":
                    l = 1;
                    break;
                case "math":
                    l = 2;
                    break;
                default:
                    l = 0
                }
        }
        D(Y),
        U(Y, l)
    }
    function xl() {
        D(Y),
        D(K),
        D(k)
    }
    function Da(l) {
        l.memoizedState !== null && U(ul, l);
        var t = Y.current
          , e = Qr(t, l.type);
        t !== e && (U(K, l),
        U(Y, e))
    }
    function xu(l) {
        K.current === l && (D(Y),
        D(K)),
        ul.current === l && (D(ul),
        gu._currentValue = V)
    }
    var Vn, vf;
    function Ne(l) {
        if (Vn === void 0)
            try {
                throw Error()
            } catch (e) {
                var t = e.stack.trim().match(/\n( *(at )?)/);
                Vn = t && t[1] || "",
                vf = -1 < e.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : ""
            }
        return `
` + Vn + l + vf
    }
    var Zn = !1;
    function wn(l, t) {
        if (!l || Zn)
            return "";
        Zn = !0;
        var e = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
            var a = {
                DetermineComponentFrameRoot: function() {
                    try {
                        if (t) {
                            var O = function() {
                                throw Error()
                            };
                            if (Object.defineProperty(O.prototype, "props", {
                                set: function() {
                                    throw Error()
                                }
                            }),
                            typeof Reflect == "object" && Reflect.construct) {
                                try {
                                    Reflect.construct(O, [])
                                } catch (T) {
                                    var S = T
                                }
                                Reflect.construct(l, [], O)
                            } else {
                                try {
                                    O.call()
                                } catch (T) {
                                    S = T
                                }
                                l.call(O.prototype)
                            }
                        } else {
                            try {
                                throw Error()
                            } catch (T) {
                                S = T
                            }
                            (O = l()) && typeof O.catch == "function" && O.catch(function() {})
                        }
                    } catch (T) {
                        if (T && S && typeof T.stack == "string")
                            return [T.stack, S.stack]
                    }
                    return [null, null]
                }
            };
            a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
            var u = Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot, "name");
            u && u.configurable && Object.defineProperty(a.DetermineComponentFrameRoot, "name", {
                value: "DetermineComponentFrameRoot"
            });
            var n = a.DetermineComponentFrameRoot()
              , i = n[0]
              , c = n[1];
            if (i && c) {
                var s = i.split(`
`)
                  , g = c.split(`
`);
                for (u = a = 0; a < s.length && !s[a].includes("DetermineComponentFrameRoot"); )
                    a++;
                for (; u < g.length && !g[u].includes("DetermineComponentFrameRoot"); )
                    u++;
                if (a === s.length || u === g.length)
                    for (a = s.length - 1,
                    u = g.length - 1; 1 <= a && 0 <= u && s[a] !== g[u]; )
                        u--;
                for (; 1 <= a && 0 <= u; a--,
                u--)
                    if (s[a] !== g[u]) {
                        if (a !== 1 || u !== 1)
                            do
                                if (a--,
                                u--,
                                0 > u || s[a] !== g[u]) {
                                    var x = `
` + s[a].replace(" at new ", " at ");
                                    return l.displayName && x.includes("<anonymous>") && (x = x.replace("<anonymous>", l.displayName)),
                                    x
                                }
                            while (1 <= a && 0 <= u);
                        break
                    }
            }
        } finally {
            Zn = !1,
            Error.prepareStackTrace = e
        }
        return (e = l ? l.displayName || l.name : "") ? Ne(e) : ""
    }
    function C0(l, t) {
        switch (l.tag) {
        case 26:
        case 27:
        case 5:
            return Ne(l.type);
        case 16:
            return Ne("Lazy");
        case 13:
            return l.child !== t && t !== null ? Ne("Suspense Fallback") : Ne("Suspense");
        case 19:
            return Ne("SuspenseList");
        case 0:
        case 15:
            return wn(l.type, !1);
        case 11:
            return wn(l.type.render, !1);
        case 1:
            return wn(l.type, !0);
        case 31:
            return Ne("Activity");
        default:
            return ""
        }
    }
    function gf(l) {
        try {
            var t = ""
              , e = null;
            do
                t += C0(l, e),
                e = l,
                l = l.return;
            while (l);
            return t
        } catch (a) {
            return `
Error generating stack: ` + a.message + `
` + a.stack
        }
    }
    var Kn = Object.prototype.hasOwnProperty
      , Jn = f.unstable_scheduleCallback
      , $n = f.unstable_cancelCallback
      , R0 = f.unstable_shouldYield
      , U0 = f.unstable_requestPaint
      , at = f.unstable_now
      , H0 = f.unstable_getCurrentPriorityLevel
      , bf = f.unstable_ImmediatePriority
      , Sf = f.unstable_UserBlockingPriority
      , Nu = f.unstable_NormalPriority
      , L0 = f.unstable_LowPriority
      , pf = f.unstable_IdlePriority
      , B0 = f.log
      , Y0 = f.unstable_setDisableYieldValue
      , Ma = null
      , ut = null;
    function Pt(l) {
        if (typeof B0 == "function" && Y0(l),
        ut && typeof ut.setStrictMode == "function")
            try {
                ut.setStrictMode(Ma, l)
            } catch {}
    }
    var nt = Math.clz32 ? Math.clz32 : X0
      , q0 = Math.log
      , G0 = Math.LN2;
    function X0(l) {
        return l >>>= 0,
        l === 0 ? 32 : 31 - (q0(l) / G0 | 0) | 0
    }
    var zu = 256
      , Ou = 262144
      , Du = 4194304;
    function ze(l) {
        var t = l & 42;
        if (t !== 0)
            return t;
        switch (l & -l) {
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
            return l & 261888;
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
            return l & 3932160;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
            return l & 62914560;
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
            return l
        }
    }
    function Mu(l, t, e) {
        var a = l.pendingLanes;
        if (a === 0)
            return 0;
        var u = 0
          , n = l.suspendedLanes
          , i = l.pingedLanes;
        l = l.warmLanes;
        var c = a & 134217727;
        return c !== 0 ? (a = c & ~n,
        a !== 0 ? u = ze(a) : (i &= c,
        i !== 0 ? u = ze(i) : e || (e = c & ~l,
        e !== 0 && (u = ze(e))))) : (c = a & ~n,
        c !== 0 ? u = ze(c) : i !== 0 ? u = ze(i) : e || (e = a & ~l,
        e !== 0 && (u = ze(e)))),
        u === 0 ? 0 : t !== 0 && t !== u && (t & n) === 0 && (n = u & -u,
        e = t & -t,
        n >= e || n === 32 && (e & 4194048) !== 0) ? t : u
    }
    function _a(l, t) {
        return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) === 0
    }
    function Q0(l, t) {
        switch (l) {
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
            return -1
        }
    }
    function Af() {
        var l = Du;
        return Du <<= 1,
        (Du & 62914560) === 0 && (Du = 4194304),
        l
    }
    function kn(l) {
        for (var t = [], e = 0; 31 > e; e++)
            t.push(l);
        return t
    }
    function ja(l, t) {
        l.pendingLanes |= t,
        t !== 268435456 && (l.suspendedLanes = 0,
        l.pingedLanes = 0,
        l.warmLanes = 0)
    }
    function V0(l, t, e, a, u, n) {
        var i = l.pendingLanes;
        l.pendingLanes = e,
        l.suspendedLanes = 0,
        l.pingedLanes = 0,
        l.warmLanes = 0,
        l.expiredLanes &= e,
        l.entangledLanes &= e,
        l.errorRecoveryDisabledLanes &= e,
        l.shellSuspendCounter = 0;
        var c = l.entanglements
          , s = l.expirationTimes
          , g = l.hiddenUpdates;
        for (e = i & ~e; 0 < e; ) {
            var x = 31 - nt(e)
              , O = 1 << x;
            c[x] = 0,
            s[x] = -1;
            var S = g[x];
            if (S !== null)
                for (g[x] = null,
                x = 0; x < S.length; x++) {
                    var T = S[x];
                    T !== null && (T.lane &= -536870913)
                }
            e &= ~O
        }
        a !== 0 && Tf(l, a, 0),
        n !== 0 && u === 0 && l.tag !== 0 && (l.suspendedLanes |= n & ~(i & ~t))
    }
    function Tf(l, t, e) {
        l.pendingLanes |= t,
        l.suspendedLanes &= ~t;
        var a = 31 - nt(t);
        l.entangledLanes |= t,
        l.entanglements[a] = l.entanglements[a] | 1073741824 | e & 261930
    }
    function Ef(l, t) {
        var e = l.entangledLanes |= t;
        for (l = l.entanglements; e; ) {
            var a = 31 - nt(e)
              , u = 1 << a;
            u & t | l[a] & t && (l[a] |= t),
            e &= ~u
        }
    }
    function xf(l, t) {
        var e = t & -t;
        return e = (e & 42) !== 0 ? 1 : Fn(e),
        (e & (l.suspendedLanes | t)) !== 0 ? 0 : e
    }
    function Fn(l) {
        switch (l) {
        case 2:
            l = 1;
            break;
        case 8:
            l = 4;
            break;
        case 32:
            l = 16;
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
            l = 128;
            break;
        case 268435456:
            l = 134217728;
            break;
        default:
            l = 0
        }
        return l
    }
    function Wn(l) {
        return l &= -l,
        2 < l ? 8 < l ? (l & 134217727) !== 0 ? 32 : 268435456 : 8 : 2
    }
    function Nf() {
        var l = R.p;
        return l !== 0 ? l : (l = window.event,
        l === void 0 ? 32 : r0(l.type))
    }
    function zf(l, t) {
        var e = R.p;
        try {
            return R.p = l,
            t()
        } finally {
            R.p = e
        }
    }
    var le = Math.random().toString(36).slice(2)
      , Yl = "__reactFiber$" + le
      , Fl = "__reactProps$" + le
      , Ze = "__reactContainer$" + le
      , In = "__reactEvents$" + le
      , Z0 = "__reactListeners$" + le
      , w0 = "__reactHandles$" + le
      , Of = "__reactResources$" + le
      , Ca = "__reactMarker$" + le;
    function Pn(l) {
        delete l[Yl],
        delete l[Fl],
        delete l[In],
        delete l[Z0],
        delete l[w0]
    }
    function we(l) {
        var t = l[Yl];
        if (t)
            return t;
        for (var e = l.parentNode; e; ) {
            if (t = e[Ze] || e[Yl]) {
                if (e = t.alternate,
                t.child !== null || e !== null && e.child !== null)
                    for (l = kr(l); l !== null; ) {
                        if (e = l[Yl])
                            return e;
                        l = kr(l)
                    }
                return t
            }
            l = e,
            e = l.parentNode
        }
        return null
    }
    function Ke(l) {
        if (l = l[Yl] || l[Ze]) {
            var t = l.tag;
            if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
                return l
        }
        return null
    }
    function Ra(l) {
        var t = l.tag;
        if (t === 5 || t === 26 || t === 27 || t === 6)
            return l.stateNode;
        throw Error(o(33))
    }
    function Je(l) {
        var t = l[Of];
        return t || (t = l[Of] = {
            hoistableStyles: new Map,
            hoistableScripts: new Map
        }),
        t
    }
    function Ul(l) {
        l[Ca] = !0
    }
    var Df = new Set
      , Mf = {};
    function Oe(l, t) {
        $e(l, t),
        $e(l + "Capture", t)
    }
    function $e(l, t) {
        for (Mf[l] = t,
        l = 0; l < t.length; l++)
            Df.add(t[l])
    }
    var K0 = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$")
      , _f = {}
      , jf = {};
    function J0(l) {
        return Kn.call(jf, l) ? !0 : Kn.call(_f, l) ? !1 : K0.test(l) ? jf[l] = !0 : (_f[l] = !0,
        !1)
    }
    function _u(l, t, e) {
        if (J0(t))
            if (e === null)
                l.removeAttribute(t);
            else {
                switch (typeof e) {
                case "undefined":
                case "function":
                case "symbol":
                    l.removeAttribute(t);
                    return;
                case "boolean":
                    var a = t.toLowerCase().slice(0, 5);
                    if (a !== "data-" && a !== "aria-") {
                        l.removeAttribute(t);
                        return
                    }
                }
                l.setAttribute(t, "" + e)
            }
    }
    function ju(l, t, e) {
        if (e === null)
            l.removeAttribute(t);
        else {
            switch (typeof e) {
            case "undefined":
            case "function":
            case "symbol":
            case "boolean":
                l.removeAttribute(t);
                return
            }
            l.setAttribute(t, "" + e)
        }
    }
    function Ht(l, t, e, a) {
        if (a === null)
            l.removeAttribute(e);
        else {
            switch (typeof a) {
            case "undefined":
            case "function":
            case "symbol":
            case "boolean":
                l.removeAttribute(e);
                return
            }
            l.setAttributeNS(t, e, "" + a)
        }
    }
    function ht(l) {
        switch (typeof l) {
        case "bigint":
        case "boolean":
        case "number":
        case "string":
        case "undefined":
            return l;
        case "object":
            return l;
        default:
            return ""
        }
    }
    function Cf(l) {
        var t = l.type;
        return (l = l.nodeName) && l.toLowerCase() === "input" && (t === "checkbox" || t === "radio")
    }
    function $0(l, t, e) {
        var a = Object.getOwnPropertyDescriptor(l.constructor.prototype, t);
        if (!l.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
            var u = a.get
              , n = a.set;
            return Object.defineProperty(l, t, {
                configurable: !0,
                get: function() {
                    return u.call(this)
                },
                set: function(i) {
                    e = "" + i,
                    n.call(this, i)
                }
            }),
            Object.defineProperty(l, t, {
                enumerable: a.enumerable
            }),
            {
                getValue: function() {
                    return e
                },
                setValue: function(i) {
                    e = "" + i
                },
                stopTracking: function() {
                    l._valueTracker = null,
                    delete l[t]
                }
            }
        }
    }
    function li(l) {
        if (!l._valueTracker) {
            var t = Cf(l) ? "checked" : "value";
            l._valueTracker = $0(l, t, "" + l[t])
        }
    }
    function Rf(l) {
        if (!l)
            return !1;
        var t = l._valueTracker;
        if (!t)
            return !0;
        var e = t.getValue()
          , a = "";
        return l && (a = Cf(l) ? l.checked ? "true" : "false" : l.value),
        l = a,
        l !== e ? (t.setValue(l),
        !0) : !1
    }
    function Cu(l) {
        if (l = l || (typeof document < "u" ? document : void 0),
        typeof l > "u")
            return null;
        try {
            return l.activeElement || l.body
        } catch {
            return l.body
        }
    }
    var k0 = /[\n"\\]/g;
    function yt(l) {
        return l.replace(k0, function(t) {
            return "\\" + t.charCodeAt(0).toString(16) + " "
        })
    }
    function ti(l, t, e, a, u, n, i, c) {
        l.name = "",
        i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? l.type = i : l.removeAttribute("type"),
        t != null ? i === "number" ? (t === 0 && l.value === "" || l.value != t) && (l.value = "" + ht(t)) : l.value !== "" + ht(t) && (l.value = "" + ht(t)) : i !== "submit" && i !== "reset" || l.removeAttribute("value"),
        t != null ? ei(l, i, ht(t)) : e != null ? ei(l, i, ht(e)) : a != null && l.removeAttribute("value"),
        u == null && n != null && (l.defaultChecked = !!n),
        u != null && (l.checked = u && typeof u != "function" && typeof u != "symbol"),
        c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? l.name = "" + ht(c) : l.removeAttribute("name")
    }
    function Uf(l, t, e, a, u, n, i, c) {
        if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (l.type = n),
        t != null || e != null) {
            if (!(n !== "submit" && n !== "reset" || t != null)) {
                li(l);
                return
            }
            e = e != null ? "" + ht(e) : "",
            t = t != null ? "" + ht(t) : e,
            c || t === l.value || (l.value = t),
            l.defaultValue = t
        }
        a = a ?? u,
        a = typeof a != "function" && typeof a != "symbol" && !!a,
        l.checked = c ? l.checked : !!a,
        l.defaultChecked = !!a,
        i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (l.name = i),
        li(l)
    }
    function ei(l, t, e) {
        t === "number" && Cu(l.ownerDocument) === l || l.defaultValue === "" + e || (l.defaultValue = "" + e)
    }
    function ke(l, t, e, a) {
        if (l = l.options,
        t) {
            t = {};
            for (var u = 0; u < e.length; u++)
                t["$" + e[u]] = !0;
            for (e = 0; e < l.length; e++)
                u = t.hasOwnProperty("$" + l[e].value),
                l[e].selected !== u && (l[e].selected = u),
                u && a && (l[e].defaultSelected = !0)
        } else {
            for (e = "" + ht(e),
            t = null,
            u = 0; u < l.length; u++) {
                if (l[u].value === e) {
                    l[u].selected = !0,
                    a && (l[u].defaultSelected = !0);
                    return
                }
                t !== null || l[u].disabled || (t = l[u])
            }
            t !== null && (t.selected = !0)
        }
    }
    function Hf(l, t, e) {
        if (t != null && (t = "" + ht(t),
        t !== l.value && (l.value = t),
        e == null)) {
            l.defaultValue !== t && (l.defaultValue = t);
            return
        }
        l.defaultValue = e != null ? "" + ht(e) : ""
    }
    function Lf(l, t, e, a) {
        if (t == null) {
            if (a != null) {
                if (e != null)
                    throw Error(o(92));
                if (xt(a)) {
                    if (1 < a.length)
                        throw Error(o(93));
                    a = a[0]
                }
                e = a
            }
            e == null && (e = ""),
            t = e
        }
        e = ht(t),
        l.defaultValue = e,
        a = l.textContent,
        a === e && a !== "" && a !== null && (l.value = a),
        li(l)
    }
    function Fe(l, t) {
        if (t) {
            var e = l.firstChild;
            if (e && e === l.lastChild && e.nodeType === 3) {
                e.nodeValue = t;
                return
            }
        }
        l.textContent = t
    }
    var F0 = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
    function Bf(l, t, e) {
        var a = t.indexOf("--") === 0;
        e == null || typeof e == "boolean" || e === "" ? a ? l.setProperty(t, "") : t === "float" ? l.cssFloat = "" : l[t] = "" : a ? l.setProperty(t, e) : typeof e != "number" || e === 0 || F0.has(t) ? t === "float" ? l.cssFloat = e : l[t] = ("" + e).trim() : l[t] = e + "px"
    }
    function Yf(l, t, e) {
        if (t != null && typeof t != "object")
            throw Error(o(62));
        if (l = l.style,
        e != null) {
            for (var a in e)
                !e.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? l.setProperty(a, "") : a === "float" ? l.cssFloat = "" : l[a] = "");
            for (var u in t)
                a = t[u],
                t.hasOwnProperty(u) && e[u] !== a && Bf(l, u, a)
        } else
            for (var n in t)
                t.hasOwnProperty(n) && Bf(l, n, t[n])
    }
    function ai(l) {
        if (l.indexOf("-") === -1)
            return !1;
        switch (l) {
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
            return !0
        }
    }
    var W0 = new Map([["acceptCharset", "accept-charset"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"], ["crossOrigin", "crossorigin"], ["accentHeight", "accent-height"], ["alignmentBaseline", "alignment-baseline"], ["arabicForm", "arabic-form"], ["baselineShift", "baseline-shift"], ["capHeight", "cap-height"], ["clipPath", "clip-path"], ["clipRule", "clip-rule"], ["colorInterpolation", "color-interpolation"], ["colorInterpolationFilters", "color-interpolation-filters"], ["colorProfile", "color-profile"], ["colorRendering", "color-rendering"], ["dominantBaseline", "dominant-baseline"], ["enableBackground", "enable-background"], ["fillOpacity", "fill-opacity"], ["fillRule", "fill-rule"], ["floodColor", "flood-color"], ["floodOpacity", "flood-opacity"], ["fontFamily", "font-family"], ["fontSize", "font-size"], ["fontSizeAdjust", "font-size-adjust"], ["fontStretch", "font-stretch"], ["fontStyle", "font-style"], ["fontVariant", "font-variant"], ["fontWeight", "font-weight"], ["glyphName", "glyph-name"], ["glyphOrientationHorizontal", "glyph-orientation-horizontal"], ["glyphOrientationVertical", "glyph-orientation-vertical"], ["horizAdvX", "horiz-adv-x"], ["horizOriginX", "horiz-origin-x"], ["imageRendering", "image-rendering"], ["letterSpacing", "letter-spacing"], ["lightingColor", "lighting-color"], ["markerEnd", "marker-end"], ["markerMid", "marker-mid"], ["markerStart", "marker-start"], ["overlinePosition", "overline-position"], ["overlineThickness", "overline-thickness"], ["paintOrder", "paint-order"], ["panose-1", "panose-1"], ["pointerEvents", "pointer-events"], ["renderingIntent", "rendering-intent"], ["shapeRendering", "shape-rendering"], ["stopColor", "stop-color"], ["stopOpacity", "stop-opacity"], ["strikethroughPosition", "strikethrough-position"], ["strikethroughThickness", "strikethrough-thickness"], ["strokeDasharray", "stroke-dasharray"], ["strokeDashoffset", "stroke-dashoffset"], ["strokeLinecap", "stroke-linecap"], ["strokeLinejoin", "stroke-linejoin"], ["strokeMiterlimit", "stroke-miterlimit"], ["strokeOpacity", "stroke-opacity"], ["strokeWidth", "stroke-width"], ["textAnchor", "text-anchor"], ["textDecoration", "text-decoration"], ["textRendering", "text-rendering"], ["transformOrigin", "transform-origin"], ["underlinePosition", "underline-position"], ["underlineThickness", "underline-thickness"], ["unicodeBidi", "unicode-bidi"], ["unicodeRange", "unicode-range"], ["unitsPerEm", "units-per-em"], ["vAlphabetic", "v-alphabetic"], ["vHanging", "v-hanging"], ["vIdeographic", "v-ideographic"], ["vMathematical", "v-mathematical"], ["vectorEffect", "vector-effect"], ["vertAdvY", "vert-adv-y"], ["vertOriginX", "vert-origin-x"], ["vertOriginY", "vert-origin-y"], ["wordSpacing", "word-spacing"], ["writingMode", "writing-mode"], ["xmlnsXlink", "xmlns:xlink"], ["xHeight", "x-height"]])
      , I0 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function Ru(l) {
        return I0.test("" + l) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : l
    }
    function Lt() {}
    var ui = null;
    function ni(l) {
        return l = l.target || l.srcElement || window,
        l.correspondingUseElement && (l = l.correspondingUseElement),
        l.nodeType === 3 ? l.parentNode : l
    }
    var We = null
      , Ie = null;
    function qf(l) {
        var t = Ke(l);
        if (t && (l = t.stateNode)) {
            var e = l[Fl] || null;
            l: switch (l = t.stateNode,
            t.type) {
            case "input":
                if (ti(l, e.value, e.defaultValue, e.defaultValue, e.checked, e.defaultChecked, e.type, e.name),
                t = e.name,
                e.type === "radio" && t != null) {
                    for (e = l; e.parentNode; )
                        e = e.parentNode;
                    for (e = e.querySelectorAll('input[name="' + yt("" + t) + '"][type="radio"]'),
                    t = 0; t < e.length; t++) {
                        var a = e[t];
                        if (a !== l && a.form === l.form) {
                            var u = a[Fl] || null;
                            if (!u)
                                throw Error(o(90));
                            ti(a, u.value, u.defaultValue, u.defaultValue, u.checked, u.defaultChecked, u.type, u.name)
                        }
                    }
                    for (t = 0; t < e.length; t++)
                        a = e[t],
                        a.form === l.form && Rf(a)
                }
                break l;
            case "textarea":
                Hf(l, e.value, e.defaultValue);
                break l;
            case "select":
                t = e.value,
                t != null && ke(l, !!e.multiple, t, !1)
            }
        }
    }
    var ii = !1;
    function Gf(l, t, e) {
        if (ii)
            return l(t, e);
        ii = !0;
        try {
            var a = l(t);
            return a
        } finally {
            if (ii = !1,
            (We !== null || Ie !== null) && (An(),
            We && (t = We,
            l = Ie,
            Ie = We = null,
            qf(t),
            l)))
                for (t = 0; t < l.length; t++)
                    qf(l[t])
        }
    }
    function Ua(l, t) {
        var e = l.stateNode;
        if (e === null)
            return null;
        var a = e[Fl] || null;
        if (a === null)
            return null;
        e = a[t];
        l: switch (t) {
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
            (a = !a.disabled) || (l = l.type,
            a = !(l === "button" || l === "input" || l === "select" || l === "textarea")),
            l = !a;
            break l;
        default:
            l = !1
        }
        if (l)
            return null;
        if (e && typeof e != "function")
            throw Error(o(231, t, typeof e));
        return e
    }
    var Bt = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u")
      , ci = !1;
    if (Bt)
        try {
            var Ha = {};
            Object.defineProperty(Ha, "passive", {
                get: function() {
                    ci = !0
                }
            }),
            window.addEventListener("test", Ha, Ha),
            window.removeEventListener("test", Ha, Ha)
        } catch {
            ci = !1
        }
    var te = null
      , fi = null
      , Uu = null;
    function Xf() {
        if (Uu)
            return Uu;
        var l, t = fi, e = t.length, a, u = "value"in te ? te.value : te.textContent, n = u.length;
        for (l = 0; l < e && t[l] === u[l]; l++)
            ;
        var i = e - l;
        for (a = 1; a <= i && t[e - a] === u[n - a]; a++)
            ;
        return Uu = u.slice(l, 1 < a ? 1 - a : void 0)
    }
    function Hu(l) {
        var t = l.keyCode;
        return "charCode"in l ? (l = l.charCode,
        l === 0 && t === 13 && (l = 13)) : l = t,
        l === 10 && (l = 13),
        32 <= l || l === 13 ? l : 0
    }
    function Lu() {
        return !0
    }
    function Qf() {
        return !1
    }
    function Wl(l) {
        function t(e, a, u, n, i) {
            this._reactName = e,
            this._targetInst = u,
            this.type = a,
            this.nativeEvent = n,
            this.target = i,
            this.currentTarget = null;
            for (var c in l)
                l.hasOwnProperty(c) && (e = l[c],
                this[c] = e ? e(n) : n[c]);
            return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? Lu : Qf,
            this.isPropagationStopped = Qf,
            this
        }
        return M(t.prototype, {
            preventDefault: function() {
                this.defaultPrevented = !0;
                var e = this.nativeEvent;
                e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1),
                this.isDefaultPrevented = Lu)
            },
            stopPropagation: function() {
                var e = this.nativeEvent;
                e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0),
                this.isPropagationStopped = Lu)
            },
            persist: function() {},
            isPersistent: Lu
        }),
        t
    }
    var De = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function(l) {
            return l.timeStamp || Date.now()
        },
        defaultPrevented: 0,
        isTrusted: 0
    }, Bu = Wl(De), La = M({}, De, {
        view: 0,
        detail: 0
    }), P0 = Wl(La), si, oi, Ba, Yu = M({}, La, {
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
        getModifierState: di,
        button: 0,
        buttons: 0,
        relatedTarget: function(l) {
            return l.relatedTarget === void 0 ? l.fromElement === l.srcElement ? l.toElement : l.fromElement : l.relatedTarget
        },
        movementX: function(l) {
            return "movementX"in l ? l.movementX : (l !== Ba && (Ba && l.type === "mousemove" ? (si = l.screenX - Ba.screenX,
            oi = l.screenY - Ba.screenY) : oi = si = 0,
            Ba = l),
            si)
        },
        movementY: function(l) {
            return "movementY"in l ? l.movementY : oi
        }
    }), Vf = Wl(Yu), ld = M({}, Yu, {
        dataTransfer: 0
    }), td = Wl(ld), ed = M({}, La, {
        relatedTarget: 0
    }), ri = Wl(ed), ad = M({}, De, {
        animationName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    }), ud = Wl(ad), nd = M({}, De, {
        clipboardData: function(l) {
            return "clipboardData"in l ? l.clipboardData : window.clipboardData
        }
    }), id = Wl(nd), cd = M({}, De, {
        data: 0
    }), Zf = Wl(cd), fd = {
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
    }, sd = {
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
    }, od = {
        Alt: "altKey",
        Control: "ctrlKey",
        Meta: "metaKey",
        Shift: "shiftKey"
    };
    function rd(l) {
        var t = this.nativeEvent;
        return t.getModifierState ? t.getModifierState(l) : (l = od[l]) ? !!t[l] : !1
    }
    function di() {
        return rd
    }
    var dd = M({}, La, {
        key: function(l) {
            if (l.key) {
                var t = fd[l.key] || l.key;
                if (t !== "Unidentified")
                    return t
            }
            return l.type === "keypress" ? (l = Hu(l),
            l === 13 ? "Enter" : String.fromCharCode(l)) : l.type === "keydown" || l.type === "keyup" ? sd[l.keyCode] || "Unidentified" : ""
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: di,
        charCode: function(l) {
            return l.type === "keypress" ? Hu(l) : 0
        },
        keyCode: function(l) {
            return l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0
        },
        which: function(l) {
            return l.type === "keypress" ? Hu(l) : l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0
        }
    })
      , md = Wl(dd)
      , hd = M({}, Yu, {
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
    })
      , wf = Wl(hd)
      , yd = M({}, La, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: di
    })
      , vd = Wl(yd)
      , gd = M({}, De, {
        propertyName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    })
      , bd = Wl(gd)
      , Sd = M({}, Yu, {
        deltaX: function(l) {
            return "deltaX"in l ? l.deltaX : "wheelDeltaX"in l ? -l.wheelDeltaX : 0
        },
        deltaY: function(l) {
            return "deltaY"in l ? l.deltaY : "wheelDeltaY"in l ? -l.wheelDeltaY : "wheelDelta"in l ? -l.wheelDelta : 0
        },
        deltaZ: 0,
        deltaMode: 0
    })
      , pd = Wl(Sd)
      , Ad = M({}, De, {
        newState: 0,
        oldState: 0
    })
      , Td = Wl(Ad)
      , Ed = [9, 13, 27, 32]
      , mi = Bt && "CompositionEvent"in window
      , Ya = null;
    Bt && "documentMode"in document && (Ya = document.documentMode);
    var xd = Bt && "TextEvent"in window && !Ya
      , Kf = Bt && (!mi || Ya && 8 < Ya && 11 >= Ya)
      , Jf = " "
      , $f = !1;
    function kf(l, t) {
        switch (l) {
        case "keyup":
            return Ed.indexOf(t.keyCode) !== -1;
        case "keydown":
            return t.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
            return !0;
        default:
            return !1
        }
    }
    function Ff(l) {
        return l = l.detail,
        typeof l == "object" && "data"in l ? l.data : null
    }
    var Pe = !1;
    function Nd(l, t) {
        switch (l) {
        case "compositionend":
            return Ff(t);
        case "keypress":
            return t.which !== 32 ? null : ($f = !0,
            Jf);
        case "textInput":
            return l = t.data,
            l === Jf && $f ? null : l;
        default:
            return null
        }
    }
    function zd(l, t) {
        if (Pe)
            return l === "compositionend" || !mi && kf(l, t) ? (l = Xf(),
            Uu = fi = te = null,
            Pe = !1,
            l) : null;
        switch (l) {
        case "paste":
            return null;
        case "keypress":
            if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
                if (t.char && 1 < t.char.length)
                    return t.char;
                if (t.which)
                    return String.fromCharCode(t.which)
            }
            return null;
        case "compositionend":
            return Kf && t.locale !== "ko" ? null : t.data;
        default:
            return null
        }
    }
    var Od = {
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
    function Wf(l) {
        var t = l && l.nodeName && l.nodeName.toLowerCase();
        return t === "input" ? !!Od[l.type] : t === "textarea"
    }
    function If(l, t, e, a) {
        We ? Ie ? Ie.push(a) : Ie = [a] : We = a,
        t = Dn(t, "onChange"),
        0 < t.length && (e = new Bu("onChange","change",null,e,a),
        l.push({
            event: e,
            listeners: t
        }))
    }
    var qa = null
      , Ga = null;
    function Dd(l) {
        Hr(l, 0)
    }
    function qu(l) {
        var t = Ra(l);
        if (Rf(t))
            return l
    }
    function Pf(l, t) {
        if (l === "change")
            return t
    }
    var ls = !1;
    if (Bt) {
        var hi;
        if (Bt) {
            var yi = "oninput"in document;
            if (!yi) {
                var ts = document.createElement("div");
                ts.setAttribute("oninput", "return;"),
                yi = typeof ts.oninput == "function"
            }
            hi = yi
        } else
            hi = !1;
        ls = hi && (!document.documentMode || 9 < document.documentMode)
    }
    function es() {
        qa && (qa.detachEvent("onpropertychange", as),
        Ga = qa = null)
    }
    function as(l) {
        if (l.propertyName === "value" && qu(Ga)) {
            var t = [];
            If(t, Ga, l, ni(l)),
            Gf(Dd, t)
        }
    }
    function Md(l, t, e) {
        l === "focusin" ? (es(),
        qa = t,
        Ga = e,
        qa.attachEvent("onpropertychange", as)) : l === "focusout" && es()
    }
    function _d(l) {
        if (l === "selectionchange" || l === "keyup" || l === "keydown")
            return qu(Ga)
    }
    function jd(l, t) {
        if (l === "click")
            return qu(t)
    }
    function Cd(l, t) {
        if (l === "input" || l === "change")
            return qu(t)
    }
    function Rd(l, t) {
        return l === t && (l !== 0 || 1 / l === 1 / t) || l !== l && t !== t
    }
    var it = typeof Object.is == "function" ? Object.is : Rd;
    function Xa(l, t) {
        if (it(l, t))
            return !0;
        if (typeof l != "object" || l === null || typeof t != "object" || t === null)
            return !1;
        var e = Object.keys(l)
          , a = Object.keys(t);
        if (e.length !== a.length)
            return !1;
        for (a = 0; a < e.length; a++) {
            var u = e[a];
            if (!Kn.call(t, u) || !it(l[u], t[u]))
                return !1
        }
        return !0
    }
    function us(l) {
        for (; l && l.firstChild; )
            l = l.firstChild;
        return l
    }
    function ns(l, t) {
        var e = us(l);
        l = 0;
        for (var a; e; ) {
            if (e.nodeType === 3) {
                if (a = l + e.textContent.length,
                l <= t && a >= t)
                    return {
                        node: e,
                        offset: t - l
                    };
                l = a
            }
            l: {
                for (; e; ) {
                    if (e.nextSibling) {
                        e = e.nextSibling;
                        break l
                    }
                    e = e.parentNode
                }
                e = void 0
            }
            e = us(e)
        }
    }
    function is(l, t) {
        return l && t ? l === t ? !0 : l && l.nodeType === 3 ? !1 : t && t.nodeType === 3 ? is(l, t.parentNode) : "contains"in l ? l.contains(t) : l.compareDocumentPosition ? !!(l.compareDocumentPosition(t) & 16) : !1 : !1
    }
    function cs(l) {
        l = l != null && l.ownerDocument != null && l.ownerDocument.defaultView != null ? l.ownerDocument.defaultView : window;
        for (var t = Cu(l.document); t instanceof l.HTMLIFrameElement; ) {
            try {
                var e = typeof t.contentWindow.location.href == "string"
            } catch {
                e = !1
            }
            if (e)
                l = t.contentWindow;
            else
                break;
            t = Cu(l.document)
        }
        return t
    }
    function vi(l) {
        var t = l && l.nodeName && l.nodeName.toLowerCase();
        return t && (t === "input" && (l.type === "text" || l.type === "search" || l.type === "tel" || l.type === "url" || l.type === "password") || t === "textarea" || l.contentEditable === "true")
    }
    var Ud = Bt && "documentMode"in document && 11 >= document.documentMode
      , la = null
      , gi = null
      , Qa = null
      , bi = !1;
    function fs(l, t, e) {
        var a = e.window === e ? e.document : e.nodeType === 9 ? e : e.ownerDocument;
        bi || la == null || la !== Cu(a) || (a = la,
        "selectionStart"in a && vi(a) ? a = {
            start: a.selectionStart,
            end: a.selectionEnd
        } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(),
        a = {
            anchorNode: a.anchorNode,
            anchorOffset: a.anchorOffset,
            focusNode: a.focusNode,
            focusOffset: a.focusOffset
        }),
        Qa && Xa(Qa, a) || (Qa = a,
        a = Dn(gi, "onSelect"),
        0 < a.length && (t = new Bu("onSelect","select",null,t,e),
        l.push({
            event: t,
            listeners: a
        }),
        t.target = la)))
    }
    function Me(l, t) {
        var e = {};
        return e[l.toLowerCase()] = t.toLowerCase(),
        e["Webkit" + l] = "webkit" + t,
        e["Moz" + l] = "moz" + t,
        e
    }
    var ta = {
        animationend: Me("Animation", "AnimationEnd"),
        animationiteration: Me("Animation", "AnimationIteration"),
        animationstart: Me("Animation", "AnimationStart"),
        transitionrun: Me("Transition", "TransitionRun"),
        transitionstart: Me("Transition", "TransitionStart"),
        transitioncancel: Me("Transition", "TransitionCancel"),
        transitionend: Me("Transition", "TransitionEnd")
    }
      , Si = {}
      , ss = {};
    Bt && (ss = document.createElement("div").style,
    "AnimationEvent"in window || (delete ta.animationend.animation,
    delete ta.animationiteration.animation,
    delete ta.animationstart.animation),
    "TransitionEvent"in window || delete ta.transitionend.transition);
    function _e(l) {
        if (Si[l])
            return Si[l];
        if (!ta[l])
            return l;
        var t = ta[l], e;
        for (e in t)
            if (t.hasOwnProperty(e) && e in ss)
                return Si[l] = t[e];
        return l
    }
    var os = _e("animationend")
      , rs = _e("animationiteration")
      , ds = _e("animationstart")
      , Hd = _e("transitionrun")
      , Ld = _e("transitionstart")
      , Bd = _e("transitioncancel")
      , ms = _e("transitionend")
      , hs = new Map
      , pi = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
    pi.push("scrollEnd");
    function Nt(l, t) {
        hs.set(l, t),
        Oe(t, [l])
    }
    var Gu = typeof reportError == "function" ? reportError : function(l) {
        if (typeof window == "object" && typeof window.ErrorEvent == "function") {
            var t = new window.ErrorEvent("error",{
                bubbles: !0,
                cancelable: !0,
                message: typeof l == "object" && l !== null && typeof l.message == "string" ? String(l.message) : String(l),
                error: l
            });
            if (!window.dispatchEvent(t))
                return
        } else if (typeof process == "object" && typeof process.emit == "function") {
            process.emit("uncaughtException", l);
            return
        }
        console.error(l)
    }
      , vt = []
      , ea = 0
      , Ai = 0;
    function Xu() {
        for (var l = ea, t = Ai = ea = 0; t < l; ) {
            var e = vt[t];
            vt[t++] = null;
            var a = vt[t];
            vt[t++] = null;
            var u = vt[t];
            vt[t++] = null;
            var n = vt[t];
            if (vt[t++] = null,
            a !== null && u !== null) {
                var i = a.pending;
                i === null ? u.next = u : (u.next = i.next,
                i.next = u),
                a.pending = u
            }
            n !== 0 && ys(e, u, n)
        }
    }
    function Qu(l, t, e, a) {
        vt[ea++] = l,
        vt[ea++] = t,
        vt[ea++] = e,
        vt[ea++] = a,
        Ai |= a,
        l.lanes |= a,
        l = l.alternate,
        l !== null && (l.lanes |= a)
    }
    function Ti(l, t, e, a) {
        return Qu(l, t, e, a),
        Vu(l)
    }
    function je(l, t) {
        return Qu(l, null, null, t),
        Vu(l)
    }
    function ys(l, t, e) {
        l.lanes |= e;
        var a = l.alternate;
        a !== null && (a.lanes |= e);
        for (var u = !1, n = l.return; n !== null; )
            n.childLanes |= e,
            a = n.alternate,
            a !== null && (a.childLanes |= e),
            n.tag === 22 && (l = n.stateNode,
            l === null || l._visibility & 1 || (u = !0)),
            l = n,
            n = n.return;
        return l.tag === 3 ? (n = l.stateNode,
        u && t !== null && (u = 31 - nt(e),
        l = n.hiddenUpdates,
        a = l[u],
        a === null ? l[u] = [t] : a.push(t),
        t.lane = e | 536870912),
        n) : null
    }
    function Vu(l) {
        if (50 < ou)
            throw ou = 0,
            jc = null,
            Error(o(185));
        for (var t = l.return; t !== null; )
            l = t,
            t = l.return;
        return l.tag === 3 ? l.stateNode : null
    }
    var aa = {};
    function Yd(l, t, e, a) {
        this.tag = l,
        this.key = e,
        this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null,
        this.index = 0,
        this.refCleanup = this.ref = null,
        this.pendingProps = t,
        this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null,
        this.mode = a,
        this.subtreeFlags = this.flags = 0,
        this.deletions = null,
        this.childLanes = this.lanes = 0,
        this.alternate = null
    }
    function ct(l, t, e, a) {
        return new Yd(l,t,e,a)
    }
    function Ei(l) {
        return l = l.prototype,
        !(!l || !l.isReactComponent)
    }
    function Yt(l, t) {
        var e = l.alternate;
        return e === null ? (e = ct(l.tag, t, l.key, l.mode),
        e.elementType = l.elementType,
        e.type = l.type,
        e.stateNode = l.stateNode,
        e.alternate = l,
        l.alternate = e) : (e.pendingProps = t,
        e.type = l.type,
        e.flags = 0,
        e.subtreeFlags = 0,
        e.deletions = null),
        e.flags = l.flags & 65011712,
        e.childLanes = l.childLanes,
        e.lanes = l.lanes,
        e.child = l.child,
        e.memoizedProps = l.memoizedProps,
        e.memoizedState = l.memoizedState,
        e.updateQueue = l.updateQueue,
        t = l.dependencies,
        e.dependencies = t === null ? null : {
            lanes: t.lanes,
            firstContext: t.firstContext
        },
        e.sibling = l.sibling,
        e.index = l.index,
        e.ref = l.ref,
        e.refCleanup = l.refCleanup,
        e
    }
    function vs(l, t) {
        l.flags &= 65011714;
        var e = l.alternate;
        return e === null ? (l.childLanes = 0,
        l.lanes = t,
        l.child = null,
        l.subtreeFlags = 0,
        l.memoizedProps = null,
        l.memoizedState = null,
        l.updateQueue = null,
        l.dependencies = null,
        l.stateNode = null) : (l.childLanes = e.childLanes,
        l.lanes = e.lanes,
        l.child = e.child,
        l.subtreeFlags = 0,
        l.deletions = null,
        l.memoizedProps = e.memoizedProps,
        l.memoizedState = e.memoizedState,
        l.updateQueue = e.updateQueue,
        l.type = e.type,
        t = e.dependencies,
        l.dependencies = t === null ? null : {
            lanes: t.lanes,
            firstContext: t.firstContext
        }),
        l
    }
    function Zu(l, t, e, a, u, n) {
        var i = 0;
        if (a = l,
        typeof l == "function")
            Ei(l) && (i = 1);
        else if (typeof l == "string")
            i = Vm(l, e, Y.current) ? 26 : l === "html" || l === "head" || l === "body" ? 27 : 5;
        else
            l: switch (l) {
            case fl:
                return l = ct(31, e, t, u),
                l.elementType = fl,
                l.lanes = n,
                l;
            case Bl:
                return Ce(e.children, u, n, t);
            case Jl:
                i = 8,
                u |= 24;
                break;
            case Vl:
                return l = ct(12, e, t, u | 2),
                l.elementType = Vl,
                l.lanes = n,
                l;
            case mt:
                return l = ct(13, e, t, u),
                l.elementType = mt,
                l.lanes = n,
                l;
            case vl:
                return l = ct(19, e, t, u),
                l.elementType = vl,
                l.lanes = n,
                l;
            default:
                if (typeof l == "object" && l !== null)
                    switch (l.$$typeof) {
                    case Rl:
                        i = 10;
                        break l;
                    case Dt:
                        i = 9;
                        break l;
                    case $l:
                        i = 11;
                        break l;
                    case Z:
                        i = 14;
                        break l;
                    case ml:
                        i = 16,
                        a = null;
                        break l
                    }
                i = 29,
                e = Error(o(130, l === null ? "null" : typeof l, "")),
                a = null
            }
        return t = ct(i, e, t, u),
        t.elementType = l,
        t.type = a,
        t.lanes = n,
        t
    }
    function Ce(l, t, e, a) {
        return l = ct(7, l, a, t),
        l.lanes = e,
        l
    }
    function xi(l, t, e) {
        return l = ct(6, l, null, t),
        l.lanes = e,
        l
    }
    function gs(l) {
        var t = ct(18, null, null, 0);
        return t.stateNode = l,
        t
    }
    function Ni(l, t, e) {
        return t = ct(4, l.children !== null ? l.children : [], l.key, t),
        t.lanes = e,
        t.stateNode = {
            containerInfo: l.containerInfo,
            pendingChildren: null,
            implementation: l.implementation
        },
        t
    }
    var bs = new WeakMap;
    function gt(l, t) {
        if (typeof l == "object" && l !== null) {
            var e = bs.get(l);
            return e !== void 0 ? e : (t = {
                value: l,
                source: t,
                stack: gf(t)
            },
            bs.set(l, t),
            t)
        }
        return {
            value: l,
            source: t,
            stack: gf(t)
        }
    }
    var ua = []
      , na = 0
      , wu = null
      , Va = 0
      , bt = []
      , St = 0
      , ee = null
      , Mt = 1
      , _t = "";
    function qt(l, t) {
        ua[na++] = Va,
        ua[na++] = wu,
        wu = l,
        Va = t
    }
    function Ss(l, t, e) {
        bt[St++] = Mt,
        bt[St++] = _t,
        bt[St++] = ee,
        ee = l;
        var a = Mt;
        l = _t;
        var u = 32 - nt(a) - 1;
        a &= ~(1 << u),
        e += 1;
        var n = 32 - nt(t) + u;
        if (30 < n) {
            var i = u - u % 5;
            n = (a & (1 << i) - 1).toString(32),
            a >>= i,
            u -= i,
            Mt = 1 << 32 - nt(t) + u | e << u | a,
            _t = n + l
        } else
            Mt = 1 << n | e << u | a,
            _t = l
    }
    function zi(l) {
        l.return !== null && (qt(l, 1),
        Ss(l, 1, 0))
    }
    function Oi(l) {
        for (; l === wu; )
            wu = ua[--na],
            ua[na] = null,
            Va = ua[--na],
            ua[na] = null;
        for (; l === ee; )
            ee = bt[--St],
            bt[St] = null,
            _t = bt[--St],
            bt[St] = null,
            Mt = bt[--St],
            bt[St] = null
    }
    function ps(l, t) {
        bt[St++] = Mt,
        bt[St++] = _t,
        bt[St++] = ee,
        Mt = t.id,
        _t = t.overflow,
        ee = l
    }
    var ql = null
      , gl = null
      , ll = !1
      , ae = null
      , pt = !1
      , Di = Error(o(519));
    function ue(l) {
        var t = Error(o(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", ""));
        throw Za(gt(t, l)),
        Di
    }
    function As(l) {
        var t = l.stateNode
          , e = l.type
          , a = l.memoizedProps;
        switch (t[Yl] = l,
        t[Fl] = a,
        e) {
        case "dialog":
            W("cancel", t),
            W("close", t);
            break;
        case "iframe":
        case "object":
        case "embed":
            W("load", t);
            break;
        case "video":
        case "audio":
            for (e = 0; e < du.length; e++)
                W(du[e], t);
            break;
        case "source":
            W("error", t);
            break;
        case "img":
        case "image":
        case "link":
            W("error", t),
            W("load", t);
            break;
        case "details":
            W("toggle", t);
            break;
        case "input":
            W("invalid", t),
            Uf(t, a.value, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name, !0);
            break;
        case "select":
            W("invalid", t);
            break;
        case "textarea":
            W("invalid", t),
            Lf(t, a.value, a.defaultValue, a.children)
        }
        e = a.children,
        typeof e != "string" && typeof e != "number" && typeof e != "bigint" || t.textContent === "" + e || a.suppressHydrationWarning === !0 || qr(t.textContent, e) ? (a.popover != null && (W("beforetoggle", t),
        W("toggle", t)),
        a.onScroll != null && W("scroll", t),
        a.onScrollEnd != null && W("scrollend", t),
        a.onClick != null && (t.onclick = Lt),
        t = !0) : t = !1,
        t || ue(l, !0)
    }
    function Ts(l) {
        for (ql = l.return; ql; )
            switch (ql.tag) {
            case 5:
            case 31:
            case 13:
                pt = !1;
                return;
            case 27:
            case 3:
                pt = !0;
                return;
            default:
                ql = ql.return
            }
    }
    function ia(l) {
        if (l !== ql)
            return !1;
        if (!ll)
            return Ts(l),
            ll = !0,
            !1;
        var t = l.tag, e;
        if ((e = t !== 3 && t !== 27) && ((e = t === 5) && (e = l.type,
        e = !(e !== "form" && e !== "button") || Kc(l.type, l.memoizedProps)),
        e = !e),
        e && gl && ue(l),
        Ts(l),
        t === 13) {
            if (l = l.memoizedState,
            l = l !== null ? l.dehydrated : null,
            !l)
                throw Error(o(317));
            gl = $r(l)
        } else if (t === 31) {
            if (l = l.memoizedState,
            l = l !== null ? l.dehydrated : null,
            !l)
                throw Error(o(317));
            gl = $r(l)
        } else
            t === 27 ? (t = gl,
            be(l.type) ? (l = Wc,
            Wc = null,
            gl = l) : gl = t) : gl = ql ? Tt(l.stateNode.nextSibling) : null;
        return !0
    }
    function Re() {
        gl = ql = null,
        ll = !1
    }
    function Mi() {
        var l = ae;
        return l !== null && (tt === null ? tt = l : tt.push.apply(tt, l),
        ae = null),
        l
    }
    function Za(l) {
        ae === null ? ae = [l] : ae.push(l)
    }
    var _i = m(null)
      , Ue = null
      , Gt = null;
    function ne(l, t, e) {
        U(_i, t._currentValue),
        t._currentValue = e
    }
    function Xt(l) {
        l._currentValue = _i.current,
        D(_i)
    }
    function ji(l, t, e) {
        for (; l !== null; ) {
            var a = l.alternate;
            if ((l.childLanes & t) !== t ? (l.childLanes |= t,
            a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t),
            l === e)
                break;
            l = l.return
        }
    }
    function Ci(l, t, e, a) {
        var u = l.child;
        for (u !== null && (u.return = l); u !== null; ) {
            var n = u.dependencies;
            if (n !== null) {
                var i = u.child;
                n = n.firstContext;
                l: for (; n !== null; ) {
                    var c = n;
                    n = u;
                    for (var s = 0; s < t.length; s++)
                        if (c.context === t[s]) {
                            n.lanes |= e,
                            c = n.alternate,
                            c !== null && (c.lanes |= e),
                            ji(n.return, e, l),
                            a || (i = null);
                            break l
                        }
                    n = c.next
                }
            } else if (u.tag === 18) {
                if (i = u.return,
                i === null)
                    throw Error(o(341));
                i.lanes |= e,
                n = i.alternate,
                n !== null && (n.lanes |= e),
                ji(i, e, l),
                i = null
            } else
                i = u.child;
            if (i !== null)
                i.return = u;
            else
                for (i = u; i !== null; ) {
                    if (i === l) {
                        i = null;
                        break
                    }
                    if (u = i.sibling,
                    u !== null) {
                        u.return = i.return,
                        i = u;
                        break
                    }
                    i = i.return
                }
            u = i
        }
    }
    function ca(l, t, e, a) {
        l = null;
        for (var u = t, n = !1; u !== null; ) {
            if (!n) {
                if ((u.flags & 524288) !== 0)
                    n = !0;
                else if ((u.flags & 262144) !== 0)
                    break
            }
            if (u.tag === 10) {
                var i = u.alternate;
                if (i === null)
                    throw Error(o(387));
                if (i = i.memoizedProps,
                i !== null) {
                    var c = u.type;
                    it(u.pendingProps.value, i.value) || (l !== null ? l.push(c) : l = [c])
                }
            } else if (u === ul.current) {
                if (i = u.alternate,
                i === null)
                    throw Error(o(387));
                i.memoizedState.memoizedState !== u.memoizedState.memoizedState && (l !== null ? l.push(gu) : l = [gu])
            }
            u = u.return
        }
        l !== null && Ci(t, l, e, a),
        t.flags |= 262144
    }
    function Ku(l) {
        for (l = l.firstContext; l !== null; ) {
            if (!it(l.context._currentValue, l.memoizedValue))
                return !0;
            l = l.next
        }
        return !1
    }
    function He(l) {
        Ue = l,
        Gt = null,
        l = l.dependencies,
        l !== null && (l.firstContext = null)
    }
    function Gl(l) {
        return Es(Ue, l)
    }
    function Ju(l, t) {
        return Ue === null && He(l),
        Es(l, t)
    }
    function Es(l, t) {
        var e = t._currentValue;
        if (t = {
            context: t,
            memoizedValue: e,
            next: null
        },
        Gt === null) {
            if (l === null)
                throw Error(o(308));
            Gt = t,
            l.dependencies = {
                lanes: 0,
                firstContext: t
            },
            l.flags |= 524288
        } else
            Gt = Gt.next = t;
        return e
    }
    var qd = typeof AbortController < "u" ? AbortController : function() {
        var l = []
          , t = this.signal = {
            aborted: !1,
            addEventListener: function(e, a) {
                l.push(a)
            }
        };
        this.abort = function() {
            t.aborted = !0,
            l.forEach(function(e) {
                return e()
            })
        }
    }
      , Gd = f.unstable_scheduleCallback
      , Xd = f.unstable_NormalPriority
      , Dl = {
        $$typeof: Rl,
        Consumer: null,
        Provider: null,
        _currentValue: null,
        _currentValue2: null,
        _threadCount: 0
    };
    function Ri() {
        return {
            controller: new qd,
            data: new Map,
            refCount: 0
        }
    }
    function wa(l) {
        l.refCount--,
        l.refCount === 0 && Gd(Xd, function() {
            l.controller.abort()
        })
    }
    var Ka = null
      , Ui = 0
      , fa = 0
      , sa = null;
    function Qd(l, t) {
        if (Ka === null) {
            var e = Ka = [];
            Ui = 0,
            fa = Bc(),
            sa = {
                status: "pending",
                value: void 0,
                then: function(a) {
                    e.push(a)
                }
            }
        }
        return Ui++,
        t.then(xs, xs),
        t
    }
    function xs() {
        if (--Ui === 0 && Ka !== null) {
            sa !== null && (sa.status = "fulfilled");
            var l = Ka;
            Ka = null,
            fa = 0,
            sa = null;
            for (var t = 0; t < l.length; t++)
                (0,
                l[t])()
        }
    }
    function Vd(l, t) {
        var e = []
          , a = {
            status: "pending",
            value: null,
            reason: null,
            then: function(u) {
                e.push(u)
            }
        };
        return l.then(function() {
            a.status = "fulfilled",
            a.value = t;
            for (var u = 0; u < e.length; u++)
                (0,
                e[u])(t)
        }, function(u) {
            for (a.status = "rejected",
            a.reason = u,
            u = 0; u < e.length; u++)
                (0,
                e[u])(void 0)
        }),
        a
    }
    var Ns = N.S;
    N.S = function(l, t) {
        sr = at(),
        typeof t == "object" && t !== null && typeof t.then == "function" && Qd(l, t),
        Ns !== null && Ns(l, t)
    }
    ;
    var Le = m(null);
    function Hi() {
        var l = Le.current;
        return l !== null ? l : yl.pooledCache
    }
    function $u(l, t) {
        t === null ? U(Le, Le.current) : U(Le, t.pool)
    }
    function zs() {
        var l = Hi();
        return l === null ? null : {
            parent: Dl._currentValue,
            pool: l
        }
    }
    var oa = Error(o(460))
      , Li = Error(o(474))
      , ku = Error(o(542))
      , Fu = {
        then: function() {}
    };
    function Os(l) {
        return l = l.status,
        l === "fulfilled" || l === "rejected"
    }
    function Ds(l, t, e) {
        switch (e = l[e],
        e === void 0 ? l.push(t) : e !== t && (t.then(Lt, Lt),
        t = e),
        t.status) {
        case "fulfilled":
            return t.value;
        case "rejected":
            throw l = t.reason,
            _s(l),
            l;
        default:
            if (typeof t.status == "string")
                t.then(Lt, Lt);
            else {
                if (l = yl,
                l !== null && 100 < l.shellSuspendCounter)
                    throw Error(o(482));
                l = t,
                l.status = "pending",
                l.then(function(a) {
                    if (t.status === "pending") {
                        var u = t;
                        u.status = "fulfilled",
                        u.value = a
                    }
                }, function(a) {
                    if (t.status === "pending") {
                        var u = t;
                        u.status = "rejected",
                        u.reason = a
                    }
                })
            }
            switch (t.status) {
            case "fulfilled":
                return t.value;
            case "rejected":
                throw l = t.reason,
                _s(l),
                l
            }
            throw Ye = t,
            oa
        }
    }
    function Be(l) {
        try {
            var t = l._init;
            return t(l._payload)
        } catch (e) {
            throw e !== null && typeof e == "object" && typeof e.then == "function" ? (Ye = e,
            oa) : e
        }
    }
    var Ye = null;
    function Ms() {
        if (Ye === null)
            throw Error(o(459));
        var l = Ye;
        return Ye = null,
        l
    }
    function _s(l) {
        if (l === oa || l === ku)
            throw Error(o(483))
    }
    var ra = null
      , Ja = 0;
    function Wu(l) {
        var t = Ja;
        return Ja += 1,
        ra === null && (ra = []),
        Ds(ra, l, t)
    }
    function $a(l, t) {
        t = t.props.ref,
        l.ref = t !== void 0 ? t : null
    }
    function Iu(l, t) {
        throw t.$$typeof === Q ? Error(o(525)) : (l = Object.prototype.toString.call(t),
        Error(o(31, l === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : l)))
    }
    function js(l) {
        function t(h, d) {
            if (l) {
                var v = h.deletions;
                v === null ? (h.deletions = [d],
                h.flags |= 16) : v.push(d)
            }
        }
        function e(h, d) {
            if (!l)
                return null;
            for (; d !== null; )
                t(h, d),
                d = d.sibling;
            return null
        }
        function a(h) {
            for (var d = new Map; h !== null; )
                h.key !== null ? d.set(h.key, h) : d.set(h.index, h),
                h = h.sibling;
            return d
        }
        function u(h, d) {
            return h = Yt(h, d),
            h.index = 0,
            h.sibling = null,
            h
        }
        function n(h, d, v) {
            return h.index = v,
            l ? (v = h.alternate,
            v !== null ? (v = v.index,
            v < d ? (h.flags |= 67108866,
            d) : v) : (h.flags |= 67108866,
            d)) : (h.flags |= 1048576,
            d)
        }
        function i(h) {
            return l && h.alternate === null && (h.flags |= 67108866),
            h
        }
        function c(h, d, v, z) {
            return d === null || d.tag !== 6 ? (d = xi(v, h.mode, z),
            d.return = h,
            d) : (d = u(d, v),
            d.return = h,
            d)
        }
        function s(h, d, v, z) {
            var G = v.type;
            return G === Bl ? x(h, d, v.props.children, z, v.key) : d !== null && (d.elementType === G || typeof G == "object" && G !== null && G.$$typeof === ml && Be(G) === d.type) ? (d = u(d, v.props),
            $a(d, v),
            d.return = h,
            d) : (d = Zu(v.type, v.key, v.props, null, h.mode, z),
            $a(d, v),
            d.return = h,
            d)
        }
        function g(h, d, v, z) {
            return d === null || d.tag !== 4 || d.stateNode.containerInfo !== v.containerInfo || d.stateNode.implementation !== v.implementation ? (d = Ni(v, h.mode, z),
            d.return = h,
            d) : (d = u(d, v.children || []),
            d.return = h,
            d)
        }
        function x(h, d, v, z, G) {
            return d === null || d.tag !== 7 ? (d = Ce(v, h.mode, z, G),
            d.return = h,
            d) : (d = u(d, v),
            d.return = h,
            d)
        }
        function O(h, d, v) {
            if (typeof d == "string" && d !== "" || typeof d == "number" || typeof d == "bigint")
                return d = xi("" + d, h.mode, v),
                d.return = h,
                d;
            if (typeof d == "object" && d !== null) {
                switch (d.$$typeof) {
                case cl:
                    return v = Zu(d.type, d.key, d.props, null, h.mode, v),
                    $a(v, d),
                    v.return = h,
                    v;
                case Sl:
                    return d = Ni(d, h.mode, v),
                    d.return = h,
                    d;
                case ml:
                    return d = Be(d),
                    O(h, d, v)
                }
                if (xt(d) || Al(d))
                    return d = Ce(d, h.mode, v, null),
                    d.return = h,
                    d;
                if (typeof d.then == "function")
                    return O(h, Wu(d), v);
                if (d.$$typeof === Rl)
                    return O(h, Ju(h, d), v);
                Iu(h, d)
            }
            return null
        }
        function S(h, d, v, z) {
            var G = d !== null ? d.key : null;
            if (typeof v == "string" && v !== "" || typeof v == "number" || typeof v == "bigint")
                return G !== null ? null : c(h, d, "" + v, z);
            if (typeof v == "object" && v !== null) {
                switch (v.$$typeof) {
                case cl:
                    return v.key === G ? s(h, d, v, z) : null;
                case Sl:
                    return v.key === G ? g(h, d, v, z) : null;
                case ml:
                    return v = Be(v),
                    S(h, d, v, z)
                }
                if (xt(v) || Al(v))
                    return G !== null ? null : x(h, d, v, z, null);
                if (typeof v.then == "function")
                    return S(h, d, Wu(v), z);
                if (v.$$typeof === Rl)
                    return S(h, d, Ju(h, v), z);
                Iu(h, v)
            }
            return null
        }
        function T(h, d, v, z, G) {
            if (typeof z == "string" && z !== "" || typeof z == "number" || typeof z == "bigint")
                return h = h.get(v) || null,
                c(d, h, "" + z, G);
            if (typeof z == "object" && z !== null) {
                switch (z.$$typeof) {
                case cl:
                    return h = h.get(z.key === null ? v : z.key) || null,
                    s(d, h, z, G);
                case Sl:
                    return h = h.get(z.key === null ? v : z.key) || null,
                    g(d, h, z, G);
                case ml:
                    return z = Be(z),
                    T(h, d, v, z, G)
                }
                if (xt(z) || Al(z))
                    return h = h.get(v) || null,
                    x(d, h, z, G, null);
                if (typeof z.then == "function")
                    return T(h, d, v, Wu(z), G);
                if (z.$$typeof === Rl)
                    return T(h, d, v, Ju(d, z), G);
                Iu(d, z)
            }
            return null
        }
        function B(h, d, v, z) {
            for (var G = null, tl = null, q = d, $ = d = 0, P = null; q !== null && $ < v.length; $++) {
                q.index > $ ? (P = q,
                q = null) : P = q.sibling;
                var el = S(h, q, v[$], z);
                if (el === null) {
                    q === null && (q = P);
                    break
                }
                l && q && el.alternate === null && t(h, q),
                d = n(el, d, $),
                tl === null ? G = el : tl.sibling = el,
                tl = el,
                q = P
            }
            if ($ === v.length)
                return e(h, q),
                ll && qt(h, $),
                G;
            if (q === null) {
                for (; $ < v.length; $++)
                    q = O(h, v[$], z),
                    q !== null && (d = n(q, d, $),
                    tl === null ? G = q : tl.sibling = q,
                    tl = q);
                return ll && qt(h, $),
                G
            }
            for (q = a(q); $ < v.length; $++)
                P = T(q, h, $, v[$], z),
                P !== null && (l && P.alternate !== null && q.delete(P.key === null ? $ : P.key),
                d = n(P, d, $),
                tl === null ? G = P : tl.sibling = P,
                tl = P);
            return l && q.forEach(function(Ee) {
                return t(h, Ee)
            }),
            ll && qt(h, $),
            G
        }
        function X(h, d, v, z) {
            if (v == null)
                throw Error(o(151));
            for (var G = null, tl = null, q = d, $ = d = 0, P = null, el = v.next(); q !== null && !el.done; $++,
            el = v.next()) {
                q.index > $ ? (P = q,
                q = null) : P = q.sibling;
                var Ee = S(h, q, el.value, z);
                if (Ee === null) {
                    q === null && (q = P);
                    break
                }
                l && q && Ee.alternate === null && t(h, q),
                d = n(Ee, d, $),
                tl === null ? G = Ee : tl.sibling = Ee,
                tl = Ee,
                q = P
            }
            if (el.done)
                return e(h, q),
                ll && qt(h, $),
                G;
            if (q === null) {
                for (; !el.done; $++,
                el = v.next())
                    el = O(h, el.value, z),
                    el !== null && (d = n(el, d, $),
                    tl === null ? G = el : tl.sibling = el,
                    tl = el);
                return ll && qt(h, $),
                G
            }
            for (q = a(q); !el.done; $++,
            el = v.next())
                el = T(q, h, $, el.value, z),
                el !== null && (l && el.alternate !== null && q.delete(el.key === null ? $ : el.key),
                d = n(el, d, $),
                tl === null ? G = el : tl.sibling = el,
                tl = el);
            return l && q.forEach(function(lh) {
                return t(h, lh)
            }),
            ll && qt(h, $),
            G
        }
        function dl(h, d, v, z) {
            if (typeof v == "object" && v !== null && v.type === Bl && v.key === null && (v = v.props.children),
            typeof v == "object" && v !== null) {
                switch (v.$$typeof) {
                case cl:
                    l: {
                        for (var G = v.key; d !== null; ) {
                            if (d.key === G) {
                                if (G = v.type,
                                G === Bl) {
                                    if (d.tag === 7) {
                                        e(h, d.sibling),
                                        z = u(d, v.props.children),
                                        z.return = h,
                                        h = z;
                                        break l
                                    }
                                } else if (d.elementType === G || typeof G == "object" && G !== null && G.$$typeof === ml && Be(G) === d.type) {
                                    e(h, d.sibling),
                                    z = u(d, v.props),
                                    $a(z, v),
                                    z.return = h,
                                    h = z;
                                    break l
                                }
                                e(h, d);
                                break
                            } else
                                t(h, d);
                            d = d.sibling
                        }
                        v.type === Bl ? (z = Ce(v.props.children, h.mode, z, v.key),
                        z.return = h,
                        h = z) : (z = Zu(v.type, v.key, v.props, null, h.mode, z),
                        $a(z, v),
                        z.return = h,
                        h = z)
                    }
                    return i(h);
                case Sl:
                    l: {
                        for (G = v.key; d !== null; ) {
                            if (d.key === G)
                                if (d.tag === 4 && d.stateNode.containerInfo === v.containerInfo && d.stateNode.implementation === v.implementation) {
                                    e(h, d.sibling),
                                    z = u(d, v.children || []),
                                    z.return = h,
                                    h = z;
                                    break l
                                } else {
                                    e(h, d);
                                    break
                                }
                            else
                                t(h, d);
                            d = d.sibling
                        }
                        z = Ni(v, h.mode, z),
                        z.return = h,
                        h = z
                    }
                    return i(h);
                case ml:
                    return v = Be(v),
                    dl(h, d, v, z)
                }
                if (xt(v))
                    return B(h, d, v, z);
                if (Al(v)) {
                    if (G = Al(v),
                    typeof G != "function")
                        throw Error(o(150));
                    return v = G.call(v),
                    X(h, d, v, z)
                }
                if (typeof v.then == "function")
                    return dl(h, d, Wu(v), z);
                if (v.$$typeof === Rl)
                    return dl(h, d, Ju(h, v), z);
                Iu(h, v)
            }
            return typeof v == "string" && v !== "" || typeof v == "number" || typeof v == "bigint" ? (v = "" + v,
            d !== null && d.tag === 6 ? (e(h, d.sibling),
            z = u(d, v),
            z.return = h,
            h = z) : (e(h, d),
            z = xi(v, h.mode, z),
            z.return = h,
            h = z),
            i(h)) : e(h, d)
        }
        return function(h, d, v, z) {
            try {
                Ja = 0;
                var G = dl(h, d, v, z);
                return ra = null,
                G
            } catch (q) {
                if (q === oa || q === ku)
                    throw q;
                var tl = ct(29, q, null, h.mode);
                return tl.lanes = z,
                tl.return = h,
                tl
            } finally {}
        }
    }
    var qe = js(!0)
      , Cs = js(!1)
      , ie = !1;
    function Bi(l) {
        l.updateQueue = {
            baseState: l.memoizedState,
            firstBaseUpdate: null,
            lastBaseUpdate: null,
            shared: {
                pending: null,
                lanes: 0,
                hiddenCallbacks: null
            },
            callbacks: null
        }
    }
    function Yi(l, t) {
        l = l.updateQueue,
        t.updateQueue === l && (t.updateQueue = {
            baseState: l.baseState,
            firstBaseUpdate: l.firstBaseUpdate,
            lastBaseUpdate: l.lastBaseUpdate,
            shared: l.shared,
            callbacks: null
        })
    }
    function ce(l) {
        return {
            lane: l,
            tag: 0,
            payload: null,
            callback: null,
            next: null
        }
    }
    function fe(l, t, e) {
        var a = l.updateQueue;
        if (a === null)
            return null;
        if (a = a.shared,
        (al & 2) !== 0) {
            var u = a.pending;
            return u === null ? t.next = t : (t.next = u.next,
            u.next = t),
            a.pending = t,
            t = Vu(l),
            ys(l, null, e),
            t
        }
        return Qu(l, a, t, e),
        Vu(l)
    }
    function ka(l, t, e) {
        if (t = t.updateQueue,
        t !== null && (t = t.shared,
        (e & 4194048) !== 0)) {
            var a = t.lanes;
            a &= l.pendingLanes,
            e |= a,
            t.lanes = e,
            Ef(l, e)
        }
    }
    function qi(l, t) {
        var e = l.updateQueue
          , a = l.alternate;
        if (a !== null && (a = a.updateQueue,
        e === a)) {
            var u = null
              , n = null;
            if (e = e.firstBaseUpdate,
            e !== null) {
                do {
                    var i = {
                        lane: e.lane,
                        tag: e.tag,
                        payload: e.payload,
                        callback: null,
                        next: null
                    };
                    n === null ? u = n = i : n = n.next = i,
                    e = e.next
                } while (e !== null);
                n === null ? u = n = t : n = n.next = t
            } else
                u = n = t;
            e = {
                baseState: a.baseState,
                firstBaseUpdate: u,
                lastBaseUpdate: n,
                shared: a.shared,
                callbacks: a.callbacks
            },
            l.updateQueue = e;
            return
        }
        l = e.lastBaseUpdate,
        l === null ? e.firstBaseUpdate = t : l.next = t,
        e.lastBaseUpdate = t
    }
    var Gi = !1;
    function Fa() {
        if (Gi) {
            var l = sa;
            if (l !== null)
                throw l
        }
    }
    function Wa(l, t, e, a) {
        Gi = !1;
        var u = l.updateQueue;
        ie = !1;
        var n = u.firstBaseUpdate
          , i = u.lastBaseUpdate
          , c = u.shared.pending;
        if (c !== null) {
            u.shared.pending = null;
            var s = c
              , g = s.next;
            s.next = null,
            i === null ? n = g : i.next = g,
            i = s;
            var x = l.alternate;
            x !== null && (x = x.updateQueue,
            c = x.lastBaseUpdate,
            c !== i && (c === null ? x.firstBaseUpdate = g : c.next = g,
            x.lastBaseUpdate = s))
        }
        if (n !== null) {
            var O = u.baseState;
            i = 0,
            x = g = s = null,
            c = n;
            do {
                var S = c.lane & -536870913
                  , T = S !== c.lane;
                if (T ? (I & S) === S : (a & S) === S) {
                    S !== 0 && S === fa && (Gi = !0),
                    x !== null && (x = x.next = {
                        lane: 0,
                        tag: c.tag,
                        payload: c.payload,
                        callback: null,
                        next: null
                    });
                    l: {
                        var B = l
                          , X = c;
                        S = t;
                        var dl = e;
                        switch (X.tag) {
                        case 1:
                            if (B = X.payload,
                            typeof B == "function") {
                                O = B.call(dl, O, S);
                                break l
                            }
                            O = B;
                            break l;
                        case 3:
                            B.flags = B.flags & -65537 | 128;
                        case 0:
                            if (B = X.payload,
                            S = typeof B == "function" ? B.call(dl, O, S) : B,
                            S == null)
                                break l;
                            O = M({}, O, S);
                            break l;
                        case 2:
                            ie = !0
                        }
                    }
                    S = c.callback,
                    S !== null && (l.flags |= 64,
                    T && (l.flags |= 8192),
                    T = u.callbacks,
                    T === null ? u.callbacks = [S] : T.push(S))
                } else
                    T = {
                        lane: S,
                        tag: c.tag,
                        payload: c.payload,
                        callback: c.callback,
                        next: null
                    },
                    x === null ? (g = x = T,
                    s = O) : x = x.next = T,
                    i |= S;
                if (c = c.next,
                c === null) {
                    if (c = u.shared.pending,
                    c === null)
                        break;
                    T = c,
                    c = T.next,
                    T.next = null,
                    u.lastBaseUpdate = T,
                    u.shared.pending = null
                }
            } while (!0);
            x === null && (s = O),
            u.baseState = s,
            u.firstBaseUpdate = g,
            u.lastBaseUpdate = x,
            n === null && (u.shared.lanes = 0),
            me |= i,
            l.lanes = i,
            l.memoizedState = O
        }
    }
    function Rs(l, t) {
        if (typeof l != "function")
            throw Error(o(191, l));
        l.call(t)
    }
    function Us(l, t) {
        var e = l.callbacks;
        if (e !== null)
            for (l.callbacks = null,
            l = 0; l < e.length; l++)
                Rs(e[l], t)
    }
    var da = m(null)
      , Pu = m(0);
    function Hs(l, t) {
        l = Ft,
        U(Pu, l),
        U(da, t),
        Ft = l | t.baseLanes
    }
    function Xi() {
        U(Pu, Ft),
        U(da, da.current)
    }
    function Qi() {
        Ft = Pu.current,
        D(da),
        D(Pu)
    }
    var ft = m(null)
      , At = null;
    function se(l) {
        var t = l.alternate;
        U(Nl, Nl.current & 1),
        U(ft, l),
        At === null && (t === null || da.current !== null || t.memoizedState !== null) && (At = l)
    }
    function Vi(l) {
        U(Nl, Nl.current),
        U(ft, l),
        At === null && (At = l)
    }
    function Ls(l) {
        l.tag === 22 ? (U(Nl, Nl.current),
        U(ft, l),
        At === null && (At = l)) : oe()
    }
    function oe() {
        U(Nl, Nl.current),
        U(ft, ft.current)
    }
    function st(l) {
        D(ft),
        At === l && (At = null),
        D(Nl)
    }
    var Nl = m(0);
    function ln(l) {
        for (var t = l; t !== null; ) {
            if (t.tag === 13) {
                var e = t.memoizedState;
                if (e !== null && (e = e.dehydrated,
                e === null || kc(e) || Fc(e)))
                    return t
            } else if (t.tag === 19 && (t.memoizedProps.revealOrder === "forwards" || t.memoizedProps.revealOrder === "backwards" || t.memoizedProps.revealOrder === "unstable_legacy-backwards" || t.memoizedProps.revealOrder === "together")) {
                if ((t.flags & 128) !== 0)
                    return t
            } else if (t.child !== null) {
                t.child.return = t,
                t = t.child;
                continue
            }
            if (t === l)
                break;
            for (; t.sibling === null; ) {
                if (t.return === null || t.return === l)
                    return null;
                t = t.return
            }
            t.sibling.return = t.return,
            t = t.sibling
        }
        return null
    }
    var Qt = 0
      , J = null
      , ol = null
      , Ml = null
      , tn = !1
      , ma = !1
      , Ge = !1
      , en = 0
      , Ia = 0
      , ha = null
      , Zd = 0;
    function Tl() {
        throw Error(o(321))
    }
    function Zi(l, t) {
        if (t === null)
            return !1;
        for (var e = 0; e < t.length && e < l.length; e++)
            if (!it(l[e], t[e]))
                return !1;
        return !0
    }
    function wi(l, t, e, a, u, n) {
        return Qt = n,
        J = t,
        t.memoizedState = null,
        t.updateQueue = null,
        t.lanes = 0,
        N.H = l === null || l.memoizedState === null ? po : ic,
        Ge = !1,
        n = e(a, u),
        Ge = !1,
        ma && (n = Ys(t, e, a, u)),
        Bs(l),
        n
    }
    function Bs(l) {
        N.H = tu;
        var t = ol !== null && ol.next !== null;
        if (Qt = 0,
        Ml = ol = J = null,
        tn = !1,
        Ia = 0,
        ha = null,
        t)
            throw Error(o(300));
        l === null || _l || (l = l.dependencies,
        l !== null && Ku(l) && (_l = !0))
    }
    function Ys(l, t, e, a) {
        J = l;
        var u = 0;
        do {
            if (ma && (ha = null),
            Ia = 0,
            ma = !1,
            25 <= u)
                throw Error(o(301));
            if (u += 1,
            Ml = ol = null,
            l.updateQueue != null) {
                var n = l.updateQueue;
                n.lastEffect = null,
                n.events = null,
                n.stores = null,
                n.memoCache != null && (n.memoCache.index = 0)
            }
            N.H = Ao,
            n = t(e, a)
        } while (ma);
        return n
    }
    function wd() {
        var l = N.H
          , t = l.useState()[0];
        return t = typeof t.then == "function" ? Pa(t) : t,
        l = l.useState()[0],
        (ol !== null ? ol.memoizedState : null) !== l && (J.flags |= 1024),
        t
    }
    function Ki() {
        var l = en !== 0;
        return en = 0,
        l
    }
    function Ji(l, t, e) {
        t.updateQueue = l.updateQueue,
        t.flags &= -2053,
        l.lanes &= ~e
    }
    function $i(l) {
        if (tn) {
            for (l = l.memoizedState; l !== null; ) {
                var t = l.queue;
                t !== null && (t.pending = null),
                l = l.next
            }
            tn = !1
        }
        Qt = 0,
        Ml = ol = J = null,
        ma = !1,
        Ia = en = 0,
        ha = null
    }
    function Kl() {
        var l = {
            memoizedState: null,
            baseState: null,
            baseQueue: null,
            queue: null,
            next: null
        };
        return Ml === null ? J.memoizedState = Ml = l : Ml = Ml.next = l,
        Ml
    }
    function zl() {
        if (ol === null) {
            var l = J.alternate;
            l = l !== null ? l.memoizedState : null
        } else
            l = ol.next;
        var t = Ml === null ? J.memoizedState : Ml.next;
        if (t !== null)
            Ml = t,
            ol = l;
        else {
            if (l === null)
                throw J.alternate === null ? Error(o(467)) : Error(o(310));
            ol = l,
            l = {
                memoizedState: ol.memoizedState,
                baseState: ol.baseState,
                baseQueue: ol.baseQueue,
                queue: ol.queue,
                next: null
            },
            Ml === null ? J.memoizedState = Ml = l : Ml = Ml.next = l
        }
        return Ml
    }
    function an() {
        return {
            lastEffect: null,
            events: null,
            stores: null,
            memoCache: null
        }
    }
    function Pa(l) {
        var t = Ia;
        return Ia += 1,
        ha === null && (ha = []),
        l = Ds(ha, l, t),
        t = J,
        (Ml === null ? t.memoizedState : Ml.next) === null && (t = t.alternate,
        N.H = t === null || t.memoizedState === null ? po : ic),
        l
    }
    function un(l) {
        if (l !== null && typeof l == "object") {
            if (typeof l.then == "function")
                return Pa(l);
            if (l.$$typeof === Rl)
                return Gl(l)
        }
        throw Error(o(438, String(l)))
    }
    function ki(l) {
        var t = null
          , e = J.updateQueue;
        if (e !== null && (t = e.memoCache),
        t == null) {
            var a = J.alternate;
            a !== null && (a = a.updateQueue,
            a !== null && (a = a.memoCache,
            a != null && (t = {
                data: a.data.map(function(u) {
                    return u.slice()
                }),
                index: 0
            })))
        }
        if (t == null && (t = {
            data: [],
            index: 0
        }),
        e === null && (e = an(),
        J.updateQueue = e),
        e.memoCache = t,
        e = t.data[t.index],
        e === void 0)
            for (e = t.data[t.index] = Array(l),
            a = 0; a < l; a++)
                e[a] = kl;
        return t.index++,
        e
    }
    function Vt(l, t) {
        return typeof t == "function" ? t(l) : t
    }
    function nn(l) {
        var t = zl();
        return Fi(t, ol, l)
    }
    function Fi(l, t, e) {
        var a = l.queue;
        if (a === null)
            throw Error(o(311));
        a.lastRenderedReducer = e;
        var u = l.baseQueue
          , n = a.pending;
        if (n !== null) {
            if (u !== null) {
                var i = u.next;
                u.next = n.next,
                n.next = i
            }
            t.baseQueue = u = n,
            a.pending = null
        }
        if (n = l.baseState,
        u === null)
            l.memoizedState = n;
        else {
            t = u.next;
            var c = i = null
              , s = null
              , g = t
              , x = !1;
            do {
                var O = g.lane & -536870913;
                if (O !== g.lane ? (I & O) === O : (Qt & O) === O) {
                    var S = g.revertLane;
                    if (S === 0)
                        s !== null && (s = s.next = {
                            lane: 0,
                            revertLane: 0,
                            gesture: null,
                            action: g.action,
                            hasEagerState: g.hasEagerState,
                            eagerState: g.eagerState,
                            next: null
                        }),
                        O === fa && (x = !0);
                    else if ((Qt & S) === S) {
                        g = g.next,
                        S === fa && (x = !0);
                        continue
                    } else
                        O = {
                            lane: 0,
                            revertLane: g.revertLane,
                            gesture: null,
                            action: g.action,
                            hasEagerState: g.hasEagerState,
                            eagerState: g.eagerState,
                            next: null
                        },
                        s === null ? (c = s = O,
                        i = n) : s = s.next = O,
                        J.lanes |= S,
                        me |= S;
                    O = g.action,
                    Ge && e(n, O),
                    n = g.hasEagerState ? g.eagerState : e(n, O)
                } else
                    S = {
                        lane: O,
                        revertLane: g.revertLane,
                        gesture: g.gesture,
                        action: g.action,
                        hasEagerState: g.hasEagerState,
                        eagerState: g.eagerState,
                        next: null
                    },
                    s === null ? (c = s = S,
                    i = n) : s = s.next = S,
                    J.lanes |= O,
                    me |= O;
                g = g.next
            } while (g !== null && g !== t);
            if (s === null ? i = n : s.next = c,
            !it(n, l.memoizedState) && (_l = !0,
            x && (e = sa,
            e !== null)))
                throw e;
            l.memoizedState = n,
            l.baseState = i,
            l.baseQueue = s,
            a.lastRenderedState = n
        }
        return u === null && (a.lanes = 0),
        [l.memoizedState, a.dispatch]
    }
    function Wi(l) {
        var t = zl()
          , e = t.queue;
        if (e === null)
            throw Error(o(311));
        e.lastRenderedReducer = l;
        var a = e.dispatch
          , u = e.pending
          , n = t.memoizedState;
        if (u !== null) {
            e.pending = null;
            var i = u = u.next;
            do
                n = l(n, i.action),
                i = i.next;
            while (i !== u);
            it(n, t.memoizedState) || (_l = !0),
            t.memoizedState = n,
            t.baseQueue === null && (t.baseState = n),
            e.lastRenderedState = n
        }
        return [n, a]
    }
    function qs(l, t, e) {
        var a = J
          , u = zl()
          , n = ll;
        if (n) {
            if (e === void 0)
                throw Error(o(407));
            e = e()
        } else
            e = t();
        var i = !it((ol || u).memoizedState, e);
        if (i && (u.memoizedState = e,
        _l = !0),
        u = u.queue,
        lc(Qs.bind(null, a, u, l), [l]),
        u.getSnapshot !== t || i || Ml !== null && Ml.memoizedState.tag & 1) {
            if (a.flags |= 2048,
            ya(9, {
                destroy: void 0
            }, Xs.bind(null, a, u, e, t), null),
            yl === null)
                throw Error(o(349));
            n || (Qt & 127) !== 0 || Gs(a, t, e)
        }
        return e
    }
    function Gs(l, t, e) {
        l.flags |= 16384,
        l = {
            getSnapshot: t,
            value: e
        },
        t = J.updateQueue,
        t === null ? (t = an(),
        J.updateQueue = t,
        t.stores = [l]) : (e = t.stores,
        e === null ? t.stores = [l] : e.push(l))
    }
    function Xs(l, t, e, a) {
        t.value = e,
        t.getSnapshot = a,
        Vs(t) && Zs(l)
    }
    function Qs(l, t, e) {
        return e(function() {
            Vs(t) && Zs(l)
        })
    }
    function Vs(l) {
        var t = l.getSnapshot;
        l = l.value;
        try {
            var e = t();
            return !it(l, e)
        } catch {
            return !0
        }
    }
    function Zs(l) {
        var t = je(l, 2);
        t !== null && et(t, l, 2)
    }
    function Ii(l) {
        var t = Kl();
        if (typeof l == "function") {
            var e = l;
            if (l = e(),
            Ge) {
                Pt(!0);
                try {
                    e()
                } finally {
                    Pt(!1)
                }
            }
        }
        return t.memoizedState = t.baseState = l,
        t.queue = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: Vt,
            lastRenderedState: l
        },
        t
    }
    function ws(l, t, e, a) {
        return l.baseState = e,
        Fi(l, ol, typeof a == "function" ? a : Vt)
    }
    function Kd(l, t, e, a, u) {
        if (sn(l))
            throw Error(o(485));
        if (l = t.action,
        l !== null) {
            var n = {
                payload: u,
                action: l,
                next: null,
                isTransition: !0,
                status: "pending",
                value: null,
                reason: null,
                listeners: [],
                then: function(i) {
                    n.listeners.push(i)
                }
            };
            N.T !== null ? e(!0) : n.isTransition = !1,
            a(n),
            e = t.pending,
            e === null ? (n.next = t.pending = n,
            Ks(t, n)) : (n.next = e.next,
            t.pending = e.next = n)
        }
    }
    function Ks(l, t) {
        var e = t.action
          , a = t.payload
          , u = l.state;
        if (t.isTransition) {
            var n = N.T
              , i = {};
            N.T = i;
            try {
                var c = e(u, a)
                  , s = N.S;
                s !== null && s(i, c),
                Js(l, t, c)
            } catch (g) {
                Pi(l, t, g)
            } finally {
                n !== null && i.types !== null && (n.types = i.types),
                N.T = n
            }
        } else
            try {
                n = e(u, a),
                Js(l, t, n)
            } catch (g) {
                Pi(l, t, g)
            }
    }
    function Js(l, t, e) {
        e !== null && typeof e == "object" && typeof e.then == "function" ? e.then(function(a) {
            $s(l, t, a)
        }, function(a) {
            return Pi(l, t, a)
        }) : $s(l, t, e)
    }
    function $s(l, t, e) {
        t.status = "fulfilled",
        t.value = e,
        ks(t),
        l.state = e,
        t = l.pending,
        t !== null && (e = t.next,
        e === t ? l.pending = null : (e = e.next,
        t.next = e,
        Ks(l, e)))
    }
    function Pi(l, t, e) {
        var a = l.pending;
        if (l.pending = null,
        a !== null) {
            a = a.next;
            do
                t.status = "rejected",
                t.reason = e,
                ks(t),
                t = t.next;
            while (t !== a)
        }
        l.action = null
    }
    function ks(l) {
        l = l.listeners;
        for (var t = 0; t < l.length; t++)
            (0,
            l[t])()
    }
    function Fs(l, t) {
        return t
    }
    function Ws(l, t) {
        if (ll) {
            var e = yl.formState;
            if (e !== null) {
                l: {
                    var a = J;
                    if (ll) {
                        if (gl) {
                            t: {
                                for (var u = gl, n = pt; u.nodeType !== 8; ) {
                                    if (!n) {
                                        u = null;
                                        break t
                                    }
                                    if (u = Tt(u.nextSibling),
                                    u === null) {
                                        u = null;
                                        break t
                                    }
                                }
                                n = u.data,
                                u = n === "F!" || n === "F" ? u : null
                            }
                            if (u) {
                                gl = Tt(u.nextSibling),
                                a = u.data === "F!";
                                break l
                            }
                        }
                        ue(a)
                    }
                    a = !1
                }
                a && (t = e[0])
            }
        }
        return e = Kl(),
        e.memoizedState = e.baseState = t,
        a = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: Fs,
            lastRenderedState: t
        },
        e.queue = a,
        e = go.bind(null, J, a),
        a.dispatch = e,
        a = Ii(!1),
        n = nc.bind(null, J, !1, a.queue),
        a = Kl(),
        u = {
            state: t,
            dispatch: null,
            action: l,
            pending: null
        },
        a.queue = u,
        e = Kd.bind(null, J, u, n, e),
        u.dispatch = e,
        a.memoizedState = l,
        [t, e, !1]
    }
    function Is(l) {
        var t = zl();
        return Ps(t, ol, l)
    }
    function Ps(l, t, e) {
        if (t = Fi(l, t, Fs)[0],
        l = nn(Vt)[0],
        typeof t == "object" && t !== null && typeof t.then == "function")
            try {
                var a = Pa(t)
            } catch (i) {
                throw i === oa ? ku : i
            }
        else
            a = t;
        t = zl();
        var u = t.queue
          , n = u.dispatch;
        return e !== t.memoizedState && (J.flags |= 2048,
        ya(9, {
            destroy: void 0
        }, Jd.bind(null, u, e), null)),
        [a, n, l]
    }
    function Jd(l, t) {
        l.action = t
    }
    function lo(l) {
        var t = zl()
          , e = ol;
        if (e !== null)
            return Ps(t, e, l);
        zl(),
        t = t.memoizedState,
        e = zl();
        var a = e.queue.dispatch;
        return e.memoizedState = l,
        [t, a, !1]
    }
    function ya(l, t, e, a) {
        return l = {
            tag: l,
            create: e,
            deps: a,
            inst: t,
            next: null
        },
        t = J.updateQueue,
        t === null && (t = an(),
        J.updateQueue = t),
        e = t.lastEffect,
        e === null ? t.lastEffect = l.next = l : (a = e.next,
        e.next = l,
        l.next = a,
        t.lastEffect = l),
        l
    }
    function to() {
        return zl().memoizedState
    }
    function cn(l, t, e, a) {
        var u = Kl();
        J.flags |= l,
        u.memoizedState = ya(1 | t, {
            destroy: void 0
        }, e, a === void 0 ? null : a)
    }
    function fn(l, t, e, a) {
        var u = zl();
        a = a === void 0 ? null : a;
        var n = u.memoizedState.inst;
        ol !== null && a !== null && Zi(a, ol.memoizedState.deps) ? u.memoizedState = ya(t, n, e, a) : (J.flags |= l,
        u.memoizedState = ya(1 | t, n, e, a))
    }
    function eo(l, t) {
        cn(8390656, 8, l, t)
    }
    function lc(l, t) {
        fn(2048, 8, l, t)
    }
    function $d(l) {
        J.flags |= 4;
        var t = J.updateQueue;
        if (t === null)
            t = an(),
            J.updateQueue = t,
            t.events = [l];
        else {
            var e = t.events;
            e === null ? t.events = [l] : e.push(l)
        }
    }
    function ao(l) {
        var t = zl().memoizedState;
        return $d({
            ref: t,
            nextImpl: l
        }),
        function() {
            if ((al & 2) !== 0)
                throw Error(o(440));
            return t.impl.apply(void 0, arguments)
        }
    }
    function uo(l, t) {
        return fn(4, 2, l, t)
    }
    function no(l, t) {
        return fn(4, 4, l, t)
    }
    function io(l, t) {
        if (typeof t == "function") {
            l = l();
            var e = t(l);
            return function() {
                typeof e == "function" ? e() : t(null)
            }
        }
        if (t != null)
            return l = l(),
            t.current = l,
            function() {
                t.current = null
            }
    }
    function co(l, t, e) {
        e = e != null ? e.concat([l]) : null,
        fn(4, 4, io.bind(null, t, l), e)
    }
    function tc() {}
    function fo(l, t) {
        var e = zl();
        t = t === void 0 ? null : t;
        var a = e.memoizedState;
        return t !== null && Zi(t, a[1]) ? a[0] : (e.memoizedState = [l, t],
        l)
    }
    function so(l, t) {
        var e = zl();
        t = t === void 0 ? null : t;
        var a = e.memoizedState;
        if (t !== null && Zi(t, a[1]))
            return a[0];
        if (a = l(),
        Ge) {
            Pt(!0);
            try {
                l()
            } finally {
                Pt(!1)
            }
        }
        return e.memoizedState = [a, t],
        a
    }
    function ec(l, t, e) {
        return e === void 0 || (Qt & 1073741824) !== 0 && (I & 261930) === 0 ? l.memoizedState = t : (l.memoizedState = e,
        l = rr(),
        J.lanes |= l,
        me |= l,
        e)
    }
    function oo(l, t, e, a) {
        return it(e, t) ? e : da.current !== null ? (l = ec(l, e, a),
        it(l, t) || (_l = !0),
        l) : (Qt & 42) === 0 || (Qt & 1073741824) !== 0 && (I & 261930) === 0 ? (_l = !0,
        l.memoizedState = e) : (l = rr(),
        J.lanes |= l,
        me |= l,
        t)
    }
    function ro(l, t, e, a, u) {
        var n = R.p;
        R.p = n !== 0 && 8 > n ? n : 8;
        var i = N.T
          , c = {};
        N.T = c,
        nc(l, !1, t, e);
        try {
            var s = u()
              , g = N.S;
            if (g !== null && g(c, s),
            s !== null && typeof s == "object" && typeof s.then == "function") {
                var x = Vd(s, a);
                lu(l, t, x, dt(l))
            } else
                lu(l, t, a, dt(l))
        } catch (O) {
            lu(l, t, {
                then: function() {},
                status: "rejected",
                reason: O
            }, dt())
        } finally {
            R.p = n,
            i !== null && c.types !== null && (i.types = c.types),
            N.T = i
        }
    }
    function kd() {}
    function ac(l, t, e, a) {
        if (l.tag !== 5)
            throw Error(o(476));
        var u = mo(l).queue;
        ro(l, u, t, V, e === null ? kd : function() {
            return ho(l),
            e(a)
        }
        )
    }
    function mo(l) {
        var t = l.memoizedState;
        if (t !== null)
            return t;
        t = {
            memoizedState: V,
            baseState: V,
            baseQueue: null,
            queue: {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: Vt,
                lastRenderedState: V
            },
            next: null
        };
        var e = {};
        return t.next = {
            memoizedState: e,
            baseState: e,
            baseQueue: null,
            queue: {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: Vt,
                lastRenderedState: e
            },
            next: null
        },
        l.memoizedState = t,
        l = l.alternate,
        l !== null && (l.memoizedState = t),
        t
    }
    function ho(l) {
        var t = mo(l);
        t.next === null && (t = l.alternate.memoizedState),
        lu(l, t.next.queue, {}, dt())
    }
    function uc() {
        return Gl(gu)
    }
    function yo() {
        return zl().memoizedState
    }
    function vo() {
        return zl().memoizedState
    }
    function Fd(l) {
        for (var t = l.return; t !== null; ) {
            switch (t.tag) {
            case 24:
            case 3:
                var e = dt();
                l = ce(e);
                var a = fe(t, l, e);
                a !== null && (et(a, t, e),
                ka(a, t, e)),
                t = {
                    cache: Ri()
                },
                l.payload = t;
                return
            }
            t = t.return
        }
    }
    function Wd(l, t, e) {
        var a = dt();
        e = {
            lane: a,
            revertLane: 0,
            gesture: null,
            action: e,
            hasEagerState: !1,
            eagerState: null,
            next: null
        },
        sn(l) ? bo(t, e) : (e = Ti(l, t, e, a),
        e !== null && (et(e, l, a),
        So(e, t, a)))
    }
    function go(l, t, e) {
        var a = dt();
        lu(l, t, e, a)
    }
    function lu(l, t, e, a) {
        var u = {
            lane: a,
            revertLane: 0,
            gesture: null,
            action: e,
            hasEagerState: !1,
            eagerState: null,
            next: null
        };
        if (sn(l))
            bo(t, u);
        else {
            var n = l.alternate;
            if (l.lanes === 0 && (n === null || n.lanes === 0) && (n = t.lastRenderedReducer,
            n !== null))
                try {
                    var i = t.lastRenderedState
                      , c = n(i, e);
                    if (u.hasEagerState = !0,
                    u.eagerState = c,
                    it(c, i))
                        return Qu(l, t, u, 0),
                        yl === null && Xu(),
                        !1
                } catch {} finally {}
            if (e = Ti(l, t, u, a),
            e !== null)
                return et(e, l, a),
                So(e, t, a),
                !0
        }
        return !1
    }
    function nc(l, t, e, a) {
        if (a = {
            lane: 2,
            revertLane: Bc(),
            gesture: null,
            action: a,
            hasEagerState: !1,
            eagerState: null,
            next: null
        },
        sn(l)) {
            if (t)
                throw Error(o(479))
        } else
            t = Ti(l, e, a, 2),
            t !== null && et(t, l, 2)
    }
    function sn(l) {
        var t = l.alternate;
        return l === J || t !== null && t === J
    }
    function bo(l, t) {
        ma = tn = !0;
        var e = l.pending;
        e === null ? t.next = t : (t.next = e.next,
        e.next = t),
        l.pending = t
    }
    function So(l, t, e) {
        if ((e & 4194048) !== 0) {
            var a = t.lanes;
            a &= l.pendingLanes,
            e |= a,
            t.lanes = e,
            Ef(l, e)
        }
    }
    var tu = {
        readContext: Gl,
        use: un,
        useCallback: Tl,
        useContext: Tl,
        useEffect: Tl,
        useImperativeHandle: Tl,
        useLayoutEffect: Tl,
        useInsertionEffect: Tl,
        useMemo: Tl,
        useReducer: Tl,
        useRef: Tl,
        useState: Tl,
        useDebugValue: Tl,
        useDeferredValue: Tl,
        useTransition: Tl,
        useSyncExternalStore: Tl,
        useId: Tl,
        useHostTransitionStatus: Tl,
        useFormState: Tl,
        useActionState: Tl,
        useOptimistic: Tl,
        useMemoCache: Tl,
        useCacheRefresh: Tl
    };
    tu.useEffectEvent = Tl;
    var po = {
        readContext: Gl,
        use: un,
        useCallback: function(l, t) {
            return Kl().memoizedState = [l, t === void 0 ? null : t],
            l
        },
        useContext: Gl,
        useEffect: eo,
        useImperativeHandle: function(l, t, e) {
            e = e != null ? e.concat([l]) : null,
            cn(4194308, 4, io.bind(null, t, l), e)
        },
        useLayoutEffect: function(l, t) {
            return cn(4194308, 4, l, t)
        },
        useInsertionEffect: function(l, t) {
            cn(4, 2, l, t)
        },
        useMemo: function(l, t) {
            var e = Kl();
            t = t === void 0 ? null : t;
            var a = l();
            if (Ge) {
                Pt(!0);
                try {
                    l()
                } finally {
                    Pt(!1)
                }
            }
            return e.memoizedState = [a, t],
            a
        },
        useReducer: function(l, t, e) {
            var a = Kl();
            if (e !== void 0) {
                var u = e(t);
                if (Ge) {
                    Pt(!0);
                    try {
                        e(t)
                    } finally {
                        Pt(!1)
                    }
                }
            } else
                u = t;
            return a.memoizedState = a.baseState = u,
            l = {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: l,
                lastRenderedState: u
            },
            a.queue = l,
            l = l.dispatch = Wd.bind(null, J, l),
            [a.memoizedState, l]
        },
        useRef: function(l) {
            var t = Kl();
            return l = {
                current: l
            },
            t.memoizedState = l
        },
        useState: function(l) {
            l = Ii(l);
            var t = l.queue
              , e = go.bind(null, J, t);
            return t.dispatch = e,
            [l.memoizedState, e]
        },
        useDebugValue: tc,
        useDeferredValue: function(l, t) {
            var e = Kl();
            return ec(e, l, t)
        },
        useTransition: function() {
            var l = Ii(!1);
            return l = ro.bind(null, J, l.queue, !0, !1),
            Kl().memoizedState = l,
            [!1, l]
        },
        useSyncExternalStore: function(l, t, e) {
            var a = J
              , u = Kl();
            if (ll) {
                if (e === void 0)
                    throw Error(o(407));
                e = e()
            } else {
                if (e = t(),
                yl === null)
                    throw Error(o(349));
                (I & 127) !== 0 || Gs(a, t, e)
            }
            u.memoizedState = e;
            var n = {
                value: e,
                getSnapshot: t
            };
            return u.queue = n,
            eo(Qs.bind(null, a, n, l), [l]),
            a.flags |= 2048,
            ya(9, {
                destroy: void 0
            }, Xs.bind(null, a, n, e, t), null),
            e
        },
        useId: function() {
            var l = Kl()
              , t = yl.identifierPrefix;
            if (ll) {
                var e = _t
                  , a = Mt;
                e = (a & ~(1 << 32 - nt(a) - 1)).toString(32) + e,
                t = "_" + t + "R_" + e,
                e = en++,
                0 < e && (t += "H" + e.toString(32)),
                t += "_"
            } else
                e = Zd++,
                t = "_" + t + "r_" + e.toString(32) + "_";
            return l.memoizedState = t
        },
        useHostTransitionStatus: uc,
        useFormState: Ws,
        useActionState: Ws,
        useOptimistic: function(l) {
            var t = Kl();
            t.memoizedState = t.baseState = l;
            var e = {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: null,
                lastRenderedState: null
            };
            return t.queue = e,
            t = nc.bind(null, J, !0, e),
            e.dispatch = t,
            [l, t]
        },
        useMemoCache: ki,
        useCacheRefresh: function() {
            return Kl().memoizedState = Fd.bind(null, J)
        },
        useEffectEvent: function(l) {
            var t = Kl()
              , e = {
                impl: l
            };
            return t.memoizedState = e,
            function() {
                if ((al & 2) !== 0)
                    throw Error(o(440));
                return e.impl.apply(void 0, arguments)
            }
        }
    }
      , ic = {
        readContext: Gl,
        use: un,
        useCallback: fo,
        useContext: Gl,
        useEffect: lc,
        useImperativeHandle: co,
        useInsertionEffect: uo,
        useLayoutEffect: no,
        useMemo: so,
        useReducer: nn,
        useRef: to,
        useState: function() {
            return nn(Vt)
        },
        useDebugValue: tc,
        useDeferredValue: function(l, t) {
            var e = zl();
            return oo(e, ol.memoizedState, l, t)
        },
        useTransition: function() {
            var l = nn(Vt)[0]
              , t = zl().memoizedState;
            return [typeof l == "boolean" ? l : Pa(l), t]
        },
        useSyncExternalStore: qs,
        useId: yo,
        useHostTransitionStatus: uc,
        useFormState: Is,
        useActionState: Is,
        useOptimistic: function(l, t) {
            var e = zl();
            return ws(e, ol, l, t)
        },
        useMemoCache: ki,
        useCacheRefresh: vo
    };
    ic.useEffectEvent = ao;
    var Ao = {
        readContext: Gl,
        use: un,
        useCallback: fo,
        useContext: Gl,
        useEffect: lc,
        useImperativeHandle: co,
        useInsertionEffect: uo,
        useLayoutEffect: no,
        useMemo: so,
        useReducer: Wi,
        useRef: to,
        useState: function() {
            return Wi(Vt)
        },
        useDebugValue: tc,
        useDeferredValue: function(l, t) {
            var e = zl();
            return ol === null ? ec(e, l, t) : oo(e, ol.memoizedState, l, t)
        },
        useTransition: function() {
            var l = Wi(Vt)[0]
              , t = zl().memoizedState;
            return [typeof l == "boolean" ? l : Pa(l), t]
        },
        useSyncExternalStore: qs,
        useId: yo,
        useHostTransitionStatus: uc,
        useFormState: lo,
        useActionState: lo,
        useOptimistic: function(l, t) {
            var e = zl();
            return ol !== null ? ws(e, ol, l, t) : (e.baseState = l,
            [l, e.queue.dispatch])
        },
        useMemoCache: ki,
        useCacheRefresh: vo
    };
    Ao.useEffectEvent = ao;
    function cc(l, t, e, a) {
        t = l.memoizedState,
        e = e(a, t),
        e = e == null ? t : M({}, t, e),
        l.memoizedState = e,
        l.lanes === 0 && (l.updateQueue.baseState = e)
    }
    var fc = {
        enqueueSetState: function(l, t, e) {
            l = l._reactInternals;
            var a = dt()
              , u = ce(a);
            u.payload = t,
            e != null && (u.callback = e),
            t = fe(l, u, a),
            t !== null && (et(t, l, a),
            ka(t, l, a))
        },
        enqueueReplaceState: function(l, t, e) {
            l = l._reactInternals;
            var a = dt()
              , u = ce(a);
            u.tag = 1,
            u.payload = t,
            e != null && (u.callback = e),
            t = fe(l, u, a),
            t !== null && (et(t, l, a),
            ka(t, l, a))
        },
        enqueueForceUpdate: function(l, t) {
            l = l._reactInternals;
            var e = dt()
              , a = ce(e);
            a.tag = 2,
            t != null && (a.callback = t),
            t = fe(l, a, e),
            t !== null && (et(t, l, e),
            ka(t, l, e))
        }
    };
    function To(l, t, e, a, u, n, i) {
        return l = l.stateNode,
        typeof l.shouldComponentUpdate == "function" ? l.shouldComponentUpdate(a, n, i) : t.prototype && t.prototype.isPureReactComponent ? !Xa(e, a) || !Xa(u, n) : !0
    }
    function Eo(l, t, e, a) {
        l = t.state,
        typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(e, a),
        typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(e, a),
        t.state !== l && fc.enqueueReplaceState(t, t.state, null)
    }
    function Xe(l, t) {
        var e = t;
        if ("ref"in t) {
            e = {};
            for (var a in t)
                a !== "ref" && (e[a] = t[a])
        }
        if (l = l.defaultProps) {
            e === t && (e = M({}, e));
            for (var u in l)
                e[u] === void 0 && (e[u] = l[u])
        }
        return e
    }
    function xo(l) {
        Gu(l)
    }
    function No(l) {
        console.error(l)
    }
    function zo(l) {
        Gu(l)
    }
    function on(l, t) {
        try {
            var e = l.onUncaughtError;
            e(t.value, {
                componentStack: t.stack
            })
        } catch (a) {
            setTimeout(function() {
                throw a
            })
        }
    }
    function Oo(l, t, e) {
        try {
            var a = l.onCaughtError;
            a(e.value, {
                componentStack: e.stack,
                errorBoundary: t.tag === 1 ? t.stateNode : null
            })
        } catch (u) {
            setTimeout(function() {
                throw u
            })
        }
    }
    function sc(l, t, e) {
        return e = ce(e),
        e.tag = 3,
        e.payload = {
            element: null
        },
        e.callback = function() {
            on(l, t)
        }
        ,
        e
    }
    function Do(l) {
        return l = ce(l),
        l.tag = 3,
        l
    }
    function Mo(l, t, e, a) {
        var u = e.type.getDerivedStateFromError;
        if (typeof u == "function") {
            var n = a.value;
            l.payload = function() {
                return u(n)
            }
            ,
            l.callback = function() {
                Oo(t, e, a)
            }
        }
        var i = e.stateNode;
        i !== null && typeof i.componentDidCatch == "function" && (l.callback = function() {
            Oo(t, e, a),
            typeof u != "function" && (he === null ? he = new Set([this]) : he.add(this));
            var c = a.stack;
            this.componentDidCatch(a.value, {
                componentStack: c !== null ? c : ""
            })
        }
        )
    }
    function Id(l, t, e, a, u) {
        if (e.flags |= 32768,
        a !== null && typeof a == "object" && typeof a.then == "function") {
            if (t = e.alternate,
            t !== null && ca(t, e, u, !0),
            e = ft.current,
            e !== null) {
                switch (e.tag) {
                case 31:
                case 13:
                    return At === null ? Tn() : e.alternate === null && El === 0 && (El = 3),
                    e.flags &= -257,
                    e.flags |= 65536,
                    e.lanes = u,
                    a === Fu ? e.flags |= 16384 : (t = e.updateQueue,
                    t === null ? e.updateQueue = new Set([a]) : t.add(a),
                    Uc(l, a, u)),
                    !1;
                case 22:
                    return e.flags |= 65536,
                    a === Fu ? e.flags |= 16384 : (t = e.updateQueue,
                    t === null ? (t = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([a])
                    },
                    e.updateQueue = t) : (e = t.retryQueue,
                    e === null ? t.retryQueue = new Set([a]) : e.add(a)),
                    Uc(l, a, u)),
                    !1
                }
                throw Error(o(435, e.tag))
            }
            return Uc(l, a, u),
            Tn(),
            !1
        }
        if (ll)
            return t = ft.current,
            t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256),
            t.flags |= 65536,
            t.lanes = u,
            a !== Di && (l = Error(o(422), {
                cause: a
            }),
            Za(gt(l, e)))) : (a !== Di && (t = Error(o(423), {
                cause: a
            }),
            Za(gt(t, e))),
            l = l.current.alternate,
            l.flags |= 65536,
            u &= -u,
            l.lanes |= u,
            a = gt(a, e),
            u = sc(l.stateNode, a, u),
            qi(l, u),
            El !== 4 && (El = 2)),
            !1;
        var n = Error(o(520), {
            cause: a
        });
        if (n = gt(n, e),
        su === null ? su = [n] : su.push(n),
        El !== 4 && (El = 2),
        t === null)
            return !0;
        a = gt(a, e),
        e = t;
        do {
            switch (e.tag) {
            case 3:
                return e.flags |= 65536,
                l = u & -u,
                e.lanes |= l,
                l = sc(e.stateNode, a, l),
                qi(e, l),
                !1;
            case 1:
                if (t = e.type,
                n = e.stateNode,
                (e.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (he === null || !he.has(n))))
                    return e.flags |= 65536,
                    u &= -u,
                    e.lanes |= u,
                    u = Do(u),
                    Mo(u, l, e, a),
                    qi(e, u),
                    !1
            }
            e = e.return
        } while (e !== null);
        return !1
    }
    var oc = Error(o(461))
      , _l = !1;
    function Xl(l, t, e, a) {
        t.child = l === null ? Cs(t, null, e, a) : qe(t, l.child, e, a)
    }
    function _o(l, t, e, a, u) {
        e = e.render;
        var n = t.ref;
        if ("ref"in a) {
            var i = {};
            for (var c in a)
                c !== "ref" && (i[c] = a[c])
        } else
            i = a;
        return He(t),
        a = wi(l, t, e, i, n, u),
        c = Ki(),
        l !== null && !_l ? (Ji(l, t, u),
        Zt(l, t, u)) : (ll && c && zi(t),
        t.flags |= 1,
        Xl(l, t, a, u),
        t.child)
    }
    function jo(l, t, e, a, u) {
        if (l === null) {
            var n = e.type;
            return typeof n == "function" && !Ei(n) && n.defaultProps === void 0 && e.compare === null ? (t.tag = 15,
            t.type = n,
            Co(l, t, n, a, u)) : (l = Zu(e.type, null, a, t, t.mode, u),
            l.ref = t.ref,
            l.return = t,
            t.child = l)
        }
        if (n = l.child,
        !bc(l, u)) {
            var i = n.memoizedProps;
            if (e = e.compare,
            e = e !== null ? e : Xa,
            e(i, a) && l.ref === t.ref)
                return Zt(l, t, u)
        }
        return t.flags |= 1,
        l = Yt(n, a),
        l.ref = t.ref,
        l.return = t,
        t.child = l
    }
    function Co(l, t, e, a, u) {
        if (l !== null) {
            var n = l.memoizedProps;
            if (Xa(n, a) && l.ref === t.ref)
                if (_l = !1,
                t.pendingProps = a = n,
                bc(l, u))
                    (l.flags & 131072) !== 0 && (_l = !0);
                else
                    return t.lanes = l.lanes,
                    Zt(l, t, u)
        }
        return rc(l, t, e, a, u)
    }
    function Ro(l, t, e, a) {
        var u = a.children
          , n = l !== null ? l.memoizedState : null;
        if (l === null && t.stateNode === null && (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null
        }),
        a.mode === "hidden") {
            if ((t.flags & 128) !== 0) {
                if (n = n !== null ? n.baseLanes | e : e,
                l !== null) {
                    for (a = t.child = l.child,
                    u = 0; a !== null; )
                        u = u | a.lanes | a.childLanes,
                        a = a.sibling;
                    a = u & ~n
                } else
                    a = 0,
                    t.child = null;
                return Uo(l, t, n, e, a)
            }
            if ((e & 536870912) !== 0)
                t.memoizedState = {
                    baseLanes: 0,
                    cachePool: null
                },
                l !== null && $u(t, n !== null ? n.cachePool : null),
                n !== null ? Hs(t, n) : Xi(),
                Ls(t);
            else
                return a = t.lanes = 536870912,
                Uo(l, t, n !== null ? n.baseLanes | e : e, e, a)
        } else
            n !== null ? ($u(t, n.cachePool),
            Hs(t, n),
            oe(),
            t.memoizedState = null) : (l !== null && $u(t, null),
            Xi(),
            oe());
        return Xl(l, t, u, e),
        t.child
    }
    function eu(l, t) {
        return l !== null && l.tag === 22 || t.stateNode !== null || (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null
        }),
        t.sibling
    }
    function Uo(l, t, e, a, u) {
        var n = Hi();
        return n = n === null ? null : {
            parent: Dl._currentValue,
            pool: n
        },
        t.memoizedState = {
            baseLanes: e,
            cachePool: n
        },
        l !== null && $u(t, null),
        Xi(),
        Ls(t),
        l !== null && ca(l, t, a, !0),
        t.childLanes = u,
        null
    }
    function rn(l, t) {
        return t = mn({
            mode: t.mode,
            children: t.children
        }, l.mode),
        t.ref = l.ref,
        l.child = t,
        t.return = l,
        t
    }
    function Ho(l, t, e) {
        return qe(t, l.child, null, e),
        l = rn(t, t.pendingProps),
        l.flags |= 2,
        st(t),
        t.memoizedState = null,
        l
    }
    function Pd(l, t, e) {
        var a = t.pendingProps
          , u = (t.flags & 128) !== 0;
        if (t.flags &= -129,
        l === null) {
            if (ll) {
                if (a.mode === "hidden")
                    return l = rn(t, a),
                    t.lanes = 536870912,
                    eu(null, l);
                if (Vi(t),
                (l = gl) ? (l = Jr(l, pt),
                l = l !== null && l.data === "&" ? l : null,
                l !== null && (t.memoizedState = {
                    dehydrated: l,
                    treeContext: ee !== null ? {
                        id: Mt,
                        overflow: _t
                    } : null,
                    retryLane: 536870912,
                    hydrationErrors: null
                },
                e = gs(l),
                e.return = t,
                t.child = e,
                ql = t,
                gl = null)) : l = null,
                l === null)
                    throw ue(t);
                return t.lanes = 536870912,
                null
            }
            return rn(t, a)
        }
        var n = l.memoizedState;
        if (n !== null) {
            var i = n.dehydrated;
            if (Vi(t),
            u)
                if (t.flags & 256)
                    t.flags &= -257,
                    t = Ho(l, t, e);
                else if (t.memoizedState !== null)
                    t.child = l.child,
                    t.flags |= 128,
                    t = null;
                else
                    throw Error(o(558));
            else if (_l || ca(l, t, e, !1),
            u = (e & l.childLanes) !== 0,
            _l || u) {
                if (a = yl,
                a !== null && (i = xf(a, e),
                i !== 0 && i !== n.retryLane))
                    throw n.retryLane = i,
                    je(l, i),
                    et(a, l, i),
                    oc;
                Tn(),
                t = Ho(l, t, e)
            } else
                l = n.treeContext,
                gl = Tt(i.nextSibling),
                ql = t,
                ll = !0,
                ae = null,
                pt = !1,
                l !== null && ps(t, l),
                t = rn(t, a),
                t.flags |= 4096;
            return t
        }
        return l = Yt(l.child, {
            mode: a.mode,
            children: a.children
        }),
        l.ref = t.ref,
        t.child = l,
        l.return = t,
        l
    }
    function dn(l, t) {
        var e = t.ref;
        if (e === null)
            l !== null && l.ref !== null && (t.flags |= 4194816);
        else {
            if (typeof e != "function" && typeof e != "object")
                throw Error(o(284));
            (l === null || l.ref !== e) && (t.flags |= 4194816)
        }
    }
    function rc(l, t, e, a, u) {
        return He(t),
        e = wi(l, t, e, a, void 0, u),
        a = Ki(),
        l !== null && !_l ? (Ji(l, t, u),
        Zt(l, t, u)) : (ll && a && zi(t),
        t.flags |= 1,
        Xl(l, t, e, u),
        t.child)
    }
    function Lo(l, t, e, a, u, n) {
        return He(t),
        t.updateQueue = null,
        e = Ys(t, a, e, u),
        Bs(l),
        a = Ki(),
        l !== null && !_l ? (Ji(l, t, n),
        Zt(l, t, n)) : (ll && a && zi(t),
        t.flags |= 1,
        Xl(l, t, e, n),
        t.child)
    }
    function Bo(l, t, e, a, u) {
        if (He(t),
        t.stateNode === null) {
            var n = aa
              , i = e.contextType;
            typeof i == "object" && i !== null && (n = Gl(i)),
            n = new e(a,n),
            t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null,
            n.updater = fc,
            t.stateNode = n,
            n._reactInternals = t,
            n = t.stateNode,
            n.props = a,
            n.state = t.memoizedState,
            n.refs = {},
            Bi(t),
            i = e.contextType,
            n.context = typeof i == "object" && i !== null ? Gl(i) : aa,
            n.state = t.memoizedState,
            i = e.getDerivedStateFromProps,
            typeof i == "function" && (cc(t, e, i, a),
            n.state = t.memoizedState),
            typeof e.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (i = n.state,
            typeof n.componentWillMount == "function" && n.componentWillMount(),
            typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(),
            i !== n.state && fc.enqueueReplaceState(n, n.state, null),
            Wa(t, a, n, u),
            Fa(),
            n.state = t.memoizedState),
            typeof n.componentDidMount == "function" && (t.flags |= 4194308),
            a = !0
        } else if (l === null) {
            n = t.stateNode;
            var c = t.memoizedProps
              , s = Xe(e, c);
            n.props = s;
            var g = n.context
              , x = e.contextType;
            i = aa,
            typeof x == "object" && x !== null && (i = Gl(x));
            var O = e.getDerivedStateFromProps;
            x = typeof O == "function" || typeof n.getSnapshotBeforeUpdate == "function",
            c = t.pendingProps !== c,
            x || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (c || g !== i) && Eo(t, n, a, i),
            ie = !1;
            var S = t.memoizedState;
            n.state = S,
            Wa(t, a, n, u),
            Fa(),
            g = t.memoizedState,
            c || S !== g || ie ? (typeof O == "function" && (cc(t, e, O, a),
            g = t.memoizedState),
            (s = ie || To(t, e, s, a, S, g, i)) ? (x || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(),
            typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()),
            typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308),
            t.memoizedProps = a,
            t.memoizedState = g),
            n.props = a,
            n.state = g,
            n.context = i,
            a = s) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308),
            a = !1)
        } else {
            n = t.stateNode,
            Yi(l, t),
            i = t.memoizedProps,
            x = Xe(e, i),
            n.props = x,
            O = t.pendingProps,
            S = n.context,
            g = e.contextType,
            s = aa,
            typeof g == "object" && g !== null && (s = Gl(g)),
            c = e.getDerivedStateFromProps,
            (g = typeof c == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (i !== O || S !== s) && Eo(t, n, a, s),
            ie = !1,
            S = t.memoizedState,
            n.state = S,
            Wa(t, a, n, u),
            Fa();
            var T = t.memoizedState;
            i !== O || S !== T || ie || l !== null && l.dependencies !== null && Ku(l.dependencies) ? (typeof c == "function" && (cc(t, e, c, a),
            T = t.memoizedState),
            (x = ie || To(t, e, x, a, S, T, s) || l !== null && l.dependencies !== null && Ku(l.dependencies)) ? (g || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(a, T, s),
            typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(a, T, s)),
            typeof n.componentDidUpdate == "function" && (t.flags |= 4),
            typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && S === l.memoizedState || (t.flags |= 4),
            typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && S === l.memoizedState || (t.flags |= 1024),
            t.memoizedProps = a,
            t.memoizedState = T),
            n.props = a,
            n.state = T,
            n.context = s,
            a = x) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && S === l.memoizedState || (t.flags |= 4),
            typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && S === l.memoizedState || (t.flags |= 1024),
            a = !1)
        }
        return n = a,
        dn(l, t),
        a = (t.flags & 128) !== 0,
        n || a ? (n = t.stateNode,
        e = a && typeof e.getDerivedStateFromError != "function" ? null : n.render(),
        t.flags |= 1,
        l !== null && a ? (t.child = qe(t, l.child, null, u),
        t.child = qe(t, null, e, u)) : Xl(l, t, e, u),
        t.memoizedState = n.state,
        l = t.child) : l = Zt(l, t, u),
        l
    }
    function Yo(l, t, e, a) {
        return Re(),
        t.flags |= 256,
        Xl(l, t, e, a),
        t.child
    }
    var dc = {
        dehydrated: null,
        treeContext: null,
        retryLane: 0,
        hydrationErrors: null
    };
    function mc(l) {
        return {
            baseLanes: l,
            cachePool: zs()
        }
    }
    function hc(l, t, e) {
        return l = l !== null ? l.childLanes & ~e : 0,
        t && (l |= rt),
        l
    }
    function qo(l, t, e) {
        var a = t.pendingProps, u = !1, n = (t.flags & 128) !== 0, i;
        if ((i = n) || (i = l !== null && l.memoizedState === null ? !1 : (Nl.current & 2) !== 0),
        i && (u = !0,
        t.flags &= -129),
        i = (t.flags & 32) !== 0,
        t.flags &= -33,
        l === null) {
            if (ll) {
                if (u ? se(t) : oe(),
                (l = gl) ? (l = Jr(l, pt),
                l = l !== null && l.data !== "&" ? l : null,
                l !== null && (t.memoizedState = {
                    dehydrated: l,
                    treeContext: ee !== null ? {
                        id: Mt,
                        overflow: _t
                    } : null,
                    retryLane: 536870912,
                    hydrationErrors: null
                },
                e = gs(l),
                e.return = t,
                t.child = e,
                ql = t,
                gl = null)) : l = null,
                l === null)
                    throw ue(t);
                return Fc(l) ? t.lanes = 32 : t.lanes = 536870912,
                null
            }
            var c = a.children;
            return a = a.fallback,
            u ? (oe(),
            u = t.mode,
            c = mn({
                mode: "hidden",
                children: c
            }, u),
            a = Ce(a, u, e, null),
            c.return = t,
            a.return = t,
            c.sibling = a,
            t.child = c,
            a = t.child,
            a.memoizedState = mc(e),
            a.childLanes = hc(l, i, e),
            t.memoizedState = dc,
            eu(null, a)) : (se(t),
            yc(t, c))
        }
        var s = l.memoizedState;
        if (s !== null && (c = s.dehydrated,
        c !== null)) {
            if (n)
                t.flags & 256 ? (se(t),
                t.flags &= -257,
                t = vc(l, t, e)) : t.memoizedState !== null ? (oe(),
                t.child = l.child,
                t.flags |= 128,
                t = null) : (oe(),
                c = a.fallback,
                u = t.mode,
                a = mn({
                    mode: "visible",
                    children: a.children
                }, u),
                c = Ce(c, u, e, null),
                c.flags |= 2,
                a.return = t,
                c.return = t,
                a.sibling = c,
                t.child = a,
                qe(t, l.child, null, e),
                a = t.child,
                a.memoizedState = mc(e),
                a.childLanes = hc(l, i, e),
                t.memoizedState = dc,
                t = eu(null, a));
            else if (se(t),
            Fc(c)) {
                if (i = c.nextSibling && c.nextSibling.dataset,
                i)
                    var g = i.dgst;
                i = g,
                a = Error(o(419)),
                a.stack = "",
                a.digest = i,
                Za({
                    value: a,
                    source: null,
                    stack: null
                }),
                t = vc(l, t, e)
            } else if (_l || ca(l, t, e, !1),
            i = (e & l.childLanes) !== 0,
            _l || i) {
                if (i = yl,
                i !== null && (a = xf(i, e),
                a !== 0 && a !== s.retryLane))
                    throw s.retryLane = a,
                    je(l, a),
                    et(i, l, a),
                    oc;
                kc(c) || Tn(),
                t = vc(l, t, e)
            } else
                kc(c) ? (t.flags |= 192,
                t.child = l.child,
                t = null) : (l = s.treeContext,
                gl = Tt(c.nextSibling),
                ql = t,
                ll = !0,
                ae = null,
                pt = !1,
                l !== null && ps(t, l),
                t = yc(t, a.children),
                t.flags |= 4096);
            return t
        }
        return u ? (oe(),
        c = a.fallback,
        u = t.mode,
        s = l.child,
        g = s.sibling,
        a = Yt(s, {
            mode: "hidden",
            children: a.children
        }),
        a.subtreeFlags = s.subtreeFlags & 65011712,
        g !== null ? c = Yt(g, c) : (c = Ce(c, u, e, null),
        c.flags |= 2),
        c.return = t,
        a.return = t,
        a.sibling = c,
        t.child = a,
        eu(null, a),
        a = t.child,
        c = l.child.memoizedState,
        c === null ? c = mc(e) : (u = c.cachePool,
        u !== null ? (s = Dl._currentValue,
        u = u.parent !== s ? {
            parent: s,
            pool: s
        } : u) : u = zs(),
        c = {
            baseLanes: c.baseLanes | e,
            cachePool: u
        }),
        a.memoizedState = c,
        a.childLanes = hc(l, i, e),
        t.memoizedState = dc,
        eu(l.child, a)) : (se(t),
        e = l.child,
        l = e.sibling,
        e = Yt(e, {
            mode: "visible",
            children: a.children
        }),
        e.return = t,
        e.sibling = null,
        l !== null && (i = t.deletions,
        i === null ? (t.deletions = [l],
        t.flags |= 16) : i.push(l)),
        t.child = e,
        t.memoizedState = null,
        e)
    }
    function yc(l, t) {
        return t = mn({
            mode: "visible",
            children: t
        }, l.mode),
        t.return = l,
        l.child = t
    }
    function mn(l, t) {
        return l = ct(22, l, null, t),
        l.lanes = 0,
        l
    }
    function vc(l, t, e) {
        return qe(t, l.child, null, e),
        l = yc(t, t.pendingProps.children),
        l.flags |= 2,
        t.memoizedState = null,
        l
    }
    function Go(l, t, e) {
        l.lanes |= t;
        var a = l.alternate;
        a !== null && (a.lanes |= t),
        ji(l.return, t, e)
    }
    function gc(l, t, e, a, u, n) {
        var i = l.memoizedState;
        i === null ? l.memoizedState = {
            isBackwards: t,
            rendering: null,
            renderingStartTime: 0,
            last: a,
            tail: e,
            tailMode: u,
            treeForkCount: n
        } : (i.isBackwards = t,
        i.rendering = null,
        i.renderingStartTime = 0,
        i.last = a,
        i.tail = e,
        i.tailMode = u,
        i.treeForkCount = n)
    }
    function Xo(l, t, e) {
        var a = t.pendingProps
          , u = a.revealOrder
          , n = a.tail;
        a = a.children;
        var i = Nl.current
          , c = (i & 2) !== 0;
        if (c ? (i = i & 1 | 2,
        t.flags |= 128) : i &= 1,
        U(Nl, i),
        Xl(l, t, a, e),
        a = ll ? Va : 0,
        !c && l !== null && (l.flags & 128) !== 0)
            l: for (l = t.child; l !== null; ) {
                if (l.tag === 13)
                    l.memoizedState !== null && Go(l, e, t);
                else if (l.tag === 19)
                    Go(l, e, t);
                else if (l.child !== null) {
                    l.child.return = l,
                    l = l.child;
                    continue
                }
                if (l === t)
                    break l;
                for (; l.sibling === null; ) {
                    if (l.return === null || l.return === t)
                        break l;
                    l = l.return
                }
                l.sibling.return = l.return,
                l = l.sibling
            }
        switch (u) {
        case "forwards":
            for (e = t.child,
            u = null; e !== null; )
                l = e.alternate,
                l !== null && ln(l) === null && (u = e),
                e = e.sibling;
            e = u,
            e === null ? (u = t.child,
            t.child = null) : (u = e.sibling,
            e.sibling = null),
            gc(t, !1, u, e, n, a);
            break;
        case "backwards":
        case "unstable_legacy-backwards":
            for (e = null,
            u = t.child,
            t.child = null; u !== null; ) {
                if (l = u.alternate,
                l !== null && ln(l) === null) {
                    t.child = u;
                    break
                }
                l = u.sibling,
                u.sibling = e,
                e = u,
                u = l
            }
            gc(t, !0, e, null, n, a);
            break;
        case "together":
            gc(t, !1, null, null, void 0, a);
            break;
        default:
            t.memoizedState = null
        }
        return t.child
    }
    function Zt(l, t, e) {
        if (l !== null && (t.dependencies = l.dependencies),
        me |= t.lanes,
        (e & t.childLanes) === 0)
            if (l !== null) {
                if (ca(l, t, e, !1),
                (e & t.childLanes) === 0)
                    return null
            } else
                return null;
        if (l !== null && t.child !== l.child)
            throw Error(o(153));
        if (t.child !== null) {
            for (l = t.child,
            e = Yt(l, l.pendingProps),
            t.child = e,
            e.return = t; l.sibling !== null; )
                l = l.sibling,
                e = e.sibling = Yt(l, l.pendingProps),
                e.return = t;
            e.sibling = null
        }
        return t.child
    }
    function bc(l, t) {
        return (l.lanes & t) !== 0 ? !0 : (l = l.dependencies,
        !!(l !== null && Ku(l)))
    }
    function lm(l, t, e) {
        switch (t.tag) {
        case 3:
            wl(t, t.stateNode.containerInfo),
            ne(t, Dl, l.memoizedState.cache),
            Re();
            break;
        case 27:
        case 5:
            Da(t);
            break;
        case 4:
            wl(t, t.stateNode.containerInfo);
            break;
        case 10:
            ne(t, t.type, t.memoizedProps.value);
            break;
        case 31:
            if (t.memoizedState !== null)
                return t.flags |= 128,
                Vi(t),
                null;
            break;
        case 13:
            var a = t.memoizedState;
            if (a !== null)
                return a.dehydrated !== null ? (se(t),
                t.flags |= 128,
                null) : (e & t.child.childLanes) !== 0 ? qo(l, t, e) : (se(t),
                l = Zt(l, t, e),
                l !== null ? l.sibling : null);
            se(t);
            break;
        case 19:
            var u = (l.flags & 128) !== 0;
            if (a = (e & t.childLanes) !== 0,
            a || (ca(l, t, e, !1),
            a = (e & t.childLanes) !== 0),
            u) {
                if (a)
                    return Xo(l, t, e);
                t.flags |= 128
            }
            if (u = t.memoizedState,
            u !== null && (u.rendering = null,
            u.tail = null,
            u.lastEffect = null),
            U(Nl, Nl.current),
            a)
                break;
            return null;
        case 22:
            return t.lanes = 0,
            Ro(l, t, e, t.pendingProps);
        case 24:
            ne(t, Dl, l.memoizedState.cache)
        }
        return Zt(l, t, e)
    }
    function Qo(l, t, e) {
        if (l !== null)
            if (l.memoizedProps !== t.pendingProps)
                _l = !0;
            else {
                if (!bc(l, e) && (t.flags & 128) === 0)
                    return _l = !1,
                    lm(l, t, e);
                _l = (l.flags & 131072) !== 0
            }
        else
            _l = !1,
            ll && (t.flags & 1048576) !== 0 && Ss(t, Va, t.index);
        switch (t.lanes = 0,
        t.tag) {
        case 16:
            l: {
                var a = t.pendingProps;
                if (l = Be(t.elementType),
                t.type = l,
                typeof l == "function")
                    Ei(l) ? (a = Xe(l, a),
                    t.tag = 1,
                    t = Bo(null, t, l, a, e)) : (t.tag = 0,
                    t = rc(null, t, l, a, e));
                else {
                    if (l != null) {
                        var u = l.$$typeof;
                        if (u === $l) {
                            t.tag = 11,
                            t = _o(null, t, l, a, e);
                            break l
                        } else if (u === Z) {
                            t.tag = 14,
                            t = jo(null, t, l, a, e);
                            break l
                        }
                    }
                    throw t = Ut(l) || l,
                    Error(o(306, t, ""))
                }
            }
            return t;
        case 0:
            return rc(l, t, t.type, t.pendingProps, e);
        case 1:
            return a = t.type,
            u = Xe(a, t.pendingProps),
            Bo(l, t, a, u, e);
        case 3:
            l: {
                if (wl(t, t.stateNode.containerInfo),
                l === null)
                    throw Error(o(387));
                a = t.pendingProps;
                var n = t.memoizedState;
                u = n.element,
                Yi(l, t),
                Wa(t, a, null, e);
                var i = t.memoizedState;
                if (a = i.cache,
                ne(t, Dl, a),
                a !== n.cache && Ci(t, [Dl], e, !0),
                Fa(),
                a = i.element,
                n.isDehydrated)
                    if (n = {
                        element: a,
                        isDehydrated: !1,
                        cache: i.cache
                    },
                    t.updateQueue.baseState = n,
                    t.memoizedState = n,
                    t.flags & 256) {
                        t = Yo(l, t, a, e);
                        break l
                    } else if (a !== u) {
                        u = gt(Error(o(424)), t),
                        Za(u),
                        t = Yo(l, t, a, e);
                        break l
                    } else {
                        switch (l = t.stateNode.containerInfo,
                        l.nodeType) {
                        case 9:
                            l = l.body;
                            break;
                        default:
                            l = l.nodeName === "HTML" ? l.ownerDocument.body : l
                        }
                        for (gl = Tt(l.firstChild),
                        ql = t,
                        ll = !0,
                        ae = null,
                        pt = !0,
                        e = Cs(t, null, a, e),
                        t.child = e; e; )
                            e.flags = e.flags & -3 | 4096,
                            e = e.sibling
                    }
                else {
                    if (Re(),
                    a === u) {
                        t = Zt(l, t, e);
                        break l
                    }
                    Xl(l, t, a, e)
                }
                t = t.child
            }
            return t;
        case 26:
            return dn(l, t),
            l === null ? (e = Pr(t.type, null, t.pendingProps, null)) ? t.memoizedState = e : ll || (e = t.type,
            l = t.pendingProps,
            a = Mn(k.current).createElement(e),
            a[Yl] = t,
            a[Fl] = l,
            Ql(a, e, l),
            Ul(a),
            t.stateNode = a) : t.memoizedState = Pr(t.type, l.memoizedProps, t.pendingProps, l.memoizedState),
            null;
        case 27:
            return Da(t),
            l === null && ll && (a = t.stateNode = Fr(t.type, t.pendingProps, k.current),
            ql = t,
            pt = !0,
            u = gl,
            be(t.type) ? (Wc = u,
            gl = Tt(a.firstChild)) : gl = u),
            Xl(l, t, t.pendingProps.children, e),
            dn(l, t),
            l === null && (t.flags |= 4194304),
            t.child;
        case 5:
            return l === null && ll && ((u = a = gl) && (a = _m(a, t.type, t.pendingProps, pt),
            a !== null ? (t.stateNode = a,
            ql = t,
            gl = Tt(a.firstChild),
            pt = !1,
            u = !0) : u = !1),
            u || ue(t)),
            Da(t),
            u = t.type,
            n = t.pendingProps,
            i = l !== null ? l.memoizedProps : null,
            a = n.children,
            Kc(u, n) ? a = null : i !== null && Kc(u, i) && (t.flags |= 32),
            t.memoizedState !== null && (u = wi(l, t, wd, null, null, e),
            gu._currentValue = u),
            dn(l, t),
            Xl(l, t, a, e),
            t.child;
        case 6:
            return l === null && ll && ((l = e = gl) && (e = jm(e, t.pendingProps, pt),
            e !== null ? (t.stateNode = e,
            ql = t,
            gl = null,
            l = !0) : l = !1),
            l || ue(t)),
            null;
        case 13:
            return qo(l, t, e);
        case 4:
            return wl(t, t.stateNode.containerInfo),
            a = t.pendingProps,
            l === null ? t.child = qe(t, null, a, e) : Xl(l, t, a, e),
            t.child;
        case 11:
            return _o(l, t, t.type, t.pendingProps, e);
        case 7:
            return Xl(l, t, t.pendingProps, e),
            t.child;
        case 8:
            return Xl(l, t, t.pendingProps.children, e),
            t.child;
        case 12:
            return Xl(l, t, t.pendingProps.children, e),
            t.child;
        case 10:
            return a = t.pendingProps,
            ne(t, t.type, a.value),
            Xl(l, t, a.children, e),
            t.child;
        case 9:
            return u = t.type._context,
            a = t.pendingProps.children,
            He(t),
            u = Gl(u),
            a = a(u),
            t.flags |= 1,
            Xl(l, t, a, e),
            t.child;
        case 14:
            return jo(l, t, t.type, t.pendingProps, e);
        case 15:
            return Co(l, t, t.type, t.pendingProps, e);
        case 19:
            return Xo(l, t, e);
        case 31:
            return Pd(l, t, e);
        case 22:
            return Ro(l, t, e, t.pendingProps);
        case 24:
            return He(t),
            a = Gl(Dl),
            l === null ? (u = Hi(),
            u === null && (u = yl,
            n = Ri(),
            u.pooledCache = n,
            n.refCount++,
            n !== null && (u.pooledCacheLanes |= e),
            u = n),
            t.memoizedState = {
                parent: a,
                cache: u
            },
            Bi(t),
            ne(t, Dl, u)) : ((l.lanes & e) !== 0 && (Yi(l, t),
            Wa(t, null, null, e),
            Fa()),
            u = l.memoizedState,
            n = t.memoizedState,
            u.parent !== a ? (u = {
                parent: a,
                cache: a
            },
            t.memoizedState = u,
            t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = u),
            ne(t, Dl, a)) : (a = n.cache,
            ne(t, Dl, a),
            a !== u.cache && Ci(t, [Dl], e, !0))),
            Xl(l, t, t.pendingProps.children, e),
            t.child;
        case 29:
            throw t.pendingProps
        }
        throw Error(o(156, t.tag))
    }
    function wt(l) {
        l.flags |= 4
    }
    function Sc(l, t, e, a, u) {
        if ((t = (l.mode & 32) !== 0) && (t = !1),
        t) {
            if (l.flags |= 16777216,
            (u & 335544128) === u)
                if (l.stateNode.complete)
                    l.flags |= 8192;
                else if (yr())
                    l.flags |= 8192;
                else
                    throw Ye = Fu,
                    Li
        } else
            l.flags &= -16777217
    }
    function Vo(l, t) {
        if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
            l.flags &= -16777217;
        else if (l.flags |= 16777216,
        !u0(t))
            if (yr())
                l.flags |= 8192;
            else
                throw Ye = Fu,
                Li
    }
    function hn(l, t) {
        t !== null && (l.flags |= 4),
        l.flags & 16384 && (t = l.tag !== 22 ? Af() : 536870912,
        l.lanes |= t,
        Sa |= t)
    }
    function au(l, t) {
        if (!ll)
            switch (l.tailMode) {
            case "hidden":
                t = l.tail;
                for (var e = null; t !== null; )
                    t.alternate !== null && (e = t),
                    t = t.sibling;
                e === null ? l.tail = null : e.sibling = null;
                break;
            case "collapsed":
                e = l.tail;
                for (var a = null; e !== null; )
                    e.alternate !== null && (a = e),
                    e = e.sibling;
                a === null ? t || l.tail === null ? l.tail = null : l.tail.sibling = null : a.sibling = null
            }
    }
    function bl(l) {
        var t = l.alternate !== null && l.alternate.child === l.child
          , e = 0
          , a = 0;
        if (t)
            for (var u = l.child; u !== null; )
                e |= u.lanes | u.childLanes,
                a |= u.subtreeFlags & 65011712,
                a |= u.flags & 65011712,
                u.return = l,
                u = u.sibling;
        else
            for (u = l.child; u !== null; )
                e |= u.lanes | u.childLanes,
                a |= u.subtreeFlags,
                a |= u.flags,
                u.return = l,
                u = u.sibling;
        return l.subtreeFlags |= a,
        l.childLanes = e,
        t
    }
    function tm(l, t, e) {
        var a = t.pendingProps;
        switch (Oi(t),
        t.tag) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
            return bl(t),
            null;
        case 1:
            return bl(t),
            null;
        case 3:
            return e = t.stateNode,
            a = null,
            l !== null && (a = l.memoizedState.cache),
            t.memoizedState.cache !== a && (t.flags |= 2048),
            Xt(Dl),
            xl(),
            e.pendingContext && (e.context = e.pendingContext,
            e.pendingContext = null),
            (l === null || l.child === null) && (ia(t) ? wt(t) : l === null || l.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024,
            Mi())),
            bl(t),
            null;
        case 26:
            var u = t.type
              , n = t.memoizedState;
            return l === null ? (wt(t),
            n !== null ? (bl(t),
            Vo(t, n)) : (bl(t),
            Sc(t, u, null, a, e))) : n ? n !== l.memoizedState ? (wt(t),
            bl(t),
            Vo(t, n)) : (bl(t),
            t.flags &= -16777217) : (l = l.memoizedProps,
            l !== a && wt(t),
            bl(t),
            Sc(t, u, l, a, e)),
            null;
        case 27:
            if (xu(t),
            e = k.current,
            u = t.type,
            l !== null && t.stateNode != null)
                l.memoizedProps !== a && wt(t);
            else {
                if (!a) {
                    if (t.stateNode === null)
                        throw Error(o(166));
                    return bl(t),
                    null
                }
                l = Y.current,
                ia(t) ? As(t) : (l = Fr(u, a, e),
                t.stateNode = l,
                wt(t))
            }
            return bl(t),
            null;
        case 5:
            if (xu(t),
            u = t.type,
            l !== null && t.stateNode != null)
                l.memoizedProps !== a && wt(t);
            else {
                if (!a) {
                    if (t.stateNode === null)
                        throw Error(o(166));
                    return bl(t),
                    null
                }
                if (n = Y.current,
                ia(t))
                    As(t);
                else {
                    var i = Mn(k.current);
                    switch (n) {
                    case 1:
                        n = i.createElementNS("http://www.w3.org/2000/svg", u);
                        break;
                    case 2:
                        n = i.createElementNS("http://www.w3.org/1998/Math/MathML", u);
                        break;
                    default:
                        switch (u) {
                        case "svg":
                            n = i.createElementNS("http://www.w3.org/2000/svg", u);
                            break;
                        case "math":
                            n = i.createElementNS("http://www.w3.org/1998/Math/MathML", u);
                            break;
                        case "script":
                            n = i.createElement("div"),
                            n.innerHTML = "<script><\/script>",
                            n = n.removeChild(n.firstChild);
                            break;
                        case "select":
                            n = typeof a.is == "string" ? i.createElement("select", {
                                is: a.is
                            }) : i.createElement("select"),
                            a.multiple ? n.multiple = !0 : a.size && (n.size = a.size);
                            break;
                        default:
                            n = typeof a.is == "string" ? i.createElement(u, {
                                is: a.is
                            }) : i.createElement(u)
                        }
                    }
                    n[Yl] = t,
                    n[Fl] = a;
                    l: for (i = t.child; i !== null; ) {
                        if (i.tag === 5 || i.tag === 6)
                            n.appendChild(i.stateNode);
                        else if (i.tag !== 4 && i.tag !== 27 && i.child !== null) {
                            i.child.return = i,
                            i = i.child;
                            continue
                        }
                        if (i === t)
                            break l;
                        for (; i.sibling === null; ) {
                            if (i.return === null || i.return === t)
                                break l;
                            i = i.return
                        }
                        i.sibling.return = i.return,
                        i = i.sibling
                    }
                    t.stateNode = n;
                    l: switch (Ql(n, u, a),
                    u) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                        a = !!a.autoFocus;
                        break l;
                    case "img":
                        a = !0;
                        break l;
                    default:
                        a = !1
                    }
                    a && wt(t)
                }
            }
            return bl(t),
            Sc(t, t.type, l === null ? null : l.memoizedProps, t.pendingProps, e),
            null;
        case 6:
            if (l && t.stateNode != null)
                l.memoizedProps !== a && wt(t);
            else {
                if (typeof a != "string" && t.stateNode === null)
                    throw Error(o(166));
                if (l = k.current,
                ia(t)) {
                    if (l = t.stateNode,
                    e = t.memoizedProps,
                    a = null,
                    u = ql,
                    u !== null)
                        switch (u.tag) {
                        case 27:
                        case 5:
                            a = u.memoizedProps
                        }
                    l[Yl] = t,
                    l = !!(l.nodeValue === e || a !== null && a.suppressHydrationWarning === !0 || qr(l.nodeValue, e)),
                    l || ue(t, !0)
                } else
                    l = Mn(l).createTextNode(a),
                    l[Yl] = t,
                    t.stateNode = l
            }
            return bl(t),
            null;
        case 31:
            if (e = t.memoizedState,
            l === null || l.memoizedState !== null) {
                if (a = ia(t),
                e !== null) {
                    if (l === null) {
                        if (!a)
                            throw Error(o(318));
                        if (l = t.memoizedState,
                        l = l !== null ? l.dehydrated : null,
                        !l)
                            throw Error(o(557));
                        l[Yl] = t
                    } else
                        Re(),
                        (t.flags & 128) === 0 && (t.memoizedState = null),
                        t.flags |= 4;
                    bl(t),
                    l = !1
                } else
                    e = Mi(),
                    l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = e),
                    l = !0;
                if (!l)
                    return t.flags & 256 ? (st(t),
                    t) : (st(t),
                    null);
                if ((t.flags & 128) !== 0)
                    throw Error(o(558))
            }
            return bl(t),
            null;
        case 13:
            if (a = t.memoizedState,
            l === null || l.memoizedState !== null && l.memoizedState.dehydrated !== null) {
                if (u = ia(t),
                a !== null && a.dehydrated !== null) {
                    if (l === null) {
                        if (!u)
                            throw Error(o(318));
                        if (u = t.memoizedState,
                        u = u !== null ? u.dehydrated : null,
                        !u)
                            throw Error(o(317));
                        u[Yl] = t
                    } else
                        Re(),
                        (t.flags & 128) === 0 && (t.memoizedState = null),
                        t.flags |= 4;
                    bl(t),
                    u = !1
                } else
                    u = Mi(),
                    l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = u),
                    u = !0;
                if (!u)
                    return t.flags & 256 ? (st(t),
                    t) : (st(t),
                    null)
            }
            return st(t),
            (t.flags & 128) !== 0 ? (t.lanes = e,
            t) : (e = a !== null,
            l = l !== null && l.memoizedState !== null,
            e && (a = t.child,
            u = null,
            a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (u = a.alternate.memoizedState.cachePool.pool),
            n = null,
            a.memoizedState !== null && a.memoizedState.cachePool !== null && (n = a.memoizedState.cachePool.pool),
            n !== u && (a.flags |= 2048)),
            e !== l && e && (t.child.flags |= 8192),
            hn(t, t.updateQueue),
            bl(t),
            null);
        case 4:
            return xl(),
            l === null && Xc(t.stateNode.containerInfo),
            bl(t),
            null;
        case 10:
            return Xt(t.type),
            bl(t),
            null;
        case 19:
            if (D(Nl),
            a = t.memoizedState,
            a === null)
                return bl(t),
                null;
            if (u = (t.flags & 128) !== 0,
            n = a.rendering,
            n === null)
                if (u)
                    au(a, !1);
                else {
                    if (El !== 0 || l !== null && (l.flags & 128) !== 0)
                        for (l = t.child; l !== null; ) {
                            if (n = ln(l),
                            n !== null) {
                                for (t.flags |= 128,
                                au(a, !1),
                                l = n.updateQueue,
                                t.updateQueue = l,
                                hn(t, l),
                                t.subtreeFlags = 0,
                                l = e,
                                e = t.child; e !== null; )
                                    vs(e, l),
                                    e = e.sibling;
                                return U(Nl, Nl.current & 1 | 2),
                                ll && qt(t, a.treeForkCount),
                                t.child
                            }
                            l = l.sibling
                        }
                    a.tail !== null && at() > Sn && (t.flags |= 128,
                    u = !0,
                    au(a, !1),
                    t.lanes = 4194304)
                }
            else {
                if (!u)
                    if (l = ln(n),
                    l !== null) {
                        if (t.flags |= 128,
                        u = !0,
                        l = l.updateQueue,
                        t.updateQueue = l,
                        hn(t, l),
                        au(a, !0),
                        a.tail === null && a.tailMode === "hidden" && !n.alternate && !ll)
                            return bl(t),
                            null
                    } else
                        2 * at() - a.renderingStartTime > Sn && e !== 536870912 && (t.flags |= 128,
                        u = !0,
                        au(a, !1),
                        t.lanes = 4194304);
                a.isBackwards ? (n.sibling = t.child,
                t.child = n) : (l = a.last,
                l !== null ? l.sibling = n : t.child = n,
                a.last = n)
            }
            return a.tail !== null ? (l = a.tail,
            a.rendering = l,
            a.tail = l.sibling,
            a.renderingStartTime = at(),
            l.sibling = null,
            e = Nl.current,
            U(Nl, u ? e & 1 | 2 : e & 1),
            ll && qt(t, a.treeForkCount),
            l) : (bl(t),
            null);
        case 22:
        case 23:
            return st(t),
            Qi(),
            a = t.memoizedState !== null,
            l !== null ? l.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192),
            a ? (e & 536870912) !== 0 && (t.flags & 128) === 0 && (bl(t),
            t.subtreeFlags & 6 && (t.flags |= 8192)) : bl(t),
            e = t.updateQueue,
            e !== null && hn(t, e.retryQueue),
            e = null,
            l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool),
            a = null,
            t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool),
            a !== e && (t.flags |= 2048),
            l !== null && D(Le),
            null;
        case 24:
            return e = null,
            l !== null && (e = l.memoizedState.cache),
            t.memoizedState.cache !== e && (t.flags |= 2048),
            Xt(Dl),
            bl(t),
            null;
        case 25:
            return null;
        case 30:
            return null
        }
        throw Error(o(156, t.tag))
    }
    function em(l, t) {
        switch (Oi(t),
        t.tag) {
        case 1:
            return l = t.flags,
            l & 65536 ? (t.flags = l & -65537 | 128,
            t) : null;
        case 3:
            return Xt(Dl),
            xl(),
            l = t.flags,
            (l & 65536) !== 0 && (l & 128) === 0 ? (t.flags = l & -65537 | 128,
            t) : null;
        case 26:
        case 27:
        case 5:
            return xu(t),
            null;
        case 31:
            if (t.memoizedState !== null) {
                if (st(t),
                t.alternate === null)
                    throw Error(o(340));
                Re()
            }
            return l = t.flags,
            l & 65536 ? (t.flags = l & -65537 | 128,
            t) : null;
        case 13:
            if (st(t),
            l = t.memoizedState,
            l !== null && l.dehydrated !== null) {
                if (t.alternate === null)
                    throw Error(o(340));
                Re()
            }
            return l = t.flags,
            l & 65536 ? (t.flags = l & -65537 | 128,
            t) : null;
        case 19:
            return D(Nl),
            null;
        case 4:
            return xl(),
            null;
        case 10:
            return Xt(t.type),
            null;
        case 22:
        case 23:
            return st(t),
            Qi(),
            l !== null && D(Le),
            l = t.flags,
            l & 65536 ? (t.flags = l & -65537 | 128,
            t) : null;
        case 24:
            return Xt(Dl),
            null;
        case 25:
            return null;
        default:
            return null
        }
    }
    function Zo(l, t) {
        switch (Oi(t),
        t.tag) {
        case 3:
            Xt(Dl),
            xl();
            break;
        case 26:
        case 27:
        case 5:
            xu(t);
            break;
        case 4:
            xl();
            break;
        case 31:
            t.memoizedState !== null && st(t);
            break;
        case 13:
            st(t);
            break;
        case 19:
            D(Nl);
            break;
        case 10:
            Xt(t.type);
            break;
        case 22:
        case 23:
            st(t),
            Qi(),
            l !== null && D(Le);
            break;
        case 24:
            Xt(Dl)
        }
    }
    function uu(l, t) {
        try {
            var e = t.updateQueue
              , a = e !== null ? e.lastEffect : null;
            if (a !== null) {
                var u = a.next;
                e = u;
                do {
                    if ((e.tag & l) === l) {
                        a = void 0;
                        var n = e.create
                          , i = e.inst;
                        a = n(),
                        i.destroy = a
                    }
                    e = e.next
                } while (e !== u)
            }
        } catch (c) {
            il(t, t.return, c)
        }
    }
    function re(l, t, e) {
        try {
            var a = t.updateQueue
              , u = a !== null ? a.lastEffect : null;
            if (u !== null) {
                var n = u.next;
                a = n;
                do {
                    if ((a.tag & l) === l) {
                        var i = a.inst
                          , c = i.destroy;
                        if (c !== void 0) {
                            i.destroy = void 0,
                            u = t;
                            var s = e
                              , g = c;
                            try {
                                g()
                            } catch (x) {
                                il(u, s, x)
                            }
                        }
                    }
                    a = a.next
                } while (a !== n)
            }
        } catch (x) {
            il(t, t.return, x)
        }
    }
    function wo(l) {
        var t = l.updateQueue;
        if (t !== null) {
            var e = l.stateNode;
            try {
                Us(t, e)
            } catch (a) {
                il(l, l.return, a)
            }
        }
    }
    function Ko(l, t, e) {
        e.props = Xe(l.type, l.memoizedProps),
        e.state = l.memoizedState;
        try {
            e.componentWillUnmount()
        } catch (a) {
            il(l, t, a)
        }
    }
    function nu(l, t) {
        try {
            var e = l.ref;
            if (e !== null) {
                switch (l.tag) {
                case 26:
                case 27:
                case 5:
                    var a = l.stateNode;
                    break;
                case 30:
                    a = l.stateNode;
                    break;
                default:
                    a = l.stateNode
                }
                typeof e == "function" ? l.refCleanup = e(a) : e.current = a
            }
        } catch (u) {
            il(l, t, u)
        }
    }
    function jt(l, t) {
        var e = l.ref
          , a = l.refCleanup;
        if (e !== null)
            if (typeof a == "function")
                try {
                    a()
                } catch (u) {
                    il(l, t, u)
                } finally {
                    l.refCleanup = null,
                    l = l.alternate,
                    l != null && (l.refCleanup = null)
                }
            else if (typeof e == "function")
                try {
                    e(null)
                } catch (u) {
                    il(l, t, u)
                }
            else
                e.current = null
    }
    function Jo(l) {
        var t = l.type
          , e = l.memoizedProps
          , a = l.stateNode;
        try {
            l: switch (t) {
            case "button":
            case "input":
            case "select":
            case "textarea":
                e.autoFocus && a.focus();
                break l;
            case "img":
                e.src ? a.src = e.src : e.srcSet && (a.srcset = e.srcSet)
            }
        } catch (u) {
            il(l, l.return, u)
        }
    }
    function pc(l, t, e) {
        try {
            var a = l.stateNode;
            xm(a, l.type, e, t),
            a[Fl] = t
        } catch (u) {
            il(l, l.return, u)
        }
    }
    function $o(l) {
        return l.tag === 5 || l.tag === 3 || l.tag === 26 || l.tag === 27 && be(l.type) || l.tag === 4
    }
    function Ac(l) {
        l: for (; ; ) {
            for (; l.sibling === null; ) {
                if (l.return === null || $o(l.return))
                    return null;
                l = l.return
            }
            for (l.sibling.return = l.return,
            l = l.sibling; l.tag !== 5 && l.tag !== 6 && l.tag !== 18; ) {
                if (l.tag === 27 && be(l.type) || l.flags & 2 || l.child === null || l.tag === 4)
                    continue l;
                l.child.return = l,
                l = l.child
            }
            if (!(l.flags & 2))
                return l.stateNode
        }
    }
    function Tc(l, t, e) {
        var a = l.tag;
        if (a === 5 || a === 6)
            l = l.stateNode,
            t ? (e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).insertBefore(l, t) : (t = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
            t.appendChild(l),
            e = e._reactRootContainer,
            e != null || t.onclick !== null || (t.onclick = Lt));
        else if (a !== 4 && (a === 27 && be(l.type) && (e = l.stateNode,
        t = null),
        l = l.child,
        l !== null))
            for (Tc(l, t, e),
            l = l.sibling; l !== null; )
                Tc(l, t, e),
                l = l.sibling
    }
    function yn(l, t, e) {
        var a = l.tag;
        if (a === 5 || a === 6)
            l = l.stateNode,
            t ? e.insertBefore(l, t) : e.appendChild(l);
        else if (a !== 4 && (a === 27 && be(l.type) && (e = l.stateNode),
        l = l.child,
        l !== null))
            for (yn(l, t, e),
            l = l.sibling; l !== null; )
                yn(l, t, e),
                l = l.sibling
    }
    function ko(l) {
        var t = l.stateNode
          , e = l.memoizedProps;
        try {
            for (var a = l.type, u = t.attributes; u.length; )
                t.removeAttributeNode(u[0]);
            Ql(t, a, e),
            t[Yl] = l,
            t[Fl] = e
        } catch (n) {
            il(l, l.return, n)
        }
    }
    var Kt = !1
      , jl = !1
      , Ec = !1
      , Fo = typeof WeakSet == "function" ? WeakSet : Set
      , Hl = null;
    function am(l, t) {
        if (l = l.containerInfo,
        Zc = Ln,
        l = cs(l),
        vi(l)) {
            if ("selectionStart"in l)
                var e = {
                    start: l.selectionStart,
                    end: l.selectionEnd
                };
            else
                l: {
                    e = (e = l.ownerDocument) && e.defaultView || window;
                    var a = e.getSelection && e.getSelection();
                    if (a && a.rangeCount !== 0) {
                        e = a.anchorNode;
                        var u = a.anchorOffset
                          , n = a.focusNode;
                        a = a.focusOffset;
                        try {
                            e.nodeType,
                            n.nodeType
                        } catch {
                            e = null;
                            break l
                        }
                        var i = 0
                          , c = -1
                          , s = -1
                          , g = 0
                          , x = 0
                          , O = l
                          , S = null;
                        t: for (; ; ) {
                            for (var T; O !== e || u !== 0 && O.nodeType !== 3 || (c = i + u),
                            O !== n || a !== 0 && O.nodeType !== 3 || (s = i + a),
                            O.nodeType === 3 && (i += O.nodeValue.length),
                            (T = O.firstChild) !== null; )
                                S = O,
                                O = T;
                            for (; ; ) {
                                if (O === l)
                                    break t;
                                if (S === e && ++g === u && (c = i),
                                S === n && ++x === a && (s = i),
                                (T = O.nextSibling) !== null)
                                    break;
                                O = S,
                                S = O.parentNode
                            }
                            O = T
                        }
                        e = c === -1 || s === -1 ? null : {
                            start: c,
                            end: s
                        }
                    } else
                        e = null
                }
            e = e || {
                start: 0,
                end: 0
            }
        } else
            e = null;
        for (wc = {
            focusedElem: l,
            selectionRange: e
        },
        Ln = !1,
        Hl = t; Hl !== null; )
            if (t = Hl,
            l = t.child,
            (t.subtreeFlags & 1028) !== 0 && l !== null)
                l.return = t,
                Hl = l;
            else
                for (; Hl !== null; ) {
                    switch (t = Hl,
                    n = t.alternate,
                    l = t.flags,
                    t.tag) {
                    case 0:
                        if ((l & 4) !== 0 && (l = t.updateQueue,
                        l = l !== null ? l.events : null,
                        l !== null))
                            for (e = 0; e < l.length; e++)
                                u = l[e],
                                u.ref.impl = u.nextImpl;
                        break;
                    case 11:
                    case 15:
                        break;
                    case 1:
                        if ((l & 1024) !== 0 && n !== null) {
                            l = void 0,
                            e = t,
                            u = n.memoizedProps,
                            n = n.memoizedState,
                            a = e.stateNode;
                            try {
                                var B = Xe(e.type, u);
                                l = a.getSnapshotBeforeUpdate(B, n),
                                a.__reactInternalSnapshotBeforeUpdate = l
                            } catch (X) {
                                il(e, e.return, X)
                            }
                        }
                        break;
                    case 3:
                        if ((l & 1024) !== 0) {
                            if (l = t.stateNode.containerInfo,
                            e = l.nodeType,
                            e === 9)
                                $c(l);
                            else if (e === 1)
                                switch (l.nodeName) {
                                case "HEAD":
                                case "HTML":
                                case "BODY":
                                    $c(l);
                                    break;
                                default:
                                    l.textContent = ""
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
                        if ((l & 1024) !== 0)
                            throw Error(o(163))
                    }
                    if (l = t.sibling,
                    l !== null) {
                        l.return = t.return,
                        Hl = l;
                        break
                    }
                    Hl = t.return
                }
    }
    function Wo(l, t, e) {
        var a = e.flags;
        switch (e.tag) {
        case 0:
        case 11:
        case 15:
            $t(l, e),
            a & 4 && uu(5, e);
            break;
        case 1:
            if ($t(l, e),
            a & 4)
                if (l = e.stateNode,
                t === null)
                    try {
                        l.componentDidMount()
                    } catch (i) {
                        il(e, e.return, i)
                    }
                else {
                    var u = Xe(e.type, t.memoizedProps);
                    t = t.memoizedState;
                    try {
                        l.componentDidUpdate(u, t, l.__reactInternalSnapshotBeforeUpdate)
                    } catch (i) {
                        il(e, e.return, i)
                    }
                }
            a & 64 && wo(e),
            a & 512 && nu(e, e.return);
            break;
        case 3:
            if ($t(l, e),
            a & 64 && (l = e.updateQueue,
            l !== null)) {
                if (t = null,
                e.child !== null)
                    switch (e.child.tag) {
                    case 27:
                    case 5:
                        t = e.child.stateNode;
                        break;
                    case 1:
                        t = e.child.stateNode
                    }
                try {
                    Us(l, t)
                } catch (i) {
                    il(e, e.return, i)
                }
            }
            break;
        case 27:
            t === null && a & 4 && ko(e);
        case 26:
        case 5:
            $t(l, e),
            t === null && a & 4 && Jo(e),
            a & 512 && nu(e, e.return);
            break;
        case 12:
            $t(l, e);
            break;
        case 31:
            $t(l, e),
            a & 4 && lr(l, e);
            break;
        case 13:
            $t(l, e),
            a & 4 && tr(l, e),
            a & 64 && (l = e.memoizedState,
            l !== null && (l = l.dehydrated,
            l !== null && (e = dm.bind(null, e),
            Cm(l, e))));
            break;
        case 22:
            if (a = e.memoizedState !== null || Kt,
            !a) {
                t = t !== null && t.memoizedState !== null || jl,
                u = Kt;
                var n = jl;
                Kt = a,
                (jl = t) && !n ? kt(l, e, (e.subtreeFlags & 8772) !== 0) : $t(l, e),
                Kt = u,
                jl = n
            }
            break;
        case 30:
            break;
        default:
            $t(l, e)
        }
    }
    function Io(l) {
        var t = l.alternate;
        t !== null && (l.alternate = null,
        Io(t)),
        l.child = null,
        l.deletions = null,
        l.sibling = null,
        l.tag === 5 && (t = l.stateNode,
        t !== null && Pn(t)),
        l.stateNode = null,
        l.return = null,
        l.dependencies = null,
        l.memoizedProps = null,
        l.memoizedState = null,
        l.pendingProps = null,
        l.stateNode = null,
        l.updateQueue = null
    }
    var pl = null
      , Il = !1;
    function Jt(l, t, e) {
        for (e = e.child; e !== null; )
            Po(l, t, e),
            e = e.sibling
    }
    function Po(l, t, e) {
        if (ut && typeof ut.onCommitFiberUnmount == "function")
            try {
                ut.onCommitFiberUnmount(Ma, e)
            } catch {}
        switch (e.tag) {
        case 26:
            jl || jt(e, t),
            Jt(l, t, e),
            e.memoizedState ? e.memoizedState.count-- : e.stateNode && (e = e.stateNode,
            e.parentNode.removeChild(e));
            break;
        case 27:
            jl || jt(e, t);
            var a = pl
              , u = Il;
            be(e.type) && (pl = e.stateNode,
            Il = !1),
            Jt(l, t, e),
            hu(e.stateNode),
            pl = a,
            Il = u;
            break;
        case 5:
            jl || jt(e, t);
        case 6:
            if (a = pl,
            u = Il,
            pl = null,
            Jt(l, t, e),
            pl = a,
            Il = u,
            pl !== null)
                if (Il)
                    try {
                        (pl.nodeType === 9 ? pl.body : pl.nodeName === "HTML" ? pl.ownerDocument.body : pl).removeChild(e.stateNode)
                    } catch (n) {
                        il(e, t, n)
                    }
                else
                    try {
                        pl.removeChild(e.stateNode)
                    } catch (n) {
                        il(e, t, n)
                    }
            break;
        case 18:
            pl !== null && (Il ? (l = pl,
            wr(l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.stateNode),
            Oa(l)) : wr(pl, e.stateNode));
            break;
        case 4:
            a = pl,
            u = Il,
            pl = e.stateNode.containerInfo,
            Il = !0,
            Jt(l, t, e),
            pl = a,
            Il = u;
            break;
        case 0:
        case 11:
        case 14:
        case 15:
            re(2, e, t),
            jl || re(4, e, t),
            Jt(l, t, e);
            break;
        case 1:
            jl || (jt(e, t),
            a = e.stateNode,
            typeof a.componentWillUnmount == "function" && Ko(e, t, a)),
            Jt(l, t, e);
            break;
        case 21:
            Jt(l, t, e);
            break;
        case 22:
            jl = (a = jl) || e.memoizedState !== null,
            Jt(l, t, e),
            jl = a;
            break;
        default:
            Jt(l, t, e)
        }
    }
    function lr(l, t) {
        if (t.memoizedState === null && (l = t.alternate,
        l !== null && (l = l.memoizedState,
        l !== null))) {
            l = l.dehydrated;
            try {
                Oa(l)
            } catch (e) {
                il(t, t.return, e)
            }
        }
    }
    function tr(l, t) {
        if (t.memoizedState === null && (l = t.alternate,
        l !== null && (l = l.memoizedState,
        l !== null && (l = l.dehydrated,
        l !== null))))
            try {
                Oa(l)
            } catch (e) {
                il(t, t.return, e)
            }
    }
    function um(l) {
        switch (l.tag) {
        case 31:
        case 13:
        case 19:
            var t = l.stateNode;
            return t === null && (t = l.stateNode = new Fo),
            t;
        case 22:
            return l = l.stateNode,
            t = l._retryCache,
            t === null && (t = l._retryCache = new Fo),
            t;
        default:
            throw Error(o(435, l.tag))
        }
    }
    function vn(l, t) {
        var e = um(l);
        t.forEach(function(a) {
            if (!e.has(a)) {
                e.add(a);
                var u = mm.bind(null, l, a);
                a.then(u, u)
            }
        })
    }
    function Pl(l, t) {
        var e = t.deletions;
        if (e !== null)
            for (var a = 0; a < e.length; a++) {
                var u = e[a]
                  , n = l
                  , i = t
                  , c = i;
                l: for (; c !== null; ) {
                    switch (c.tag) {
                    case 27:
                        if (be(c.type)) {
                            pl = c.stateNode,
                            Il = !1;
                            break l
                        }
                        break;
                    case 5:
                        pl = c.stateNode,
                        Il = !1;
                        break l;
                    case 3:
                    case 4:
                        pl = c.stateNode.containerInfo,
                        Il = !0;
                        break l
                    }
                    c = c.return
                }
                if (pl === null)
                    throw Error(o(160));
                Po(n, i, u),
                pl = null,
                Il = !1,
                n = u.alternate,
                n !== null && (n.return = null),
                u.return = null
            }
        if (t.subtreeFlags & 13886)
            for (t = t.child; t !== null; )
                er(t, l),
                t = t.sibling
    }
    var zt = null;
    function er(l, t) {
        var e = l.alternate
          , a = l.flags;
        switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
            Pl(t, l),
            lt(l),
            a & 4 && (re(3, l, l.return),
            uu(3, l),
            re(5, l, l.return));
            break;
        case 1:
            Pl(t, l),
            lt(l),
            a & 512 && (jl || e === null || jt(e, e.return)),
            a & 64 && Kt && (l = l.updateQueue,
            l !== null && (a = l.callbacks,
            a !== null && (e = l.shared.hiddenCallbacks,
            l.shared.hiddenCallbacks = e === null ? a : e.concat(a))));
            break;
        case 26:
            var u = zt;
            if (Pl(t, l),
            lt(l),
            a & 512 && (jl || e === null || jt(e, e.return)),
            a & 4) {
                var n = e !== null ? e.memoizedState : null;
                if (a = l.memoizedState,
                e === null)
                    if (a === null)
                        if (l.stateNode === null) {
                            l: {
                                a = l.type,
                                e = l.memoizedProps,
                                u = u.ownerDocument || u;
                                t: switch (a) {
                                case "title":
                                    n = u.getElementsByTagName("title")[0],
                                    (!n || n[Ca] || n[Yl] || n.namespaceURI === "http://www.w3.org/2000/svg" || n.hasAttribute("itemprop")) && (n = u.createElement(a),
                                    u.head.insertBefore(n, u.querySelector("head > title"))),
                                    Ql(n, a, e),
                                    n[Yl] = l,
                                    Ul(n),
                                    a = n;
                                    break l;
                                case "link":
                                    var i = e0("link", "href", u).get(a + (e.href || ""));
                                    if (i) {
                                        for (var c = 0; c < i.length; c++)
                                            if (n = i[c],
                                            n.getAttribute("href") === (e.href == null || e.href === "" ? null : e.href) && n.getAttribute("rel") === (e.rel == null ? null : e.rel) && n.getAttribute("title") === (e.title == null ? null : e.title) && n.getAttribute("crossorigin") === (e.crossOrigin == null ? null : e.crossOrigin)) {
                                                i.splice(c, 1);
                                                break t
                                            }
                                    }
                                    n = u.createElement(a),
                                    Ql(n, a, e),
                                    u.head.appendChild(n);
                                    break;
                                case "meta":
                                    if (i = e0("meta", "content", u).get(a + (e.content || ""))) {
                                        for (c = 0; c < i.length; c++)
                                            if (n = i[c],
                                            n.getAttribute("content") === (e.content == null ? null : "" + e.content) && n.getAttribute("name") === (e.name == null ? null : e.name) && n.getAttribute("property") === (e.property == null ? null : e.property) && n.getAttribute("http-equiv") === (e.httpEquiv == null ? null : e.httpEquiv) && n.getAttribute("charset") === (e.charSet == null ? null : e.charSet)) {
                                                i.splice(c, 1);
                                                break t
                                            }
                                    }
                                    n = u.createElement(a),
                                    Ql(n, a, e),
                                    u.head.appendChild(n);
                                    break;
                                default:
                                    throw Error(o(468, a))
                                }
                                n[Yl] = l,
                                Ul(n),
                                a = n
                            }
                            l.stateNode = a
                        } else
                            a0(u, l.type, l.stateNode);
                    else
                        l.stateNode = t0(u, a, l.memoizedProps);
                else
                    n !== a ? (n === null ? e.stateNode !== null && (e = e.stateNode,
                    e.parentNode.removeChild(e)) : n.count--,
                    a === null ? a0(u, l.type, l.stateNode) : t0(u, a, l.memoizedProps)) : a === null && l.stateNode !== null && pc(l, l.memoizedProps, e.memoizedProps)
            }
            break;
        case 27:
            Pl(t, l),
            lt(l),
            a & 512 && (jl || e === null || jt(e, e.return)),
            e !== null && a & 4 && pc(l, l.memoizedProps, e.memoizedProps);
            break;
        case 5:
            if (Pl(t, l),
            lt(l),
            a & 512 && (jl || e === null || jt(e, e.return)),
            l.flags & 32) {
                u = l.stateNode;
                try {
                    Fe(u, "")
                } catch (B) {
                    il(l, l.return, B)
                }
            }
            a & 4 && l.stateNode != null && (u = l.memoizedProps,
            pc(l, u, e !== null ? e.memoizedProps : u)),
            a & 1024 && (Ec = !0);
            break;
        case 6:
            if (Pl(t, l),
            lt(l),
            a & 4) {
                if (l.stateNode === null)
                    throw Error(o(162));
                a = l.memoizedProps,
                e = l.stateNode;
                try {
                    e.nodeValue = a
                } catch (B) {
                    il(l, l.return, B)
                }
            }
            break;
        case 3:
            if (Cn = null,
            u = zt,
            zt = _n(t.containerInfo),
            Pl(t, l),
            zt = u,
            lt(l),
            a & 4 && e !== null && e.memoizedState.isDehydrated)
                try {
                    Oa(t.containerInfo)
                } catch (B) {
                    il(l, l.return, B)
                }
            Ec && (Ec = !1,
            ar(l));
            break;
        case 4:
            a = zt,
            zt = _n(l.stateNode.containerInfo),
            Pl(t, l),
            lt(l),
            zt = a;
            break;
        case 12:
            Pl(t, l),
            lt(l);
            break;
        case 31:
            Pl(t, l),
            lt(l),
            a & 4 && (a = l.updateQueue,
            a !== null && (l.updateQueue = null,
            vn(l, a)));
            break;
        case 13:
            Pl(t, l),
            lt(l),
            l.child.flags & 8192 && l.memoizedState !== null != (e !== null && e.memoizedState !== null) && (bn = at()),
            a & 4 && (a = l.updateQueue,
            a !== null && (l.updateQueue = null,
            vn(l, a)));
            break;
        case 22:
            u = l.memoizedState !== null;
            var s = e !== null && e.memoizedState !== null
              , g = Kt
              , x = jl;
            if (Kt = g || u,
            jl = x || s,
            Pl(t, l),
            jl = x,
            Kt = g,
            lt(l),
            a & 8192)
                l: for (t = l.stateNode,
                t._visibility = u ? t._visibility & -2 : t._visibility | 1,
                u && (e === null || s || Kt || jl || Qe(l)),
                e = null,
                t = l; ; ) {
                    if (t.tag === 5 || t.tag === 26) {
                        if (e === null) {
                            s = e = t;
                            try {
                                if (n = s.stateNode,
                                u)
                                    i = n.style,
                                    typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none";
                                else {
                                    c = s.stateNode;
                                    var O = s.memoizedProps.style
                                      , S = O != null && O.hasOwnProperty("display") ? O.display : null;
                                    c.style.display = S == null || typeof S == "boolean" ? "" : ("" + S).trim()
                                }
                            } catch (B) {
                                il(s, s.return, B)
                            }
                        }
                    } else if (t.tag === 6) {
                        if (e === null) {
                            s = t;
                            try {
                                s.stateNode.nodeValue = u ? "" : s.memoizedProps
                            } catch (B) {
                                il(s, s.return, B)
                            }
                        }
                    } else if (t.tag === 18) {
                        if (e === null) {
                            s = t;
                            try {
                                var T = s.stateNode;
                                u ? Kr(T, !0) : Kr(s.stateNode, !1)
                            } catch (B) {
                                il(s, s.return, B)
                            }
                        }
                    } else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === l) && t.child !== null) {
                        t.child.return = t,
                        t = t.child;
                        continue
                    }
                    if (t === l)
                        break l;
                    for (; t.sibling === null; ) {
                        if (t.return === null || t.return === l)
                            break l;
                        e === t && (e = null),
                        t = t.return
                    }
                    e === t && (e = null),
                    t.sibling.return = t.return,
                    t = t.sibling
                }
            a & 4 && (a = l.updateQueue,
            a !== null && (e = a.retryQueue,
            e !== null && (a.retryQueue = null,
            vn(l, e))));
            break;
        case 19:
            Pl(t, l),
            lt(l),
            a & 4 && (a = l.updateQueue,
            a !== null && (l.updateQueue = null,
            vn(l, a)));
            break;
        case 30:
            break;
        case 21:
            break;
        default:
            Pl(t, l),
            lt(l)
        }
    }
    function lt(l) {
        var t = l.flags;
        if (t & 2) {
            try {
                for (var e, a = l.return; a !== null; ) {
                    if ($o(a)) {
                        e = a;
                        break
                    }
                    a = a.return
                }
                if (e == null)
                    throw Error(o(160));
                switch (e.tag) {
                case 27:
                    var u = e.stateNode
                      , n = Ac(l);
                    yn(l, n, u);
                    break;
                case 5:
                    var i = e.stateNode;
                    e.flags & 32 && (Fe(i, ""),
                    e.flags &= -33);
                    var c = Ac(l);
                    yn(l, c, i);
                    break;
                case 3:
                case 4:
                    var s = e.stateNode.containerInfo
                      , g = Ac(l);
                    Tc(l, g, s);
                    break;
                default:
                    throw Error(o(161))
                }
            } catch (x) {
                il(l, l.return, x)
            }
            l.flags &= -3
        }
        t & 4096 && (l.flags &= -4097)
    }
    function ar(l) {
        if (l.subtreeFlags & 1024)
            for (l = l.child; l !== null; ) {
                var t = l;
                ar(t),
                t.tag === 5 && t.flags & 1024 && t.stateNode.reset(),
                l = l.sibling
            }
    }
    function $t(l, t) {
        if (t.subtreeFlags & 8772)
            for (t = t.child; t !== null; )
                Wo(l, t.alternate, t),
                t = t.sibling
    }
    function Qe(l) {
        for (l = l.child; l !== null; ) {
            var t = l;
            switch (t.tag) {
            case 0:
            case 11:
            case 14:
            case 15:
                re(4, t, t.return),
                Qe(t);
                break;
            case 1:
                jt(t, t.return);
                var e = t.stateNode;
                typeof e.componentWillUnmount == "function" && Ko(t, t.return, e),
                Qe(t);
                break;
            case 27:
                hu(t.stateNode);
            case 26:
            case 5:
                jt(t, t.return),
                Qe(t);
                break;
            case 22:
                t.memoizedState === null && Qe(t);
                break;
            case 30:
                Qe(t);
                break;
            default:
                Qe(t)
            }
            l = l.sibling
        }
    }
    function kt(l, t, e) {
        for (e = e && (t.subtreeFlags & 8772) !== 0,
        t = t.child; t !== null; ) {
            var a = t.alternate
              , u = l
              , n = t
              , i = n.flags;
            switch (n.tag) {
            case 0:
            case 11:
            case 15:
                kt(u, n, e),
                uu(4, n);
                break;
            case 1:
                if (kt(u, n, e),
                a = n,
                u = a.stateNode,
                typeof u.componentDidMount == "function")
                    try {
                        u.componentDidMount()
                    } catch (g) {
                        il(a, a.return, g)
                    }
                if (a = n,
                u = a.updateQueue,
                u !== null) {
                    var c = a.stateNode;
                    try {
                        var s = u.shared.hiddenCallbacks;
                        if (s !== null)
                            for (u.shared.hiddenCallbacks = null,
                            u = 0; u < s.length; u++)
                                Rs(s[u], c)
                    } catch (g) {
                        il(a, a.return, g)
                    }
                }
                e && i & 64 && wo(n),
                nu(n, n.return);
                break;
            case 27:
                ko(n);
            case 26:
            case 5:
                kt(u, n, e),
                e && a === null && i & 4 && Jo(n),
                nu(n, n.return);
                break;
            case 12:
                kt(u, n, e);
                break;
            case 31:
                kt(u, n, e),
                e && i & 4 && lr(u, n);
                break;
            case 13:
                kt(u, n, e),
                e && i & 4 && tr(u, n);
                break;
            case 22:
                n.memoizedState === null && kt(u, n, e),
                nu(n, n.return);
                break;
            case 30:
                break;
            default:
                kt(u, n, e)
            }
            t = t.sibling
        }
    }
    function xc(l, t) {
        var e = null;
        l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool),
        l = null,
        t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool),
        l !== e && (l != null && l.refCount++,
        e != null && wa(e))
    }
    function Nc(l, t) {
        l = null,
        t.alternate !== null && (l = t.alternate.memoizedState.cache),
        t = t.memoizedState.cache,
        t !== l && (t.refCount++,
        l != null && wa(l))
    }
    function Ot(l, t, e, a) {
        if (t.subtreeFlags & 10256)
            for (t = t.child; t !== null; )
                ur(l, t, e, a),
                t = t.sibling
    }
    function ur(l, t, e, a) {
        var u = t.flags;
        switch (t.tag) {
        case 0:
        case 11:
        case 15:
            Ot(l, t, e, a),
            u & 2048 && uu(9, t);
            break;
        case 1:
            Ot(l, t, e, a);
            break;
        case 3:
            Ot(l, t, e, a),
            u & 2048 && (l = null,
            t.alternate !== null && (l = t.alternate.memoizedState.cache),
            t = t.memoizedState.cache,
            t !== l && (t.refCount++,
            l != null && wa(l)));
            break;
        case 12:
            if (u & 2048) {
                Ot(l, t, e, a),
                l = t.stateNode;
                try {
                    var n = t.memoizedProps
                      , i = n.id
                      , c = n.onPostCommit;
                    typeof c == "function" && c(i, t.alternate === null ? "mount" : "update", l.passiveEffectDuration, -0)
                } catch (s) {
                    il(t, t.return, s)
                }
            } else
                Ot(l, t, e, a);
            break;
        case 31:
            Ot(l, t, e, a);
            break;
        case 13:
            Ot(l, t, e, a);
            break;
        case 23:
            break;
        case 22:
            n = t.stateNode,
            i = t.alternate,
            t.memoizedState !== null ? n._visibility & 2 ? Ot(l, t, e, a) : iu(l, t) : n._visibility & 2 ? Ot(l, t, e, a) : (n._visibility |= 2,
            va(l, t, e, a, (t.subtreeFlags & 10256) !== 0 || !1)),
            u & 2048 && xc(i, t);
            break;
        case 24:
            Ot(l, t, e, a),
            u & 2048 && Nc(t.alternate, t);
            break;
        default:
            Ot(l, t, e, a)
        }
    }
    function va(l, t, e, a, u) {
        for (u = u && ((t.subtreeFlags & 10256) !== 0 || !1),
        t = t.child; t !== null; ) {
            var n = l
              , i = t
              , c = e
              , s = a
              , g = i.flags;
            switch (i.tag) {
            case 0:
            case 11:
            case 15:
                va(n, i, c, s, u),
                uu(8, i);
                break;
            case 23:
                break;
            case 22:
                var x = i.stateNode;
                i.memoizedState !== null ? x._visibility & 2 ? va(n, i, c, s, u) : iu(n, i) : (x._visibility |= 2,
                va(n, i, c, s, u)),
                u && g & 2048 && xc(i.alternate, i);
                break;
            case 24:
                va(n, i, c, s, u),
                u && g & 2048 && Nc(i.alternate, i);
                break;
            default:
                va(n, i, c, s, u)
            }
            t = t.sibling
        }
    }
    function iu(l, t) {
        if (t.subtreeFlags & 10256)
            for (t = t.child; t !== null; ) {
                var e = l
                  , a = t
                  , u = a.flags;
                switch (a.tag) {
                case 22:
                    iu(e, a),
                    u & 2048 && xc(a.alternate, a);
                    break;
                case 24:
                    iu(e, a),
                    u & 2048 && Nc(a.alternate, a);
                    break;
                default:
                    iu(e, a)
                }
                t = t.sibling
            }
    }
    var cu = 8192;
    function ga(l, t, e) {
        if (l.subtreeFlags & cu)
            for (l = l.child; l !== null; )
                nr(l, t, e),
                l = l.sibling
    }
    function nr(l, t, e) {
        switch (l.tag) {
        case 26:
            ga(l, t, e),
            l.flags & cu && l.memoizedState !== null && Zm(e, zt, l.memoizedState, l.memoizedProps);
            break;
        case 5:
            ga(l, t, e);
            break;
        case 3:
        case 4:
            var a = zt;
            zt = _n(l.stateNode.containerInfo),
            ga(l, t, e),
            zt = a;
            break;
        case 22:
            l.memoizedState === null && (a = l.alternate,
            a !== null && a.memoizedState !== null ? (a = cu,
            cu = 16777216,
            ga(l, t, e),
            cu = a) : ga(l, t, e));
            break;
        default:
            ga(l, t, e)
        }
    }
    function ir(l) {
        var t = l.alternate;
        if (t !== null && (l = t.child,
        l !== null)) {
            t.child = null;
            do
                t = l.sibling,
                l.sibling = null,
                l = t;
            while (l !== null)
        }
    }
    function fu(l) {
        var t = l.deletions;
        if ((l.flags & 16) !== 0) {
            if (t !== null)
                for (var e = 0; e < t.length; e++) {
                    var a = t[e];
                    Hl = a,
                    fr(a, l)
                }
            ir(l)
        }
        if (l.subtreeFlags & 10256)
            for (l = l.child; l !== null; )
                cr(l),
                l = l.sibling
    }
    function cr(l) {
        switch (l.tag) {
        case 0:
        case 11:
        case 15:
            fu(l),
            l.flags & 2048 && re(9, l, l.return);
            break;
        case 3:
            fu(l);
            break;
        case 12:
            fu(l);
            break;
        case 22:
            var t = l.stateNode;
            l.memoizedState !== null && t._visibility & 2 && (l.return === null || l.return.tag !== 13) ? (t._visibility &= -3,
            gn(l)) : fu(l);
            break;
        default:
            fu(l)
        }
    }
    function gn(l) {
        var t = l.deletions;
        if ((l.flags & 16) !== 0) {
            if (t !== null)
                for (var e = 0; e < t.length; e++) {
                    var a = t[e];
                    Hl = a,
                    fr(a, l)
                }
            ir(l)
        }
        for (l = l.child; l !== null; ) {
            switch (t = l,
            t.tag) {
            case 0:
            case 11:
            case 15:
                re(8, t, t.return),
                gn(t);
                break;
            case 22:
                e = t.stateNode,
                e._visibility & 2 && (e._visibility &= -3,
                gn(t));
                break;
            default:
                gn(t)
            }
            l = l.sibling
        }
    }
    function fr(l, t) {
        for (; Hl !== null; ) {
            var e = Hl;
            switch (e.tag) {
            case 0:
            case 11:
            case 15:
                re(8, e, t);
                break;
            case 23:
            case 22:
                if (e.memoizedState !== null && e.memoizedState.cachePool !== null) {
                    var a = e.memoizedState.cachePool.pool;
                    a != null && a.refCount++
                }
                break;
            case 24:
                wa(e.memoizedState.cache)
            }
            if (a = e.child,
            a !== null)
                a.return = e,
                Hl = a;
            else
                l: for (e = l; Hl !== null; ) {
                    a = Hl;
                    var u = a.sibling
                      , n = a.return;
                    if (Io(a),
                    a === e) {
                        Hl = null;
                        break l
                    }
                    if (u !== null) {
                        u.return = n,
                        Hl = u;
                        break l
                    }
                    Hl = n
                }
        }
    }
    var nm = {
        getCacheForType: function(l) {
            var t = Gl(Dl)
              , e = t.data.get(l);
            return e === void 0 && (e = l(),
            t.data.set(l, e)),
            e
        },
        cacheSignal: function() {
            return Gl(Dl).controller.signal
        }
    }
      , im = typeof WeakMap == "function" ? WeakMap : Map
      , al = 0
      , yl = null
      , F = null
      , I = 0
      , nl = 0
      , ot = null
      , de = !1
      , ba = !1
      , zc = !1
      , Ft = 0
      , El = 0
      , me = 0
      , Ve = 0
      , Oc = 0
      , rt = 0
      , Sa = 0
      , su = null
      , tt = null
      , Dc = !1
      , bn = 0
      , sr = 0
      , Sn = 1 / 0
      , pn = null
      , he = null
      , Cl = 0
      , ye = null
      , pa = null
      , Wt = 0
      , Mc = 0
      , _c = null
      , or = null
      , ou = 0
      , jc = null;
    function dt() {
        return (al & 2) !== 0 && I !== 0 ? I & -I : N.T !== null ? Bc() : Nf()
    }
    function rr() {
        if (rt === 0)
            if ((I & 536870912) === 0 || ll) {
                var l = Ou;
                Ou <<= 1,
                (Ou & 3932160) === 0 && (Ou = 262144),
                rt = l
            } else
                rt = 536870912;
        return l = ft.current,
        l !== null && (l.flags |= 32),
        rt
    }
    function et(l, t, e) {
        (l === yl && (nl === 2 || nl === 9) || l.cancelPendingCommit !== null) && (Aa(l, 0),
        ve(l, I, rt, !1)),
        ja(l, e),
        ((al & 2) === 0 || l !== yl) && (l === yl && ((al & 2) === 0 && (Ve |= e),
        El === 4 && ve(l, I, rt, !1)),
        Ct(l))
    }
    function dr(l, t, e) {
        if ((al & 6) !== 0)
            throw Error(o(327));
        var a = !e && (t & 127) === 0 && (t & l.expiredLanes) === 0 || _a(l, t)
          , u = a ? sm(l, t) : Rc(l, t, !0)
          , n = a;
        do {
            if (u === 0) {
                ba && !a && ve(l, t, 0, !1);
                break
            } else {
                if (e = l.current.alternate,
                n && !cm(e)) {
                    u = Rc(l, t, !1),
                    n = !1;
                    continue
                }
                if (u === 2) {
                    if (n = t,
                    l.errorRecoveryDisabledLanes & n)
                        var i = 0;
                    else
                        i = l.pendingLanes & -536870913,
                        i = i !== 0 ? i : i & 536870912 ? 536870912 : 0;
                    if (i !== 0) {
                        t = i;
                        l: {
                            var c = l;
                            u = su;
                            var s = c.current.memoizedState.isDehydrated;
                            if (s && (Aa(c, i).flags |= 256),
                            i = Rc(c, i, !1),
                            i !== 2) {
                                if (zc && !s) {
                                    c.errorRecoveryDisabledLanes |= n,
                                    Ve |= n,
                                    u = 4;
                                    break l
                                }
                                n = tt,
                                tt = u,
                                n !== null && (tt === null ? tt = n : tt.push.apply(tt, n))
                            }
                            u = i
                        }
                        if (n = !1,
                        u !== 2)
                            continue
                    }
                }
                if (u === 1) {
                    Aa(l, 0),
                    ve(l, t, 0, !0);
                    break
                }
                l: {
                    switch (a = l,
                    n = u,
                    n) {
                    case 0:
                    case 1:
                        throw Error(o(345));
                    case 4:
                        if ((t & 4194048) !== t)
                            break;
                    case 6:
                        ve(a, t, rt, !de);
                        break l;
                    case 2:
                        tt = null;
                        break;
                    case 3:
                    case 5:
                        break;
                    default:
                        throw Error(o(329))
                    }
                    if ((t & 62914560) === t && (u = bn + 300 - at(),
                    10 < u)) {
                        if (ve(a, t, rt, !de),
                        Mu(a, 0, !0) !== 0)
                            break l;
                        Wt = t,
                        a.timeoutHandle = Vr(mr.bind(null, a, e, tt, pn, Dc, t, rt, Ve, Sa, de, n, "Throttled", -0, 0), u);
                        break l
                    }
                    mr(a, e, tt, pn, Dc, t, rt, Ve, Sa, de, n, null, -0, 0)
                }
            }
            break
        } while (!0);
        Ct(l)
    }
    function mr(l, t, e, a, u, n, i, c, s, g, x, O, S, T) {
        if (l.timeoutHandle = -1,
        O = t.subtreeFlags,
        O & 8192 || (O & 16785408) === 16785408) {
            O = {
                stylesheets: null,
                count: 0,
                imgCount: 0,
                imgBytes: 0,
                suspenseyImages: [],
                waitingForImages: !0,
                waitingForViewTransition: !1,
                unsuspend: Lt
            },
            nr(t, n, O);
            var B = (n & 62914560) === n ? bn - at() : (n & 4194048) === n ? sr - at() : 0;
            if (B = wm(O, B),
            B !== null) {
                Wt = n,
                l.cancelPendingCommit = B(Ar.bind(null, l, t, n, e, a, u, i, c, s, x, O, null, S, T)),
                ve(l, n, i, !g);
                return
            }
        }
        Ar(l, t, n, e, a, u, i, c, s)
    }
    function cm(l) {
        for (var t = l; ; ) {
            var e = t.tag;
            if ((e === 0 || e === 11 || e === 15) && t.flags & 16384 && (e = t.updateQueue,
            e !== null && (e = e.stores,
            e !== null)))
                for (var a = 0; a < e.length; a++) {
                    var u = e[a]
                      , n = u.getSnapshot;
                    u = u.value;
                    try {
                        if (!it(n(), u))
                            return !1
                    } catch {
                        return !1
                    }
                }
            if (e = t.child,
            t.subtreeFlags & 16384 && e !== null)
                e.return = t,
                t = e;
            else {
                if (t === l)
                    break;
                for (; t.sibling === null; ) {
                    if (t.return === null || t.return === l)
                        return !0;
                    t = t.return
                }
                t.sibling.return = t.return,
                t = t.sibling
            }
        }
        return !0
    }
    function ve(l, t, e, a) {
        t &= ~Oc,
        t &= ~Ve,
        l.suspendedLanes |= t,
        l.pingedLanes &= ~t,
        a && (l.warmLanes |= t),
        a = l.expirationTimes;
        for (var u = t; 0 < u; ) {
            var n = 31 - nt(u)
              , i = 1 << n;
            a[n] = -1,
            u &= ~i
        }
        e !== 0 && Tf(l, e, t)
    }
    function An() {
        return (al & 6) === 0 ? (ru(0),
        !1) : !0
    }
    function Cc() {
        if (F !== null) {
            if (nl === 0)
                var l = F.return;
            else
                l = F,
                Gt = Ue = null,
                $i(l),
                ra = null,
                Ja = 0,
                l = F;
            for (; l !== null; )
                Zo(l.alternate, l),
                l = l.return;
            F = null
        }
    }
    function Aa(l, t) {
        var e = l.timeoutHandle;
        e !== -1 && (l.timeoutHandle = -1,
        Om(e)),
        e = l.cancelPendingCommit,
        e !== null && (l.cancelPendingCommit = null,
        e()),
        Wt = 0,
        Cc(),
        yl = l,
        F = e = Yt(l.current, null),
        I = t,
        nl = 0,
        ot = null,
        de = !1,
        ba = _a(l, t),
        zc = !1,
        Sa = rt = Oc = Ve = me = El = 0,
        tt = su = null,
        Dc = !1,
        (t & 8) !== 0 && (t |= t & 32);
        var a = l.entangledLanes;
        if (a !== 0)
            for (l = l.entanglements,
            a &= t; 0 < a; ) {
                var u = 31 - nt(a)
                  , n = 1 << u;
                t |= l[u],
                a &= ~n
            }
        return Ft = t,
        Xu(),
        e
    }
    function hr(l, t) {
        J = null,
        N.H = tu,
        t === oa || t === ku ? (t = Ms(),
        nl = 3) : t === Li ? (t = Ms(),
        nl = 4) : nl = t === oc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1,
        ot = t,
        F === null && (El = 1,
        on(l, gt(t, l.current)))
    }
    function yr() {
        var l = ft.current;
        return l === null ? !0 : (I & 4194048) === I ? At === null : (I & 62914560) === I || (I & 536870912) !== 0 ? l === At : !1
    }
    function vr() {
        var l = N.H;
        return N.H = tu,
        l === null ? tu : l
    }
    function gr() {
        var l = N.A;
        return N.A = nm,
        l
    }
    function Tn() {
        El = 4,
        de || (I & 4194048) !== I && ft.current !== null || (ba = !0),
        (me & 134217727) === 0 && (Ve & 134217727) === 0 || yl === null || ve(yl, I, rt, !1)
    }
    function Rc(l, t, e) {
        var a = al;
        al |= 2;
        var u = vr()
          , n = gr();
        (yl !== l || I !== t) && (pn = null,
        Aa(l, t)),
        t = !1;
        var i = El;
        l: do
            try {
                if (nl !== 0 && F !== null) {
                    var c = F
                      , s = ot;
                    switch (nl) {
                    case 8:
                        Cc(),
                        i = 6;
                        break l;
                    case 3:
                    case 2:
                    case 9:
                    case 6:
                        ft.current === null && (t = !0);
                        var g = nl;
                        if (nl = 0,
                        ot = null,
                        Ta(l, c, s, g),
                        e && ba) {
                            i = 0;
                            break l
                        }
                        break;
                    default:
                        g = nl,
                        nl = 0,
                        ot = null,
                        Ta(l, c, s, g)
                    }
                }
                fm(),
                i = El;
                break
            } catch (x) {
                hr(l, x)
            }
        while (!0);
        return t && l.shellSuspendCounter++,
        Gt = Ue = null,
        al = a,
        N.H = u,
        N.A = n,
        F === null && (yl = null,
        I = 0,
        Xu()),
        i
    }
    function fm() {
        for (; F !== null; )
            br(F)
    }
    function sm(l, t) {
        var e = al;
        al |= 2;
        var a = vr()
          , u = gr();
        yl !== l || I !== t ? (pn = null,
        Sn = at() + 500,
        Aa(l, t)) : ba = _a(l, t);
        l: do
            try {
                if (nl !== 0 && F !== null) {
                    t = F;
                    var n = ot;
                    t: switch (nl) {
                    case 1:
                        nl = 0,
                        ot = null,
                        Ta(l, t, n, 1);
                        break;
                    case 2:
                    case 9:
                        if (Os(n)) {
                            nl = 0,
                            ot = null,
                            Sr(t);
                            break
                        }
                        t = function() {
                            nl !== 2 && nl !== 9 || yl !== l || (nl = 7),
                            Ct(l)
                        }
                        ,
                        n.then(t, t);
                        break l;
                    case 3:
                        nl = 7;
                        break l;
                    case 4:
                        nl = 5;
                        break l;
                    case 7:
                        Os(n) ? (nl = 0,
                        ot = null,
                        Sr(t)) : (nl = 0,
                        ot = null,
                        Ta(l, t, n, 7));
                        break;
                    case 5:
                        var i = null;
                        switch (F.tag) {
                        case 26:
                            i = F.memoizedState;
                        case 5:
                        case 27:
                            var c = F;
                            if (i ? u0(i) : c.stateNode.complete) {
                                nl = 0,
                                ot = null;
                                var s = c.sibling;
                                if (s !== null)
                                    F = s;
                                else {
                                    var g = c.return;
                                    g !== null ? (F = g,
                                    En(g)) : F = null
                                }
                                break t
                            }
                        }
                        nl = 0,
                        ot = null,
                        Ta(l, t, n, 5);
                        break;
                    case 6:
                        nl = 0,
                        ot = null,
                        Ta(l, t, n, 6);
                        break;
                    case 8:
                        Cc(),
                        El = 6;
                        break l;
                    default:
                        throw Error(o(462))
                    }
                }
                om();
                break
            } catch (x) {
                hr(l, x)
            }
        while (!0);
        return Gt = Ue = null,
        N.H = a,
        N.A = u,
        al = e,
        F !== null ? 0 : (yl = null,
        I = 0,
        Xu(),
        El)
    }
    function om() {
        for (; F !== null && !R0(); )
            br(F)
    }
    function br(l) {
        var t = Qo(l.alternate, l, Ft);
        l.memoizedProps = l.pendingProps,
        t === null ? En(l) : F = t
    }
    function Sr(l) {
        var t = l
          , e = t.alternate;
        switch (t.tag) {
        case 15:
        case 0:
            t = Lo(e, t, t.pendingProps, t.type, void 0, I);
            break;
        case 11:
            t = Lo(e, t, t.pendingProps, t.type.render, t.ref, I);
            break;
        case 5:
            $i(t);
        default:
            Zo(e, t),
            t = F = vs(t, Ft),
            t = Qo(e, t, Ft)
        }
        l.memoizedProps = l.pendingProps,
        t === null ? En(l) : F = t
    }
    function Ta(l, t, e, a) {
        Gt = Ue = null,
        $i(t),
        ra = null,
        Ja = 0;
        var u = t.return;
        try {
            if (Id(l, u, t, e, I)) {
                El = 1,
                on(l, gt(e, l.current)),
                F = null;
                return
            }
        } catch (n) {
            if (u !== null)
                throw F = u,
                n;
            El = 1,
            on(l, gt(e, l.current)),
            F = null;
            return
        }
        t.flags & 32768 ? (ll || a === 1 ? l = !0 : ba || (I & 536870912) !== 0 ? l = !1 : (de = l = !0,
        (a === 2 || a === 9 || a === 3 || a === 6) && (a = ft.current,
        a !== null && a.tag === 13 && (a.flags |= 16384))),
        pr(t, l)) : En(t)
    }
    function En(l) {
        var t = l;
        do {
            if ((t.flags & 32768) !== 0) {
                pr(t, de);
                return
            }
            l = t.return;
            var e = tm(t.alternate, t, Ft);
            if (e !== null) {
                F = e;
                return
            }
            if (t = t.sibling,
            t !== null) {
                F = t;
                return
            }
            F = t = l
        } while (t !== null);
        El === 0 && (El = 5)
    }
    function pr(l, t) {
        do {
            var e = em(l.alternate, l);
            if (e !== null) {
                e.flags &= 32767,
                F = e;
                return
            }
            if (e = l.return,
            e !== null && (e.flags |= 32768,
            e.subtreeFlags = 0,
            e.deletions = null),
            !t && (l = l.sibling,
            l !== null)) {
                F = l;
                return
            }
            F = l = e
        } while (l !== null);
        El = 6,
        F = null
    }
    function Ar(l, t, e, a, u, n, i, c, s) {
        l.cancelPendingCommit = null;
        do
            xn();
        while (Cl !== 0);
        if ((al & 6) !== 0)
            throw Error(o(327));
        if (t !== null) {
            if (t === l.current)
                throw Error(o(177));
            if (n = t.lanes | t.childLanes,
            n |= Ai,
            V0(l, e, n, i, c, s),
            l === yl && (F = yl = null,
            I = 0),
            pa = t,
            ye = l,
            Wt = e,
            Mc = n,
            _c = u,
            or = a,
            (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (l.callbackNode = null,
            l.callbackPriority = 0,
            hm(Nu, function() {
                return zr(),
                null
            })) : (l.callbackNode = null,
            l.callbackPriority = 0),
            a = (t.flags & 13878) !== 0,
            (t.subtreeFlags & 13878) !== 0 || a) {
                a = N.T,
                N.T = null,
                u = R.p,
                R.p = 2,
                i = al,
                al |= 4;
                try {
                    am(l, t, e)
                } finally {
                    al = i,
                    R.p = u,
                    N.T = a
                }
            }
            Cl = 1,
            Tr(),
            Er(),
            xr()
        }
    }
    function Tr() {
        if (Cl === 1) {
            Cl = 0;
            var l = ye
              , t = pa
              , e = (t.flags & 13878) !== 0;
            if ((t.subtreeFlags & 13878) !== 0 || e) {
                e = N.T,
                N.T = null;
                var a = R.p;
                R.p = 2;
                var u = al;
                al |= 4;
                try {
                    er(t, l);
                    var n = wc
                      , i = cs(l.containerInfo)
                      , c = n.focusedElem
                      , s = n.selectionRange;
                    if (i !== c && c && c.ownerDocument && is(c.ownerDocument.documentElement, c)) {
                        if (s !== null && vi(c)) {
                            var g = s.start
                              , x = s.end;
                            if (x === void 0 && (x = g),
                            "selectionStart"in c)
                                c.selectionStart = g,
                                c.selectionEnd = Math.min(x, c.value.length);
                            else {
                                var O = c.ownerDocument || document
                                  , S = O && O.defaultView || window;
                                if (S.getSelection) {
                                    var T = S.getSelection()
                                      , B = c.textContent.length
                                      , X = Math.min(s.start, B)
                                      , dl = s.end === void 0 ? X : Math.min(s.end, B);
                                    !T.extend && X > dl && (i = dl,
                                    dl = X,
                                    X = i);
                                    var h = ns(c, X)
                                      , d = ns(c, dl);
                                    if (h && d && (T.rangeCount !== 1 || T.anchorNode !== h.node || T.anchorOffset !== h.offset || T.focusNode !== d.node || T.focusOffset !== d.offset)) {
                                        var v = O.createRange();
                                        v.setStart(h.node, h.offset),
                                        T.removeAllRanges(),
                                        X > dl ? (T.addRange(v),
                                        T.extend(d.node, d.offset)) : (v.setEnd(d.node, d.offset),
                                        T.addRange(v))
                                    }
                                }
                            }
                        }
                        for (O = [],
                        T = c; T = T.parentNode; )
                            T.nodeType === 1 && O.push({
                                element: T,
                                left: T.scrollLeft,
                                top: T.scrollTop
                            });
                        for (typeof c.focus == "function" && c.focus(),
                        c = 0; c < O.length; c++) {
                            var z = O[c];
                            z.element.scrollLeft = z.left,
                            z.element.scrollTop = z.top
                        }
                    }
                    Ln = !!Zc,
                    wc = Zc = null
                } finally {
                    al = u,
                    R.p = a,
                    N.T = e
                }
            }
            l.current = t,
            Cl = 2
        }
    }
    function Er() {
        if (Cl === 2) {
            Cl = 0;
            var l = ye
              , t = pa
              , e = (t.flags & 8772) !== 0;
            if ((t.subtreeFlags & 8772) !== 0 || e) {
                e = N.T,
                N.T = null;
                var a = R.p;
                R.p = 2;
                var u = al;
                al |= 4;
                try {
                    Wo(l, t.alternate, t)
                } finally {
                    al = u,
                    R.p = a,
                    N.T = e
                }
            }
            Cl = 3
        }
    }
    function xr() {
        if (Cl === 4 || Cl === 3) {
            Cl = 0,
            U0();
            var l = ye
              , t = pa
              , e = Wt
              , a = or;
            (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? Cl = 5 : (Cl = 0,
            pa = ye = null,
            Nr(l, l.pendingLanes));
            var u = l.pendingLanes;
            if (u === 0 && (he = null),
            Wn(e),
            t = t.stateNode,
            ut && typeof ut.onCommitFiberRoot == "function")
                try {
                    ut.onCommitFiberRoot(Ma, t, void 0, (t.current.flags & 128) === 128)
                } catch {}
            if (a !== null) {
                t = N.T,
                u = R.p,
                R.p = 2,
                N.T = null;
                try {
                    for (var n = l.onRecoverableError, i = 0; i < a.length; i++) {
                        var c = a[i];
                        n(c.value, {
                            componentStack: c.stack
                        })
                    }
                } finally {
                    N.T = t,
                    R.p = u
                }
            }
            (Wt & 3) !== 0 && xn(),
            Ct(l),
            u = l.pendingLanes,
            (e & 261930) !== 0 && (u & 42) !== 0 ? l === jc ? ou++ : (ou = 0,
            jc = l) : ou = 0,
            ru(0)
        }
    }
    function Nr(l, t) {
        (l.pooledCacheLanes &= t) === 0 && (t = l.pooledCache,
        t != null && (l.pooledCache = null,
        wa(t)))
    }
    function xn() {
        return Tr(),
        Er(),
        xr(),
        zr()
    }
    function zr() {
        if (Cl !== 5)
            return !1;
        var l = ye
          , t = Mc;
        Mc = 0;
        var e = Wn(Wt)
          , a = N.T
          , u = R.p;
        try {
            R.p = 32 > e ? 32 : e,
            N.T = null,
            e = _c,
            _c = null;
            var n = ye
              , i = Wt;
            if (Cl = 0,
            pa = ye = null,
            Wt = 0,
            (al & 6) !== 0)
                throw Error(o(331));
            var c = al;
            if (al |= 4,
            cr(n.current),
            ur(n, n.current, i, e),
            al = c,
            ru(0, !1),
            ut && typeof ut.onPostCommitFiberRoot == "function")
                try {
                    ut.onPostCommitFiberRoot(Ma, n)
                } catch {}
            return !0
        } finally {
            R.p = u,
            N.T = a,
            Nr(l, t)
        }
    }
    function Or(l, t, e) {
        t = gt(e, t),
        t = sc(l.stateNode, t, 2),
        l = fe(l, t, 2),
        l !== null && (ja(l, 2),
        Ct(l))
    }
    function il(l, t, e) {
        if (l.tag === 3)
            Or(l, l, e);
        else
            for (; t !== null; ) {
                if (t.tag === 3) {
                    Or(t, l, e);
                    break
                } else if (t.tag === 1) {
                    var a = t.stateNode;
                    if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (he === null || !he.has(a))) {
                        l = gt(e, l),
                        e = Do(2),
                        a = fe(t, e, 2),
                        a !== null && (Mo(e, a, t, l),
                        ja(a, 2),
                        Ct(a));
                        break
                    }
                }
                t = t.return
            }
    }
    function Uc(l, t, e) {
        var a = l.pingCache;
        if (a === null) {
            a = l.pingCache = new im;
            var u = new Set;
            a.set(t, u)
        } else
            u = a.get(t),
            u === void 0 && (u = new Set,
            a.set(t, u));
        u.has(e) || (zc = !0,
        u.add(e),
        l = rm.bind(null, l, t, e),
        t.then(l, l))
    }
    function rm(l, t, e) {
        var a = l.pingCache;
        a !== null && a.delete(t),
        l.pingedLanes |= l.suspendedLanes & e,
        l.warmLanes &= ~e,
        yl === l && (I & e) === e && (El === 4 || El === 3 && (I & 62914560) === I && 300 > at() - bn ? (al & 2) === 0 && Aa(l, 0) : Oc |= e,
        Sa === I && (Sa = 0)),
        Ct(l)
    }
    function Dr(l, t) {
        t === 0 && (t = Af()),
        l = je(l, t),
        l !== null && (ja(l, t),
        Ct(l))
    }
    function dm(l) {
        var t = l.memoizedState
          , e = 0;
        t !== null && (e = t.retryLane),
        Dr(l, e)
    }
    function mm(l, t) {
        var e = 0;
        switch (l.tag) {
        case 31:
        case 13:
            var a = l.stateNode
              , u = l.memoizedState;
            u !== null && (e = u.retryLane);
            break;
        case 19:
            a = l.stateNode;
            break;
        case 22:
            a = l.stateNode._retryCache;
            break;
        default:
            throw Error(o(314))
        }
        a !== null && a.delete(t),
        Dr(l, e)
    }
    function hm(l, t) {
        return Jn(l, t)
    }
    var Nn = null
      , Ea = null
      , Hc = !1
      , zn = !1
      , Lc = !1
      , ge = 0;
    function Ct(l) {
        l !== Ea && l.next === null && (Ea === null ? Nn = Ea = l : Ea = Ea.next = l),
        zn = !0,
        Hc || (Hc = !0,
        vm())
    }
    function ru(l, t) {
        if (!Lc && zn) {
            Lc = !0;
            do
                for (var e = !1, a = Nn; a !== null; ) {
                    if (l !== 0) {
                        var u = a.pendingLanes;
                        if (u === 0)
                            var n = 0;
                        else {
                            var i = a.suspendedLanes
                              , c = a.pingedLanes;
                            n = (1 << 31 - nt(42 | l) + 1) - 1,
                            n &= u & ~(i & ~c),
                            n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0
                        }
                        n !== 0 && (e = !0,
                        Cr(a, n))
                    } else
                        n = I,
                        n = Mu(a, a === yl ? n : 0, a.cancelPendingCommit !== null || a.timeoutHandle !== -1),
                        (n & 3) === 0 || _a(a, n) || (e = !0,
                        Cr(a, n));
                    a = a.next
                }
            while (e);
            Lc = !1
        }
    }
    function ym() {
        Mr()
    }
    function Mr() {
        zn = Hc = !1;
        var l = 0;
        ge !== 0 && zm() && (l = ge);
        for (var t = at(), e = null, a = Nn; a !== null; ) {
            var u = a.next
              , n = _r(a, t);
            n === 0 ? (a.next = null,
            e === null ? Nn = u : e.next = u,
            u === null && (Ea = e)) : (e = a,
            (l !== 0 || (n & 3) !== 0) && (zn = !0)),
            a = u
        }
        Cl !== 0 && Cl !== 5 || ru(l),
        ge !== 0 && (ge = 0)
    }
    function _r(l, t) {
        for (var e = l.suspendedLanes, a = l.pingedLanes, u = l.expirationTimes, n = l.pendingLanes & -62914561; 0 < n; ) {
            var i = 31 - nt(n)
              , c = 1 << i
              , s = u[i];
            s === -1 ? ((c & e) === 0 || (c & a) !== 0) && (u[i] = Q0(c, t)) : s <= t && (l.expiredLanes |= c),
            n &= ~c
        }
        if (t = yl,
        e = I,
        e = Mu(l, l === t ? e : 0, l.cancelPendingCommit !== null || l.timeoutHandle !== -1),
        a = l.callbackNode,
        e === 0 || l === t && (nl === 2 || nl === 9) || l.cancelPendingCommit !== null)
            return a !== null && a !== null && $n(a),
            l.callbackNode = null,
            l.callbackPriority = 0;
        if ((e & 3) === 0 || _a(l, e)) {
            if (t = e & -e,
            t === l.callbackPriority)
                return t;
            switch (a !== null && $n(a),
            Wn(e)) {
            case 2:
            case 8:
                e = Sf;
                break;
            case 32:
                e = Nu;
                break;
            case 268435456:
                e = pf;
                break;
            default:
                e = Nu
            }
            return a = jr.bind(null, l),
            e = Jn(e, a),
            l.callbackPriority = t,
            l.callbackNode = e,
            t
        }
        return a !== null && a !== null && $n(a),
        l.callbackPriority = 2,
        l.callbackNode = null,
        2
    }
    function jr(l, t) {
        if (Cl !== 0 && Cl !== 5)
            return l.callbackNode = null,
            l.callbackPriority = 0,
            null;
        var e = l.callbackNode;
        if (xn() && l.callbackNode !== e)
            return null;
        var a = I;
        return a = Mu(l, l === yl ? a : 0, l.cancelPendingCommit !== null || l.timeoutHandle !== -1),
        a === 0 ? null : (dr(l, a, t),
        _r(l, at()),
        l.callbackNode != null && l.callbackNode === e ? jr.bind(null, l) : null)
    }
    function Cr(l, t) {
        if (xn())
            return null;
        dr(l, t, !0)
    }
    function vm() {
        Dm(function() {
            (al & 6) !== 0 ? Jn(bf, ym) : Mr()
        })
    }
    function Bc() {
        if (ge === 0) {
            var l = fa;
            l === 0 && (l = zu,
            zu <<= 1,
            (zu & 261888) === 0 && (zu = 256)),
            ge = l
        }
        return ge
    }
    function Rr(l) {
        return l == null || typeof l == "symbol" || typeof l == "boolean" ? null : typeof l == "function" ? l : Ru("" + l)
    }
    function Ur(l, t) {
        var e = t.ownerDocument.createElement("input");
        return e.name = t.name,
        e.value = t.value,
        l.id && e.setAttribute("form", l.id),
        t.parentNode.insertBefore(e, t),
        l = new FormData(l),
        e.parentNode.removeChild(e),
        l
    }
    function gm(l, t, e, a, u) {
        if (t === "submit" && e && e.stateNode === u) {
            var n = Rr((u[Fl] || null).action)
              , i = a.submitter;
            i && (t = (t = i[Fl] || null) ? Rr(t.formAction) : i.getAttribute("formAction"),
            t !== null && (n = t,
            i = null));
            var c = new Bu("action","action",null,a,u);
            l.push({
                event: c,
                listeners: [{
                    instance: null,
                    listener: function() {
                        if (a.defaultPrevented) {
                            if (ge !== 0) {
                                var s = i ? Ur(u, i) : new FormData(u);
                                ac(e, {
                                    pending: !0,
                                    data: s,
                                    method: u.method,
                                    action: n
                                }, null, s)
                            }
                        } else
                            typeof n == "function" && (c.preventDefault(),
                            s = i ? Ur(u, i) : new FormData(u),
                            ac(e, {
                                pending: !0,
                                data: s,
                                method: u.method,
                                action: n
                            }, n, s))
                    },
                    currentTarget: u
                }]
            })
        }
    }
    for (var Yc = 0; Yc < pi.length; Yc++) {
        var qc = pi[Yc]
          , bm = qc.toLowerCase()
          , Sm = qc[0].toUpperCase() + qc.slice(1);
        Nt(bm, "on" + Sm)
    }
    Nt(os, "onAnimationEnd"),
    Nt(rs, "onAnimationIteration"),
    Nt(ds, "onAnimationStart"),
    Nt("dblclick", "onDoubleClick"),
    Nt("focusin", "onFocus"),
    Nt("focusout", "onBlur"),
    Nt(Hd, "onTransitionRun"),
    Nt(Ld, "onTransitionStart"),
    Nt(Bd, "onTransitionCancel"),
    Nt(ms, "onTransitionEnd"),
    $e("onMouseEnter", ["mouseout", "mouseover"]),
    $e("onMouseLeave", ["mouseout", "mouseover"]),
    $e("onPointerEnter", ["pointerout", "pointerover"]),
    $e("onPointerLeave", ["pointerout", "pointerover"]),
    Oe("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")),
    Oe("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),
    Oe("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    Oe("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")),
    Oe("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")),
    Oe("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
    var du = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ")
      , pm = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(du));
    function Hr(l, t) {
        t = (t & 4) !== 0;
        for (var e = 0; e < l.length; e++) {
            var a = l[e]
              , u = a.event;
            a = a.listeners;
            l: {
                var n = void 0;
                if (t)
                    for (var i = a.length - 1; 0 <= i; i--) {
                        var c = a[i]
                          , s = c.instance
                          , g = c.currentTarget;
                        if (c = c.listener,
                        s !== n && u.isPropagationStopped())
                            break l;
                        n = c,
                        u.currentTarget = g;
                        try {
                            n(u)
                        } catch (x) {
                            Gu(x)
                        }
                        u.currentTarget = null,
                        n = s
                    }
                else
                    for (i = 0; i < a.length; i++) {
                        if (c = a[i],
                        s = c.instance,
                        g = c.currentTarget,
                        c = c.listener,
                        s !== n && u.isPropagationStopped())
                            break l;
                        n = c,
                        u.currentTarget = g;
                        try {
                            n(u)
                        } catch (x) {
                            Gu(x)
                        }
                        u.currentTarget = null,
                        n = s
                    }
            }
        }
    }
    function W(l, t) {
        var e = t[In];
        e === void 0 && (e = t[In] = new Set);
        var a = l + "__bubble";
        e.has(a) || (Lr(t, l, 2, !1),
        e.add(a))
    }
    function Gc(l, t, e) {
        var a = 0;
        t && (a |= 4),
        Lr(e, l, a, t)
    }
    var On = "_reactListening" + Math.random().toString(36).slice(2);
    function Xc(l) {
        if (!l[On]) {
            l[On] = !0,
            Df.forEach(function(e) {
                e !== "selectionchange" && (pm.has(e) || Gc(e, !1, l),
                Gc(e, !0, l))
            });
            var t = l.nodeType === 9 ? l : l.ownerDocument;
            t === null || t[On] || (t[On] = !0,
            Gc("selectionchange", !1, t))
        }
    }
    function Lr(l, t, e, a) {
        switch (r0(t)) {
        case 2:
            var u = $m;
            break;
        case 8:
            u = km;
            break;
        default:
            u = ef
        }
        e = u.bind(null, t, e, l),
        u = void 0,
        !ci || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (u = !0),
        a ? u !== void 0 ? l.addEventListener(t, e, {
            capture: !0,
            passive: u
        }) : l.addEventListener(t, e, !0) : u !== void 0 ? l.addEventListener(t, e, {
            passive: u
        }) : l.addEventListener(t, e, !1)
    }
    function Qc(l, t, e, a, u) {
        var n = a;
        if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
            l: for (; ; ) {
                if (a === null)
                    return;
                var i = a.tag;
                if (i === 3 || i === 4) {
                    var c = a.stateNode.containerInfo;
                    if (c === u)
                        break;
                    if (i === 4)
                        for (i = a.return; i !== null; ) {
                            var s = i.tag;
                            if ((s === 3 || s === 4) && i.stateNode.containerInfo === u)
                                return;
                            i = i.return
                        }
                    for (; c !== null; ) {
                        if (i = we(c),
                        i === null)
                            return;
                        if (s = i.tag,
                        s === 5 || s === 6 || s === 26 || s === 27) {
                            a = n = i;
                            continue l
                        }
                        c = c.parentNode
                    }
                }
                a = a.return
            }
        Gf(function() {
            var g = n
              , x = ni(e)
              , O = [];
            l: {
                var S = hs.get(l);
                if (S !== void 0) {
                    var T = Bu
                      , B = l;
                    switch (l) {
                    case "keypress":
                        if (Hu(e) === 0)
                            break l;
                    case "keydown":
                    case "keyup":
                        T = md;
                        break;
                    case "focusin":
                        B = "focus",
                        T = ri;
                        break;
                    case "focusout":
                        B = "blur",
                        T = ri;
                        break;
                    case "beforeblur":
                    case "afterblur":
                        T = ri;
                        break;
                    case "click":
                        if (e.button === 2)
                            break l;
                    case "auxclick":
                    case "dblclick":
                    case "mousedown":
                    case "mousemove":
                    case "mouseup":
                    case "mouseout":
                    case "mouseover":
                    case "contextmenu":
                        T = Vf;
                        break;
                    case "drag":
                    case "dragend":
                    case "dragenter":
                    case "dragexit":
                    case "dragleave":
                    case "dragover":
                    case "dragstart":
                    case "drop":
                        T = td;
                        break;
                    case "touchcancel":
                    case "touchend":
                    case "touchmove":
                    case "touchstart":
                        T = vd;
                        break;
                    case os:
                    case rs:
                    case ds:
                        T = ud;
                        break;
                    case ms:
                        T = bd;
                        break;
                    case "scroll":
                    case "scrollend":
                        T = P0;
                        break;
                    case "wheel":
                        T = pd;
                        break;
                    case "copy":
                    case "cut":
                    case "paste":
                        T = id;
                        break;
                    case "gotpointercapture":
                    case "lostpointercapture":
                    case "pointercancel":
                    case "pointerdown":
                    case "pointermove":
                    case "pointerout":
                    case "pointerover":
                    case "pointerup":
                        T = wf;
                        break;
                    case "toggle":
                    case "beforetoggle":
                        T = Td
                    }
                    var X = (t & 4) !== 0
                      , dl = !X && (l === "scroll" || l === "scrollend")
                      , h = X ? S !== null ? S + "Capture" : null : S;
                    X = [];
                    for (var d = g, v; d !== null; ) {
                        var z = d;
                        if (v = z.stateNode,
                        z = z.tag,
                        z !== 5 && z !== 26 && z !== 27 || v === null || h === null || (z = Ua(d, h),
                        z != null && X.push(mu(d, z, v))),
                        dl)
                            break;
                        d = d.return
                    }
                    0 < X.length && (S = new T(S,B,null,e,x),
                    O.push({
                        event: S,
                        listeners: X
                    }))
                }
            }
            if ((t & 7) === 0) {
                l: {
                    if (S = l === "mouseover" || l === "pointerover",
                    T = l === "mouseout" || l === "pointerout",
                    S && e !== ui && (B = e.relatedTarget || e.fromElement) && (we(B) || B[Ze]))
                        break l;
                    if ((T || S) && (S = x.window === x ? x : (S = x.ownerDocument) ? S.defaultView || S.parentWindow : window,
                    T ? (B = e.relatedTarget || e.toElement,
                    T = g,
                    B = B ? we(B) : null,
                    B !== null && (dl = b(B),
                    X = B.tag,
                    B !== dl || X !== 5 && X !== 27 && X !== 6) && (B = null)) : (T = null,
                    B = g),
                    T !== B)) {
                        if (X = Vf,
                        z = "onMouseLeave",
                        h = "onMouseEnter",
                        d = "mouse",
                        (l === "pointerout" || l === "pointerover") && (X = wf,
                        z = "onPointerLeave",
                        h = "onPointerEnter",
                        d = "pointer"),
                        dl = T == null ? S : Ra(T),
                        v = B == null ? S : Ra(B),
                        S = new X(z,d + "leave",T,e,x),
                        S.target = dl,
                        S.relatedTarget = v,
                        z = null,
                        we(x) === g && (X = new X(h,d + "enter",B,e,x),
                        X.target = v,
                        X.relatedTarget = dl,
                        z = X),
                        dl = z,
                        T && B)
                            t: {
                                for (X = Am,
                                h = T,
                                d = B,
                                v = 0,
                                z = h; z; z = X(z))
                                    v++;
                                z = 0;
                                for (var G = d; G; G = X(G))
                                    z++;
                                for (; 0 < v - z; )
                                    h = X(h),
                                    v--;
                                for (; 0 < z - v; )
                                    d = X(d),
                                    z--;
                                for (; v--; ) {
                                    if (h === d || d !== null && h === d.alternate) {
                                        X = h;
                                        break t
                                    }
                                    h = X(h),
                                    d = X(d)
                                }
                                X = null
                            }
                        else
                            X = null;
                        T !== null && Br(O, S, T, X, !1),
                        B !== null && dl !== null && Br(O, dl, B, X, !0)
                    }
                }
                l: {
                    if (S = g ? Ra(g) : window,
                    T = S.nodeName && S.nodeName.toLowerCase(),
                    T === "select" || T === "input" && S.type === "file")
                        var tl = Pf;
                    else if (Wf(S))
                        if (ls)
                            tl = Cd;
                        else {
                            tl = _d;
                            var q = Md
                        }
                    else
                        T = S.nodeName,
                        !T || T.toLowerCase() !== "input" || S.type !== "checkbox" && S.type !== "radio" ? g && ai(g.elementType) && (tl = Pf) : tl = jd;
                    if (tl && (tl = tl(l, g))) {
                        If(O, tl, e, x);
                        break l
                    }
                    q && q(l, S, g),
                    l === "focusout" && g && S.type === "number" && g.memoizedProps.value != null && ei(S, "number", S.value)
                }
                switch (q = g ? Ra(g) : window,
                l) {
                case "focusin":
                    (Wf(q) || q.contentEditable === "true") && (la = q,
                    gi = g,
                    Qa = null);
                    break;
                case "focusout":
                    Qa = gi = la = null;
                    break;
                case "mousedown":
                    bi = !0;
                    break;
                case "contextmenu":
                case "mouseup":
                case "dragend":
                    bi = !1,
                    fs(O, e, x);
                    break;
                case "selectionchange":
                    if (Ud)
                        break;
                case "keydown":
                case "keyup":
                    fs(O, e, x)
                }
                var $;
                if (mi)
                    l: {
                        switch (l) {
                        case "compositionstart":
                            var P = "onCompositionStart";
                            break l;
                        case "compositionend":
                            P = "onCompositionEnd";
                            break l;
                        case "compositionupdate":
                            P = "onCompositionUpdate";
                            break l
                        }
                        P = void 0
                    }
                else
                    Pe ? kf(l, e) && (P = "onCompositionEnd") : l === "keydown" && e.keyCode === 229 && (P = "onCompositionStart");
                P && (Kf && e.locale !== "ko" && (Pe || P !== "onCompositionStart" ? P === "onCompositionEnd" && Pe && ($ = Xf()) : (te = x,
                fi = "value"in te ? te.value : te.textContent,
                Pe = !0)),
                q = Dn(g, P),
                0 < q.length && (P = new Zf(P,l,null,e,x),
                O.push({
                    event: P,
                    listeners: q
                }),
                $ ? P.data = $ : ($ = Ff(e),
                $ !== null && (P.data = $)))),
                ($ = xd ? Nd(l, e) : zd(l, e)) && (P = Dn(g, "onBeforeInput"),
                0 < P.length && (q = new Zf("onBeforeInput","beforeinput",null,e,x),
                O.push({
                    event: q,
                    listeners: P
                }),
                q.data = $)),
                gm(O, l, g, e, x)
            }
            Hr(O, t)
        })
    }
    function mu(l, t, e) {
        return {
            instance: l,
            listener: t,
            currentTarget: e
        }
    }
    function Dn(l, t) {
        for (var e = t + "Capture", a = []; l !== null; ) {
            var u = l
              , n = u.stateNode;
            if (u = u.tag,
            u !== 5 && u !== 26 && u !== 27 || n === null || (u = Ua(l, e),
            u != null && a.unshift(mu(l, u, n)),
            u = Ua(l, t),
            u != null && a.push(mu(l, u, n))),
            l.tag === 3)
                return a;
            l = l.return
        }
        return []
    }
    function Am(l) {
        if (l === null)
            return null;
        do
            l = l.return;
        while (l && l.tag !== 5 && l.tag !== 27);
        return l || null
    }
    function Br(l, t, e, a, u) {
        for (var n = t._reactName, i = []; e !== null && e !== a; ) {
            var c = e
              , s = c.alternate
              , g = c.stateNode;
            if (c = c.tag,
            s !== null && s === a)
                break;
            c !== 5 && c !== 26 && c !== 27 || g === null || (s = g,
            u ? (g = Ua(e, n),
            g != null && i.unshift(mu(e, g, s))) : u || (g = Ua(e, n),
            g != null && i.push(mu(e, g, s)))),
            e = e.return
        }
        i.length !== 0 && l.push({
            event: t,
            listeners: i
        })
    }
    var Tm = /\r\n?/g
      , Em = /\u0000|\uFFFD/g;
    function Yr(l) {
        return (typeof l == "string" ? l : "" + l).replace(Tm, `
`).replace(Em, "")
    }
    function qr(l, t) {
        return t = Yr(t),
        Yr(l) === t
    }
    function rl(l, t, e, a, u, n) {
        switch (e) {
        case "children":
            typeof a == "string" ? t === "body" || t === "textarea" && a === "" || Fe(l, a) : (typeof a == "number" || typeof a == "bigint") && t !== "body" && Fe(l, "" + a);
            break;
        case "className":
            ju(l, "class", a);
            break;
        case "tabIndex":
            ju(l, "tabindex", a);
            break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
            ju(l, e, a);
            break;
        case "style":
            Yf(l, a, n);
            break;
        case "data":
            if (t !== "object") {
                ju(l, "data", a);
                break
            }
        case "src":
        case "href":
            if (a === "" && (t !== "a" || e !== "href")) {
                l.removeAttribute(e);
                break
            }
            if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
                l.removeAttribute(e);
                break
            }
            a = Ru("" + a),
            l.setAttribute(e, a);
            break;
        case "action":
        case "formAction":
            if (typeof a == "function") {
                l.setAttribute(e, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
                break
            } else
                typeof n == "function" && (e === "formAction" ? (t !== "input" && rl(l, t, "name", u.name, u, null),
                rl(l, t, "formEncType", u.formEncType, u, null),
                rl(l, t, "formMethod", u.formMethod, u, null),
                rl(l, t, "formTarget", u.formTarget, u, null)) : (rl(l, t, "encType", u.encType, u, null),
                rl(l, t, "method", u.method, u, null),
                rl(l, t, "target", u.target, u, null)));
            if (a == null || typeof a == "symbol" || typeof a == "boolean") {
                l.removeAttribute(e);
                break
            }
            a = Ru("" + a),
            l.setAttribute(e, a);
            break;
        case "onClick":
            a != null && (l.onclick = Lt);
            break;
        case "onScroll":
            a != null && W("scroll", l);
            break;
        case "onScrollEnd":
            a != null && W("scrollend", l);
            break;
        case "dangerouslySetInnerHTML":
            if (a != null) {
                if (typeof a != "object" || !("__html"in a))
                    throw Error(o(61));
                if (e = a.__html,
                e != null) {
                    if (u.children != null)
                        throw Error(o(60));
                    l.innerHTML = e
                }
            }
            break;
        case "multiple":
            l.multiple = a && typeof a != "function" && typeof a != "symbol";
            break;
        case "muted":
            l.muted = a && typeof a != "function" && typeof a != "symbol";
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
            if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
                l.removeAttribute("xlink:href");
                break
            }
            e = Ru("" + a),
            l.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", e);
            break;
        case "contentEditable":
        case "spellCheck":
        case "draggable":
        case "value":
        case "autoReverse":
        case "externalResourcesRequired":
        case "focusable":
        case "preserveAlpha":
            a != null && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(e, "" + a) : l.removeAttribute(e);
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
            a && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(e, "") : l.removeAttribute(e);
            break;
        case "capture":
        case "download":
            a === !0 ? l.setAttribute(e, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(e, a) : l.removeAttribute(e);
            break;
        case "cols":
        case "rows":
        case "size":
        case "span":
            a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? l.setAttribute(e, a) : l.removeAttribute(e);
            break;
        case "rowSpan":
        case "start":
            a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? l.removeAttribute(e) : l.setAttribute(e, a);
            break;
        case "popover":
            W("beforetoggle", l),
            W("toggle", l),
            _u(l, "popover", a);
            break;
        case "xlinkActuate":
            Ht(l, "http://www.w3.org/1999/xlink", "xlink:actuate", a);
            break;
        case "xlinkArcrole":
            Ht(l, "http://www.w3.org/1999/xlink", "xlink:arcrole", a);
            break;
        case "xlinkRole":
            Ht(l, "http://www.w3.org/1999/xlink", "xlink:role", a);
            break;
        case "xlinkShow":
            Ht(l, "http://www.w3.org/1999/xlink", "xlink:show", a);
            break;
        case "xlinkTitle":
            Ht(l, "http://www.w3.org/1999/xlink", "xlink:title", a);
            break;
        case "xlinkType":
            Ht(l, "http://www.w3.org/1999/xlink", "xlink:type", a);
            break;
        case "xmlBase":
            Ht(l, "http://www.w3.org/XML/1998/namespace", "xml:base", a);
            break;
        case "xmlLang":
            Ht(l, "http://www.w3.org/XML/1998/namespace", "xml:lang", a);
            break;
        case "xmlSpace":
            Ht(l, "http://www.w3.org/XML/1998/namespace", "xml:space", a);
            break;
        case "is":
            _u(l, "is", a);
            break;
        case "innerText":
        case "textContent":
            break;
        default:
            (!(2 < e.length) || e[0] !== "o" && e[0] !== "O" || e[1] !== "n" && e[1] !== "N") && (e = W0.get(e) || e,
            _u(l, e, a))
        }
    }
    function Vc(l, t, e, a, u, n) {
        switch (e) {
        case "style":
            Yf(l, a, n);
            break;
        case "dangerouslySetInnerHTML":
            if (a != null) {
                if (typeof a != "object" || !("__html"in a))
                    throw Error(o(61));
                if (e = a.__html,
                e != null) {
                    if (u.children != null)
                        throw Error(o(60));
                    l.innerHTML = e
                }
            }
            break;
        case "children":
            typeof a == "string" ? Fe(l, a) : (typeof a == "number" || typeof a == "bigint") && Fe(l, "" + a);
            break;
        case "onScroll":
            a != null && W("scroll", l);
            break;
        case "onScrollEnd":
            a != null && W("scrollend", l);
            break;
        case "onClick":
            a != null && (l.onclick = Lt);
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
            if (!Mf.hasOwnProperty(e))
                l: {
                    if (e[0] === "o" && e[1] === "n" && (u = e.endsWith("Capture"),
                    t = e.slice(2, u ? e.length - 7 : void 0),
                    n = l[Fl] || null,
                    n = n != null ? n[e] : null,
                    typeof n == "function" && l.removeEventListener(t, n, u),
                    typeof a == "function")) {
                        typeof n != "function" && n !== null && (e in l ? l[e] = null : l.hasAttribute(e) && l.removeAttribute(e)),
                        l.addEventListener(t, a, u);
                        break l
                    }
                    e in l ? l[e] = a : a === !0 ? l.setAttribute(e, "") : _u(l, e, a)
                }
        }
    }
    function Ql(l, t, e) {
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
            W("error", l),
            W("load", l);
            var a = !1, u = !1, n;
            for (n in e)
                if (e.hasOwnProperty(n)) {
                    var i = e[n];
                    if (i != null)
                        switch (n) {
                        case "src":
                            a = !0;
                            break;
                        case "srcSet":
                            u = !0;
                            break;
                        case "children":
                        case "dangerouslySetInnerHTML":
                            throw Error(o(137, t));
                        default:
                            rl(l, t, n, i, e, null)
                        }
                }
            u && rl(l, t, "srcSet", e.srcSet, e, null),
            a && rl(l, t, "src", e.src, e, null);
            return;
        case "input":
            W("invalid", l);
            var c = n = i = u = null
              , s = null
              , g = null;
            for (a in e)
                if (e.hasOwnProperty(a)) {
                    var x = e[a];
                    if (x != null)
                        switch (a) {
                        case "name":
                            u = x;
                            break;
                        case "type":
                            i = x;
                            break;
                        case "checked":
                            s = x;
                            break;
                        case "defaultChecked":
                            g = x;
                            break;
                        case "value":
                            n = x;
                            break;
                        case "defaultValue":
                            c = x;
                            break;
                        case "children":
                        case "dangerouslySetInnerHTML":
                            if (x != null)
                                throw Error(o(137, t));
                            break;
                        default:
                            rl(l, t, a, x, e, null)
                        }
                }
            Uf(l, n, c, s, g, i, u, !1);
            return;
        case "select":
            W("invalid", l),
            a = i = n = null;
            for (u in e)
                if (e.hasOwnProperty(u) && (c = e[u],
                c != null))
                    switch (u) {
                    case "value":
                        n = c;
                        break;
                    case "defaultValue":
                        i = c;
                        break;
                    case "multiple":
                        a = c;
                    default:
                        rl(l, t, u, c, e, null)
                    }
            t = n,
            e = i,
            l.multiple = !!a,
            t != null ? ke(l, !!a, t, !1) : e != null && ke(l, !!a, e, !0);
            return;
        case "textarea":
            W("invalid", l),
            n = u = a = null;
            for (i in e)
                if (e.hasOwnProperty(i) && (c = e[i],
                c != null))
                    switch (i) {
                    case "value":
                        a = c;
                        break;
                    case "defaultValue":
                        u = c;
                        break;
                    case "children":
                        n = c;
                        break;
                    case "dangerouslySetInnerHTML":
                        if (c != null)
                            throw Error(o(91));
                        break;
                    default:
                        rl(l, t, i, c, e, null)
                    }
            Lf(l, a, u, n);
            return;
        case "option":
            for (s in e)
                if (e.hasOwnProperty(s) && (a = e[s],
                a != null))
                    switch (s) {
                    case "selected":
                        l.selected = a && typeof a != "function" && typeof a != "symbol";
                        break;
                    default:
                        rl(l, t, s, a, e, null)
                    }
            return;
        case "dialog":
            W("beforetoggle", l),
            W("toggle", l),
            W("cancel", l),
            W("close", l);
            break;
        case "iframe":
        case "object":
            W("load", l);
            break;
        case "video":
        case "audio":
            for (a = 0; a < du.length; a++)
                W(du[a], l);
            break;
        case "image":
            W("error", l),
            W("load", l);
            break;
        case "details":
            W("toggle", l);
            break;
        case "embed":
        case "source":
        case "link":
            W("error", l),
            W("load", l);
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
            for (g in e)
                if (e.hasOwnProperty(g) && (a = e[g],
                a != null))
                    switch (g) {
                    case "children":
                    case "dangerouslySetInnerHTML":
                        throw Error(o(137, t));
                    default:
                        rl(l, t, g, a, e, null)
                    }
            return;
        default:
            if (ai(t)) {
                for (x in e)
                    e.hasOwnProperty(x) && (a = e[x],
                    a !== void 0 && Vc(l, t, x, a, e, void 0));
                return
            }
        }
        for (c in e)
            e.hasOwnProperty(c) && (a = e[c],
            a != null && rl(l, t, c, a, e, null))
    }
    function xm(l, t, e, a) {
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
            var u = null
              , n = null
              , i = null
              , c = null
              , s = null
              , g = null
              , x = null;
            for (T in e) {
                var O = e[T];
                if (e.hasOwnProperty(T) && O != null)
                    switch (T) {
                    case "checked":
                        break;
                    case "value":
                        break;
                    case "defaultValue":
                        s = O;
                    default:
                        a.hasOwnProperty(T) || rl(l, t, T, null, a, O)
                    }
            }
            for (var S in a) {
                var T = a[S];
                if (O = e[S],
                a.hasOwnProperty(S) && (T != null || O != null))
                    switch (S) {
                    case "type":
                        n = T;
                        break;
                    case "name":
                        u = T;
                        break;
                    case "checked":
                        g = T;
                        break;
                    case "defaultChecked":
                        x = T;
                        break;
                    case "value":
                        i = T;
                        break;
                    case "defaultValue":
                        c = T;
                        break;
                    case "children":
                    case "dangerouslySetInnerHTML":
                        if (T != null)
                            throw Error(o(137, t));
                        break;
                    default:
                        T !== O && rl(l, t, S, T, a, O)
                    }
            }
            ti(l, i, c, s, g, x, n, u);
            return;
        case "select":
            T = i = c = S = null;
            for (n in e)
                if (s = e[n],
                e.hasOwnProperty(n) && s != null)
                    switch (n) {
                    case "value":
                        break;
                    case "multiple":
                        T = s;
                    default:
                        a.hasOwnProperty(n) || rl(l, t, n, null, a, s)
                    }
            for (u in a)
                if (n = a[u],
                s = e[u],
                a.hasOwnProperty(u) && (n != null || s != null))
                    switch (u) {
                    case "value":
                        S = n;
                        break;
                    case "defaultValue":
                        c = n;
                        break;
                    case "multiple":
                        i = n;
                    default:
                        n !== s && rl(l, t, u, n, a, s)
                    }
            t = c,
            e = i,
            a = T,
            S != null ? ke(l, !!e, S, !1) : !!a != !!e && (t != null ? ke(l, !!e, t, !0) : ke(l, !!e, e ? [] : "", !1));
            return;
        case "textarea":
            T = S = null;
            for (c in e)
                if (u = e[c],
                e.hasOwnProperty(c) && u != null && !a.hasOwnProperty(c))
                    switch (c) {
                    case "value":
                        break;
                    case "children":
                        break;
                    default:
                        rl(l, t, c, null, a, u)
                    }
            for (i in a)
                if (u = a[i],
                n = e[i],
                a.hasOwnProperty(i) && (u != null || n != null))
                    switch (i) {
                    case "value":
                        S = u;
                        break;
                    case "defaultValue":
                        T = u;
                        break;
                    case "children":
                        break;
                    case "dangerouslySetInnerHTML":
                        if (u != null)
                            throw Error(o(91));
                        break;
                    default:
                        u !== n && rl(l, t, i, u, a, n)
                    }
            Hf(l, S, T);
            return;
        case "option":
            for (var B in e)
                if (S = e[B],
                e.hasOwnProperty(B) && S != null && !a.hasOwnProperty(B))
                    switch (B) {
                    case "selected":
                        l.selected = !1;
                        break;
                    default:
                        rl(l, t, B, null, a, S)
                    }
            for (s in a)
                if (S = a[s],
                T = e[s],
                a.hasOwnProperty(s) && S !== T && (S != null || T != null))
                    switch (s) {
                    case "selected":
                        l.selected = S && typeof S != "function" && typeof S != "symbol";
                        break;
                    default:
                        rl(l, t, s, S, a, T)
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
            for (var X in e)
                S = e[X],
                e.hasOwnProperty(X) && S != null && !a.hasOwnProperty(X) && rl(l, t, X, null, a, S);
            for (g in a)
                if (S = a[g],
                T = e[g],
                a.hasOwnProperty(g) && S !== T && (S != null || T != null))
                    switch (g) {
                    case "children":
                    case "dangerouslySetInnerHTML":
                        if (S != null)
                            throw Error(o(137, t));
                        break;
                    default:
                        rl(l, t, g, S, a, T)
                    }
            return;
        default:
            if (ai(t)) {
                for (var dl in e)
                    S = e[dl],
                    e.hasOwnProperty(dl) && S !== void 0 && !a.hasOwnProperty(dl) && Vc(l, t, dl, void 0, a, S);
                for (x in a)
                    S = a[x],
                    T = e[x],
                    !a.hasOwnProperty(x) || S === T || S === void 0 && T === void 0 || Vc(l, t, x, S, a, T);
                return
            }
        }
        for (var h in e)
            S = e[h],
            e.hasOwnProperty(h) && S != null && !a.hasOwnProperty(h) && rl(l, t, h, null, a, S);
        for (O in a)
            S = a[O],
            T = e[O],
            !a.hasOwnProperty(O) || S === T || S == null && T == null || rl(l, t, O, S, a, T)
    }
    function Gr(l) {
        switch (l) {
        case "css":
        case "script":
        case "font":
        case "img":
        case "image":
        case "input":
        case "link":
            return !0;
        default:
            return !1
        }
    }
    function Nm() {
        if (typeof performance.getEntriesByType == "function") {
            for (var l = 0, t = 0, e = performance.getEntriesByType("resource"), a = 0; a < e.length; a++) {
                var u = e[a]
                  , n = u.transferSize
                  , i = u.initiatorType
                  , c = u.duration;
                if (n && c && Gr(i)) {
                    for (i = 0,
                    c = u.responseEnd,
                    a += 1; a < e.length; a++) {
                        var s = e[a]
                          , g = s.startTime;
                        if (g > c)
                            break;
                        var x = s.transferSize
                          , O = s.initiatorType;
                        x && Gr(O) && (s = s.responseEnd,
                        i += x * (s < c ? 1 : (c - g) / (s - g)))
                    }
                    if (--a,
                    t += 8 * (n + i) / (u.duration / 1e3),
                    l++,
                    10 < l)
                        break
                }
            }
            if (0 < l)
                return t / l / 1e6
        }
        return navigator.connection && (l = navigator.connection.downlink,
        typeof l == "number") ? l : 5
    }
    var Zc = null
      , wc = null;
    function Mn(l) {
        return l.nodeType === 9 ? l : l.ownerDocument
    }
    function Xr(l) {
        switch (l) {
        case "http://www.w3.org/2000/svg":
            return 1;
        case "http://www.w3.org/1998/Math/MathML":
            return 2;
        default:
            return 0
        }
    }
    function Qr(l, t) {
        if (l === 0)
            switch (t) {
            case "svg":
                return 1;
            case "math":
                return 2;
            default:
                return 0
            }
        return l === 1 && t === "foreignObject" ? 0 : l
    }
    function Kc(l, t) {
        return l === "textarea" || l === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null
    }
    var Jc = null;
    function zm() {
        var l = window.event;
        return l && l.type === "popstate" ? l === Jc ? !1 : (Jc = l,
        !0) : (Jc = null,
        !1)
    }
    var Vr = typeof setTimeout == "function" ? setTimeout : void 0
      , Om = typeof clearTimeout == "function" ? clearTimeout : void 0
      , Zr = typeof Promise == "function" ? Promise : void 0
      , Dm = typeof queueMicrotask == "function" ? queueMicrotask : typeof Zr < "u" ? function(l) {
        return Zr.resolve(null).then(l).catch(Mm)
    }
    : Vr;
    function Mm(l) {
        setTimeout(function() {
            throw l
        })
    }
    function be(l) {
        return l === "head"
    }
    function wr(l, t) {
        var e = t
          , a = 0;
        do {
            var u = e.nextSibling;
            if (l.removeChild(e),
            u && u.nodeType === 8)
                if (e = u.data,
                e === "/$" || e === "/&") {
                    if (a === 0) {
                        l.removeChild(u),
                        Oa(t);
                        return
                    }
                    a--
                } else if (e === "$" || e === "$?" || e === "$~" || e === "$!" || e === "&")
                    a++;
                else if (e === "html")
                    hu(l.ownerDocument.documentElement);
                else if (e === "head") {
                    e = l.ownerDocument.head,
                    hu(e);
                    for (var n = e.firstChild; n; ) {
                        var i = n.nextSibling
                          , c = n.nodeName;
                        n[Ca] || c === "SCRIPT" || c === "STYLE" || c === "LINK" && n.rel.toLowerCase() === "stylesheet" || e.removeChild(n),
                        n = i
                    }
                } else
                    e === "body" && hu(l.ownerDocument.body);
            e = u
        } while (e);
        Oa(t)
    }
    function Kr(l, t) {
        var e = l;
        l = 0;
        do {
            var a = e.nextSibling;
            if (e.nodeType === 1 ? t ? (e._stashedDisplay = e.style.display,
            e.style.display = "none") : (e.style.display = e._stashedDisplay || "",
            e.getAttribute("style") === "" && e.removeAttribute("style")) : e.nodeType === 3 && (t ? (e._stashedText = e.nodeValue,
            e.nodeValue = "") : e.nodeValue = e._stashedText || ""),
            a && a.nodeType === 8)
                if (e = a.data,
                e === "/$") {
                    if (l === 0)
                        break;
                    l--
                } else
                    e !== "$" && e !== "$?" && e !== "$~" && e !== "$!" || l++;
            e = a
        } while (e)
    }
    function $c(l) {
        var t = l.firstChild;
        for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
            var e = t;
            switch (t = t.nextSibling,
            e.nodeName) {
            case "HTML":
            case "HEAD":
            case "BODY":
                $c(e),
                Pn(e);
                continue;
            case "SCRIPT":
            case "STYLE":
                continue;
            case "LINK":
                if (e.rel.toLowerCase() === "stylesheet")
                    continue
            }
            l.removeChild(e)
        }
    }
    function _m(l, t, e, a) {
        for (; l.nodeType === 1; ) {
            var u = e;
            if (l.nodeName.toLowerCase() !== t.toLowerCase()) {
                if (!a && (l.nodeName !== "INPUT" || l.type !== "hidden"))
                    break
            } else if (a) {
                if (!l[Ca])
                    switch (t) {
                    case "meta":
                        if (!l.hasAttribute("itemprop"))
                            break;
                        return l;
                    case "link":
                        if (n = l.getAttribute("rel"),
                        n === "stylesheet" && l.hasAttribute("data-precedence"))
                            break;
                        if (n !== u.rel || l.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || l.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || l.getAttribute("title") !== (u.title == null ? null : u.title))
                            break;
                        return l;
                    case "style":
                        if (l.hasAttribute("data-precedence"))
                            break;
                        return l;
                    case "script":
                        if (n = l.getAttribute("src"),
                        (n !== (u.src == null ? null : u.src) || l.getAttribute("type") !== (u.type == null ? null : u.type) || l.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && n && l.hasAttribute("async") && !l.hasAttribute("itemprop"))
                            break;
                        return l;
                    default:
                        return l
                    }
            } else if (t === "input" && l.type === "hidden") {
                var n = u.name == null ? null : "" + u.name;
                if (u.type === "hidden" && l.getAttribute("name") === n)
                    return l
            } else
                return l;
            if (l = Tt(l.nextSibling),
            l === null)
                break
        }
        return null
    }
    function jm(l, t, e) {
        if (t === "")
            return null;
        for (; l.nodeType !== 3; )
            if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !e || (l = Tt(l.nextSibling),
            l === null))
                return null;
        return l
    }
    function Jr(l, t) {
        for (; l.nodeType !== 8; )
            if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !t || (l = Tt(l.nextSibling),
            l === null))
                return null;
        return l
    }
    function kc(l) {
        return l.data === "$?" || l.data === "$~"
    }
    function Fc(l) {
        return l.data === "$!" || l.data === "$?" && l.ownerDocument.readyState !== "loading"
    }
    function Cm(l, t) {
        var e = l.ownerDocument;
        if (l.data === "$~")
            l._reactRetry = t;
        else if (l.data !== "$?" || e.readyState !== "loading")
            t();
        else {
            var a = function() {
                t(),
                e.removeEventListener("DOMContentLoaded", a)
            };
            e.addEventListener("DOMContentLoaded", a),
            l._reactRetry = a
        }
    }
    function Tt(l) {
        for (; l != null; l = l.nextSibling) {
            var t = l.nodeType;
            if (t === 1 || t === 3)
                break;
            if (t === 8) {
                if (t = l.data,
                t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
                    break;
                if (t === "/$" || t === "/&")
                    return null
            }
        }
        return l
    }
    var Wc = null;
    function $r(l) {
        l = l.nextSibling;
        for (var t = 0; l; ) {
            if (l.nodeType === 8) {
                var e = l.data;
                if (e === "/$" || e === "/&") {
                    if (t === 0)
                        return Tt(l.nextSibling);
                    t--
                } else
                    e !== "$" && e !== "$!" && e !== "$?" && e !== "$~" && e !== "&" || t++
            }
            l = l.nextSibling
        }
        return null
    }
    function kr(l) {
        l = l.previousSibling;
        for (var t = 0; l; ) {
            if (l.nodeType === 8) {
                var e = l.data;
                if (e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&") {
                    if (t === 0)
                        return l;
                    t--
                } else
                    e !== "/$" && e !== "/&" || t++
            }
            l = l.previousSibling
        }
        return null
    }
    function Fr(l, t, e) {
        switch (t = Mn(e),
        l) {
        case "html":
            if (l = t.documentElement,
            !l)
                throw Error(o(452));
            return l;
        case "head":
            if (l = t.head,
            !l)
                throw Error(o(453));
            return l;
        case "body":
            if (l = t.body,
            !l)
                throw Error(o(454));
            return l;
        default:
            throw Error(o(451))
        }
    }
    function hu(l) {
        for (var t = l.attributes; t.length; )
            l.removeAttributeNode(t[0]);
        Pn(l)
    }
    var Et = new Map
      , Wr = new Set;
    function _n(l) {
        return typeof l.getRootNode == "function" ? l.getRootNode() : l.nodeType === 9 ? l : l.ownerDocument
    }
    var It = R.d;
    R.d = {
        f: Rm,
        r: Um,
        D: Hm,
        C: Lm,
        L: Bm,
        m: Ym,
        X: Gm,
        S: qm,
        M: Xm
    };
    function Rm() {
        var l = It.f()
          , t = An();
        return l || t
    }
    function Um(l) {
        var t = Ke(l);
        t !== null && t.tag === 5 && t.type === "form" ? ho(t) : It.r(l)
    }
    var xa = typeof document > "u" ? null : document;
    function Ir(l, t, e) {
        var a = xa;
        if (a && typeof t == "string" && t) {
            var u = yt(t);
            u = 'link[rel="' + l + '"][href="' + u + '"]',
            typeof e == "string" && (u += '[crossorigin="' + e + '"]'),
            Wr.has(u) || (Wr.add(u),
            l = {
                rel: l,
                crossOrigin: e,
                href: t
            },
            a.querySelector(u) === null && (t = a.createElement("link"),
            Ql(t, "link", l),
            Ul(t),
            a.head.appendChild(t)))
        }
    }
    function Hm(l) {
        It.D(l),
        Ir("dns-prefetch", l, null)
    }
    function Lm(l, t) {
        It.C(l, t),
        Ir("preconnect", l, t)
    }
    function Bm(l, t, e) {
        It.L(l, t, e);
        var a = xa;
        if (a && l && t) {
            var u = 'link[rel="preload"][as="' + yt(t) + '"]';
            t === "image" && e && e.imageSrcSet ? (u += '[imagesrcset="' + yt(e.imageSrcSet) + '"]',
            typeof e.imageSizes == "string" && (u += '[imagesizes="' + yt(e.imageSizes) + '"]')) : u += '[href="' + yt(l) + '"]';
            var n = u;
            switch (t) {
            case "style":
                n = Na(l);
                break;
            case "script":
                n = za(l)
            }
            Et.has(n) || (l = M({
                rel: "preload",
                href: t === "image" && e && e.imageSrcSet ? void 0 : l,
                as: t
            }, e),
            Et.set(n, l),
            a.querySelector(u) !== null || t === "style" && a.querySelector(yu(n)) || t === "script" && a.querySelector(vu(n)) || (t = a.createElement("link"),
            Ql(t, "link", l),
            Ul(t),
            a.head.appendChild(t)))
        }
    }
    function Ym(l, t) {
        It.m(l, t);
        var e = xa;
        if (e && l) {
            var a = t && typeof t.as == "string" ? t.as : "script"
              , u = 'link[rel="modulepreload"][as="' + yt(a) + '"][href="' + yt(l) + '"]'
              , n = u;
            switch (a) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
                n = za(l)
            }
            if (!Et.has(n) && (l = M({
                rel: "modulepreload",
                href: l
            }, t),
            Et.set(n, l),
            e.querySelector(u) === null)) {
                switch (a) {
                case "audioworklet":
                case "paintworklet":
                case "serviceworker":
                case "sharedworker":
                case "worker":
                case "script":
                    if (e.querySelector(vu(n)))
                        return
                }
                a = e.createElement("link"),
                Ql(a, "link", l),
                Ul(a),
                e.head.appendChild(a)
            }
        }
    }
    function qm(l, t, e) {
        It.S(l, t, e);
        var a = xa;
        if (a && l) {
            var u = Je(a).hoistableStyles
              , n = Na(l);
            t = t || "default";
            var i = u.get(n);
            if (!i) {
                var c = {
                    loading: 0,
                    preload: null
                };
                if (i = a.querySelector(yu(n)))
                    c.loading = 5;
                else {
                    l = M({
                        rel: "stylesheet",
                        href: l,
                        "data-precedence": t
                    }, e),
                    (e = Et.get(n)) && Ic(l, e);
                    var s = i = a.createElement("link");
                    Ul(s),
                    Ql(s, "link", l),
                    s._p = new Promise(function(g, x) {
                        s.onload = g,
                        s.onerror = x
                    }
                    ),
                    s.addEventListener("load", function() {
                        c.loading |= 1
                    }),
                    s.addEventListener("error", function() {
                        c.loading |= 2
                    }),
                    c.loading |= 4,
                    jn(i, t, a)
                }
                i = {
                    type: "stylesheet",
                    instance: i,
                    count: 1,
                    state: c
                },
                u.set(n, i)
            }
        }
    }
    function Gm(l, t) {
        It.X(l, t);
        var e = xa;
        if (e && l) {
            var a = Je(e).hoistableScripts
              , u = za(l)
              , n = a.get(u);
            n || (n = e.querySelector(vu(u)),
            n || (l = M({
                src: l,
                async: !0
            }, t),
            (t = Et.get(u)) && Pc(l, t),
            n = e.createElement("script"),
            Ul(n),
            Ql(n, "link", l),
            e.head.appendChild(n)),
            n = {
                type: "script",
                instance: n,
                count: 1,
                state: null
            },
            a.set(u, n))
        }
    }
    function Xm(l, t) {
        It.M(l, t);
        var e = xa;
        if (e && l) {
            var a = Je(e).hoistableScripts
              , u = za(l)
              , n = a.get(u);
            n || (n = e.querySelector(vu(u)),
            n || (l = M({
                src: l,
                async: !0,
                type: "module"
            }, t),
            (t = Et.get(u)) && Pc(l, t),
            n = e.createElement("script"),
            Ul(n),
            Ql(n, "link", l),
            e.head.appendChild(n)),
            n = {
                type: "script",
                instance: n,
                count: 1,
                state: null
            },
            a.set(u, n))
        }
    }
    function Pr(l, t, e, a) {
        var u = (u = k.current) ? _n(u) : null;
        if (!u)
            throw Error(o(446));
        switch (l) {
        case "meta":
        case "title":
            return null;
        case "style":
            return typeof e.precedence == "string" && typeof e.href == "string" ? (t = Na(e.href),
            e = Je(u).hoistableStyles,
            a = e.get(t),
            a || (a = {
                type: "style",
                instance: null,
                count: 0,
                state: null
            },
            e.set(t, a)),
            a) : {
                type: "void",
                instance: null,
                count: 0,
                state: null
            };
        case "link":
            if (e.rel === "stylesheet" && typeof e.href == "string" && typeof e.precedence == "string") {
                l = Na(e.href);
                var n = Je(u).hoistableStyles
                  , i = n.get(l);
                if (i || (u = u.ownerDocument || u,
                i = {
                    type: "stylesheet",
                    instance: null,
                    count: 0,
                    state: {
                        loading: 0,
                        preload: null
                    }
                },
                n.set(l, i),
                (n = u.querySelector(yu(l))) && !n._p && (i.instance = n,
                i.state.loading = 5),
                Et.has(l) || (e = {
                    rel: "preload",
                    as: "style",
                    href: e.href,
                    crossOrigin: e.crossOrigin,
                    integrity: e.integrity,
                    media: e.media,
                    hrefLang: e.hrefLang,
                    referrerPolicy: e.referrerPolicy
                },
                Et.set(l, e),
                n || Qm(u, l, e, i.state))),
                t && a === null)
                    throw Error(o(528, ""));
                return i
            }
            if (t && a !== null)
                throw Error(o(529, ""));
            return null;
        case "script":
            return t = e.async,
            e = e.src,
            typeof e == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = za(e),
            e = Je(u).hoistableScripts,
            a = e.get(t),
            a || (a = {
                type: "script",
                instance: null,
                count: 0,
                state: null
            },
            e.set(t, a)),
            a) : {
                type: "void",
                instance: null,
                count: 0,
                state: null
            };
        default:
            throw Error(o(444, l))
        }
    }
    function Na(l) {
        return 'href="' + yt(l) + '"'
    }
    function yu(l) {
        return 'link[rel="stylesheet"][' + l + "]"
    }
    function l0(l) {
        return M({}, l, {
            "data-precedence": l.precedence,
            precedence: null
        })
    }
    function Qm(l, t, e, a) {
        l.querySelector('link[rel="preload"][as="style"][' + t + "]") ? a.loading = 1 : (t = l.createElement("link"),
        a.preload = t,
        t.addEventListener("load", function() {
            return a.loading |= 1
        }),
        t.addEventListener("error", function() {
            return a.loading |= 2
        }),
        Ql(t, "link", e),
        Ul(t),
        l.head.appendChild(t))
    }
    function za(l) {
        return '[src="' + yt(l) + '"]'
    }
    function vu(l) {
        return "script[async]" + l
    }
    function t0(l, t, e) {
        if (t.count++,
        t.instance === null)
            switch (t.type) {
            case "style":
                var a = l.querySelector('style[data-href~="' + yt(e.href) + '"]');
                if (a)
                    return t.instance = a,
                    Ul(a),
                    a;
                var u = M({}, e, {
                    "data-href": e.href,
                    "data-precedence": e.precedence,
                    href: null,
                    precedence: null
                });
                return a = (l.ownerDocument || l).createElement("style"),
                Ul(a),
                Ql(a, "style", u),
                jn(a, e.precedence, l),
                t.instance = a;
            case "stylesheet":
                u = Na(e.href);
                var n = l.querySelector(yu(u));
                if (n)
                    return t.state.loading |= 4,
                    t.instance = n,
                    Ul(n),
                    n;
                a = l0(e),
                (u = Et.get(u)) && Ic(a, u),
                n = (l.ownerDocument || l).createElement("link"),
                Ul(n);
                var i = n;
                return i._p = new Promise(function(c, s) {
                    i.onload = c,
                    i.onerror = s
                }
                ),
                Ql(n, "link", a),
                t.state.loading |= 4,
                jn(n, e.precedence, l),
                t.instance = n;
            case "script":
                return n = za(e.src),
                (u = l.querySelector(vu(n))) ? (t.instance = u,
                Ul(u),
                u) : (a = e,
                (u = Et.get(n)) && (a = M({}, e),
                Pc(a, u)),
                l = l.ownerDocument || l,
                u = l.createElement("script"),
                Ul(u),
                Ql(u, "link", a),
                l.head.appendChild(u),
                t.instance = u);
            case "void":
                return null;
            default:
                throw Error(o(443, t.type))
            }
        else
            t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance,
            t.state.loading |= 4,
            jn(a, e.precedence, l));
        return t.instance
    }
    function jn(l, t, e) {
        for (var a = e.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'), u = a.length ? a[a.length - 1] : null, n = u, i = 0; i < a.length; i++) {
            var c = a[i];
            if (c.dataset.precedence === t)
                n = c;
            else if (n !== u)
                break
        }
        n ? n.parentNode.insertBefore(l, n.nextSibling) : (t = e.nodeType === 9 ? e.head : e,
        t.insertBefore(l, t.firstChild))
    }
    function Ic(l, t) {
        l.crossOrigin == null && (l.crossOrigin = t.crossOrigin),
        l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy),
        l.title == null && (l.title = t.title)
    }
    function Pc(l, t) {
        l.crossOrigin == null && (l.crossOrigin = t.crossOrigin),
        l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy),
        l.integrity == null && (l.integrity = t.integrity)
    }
    var Cn = null;
    function e0(l, t, e) {
        if (Cn === null) {
            var a = new Map
              , u = Cn = new Map;
            u.set(e, a)
        } else
            u = Cn,
            a = u.get(e),
            a || (a = new Map,
            u.set(e, a));
        if (a.has(l))
            return a;
        for (a.set(l, null),
        e = e.getElementsByTagName(l),
        u = 0; u < e.length; u++) {
            var n = e[u];
            if (!(n[Ca] || n[Yl] || l === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
                var i = n.getAttribute(t) || "";
                i = l + i;
                var c = a.get(i);
                c ? c.push(n) : a.set(i, [n])
            }
        }
        return a
    }
    function a0(l, t, e) {
        l = l.ownerDocument || l,
        l.head.insertBefore(e, t === "title" ? l.querySelector("head > title") : null)
    }
    function Vm(l, t, e) {
        if (e === 1 || t.itemProp != null)
            return !1;
        switch (l) {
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
                return l = t.disabled,
                typeof t.precedence == "string" && l == null;
            default:
                return !0
            }
        case "script":
            if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
                return !0
        }
        return !1
    }
    function u0(l) {
        return !(l.type === "stylesheet" && (l.state.loading & 3) === 0)
    }
    function Zm(l, t, e, a) {
        if (e.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (e.state.loading & 4) === 0) {
            if (e.instance === null) {
                var u = Na(a.href)
                  , n = t.querySelector(yu(u));
                if (n) {
                    t = n._p,
                    t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++,
                    l = Rn.bind(l),
                    t.then(l, l)),
                    e.state.loading |= 4,
                    e.instance = n,
                    Ul(n);
                    return
                }
                n = t.ownerDocument || t,
                a = l0(a),
                (u = Et.get(u)) && Ic(a, u),
                n = n.createElement("link"),
                Ul(n);
                var i = n;
                i._p = new Promise(function(c, s) {
                    i.onload = c,
                    i.onerror = s
                }
                ),
                Ql(n, "link", a),
                e.instance = n
            }
            l.stylesheets === null && (l.stylesheets = new Map),
            l.stylesheets.set(e, t),
            (t = e.state.preload) && (e.state.loading & 3) === 0 && (l.count++,
            e = Rn.bind(l),
            t.addEventListener("load", e),
            t.addEventListener("error", e))
        }
    }
    var lf = 0;
    function wm(l, t) {
        return l.stylesheets && l.count === 0 && Hn(l, l.stylesheets),
        0 < l.count || 0 < l.imgCount ? function(e) {
            var a = setTimeout(function() {
                if (l.stylesheets && Hn(l, l.stylesheets),
                l.unsuspend) {
                    var n = l.unsuspend;
                    l.unsuspend = null,
                    n()
                }
            }, 6e4 + t);
            0 < l.imgBytes && lf === 0 && (lf = 62500 * Nm());
            var u = setTimeout(function() {
                if (l.waitingForImages = !1,
                l.count === 0 && (l.stylesheets && Hn(l, l.stylesheets),
                l.unsuspend)) {
                    var n = l.unsuspend;
                    l.unsuspend = null,
                    n()
                }
            }, (l.imgBytes > lf ? 50 : 800) + t);
            return l.unsuspend = e,
            function() {
                l.unsuspend = null,
                clearTimeout(a),
                clearTimeout(u)
            }
        }
        : null
    }
    function Rn() {
        if (this.count--,
        this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
            if (this.stylesheets)
                Hn(this, this.stylesheets);
            else if (this.unsuspend) {
                var l = this.unsuspend;
                this.unsuspend = null,
                l()
            }
        }
    }
    var Un = null;
    function Hn(l, t) {
        l.stylesheets = null,
        l.unsuspend !== null && (l.count++,
        Un = new Map,
        t.forEach(Km, l),
        Un = null,
        Rn.call(l))
    }
    function Km(l, t) {
        if (!(t.state.loading & 4)) {
            var e = Un.get(l);
            if (e)
                var a = e.get(null);
            else {
                e = new Map,
                Un.set(l, e);
                for (var u = l.querySelectorAll("link[data-precedence],style[data-precedence]"), n = 0; n < u.length; n++) {
                    var i = u[n];
                    (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") && (e.set(i.dataset.precedence, i),
                    a = i)
                }
                a && e.set(null, a)
            }
            u = t.instance,
            i = u.getAttribute("data-precedence"),
            n = e.get(i) || a,
            n === a && e.set(null, u),
            e.set(i, u),
            this.count++,
            a = Rn.bind(this),
            u.addEventListener("load", a),
            u.addEventListener("error", a),
            n ? n.parentNode.insertBefore(u, n.nextSibling) : (l = l.nodeType === 9 ? l.head : l,
            l.insertBefore(u, l.firstChild)),
            t.state.loading |= 4
        }
    }
    var gu = {
        $$typeof: Rl,
        Provider: null,
        Consumer: null,
        _currentValue: V,
        _currentValue2: V,
        _threadCount: 0
    };
    function Jm(l, t, e, a, u, n, i, c, s) {
        this.tag = 1,
        this.containerInfo = l,
        this.pingCache = this.current = this.pendingChildren = null,
        this.timeoutHandle = -1,
        this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null,
        this.callbackPriority = 0,
        this.expirationTimes = kn(-1),
        this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0,
        this.entanglements = kn(0),
        this.hiddenUpdates = kn(null),
        this.identifierPrefix = a,
        this.onUncaughtError = u,
        this.onCaughtError = n,
        this.onRecoverableError = i,
        this.pooledCache = null,
        this.pooledCacheLanes = 0,
        this.formState = s,
        this.incompleteTransitions = new Map
    }
    function n0(l, t, e, a, u, n, i, c, s, g, x, O) {
        return l = new Jm(l,t,e,i,s,g,x,O,c),
        t = 1,
        n === !0 && (t |= 24),
        n = ct(3, null, null, t),
        l.current = n,
        n.stateNode = l,
        t = Ri(),
        t.refCount++,
        l.pooledCache = t,
        t.refCount++,
        n.memoizedState = {
            element: a,
            isDehydrated: e,
            cache: t
        },
        Bi(n),
        l
    }
    function i0(l) {
        return l ? (l = aa,
        l) : aa
    }
    function c0(l, t, e, a, u, n) {
        u = i0(u),
        a.context === null ? a.context = u : a.pendingContext = u,
        a = ce(t),
        a.payload = {
            element: e
        },
        n = n === void 0 ? null : n,
        n !== null && (a.callback = n),
        e = fe(l, a, t),
        e !== null && (et(e, l, t),
        ka(e, l, t))
    }
    function f0(l, t) {
        if (l = l.memoizedState,
        l !== null && l.dehydrated !== null) {
            var e = l.retryLane;
            l.retryLane = e !== 0 && e < t ? e : t
        }
    }
    function tf(l, t) {
        f0(l, t),
        (l = l.alternate) && f0(l, t)
    }
    function s0(l) {
        if (l.tag === 13 || l.tag === 31) {
            var t = je(l, 67108864);
            t !== null && et(t, l, 67108864),
            tf(l, 67108864)
        }
    }
    function o0(l) {
        if (l.tag === 13 || l.tag === 31) {
            var t = dt();
            t = Fn(t);
            var e = je(l, t);
            e !== null && et(e, l, t),
            tf(l, t)
        }
    }
    var Ln = !0;
    function $m(l, t, e, a) {
        var u = N.T;
        N.T = null;
        var n = R.p;
        try {
            R.p = 2,
            ef(l, t, e, a)
        } finally {
            R.p = n,
            N.T = u
        }
    }
    function km(l, t, e, a) {
        var u = N.T;
        N.T = null;
        var n = R.p;
        try {
            R.p = 8,
            ef(l, t, e, a)
        } finally {
            R.p = n,
            N.T = u
        }
    }
    function ef(l, t, e, a) {
        if (Ln) {
            var u = af(a);
            if (u === null)
                Qc(l, t, a, Bn, e),
                d0(l, a);
            else if (Wm(u, l, t, e, a))
                a.stopPropagation();
            else if (d0(l, a),
            t & 4 && -1 < Fm.indexOf(l)) {
                for (; u !== null; ) {
                    var n = Ke(u);
                    if (n !== null)
                        switch (n.tag) {
                        case 3:
                            if (n = n.stateNode,
                            n.current.memoizedState.isDehydrated) {
                                var i = ze(n.pendingLanes);
                                if (i !== 0) {
                                    var c = n;
                                    for (c.pendingLanes |= 2,
                                    c.entangledLanes |= 2; i; ) {
                                        var s = 1 << 31 - nt(i);
                                        c.entanglements[1] |= s,
                                        i &= ~s
                                    }
                                    Ct(n),
                                    (al & 6) === 0 && (Sn = at() + 500,
                                    ru(0))
                                }
                            }
                            break;
                        case 31:
                        case 13:
                            c = je(n, 2),
                            c !== null && et(c, n, 2),
                            An(),
                            tf(n, 2)
                        }
                    if (n = af(a),
                    n === null && Qc(l, t, a, Bn, e),
                    n === u)
                        break;
                    u = n
                }
                u !== null && a.stopPropagation()
            } else
                Qc(l, t, a, null, e)
        }
    }
    function af(l) {
        return l = ni(l),
        uf(l)
    }
    var Bn = null;
    function uf(l) {
        if (Bn = null,
        l = we(l),
        l !== null) {
            var t = b(l);
            if (t === null)
                l = null;
            else {
                var e = t.tag;
                if (e === 13) {
                    if (l = C(t),
                    l !== null)
                        return l;
                    l = null
                } else if (e === 31) {
                    if (l = L(t),
                    l !== null)
                        return l;
                    l = null
                } else if (e === 3) {
                    if (t.stateNode.current.memoizedState.isDehydrated)
                        return t.tag === 3 ? t.stateNode.containerInfo : null;
                    l = null
                } else
                    t !== l && (l = null)
            }
        }
        return Bn = l,
        null
    }
    function r0(l) {
        switch (l) {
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
            switch (H0()) {
            case bf:
                return 2;
            case Sf:
                return 8;
            case Nu:
            case L0:
                return 32;
            case pf:
                return 268435456;
            default:
                return 32
            }
        default:
            return 32
        }
    }
    var nf = !1
      , Se = null
      , pe = null
      , Ae = null
      , bu = new Map
      , Su = new Map
      , Te = []
      , Fm = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
    function d0(l, t) {
        switch (l) {
        case "focusin":
        case "focusout":
            Se = null;
            break;
        case "dragenter":
        case "dragleave":
            pe = null;
            break;
        case "mouseover":
        case "mouseout":
            Ae = null;
            break;
        case "pointerover":
        case "pointerout":
            bu.delete(t.pointerId);
            break;
        case "gotpointercapture":
        case "lostpointercapture":
            Su.delete(t.pointerId)
        }
    }
    function pu(l, t, e, a, u, n) {
        return l === null || l.nativeEvent !== n ? (l = {
            blockedOn: t,
            domEventName: e,
            eventSystemFlags: a,
            nativeEvent: n,
            targetContainers: [u]
        },
        t !== null && (t = Ke(t),
        t !== null && s0(t)),
        l) : (l.eventSystemFlags |= a,
        t = l.targetContainers,
        u !== null && t.indexOf(u) === -1 && t.push(u),
        l)
    }
    function Wm(l, t, e, a, u) {
        switch (t) {
        case "focusin":
            return Se = pu(Se, l, t, e, a, u),
            !0;
        case "dragenter":
            return pe = pu(pe, l, t, e, a, u),
            !0;
        case "mouseover":
            return Ae = pu(Ae, l, t, e, a, u),
            !0;
        case "pointerover":
            var n = u.pointerId;
            return bu.set(n, pu(bu.get(n) || null, l, t, e, a, u)),
            !0;
        case "gotpointercapture":
            return n = u.pointerId,
            Su.set(n, pu(Su.get(n) || null, l, t, e, a, u)),
            !0
        }
        return !1
    }
    function m0(l) {
        var t = we(l.target);
        if (t !== null) {
            var e = b(t);
            if (e !== null) {
                if (t = e.tag,
                t === 13) {
                    if (t = C(e),
                    t !== null) {
                        l.blockedOn = t,
                        zf(l.priority, function() {
                            o0(e)
                        });
                        return
                    }
                } else if (t === 31) {
                    if (t = L(e),
                    t !== null) {
                        l.blockedOn = t,
                        zf(l.priority, function() {
                            o0(e)
                        });
                        return
                    }
                } else if (t === 3 && e.stateNode.current.memoizedState.isDehydrated) {
                    l.blockedOn = e.tag === 3 ? e.stateNode.containerInfo : null;
                    return
                }
            }
        }
        l.blockedOn = null
    }
    function Yn(l) {
        if (l.blockedOn !== null)
            return !1;
        for (var t = l.targetContainers; 0 < t.length; ) {
            var e = af(l.nativeEvent);
            if (e === null) {
                e = l.nativeEvent;
                var a = new e.constructor(e.type,e);
                ui = a,
                e.target.dispatchEvent(a),
                ui = null
            } else
                return t = Ke(e),
                t !== null && s0(t),
                l.blockedOn = e,
                !1;
            t.shift()
        }
        return !0
    }
    function h0(l, t, e) {
        Yn(l) && e.delete(t)
    }
    function Im() {
        nf = !1,
        Se !== null && Yn(Se) && (Se = null),
        pe !== null && Yn(pe) && (pe = null),
        Ae !== null && Yn(Ae) && (Ae = null),
        bu.forEach(h0),
        Su.forEach(h0)
    }
    function qn(l, t) {
        l.blockedOn === t && (l.blockedOn = null,
        nf || (nf = !0,
        f.unstable_scheduleCallback(f.unstable_NormalPriority, Im)))
    }
    var Gn = null;
    function y0(l) {
        Gn !== l && (Gn = l,
        f.unstable_scheduleCallback(f.unstable_NormalPriority, function() {
            Gn === l && (Gn = null);
            for (var t = 0; t < l.length; t += 3) {
                var e = l[t]
                  , a = l[t + 1]
                  , u = l[t + 2];
                if (typeof a != "function") {
                    if (uf(a || e) === null)
                        continue;
                    break
                }
                var n = Ke(e);
                n !== null && (l.splice(t, 3),
                t -= 3,
                ac(n, {
                    pending: !0,
                    data: u,
                    method: e.method,
                    action: a
                }, a, u))
            }
        }))
    }
    function Oa(l) {
        function t(s) {
            return qn(s, l)
        }
        Se !== null && qn(Se, l),
        pe !== null && qn(pe, l),
        Ae !== null && qn(Ae, l),
        bu.forEach(t),
        Su.forEach(t);
        for (var e = 0; e < Te.length; e++) {
            var a = Te[e];
            a.blockedOn === l && (a.blockedOn = null)
        }
        for (; 0 < Te.length && (e = Te[0],
        e.blockedOn === null); )
            m0(e),
            e.blockedOn === null && Te.shift();
        if (e = (l.ownerDocument || l).$$reactFormReplay,
        e != null)
            for (a = 0; a < e.length; a += 3) {
                var u = e[a]
                  , n = e[a + 1]
                  , i = u[Fl] || null;
                if (typeof n == "function")
                    i || y0(e);
                else if (i) {
                    var c = null;
                    if (n && n.hasAttribute("formAction")) {
                        if (u = n,
                        i = n[Fl] || null)
                            c = i.formAction;
                        else if (uf(u) !== null)
                            continue
                    } else
                        c = i.action;
                    typeof c == "function" ? e[a + 1] = c : (e.splice(a, 3),
                    a -= 3),
                    y0(e)
                }
            }
    }
    function v0() {
        function l(n) {
            n.canIntercept && n.info === "react-transition" && n.intercept({
                handler: function() {
                    return new Promise(function(i) {
                        return u = i
                    }
                    )
                },
                focusReset: "manual",
                scroll: "manual"
            })
        }
        function t() {
            u !== null && (u(),
            u = null),
            a || setTimeout(e, 20)
        }
        function e() {
            if (!a && !navigation.transition) {
                var n = navigation.currentEntry;
                n && n.url != null && navigation.navigate(n.url, {
                    state: n.getState(),
                    info: "react-transition",
                    history: "replace"
                })
            }
        }
        if (typeof navigation == "object") {
            var a = !1
              , u = null;
            return navigation.addEventListener("navigate", l),
            navigation.addEventListener("navigatesuccess", t),
            navigation.addEventListener("navigateerror", t),
            setTimeout(e, 100),
            function() {
                a = !0,
                navigation.removeEventListener("navigate", l),
                navigation.removeEventListener("navigatesuccess", t),
                navigation.removeEventListener("navigateerror", t),
                u !== null && (u(),
                u = null)
            }
        }
    }
    function cf(l) {
        this._internalRoot = l
    }
    Xn.prototype.render = cf.prototype.render = function(l) {
        var t = this._internalRoot;
        if (t === null)
            throw Error(o(409));
        var e = t.current
          , a = dt();
        c0(e, a, l, t, null, null)
    }
    ,
    Xn.prototype.unmount = cf.prototype.unmount = function() {
        var l = this._internalRoot;
        if (l !== null) {
            this._internalRoot = null;
            var t = l.containerInfo;
            c0(l.current, 2, null, l, null, null),
            An(),
            t[Ze] = null
        }
    }
    ;
    function Xn(l) {
        this._internalRoot = l
    }
    Xn.prototype.unstable_scheduleHydration = function(l) {
        if (l) {
            var t = Nf();
            l = {
                blockedOn: null,
                target: l,
                priority: t
            };
            for (var e = 0; e < Te.length && t !== 0 && t < Te[e].priority; e++)
                ;
            Te.splice(e, 0, l),
            e === 0 && m0(l)
        }
    }
    ;
    var g0 = _.version;
    if (g0 !== "19.2.0")
        throw Error(o(527, g0, "19.2.0"));
    R.findDOMNode = function(l) {
        var t = l._reactInternals;
        if (t === void 0)
            throw typeof l.render == "function" ? Error(o(188)) : (l = Object.keys(l).join(","),
            Error(o(268, l)));
        return l = r(t),
        l = l !== null ? j(l) : null,
        l = l === null ? null : l.stateNode,
        l
    }
    ;
    var Pm = {
        bundleType: 0,
        version: "19.2.0",
        rendererPackageName: "react-dom",
        currentDispatcherRef: N,
        reconcilerVersion: "19.2.0"
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
        var Qn = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!Qn.isDisabled && Qn.supportsFiber)
            try {
                Ma = Qn.inject(Pm),
                ut = Qn
            } catch {}
    }
    return Tu.createRoot = function(l, t) {
        if (!p(l))
            throw Error(o(299));
        var e = !1
          , a = ""
          , u = xo
          , n = No
          , i = zo;
        return t != null && (t.unstable_strictMode === !0 && (e = !0),
        t.identifierPrefix !== void 0 && (a = t.identifierPrefix),
        t.onUncaughtError !== void 0 && (u = t.onUncaughtError),
        t.onCaughtError !== void 0 && (n = t.onCaughtError),
        t.onRecoverableError !== void 0 && (i = t.onRecoverableError)),
        t = n0(l, 1, !1, null, null, e, a, null, u, n, i, v0),
        l[Ze] = t.current,
        Xc(l),
        new cf(t)
    }
    ,
    Tu.hydrateRoot = function(l, t, e) {
        if (!p(l))
            throw Error(o(299));
        var a = !1
          , u = ""
          , n = xo
          , i = No
          , c = zo
          , s = null;
        return e != null && (e.unstable_strictMode === !0 && (a = !0),
        e.identifierPrefix !== void 0 && (u = e.identifierPrefix),
        e.onUncaughtError !== void 0 && (n = e.onUncaughtError),
        e.onCaughtError !== void 0 && (i = e.onCaughtError),
        e.onRecoverableError !== void 0 && (c = e.onRecoverableError),
        e.formState !== void 0 && (s = e.formState)),
        t = n0(l, 1, !0, t, e ?? null, a, u, s, n, i, c, v0),
        t.context = i0(null),
        e = t.current,
        a = dt(),
        a = Fn(a),
        u = ce(a),
        u.callback = null,
        fe(e, u, a),
        e = a,
        t.current.lanes = e,
        ja(t, e),
        Ct(t),
        l[Ze] = t.current,
        Xc(l),
        new Xn(t)
    }
    ,
    Tu.version = "19.2.0",
    Tu
}
var O0;
function oh() {
    if (O0)
        return of.exports;
    O0 = 1;
    function f() {
        if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
            try {
                __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(f)
            } catch (_) {
                console.error(_)
            }
    }
    return f(),
    of.exports = sh(),
    of.exports
}
var rh = oh();
const dh = M0(rh)
  , Eu = {
    mobile: {
        label: "Mobile Number Lookup",
        placeholder: "Enter 10-digit number...",
        url: "https://gauravapi.gauravyt492.workers.dev/?mobile=",
        minLength: 10,
        maxLength: 10,
        errorMsg: "Mobile must be 10 digits.",
        inputType: "number",
        info: "Mobile: 10-digit number"
    },
    aadhaar: {
        label: "Aadhaar Lookup",
        placeholder: "Enter 12-digit number...",
        url: "https://aadhar.gauravyt492.workers.dev/?aadhar=",
        minLength: 12,
        maxLength: 12,
        errorMsg: "Aadhaar must be 12 digits.",
        inputType: "number",
        info: "Aadhaar: 12-digit number"
    },
    family: {
        label: "Family Info Lookup",
        placeholder: "Enter Aadhaar to find family info...",
        url: "https://family-info.gauravyt492.workers.dev/?aadhar=",
        minLength: 12,
        maxLength: 12,
        errorMsg: "Aadhaar must be 12 digits.",
        inputType: "number",
        info: "Family (by Aadhaar): 12-digit number"
    },
    upi: {
        label: "UPI ID Lookup",
        placeholder: "Enter UPI ID...",
        url: "https://gaurav-upi-inf.gauravyt566.workers.dev/?upi=",
        minLength: 3,
        maxLength: 50,
        errorMsg: "Invalid UPI ID format.",
        info: "UPI: e.g. user@bank"
    },
    gst: {
        label: "GSTIN Lookup",
        placeholder: "Enter 15-char GSTIN...",
        url: "https://gst.gauravyt492.workers.dev/?gst=",
        minLength: 15,
        maxLength: 15,
        errorMsg: "GSTIN must be 15 characters.",
        inputTransform: f => f.toUpperCase(),
        info: "GST: 15-char alphanumeric"
    },
    ifsc: {
        label: "IFSC Lookup",
        placeholder: "Enter 11-char IFSC Code...",
        url: "https://ifsc-info.gauravyt492.workers.dev/?ifsc=",
        minLength: 11,
        maxLength: 11,
        errorMsg: "IFSC must be 11 characters.",
        inputTransform: f => f.toUpperCase(),
        info: "IFSC: 11-char alphanumeric"
    },
    imei: {
        label: "IMEI Lookup",
        placeholder: "Enter 15-digit IMEI...",
        url: "https://imei-info.gauravyt566.workers.dev/?imei=",
        minLength: 15,
        maxLength: 15,
        errorMsg: "IMEI must be 15 digits.",
        inputType: "number",
        info: "IMEI: 15-digit number"
    },
    pincode: {
        label: "Pincode Lookup",
        placeholder: "Enter 6-digit Pincode...",
        url: "https://pincode-info.gauravyt566.workers.dev/?pincode=",
        minLength: 6,
        maxLength: 6,
        errorMsg: "Pincode must be 6 digits.",
        inputType: "number",
        info: "Pincode: 6-digit number"
    },
    ip: {
        label: "IP Address Lookup",
        placeholder: "Enter IP Address...",
        url: "https://ip-info.gauravyt566.workers.dev/?ip=",
        minLength: 7,
        maxLength: 15,
        errorMsg: "Invalid IP Address format.",
        info: "IP: e.g. 8.8.8.8"
    },
    freefire: {
        label: "Free Fire Lookup",
        placeholder: "Enter Free Fire UID...",
        url: "https://ff-info.gauravyt566.workers.dev/?uid=",
        minLength: 5,
        maxLength: 15,
        errorMsg: "Invalid Free Fire UID.",
        inputType: "number",
        info: "Free Fire: 5-15 digit UID"
    },
    pak_num: {
        label: "Pakistan Num Lookup",
        placeholder: "Enter 10-digit number...",
        url: "https://pak-info.gauravyt566.workers.dev/?num=",
        minLength: 10,
        maxLength: 10,
        errorMsg: "Pakistan number must be 10 digits.",
        inputType: "number",
        info: "Pak Num: 10-digit number"
    },
    cnic: {
        label: "CNIC Lookup (Pakistan)",
        placeholder: "Enter 13-digit CNIC...",
        url: "https://pak-info.gauravyt566.workers.dev/?cnic=",
        minLength: 13,
        maxLength: 13,
        errorMsg: "CNIC must be 13 digits.",
        inputType: "number",
        info: "CNIC: 13-digit number"
    },
    vehicle: {
        label: "Vehicle RC Lookup (Advanced)",
        placeholder: "Enter Vehicle RC Number...",
        url: "https://vehicleinfo-v2.zerovault.workers.dev/?vehicle_number=",
        minLength: 4,
        maxLength: 15,
        errorMsg: "Invalid Vehicle RC format.",
        inputTransform: f => f.toUpperCase(),
        info: "Vehicle RC (Adv): 10-15 char alphanumeric"
    },
    vehicle_basic: {
        label: "Vehicle RC Lookup (Basic)",
        placeholder: "Enter Vehicle RC Number...",
        url: "https://vehicle-inf.gauravyt566.workers.dev/?rc=",
        minLength: 4,
        maxLength: 15,
        errorMsg: "Invalid Vehicle RC format.",
        inputTransform: f => f.toUpperCase(),
        info: "Vehicle RC (Basic): 10-15 char alphanumeric"
    },
    telegram: {
        label: "Telegram Lookup",
        placeholder: "Enter Telegram User ID...",
        url: "https://gaurav-osint-panel.gauravyt492.workers.dev/?user=",
        minLength: 1,
        maxLength: 50,
        errorMsg: "Invalid Telegram User ID.",
        inputType: "number",
        info: "Telegram: User/ID"
    }
}
  , _0 = ({className: f="w-5 h-5 mr-2"}) => y.jsxs("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: f,
    children: [y.jsx("circle", {
        cx: "11",
        cy: "11",
        r: "8"
    }), y.jsx("path", {
        d: "m21 21-4.3-4.3"
    })]
})
  , mh = ({className: f="w-4 h-4"}) => y.jsxs("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: f,
    children: [y.jsx("circle", {
        cx: "12",
        cy: "12",
        r: "10"
    }), y.jsx("polyline", {
        points: "12 6 12 12 16 14"
    })]
})
  , hh = ({className: f="w-4 h-4 text-blue-400"}) => y.jsxs("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: f,
    children: [y.jsx("circle", {
        cx: "7.5",
        cy: "15.5",
        r: "5.5"
    }), y.jsx("path", {
        d: "m21 2-9.6 9.6"
    }), y.jsx("path", {
        d: "M15.5 7.5 18 5l-2.5-2.5"
    })]
})
  , yh = ({className: f="w-4 h-4 text-blue-400"}) => y.jsxs("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: f,
    children: [y.jsx("ellipse", {
        cx: "12",
        cy: "5",
        rx: "9",
        ry: "3"
    }), y.jsx("path", {
        d: "M3 5V19A9 3 0 0 0 21 19V5"
    }), y.jsx("path", {
        d: "M3 12A9 3 0 0 0 21 12"
    })]
})
  , vh = ({className: f="w-4 h-4 text-blue-400"}) => y.jsx("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: f,
    children: y.jsx("polygon", {
        points: "13 2 3 14 12 14 11 22 21 10 12 10 13 2"
    })
})
  , gh = ({className: f="w-5 h-5 mr-2"}) => y.jsxs("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: f,
    children: [y.jsx("path", {
        d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"
    }), y.jsx("path", {
        d: "M21 3v5h-5"
    }), y.jsx("path", {
        d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"
    }), y.jsx("path", {
        d: "M3 21v-5h5"
    })]
})
  , bh = ({className: f="w-4 h-4 mr-2"}) => y.jsxs("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: f,
    children: [y.jsx("rect", {
        width: "14",
        height: "14",
        x: "8",
        y: "8",
        rx: "2",
        ry: "2"
    }), y.jsx("path", {
        d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"
    })]
})
  , Sh = ({className: f="w-4 h-4 mr-2"}) => y.jsxs("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: f,
    children: [y.jsx("path", {
        d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
    }), y.jsx("polyline", {
        points: "7 10 12 15 17 10"
    }), y.jsx("line", {
        x1: "12",
        x2: "12",
        y1: "15",
        y2: "3"
    })]
})
  , ph = ({className: f="w-4 h-4 mr-2"}) => y.jsxs("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: f,
    children: [y.jsx("path", {
        d: "M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"
    }), y.jsx("polyline", {
        points: "14 2 14 8 20 8"
    }), y.jsx("line", {
        x1: "16",
        x2: "8",
        y1: "13",
        y2: "13"
    }), y.jsx("line", {
        x1: "16",
        x2: "8",
        y1: "17",
        y2: "17"
    }), y.jsx("line", {
        x1: "10",
        x2: "8",
        y1: "9",
        y2: "9"
    })]
})
  , Ah = ({className: f="w-4 h-4 mr-2"}) => y.jsxs("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: f,
    children: [y.jsx("path", {
        d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"
    }), y.jsx("path", {
        d: "M18.37 3.63a2.12 2.12 0 1 1 3 3L12 16l-4 1 1-4Z"
    })]
})
  , Th = ({className: f="w-5 h-5 text-gray-400"}) => y.jsxs("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: f,
    children: [y.jsx("path", {
        d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"
    }), y.jsx("path", {
        d: "M3 3v5h5"
    })]
})
  , Eh = ({className: f="w-5 h-5 text-red-400"}) => y.jsxs("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: f,
    children: [y.jsx("path", {
        d: "m21.73 18-8-14a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"
    }), y.jsx("line", {
        x1: "12",
        x2: "12",
        y1: "9",
        y2: "13"
    }), y.jsx("line", {
        x1: "12",
        x2: "12.01",
        y1: "17",
        y2: "17"
    })]
})
  , xh = ({className: f="w-12 h-12 text-blue-400"}) => y.jsx("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: f,
    children: y.jsx("path", {
        d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
    })
})
  , Nh = ({className: f="w-5 h-5 text-gray-400"}) => y.jsxs("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: f,
    children: [y.jsx("path", {
        d: "M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777z"
    }), y.jsx("path", {
        d: "M12 15a3 3 0 1 0-4.24-4.24l.71.71"
    })]
})
  , zh = ({className: f="w-5 h-5 mr-2"}) => y.jsxs("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: f,
    children: [y.jsx("path", {
        d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"
    }), y.jsx("polyline", {
        points: "10 17 15 12 10 7"
    }), y.jsx("line", {
        x1: "15",
        x2: "3",
        y1: "12",
        y2: "12"
    })]
})
  , Oh = ({className: f="w-4 h-4"}) => y.jsxs("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: f,
    children: [y.jsx("circle", {
        cx: "12",
        cy: "12",
        r: "10"
    }), y.jsx("line", {
        x1: "12",
        y1: "8",
        x2: "12",
        y2: "12"
    }), y.jsx("line", {
        x1: "12",
        y1: "16",
        x2: "12.01",
        y2: "16"
    })]
})
  , Dh = ({className: f="w-5 h-5 mr-2"}) => y.jsx("svg", {
    viewBox: "0 0 24 24",
    fill: "currentColor",
    className: f,
    children: y.jsx("path", {
        d: "M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.58c-.28 1.13-1.04 1.4-1.74.88l-4.98-3.6-2.32 2.23c-.25.24-.47.45-.88.45z"
    })
})
  , Mh = () => {
    const [f,_] = Ll.useState(1800);
    Ll.useEffect( () => {
        const o = setInterval( () => {
            _(p => p > 0 ? p - 1 : 0)
        }
        , 1e3);
        return () => clearInterval(o)
    }
    , []);
    const A = o => {
        const p = Math.floor(o / 60)
          , b = o % 60;
        return `${String(p).padStart(2, "0")}:${String(b).padStart(2, "0")}`
    }
    ;
    return y.jsxs("div", {
        className: "relative bg-[#1F2937] p-5 rounded-lg border border-gray-700 shadow-xl flex items-center space-x-4",
        children: [y.jsx("div", {
            className: "bg-blue-600/20 p-3 rounded-full border-2 border-blue-500",
            children: y.jsx(_0, {
                className: "w-6 h-6 text-blue-400"
            })
        }), y.jsxs("div", {
            children: [y.jsx("h1", {
                className: "text-xl font-bold text-white",
                children: "Intelligence Lookup Tool"
            }), y.jsx("p", {
                className: "text-sm text-gray-400",
                children: "Advanced intelligence analysis for legitimate security research"
            })]
        }), y.jsxs("div", {
            className: "absolute top-3 right-3 bg-red-600/80 text-white text-xs font-semibold px-2 py-1 rounded-full flex items-center space-x-1",
            children: [y.jsx(mh, {
                className: "w-3 h-3"
            }), y.jsxs("span", {
                children: ["Session: ", A(f)]
            })]
        })]
    })
}
  , hf = ({icon: f, label: _, value: A, subtext: o, status: p}) => {
    const b = {
        ok: "text-green-400",
        warn: "text-yellow-400",
        error: "text-red-400"
    };
    return y.jsxs("div", {
        className: "flex-1 flex items-center space-x-3",
        children: [f, y.jsxs("div", {
            children: [y.jsx("p", {
                className: "text-xs text-gray-400",
                children: _
            }), y.jsx("p", {
                className: "text-lg font-bold text-white",
                children: A
            }), o && y.jsx("p", {
                className: `text-xs ${p ? b[p] : "text-gray-500"}`,
                children: o
            })]
        })]
    })
}
  , _h = ({stats: f}) => y.jsxs("div", {
    className: "bg-[#1F2937] p-4 rounded-lg border border-gray-700 shadow-xl flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 md:space-x-4",
    children: [y.jsxs("div", {
        className: "flex w-full md:w-auto",
        children: [y.jsx(hf, {
            icon: y.jsx(hh, {}),
            label: "Queries",
            value: "Secure & Encrypted"
        }), y.jsx(hf, {
            icon: y.jsx(yh, {}),
            label: "Sources",
            value: "Multiple"
        }), y.jsx(hf, {
            icon: y.jsx(vh, {}),
            label: "Processing",
            value: "Real-time"
        })]
    }), y.jsx("div", {
        className: "w-full md:w-px h-px md:h-12 bg-gray-700"
    }), y.jsxs("div", {
        className: "flex w-full md:w-auto text-center md:text-left",
        children: [y.jsxs("div", {
            className: "flex-1",
            children: [y.jsx("p", {
                className: "text-xs text-gray-400",
                children: "Total Searches"
            }), y.jsx("p", {
                className: "text-lg font-bold text-blue-400",
                children: f.total
            })]
        }), y.jsxs("div", {
            className: "flex-1",
            children: [y.jsx("p", {
                className: "text-xs text-gray-400",
                children: "Success Rate"
            }), y.jsxs("p", {
                className: "text-lg font-bold text-blue-400",
                children: [f.successRate, "%"]
            })]
        }), y.jsxs("div", {
            className: "flex-1",
            children: [y.jsx("p", {
                className: "text-xs text-gray-400",
                children: "Avg Response"
            }), y.jsxs("p", {
                className: "text-lg font-bold text-blue-400",
                children: [f.avgResponse, "ms"]
            })]
        })]
    })]
})
  , jh = ({selectedLookup: f, onLookupChange: _, inputValue: A, onInputChange: o, onSearch: p, onClear: b, isLoading: C}) => {
    const L = Eu[f]
      , E = r => {
        r.key === "Enter" && !C && p()
    }
    ;
    return y.jsxs("div", {
        className: "space-y-4",
        children: [y.jsxs("div", {
            className: "grid grid-cols-1 md:grid-cols-3 gap-4",
            children: [y.jsx("select", {
                value: f,
                onChange: r => _(r.target.value),
                className: "md:col-span-1 w-full bg-gray-800 border border-gray-600 text-white rounded-md p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500",
                children: Object.keys(Eu).map(r => y.jsx("option", {
                    value: r,
                    children: Eu[r].label
                }, r))
            }), y.jsx("input", {
                type: L.inputType || "text",
                placeholder: L.placeholder,
                value: A,
                onChange: r => o(r.target.value),
                onKeyDown: E,
                disabled: C,
                className: "md:col-span-2 w-full bg-gray-800 border border-gray-600 text-white rounded-md p-3 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            })]
        }), y.jsxs("div", {
            className: "flex flex-col sm:flex-row gap-3",
            children: [y.jsxs("button", {
                onClick: p,
                disabled: C || !A,
                className: "w-full sm:w-auto flex-grow flex items-center justify-center bg-blue-600 text-white font-semibold p-3 rounded-md hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed transition-colors",
                children: [y.jsx(_0, {}), " ", C ? "Searching..." : "Search"]
            }), y.jsxs("button", {
                onClick: b,
                disabled: C,
                className: "w-full sm:w-auto flex items-center justify-center bg-gray-600 text-white font-semibold p-3 rounded-md hover:bg-gray-700 disabled:bg-gray-800 transition-colors",
                children: [y.jsx(gh, {}), " Clear"]
            })]
        }), y.jsxs("a", {
            href: "https://t.me/ITZ_GAURAVYT",
            target: "_blank",
            rel: "noopener noreferrer",
            className: "w-full flex items-center justify-center bg-gray-600 text-white font-semibold p-3 rounded-md hover:bg-gray-700 transition-colors",
            children: [y.jsx(Dh, {}), " CONTACT DEVELOPER"]
        })]
    })
}
  , Ch = ({result: f, isLoading: _, error: A}) => {
    const [o,p] = Ll.useState("Copy Result")
      , b = () => {
        f && (navigator.clipboard.writeText(f),
        p("Copied!"),
        setTimeout( () => p("Copy Result"), 2e3))
    }
      , C = E => {
        if (f) {
            const r = new Blob([f],{
                type: "text/plain"
            })
              , j = URL.createObjectURL(r)
              , M = document.createElement("a");
            M.href = j,
            M.download = `lookup_result_${Date.now()}.${E}`,
            document.body.appendChild(M),
            M.click(),
            document.body.removeChild(M),
            URL.revokeObjectURL(j)
        }
    }
      , L = () => _ ? y.jsx("div", {
        className: "flex items-center justify-center h-full",
        children: y.jsx("div", {
            className: "animate-spin rounded-full h-8 w-8 border-b-2 border-blue-400"
        })
    }) : A ? y.jsxs("div", {
        className: "flex flex-col items-center justify-center h-full text-red-400",
        children: [y.jsx(Eh, {}), y.jsx("p", {
            className: "mt-2 text-center",
            children: A
        })]
    }) : y.jsx("pre", {
        className: "text-xs text-gray-300 whitespace-pre-wrap break-words custom-scrollbar",
        children: f || "Formatted results will appear here..."
    });
    return y.jsxs("div", {
        className: "space-y-4",
        children: [y.jsx("div", {
            className: "bg-gray-900/50 h-[350px] p-4 rounded-md border border-gray-700 overflow-y-auto font-mono custom-scrollbar",
            children: L()
        }), y.jsxs("div", {
            className: "grid grid-cols-2 md:grid-cols-4 gap-3",
            children: [y.jsxs("button", {
                onClick: b,
                disabled: !f || _,
                className: "flex items-center justify-center bg-green-600 text-white font-semibold p-3 rounded-md hover:bg-green-700 disabled:bg-green-800 transition-colors",
                children: [y.jsx(bh, {}), " ", o]
            }), y.jsxs("button", {
                onClick: () => C("txt"),
                disabled: !f || _,
                className: "flex items-center justify-center bg-yellow-500 text-black font-semibold p-3 rounded-md hover:bg-yellow-600 disabled:bg-yellow-800 transition-colors",
                children: [y.jsx(Sh, {}), " Download TXT"]
            }), y.jsxs("button", {
                disabled: !0,
                className: "flex items-center justify-center bg-blue-600 text-white font-semibold p-3 rounded-md hover:bg-blue-700 disabled:bg-blue-800 transition-colors cursor-not-allowed",
                children: [y.jsx(ph, {}), " PDF"]
            }), y.jsxs("button", {
                disabled: !0,
                className: "flex items-center justify-center bg-blue-600 text-white font-semibold p-3 rounded-md hover:bg-blue-700 disabled:bg-blue-800 transition-colors cursor-not-allowed",
                children: [y.jsx(Ah, {}), " CSV"]
            })]
        })]
    })
}
  , Rh = f => {
    const _ = Math.floor((new Date().getTime() - f.getTime()) / 1e3);
    let A = _ / 31536e3;
    return A > 1 ? Math.floor(A) + " years ago" : (A = _ / 2592e3,
    A > 1 ? Math.floor(A) + " months ago" : (A = _ / 86400,
    A > 1 ? Math.floor(A) + " days ago" : (A = _ / 3600,
    A > 1 ? Math.floor(A) + " hours ago" : (A = _ / 60,
    A > 1 ? Math.floor(A) + " minutes ago" : _ < 10 ? "just now" : Math.floor(_) + " seconds ago"))))
}
  , Uh = ({searches: f}) => f.length === 0 ? null : y.jsxs("div", {
    className: "bg-[#1F2937] p-6 rounded-lg border border-gray-700 shadow-xl",
    children: [y.jsxs("h2", {
        className: "text-lg font-semibold text-white mb-4 flex items-center",
        children: [y.jsx(Th, {
            className: "w-5 h-5 mr-2 text-gray-400"
        }), "Recent Searches"]
    }), y.jsx("div", {
        className: "space-y-3 h-60 overflow-y-auto custom-scrollbar pr-2",
        children: f.map( (_, A) => y.jsxs("div", {
            className: "flex justify-between items-center bg-gray-800/50 p-3 rounded-md transition-all hover:bg-gray-800",
            children: [y.jsxs("div", {
                children: [y.jsxs("p", {
                    className: "text-sm font-medium text-white",
                    children: [y.jsx("span", {
                        className: "font-mono bg-gray-700/50 px-2 py-1 rounded text-blue-300",
                        children: _.query
                    }), y.jsx("span", {
                        className: "text-gray-400",
                        children: " in "
                    }), y.jsx("span", {
                        className: "capitalize",
                        children: _.type
                    })]
                }), y.jsx("p", {
                    className: "text-xs text-gray-500 mt-1",
                    children: Rh(_.timestamp)
                })]
            }), y.jsx("span", {
                className: `text-xs font-semibold px-2.5 py-1 rounded-full ${_.status === "Found" ? "bg-green-500/20 text-green-300 border border-green-500/30" : "bg-yellow-500/20 text-yellow-300 border border-yellow-500/30"}`,
                children: _.status
            })]
        }, `${_.query}-${_.timestamp.getTime()}-${A}`))
    })]
})
  , Hh = () => y.jsxs("footer", {
    className: "text-center text-xs text-gray-500 py-4",
    children: [y.jsxs("p", {
        children: ["© ", new Date().getFullYear(), " Intelligence Lookup Tool. All rights reserved."]
    }), y.jsx("p", {
        className: "mt-1",
        children: "For authorized and legitimate security research purposes only. Misuse is strictly prohibited."
    })]
})
  , Lh = "5914"
  , Bh = ({onLoginSuccess: f}) => {
    const [_,A] = Ll.useState("")
      , [o,p] = Ll.useState(null)
      , [b,C] = Ll.useState(3)
      , [L,E] = Ll.useState(!1)
      , r = j => {
        j.preventDefault(),
        b !== 0 && (E(!0),
        p(null),
        setTimeout( () => {
            if (_ === Lh)
                f();
            else {
                const M = b - 1;
                C(M),
                M > 0 ? p("Invalid PIN. Please try again.") : p("Too many failed attempts. Access is locked."),
                A("")
            }
            E(!1)
        }
        , 1e3))
    }
    ;
    return y.jsx("div", {
        className: "flex items-center justify-center min-h-screen p-4",
        children: y.jsx("div", {
            className: "w-full max-w-sm mx-auto",
            children: y.jsxs("div", {
                className: "bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl shadow-2xl p-8 space-y-6 text-center",
                children: [y.jsx("div", {
                    className: "mx-auto bg-slate-900/50 border-2 border-blue-500/50 rounded-full h-20 w-20 flex items-center justify-center",
                    children: y.jsx(xh, {
                        className: "w-10 h-10 text-blue-400"
                    })
                }), y.jsxs("div", {
                    children: [y.jsx("h1", {
                        className: "text-2xl font-bold text-white",
                        children: "Intelligence Lookup Tool"
                    }), y.jsx("p", {
                        className: "text-sm text-gray-400 mt-1",
                        children: "OSINT Intelligence Platform"
                    })]
                }), y.jsxs("form", {
                    onSubmit: r,
                    className: "space-y-4",
                    children: [y.jsxs("div", {
                        className: "relative",
                        children: [y.jsx("span", {
                            className: "absolute inset-y-0 left-0 flex items-center pl-3",
                            children: y.jsx(Nh, {})
                        }), y.jsx("input", {
                            type: "password",
                            value: _,
                            onChange: j => A(j.target.value),
                            placeholder: "Enter your secure access PIN",
                            disabled: L || b === 0,
                            className: "w-full bg-slate-900/70 border border-slate-600 text-white rounded-md pl-10 pr-4 py-3 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                        })]
                    }), y.jsxs("div", {
                        className: "space-y-3",
                        children: [y.jsx("button", {
                            type: "submit",
                            disabled: L || b === 0 || !_,
                            className: "w-full flex items-center justify-center bg-blue-600 text-white font-semibold py-3 rounded-md hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed transition-colors",
                            children: L ? y.jsxs(y.Fragment, {
                                children: [y.jsxs("svg", {
                                    className: "animate-spin -ml-1 mr-3 h-5 w-5 text-white",
                                    xmlns: "http://www.w3.org/2000/svg",
                                    fill: "none",
                                    viewBox: "0 0 24 24",
                                    children: [y.jsx("circle", {
                                        className: "opacity-25",
                                        cx: "12",
                                        cy: "12",
                                        r: "10",
                                        stroke: "currentColor",
                                        strokeWidth: "4"
                                    }), y.jsx("path", {
                                        className: "opacity-75",
                                        fill: "currentColor",
                                        d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                    })]
                                }), "Authenticating..."]
                            }) : y.jsxs(y.Fragment, {
                                children: [y.jsx(zh, {}), " Authenticate"]
                            })
                        }), y.jsx("a", {
                            href: "https://t.me/ITZ_GAURAVYT",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "w-full flex items-center justify-center bg-gray-600 text-white font-semibold py-3 rounded-md hover:bg-gray-700 transition-colors",
                            children: "BUY PIN"
                        })]
                    })]
                }), (o || b < 3) && y.jsx("div", {
                    className: `text-sm ${o ? "text-red-400" : "text-gray-400"}`,
                    children: o || `Attempts remaining: ${b}`
                }), y.jsxs("div", {
                    className: "flex items-center space-x-2 bg-slate-900/50 text-gray-500 text-xs px-3 py-2 rounded-md border border-slate-700",
                    children: [y.jsx(Oh, {
                        className: "w-4 h-4 flex-shrink-0"
                    }), y.jsx("span", {
                        children: "This system is monitored and all access attempts are logged."
                    })]
                })]
            })
        })
    })
}
  , D0 = f => {
    if (f.toUpperCase() === "RCID")
        return "RC ID";
    if (f.toUpperCase() === "UID")
        return "UID Linked";
    const _ = f.replace(/([A-Z])/g, " $1");
    return _.charAt(0).toUpperCase() + _.slice(1)
}
  , H = (f, _) => f.repeat(_)
  , Rt = () => new Date().toLocaleString("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: !1
})
  , Yh = (f, _) => {
    const {address: A, homeDistName: o, homeStateName: p, schemeName: b, schemeId: C, rcId: L, memberDetailsList: E} = f
      , r = E || f.members || f.family_members || [];
    let j = "";
    return j += `${H("=", 56)}
`,
    j += `          FAMILY INFORMATION REPORT
`,
    j += `                 FOR ${_}
`,
    j += `${H("=", 56)}

`,
    j += `Address: ${A || "N/A"}
`,
    j += `District: ${o || "N/A"}
`,
    j += `State: ${p || "N/A"}
`,
    j += `Scheme: ${b || "N/A"}
`,
    j += `Scheme ID: ${C || "N/A"}
`,
    j += `RC ID: ${L || "N/A"}
`,
    j += `${H("-", 56)}
`,
    j += `Total Family Members: ${r.length}
`,
    j += `${H("-", 56)}

`,
    r.forEach( (M, Q) => {
        j += `MEMBER ${Q + 1}
`,
        j += `Name: ${M.memberName || "N/A"}
`,
        j += `Relation: ${M.releationship_name || "N/A"}
`,
        j += `UID Linked: ${M.uid || "N/A"}
`,
        Q < r.length - 1 && (j += `${H("-", 56)}
`)
    }
    ),
    r.length > 0 && (j += `${H("-", 56)}

`),
    j += `Report generated: ${Rt()}
`,
    j += `Data Source: Family Info API
`,
    j += `${H("-", 56)}

`,
    j += `CONFIDENTIAL: Authorized Use Only
`,
    j
}
  , qh = (f, _) => {
    const {vehicle_info: A, challan_info: o} = f
      , p = (o == null ? void 0 : o.data) || [];
    let b = "";
    if (b += `${H("=", 70)}
`,
    b += `          VEHICLE RC ANALYSIS REPORT
`,
    b += `                 FOR ${_}
`,
    b += `${H("=", 70)}

`,
    A) {
        b += `${H("-", 26)} VEHICLE DETAILS ${H("-", 27)}
`;
        const C = {
            "Registration Number": A.registration_number,
            "Owner Name": A.owner_name,
            "Make & Model": A.make_model,
            "Vehicle Class": A.vehicle_class,
            "Fuel Type": A.fuel_type,
            "Registration Date": A.registration_date,
            "Registration Authority": A.r_t_o_name,
            "Vehicle Status": A.vehicle_status,
            "Fitness Upto": A.fit_upto,
            "Insurance Upto": A.insurance_upto,
            "Chassis Number": A.chassis_number,
            "Engine Number": A.engine_number,
            Financier: A.financier_name
        }
          , L = Math.max(...Object.keys(C).map(E => E.length));
        for (const [E,r] of Object.entries(C))
            r && String(r).trim() !== "-" && String(r).toLowerCase() !== "nan" && (b += `${E.padEnd(L + 2)}: ${r}
`);
        b += `
`
    } else
        b += `No vehicle details found.

`;
    return b += `${H("-", 26)} CHALLAN HISTORY ${H("-", 27)}
`,
    p.length > 0 ? (b += `Total Unpaid Challans Found: ${p.length}
`,
    b += `${H("-", 70)}
`,
    p.forEach( (C, L) => {
        var j, M, Q, cl, Sl;
        const E = ((Q = (M = (j = C.violations) == null ? void 0 : j.details) == null ? void 0 : M[0]) == null ? void 0 : Q.offence) || "N/A"
          , r = (cl = C.violations) != null && cl.date ? new Date(C.violations.date).toLocaleString("en-GB") : "N/A";
        b += `Challan #${L + 1}
`,
        b += `  Number : ${C.number || "N/A"}
`,
        b += `  Date   : ${r}
`,
        b += `  Offence: ${E}
`,
        b += `  Amount : ₹${((Sl = C.amount) == null ? void 0 : Sl.total) || "N/A"}
`,
        b += `  Status : ${C.challan_status || "N/A"}
`,
        L < p.length - 1 && (b += `${H(".", 70)}
`)
    }
    ),
    b += `${H("-", 70)}

`) : b += `No challans found for this vehicle.

`,
    b += `${H("-", 70)}
`,
    b += `Report generated: ${Rt()}
`,
    b += `Data Source: VAHAN Database
`,
    b += `${H("-", 70)}

`,
    b += `CONFIDENTIAL: Authorized Use Only
`,
    b
}
  , Gh = (f, _) => {
    const A = f["Ownership Details"] || {}
      , o = f["Vehicle Details"] || {}
      , p = f["Insurance Information"] || {}
      , b = f["Important Dates & Validity"] || {}
      , C = f["Other Information"] || {}
      , L = f["Basic Card Info"] || {};
    let E = "";
    return E += `${H("=", 70)}
`,
    E += `          VEHICLE RC ANALYSIS REPORT (BASIC)
`,
    E += `                 FOR ${_}
`,
    E += `${H("=", 70)}

`,
    E += `${H("-", 24)} OWNERSHIP & RTO DETAILS ${H("-", 23)}
`,
    E += `Owner Name          : ${A["Owner Name"] || "N/A"}
`,
    E += `Ownership           : ${A["Owner Serial No"] || "N/A"}
`,
    E += `Registration Number : ${A["Registration Number"] || f.registration_number || "N/A"}
`,
    E += `Financier           : ${A["Financier Name"] || C["Financer Name"] || "N/A"}
`,
    E += `RTO                 : ${A["Registered RTO"] || L["City Name"] || "N/A"} (${L.Code || "N/A"})
`,
    E += `RTO Address         : ${L.Address || "N/A"}
`,
    E += `RTO Phone           : ${L.Phone || "N/A"}

`,
    E += `${H("-", 28)} VEHICLE DETAILS ${H("-", 27)}
`,
    E += `Make & Model        : ${o["Maker Model"] || L["Modal Name"] || "N/A"}
`,
    E += `Manufacturer        : ${o["Model Name"] || "N/A"}
`,
    E += `Vehicle Class       : ${o["Vehicle Class"] || "N/A"}
`,
    E += `Fuel Type           : ${o["Fuel Type"] || "N/A"}
`,
    E += `Fuel Norms          : ${o["Fuel Norms"] || "N/A"}
`,
    E += `Chassis Number      : ${o["Chassis Number"] || "N/A"}
`,
    E += `Engine Number       : ${o["Engine Number"] || "N/A"}
`,
    E += `Cubic Capacity      : ${C["Cubic Capacity"] || "N/A"}
`,
    E += `Seating Capacity    : ${C["Seating Capacity"] || "N/A"}

`,
    E += `${H("-", 26)} VALIDITY & STATUS ${H("-", 27)}
`,
    E += `Registration Date   : ${b["Registration Date"] || "N/A"}
`,
    E += `Vehicle Age         : ${b["Vehicle Age"] || "N/A"}
`,
    E += `Fitness Upto        : ${b["Fitness Upto"] || "N/A"}
`,
    E += `Insurance Upto      : ${b["Insurance Upto"] || p["Insurance Expiry"] || "N/A"}
`,
    E += `Insurance Company   : ${p["Insurance Company"] || "N/A"}
`,
    E += `PUC Upto            : ${b["PUC Upto"] || "N/A"}
`,
    E += `Blacklist Status    : ${C["Blacklist Status"] || "N/A"}

`,
    E += `${H("-", 70)}
`,
    E += `Report generated: ${Rt()}
`,
    E += `Data Source: VAHAN (Basic) Database
`,
    E += `${H("-", 70)}

`,
    E += `CONFIDENTIAL: Authorized Use Only
`,
    E
}
  , Xh = (f, _) => {
    const {bank_details_raw: A, vpa_details: o} = f;
    let p = "";
    if (p += `${H("=", 56)}
`,
    p += `          UPI ID ANALYSIS REPORT
`,
    p += `                 FOR ${_}
`,
    p += `${H("=", 56)}

`,
    o && (p += `--- VPA Details ---
`,
    p += `Name: ${o.name || "N/A"}
`,
    p += `VPA: ${o.vpa || "N/A"}
`,
    p += `IFSC: ${o.ifsc || "N/A"}

`),
    A) {
        p += `--- Bank Details ---
`;
        const b = {
            Bank: A.BANK,
            Branch: A.BRANCH,
            Address: A.ADDRESS,
            City: A.CITY,
            State: A.STATE,
            Contact: A.CONTACT,
            "UPI Enabled": A.UPI ? "Yes" : "No"
        }
          , C = Math.max(...Object.keys(b).map(L => L.length));
        for (const [L,E] of Object.entries(b))
            E && (p += `${L.padEnd(C + 2)}: ${E}
`);
        p += `
`
    }
    return p += `${H("-", 56)}
`,
    p += `Report generated: ${Rt()}
`,
    p += `Data Source: UPI Verification API
`,
    p += `${H("-", 56)}

`,
    p += `CONFIDENTIAL: Authorized Use Only
`,
    p
}
  , Qh = (f, _) => {
    const {Message: A, PostOffice: o} = f
      , p = o || [];
    let b = "";
    if (b += `${H("=", 70)}
`,
    b += `                         PINCODE ANALYSIS REPORT
`,
    b += `                                FOR ${_}
`,
    b += `${H("=", 70)}

`,
    b += `Status: ${A || "N/A"}

`,
    p.length === 0)
        b += `No post office details found for this pincode.

`;
    else {
        const C = p[0]
          , L = {
            Pincode: C.Pincode,
            District: C.District,
            State: C.State,
            Region: C.Region,
            Circle: C.Circle
        }
          , E = Math.max(...Object.keys(L).map(r => r.length));
        b += `${H("-", 26)} LOCATION OVERVIEW ${H("-", 26)}
`;
        for (const [r,j] of Object.entries(L))
            j && (b += `${r.padEnd(E + 2)}: ${j}
`);
        b += `${H("-", 70)}

`,
        b += `${H("-", 26)} POST OFFICE DETAILS ${H("-", 25)}

`,
        p.forEach( (r, j) => {
            b += `POST OFFICE #${j + 1}
`;
            const M = {
                Name: r.Name,
                Type: r.BranchType,
                Delivery: r.DeliveryStatus,
                Block: r.Block
            }
              , Q = Math.max(...Object.keys(M).map(cl => cl.length));
            for (const [cl,Sl] of Object.entries(M))
                Sl && (b += `  ${cl.padEnd(Q + 2)}: ${String(Sl).trim()}
`);
            j < p.length - 1 && (b += `
${H(".", 70)}

`)
        }
        ),
        b += `
${H("-", 70)}

`
    }
    return b += `Report generated: ${Rt()}
`,
    b += `Data Source: Indian Postal Service API
`,
    b += `${H("-", 70)}

`,
    b += `CONFIDENTIAL: Authorized Use Only
`,
    b
}
  , Vh = (f, _) => {
    var b, C;
    const A = ((b = f.result) == null ? void 0 : b.results) || []
      , o = ((C = f.result) == null ? void 0 : C.results_count) || A.length;
    let p = "";
    return p += `${H("=", 70)}
`,
    p += `                         PAKISTAN CNIC REPORT
`,
    p += `                                FOR ${_}
`,
    p += `${H("=", 70)}

`,
    p += `Total Records Found: ${o}
`,
    p += `${H("-", 70)}

`,
    A.length === 0 ? p += `No records found for this CNIC.

` : (A.forEach( (L, E) => {
        p += `RECORD #${E + 1}
`;
        const r = {
            Name: L.name,
            Mobile: L.mobile,
            CNIC: L.cnic,
            Address: L.address
        }
          , j = Math.max(...Object.keys(r).map(M => M.length));
        for (const [M,Q] of Object.entries(r))
            Q && String(Q).trim().toLowerCase() !== "null" && String(Q).trim() !== "" && (p += `  ${M.padEnd(j + 2)}: ${String(Q).trim()}
`);
        E < A.length - 1 && (p += `
${H(".", 70)}

`)
    }
    ),
    p += `
${H("-", 70)}

`),
    p += `Report generated: ${Rt()}
`,
    p += `Data Source: Pakistan SIM Database
`,
    p += `${H("-", 70)}

`,
    p += `CONFIDENTIAL: Authorized Use Only
`,
    p
}
  , Zh = (f, _) => {
    var b;
    const A = ((b = f.result) == null ? void 0 : b.data) || []
      , o = A.length;
    let p = "";
    return p += `${H("=", 70)}
`,
    p += `                      PAKISTAN NUMBER LOOKUP REPORT
`,
    p += `                                FOR ${_}
`,
    p += `${H("=", 70)}

`,
    p += `Total Records Found: ${o}
`,
    p += `${H("-", 70)}

`,
    A.length === 0 ? p += `No records found for this number.

` : (A.forEach( (C, L) => {
        p += `RECORD #${L + 1}
`;
        const E = {
            Name: C.name,
            Number: C.number,
            CNIC: C.cnic,
            Address: C.address
        }
          , r = Math.max(...Object.keys(E).map(j => j.length));
        for (const [j,M] of Object.entries(E))
            M && String(M).trim().toLowerCase() !== "null" && String(M).trim() !== "" && (p += `  ${j.padEnd(r + 2)}: ${String(M).trim()}
`);
        L < A.length - 1 && (p += `
${H(".", 70)}

`)
    }
    ),
    p += `
${H("-", 70)}

`),
    p += `Report generated: ${Rt()}
`,
    p += `Data Source: Pakistan SIM Database
`,
    p += `${H("-", 70)}

`,
    p += `CONFIDENTIAL: Authorized Use Only
`,
    p
}
  , wh = (f, _) => {
    var C;
    const A = (C = f.source) == null ? void 0 : C.result;
    if (!A)
        return "Invalid IMEI data structure received.";
    const {header: o, items: p} = A;
    let b = "";
    if (b += `${H("=", 70)}
`,
    b += `                         IMEI ANALYSIS REPORT
`,
    b += `                                FOR ${_}
`,
    b += `${H("=", 70)}

`,
    o && (b += `${H("-", 27)} DEVICE OVERVIEW ${H("-", 28)}
`,
    b += `Brand                 : ${o.brand || "N/A"}
`,
    b += `Model                 : ${o.model || "N/A"}
`,
    b += `IMEI                  : ${o.imei || "N/A"}

`),
    p && Array.isArray(p)) {
        const E = p.filter(r => r.role === "item" && r.title && r.content).reduce( (r, j) => Math.max(r, j.title.trim().length), 0);
        p.forEach(r => {
            if (!r.title)
                return;
            const j = r.title.trim();
            switch (r.role) {
            case "header":
                const M = j.toUpperCase().replace(/:/g, "");
                b += `
${H("-", 3)} ${M} ${H("-", 65 - M.length)}
`;
                break;
            case "item":
                const Q = String(r.content || "N/A").trim();
                Q && (b += `${j.padEnd(E + 2)}: ${Q}
`);
                break
            }
        }
        ),
        b += `
`
    } else
        b += `No detailed specifications found.

`;
    return b += `${H("-", 70)}
`,
    b += `Report generated: ${Rt()}
`,
    b += `Data Source: IMEI Database
`,
    b += `${H("-", 70)}

`,
    b += `CONFIDENTIAL: Authorized Use Only
`,
    b
}
  , Kh = (f, _) => {
    const {basicInfo: A, captainBasicInfo: o, clanBasicInfo: p, creditScoreInfo: b, diamondCostRes: C, petInfo: L, socialInfo: E} = f;
    let r = "";
    if (r += `${H("=", 50)}
`,
    r += `         FREE FIRE PLAYER REPORT
`,
    r += `              FOR UID ${_}
`,
    r += `${H("=", 50)}

`,
    A) {
        const j = A.lastLoginAt ? new Date(parseInt(A.lastLoginAt, 10) * 1e3).toLocaleString("en-GB") : "N/A"
          , M = A.createAt ? new Date(parseInt(A.createAt, 10) * 1e3).toLocaleString("en-GB") : "N/A";
        r += `--- PLAYER BASIC INFO ---
`,
        r += `Nickname      : ${A.nickname || "N/A"}
`,
        r += `Level         : ${A.level || "N/A"}
`,
        r += `Likes         : ${A.liked || "N/A"}
`,
        r += `Region        : ${A.region || "N/A"}
`,
        r += `Account ID    : ${A.accountId || "N/A"}
`,
        r += `Last Login    : ${j}
`,
        r += `Created At    : ${M}
`,
        r += `Release Ver.  : ${A.releaseVersion || "N/A"}

`,
        r += `--- RANK DETAILS ---
`,
        r += `BR Rank Pts   : ${A.rankingPoints || "N/A"}
`,
        r += `CS Rank Pts   : ${A.csRankingPoints || "N/A"}
`,
        r += `Max Rank      : ${A.maxRank || "N/A"}
`,
        r += `Hippo Rank Pts: ${A.hippoRankingPoints || "N/A"}

`
    }
    return p && (r += `--- CLAN DETAILS ---
`,
    r += `Clan Name     : ${p.clanName || "N/A"}
`,
    r += `Clan Level    : ${p.clanLevel || "N/A"}
`,
    r += `Members       : ${p.currentMembers || "?"}/${p.maxMembers || "?"}
`,
    r += `Clan ID       : ${p.clanId || "N/A"}
`,
    r += `Captain ID    : ${p.captainId || "N/A"}

`),
    o && (r += `--- CAPTAIN DETAILS ---
`,
    r += `Captain Name  : ${o.nickname || "N/A"}
`,
    r += `Captain Level : ${o.level || "N/A"}
`,
    r += `Captain Likes : ${o.liked || "N/A"}
`,
    r += `Captain ID    : ${o.accountId || "N/A"}

`),
    b && (r += `--- CREDIT SCORE ---
`,
    r += `Score         : ${b.score || "N/A"}
`,
    r += `Status        : ${b.status === 1 ? "Active" : "Inactive"}

`),
    C && (r += `--- DIAMOND SPENDING ---
`,
    r += `Total Spent   : ${C.diamondCost || "0"} Diamonds

`),
    L && (r += `--- PET INFO ---
`,
    r += `Pet Level     : ${L.level || "N/A"}
`,
    r += `Pet ID        : ${L.petId || "N/A"}

`),
    E && (r += `--- SOCIAL INFO ---
`,
    r += `Highlight     : ${E.socialHighlight || "N/A"}
`,
    r += `Privacy       : ${E.privacy || "N/A"}

`),
    r += `${H("-", 50)}
`,
    r += `Report generated: ${Rt()}
`,
    r += `Data Source: Free Fire API
`,
    r += `${H("-", 50)}

`,
    r += `CONFIDENTIAL: Authorized Use Only
`,
    r
}
  , Jh = (f, _, A) => {
    const o = `${_.toUpperCase()} ANALYSIS REPORT`
      , p = "Secure OSINT Database";
    let b = "";
    b += `${H("=", 70)}
`,
    b += `${o.padStart(35 + o.length / 2)}
`,
    b += `FOR ${A}`.padStart(35 + `FOR ${A}`.length / 2) + `
`,
    b += `${H("=", 70)}

`;
    const C = Array.isArray(f) ? f : [f];
    return C.forEach( (L, E) => {
        if (!L || typeof L != "object")
            return;
        b += `${H("-", 43)}
`;
        const r = `RECORD ${E + 1}${C.length > 1 ? ` FOR ${A}` : ""}`;
        b += r.padStart(22 + r.length / 2) + `
`,
        b += `${H("-", 43)}
`;
        const j = Object.keys(L);
        if (j.length === 0)
            return;
        const M = Math.max(...j.map(Q => D0(Q).length));
        for (const [Q,cl] of Object.entries(L)) {
            if (cl == null || cl === "")
                continue;
            const Sl = D0(Q);
            b += `${Sl.padEnd(M + 2)}: ${cl}
`
        }
        b += `
`
    }
    ),
    b += `${H("-", 42)}
`,
    b += `Report generated: ${Rt()}
`,
    b += `Data Source: ${p}
`,
    b += `${H("-", 42)}

`,
    b
}
  , $h = f => !f || typeof f != "object" || Array.isArray(f) ? f : "data"in f ? f.data : "result"in f ? f.result : "response"in f ? f.response : "details"in f ? f.details : "Data"in f && f.Success === !0 ? f.Data : "aadhaar"in f ? f.aadhaar : f
  , kh = (f, _, A) => {
    var p, b, C;
    if (!f || typeof f == "object" && Object.keys(f).length === 0)
        return "No details found.";
    if (_ === "imei" && typeof f == "object" && !Array.isArray(f) && ((p = f.source) != null && p.result))
        return wh(f, A);
    if (_ === "family" && typeof f == "object" && !Array.isArray(f) && (f.memberDetailsList || f.members))
        return Yh(f, A);
    if (_ === "vehicle" && typeof f == "object" && !Array.isArray(f) && f.vehicle_info)
        return qh(f, A);
    if (_ === "vehicle_basic" && typeof f == "object" && !Array.isArray(f) && (f.registration_number || f["Ownership Details"]))
        return Gh(f, A);
    if (_ === "upi" && typeof f == "object" && !Array.isArray(f) && (f.bank_details_raw || f.vpa_details))
        return Xh(f, A);
    if (_ === "cnic" && typeof f == "object" && !Array.isArray(f) && ((b = f.result) != null && b.results))
        return Vh(f, A);
    if (_ === "pak_num" && typeof f == "object" && !Array.isArray(f) && ((C = f.result) != null && C.data))
        return Zh(f, A);
    if (_ === "pincode" && typeof f == "object" && !Array.isArray(f) && f.PostOffice)
        return Qh(f, A);
    if (_ === "freefire" && typeof f == "object" && !Array.isArray(f) && f.basicInfo)
        return Kh(f, A);
    const o = $h(f);
    return !o || typeof o == "object" && Object.keys(o).length === 0 ? "No details found in API response payload." : Jh(o, _, A)
}
  , Fh = () => {
    const [f,_] = Ll.useState(!1)
      , [A,o] = Ll.useState("mobile")
      , [p,b] = Ll.useState("")
      , [C,L] = Ll.useState(null)
      , [E,r] = Ll.useState(!1)
      , [j,M] = Ll.useState(null)
      , [Q,cl] = Ll.useState([])
      , [Sl,Bl] = Ll.useState({
        total: 0,
        successRate: 100,
        avgResponse: 0
    })
      , [Jl,Vl] = Ll.useState([]);
    Ll.useEffect( () => {
        const vl = Q.filter(kl => kl.status === "Found").length
          , Z = Q.length
          , ml = Z > 0 ? Math.round(vl / Z * 100) : 100
          , fl = Jl.length > 0 ? Math.round(Jl.reduce( (kl, Ol) => kl + Ol, 0) / Jl.length) : 0;
        Bl({
            total: Z,
            successRate: ml,
            avgResponse: fl
        })
    }
    , [Q, Jl]);
    const Dt = vl => {
        const Z = Eu[A];
        let ml = vl;
        Z.inputType === "number" && (ml = ml.replace(/\D/g, "")),
        Z.inputTransform && (ml = Z.inputTransform(ml)),
        ml.length <= Z.maxLength && b(ml)
    }
      , Rl = vl => {
        o(vl),
        b(""),
        L(null),
        M(null)
    }
      , $l = async () => {
        const vl = Eu[A];
        if (p.length < vl.minLength || p.length > vl.maxLength) {
            M(vl.errorMsg);
            return
        }
        r(!0),
        M(null),
        L(null);
        const Z = Date.now();
        try {
            const ml = await fetch(`${vl.url}${p}`)
              , fl = await ml.json()
              , kl = Date.now();
            Vl(Al => [...Al, kl - Z]);
            let Ol;
            if (ml.ok && fl && (typeof fl != "object" || Object.keys(fl).length > 0) && !(fl != null && fl.error)) {
                const Al = kh(fl, A, p);
                L(Al),
                Ol = {
                    query: p,
                    type: A,
                    status: "Found",
                    timestamp: new Date
                }
            } else {
                const Al = (fl == null ? void 0 : fl.message) || (fl == null ? void 0 : fl.error) || `No data found for ${p}.`;
                M(Al),
                L(null),
                Ol = {
                    query: p,
                    type: A,
                    status: "Not Found",
                    timestamp: new Date
                }
            }
            cl(Al => [Ol, ...Al].slice(0, 5))
        } catch {
            const fl = Date.now();
            Vl(Ol => [...Ol, fl - Z]),
            M("An unexpected error occurred. The API might be down or the response is not valid JSON."),
            L(null);
            const kl = {
                query: p,
                type: A,
                status: "Not Found",
                timestamp: new Date
            };
            cl(Ol => [kl, ...Ol].slice(0, 5))
        } finally {
            r(!1)
        }
    }
      , mt = () => {
        b(""),
        L(null),
        M(null),
        r(!1)
    }
    ;
    return f ? y.jsx("div", {
        className: "bg-[#111827] min-h-screen text-gray-300 font-sans p-4 md:p-8",
        children: y.jsxs("div", {
            className: "max-w-4xl mx-auto space-y-6",
            children: [y.jsx(Mh, {}), y.jsx(_h, {
                stats: Sl
            }), y.jsxs("div", {
                className: "grid grid-cols-1 lg:grid-cols-2 gap-6 bg-[#1F2937] p-6 rounded-lg border border-gray-700 shadow-xl",
                children: [y.jsx(jh, {
                    selectedLookup: A,
                    onLookupChange: Rl,
                    inputValue: p,
                    onInputChange: Dt,
                    onSearch: $l,
                    onClear: mt,
                    isLoading: E
                }), y.jsx(Ch, {
                    result: C,
                    isLoading: E,
                    error: j
                })]
            }), y.jsx(Uh, {
                searches: Q
            }), y.jsx(Hh, {})]
        })
    }) : y.jsx(Bh, {
        onLoginSuccess: () => _(!0)
    })
}
  , j0 = document.getElementById("root");
if (!j0)
    throw new Error("Could not find root element to mount to");
const Wh = dh.createRoot(j0);
Wh.render(y.jsx(uh.StrictMode, {
    children: y.jsx(Fh, {})
}));
