// Recovered from the project's preserved web build on 2026-12-13.
// Screen behavior and styles are retained; native platform APIs are restored.
const dependencies = {
  892: require('react/compiler-runtime'),
  803: require('@expo/vector-icons/MaterialCommunityIcons'),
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
  784: require('./design'),
  792: require('./finance'),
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
  }), _e.TransactionRow = function (e) {
    const l = (0, t.c)(32),
      {
        transaction: x,
        onPress: j,
        onDelete: k
      } = e;
    let w;
    l[0] !== x.category ? (w = (0, f.getCategory)(x.category), l[0] = x.category, l[1] = w) : w = l[1];
    const _ = w,
      z = "income" === x.type ? x.amount : -x.amount;
    let P, B, C;
    l[2] !== _.background ? (P = [b.iconBox, {
      backgroundColor: _.background
    }], l[2] = _.background, l[3] = P) : P = l[3];
    l[4] !== _.color || l[5] !== _.icon ? (B = (0, p.jsx)(n.default, {
      name: _.icon,
      size: 22,
      color: _.color
    }), l[4] = _.color, l[5] = _.icon, l[6] = B) : B = l[6];
    l[7] !== P || l[8] !== B ? (C = (0, p.jsx)(s.default, {
      style: P,
      children: B
    }), l[7] = P, l[8] = B, l[9] = C) : C = l[9];
    const S = x.note || _.label;
    let I, M, v;
    l[10] !== S ? (I = (0, p.jsx)(c.default, {
      numberOfLines: 1,
      style: b.title,
      children: S
    }), l[10] = S, l[11] = I) : I = l[11];
    l[12] !== _.label ? (M = (0, p.jsx)(c.default, {
      style: b.category,
      children: _.label
    }), l[12] = _.label, l[13] = M) : M = l[13];
    l[14] !== I || l[15] !== M ? (v = (0, p.jsxs)(s.default, {
      style: b.copy,
      children: [I, M]
    }), l[14] = I, l[15] = M, l[16] = v) : v = l[16];
    const D = "income" === x.type && b.income;
    let L, O, R, V, W;
    l[17] !== D ? (L = [b.amount, D], l[17] = D, l[18] = L) : L = l[18];
    l[19] !== z ? (O = (0, f.formatMoney)(z, !0), l[19] = z, l[20] = O) : O = l[20];
    l[21] !== L || l[22] !== O ? (R = (0, p.jsx)(c.default, {
      style: L,
      children: O
    }), l[21] = L, l[22] = O, l[23] = R) : R = l[23];
    l[24] !== k ? (V = k ? (0, p.jsx)(o.default, {
      accessibilityLabel: "\u0423\u0434\u0430\u043b\u0438\u0442\u044c \u043e\u043f\u0435\u0440\u0430\u0446\u0438\u044e",
      hitSlop: 10,
      onPress: e => {
        e.stopPropagation(), k();
      },
      style: y,
      children: (0, p.jsx)(n.default, {
        name: "trash-can-outline",
        size: 19,
        color: u.palette.muted
      })
    }) : null, l[24] = k, l[25] = V) : V = l[25];
    l[26] !== j || l[27] !== R || l[28] !== V || l[29] !== C || l[30] !== v ? (W = (0, p.jsxs)(o.default, {
      onPress: j,
      style: h,
      children: [C, v, R, V]
    }), l[26] = j, l[27] = R, l[28] = V, l[29] = C, l[30] = v, l[31] = W) : W = l[31];
    return W;
  };
  var t = r(d[0]),
    n = e(r(d[1])),
    o = e(r(d[2])),
    l = e(r(d[3])),
    c = e(r(d[4])),
    s = e(r(d[5])),
    u = r(d[6]),
    f = r(d[7]),
    p = r(d[8]);
  function y(e) {
    const {
      pressed: t
    } = e;
    return [b.deleteButton, t && b.pressed];
  }
  function h(e) {
    const {
      pressed: t
    } = e;
    return [b.row, t && b.pressed];
  }
  const b = l.default.create({
    row: {
      minHeight: 68,
      flexDirection: 'row',
      alignItems: 'center',
      gap: u.spacing.md,
      paddingVertical: u.spacing.sm
    },
    iconBox: {
      width: 44,
      height: 44,
      borderRadius: u.radius.md,
      alignItems: 'center',
      justifyContent: 'center'
    },
    copy: {
      flex: 1,
      gap: 3
    },
    title: {
      color: u.palette.ink,
      fontSize: 15,
      fontWeight: '600'
    },
    category: {
      color: u.palette.muted,
      fontSize: 12
    },
    amount: {
      color: u.palette.ink,
      fontSize: 15,
      fontWeight: '700',
      fontVariant: ['tabular-nums']
    },
    income: {
      color: u.palette.income
    },
    deleteButton: {
      width: 32,
      height: 36,
      alignItems: 'flex-end',
      justifyContent: 'center'
    },
    pressed: {
      opacity: .65
    }
  });
})(globalThis, id => dependencies[id], null, null, module, exports, [892, 803, 299, 101, 246, 174, 784, 792, 2]);
