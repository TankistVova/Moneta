// Recovered from the project's preserved web build on 2026-12-13.
// Screen behavior and styles are retained; native platform APIs are restored.
const dependencies = {
  892: require('react/compiler-runtime'),
  803: require('@expo/vector-icons/MaterialCommunityIcons'),
  39: require('react'),
  167: {
    __esModule: true,
    default: require('react-native').Alert
  },
  299: {
    __esModule: true,
    default: require('react-native').Pressable
  },
  197: {
    __esModule: true,
    default: require('react-native').ScrollView
  },
  101: {
    __esModule: true,
    default: require('react-native').StyleSheet
  },
  246: {
    __esModule: true,
    default: require('react-native').Text
  },
  309: {
    __esModule: true,
    default: require('react-native').TextInput
  },
  174: {
    __esModule: true,
    default: require('react-native').View
  },
  894: require('react-native-safe-area-context'),
  844: require('./TransactionRow'),
  784: require('./design'),
  792: require('./finance'),
  785: require('../state/FinanceProvider'),
  2: require('react/jsx-runtime')
};
(function (g, r, i, _a, m, _e, d) {
  "use strict";

  function e(e) {
    return e && e.__esModule ? e : {
      default: e
    };
  }
  Object.defineProperty(_e, '__esModule', {
    value: !0
  }), _e.OperationsScreen = function (e) {
    const c = (0, t.c)(48),
      {
        onAdd: z,
        onEdit: k
      } = e,
      {
        data: v,
        deleteTransaction: I
      } = (0, j.useFinance)(),
      [P, A] = (0, a.useState)("all"),
      [B, R] = (0, a.useState)("");
    let D;
    e: {
      if (!v) {
        let e;
        c[0] === Symbol.for("react.memo_cache_sentinel") ? (e = [], c[0] = e) : e = c[0], D = e;
        break e;
      }
      let e, t;
      if (c[1] !== v.transactions || c[2] !== P || c[3] !== B) {
        const t = B.trim().toLocaleLowerCase("ru-RU"),
          l = v.transactions.filter(e => "all" === P || e.type === P).filter(e => !t || e.note.toLocaleLowerCase("ru-RU").includes(t) || (0, b.getCategory)(e.category).label.toLocaleLowerCase("ru-RU").includes(t)).sort(_);
        e = new Map(), l.forEach(t => e.set(t.date, [...(e.get(t.date) ?? []), t])), c[1] = v.transactions, c[2] = P, c[3] = B, c[4] = e;
      } else e = c[4];
      c[5] !== e ? (t = Array.from(e, C), c[5] = e, c[6] = t) : t = c[6], D = t;
    }
    const H = D;
    if (!v) return null;
    let W;
    c[7] !== I ? (W = e => {
      n.default.alert("\u0423\u0434\u0430\u043b\u0438\u0442\u044c \u043e\u043f\u0435\u0440\u0430\u0446\u0438\u044e?", e.note || (0, b.getCategory)(e.category).label, [{
        text: "\u041e\u0442\u043c\u0435\u043d\u0430",
        style: "cancel"
      }, {
        text: "\u0423\u0434\u0430\u043b\u0438\u0442\u044c",
        style: "destructive",
        onPress: () => I(e.id)
      }]);
    }, c[7] = I, c[8] = W) : W = c[8];
    const L = W;
    let V, M, E, U, O, F, q, G, J;
    c[9] === Symbol.for("react.memo_cache_sentinel") ? (V = ["top"], c[9] = V) : V = c[9];
    c[10] === Symbol.for("react.memo_cache_sentinel") ? (M = (0, S.jsxs)(p.default, {
      children: [(0, S.jsx)(u.default, {
        style: T.eyebrow,
        children: "\u0424\u0418\u041d\u0410\u041d\u0421\u041e\u0412\u042b\u0419 \u0416\u0423\u0420\u041d\u0410\u041b"
      }), (0, S.jsx)(u.default, {
        style: T.title,
        children: "\u041e\u043f\u0435\u0440\u0430\u0446\u0438\u0438"
      })]
    }), c[10] = M) : M = c[10];
    c[11] !== z ? (E = () => z("expense"), c[11] = z, c[12] = E) : E = c[12];
    c[13] === Symbol.for("react.memo_cache_sentinel") ? (U = (0, S.jsx)(l.default, {
      name: "plus",
      size: 25,
      color: x.palette.white
    }), c[13] = U) : U = c[13];
    c[14] !== E ? (O = (0, S.jsxs)(p.default, {
      style: T.header,
      children: [M, (0, S.jsx)(o.default, {
        onPress: E,
        style: T.addButton,
        children: U
      })]
    }), c[14] = E, c[15] = O) : O = c[15];
    c[16] === Symbol.for("react.memo_cache_sentinel") ? (F = (0, S.jsx)(l.default, {
      name: "magnify",
      size: 22,
      color: x.palette.muted
    }), c[16] = F) : F = c[16];
    c[17] !== B ? (G = (0, S.jsx)(f.default, {
      onChangeText: R,
      placeholder: "\u041d\u0430\u0439\u0442\u0438 \u043f\u043e \u043d\u0430\u0437\u0432\u0430\u043d\u0438\u044e \u0438\u043b\u0438 \u043a\u0430\u0442\u0435\u0433\u043e\u0440\u0438\u0438",
      placeholderTextColor: "#969E9B",
      style: T.searchInput,
      value: B
    }), q = B ? (0, S.jsx)(o.default, {
      onPress: () => R(""),
      children: (0, S.jsx)(l.default, {
        name: "close-circle",
        size: 20,
        color: x.palette.muted
      })
    }) : null, c[17] = B, c[18] = q, c[19] = G) : (q = c[18], G = c[19]);
    c[20] !== q || c[21] !== G ? (J = (0, S.jsxs)(p.default, {
      style: T.search,
      children: [F, G, q]
    }), c[20] = q, c[21] = G, c[22] = J) : J = c[22];
    const K = "all" === P;
    let N, Q;
    c[23] === Symbol.for("react.memo_cache_sentinel") ? (N = () => A("all"), c[23] = N) : N = c[23];
    c[24] !== K ? (Q = (0, S.jsx)(w, {
      active: K,
      label: "\u0412\u0441\u0435",
      onPress: N
    }), c[24] = K, c[25] = Q) : Q = c[25];
    const X = "expense" === P;
    let Y, Z;
    c[26] === Symbol.for("react.memo_cache_sentinel") ? (Y = () => A("expense"), c[26] = Y) : Y = c[26];
    c[27] !== X ? (Z = (0, S.jsx)(w, {
      active: X,
      label: "\u0420\u0430\u0441\u0445\u043e\u0434\u044b",
      onPress: Y
    }), c[27] = X, c[28] = Z) : Z = c[28];
    const $ = "income" === P;
    let ee, te, le, ae, ne, re;
    c[29] === Symbol.for("react.memo_cache_sentinel") ? (ee = () => A("income"), c[29] = ee) : ee = c[29];
    c[30] !== $ ? (te = (0, S.jsx)(w, {
      active: $,
      label: "\u0414\u043e\u0445\u043e\u0434\u044b",
      onPress: ee
    }), c[30] = $, c[31] = te) : te = c[31];
    c[32] !== Q || c[33] !== Z || c[34] !== te ? (le = (0, S.jsxs)(p.default, {
      style: T.filters,
      children: [Q, Z, te]
    }), c[32] = Q, c[33] = Z, c[34] = te, c[35] = le) : le = c[35];
    c[36] !== L || c[37] !== H || c[38] !== k ? (ae = H.map(e => (0, S.jsxs)(p.default, {
      style: T.group,
      children: [(0, S.jsxs)(p.default, {
        style: T.groupHeader,
        children: [(0, S.jsx)(u.default, {
          style: T.groupDate,
          children: (0, b.formatShortDate)(e.date)
        }), (0, S.jsxs)(u.default, {
          style: T.groupTotal,
          children: [e.transactions.length, " ", 1 === e.transactions.length ? "\u043e\u043f\u0435\u0440\u0430\u0446\u0438\u044f" : "\u043e\u043f\u0435\u0440\u0430\u0446\u0438\u0438"]
        })]
      }), (0, S.jsx)(p.default, {
        style: T.listCard,
        children: e.transactions.map((t, l) => (0, S.jsxs)(p.default, {
          children: [(0, S.jsx)(y.TransactionRow, {
            transaction: t,
            onPress: () => k(t),
            onDelete: () => L(t)
          }), l < e.transactions.length - 1 ? (0, S.jsx)(p.default, {
            style: T.divider
          }) : null]
        }, t.id))
      })]
    }, e.date)), c[36] = L, c[37] = H, c[38] = k, c[39] = ae) : ae = c[39];
    c[40] !== H.length ? (ne = 0 === H.length ? (0, S.jsxs)(p.default, {
      style: T.empty,
      children: [(0, S.jsx)(p.default, {
        style: T.emptyIcon,
        children: (0, S.jsx)(l.default, {
          name: "file-search-outline",
          size: 34,
          color: x.palette.primary
        })
      }), (0, S.jsx)(u.default, {
        style: T.emptyTitle,
        children: "\u041d\u0438\u0447\u0435\u0433\u043e \u043d\u0435 \u043d\u0430\u0439\u0434\u0435\u043d\u043e"
      }), (0, S.jsx)(u.default, {
        style: T.emptyText,
        children: "\u0418\u0437\u043c\u0435\u043d\u0438\u0442\u0435 \u0437\u0430\u043f\u0440\u043e\u0441 \u0438\u043b\u0438 \u0432\u044b\u0431\u0440\u0430\u043d\u043d\u044b\u0439 \u0444\u0438\u043b\u044c\u0442\u0440"
      })]
    }) : null, c[40] = H.length, c[41] = ne) : ne = c[41];
    c[42] !== J || c[43] !== le || c[44] !== ae || c[45] !== ne || c[46] !== O ? (re = (0, S.jsx)(h.SafeAreaView, {
      edges: V,
      style: T.safeArea,
      children: (0, S.jsxs)(s.default, {
        contentContainerStyle: T.content,
        keyboardShouldPersistTaps: "handled",
        showsVerticalScrollIndicator: !1,
        children: [O, J, le, ae, ne]
      })
    }), c[42] = J, c[43] = le, c[44] = ae, c[45] = ne, c[46] = O, c[47] = re) : re = c[47];
    return re;
  };
  var t = r(d[0]),
    l = e(r(d[1])),
    a = r(d[2]),
    n = e(r(d[3])),
    o = e(r(d[4])),
    s = e(r(d[5])),
    c = e(r(d[6])),
    u = e(r(d[7])),
    f = e(r(d[8])),
    p = e(r(d[9])),
    h = r(d[10]),
    y = r(d[11]),
    x = r(d[12]),
    b = r(d[13]),
    j = r(d[14]),
    S = r(d[15]);
  function C(e) {
    const [t, l] = e;
    return {
      date: t,
      transactions: l
    };
  }
  function _(e, t) {
    return t.date.localeCompare(e.date);
  }
  function w(e) {
    const l = (0, t.c)(11),
      {
        active: a,
        label: n,
        onPress: s
      } = e,
      c = a && T.filterActive;
    let f;
    l[0] !== c ? (f = [T.filterButton, c], l[0] = c, l[1] = f) : f = l[1];
    const p = a && T.filterTextActive;
    let h, y, x;
    return l[2] !== p ? (h = [T.filterText, p], l[2] = p, l[3] = h) : h = l[3], l[4] !== n || l[5] !== h ? (y = (0, S.jsx)(u.default, {
      style: h,
      children: n
    }), l[4] = n, l[5] = h, l[6] = y) : y = l[6], l[7] !== s || l[8] !== f || l[9] !== y ? (x = (0, S.jsx)(o.default, {
      onPress: s,
      style: f,
      children: y
    }), l[7] = s, l[8] = f, l[9] = y, l[10] = x) : x = l[10], x;
  }
  const T = c.default.create({
    safeArea: {
      flex: 1,
      backgroundColor: x.palette.background
    },
    content: {
      width: '100%',
      maxWidth: 720,
      alignSelf: 'center',
      paddingHorizontal: x.spacing.lg,
      paddingTop: x.spacing.lg,
      paddingBottom: 124
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: x.spacing.xl
    },
    eyebrow: {
      color: x.palette.primary,
      fontSize: 10,
      fontWeight: '800',
      letterSpacing: 1.2
    },
    title: {
      color: x.palette.ink,
      fontSize: 30,
      fontWeight: '800',
      letterSpacing: -.8,
      marginTop: 3
    },
    addButton: {
      width: 46,
      height: 46,
      borderRadius: 17,
      backgroundColor: x.palette.primary,
      alignItems: 'center',
      justifyContent: 'center'
    },
    search: {
      minHeight: 52,
      borderRadius: x.radius.md,
      backgroundColor: x.palette.surface,
      borderWidth: 1,
      borderColor: x.palette.line,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: x.spacing.lg,
      gap: x.spacing.sm
    },
    searchInput: {
      flex: 1,
      color: x.palette.ink,
      fontSize: 14,
      paddingVertical: x.spacing.md
    },
    filters: {
      flexDirection: 'row',
      gap: x.spacing.sm,
      marginVertical: x.spacing.lg
    },
    filterButton: {
      paddingHorizontal: x.spacing.lg,
      paddingVertical: 10,
      borderRadius: x.radius.pill,
      backgroundColor: x.palette.surfaceMuted
    },
    filterActive: {
      backgroundColor: x.palette.primary
    },
    filterText: {
      color: x.palette.muted,
      fontSize: 13,
      fontWeight: '600'
    },
    filterTextActive: {
      color: x.palette.white
    },
    group: {
      marginBottom: x.spacing.xl
    },
    groupHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: x.spacing.sm,
      paddingHorizontal: 2
    },
    groupDate: {
      color: x.palette.ink,
      fontSize: 15,
      fontWeight: '700'
    },
    groupTotal: {
      color: x.palette.muted,
      fontSize: 11
    },
    listCard: {
      backgroundColor: x.palette.surface,
      borderRadius: x.radius.lg,
      paddingHorizontal: x.spacing.lg,
      borderWidth: 1,
      borderColor: x.palette.line
    },
    divider: {
      height: 1,
      backgroundColor: x.palette.line,
      marginLeft: 56
    },
    empty: {
      alignItems: 'center',
      paddingVertical: 70
    },
    emptyIcon: {
      width: 68,
      height: 68,
      borderRadius: 24,
      backgroundColor: x.palette.primarySoft,
      alignItems: 'center',
      justifyContent: 'center'
    },
    emptyTitle: {
      color: x.palette.ink,
      fontSize: 18,
      fontWeight: '700',
      marginTop: x.spacing.lg
    },
    emptyText: {
      color: x.palette.muted,
      fontSize: 13,
      marginTop: 5
    }
  });
})(globalThis, id => dependencies[id], null, null, module, exports, [892, 803, 39, 167, 299, 197, 101, 246, 309, 174, 894, 844, 784, 792, 785, 2]);
