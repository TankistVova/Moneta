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
  784: require('./design'),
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
  }), _e.MoreScreen = function () {
    const e = (0, t.c)(29),
      {
        biometricAvailable: c,
        isWebDemo: C,
        lock: _
      } = (0, h.useFinance)();
    let k, T, z, v, w, A;
    e[0] === Symbol.for("react.memo_cache_sentinel") ? (k = ["top"], e[0] = k) : k = e[0];
    e[1] === Symbol.for("react.memo_cache_sentinel") ? (T = (0, y.jsxs)(f.default, {
      style: S.header,
      children: [(0, y.jsx)(s.default, {
        style: S.eyebrow,
        children: "\u041d\u0410\u0421\u0422\u0420\u041e\u0419\u041a\u0418"
      }), (0, y.jsx)(s.default, {
        style: S.title,
        children: "\u0415\u0449\u0451"
      })]
    }), e[1] = T) : T = e[1];
    e[2] === Symbol.for("react.memo_cache_sentinel") ? (z = (0, y.jsx)(f.default, {
      style: S.profileLogo,
      children: (0, y.jsx)(s.default, {
        style: S.profileLogoText,
        children: "\u20bd"
      })
    }), e[2] = z) : z = e[2];
    e[3] === Symbol.for("react.memo_cache_sentinel") ? (v = (0, y.jsxs)(f.default, {
      style: S.profileCopy,
      children: [(0, y.jsx)(s.default, {
        style: S.profileTitle,
        children: "\u041c\u043e\u043d\u0435\u0442\u0430"
      }), (0, y.jsx)(s.default, {
        style: S.profileSubtitle,
        children: "\u041b\u0438\u0447\u043d\u044b\u0439 \u0444\u0438\u043d\u0430\u043d\u0441\u043e\u0432\u044b\u0439 \u0434\u043d\u0435\u0432\u043d\u0438\u043a"
      })]
    }), e[3] = v) : v = e[3];
    e[4] === Symbol.for("react.memo_cache_sentinel") ? (w = (0, y.jsxs)(f.default, {
      style: S.profileCard,
      children: [z, v, (0, y.jsx)(f.default, {
        style: S.localBadge,
        children: (0, y.jsx)(s.default, {
          style: S.localBadgeText,
          children: "\u041b\u041e\u041a\u0410\u041b\u042c\u041d\u041e"
        })
      })]
    }), A = (0, y.jsx)(b, {
      title: "\u0411\u0435\u0437\u043e\u043f\u0430\u0441\u043d\u043e\u0441\u0442\u044c",
      subtitle: "\u041a\u0430\u043a \u0437\u0430\u0449\u0438\u0449\u0435\u043d\u044b \u0432\u0430\u0448\u0438 \u0437\u0430\u043f\u0438\u0441\u0438"
    }), e[4] = w, e[5] = A) : (w = e[4], A = e[5]);
    const D = C ? "\u041d\u0435\u0434\u043e\u0441\u0442\u0443\u043f\u043d\u0430 \u0432 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u043d\u043e\u043c \u0434\u0435\u043c\u043e" : c ? "\u0410\u043a\u0442\u0438\u0432\u043d\u0430 \u043d\u0430 \u044d\u0442\u043e\u043c \u0443\u0441\u0442\u0440\u043e\u0439\u0441\u0442\u0432\u0435" : "\u041d\u0435 \u043d\u0430\u0441\u0442\u0440\u043e\u0435\u043d\u0430 \u0432 \u0441\u0438\u0441\u0442\u0435\u043c\u0435",
      W = c ? p.palette.income : p.palette.warning;
    let R, I, B, E, H, F, L, M, N, V, P, G, K, O, q, J;
    e[6] !== W ? (R = (0, y.jsx)(f.default, {
      style: [S.statusDot, {
        backgroundColor: W
      }]
    }), e[6] = W, e[7] = R) : R = e[7];
    e[8] !== D || e[9] !== R ? (I = (0, y.jsx)(j, {
      icon: "fingerprint",
      title: "\u0411\u0438\u043e\u043c\u0435\u0442\u0440\u0438\u0447\u0435\u0441\u043a\u0430\u044f \u0437\u0430\u0449\u0438\u0442\u0430",
      subtitle: D,
      color: p.palette.primary,
      background: p.palette.primarySoft,
      trailing: R
    }), e[8] = D, e[9] = R, e[10] = I) : I = e[10];
    e[11] === Symbol.for("react.memo_cache_sentinel") ? (B = (0, y.jsx)(f.default, {
      style: S.divider
    }), e[11] = B) : B = e[11];
    e[12] === Symbol.for("react.memo_cache_sentinel") ? (E = (0, y.jsx)(j, {
      icon: "database-lock-outline",
      title: "\u0417\u0430\u0448\u0438\u0444\u0440\u043e\u0432\u0430\u043d\u043d\u043e\u0435 \u0445\u0440\u0430\u043d\u0438\u043b\u0438\u0449\u0435",
      subtitle: "AES-256-GCM, \u043a\u043b\u044e\u0447 \u0432 Android Keystore",
      color: "#6A5E9A",
      background: "#EEE9F7",
      trailing: (0, y.jsx)(l.default, {
        name: "check-decagram",
        size: 20,
        color: p.palette.income
      })
    }), H = (0, y.jsx)(f.default, {
      style: S.divider
    }), e[12] = E, e[13] = H) : (E = e[12], H = e[13]);
    e[14] === Symbol.for("react.memo_cache_sentinel") ? (F = (0, y.jsx)(j, {
      icon: "timer-lock-outline",
      title: "\u0410\u0432\u0442\u043e\u0431\u043b\u043e\u043a\u0438\u0440\u043e\u0432\u043a\u0430",
      subtitle: "\u0427\u0435\u0440\u0435\u0437 30 \u0441\u0435\u043a\u0443\u043d\u0434 \u043f\u043e\u0441\u043b\u0435 \u0441\u0432\u043e\u0440\u0430\u0447\u0438\u0432\u0430\u043d\u0438\u044f",
      color: "#9A6D36",
      background: "#F5EBDD",
      trailing: (0, y.jsx)(s.default, {
        style: S.valueText,
        children: "30 \u0441\u0435\u043a"
      })
    }), e[14] = F) : F = e[14];
    e[15] !== I ? (L = (0, y.jsxs)(f.default, {
      style: S.settingsCard,
      children: [I, B, E, H, F]
    }), e[15] = I, e[16] = L) : L = e[16];
    e[17] === Symbol.for("react.memo_cache_sentinel") ? (M = (0, y.jsx)(f.default, {
      style: S.privacyIcon,
      children: (0, y.jsx)(l.default, {
        name: "cloud-off-outline",
        size: 22,
        color: p.palette.primary
      })
    }), e[17] = M) : M = e[17];
    e[18] === Symbol.for("react.memo_cache_sentinel") ? (N = (0, y.jsxs)(f.default, {
      style: S.privacyNote,
      children: [M, (0, y.jsxs)(f.default, {
        style: S.privacyCopy,
        children: [(0, y.jsx)(s.default, {
          style: S.privacyTitle,
          children: "\u0414\u0430\u043d\u043d\u044b\u0435 \u043d\u0435 \u043f\u043e\u043a\u0438\u0434\u0430\u044e\u0442 \u0443\u0441\u0442\u0440\u043e\u0439\u0441\u0442\u0432\u043e"
        }), (0, y.jsx)(s.default, {
          style: S.privacyText,
          children: "\u0412 \u043f\u0440\u0438\u043b\u043e\u0436\u0435\u043d\u0438\u0438 \u043d\u0435\u0442 \u0441\u0435\u0440\u0432\u0435\u0440\u0430, \u0431\u0430\u043d\u043a\u043e\u0432\u0441\u043a\u0438\u0445 \u043f\u043e\u0434\u043a\u043b\u044e\u0447\u0435\u043d\u0438\u0439 \u0438 \u0440\u0435\u043a\u043b\u0430\u043c\u043d\u044b\u0445 \u0442\u0440\u0435\u043a\u0435\u0440\u043e\u0432."
        })]
      })]
    }), V = (0, y.jsx)(b, {
      title: "\u041f\u0440\u0438\u043b\u043e\u0436\u0435\u043d\u0438\u0435",
      subtitle: "\u0418\u043d\u0444\u043e\u0440\u043c\u0430\u0446\u0438\u044f \u043e \u043f\u0440\u043e\u0435\u043a\u0442\u0435"
    }), e[18] = N, e[19] = V) : (N = e[18], V = e[19]);
    e[20] === Symbol.for("react.memo_cache_sentinel") ? (P = (0, y.jsx)(f.default, {
      style: S.settingsCard,
      children: (0, y.jsx)(j, {
        icon: "information-outline",
        title: "\u041e \u043f\u0440\u0438\u043b\u043e\u0436\u0435\u043d\u0438\u0438",
        subtitle: "\u0412\u0435\u0440\u0441\u0438\u044f 1.0.0 \xb7 \u0443\u0447\u0435\u0431\u043d\u044b\u0439 \u043f\u0440\u043e\u0435\u043a\u0442",
        color: "#66706D",
        background: "#ECEFED",
        trailing: (0, y.jsx)(s.default, {
          style: S.valueText,
          children: "React Native"
        })
      })
    }), e[20] = P) : P = e[20];
    e[21] === Symbol.for("react.memo_cache_sentinel") ? (G = (0, y.jsx)(l.default, {
      name: "lock-outline",
      size: 21,
      color: p.palette.expense
    }), K = (0, y.jsx)(s.default, {
      style: S.lockText,
      children: "\u0417\u0430\u0431\u043b\u043e\u043a\u0438\u0440\u043e\u0432\u0430\u0442\u044c \u043f\u0440\u0438\u043b\u043e\u0436\u0435\u043d\u0438\u0435"
    }), e[21] = G, e[22] = K) : (G = e[21], K = e[22]);
    e[23] !== _ ? (O = (0, y.jsxs)(o.default, {
      onPress: _,
      style: x,
      children: [G, K]
    }), e[23] = _, e[24] = O) : O = e[24];
    e[25] === Symbol.for("react.memo_cache_sentinel") ? (q = (0, y.jsx)(s.default, {
      style: S.footer,
      children: "\u041c\u041e\u041d\u0415\u0422\u0410 \xb7 \u0412\u0410\u0428\u0418 \u0414\u0410\u041d\u041d\u042b\u0415 \u041f\u041e\u0414 \u0412\u0410\u0428\u0418\u041c \u041a\u041e\u041d\u0422\u0420\u041e\u041b\u0415\u041c"
    }), e[25] = q) : q = e[25];
    e[26] !== L || e[27] !== O ? (J = (0, y.jsx)(u.SafeAreaView, {
      edges: k,
      style: S.safeArea,
      children: (0, y.jsxs)(n.default, {
        contentContainerStyle: S.content,
        showsVerticalScrollIndicator: !1,
        children: [T, w, A, L, N, V, P, O, q]
      })
    }), e[26] = L, e[27] = O, e[28] = J) : J = e[28];
    return J;
  };
  var t = r(d[0]),
    l = e(r(d[1])),
    o = e(r(d[2])),
    n = e(r(d[3])),
    c = e(r(d[4])),
    s = e(r(d[5])),
    f = e(r(d[6])),
    u = r(d[7]),
    p = r(d[8]),
    h = r(d[9]),
    y = r(d[10]);
  function x(e) {
    const {
      pressed: t
    } = e;
    return [S.lockButton, t && S.pressed];
  }
  function b(e) {
    const l = (0, t.c)(7),
      {
        title: o,
        subtitle: n
      } = e;
    let c, u, p;
    return l[0] !== o ? (c = (0, y.jsx)(s.default, {
      style: S.sectionTitle,
      children: o
    }), l[0] = o, l[1] = c) : c = l[1], l[2] !== n ? (u = (0, y.jsx)(s.default, {
      style: S.sectionSubtitle,
      children: n
    }), l[2] = n, l[3] = u) : u = l[3], l[4] !== c || l[5] !== u ? (p = (0, y.jsxs)(f.default, {
      style: S.sectionHeader,
      children: [c, u]
    }), l[4] = c, l[5] = u, l[6] = p) : p = l[6], p;
  }
  function j(e) {
    const o = (0, t.c)(19),
      {
        icon: n,
        title: c,
        subtitle: u,
        color: p,
        background: h,
        trailing: x
      } = e;
    let b, j, C, _, k, T, z;
    return o[0] !== h ? (b = [S.settingIcon, {
      backgroundColor: h
    }], o[0] = h, o[1] = b) : b = o[1], o[2] !== p || o[3] !== n ? (j = (0, y.jsx)(l.default, {
      name: n,
      size: 22,
      color: p
    }), o[2] = p, o[3] = n, o[4] = j) : j = o[4], o[5] !== b || o[6] !== j ? (C = (0, y.jsx)(f.default, {
      style: b,
      children: j
    }), o[5] = b, o[6] = j, o[7] = C) : C = o[7], o[8] !== c ? (_ = (0, y.jsx)(s.default, {
      style: S.settingTitle,
      children: c
    }), o[8] = c, o[9] = _) : _ = o[9], o[10] !== u ? (k = (0, y.jsx)(s.default, {
      style: S.settingSubtitle,
      children: u
    }), o[10] = u, o[11] = k) : k = o[11], o[12] !== _ || o[13] !== k ? (T = (0, y.jsxs)(f.default, {
      style: S.settingCopy,
      children: [_, k]
    }), o[12] = _, o[13] = k, o[14] = T) : T = o[14], o[15] !== C || o[16] !== T || o[17] !== x ? (z = (0, y.jsxs)(f.default, {
      style: S.settingRow,
      children: [C, T, x]
    }), o[15] = C, o[16] = T, o[17] = x, o[18] = z) : z = o[18], z;
  }
  const S = c.default.create({
    safeArea: {
      flex: 1,
      backgroundColor: p.palette.background
    },
    content: {
      width: '100%',
      maxWidth: 720,
      alignSelf: 'center',
      paddingHorizontal: p.spacing.lg,
      paddingTop: p.spacing.lg,
      paddingBottom: 124
    },
    header: {
      marginBottom: p.spacing.xl
    },
    eyebrow: {
      color: p.palette.primary,
      fontSize: 10,
      fontWeight: '800',
      letterSpacing: 1.2
    },
    title: {
      color: p.palette.ink,
      fontSize: 30,
      fontWeight: '800',
      letterSpacing: -.8,
      marginTop: 3
    },
    profileCard: {
      minHeight: 88,
      flexDirection: 'row',
      alignItems: 'center',
      gap: p.spacing.md,
      padding: p.spacing.lg,
      borderRadius: p.radius.lg,
      backgroundColor: p.palette.primary
    },
    profileLogo: {
      width: 52,
      height: 52,
      borderRadius: 19,
      backgroundColor: 'rgba(255,255,255,0.14)',
      alignItems: 'center',
      justifyContent: 'center'
    },
    profileLogoText: {
      color: p.palette.white,
      fontSize: 29,
      fontWeight: '800'
    },
    profileCopy: {
      flex: 1
    },
    profileTitle: {
      color: p.palette.white,
      fontSize: 20,
      fontWeight: '800'
    },
    profileSubtitle: {
      color: '#C3D5F3',
      fontSize: 11,
      marginTop: 3
    },
    localBadge: {
      paddingHorizontal: 8,
      paddingVertical: 6,
      borderRadius: p.radius.pill,
      backgroundColor: 'rgba(255,255,255,0.11)'
    },
    localBadgeText: {
      color: '#D8E5FA',
      fontSize: 8,
      fontWeight: '800',
      letterSpacing: .8
    },
    sectionHeader: {
      marginTop: p.spacing.xxl,
      marginBottom: p.spacing.md
    },
    sectionTitle: {
      color: p.palette.ink,
      fontSize: 18,
      fontWeight: '800'
    },
    sectionSubtitle: {
      color: p.palette.muted,
      fontSize: 11,
      marginTop: 3
    },
    settingsCard: {
      backgroundColor: p.palette.surface,
      borderRadius: p.radius.lg,
      paddingHorizontal: p.spacing.lg,
      borderWidth: 1,
      borderColor: p.palette.line
    },
    settingRow: {
      minHeight: 76,
      flexDirection: 'row',
      alignItems: 'center',
      gap: p.spacing.md
    },
    settingIcon: {
      width: 42,
      height: 42,
      borderRadius: 15,
      alignItems: 'center',
      justifyContent: 'center'
    },
    settingCopy: {
      flex: 1
    },
    settingTitle: {
      color: p.palette.ink,
      fontSize: 14,
      fontWeight: '700'
    },
    settingSubtitle: {
      color: p.palette.muted,
      fontSize: 10,
      lineHeight: 14,
      marginTop: 3
    },
    divider: {
      height: 1,
      backgroundColor: p.palette.line,
      marginLeft: 54
    },
    statusDot: {
      width: 10,
      height: 10,
      borderRadius: 5
    },
    valueText: {
      color: p.palette.muted,
      fontSize: 10,
      fontWeight: '600'
    },
    privacyNote: {
      flexDirection: 'row',
      gap: p.spacing.md,
      padding: p.spacing.lg,
      marginTop: p.spacing.md,
      backgroundColor: p.palette.primarySoft,
      borderRadius: p.radius.lg
    },
    privacyIcon: {
      width: 40,
      height: 40,
      borderRadius: 14,
      backgroundColor: 'rgba(255,255,255,0.7)',
      alignItems: 'center',
      justifyContent: 'center'
    },
    privacyCopy: {
      flex: 1
    },
    privacyTitle: {
      color: p.palette.primary,
      fontSize: 13,
      fontWeight: '700'
    },
    privacyText: {
      color: '#566C91',
      fontSize: 10,
      lineHeight: 15,
      marginTop: 3
    },
    lockButton: {
      minHeight: 54,
      borderRadius: p.radius.md,
      backgroundColor: p.palette.expenseSoft,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: p.spacing.sm,
      marginTop: p.spacing.xl
    },
    lockText: {
      color: p.palette.expense,
      fontSize: 14,
      fontWeight: '700'
    },
    pressed: {
      opacity: .72
    },
    footer: {
      color: '#A2A8A5',
      fontSize: 8,
      fontWeight: '700',
      letterSpacing: 1.1,
      textAlign: 'center',
      marginTop: p.spacing.xxl
    }
  });
})(globalThis, id => dependencies[id], null, null, module, exports, [892, 803, 299, 197, 101, 246, 174, 894, 784, 785, 2]);
