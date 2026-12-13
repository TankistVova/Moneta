// Recovered from the project's preserved web build on 2026-12-13.
// Screen behavior and styles are retained; native platform APIs are restored.
const dependencies = {
  892: require('react/compiler-runtime'),
  803: require('@expo/vector-icons/MaterialCommunityIcons'),
  39: require('react'),
  284: {
    __esModule: true,
    default: require('react-native').ActivityIndicator
  },
  291: {
    __esModule: true,
    default: require('react-native').KeyboardAvoidingView
  },
  292: {
    __esModule: true,
    default: require('react-native').Modal
  },
  29: {
    __esModule: true,
    default: require('react-native').Platform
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
  }), _e.TransactionModal = function (e) {
    const l = (0, t.c)(5),
      {
        visible: n,
        initialType: o,
        transaction: s,
        onClose: c,
        onSave: p
      } = e;
    if (!n) return null;
    let u;
    l[0] !== o || l[1] !== c || l[2] !== p || l[3] !== s ? (u = (0, S.jsx)(T, {
      initialType: o,
      transaction: s,
      onClose: c,
      onSave: p
    }), l[0] = o, l[1] = c, l[2] = p, l[3] = s, l[4] = u) : u = l[4];
    return u;
  };
  var t = r(d[0]),
    l = e(r(d[1])),
    n = r(d[2]),
    o = e(r(d[3])),
    s = e(r(d[4])),
    c = e(r(d[5]));
  r(d[6]);
  var p = e(r(d[7])),
    u = e(r(d[8])),
    f = e(r(d[9])),
    x = e(r(d[10])),
    h = e(r(d[11])),
    y = e(r(d[12])),
    b = r(d[13]),
    j = r(d[14]),
    C = r(d[15]),
    S = r(d[16]);
  function w() {
    const e = new Date();
    return `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, '0')}-${String(e.getDate()).padStart(2, '0')}`;
  }
  function k(e) {
    const [t, l, n] = e.split('-');
    return `${n}.${l}.${t}`;
  }
  function T({
    initialType: e,
    transaction: t,
    onClose: f,
    onSave: T
  }) {
    const B = t?.type ?? e,
      [F, I] = (0, n.useState)(B),
      [W, D] = (0, n.useState)(t ? String(t.amount) : ''),
      [H, R] = (0, n.useState)(t?.category ?? ('expense' === B ? C.expenseCategories[0].id : C.incomeCategories[0].id)),
      [L, P] = (0, n.useState)(t?.note ?? ''),
      [A, M] = (0, n.useState)(!1),
      [V, $] = (0, n.useState)(null),
      _ = t?.date ?? w(),
      E = (0, n.useMemo)(() => 'expense' === F ? C.expenseCategories : C.incomeCategories, [F]),
      N = e => {
        I(e), R('expense' === e ? C.expenseCategories[0].id : C.incomeCategories[0].id), $(null);
      },
      O = Number(W.replace(',', '.').replace(/\s/g, '')),
      q = Number.isFinite(O) && O > 0 && !A,
      G = async () => {
        if (q) {
          M(!0), $(null);
          try {
            await T({
              id: t?.id,
              type: F,
              amount: Math.round(100 * O) / 100,
              category: H,
              note: L.trim(),
              date: _
            }), f();
          } catch {
            $('\u041d\u0435 \u0443\u0434\u0430\u043b\u043e\u0441\u044c \u0441\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u044c \u043e\u043f\u0435\u0440\u0430\u0446\u0438\u044e. \u041f\u0440\u043e\u0432\u0435\u0440\u044c\u0442\u0435 \u0445\u0440\u0430\u043d\u0438\u043b\u0438\u0449\u0435 \u0438 \u043f\u043e\u0432\u0442\u043e\u0440\u0438\u0442\u0435 \u043f\u043e\u043f\u044b\u0442\u043a\u0443.'), M(!1);
          }
        }
      };
    return (0, S.jsx)(c.default, {
      animationType: "slide",
      visible: !0,
      onRequestClose: A ? void 0 : f,
      children: (0, S.jsx)(s.default, {
        style: z.root,
        behavior: void 0,
        children: (0, S.jsxs)(b.SafeAreaView, {
          edges: ['top', 'bottom'],
          style: z.safeArea,
          children: [(0, S.jsxs)(y.default, {
            style: z.header,
            children: [(0, S.jsx)(p.default, {
              accessibilityLabel: "\u0417\u0430\u043a\u0440\u044b\u0442\u044c",
              disabled: A,
              onPress: f,
              style: ({
                pressed: e
              }) => [z.backButton, e && z.pressed],
              children: (0, S.jsx)(l.default, {
                name: "arrow-left",
                size: 24,
                color: j.palette.ink
              })
            }), (0, S.jsx)(x.default, {
              style: z.title,
              children: t ? '\u0418\u0437\u043c\u0435\u043d\u0438\u0442\u044c \u043e\u043f\u0435\u0440\u0430\u0446\u0438\u044e' : '\u041d\u043e\u0432\u0430\u044f \u043e\u043f\u0435\u0440\u0430\u0446\u0438\u044f'
            }), (0, S.jsx)(y.default, {
              style: z.headerSpacer
            })]
          }), (0, S.jsxs)(u.default, {
            contentContainerStyle: z.content,
            keyboardShouldPersistTaps: "handled",
            showsVerticalScrollIndicator: !1,
            children: [(0, S.jsxs)(y.default, {
              style: z.segment,
              children: [(0, S.jsx)(v, {
                active: 'expense' === F,
                type: "expense",
                label: "\u0420\u0430\u0441\u0445\u043e\u0434",
                icon: "arrow-up-right",
                onPress: () => N('expense')
              }), (0, S.jsx)(v, {
                active: 'income' === F,
                type: "income",
                label: "\u0414\u043e\u0445\u043e\u0434",
                icon: "arrow-down-left",
                onPress: () => N('income')
              })]
            }), (0, S.jsx)(x.default, {
              style: z.fieldLabel,
              children: "\u0421\u0443\u043c\u043c\u0430"
            }), (0, S.jsxs)(y.default, {
              style: [z.field, z.amountField],
              children: [(0, S.jsx)(h.default, {
                autoFocus: !t,
                keyboardType: "decimal-pad",
                onChangeText: e => D(e.replace(/[^0-9,.]/g, '')),
                placeholder: "0",
                placeholderTextColor: "#9BA9BF",
                style: z.amountInput,
                value: W
              }), (0, S.jsx)(x.default, {
                style: z.currency,
                children: "\u20bd"
              })]
            }), (0, S.jsx)(x.default, {
              style: z.fieldLabel,
              children: "\u041a\u0430\u0442\u0435\u0433\u043e\u0440\u0438\u044f"
            }), (0, S.jsx)(y.default, {
              style: z.categories,
              children: E.map(e => {
                const t = H === e.id;
                return (0, S.jsxs)(p.default, {
                  onPress: () => R(e.id),
                  style: [z.category, t && z.categorySelected],
                  children: [(0, S.jsx)(y.default, {
                    style: [z.categoryIcon, {
                      backgroundColor: t ? 'expense' === F ? j.palette.expense : j.palette.primary : e.background
                    }],
                    children: (0, S.jsx)(l.default, {
                      name: e.icon,
                      size: 20,
                      color: t ? j.palette.white : e.color
                    })
                  }), (0, S.jsx)(x.default, {
                    numberOfLines: 1,
                    style: [z.categoryText, t && z.categoryTextSelected],
                    children: e.label
                  }), t ? (0, S.jsx)(l.default, {
                    name: "check-circle",
                    size: 17,
                    color: 'expense' === F ? j.palette.expense : j.palette.primary
                  }) : null]
                }, e.id);
              })
            }), (0, S.jsx)(x.default, {
              style: z.fieldLabel,
              children: "\u0414\u0430\u0442\u0430"
            }), (0, S.jsxs)(y.default, {
              style: z.field,
              children: [(0, S.jsx)(l.default, {
                name: "calendar-blank-outline",
                size: 20,
                color: j.palette.primary
              }), (0, S.jsx)(x.default, {
                style: z.fieldValue,
                children: k(_)
              })]
            }), (0, S.jsx)(x.default, {
              style: z.fieldLabel,
              children: "\u041a\u043e\u043c\u043c\u0435\u043d\u0442\u0430\u0440\u0438\u0439"
            }), (0, S.jsx)(y.default, {
              style: [z.field, z.noteField],
              children: (0, S.jsx)(h.default, {
                maxLength: 80,
                onChangeText: P,
                placeholder: `\u041d\u0430\u043f\u0440\u0438\u043c\u0435\u0440, ${(0, C.getCategory)(H).label.toLocaleLowerCase('ru-RU')}`,
                placeholderTextColor: "#9BA9BF",
                style: z.noteInput,
                value: L
              })
            }), V ? (0, S.jsxs)(y.default, {
              style: z.errorBox,
              children: [(0, S.jsx)(l.default, {
                name: "alert-circle-outline",
                size: 18,
                color: j.palette.expense
              }), (0, S.jsx)(x.default, {
                style: z.errorText,
                children: V
              })]
            }) : null]
          }), (0, S.jsx)(y.default, {
            style: z.footer,
            children: (0, S.jsx)(p.default, {
              disabled: !q,
              onPress: () => {
                G();
              },
              style: ({
                pressed: e
              }) => [z.saveButton, !q && z.saveDisabled, e && z.pressed],
              children: A ? (0, S.jsx)(o.default, {
                color: j.palette.white
              }) : (0, S.jsxs)(S.Fragment, {
                children: [(0, S.jsx)(l.default, {
                  name: "check",
                  size: 21,
                  color: j.palette.white
                }), (0, S.jsx)(x.default, {
                  style: z.saveText,
                  children: t ? '\u0421\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u044c \u0438\u0437\u043c\u0435\u043d\u0435\u043d\u0438\u044f' : '\u0414\u043e\u0431\u0430\u0432\u0438\u0442\u044c \u043e\u043f\u0435\u0440\u0430\u0446\u0438\u044e'
                })]
              })
            })
          })]
        })
      })
    });
  }
  function v(e) {
    const n = (0, t.c)(29),
      {
        active: o,
        type: s,
        label: c,
        icon: u,
        onPress: f
      } = e,
      h = "expense" === s ? j.palette.expense : j.palette.primary;
    let b, C, w, k;
    n[0] !== o || n[1] !== s ? (b = o && {
      backgroundColor: "expense" === s ? j.palette.expenseSoft : j.palette.primarySoft
    }, n[0] = o, n[1] = s, n[2] = b) : b = n[2], n[3] !== b ? (C = [z.typeButton, b], n[3] = b, n[4] = C) : C = n[4], n[5] !== o || n[6] !== h ? (w = o && {
      backgroundColor: h
    }, n[5] = o, n[6] = h, n[7] = w) : w = n[7], n[8] !== w ? (k = [z.typeIcon, w], n[8] = w, n[9] = k) : k = n[9];
    const T = o ? j.palette.white : j.palette.muted;
    let v, B, F, I, W, D;
    return n[10] !== u || n[11] !== T ? (v = (0, S.jsx)(l.default, {
      name: u,
      size: 17,
      color: T
    }), n[10] = u, n[11] = T, n[12] = v) : v = n[12], n[13] !== k || n[14] !== v ? (B = (0, S.jsx)(y.default, {
      style: k,
      children: v
    }), n[13] = k, n[14] = v, n[15] = B) : B = n[15], n[16] !== o || n[17] !== h ? (F = o && {
      color: h
    }, n[16] = o, n[17] = h, n[18] = F) : F = n[18], n[19] !== F ? (I = [z.typeText, F], n[19] = F, n[20] = I) : I = n[20], n[21] !== c || n[22] !== I ? (W = (0, S.jsx)(x.default, {
      style: I,
      children: c
    }), n[21] = c, n[22] = I, n[23] = W) : W = n[23], n[24] !== f || n[25] !== W || n[26] !== C || n[27] !== B ? (D = (0, S.jsxs)(p.default, {
      onPress: f,
      style: C,
      children: [B, W]
    }), n[24] = f, n[25] = W, n[26] = C, n[27] = B, n[28] = D) : D = n[28], D;
  }
  const z = f.default.create({
    root: {
      flex: 1,
      backgroundColor: j.palette.surface
    },
    safeArea: {
      flex: 1,
      backgroundColor: j.palette.surface
    },
    header: {
      minHeight: 62,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: j.spacing.lg,
      borderBottomWidth: 1,
      borderBottomColor: j.palette.line
    },
    backButton: {
      width: 42,
      height: 42,
      borderRadius: 14,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: j.palette.surfaceMuted
    },
    title: {
      flex: 1,
      color: j.palette.ink,
      fontSize: 19,
      fontWeight: '900',
      textAlign: 'center',
      letterSpacing: -.3
    },
    headerSpacer: {
      width: 42
    },
    content: {
      width: '100%',
      maxWidth: 620,
      alignSelf: 'center',
      padding: j.spacing.lg,
      paddingBottom: j.spacing.xxl
    },
    segment: {
      flexDirection: 'row',
      backgroundColor: j.palette.surfaceMuted,
      padding: 4,
      borderRadius: 15,
      marginBottom: j.spacing.xl,
      gap: 4
    },
    typeButton: {
      flex: 1,
      minHeight: 48,
      borderRadius: 12,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: j.spacing.sm
    },
    typeIcon: {
      width: 28,
      height: 28,
      borderRadius: 9,
      backgroundColor: '#E3E9F2',
      alignItems: 'center',
      justifyContent: 'center'
    },
    typeText: {
      fontSize: 14,
      color: j.palette.muted,
      fontWeight: '800'
    },
    fieldLabel: {
      color: j.palette.ink,
      fontSize: 12,
      fontWeight: '800',
      marginBottom: j.spacing.sm,
      marginTop: j.spacing.md
    },
    field: {
      minHeight: 54,
      borderRadius: 13,
      borderWidth: 1,
      borderColor: '#DCE4F0',
      backgroundColor: '#FBFCFF',
      flexDirection: 'row',
      alignItems: 'center',
      gap: j.spacing.sm,
      paddingHorizontal: j.spacing.md
    },
    amountField: {
      minHeight: 66
    },
    amountInput: {
      flex: 1,
      color: j.palette.ink,
      fontSize: 26,
      fontWeight: '900',
      paddingVertical: j.spacing.md,
      fontVariant: ['tabular-nums']
    },
    currency: {
      color: j.palette.ink,
      fontSize: 23,
      fontWeight: '800'
    },
    categories: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: j.spacing.sm
    },
    category: {
      width: '48%',
      flexGrow: 1,
      minHeight: 52,
      borderRadius: 13,
      borderWidth: 1,
      borderColor: j.palette.line,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      paddingHorizontal: 9,
      backgroundColor: j.palette.surface
    },
    categorySelected: {
      borderColor: '#B8CBEA',
      backgroundColor: '#F7FAFF'
    },
    categoryIcon: {
      width: 34,
      height: 34,
      borderRadius: 11,
      alignItems: 'center',
      justifyContent: 'center'
    },
    categoryText: {
      flex: 1,
      color: j.palette.muted,
      fontSize: 11,
      fontWeight: '700'
    },
    categoryTextSelected: {
      color: j.palette.ink,
      fontWeight: '800'
    },
    fieldValue: {
      color: j.palette.ink,
      fontSize: 14,
      fontWeight: '700'
    },
    noteField: {
      minHeight: 58
    },
    noteInput: {
      flex: 1,
      color: j.palette.ink,
      fontSize: 14,
      paddingVertical: j.spacing.md
    },
    errorBox: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: j.spacing.sm,
      backgroundColor: j.palette.expenseSoft,
      borderRadius: j.radius.md,
      padding: j.spacing.md,
      marginTop: j.spacing.lg
    },
    errorText: {
      flex: 1,
      color: j.palette.expense,
      fontSize: 11,
      lineHeight: 16
    },
    footer: {
      paddingHorizontal: j.spacing.lg,
      paddingTop: j.spacing.md,
      borderTopWidth: 1,
      borderTopColor: j.palette.line,
      backgroundColor: j.palette.surface
    },
    saveButton: {
      width: '100%',
      maxWidth: 620,
      alignSelf: 'center',
      minHeight: 56,
      borderRadius: 14,
      backgroundColor: j.palette.primary,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: j.spacing.sm
    },
    saveDisabled: {
      opacity: .38
    },
    saveText: {
      color: j.palette.white,
      fontSize: 15,
      fontWeight: '800'
    },
    pressed: {
      opacity: .78,
      transform: [{
        scale: .99
      }]
    }
  });
})(globalThis, id => dependencies[id], null, null, module, exports, [892, 803, 39, 284, 291, 292, 29, 299, 197, 101, 246, 309, 174, 894, 784, 792, 2]);
