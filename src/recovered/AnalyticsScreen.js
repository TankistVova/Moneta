// Recovered from the project's preserved web build on 2026-12-13.
// Screen behavior and styles are retained; native platform APIs are restored.
const dependencies = {
  892: require('react/compiler-runtime'),
  803: require('@expo/vector-icons/MaterialCommunityIcons'),
  39: require('react'),
  292: {
    __esModule: true,
    default: require('react-native').Modal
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
  954: require('react-native-svg'),
  784: require('./design'),
  792: require('./finance'),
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
  }), _e.AnalyticsScreen = function () {
    const e = (0, t.c)(97),
      {
        data: o,
        updateBudget: u
      } = (0, C.useFinance)(),
      [p, y] = (0, n.useState)(null);
    if (!o) return null;
    let b, B, M, D, v, V, A, F, H, P, N, O, $, E, q, G, U, J;
    if (e[0] !== o.budgets || e[1] !== o.transactions) {
      const t = (0, S.transactionsForMonth)(o.transactions),
        n = (0, S.summarize)(t),
        u = (0, S.categorySpending)(t);
      let p;
      D = o.budgets.map(e => ({
        ...e,
        spent: u.find(t => t.category === e.category)?.amount ?? 0
      })), e[17] !== o.transactions ? (p = e => ({
        ...e,
        ...(0, S.summarize)((0, S.transactionsForMonth)(o.transactions, e.key))
      }), e[17] = o.transactions, e[18] = p) : p = e[18];
      const C = (0, S.lastMonths)(4).map(p),
        R = Math.max(...C.flatMap(z), 1),
        G = C.at(-2)?.expense ?? 0,
        U = G > 0 ? Math.round((n.expense - G) / G * 100) : 0;
      let J, K, Q, X;
      M = x.SafeAreaView, e[19] === Symbol.for("react.memo_cache_sentinel") ? (q = ["top"], e[19] = q) : q = e[19], A = L.safeArea, B = c.default, F = L.content, H = !1, e[20] === Symbol.for("react.memo_cache_sentinel") ? (J = (0, T.jsxs)(h.default, {
        children: [(0, T.jsx)(f.default, {
          style: L.eyebrow,
          children: "\u041a\u0410\u0420\u0422\u0418\u041d\u0410 \u041c\u0415\u0421\u042f\u0426\u0410"
        }), (0, T.jsx)(f.default, {
          style: L.title,
          children: "\u0410\u043d\u0430\u043b\u0438\u0442\u0438\u043a\u0430"
        })]
      }), e[20] = J) : J = e[20], e[21] === Symbol.for("react.memo_cache_sentinel") ? (K = (0, T.jsx)(l.default, {
        name: "calendar-blank-outline",
        size: 16,
        color: j.palette.primary
      }), e[21] = K) : K = e[21], e[22] === Symbol.for("react.memo_cache_sentinel") ? (Q = (0, S.formatMonth)().split(" "), e[22] = Q) : Q = e[22], e[23] !== Q[0] ? (P = (0, T.jsxs)(h.default, {
        style: L.header,
        children: [J, (0, T.jsxs)(h.default, {
          style: L.monthBadge,
          children: [K, (0, T.jsx)(f.default, {
            style: L.monthText,
            children: Q[0]
          })]
        })]
      }), e[23] = Q[0], e[24] = P) : P = e[24], e[25] === Symbol.for("react.memo_cache_sentinel") ? (X = (0, T.jsx)(f.default, {
        style: L.metricLabel,
        children: "\u041f\u041e\u0422\u0420\u0410\u0427\u0415\u041d\u041e"
      }), e[25] = X) : X = e[25];
      const Y = U <= 0 ? L.goodBadge : L.badBadge;
      let Z;
      e[26] !== Y ? (Z = [L.deltaBadge, Y], e[26] = Y, e[27] = Z) : Z = e[27];
      const ee = U <= 0 ? "trending-down" : "trending-up",
        te = U <= 0 ? j.palette.income : j.palette.expense;
      let le;
      e[28] !== ee || e[29] !== te ? (le = (0, T.jsx)(l.default, {
        name: ee,
        size: 14,
        color: te
      }), e[28] = ee, e[29] = te, e[30] = le) : le = e[30];
      const ne = U <= 0 ? j.palette.income : j.palette.expense;
      let ae;
      e[31] !== ne ? (ae = [L.deltaText, {
        color: ne
      }], e[31] = ne, e[32] = ae) : ae = e[32];
      const oe = Math.abs(U);
      let re, ie;
      e[33] !== ae || e[34] !== oe ? (re = (0, T.jsxs)(f.default, {
        style: ae,
        children: [oe, "% \u043a \u043f\u0440\u043e\u0448\u043b\u043e\u043c\u0443"]
      }), e[33] = ae, e[34] = oe, e[35] = re) : re = e[35], e[36] !== Z || e[37] !== le || e[38] !== re ? (ie = (0, T.jsxs)(h.default, {
        style: Z,
        children: [le, re]
      }), e[36] = Z, e[37] = le, e[38] = re, e[39] = ie) : ie = e[39];
      const se = (0, T.jsxs)(h.default, {
        style: L.metricCard,
        children: [X, (0, T.jsx)(f.default, {
          style: L.metricValue,
          children: (0, S.formatMoney)(n.expense)
        }), ie]
      });
      let ce, de, ue, ge;
      e[40] === Symbol.for("react.memo_cache_sentinel") ? (ce = (0, T.jsx)(f.default, {
        style: L.metricLabel,
        children: "\u041e\u0421\u0422\u0410\u041b\u041e\u0421\u042c"
      }), e[40] = ce) : ce = e[40], e[41] === Symbol.for("react.memo_cache_sentinel") ? (de = [L.deltaBadge, L.goodBadge], ue = (0, T.jsx)(l.default, {
        name: "piggy-bank-outline",
        size: 14,
        color: j.palette.income
      }), e[41] = de, e[42] = ue) : (de = e[41], ue = e[42]), e[43] === Symbol.for("react.memo_cache_sentinel") ? (ge = (0, T.jsxs)(h.default, {
        style: de,
        children: [ue, (0, T.jsx)(f.default, {
          style: [L.deltaText, {
            color: j.palette.income
          }],
          children: "\u0414\u043e\u0441\u0442\u0443\u043f\u043d\u043e"
        })]
      }), e[43] = ge) : ge = e[43];
      const me = (0, T.jsxs)(h.default, {
        style: L.metricCard,
        children: [ce, (0, T.jsx)(f.default, {
          style: L.metricValue,
          children: (0, S.formatMoney)(n.balance)
        }), ge]
      });
      let fe, pe, he;
      e[44] !== se || e[45] !== me ? (N = (0, T.jsxs)(h.default, {
        style: L.metricsRow,
        children: [se, me]
      }), e[44] = se, e[45] = me, e[46] = N) : N = e[46], e[47] === Symbol.for("react.memo_cache_sentinel") ? (fe = (0, T.jsxs)(h.default, {
        children: [(0, T.jsx)(f.default, {
          style: L.cardTitle,
          children: "\u0414\u0438\u043d\u0430\u043c\u0438\u043a\u0430"
        }), (0, T.jsx)(f.default, {
          style: L.cardSubtitle,
          children: "\u0414\u043e\u0445\u043e\u0434\u044b \u0438 \u0440\u0430\u0441\u0445\u043e\u0434\u044b \u0437\u0430 4 \u043c\u0435\u0441\u044f\u0446\u0430"
        })]
      }), e[47] = fe) : fe = e[47], e[48] === Symbol.for("react.memo_cache_sentinel") ? (pe = (0, T.jsxs)(h.default, {
        style: L.cardHeader,
        children: [fe, (0, T.jsxs)(h.default, {
          style: L.legendInline,
          children: [(0, T.jsx)(W, {
            color: j.palette.income,
            label: "\u0414\u043e\u0445\u043e\u0434"
          }), (0, T.jsx)(W, {
            color: j.palette.expense,
            label: "\u0420\u0430\u0441\u0445\u043e\u0434"
          })]
        })]
      }), e[48] = pe) : pe = e[48], e[49] !== R ? (he = e => (0, T.jsxs)(h.default, {
        style: L.monthColumn,
        children: [(0, T.jsxs)(h.default, {
          style: L.bars,
          children: [(0, T.jsx)(h.default, {
            style: [L.bar, L.incomeBar, {
              height: Math.max(8, e.income / R * 118)
            }]
          }), (0, T.jsx)(h.default, {
            style: [L.bar, L.expenseBar, {
              height: Math.max(8, e.expense / R * 118)
            }]
          })]
        }), (0, T.jsx)(f.default, {
          style: L.axisLabel,
          children: e.label
        })]
      }, e.key), e[49] = R, e[50] = he) : he = e[50];
      const xe = C.map(he);
      let ye;
      e[51] !== xe ? (O = (0, T.jsxs)(h.default, {
        style: L.card,
        children: [pe, (0, T.jsx)(h.default, {
          style: L.barChart,
          children: xe
        })]
      }), e[51] = xe, e[52] = O) : O = e[52], e[53] === Symbol.for("react.memo_cache_sentinel") ? (ye = (0, T.jsx)(f.default, {
        style: L.cardTitle,
        children: "\u0420\u0430\u0441\u0445\u043e\u0434\u044b \u043f\u043e \u043a\u0430\u0442\u0435\u0433\u043e\u0440\u0438\u044f\u043c"
      }), e[53] = ye) : ye = e[53];
      const be = (0, T.jsxs)(h.default, {
        children: [ye, (0, T.jsxs)(f.default, {
          style: L.cardSubtitle,
          children: [u.length, " \u0430\u043a\u0442\u0438\u0432\u043d\u044b\u0445 \u043a\u0430\u0442\u0435\u0433\u043e\u0440\u0438\u0439"]
        })]
      });
      let je;
      e[54] !== be ? (je = (0, T.jsx)(h.default, {
        style: L.cardHeader,
        children: be
      }), e[54] = be, e[55] = je) : je = e[55];
      const Se = u.length ? (0, T.jsxs)(h.default, {
        style: L.donutSection,
        children: [(0, T.jsx)(I, {
          values: u.map(k),
          total: n.expense
        }), (0, T.jsx)(h.default, {
          style: L.categoryLegend,
          children: u.slice(0, 5).map((e, t) => {
            const l = (0, S.getCategory)(e.category),
              o = n.expense ? Math.round(e.amount / n.expense * 100) : 0;
            return (0, T.jsxs)(h.default, {
              style: L.categoryLine,
              children: [(0, T.jsx)(h.default, {
                style: [L.colorDot, {
                  backgroundColor: _[t % _.length]
                }]
              }), (0, T.jsx)(f.default, {
                style: L.categoryName,
                children: l.label
              }), (0, T.jsxs)(f.default, {
                style: L.categoryPercent,
                children: [o, "%"]
              })]
            }, e.category);
          })
        })]
      }) : (0, T.jsx)(f.default, {
        style: L.emptyText,
        children: "\u0414\u043e\u0431\u0430\u0432\u044c\u0442\u0435 \u0440\u0430\u0441\u0445\u043e\u0434\u044b, \u0447\u0442\u043e\u0431\u044b \u0443\u0432\u0438\u0434\u0435\u0442\u044c \u0434\u0438\u0430\u0433\u0440\u0430\u043c\u043c\u0443"
      });
      let Ce, Te, we;
      e[56] !== je || e[57] !== Se ? ($ = (0, T.jsxs)(h.default, {
        style: L.card,
        children: [je, Se]
      }), e[56] = je, e[57] = Se, e[58] = $) : $ = e[58], e[59] === Symbol.for("react.memo_cache_sentinel") ? (Ce = (0, T.jsxs)(h.default, {
        children: [(0, T.jsx)(f.default, {
          style: L.sectionTitle,
          children: "\u041c\u0435\u0441\u044f\u0447\u043d\u044b\u0435 \u043b\u0438\u043c\u0438\u0442\u044b"
        }), (0, T.jsx)(f.default, {
          style: L.sectionSubtitle,
          children: "\u041d\u0430\u0436\u043c\u0438\u0442\u0435 \u043d\u0430 \u043a\u0430\u0442\u0435\u0433\u043e\u0440\u0438\u044e, \u0447\u0442\u043e\u0431\u044b \u0438\u0437\u043c\u0435\u043d\u0438\u0442\u044c"
        })]
      }), e[59] = Ce) : Ce = e[59], e[60] === Symbol.for("react.memo_cache_sentinel") ? (Te = () => y({
        category: null
      }), e[60] = Te) : Te = e[60], e[61] === Symbol.for("react.memo_cache_sentinel") ? (E = (0, T.jsxs)(h.default, {
        style: L.sectionHeader,
        children: [Ce, (0, T.jsxs)(s.default, {
          onPress: Te,
          style: L.addBudgetButton,
          children: [(0, T.jsx)(l.default, {
            name: "plus",
            size: 17,
            color: j.palette.primary
          }), (0, T.jsx)(f.default, {
            style: L.addBudgetText,
            children: "\u0414\u043e\u0431\u0430\u0432\u0438\u0442\u044c"
          })]
        })]
      }), e[61] = E) : E = e[61], b = h.default, v = L.budgetList, e[62] === Symbol.for("react.memo_cache_sentinel") ? (we = e => {
        const t = (0, S.getCategory)(e.category),
          n = e.limit > 0 ? Math.round(e.spent / e.limit * 100) : 0,
          o = n > 100;
        return (0, T.jsxs)(s.default, {
          onPress: () => y({
            category: e.category
          }),
          style: w,
          children: [(0, T.jsx)(h.default, {
            style: [L.budgetIcon, {
              backgroundColor: t.background
            }],
            children: (0, T.jsx)(l.default, {
              name: t.icon,
              size: 22,
              color: t.color
            })
          }), (0, T.jsxs)(h.default, {
            style: L.budgetCopy,
            children: [(0, T.jsxs)(h.default, {
              style: L.budgetTop,
              children: [(0, T.jsx)(f.default, {
                style: L.budgetName,
                children: t.label
              }), (0, T.jsxs)(f.default, {
                style: [L.budgetAmount, o && L.overText],
                children: [(0, S.formatMoney)(e.spent), " ", (0, T.jsxs)(f.default, {
                  style: L.limitText,
                  children: ["\u0438\u0437 ", (0, S.formatMoney)(e.limit)]
                })]
              })]
            }), (0, T.jsx)(h.default, {
              style: L.progressTrack,
              children: (0, T.jsx)(h.default, {
                style: [L.progressFill, {
                  width: `${Math.min(n, 100)}%`,
                  backgroundColor: o ? j.palette.expense : n > 80 ? j.palette.warning : j.palette.primary
                }]
              })
            }), (0, T.jsx)(f.default, {
              style: [L.progressCaption, o && L.overText],
              children: o ? `\u041f\u0440\u0435\u0432\u044b\u0448\u0435\u043d\u0438\u0435 \u043d\u0430 ${(0, S.formatMoney)(e.spent - e.limit)}` : `\u0418\u0441\u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u043d\u043e ${n}%`
            })]
          })]
        }, e.category);
      }, e[62] = we) : we = e[62], V = D.map(we), e[0] = o.budgets, e[1] = o.transactions, e[2] = b, e[3] = B, e[4] = M, e[5] = D, e[6] = v, e[7] = V, e[8] = A, e[9] = F, e[10] = H, e[11] = P, e[12] = N, e[13] = O, e[14] = $, e[15] = E, e[16] = q;
    } else b = e[2], B = e[3], M = e[4], D = e[5], v = e[6], V = e[7], A = e[8], F = e[9], H = e[10], P = e[11], N = e[12], O = e[13], $ = e[14], E = e[15], q = e[16];
    e[63] !== D.length ? (G = 0 === D.length ? (0, T.jsxs)(h.default, {
      style: L.emptyBudget,
      children: [(0, T.jsx)(l.default, {
        name: "wallet-plus-outline",
        size: 28,
        color: j.palette.primary
      }), (0, T.jsx)(f.default, {
        style: L.emptyBudgetTitle,
        children: "\u041b\u0438\u043c\u0438\u0442\u043e\u0432 \u043f\u043e\u043a\u0430 \u043d\u0435\u0442"
      }), (0, T.jsx)(f.default, {
        style: L.emptyBudgetText,
        children: "\u0414\u043e\u0431\u0430\u0432\u044c\u0442\u0435 \u043b\u0438\u043c\u0438\u0442 \u0434\u043b\u044f \u043d\u0443\u0436\u043d\u043e\u0439 \u043a\u0430\u0442\u0435\u0433\u043e\u0440\u0438\u0438"
      })]
    }) : null, e[63] = D.length, e[64] = G) : G = e[64];
    e[65] !== b || e[66] !== v || e[67] !== V || e[68] !== G ? (U = (0, T.jsxs)(b, {
      style: v,
      children: [V, G]
    }), e[65] = b, e[66] = v, e[67] = V, e[68] = G, e[69] = U) : U = e[69];
    e[70] !== B || e[71] !== U || e[72] !== F || e[73] !== H || e[74] !== P || e[75] !== N || e[76] !== O || e[77] !== $ || e[78] !== E ? (J = (0, T.jsxs)(B, {
      contentContainerStyle: F,
      showsVerticalScrollIndicator: H,
      children: [P, N, O, $, E, U]
    }), e[70] = B, e[71] = U, e[72] = F, e[73] = H, e[74] = P, e[75] = N, e[76] = O, e[77] = $, e[78] = E, e[79] = J) : J = e[79];
    const K = null !== p,
      Q = p?.category ?? null;
    let X, Y, Z, ee, te;
    e[80] !== p?.category || e[81] !== o.budgets ? (X = o.budgets.find(e => e.category === p?.category)?.limit ?? 0, e[80] = p?.category, e[81] = o.budgets, e[82] = X) : X = e[82];
    e[83] === Symbol.for("react.memo_cache_sentinel") ? (Y = () => y(null), e[83] = Y) : Y = e[83];
    e[84] !== u ? (Z = (e, t) => {
      u(e, t), y(null);
    }, e[84] = u, e[85] = Z) : Z = e[85];
    e[86] !== K || e[87] !== Q || e[88] !== X || e[89] !== Z ? (ee = (0, T.jsx)(R, {
      visible: K,
      category: Q,
      currentLimit: X,
      onClose: Y,
      onSave: Z
    }), e[86] = K, e[87] = Q, e[88] = X, e[89] = Z, e[90] = ee) : ee = e[90];
    e[91] !== M || e[92] !== A || e[93] !== J || e[94] !== ee || e[95] !== q ? (te = (0, T.jsxs)(M, {
      edges: q,
      style: A,
      children: [J, ee]
    }), e[91] = M, e[92] = A, e[93] = J, e[94] = ee, e[95] = q, e[96] = te) : te = e[96];
    return te;
  };
  var t = r(d[0]),
    l = e(r(d[1])),
    n = r(d[2]),
    o = e(r(d[3])),
    s = e(r(d[4])),
    c = e(r(d[5])),
    u = e(r(d[6])),
    f = e(r(d[7])),
    p = e(r(d[8])),
    h = e(r(d[9])),
    x = r(d[10]),
    y = r(d[11]),
    b = e(y),
    j = r(d[12]),
    S = r(d[13]),
    C = r(d[14]),
    T = r(d[15]);
  const _ = ['#F6A144', '#3977E3', '#FF7586', '#8B72E8', '#6C86B3', '#91A5C8'];
  function w(e) {
    const {
      pressed: t
    } = e;
    return [L.budgetCard, t && L.pressed];
  }
  function k(e) {
    return e.amount;
  }
  function z(e) {
    return [e.income, e.expense];
  }
  function I(e) {
    const l = (0, t.c)(37),
      {
        values: n,
        total: o
      } = e,
      s = 2 * Math.PI * 63;
    let c, u, p, x, S, C, w, k, z, I, W, R, M, D, v, V;
    if (l[0] !== o || l[1] !== n) {
      let e;
      l[12] !== o ? (e = (e, t, l) => {
        const n = o ? e / o * s : 0,
          c = l.slice(0, t).reduce(B, 0);
        return {
          length: n,
          dashOffset: o ? -c / o * s : 0
        };
      }, l[12] = o, l[13] = e) : e = l[13];
      const t = n.slice(0, 6).map(e);
      let f;
      p = h.default, I = L.donutWrap, u = b.default, k = 144, z = 144, c = y.G, x = "-90", S = "72, 72", l[14] === Symbol.for("react.memo_cache_sentinel") ? (C = (0, T.jsx)(y.Circle, {
        cx: 72,
        cy: 72,
        r: 63,
        stroke: j.palette.surfaceMuted,
        strokeWidth: 18,
        fill: "none"
      }), l[14] = C) : C = l[14], l[15] === Symbol.for("react.memo_cache_sentinel") ? (f = (e, t) => {
        const {
          length: l,
          dashOffset: n
        } = e;
        return (0, T.jsx)(y.Circle, {
          cx: 72,
          cy: 72,
          r: 63,
          stroke: _[t % _.length],
          strokeWidth: 18,
          fill: "none",
          strokeDasharray: `${Math.max(0, l - 3)} ${s}`,
          strokeDashoffset: n,
          strokeLinecap: "round"
        }, t);
      }, l[15] = f) : f = l[15], w = t.map(f), l[0] = o, l[1] = n, l[2] = c, l[3] = u, l[4] = p, l[5] = x, l[6] = S, l[7] = C, l[8] = w, l[9] = k, l[10] = z, l[11] = I;
    } else c = l[2], u = l[3], p = l[4], x = l[5], S = l[6], C = l[7], w = l[8], k = l[9], z = l[10], I = l[11];
    return l[16] !== c || l[17] !== x || l[18] !== S || l[19] !== C || l[20] !== w ? (W = (0, T.jsxs)(c, {
      rotation: x,
      origin: S,
      children: [C, w]
    }), l[16] = c, l[17] = x, l[18] = S, l[19] = C, l[20] = w, l[21] = W) : W = l[21], l[22] !== u || l[23] !== k || l[24] !== z || l[25] !== W ? (R = (0, T.jsx)(u, {
      width: k,
      height: z,
      children: W
    }), l[22] = u, l[23] = k, l[24] = z, l[25] = W, l[26] = R) : R = l[26], l[27] === Symbol.for("react.memo_cache_sentinel") ? (M = (0, T.jsx)(f.default, {
      style: L.donutSmall,
      children: "\u0412\u0421\u0415\u0413\u041e"
    }), l[27] = M) : M = l[27], l[28] !== o ? (D = new Intl.NumberFormat("ru-RU", {
      notation: "compact",
      maximumFractionDigits: 1
    }).format(o), l[28] = o, l[29] = D) : D = l[29], l[30] !== D ? (v = (0, T.jsxs)(h.default, {
      style: L.donutLabel,
      children: [M, (0, T.jsxs)(f.default, {
        style: L.donutValue,
        children: [D, " \u20bd"]
      })]
    }), l[30] = D, l[31] = v) : v = l[31], l[32] !== p || l[33] !== v || l[34] !== I || l[35] !== R ? (V = (0, T.jsxs)(p, {
      style: I,
      children: [R, v]
    }), l[32] = p, l[33] = v, l[34] = I, l[35] = R, l[36] = V) : V = l[36], V;
  }
  function B(e, t) {
    return e + t;
  }
  function W(e) {
    const l = (0, t.c)(7),
      {
        color: n,
        label: o
      } = e;
    let s, c, u;
    return l[0] !== n ? (s = (0, T.jsx)(h.default, {
      style: [L.legendDot, {
        backgroundColor: n
      }]
    }), l[0] = n, l[1] = s) : s = l[1], l[2] !== o ? (c = (0, T.jsx)(f.default, {
      style: L.legendText,
      children: o
    }), l[2] = o, l[3] = c) : c = l[3], l[4] !== s || l[5] !== c ? (u = (0, T.jsxs)(h.default, {
      style: L.legendItem,
      children: [s, c]
    }), l[4] = s, l[5] = c, l[6] = u) : u = l[6], u;
  }
  function R(e) {
    const l = (0, t.c)(5),
      {
        visible: n,
        category: o,
        currentLimit: s,
        onClose: c,
        onSave: u
      } = e;
    if (!n) return null;
    let f;
    return l[0] !== o || l[1] !== s || l[2] !== c || l[3] !== u ? (f = (0, T.jsx)(M, {
      category: o,
      currentLimit: s,
      onClose: c,
      onSave: u
    }), l[0] = o, l[1] = s, l[2] = c, l[3] = u, l[4] = f) : f = l[4], f;
  }
  function M(e) {
    const c = (0, t.c)(54),
      {
        category: u,
        currentLimit: x,
        onClose: y,
        onSave: b
      } = e,
      [C, _] = (0, n.useState)(x ? String(x) : ""),
      [w, k] = (0, n.useState)(u ?? S.expenseCategories[0].id);
    let z;
    c[0] !== w ? (z = (0, S.getCategory)(w), c[0] = w, c[1] = z) : z = c[1];
    const I = z;
    let B;
    if (c[2] !== C) {
      let e;
      c[4] === Symbol.for("react.memo_cache_sentinel") ? (e = /\s/g, c[4] = e) : e = c[4], B = C.replace(e, ""), c[2] = C, c[3] = B;
    } else B = c[3];
    const W = Number(B),
      R = I?.background ?? j.palette.primarySoft;
    let M;
    c[5] !== R ? (M = [L.modalIcon, {
      backgroundColor: R
    }], c[5] = R, c[6] = M) : M = c[6];
    const v = I?.icon ?? "wallet-outline",
      V = I?.color ?? j.palette.primary;
    let A, F;
    c[7] !== v || c[8] !== V ? (A = (0, T.jsx)(l.default, {
      name: v,
      size: 28,
      color: V
    }), c[7] = v, c[8] = V, c[9] = A) : A = c[9], c[10] !== M || c[11] !== A ? (F = (0, T.jsx)(h.default, {
      style: M,
      children: A
    }), c[10] = M, c[11] = A, c[12] = F) : F = c[12];
    const H = I?.label;
    let P, N, O, $, E, q, G, U, J;
    c[13] !== H ? (P = (0, T.jsxs)(f.default, {
      style: L.modalTitle,
      children: ["\u041b\u0438\u043c\u0438\u0442: ", H]
    }), c[13] = H, c[14] = P) : P = c[14], c[15] === Symbol.for("react.memo_cache_sentinel") ? (N = (0, T.jsx)(f.default, {
      style: L.modalText,
      children: "\u0423\u043a\u0430\u0436\u0438\u0442\u0435 \u043c\u0430\u043a\u0441\u0438\u043c\u0430\u043b\u044c\u043d\u0443\u044e \u0441\u0443\u043c\u043c\u0443 \u0440\u0430\u0441\u0445\u043e\u0434\u043e\u0432 \u043d\u0430 \u043c\u0435\u0441\u044f\u0446"
    }), c[15] = N) : N = c[15], c[16] !== u || c[17] !== w ? (O = u ? null : (0, T.jsx)(h.default, {
      style: L.modalCategories,
      children: S.expenseCategories.slice(0, 6).map(e => {
        const t = e.id === w;
        return (0, T.jsxs)(s.default, {
          onPress: () => k(e.id),
          style: [L.modalCategory, t && L.modalCategorySelected],
          children: [(0, T.jsx)(l.default, {
            name: e.icon,
            size: 17,
            color: t ? j.palette.white : e.color
          }), (0, T.jsx)(f.default, {
            style: [L.modalCategoryText, t && L.modalCategoryTextSelected],
            children: e.label
          })]
        }, e.id);
      })
    }), c[16] = u, c[17] = w, c[18] = O) : O = c[18], c[19] === Symbol.for("react.memo_cache_sentinel") ? ($ = e => _(e.replace(/[^0-9]/g, "")), c[19] = $) : $ = c[19], c[20] !== C ? (E = (0, T.jsx)(p.default, {
      autoFocus: !0,
      keyboardType: "number-pad",
      onChangeText: $,
      style: L.limitInput,
      value: C
    }), c[20] = C, c[21] = E) : E = c[21], c[22] === Symbol.for("react.memo_cache_sentinel") ? (q = (0, T.jsx)(f.default, {
      style: L.limitCurrency,
      children: "\u20bd"
    }), c[22] = q) : q = c[22], c[23] !== E ? (G = (0, T.jsxs)(h.default, {
      style: L.limitInputRow,
      children: [E, q]
    }), c[23] = E, c[24] = G) : G = c[24], c[25] === Symbol.for("react.memo_cache_sentinel") ? (U = (0, T.jsx)(f.default, {
      style: L.cancelText,
      children: "\u041e\u0442\u043c\u0435\u043d\u0430"
    }), c[25] = U) : U = c[25], c[26] !== y ? (J = (0, T.jsx)(s.default, {
      onPress: y,
      style: L.cancelButton,
      children: U
    }), c[26] = y, c[27] = J) : J = c[27];
    const K = !W || W < 1;
    let Q;
    c[28] !== W || c[29] !== b || c[30] !== w ? (Q = () => b(w, W), c[28] = W, c[29] = b, c[30] = w, c[31] = Q) : Q = c[31];
    const X = (!W || W < 1) && L.disabled;
    let Y, Z, ee, te, le, ne, ae;
    return c[32] !== X ? (Y = [L.confirmButton, X], c[32] = X, c[33] = Y) : Y = c[33], c[34] === Symbol.for("react.memo_cache_sentinel") ? (Z = (0, T.jsx)(f.default, {
      style: L.confirmText,
      children: "\u0421\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u044c"
    }), c[34] = Z) : Z = c[34], c[35] !== K || c[36] !== Q || c[37] !== Y ? (ee = (0, T.jsx)(s.default, {
      disabled: K,
      onPress: Q,
      style: Y,
      children: Z
    }), c[35] = K, c[36] = Q, c[37] = Y, c[38] = ee) : ee = c[38], c[39] !== J || c[40] !== ee ? (te = (0, T.jsxs)(h.default, {
      style: L.modalActions,
      children: [J, ee]
    }), c[39] = J, c[40] = ee, c[41] = te) : te = c[41], c[42] !== P || c[43] !== O || c[44] !== G || c[45] !== te || c[46] !== F ? (le = (0, T.jsxs)(s.default, {
      onPress: D,
      style: L.modalCard,
      children: [F, P, N, O, G, te]
    }), c[42] = P, c[43] = O, c[44] = G, c[45] = te, c[46] = F, c[47] = le) : le = c[47], c[48] !== y || c[49] !== le ? (ne = (0, T.jsx)(s.default, {
      onPress: y,
      style: L.modalOverlay,
      children: le
    }), c[48] = y, c[49] = le, c[50] = ne) : ne = c[50], c[51] !== y || c[52] !== ne ? (ae = (0, T.jsx)(o.default, {
      animationType: "fade",
      transparent: !0,
      visible: !0,
      onRequestClose: y,
      children: ne
    }), c[51] = y, c[52] = ne, c[53] = ae) : ae = c[53], ae;
  }
  function D() {}
  const L = u.default.create({
    safeArea: {
      flex: 1,
      backgroundColor: j.palette.background
    },
    content: {
      width: '100%',
      maxWidth: 720,
      alignSelf: 'center',
      paddingHorizontal: j.spacing.lg,
      paddingTop: j.spacing.lg,
      paddingBottom: 124
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: j.spacing.xl
    },
    eyebrow: {
      color: j.palette.primary,
      fontSize: 10,
      fontWeight: '800',
      letterSpacing: 1.2
    },
    title: {
      color: j.palette.ink,
      fontSize: 30,
      fontWeight: '800',
      letterSpacing: -.8,
      marginTop: 3
    },
    monthBadge: {
      backgroundColor: j.palette.primarySoft,
      borderRadius: j.radius.pill,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      paddingHorizontal: j.spacing.md,
      paddingVertical: 9
    },
    monthText: {
      color: j.palette.primary,
      fontSize: 12,
      fontWeight: '700'
    },
    metricsRow: {
      flexDirection: 'row',
      gap: j.spacing.md
    },
    metricCard: {
      flex: 1,
      backgroundColor: j.palette.surface,
      borderRadius: j.radius.lg,
      padding: j.spacing.lg,
      borderWidth: 1,
      borderColor: j.palette.line
    },
    metricLabel: {
      color: j.palette.muted,
      fontSize: 9,
      fontWeight: '800',
      letterSpacing: 1
    },
    metricValue: {
      color: j.palette.ink,
      fontSize: 21,
      fontWeight: '800',
      letterSpacing: -.5,
      marginTop: j.spacing.sm,
      fontVariant: ['tabular-nums']
    },
    deltaBadge: {
      alignSelf: 'flex-start',
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      paddingHorizontal: 7,
      paddingVertical: 5,
      borderRadius: j.radius.pill,
      marginTop: j.spacing.md
    },
    goodBadge: {
      backgroundColor: j.palette.incomeSoft
    },
    badBadge: {
      backgroundColor: j.palette.expenseSoft
    },
    deltaText: {
      fontSize: 9,
      fontWeight: '700'
    },
    card: {
      backgroundColor: j.palette.surface,
      borderRadius: j.radius.lg,
      padding: j.spacing.lg,
      borderWidth: 1,
      borderColor: j.palette.line,
      marginTop: j.spacing.md
    },
    cardHeader: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'space-between'
    },
    cardTitle: {
      color: j.palette.ink,
      fontSize: 17,
      fontWeight: '800'
    },
    cardSubtitle: {
      color: j.palette.muted,
      fontSize: 11,
      marginTop: 3
    },
    legendInline: {
      gap: 5
    },
    legendItem: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5
    },
    legendDot: {
      width: 7,
      height: 7,
      borderRadius: 4
    },
    legendText: {
      color: j.palette.muted,
      fontSize: 9
    },
    barChart: {
      height: 162,
      flexDirection: 'row',
      alignItems: 'flex-end',
      justifyContent: 'space-around',
      paddingTop: j.spacing.xl
    },
    monthColumn: {
      flex: 1,
      alignItems: 'center'
    },
    bars: {
      height: 122,
      flexDirection: 'row',
      alignItems: 'flex-end',
      gap: 5
    },
    bar: {
      width: 12,
      borderTopLeftRadius: 5,
      borderTopRightRadius: 5
    },
    incomeBar: {
      backgroundColor: j.palette.income
    },
    expenseBar: {
      backgroundColor: '#FF7586'
    },
    axisLabel: {
      color: j.palette.muted,
      fontSize: 10,
      fontWeight: '600',
      marginTop: 7
    },
    donutSection: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: j.spacing.xl,
      gap: j.spacing.xl
    },
    donutWrap: {
      width: 144,
      height: 144,
      alignItems: 'center',
      justifyContent: 'center'
    },
    donutLabel: {
      position: 'absolute',
      alignItems: 'center'
    },
    donutSmall: {
      color: j.palette.muted,
      fontSize: 8,
      fontWeight: '800',
      letterSpacing: 1
    },
    donutValue: {
      color: j.palette.ink,
      fontSize: 15,
      fontWeight: '800',
      marginTop: 3
    },
    categoryLegend: {
      flex: 1,
      gap: 11
    },
    categoryLine: {
      flexDirection: 'row',
      alignItems: 'center'
    },
    colorDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      marginRight: j.spacing.sm
    },
    categoryName: {
      flex: 1,
      color: j.palette.ink,
      fontSize: 12,
      fontWeight: '600'
    },
    categoryPercent: {
      color: j.palette.muted,
      fontSize: 11,
      fontWeight: '700'
    },
    emptyText: {
      color: j.palette.muted,
      fontSize: 13,
      paddingVertical: j.spacing.xxl,
      textAlign: 'center'
    },
    sectionHeader: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      marginTop: j.spacing.xxl,
      marginBottom: j.spacing.md
    },
    sectionTitle: {
      color: j.palette.ink,
      fontSize: 20,
      fontWeight: '800',
      letterSpacing: -.4
    },
    sectionSubtitle: {
      color: j.palette.muted,
      fontSize: 11,
      marginTop: 3
    },
    addBudgetButton: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      backgroundColor: j.palette.primarySoft,
      borderRadius: j.radius.pill,
      paddingHorizontal: j.spacing.md,
      paddingVertical: 8
    },
    addBudgetText: {
      color: j.palette.primary,
      fontSize: 11,
      fontWeight: '700'
    },
    budgetList: {
      gap: j.spacing.sm
    },
    budgetCard: {
      backgroundColor: j.palette.surface,
      borderRadius: j.radius.lg,
      padding: j.spacing.lg,
      borderWidth: 1,
      borderColor: j.palette.line,
      flexDirection: 'row',
      gap: j.spacing.md
    },
    budgetIcon: {
      width: 44,
      height: 44,
      borderRadius: 15,
      alignItems: 'center',
      justifyContent: 'center'
    },
    budgetCopy: {
      flex: 1
    },
    budgetTop: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between'
    },
    budgetName: {
      color: j.palette.ink,
      fontSize: 14,
      fontWeight: '700'
    },
    budgetAmount: {
      color: j.palette.ink,
      fontSize: 11,
      fontWeight: '700'
    },
    limitText: {
      color: j.palette.muted,
      fontWeight: '500'
    },
    progressTrack: {
      height: 7,
      borderRadius: 4,
      backgroundColor: j.palette.surfaceMuted,
      overflow: 'hidden',
      marginTop: j.spacing.md
    },
    progressFill: {
      height: '100%',
      borderRadius: 4
    },
    progressCaption: {
      color: j.palette.muted,
      fontSize: 9,
      marginTop: 6
    },
    overText: {
      color: j.palette.expense
    },
    emptyBudget: {
      alignItems: 'center',
      backgroundColor: j.palette.surface,
      borderRadius: j.radius.lg,
      borderWidth: 1,
      borderColor: j.palette.line,
      paddingVertical: j.spacing.xl
    },
    emptyBudgetTitle: {
      color: j.palette.ink,
      fontSize: 14,
      fontWeight: '700',
      marginTop: j.spacing.sm
    },
    emptyBudgetText: {
      color: j.palette.muted,
      fontSize: 11,
      marginTop: 3
    },
    pressed: {
      opacity: .7
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(11,30,64,0.42)',
      alignItems: 'center',
      justifyContent: 'center',
      padding: j.spacing.xl
    },
    modalCard: {
      width: '100%',
      maxWidth: 420,
      backgroundColor: j.palette.surface,
      borderRadius: j.radius.xl,
      padding: j.spacing.xl,
      alignItems: 'center'
    },
    modalIcon: {
      width: 58,
      height: 58,
      borderRadius: 20,
      alignItems: 'center',
      justifyContent: 'center'
    },
    modalTitle: {
      color: j.palette.ink,
      fontSize: 20,
      fontWeight: '800',
      marginTop: j.spacing.lg
    },
    modalText: {
      color: j.palette.muted,
      fontSize: 12,
      textAlign: 'center',
      marginTop: 5
    },
    modalCategories: {
      width: '100%',
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: j.spacing.sm,
      marginTop: j.spacing.lg
    },
    modalCategory: {
      width: '31%',
      minHeight: 38,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 5,
      borderRadius: j.radius.sm,
      backgroundColor: j.palette.surfaceMuted,
      paddingHorizontal: 5
    },
    modalCategorySelected: {
      backgroundColor: j.palette.primary
    },
    modalCategoryText: {
      color: j.palette.muted,
      fontSize: 9,
      fontWeight: '600'
    },
    modalCategoryTextSelected: {
      color: j.palette.white
    },
    limitInputRow: {
      flexDirection: 'row',
      alignItems: 'center',
      borderBottomWidth: 2,
      borderColor: j.palette.primary,
      marginVertical: j.spacing.xl
    },
    limitInput: {
      color: j.palette.ink,
      fontSize: 34,
      fontWeight: '800',
      minWidth: 100,
      textAlign: 'center',
      paddingVertical: j.spacing.sm
    },
    limitCurrency: {
      color: j.palette.muted,
      fontSize: 24,
      fontWeight: '700',
      marginLeft: j.spacing.sm
    },
    modalActions: {
      flexDirection: 'row',
      gap: j.spacing.sm,
      width: '100%'
    },
    cancelButton: {
      flex: 1,
      minHeight: 50,
      borderRadius: j.radius.md,
      backgroundColor: j.palette.surfaceMuted,
      alignItems: 'center',
      justifyContent: 'center'
    },
    confirmButton: {
      flex: 1,
      minHeight: 50,
      borderRadius: j.radius.md,
      backgroundColor: j.palette.primary,
      alignItems: 'center',
      justifyContent: 'center'
    },
    cancelText: {
      color: j.palette.ink,
      fontSize: 14,
      fontWeight: '700'
    },
    confirmText: {
      color: j.palette.white,
      fontSize: 14,
      fontWeight: '700'
    },
    disabled: {
      opacity: .4
    }
  });
})(globalThis, id => dependencies[id], null, null, module, exports, [892, 803, 39, 292, 299, 197, 101, 246, 309, 174, 894, 954, 784, 792, 785, 2]);
