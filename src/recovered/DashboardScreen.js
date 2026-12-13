// Recovered from the project's preserved web build on 2026-12-13.
// Screen behavior and styles are retained; native platform APIs are restored.
const dependencies = {
  892: require('react/compiler-runtime'),
  803: require('@expo/vector-icons/MaterialCommunityIcons'),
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
  }), _e.DashboardScreen = function (e) {
    const a = (0, t.c)(82),
      {
        onAdd: S,
        onEdit: k,
        onShowAll: _,
        onAnalytics: I
      } = e,
      {
        data: z
      } = (0, y.useFinance)();
    if (!z) return null;
    let F, T, D, A, R, W, v, B, H, P, q, E, L, M, V, G, O, N;
    if (a[0] !== z.transactions || a[1] !== S || a[2] !== I || a[3] !== k || a[4] !== _) {
      const e = (0, p.transactionsForMonth)(z.transactions),
        t = (0, p.summarize)(e);
      let y, x, V, G, O, N, J;
      A = [...z.transactions].sort(j).slice(0, 5), D = u.SafeAreaView, a[19] === Symbol.for("react.memo_cache_sentinel") ? (M = ["top"], a[19] = M) : M = a[19], W = C.safeArea, T = l.default, B = C.content, H = !1, a[20] === Symbol.for("react.memo_cache_sentinel") ? (y = (0, b.jsx)(s.default, {
        style: C.appName,
        children: "\u041c\u043e\u043d\u0435\u0442\u0430"
      }), a[20] = y) : y = a[20], a[21] === Symbol.for("react.memo_cache_sentinel") ? (x = (0, b.jsxs)(c.default, {
        children: [y, (0, b.jsxs)(c.default, {
          style: C.monthRow,
          children: [(0, b.jsx)(s.default, {
            style: C.month,
            children: (0, p.formatMonth)()
          }), (0, b.jsx)(n.default, {
            name: "chevron-down",
            size: 16,
            color: h.palette.muted
          })]
        })]
      }), a[21] = x) : x = a[21], a[22] === Symbol.for("react.memo_cache_sentinel") ? (V = (0, b.jsx)(c.default, {
        style: C.secureDot,
        children: (0, b.jsx)(n.default, {
          name: "shield-check",
          size: 16,
          color: h.palette.primary
        })
      }), a[22] = V) : V = a[22], a[23] === Symbol.for("react.memo_cache_sentinel") ? (P = (0, b.jsxs)(c.default, {
        style: C.header,
        children: [x, (0, b.jsxs)(c.default, {
          style: C.headerActions,
          children: [V, (0, b.jsxs)(c.default, {
            style: C.notificationButton,
            children: [(0, b.jsx)(n.default, {
              name: "bell-outline",
              size: 22,
              color: h.palette.ink
            }), (0, b.jsx)(c.default, {
              style: C.notificationDot
            })]
          })]
        })]
      }), a[23] = P) : P = a[23], a[24] === Symbol.for("react.memo_cache_sentinel") ? (G = (0, b.jsx)(c.default, {
        pointerEvents: "none",
        style: C.balanceGlowOne
      }), O = (0, b.jsx)(c.default, {
        pointerEvents: "none",
        style: C.balanceGlowTwo
      }), a[24] = G, a[25] = O) : (G = a[24], O = a[25]), a[26] === Symbol.for("react.memo_cache_sentinel") ? (N = (0, b.jsx)(s.default, {
        style: C.balanceLabel,
        children: "\u041e\u0441\u0442\u0430\u0442\u043e\u043a"
      }), a[26] = N) : N = a[26], a[27] === Symbol.for("react.memo_cache_sentinel") ? (J = (0, b.jsxs)(c.default, {
        style: C.balanceTop,
        children: [N, (0, b.jsx)(c.default, {
          style: C.privateBadge,
          children: (0, b.jsx)(n.default, {
            name: "eye-outline",
            size: 16,
            color: "#DCE8FF"
          })
        })]
      }), a[27] = J) : J = a[27];
      const K = (0, b.jsx)(s.default, {
        style: C.balance,
        children: (0, p.formatMoney)(t.balance)
      });
      let Q, U;
      a[28] === Symbol.for("react.memo_cache_sentinel") ? (Q = (0, b.jsx)(c.default, {
        style: [C.summaryIcon, C.incomeIcon],
        children: (0, b.jsx)(n.default, {
          name: "arrow-down-left",
          size: 16,
          color: "#FFFFFF"
        })
      }), a[28] = Q) : Q = a[28], a[29] === Symbol.for("react.memo_cache_sentinel") ? (U = (0, b.jsx)(s.default, {
        style: C.summaryLabel,
        children: "\u0414\u043e\u0445\u043e\u0434\u044b"
      }), a[29] = U) : U = a[29];
      const X = (0, b.jsxs)(c.default, {
        children: [U, (0, b.jsx)(s.default, {
          style: C.summaryValue,
          children: (0, p.formatMoney)(t.income)
        })]
      });
      let Y, Z, $, ee;
      a[30] !== X ? (Y = (0, b.jsxs)(c.default, {
        style: C.summaryItem,
        children: [Q, X]
      }), a[30] = X, a[31] = Y) : Y = a[31], a[32] === Symbol.for("react.memo_cache_sentinel") ? (Z = (0, b.jsx)(c.default, {
        style: C.summaryDivider
      }), a[32] = Z) : Z = a[32], a[33] === Symbol.for("react.memo_cache_sentinel") ? ($ = (0, b.jsx)(c.default, {
        style: [C.summaryIcon, C.expenseIcon],
        children: (0, b.jsx)(n.default, {
          name: "arrow-up-right",
          size: 16,
          color: "#FFFFFF"
        })
      }), a[33] = $) : $ = a[33], a[34] === Symbol.for("react.memo_cache_sentinel") ? (ee = (0, b.jsx)(s.default, {
        style: C.summaryLabel,
        children: "\u0420\u0430\u0441\u0445\u043e\u0434\u044b"
      }), a[34] = ee) : ee = a[34];
      const te = (0, p.formatMoney)(t.expense);
      let ne, oe, le, ae, re, ie, se, ce;
      a[35] !== te ? (ne = (0, b.jsxs)(c.default, {
        style: C.summaryItem,
        children: [$, (0, b.jsxs)(c.default, {
          children: [ee, (0, b.jsxs)(s.default, {
            style: C.summaryValue,
            children: ["\u2212 ", te]
          })]
        })]
      }), a[35] = te, a[36] = ne) : ne = a[36], a[37] !== Y || a[38] !== ne ? (oe = (0, b.jsxs)(c.default, {
        style: C.summaryRow,
        children: [Y, Z, ne]
      }), a[37] = Y, a[38] = ne, a[39] = oe) : oe = a[39], a[40] !== K || a[41] !== oe ? (q = (0, b.jsxs)(c.default, {
        style: C.balanceCard,
        children: [G, O, J, K, oe]
      }), a[40] = K, a[41] = oe, a[42] = q) : q = a[42], a[43] !== S ? (le = (0, b.jsx)(w, {
        icon: "plus",
        label: "\u0414\u043e\u0445\u043e\u0434",
        color: h.palette.income,
        background: h.palette.incomeSoft,
        onPress: () => S("income")
      }), a[43] = S, a[44] = le) : le = a[44], a[45] !== S ? (ae = (0, b.jsx)(w, {
        icon: "minus",
        label: "\u0420\u0430\u0441\u0445\u043e\u0434",
        color: h.palette.expense,
        background: h.palette.expenseSoft,
        onPress: () => S("expense")
      }), a[45] = S, a[46] = ae) : ae = a[46], a[47] !== _ ? (re = (0, b.jsx)(w, {
        icon: "format-list-bulleted",
        label: "\u041e\u043f\u0435\u0440\u0430\u0446\u0438\u0438",
        color: "#356DD0",
        background: "#E8F0FF",
        onPress: _
      }), a[47] = _, a[48] = re) : re = a[48], a[49] !== I ? (ie = (0, b.jsx)(w, {
        icon: "chart-donut",
        label: "\u0410\u043d\u0430\u043b\u0438\u0442\u0438\u043a\u0430",
        color: "#7659C6",
        background: "#EFEAFF",
        onPress: I
      }), a[49] = I, a[50] = ie) : ie = a[50], a[51] !== le || a[52] !== ae || a[53] !== re || a[54] !== ie ? (E = (0, b.jsxs)(c.default, {
        style: C.quickActions,
        children: [le, ae, re, ie]
      }), a[51] = le, a[52] = ae, a[53] = re, a[54] = ie, a[55] = E) : E = a[55], a[56] === Symbol.for("react.memo_cache_sentinel") ? (se = (0, b.jsxs)(c.default, {
        children: [(0, b.jsx)(s.default, {
          style: C.sectionTitle,
          children: "\u041f\u043e\u0441\u043b\u0435\u0434\u043d\u0438\u0435 \u043e\u043f\u0435\u0440\u0430\u0446\u0438\u0438"
        }), (0, b.jsx)(s.default, {
          style: C.sectionSubtitle,
          children: "\u0412\u0441\u0435 \u0438\u0437\u043c\u0435\u043d\u0435\u043d\u0438\u044f \u0441\u043e\u0445\u0440\u0430\u043d\u044f\u044e\u0442\u0441\u044f \u043d\u0430 \u0443\u0441\u0442\u0440\u043e\u0439\u0441\u0442\u0432\u0435"
        })]
      }), a[56] = se) : se = a[56], a[57] === Symbol.for("react.memo_cache_sentinel") ? (ce = (0, b.jsx)(s.default, {
        style: C.showAll,
        children: "\u0412\u0441\u0435"
      }), a[57] = ce) : ce = a[57], a[58] !== _ ? (L = (0, b.jsxs)(c.default, {
        style: C.sectionHeader,
        children: [se, (0, b.jsx)(o.default, {
          hitSlop: 10,
          onPress: _,
          children: ce
        })]
      }), a[58] = _, a[59] = L) : L = a[59], F = c.default, R = C.listCard, v = A.map((e, t) => (0, b.jsxs)(c.default, {
        children: [(0, b.jsx)(f.TransactionRow, {
          transaction: e,
          onPress: () => k(e)
        }), t < A.length - 1 ? (0, b.jsx)(c.default, {
          style: C.rowDivider
        }) : null]
      }, e.id)), a[0] = z.transactions, a[1] = S, a[2] = I, a[3] = k, a[4] = _, a[5] = F, a[6] = T, a[7] = D, a[8] = A, a[9] = R, a[10] = W, a[11] = v, a[12] = B, a[13] = H, a[14] = P, a[15] = q, a[16] = E, a[17] = L, a[18] = M;
    } else F = a[5], T = a[6], D = a[7], A = a[8], R = a[9], W = a[10], v = a[11], B = a[12], H = a[13], P = a[14], q = a[15], E = a[16], L = a[17], M = a[18];
    a[60] !== S || a[61] !== A.length ? (V = 0 === A.length ? (0, b.jsxs)(c.default, {
      style: C.empty,
      children: [(0, b.jsx)(c.default, {
        style: C.emptyIcon,
        children: (0, b.jsx)(n.default, {
          name: "receipt-text-plus-outline",
          size: 30,
          color: h.palette.primary
        })
      }), (0, b.jsx)(s.default, {
        style: C.emptyTitle,
        children: "\u041e\u043f\u0435\u0440\u0430\u0446\u0438\u0439 \u043f\u043e\u043a\u0430 \u043d\u0435\u0442"
      }), (0, b.jsx)(s.default, {
        style: C.emptyText,
        children: "\u0414\u043e\u0431\u0430\u0432\u044c\u0442\u0435 \u043f\u0435\u0440\u0432\u044b\u0439 \u0434\u043e\u0445\u043e\u0434 \u0438\u043b\u0438 \u0440\u0430\u0441\u0445\u043e\u0434"
      }), (0, b.jsxs)(o.default, {
        onPress: () => S("expense"),
        style: x,
        children: [(0, b.jsx)(n.default, {
          name: "plus",
          size: 18,
          color: h.palette.white
        }), (0, b.jsx)(s.default, {
          style: C.emptyButtonText,
          children: "\u0414\u043e\u0431\u0430\u0432\u0438\u0442\u044c \u043e\u043f\u0435\u0440\u0430\u0446\u0438\u044e"
        })]
      })]
    }) : null, a[60] = S, a[61] = A.length, a[62] = V) : V = a[62];
    a[63] !== F || a[64] !== R || a[65] !== V || a[66] !== v ? (G = (0, b.jsxs)(F, {
      style: R,
      children: [v, V]
    }), a[63] = F, a[64] = R, a[65] = V, a[66] = v, a[67] = G) : G = a[67];
    a[68] !== T || a[69] !== G || a[70] !== B || a[71] !== H || a[72] !== P || a[73] !== q || a[74] !== E || a[75] !== L ? (O = (0, b.jsxs)(T, {
      contentContainerStyle: B,
      showsVerticalScrollIndicator: H,
      children: [P, q, E, L, G]
    }), a[68] = T, a[69] = G, a[70] = B, a[71] = H, a[72] = P, a[73] = q, a[74] = E, a[75] = L, a[76] = O) : O = a[76];
    a[77] !== D || a[78] !== W || a[79] !== O || a[80] !== M ? (N = (0, b.jsx)(D, {
      edges: M,
      style: W,
      children: O
    }), a[77] = D, a[78] = W, a[79] = O, a[80] = M, a[81] = N) : N = a[81];
    return N;
  };
  var t = r(d[0]),
    n = e(r(d[1])),
    o = e(r(d[2])),
    l = e(r(d[3])),
    a = e(r(d[4])),
    s = e(r(d[5])),
    c = e(r(d[6])),
    u = r(d[7]),
    f = r(d[8]),
    h = r(d[9]),
    p = r(d[10]),
    y = r(d[11]),
    b = r(d[12]);
  function x(e) {
    const {
      pressed: t
    } = e;
    return [C.emptyButton, t && C.pressed];
  }
  function j(e, t) {
    return t.date.localeCompare(e.date);
  }
  function w(e) {
    const l = (0, t.c)(14),
      {
        icon: a,
        label: u,
        color: f,
        background: h,
        onPress: p
      } = e;
    let y, x, j, w, k;
    return l[0] !== h ? (y = [C.quickIcon, {
      backgroundColor: h
    }], l[0] = h, l[1] = y) : y = l[1], l[2] !== f || l[3] !== a ? (x = (0, b.jsx)(n.default, {
      name: a,
      size: 25,
      color: f
    }), l[2] = f, l[3] = a, l[4] = x) : x = l[4], l[5] !== y || l[6] !== x ? (j = (0, b.jsx)(c.default, {
      style: y,
      children: x
    }), l[5] = y, l[6] = x, l[7] = j) : j = l[7], l[8] !== u ? (w = (0, b.jsx)(s.default, {
      style: C.quickLabel,
      children: u
    }), l[8] = u, l[9] = w) : w = l[9], l[10] !== p || l[11] !== j || l[12] !== w ? (k = (0, b.jsxs)(o.default, {
      onPress: p,
      style: S,
      children: [j, w]
    }), l[10] = p, l[11] = j, l[12] = w, l[13] = k) : k = l[13], k;
  }
  function S(e) {
    const {
      pressed: t
    } = e;
    return [C.quickAction, t && C.pressed];
  }
  const C = a.default.create({
    safeArea: {
      flex: 1,
      backgroundColor: h.palette.background
    },
    content: {
      width: '100%',
      maxWidth: 720,
      alignSelf: 'center',
      paddingHorizontal: h.spacing.lg,
      paddingTop: h.spacing.md,
      paddingBottom: 108
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: h.spacing.lg
    },
    appName: {
      color: h.palette.ink,
      fontSize: 27,
      fontWeight: '900',
      letterSpacing: -.8
    },
    monthRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 2
    },
    month: {
      color: h.palette.muted,
      fontSize: 12,
      fontWeight: '600'
    },
    headerActions: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: h.spacing.sm
    },
    secureDot: {
      width: 36,
      height: 36,
      borderRadius: 13,
      backgroundColor: h.palette.primarySoft,
      alignItems: 'center',
      justifyContent: 'center'
    },
    notificationButton: {
      width: 42,
      height: 42,
      borderRadius: 15,
      backgroundColor: h.palette.surface,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: h.palette.line
    },
    notificationDot: {
      position: 'absolute',
      width: 7,
      height: 7,
      borderRadius: 4,
      backgroundColor: h.palette.expense,
      top: 8,
      right: 8,
      borderWidth: 1.5,
      borderColor: h.palette.white
    },
    balanceCard: {
      minHeight: 188,
      backgroundColor: h.palette.primary,
      borderRadius: 22,
      padding: h.spacing.lg,
      overflow: 'hidden',
      ...h.shadow
    },
    balanceGlowOne: {
      position: 'absolute',
      width: 190,
      height: 190,
      borderRadius: 95,
      backgroundColor: '#2366C8',
      right: -60,
      top: -90,
      opacity: .75
    },
    balanceGlowTwo: {
      position: 'absolute',
      width: 160,
      height: 160,
      borderRadius: 80,
      backgroundColor: '#0A2C6A',
      left: -80,
      bottom: -100,
      opacity: .7
    },
    balanceTop: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between'
    },
    balanceLabel: {
      color: '#C4D6F5',
      fontSize: 12,
      fontWeight: '700'
    },
    privateBadge: {
      width: 32,
      height: 32,
      borderRadius: 12,
      backgroundColor: 'rgba(255,255,255,0.12)',
      alignItems: 'center',
      justifyContent: 'center'
    },
    balance: {
      color: h.palette.white,
      fontSize: 36,
      fontWeight: '900',
      letterSpacing: -1.2,
      marginTop: h.spacing.sm,
      fontVariant: ['tabular-nums']
    },
    summaryRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: h.spacing.xl
    },
    summaryItem: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 9
    },
    summaryIcon: {
      width: 30,
      height: 30,
      borderRadius: 10,
      alignItems: 'center',
      justifyContent: 'center'
    },
    incomeIcon: {
      backgroundColor: 'rgba(31,201,145,0.78)'
    },
    expenseIcon: {
      backgroundColor: 'rgba(255,112,130,0.82)'
    },
    summaryDivider: {
      width: 1,
      height: 35,
      backgroundColor: 'rgba(255,255,255,0.16)',
      marginHorizontal: h.spacing.sm
    },
    summaryLabel: {
      color: '#BFD1EF',
      fontSize: 10
    },
    summaryValue: {
      color: h.palette.white,
      fontSize: 13,
      fontWeight: '800',
      marginTop: 2,
      fontVariant: ['tabular-nums']
    },
    quickActions: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: h.spacing.lg,
      paddingHorizontal: 2
    },
    quickAction: {
      flex: 1,
      alignItems: 'center',
      gap: 7
    },
    quickIcon: {
      width: 50,
      height: 50,
      borderRadius: 16,
      alignItems: 'center',
      justifyContent: 'center'
    },
    quickLabel: {
      color: h.palette.ink,
      fontSize: 10,
      fontWeight: '700',
      textAlign: 'center'
    },
    sectionHeader: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      marginTop: h.spacing.xxl,
      marginBottom: h.spacing.md
    },
    sectionTitle: {
      color: h.palette.ink,
      fontSize: 19,
      fontWeight: '900',
      letterSpacing: -.35
    },
    sectionSubtitle: {
      color: h.palette.muted,
      fontSize: 10,
      marginTop: 3
    },
    showAll: {
      color: h.palette.primary,
      fontSize: 13,
      fontWeight: '800'
    },
    listCard: {
      backgroundColor: h.palette.surface,
      borderRadius: h.radius.lg,
      paddingHorizontal: h.spacing.lg,
      borderWidth: 1,
      borderColor: h.palette.line
    },
    rowDivider: {
      height: 1,
      backgroundColor: h.palette.line,
      marginLeft: 56
    },
    empty: {
      minHeight: 245,
      alignItems: 'center',
      justifyContent: 'center',
      padding: h.spacing.xl
    },
    emptyIcon: {
      width: 62,
      height: 62,
      borderRadius: 21,
      backgroundColor: h.palette.primarySoft,
      alignItems: 'center',
      justifyContent: 'center'
    },
    emptyTitle: {
      color: h.palette.ink,
      fontSize: 16,
      fontWeight: '800',
      marginTop: h.spacing.md
    },
    emptyText: {
      color: h.palette.muted,
      fontSize: 11,
      marginTop: 3
    },
    emptyButton: {
      minHeight: 42,
      borderRadius: 13,
      backgroundColor: h.palette.primary,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      paddingHorizontal: h.spacing.lg,
      marginTop: h.spacing.lg
    },
    emptyButtonText: {
      color: h.palette.white,
      fontSize: 12,
      fontWeight: '800'
    },
    pressed: {
      opacity: .72,
      transform: [{
        scale: .98
      }]
    }
  });
})(globalThis, id => dependencies[id], null, null, module, exports, [892, 803, 299, 197, 101, 246, 174, 894, 844, 784, 792, 785, 2]);
