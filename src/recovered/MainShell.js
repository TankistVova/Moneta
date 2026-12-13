// Recovered from the project's preserved web build on 2026-12-13.
// Screen behavior and styles are retained; native platform APIs are restored.
const dependencies = {
  847: require('../screens/ReportsScreen'),
  892: require('react/compiler-runtime'),
  803: require('@expo/vector-icons/MaterialCommunityIcons'),
  39: require('react'),
  29: {
    __esModule: true,
    default: require('react-native').Platform
  },
  299: {
    __esModule: true,
    default: require('react-native').Pressable
  },
  101: {
    __esModule: true,
    default: require('react-native').StyleSheet
  },
  246: {
    __esModule: true,
    default: require('react-native').Text
  },
  174: {
    __esModule: true,
    default: require('react-native').View
  },
  894: require('react-native-safe-area-context'),
  819: require('./LockScreen'),
  820: require('./TransactionModal'),
  784: require('./design'),
  821: require('./AnalyticsScreen'),
  843: require('./DashboardScreen'),
  845: require('./MoreScreen'),
  846: require('./OperationsScreen'),
  785: require('../state/FinanceProvider'),
  2: require('react/jsx-runtime')
};
(function (g, r, i, a, m, _e, d) {
  "use strict";

  function e(e) {
    return e && e.__esModule ? e : {
      default: e
    };
  }
  Object.defineProperty(_e, '__esModule', {
    value: !0
  }), _e.MainShell = function () {
    const e = (0, t.c)(35),
      {
        data: n,
        lockState: l,
        saveTransaction: c
      } = (0, j.useFinance)(),
      s = (0, b.useSafeAreaInsets)(),
      [p, k] = (0, o.useState)("home"),
      [M, T] = (0, o.useState)(!1),
      [W, L] = (0, o.useState)("expense"),
      [P, w] = (0, o.useState)(null);
    if (!n || "unlocked" !== l) {
      let t;
      return e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = (0, _.jsx)(f.LockScreen, {}), e[0] = t) : t = e[0], t;
    }
    let z;
    e[1] === Symbol.for("react.memo_cache_sentinel") ? (z = e => {
      L(e), w(null), T(!0);
    }, e[1] = z) : z = e[1];
    const B = z;
    let D;
    e[2] === Symbol.for("react.memo_cache_sentinel") ? (D = e => {
      L(e.type), w(e), T(!0);
    }, e[2] = D) : D = e[2];
    const E = D;
    let H, O, q, F, R;
    e[3] !== p ? (H = "home" === p ? (0, _.jsx)(x.DashboardScreen, {
      onAdd: B,
      onEdit: E,
      onShowAll: () => k("operations"),
      onAnalytics: () => k("analytics")
    }) : null, e[3] = p, e[4] = H) : H = e[4];
    e[5] !== p ? (O = "operations" === p ? (0, _.jsx)(v.OperationsScreen, {
      onAdd: B,
      onEdit: E
    }) : null, e[5] = p, e[6] = O) : O = e[6];
    e[7] !== p ? (q = "analytics" === p ? (0, _.jsx)(y.AnalyticsScreen, {}) : null, e[7] = p, e[8] = q) : q = e[8];
    e[9] !== p ? (F = "more" === p ? (0, _.jsx)(S.MoreScreen, {}) : "reports" === p ? (0, _.jsx)(dependencies[847].ReportsScreen, {}) : null, e[9] = p, e[10] = F) : F = e[10];
    e[11] !== H || e[12] !== O || e[13] !== q || e[14] !== F ? (R = (0, _.jsxs)(u.default, {
      style: C.screen,
      children: [H, O, q, F]
    }), e[11] = H, e[12] = O, e[13] = q, e[14] = F, e[15] = R) : R = e[15];
    const G = Math.max(s.bottom, 12);
    let J, K, N, Q, U, V, X;
    e[16] !== G ? (J = [C.navWrap, {
      paddingBottom: G
    }], e[16] = G, e[17] = J) : J = e[17];
    e[18] !== p ? (K = A.map(e => (0, _.jsx)(I, {
      item: e,
      active: p === e.id,
      onPress: () => k(e.id)
    }, e.id)), e[18] = p, e[19] = K) : K = e[19];
    e[20] !== K ? (N = (0, _.jsx)(u.default, {
      style: C.navbar,
      children: K
    }), e[20] = K, e[21] = N) : N = e[21];
    e[22] !== N || e[23] !== J ? (Q = (0, _.jsx)(u.default, {
      style: J,
      children: N
    }), e[22] = N, e[23] = J, e[24] = Q) : Q = e[24];
    e[25] === Symbol.for("react.memo_cache_sentinel") ? (U = () => T(!1), e[25] = U) : U = e[25];
    e[26] !== P || e[27] !== W || e[28] !== M || e[29] !== c ? (V = (0, _.jsx)(h.TransactionModal, {
      initialType: W,
      onClose: U,
      onSave: c,
      transaction: P,
      visible: M
    }), e[26] = P, e[27] = W, e[28] = M, e[29] = c, e[30] = V) : V = e[30];
    e[31] !== Q || e[32] !== V || e[33] !== R ? (X = (0, _.jsxs)(u.default, {
      style: C.root,
      children: [R, Q, V]
    }), e[31] = Q, e[32] = V, e[33] = R, e[34] = X) : X = e[34];
    return X;
  };
  var t = r(d[0]),
    n = e(r(d[1])),
    o = r(d[2]);
  r(d[3]);
  var l = e(r(d[4])),
    c = e(r(d[5])),
    s = e(r(d[6])),
    u = e(r(d[7])),
    b = r(d[8]),
    f = r(d[9]),
    h = r(d[10]),
    p = r(d[11]),
    y = r(d[12]),
    x = r(d[13]),
    S = r(d[14]),
    v = r(d[15]),
    j = r(d[16]),
    _ = r(d[17]);
  const A = [{
    id: 'home',
    label: '\u0413\u043b\u0430\u0432\u043d\u0430\u044f',
    icon: 'home-outline',
    activeIcon: 'home'
  }, {
    id: 'operations',
    label: '\u041e\u043f\u0435\u0440\u0430\u0446\u0438\u0438',
    icon: 'format-list-bulleted',
    activeIcon: 'format-list-bulleted-square'
  }, {
    id: 'analytics',
    label: '\u0410\u043d\u0430\u043b\u0438\u0442\u0438\u043a\u0430',
    icon: 'chart-donut',
    activeIcon: 'chart-donut-variant'
  }, {
    id: 'reports', label: 'Отчёты', icon: 'file-chart-outline', activeIcon: 'file-chart',
  }, {
    id: 'more',
    label: '\u0415\u0449\u0451',
    icon: 'dots-grid',
    activeIcon: 'dots-grid'
  }];
  function I(e) {
    const o = (0, t.c)(15),
      {
        item: c,
        active: u,
        onPress: b
      } = e;
    let f;
    o[0] !== u ? (f = {
      selected: u
    }, o[0] = u, o[1] = f) : f = o[1];
    const h = u ? c.activeIcon : c.icon,
      y = u ? p.palette.primary : "#8190AA";
    let x;
    o[2] !== h || o[3] !== y ? (x = (0, _.jsx)(n.default, {
      name: h,
      size: 23,
      color: y
    }), o[2] = h, o[3] = y, o[4] = x) : x = o[4];
    const S = u && C.tabLabelActive;
    let v, j, A;
    return o[5] !== S ? (v = [C.tabLabel, S], o[5] = S, o[6] = v) : v = o[6], o[7] !== c.label || o[8] !== v ? (j = (0, _.jsx)(s.default, {
      style: v,
      children: c.label
    }), o[7] = c.label, o[8] = v, o[9] = j) : j = o[9], o[10] !== b || o[11] !== f || o[12] !== x || o[13] !== j ? (A = (0, _.jsxs)(l.default, {
      accessibilityRole: "tab",
      accessibilityState: f,
      onPress: b,
      style: k,
      children: [x, j]
    }), o[10] = b, o[11] = f, o[12] = x, o[13] = j, o[14] = A) : A = o[14], A;
  }
  function k(e) {
    const {
      pressed: t
    } = e;
    return [C.tabButton, t && C.pressed];
  }
  const C = c.default.create({
    root: {
      flex: 1,
      backgroundColor: p.palette.background
    },
    screen: {
      flex: 1
    },
    navWrap: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(255,255,255,0.98)',
      borderTopWidth: 1,
      borderTopColor: p.palette.line
    },
    navbar: {
      width: '100%',
      maxWidth: 720,
      alignSelf: 'center',
      minHeight: 64,
      backgroundColor: p.palette.surface,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 4,
      paddingTop: 4
    },
    tabButton: {
      flex: 1,
      height: 56,
      alignItems: 'center',
      justifyContent: 'center',
      gap: 3
    },
    tabLabel: {
      color: '#8190AA',
      fontSize: 9,
      fontWeight: '600'
    },
    tabLabelActive: {
      color: p.palette.primary,
      fontWeight: '800'
    },
    pressed: {
      opacity: .65
    }
  });
})(globalThis, id => dependencies[id], null, null, module, exports, [892, 803, 39, 29, 299, 101, 246, 174, 894, 819, 820, 784, 821, 843, 845, 846, 785, 2]);
