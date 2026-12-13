// Recovered from the project's preserved web build on 2026-12-13.
// Screen behavior and styles are retained; native platform APIs are restored.
const dependencies = {
  892: require('react/compiler-runtime'),
  803: require('@expo/vector-icons/MaterialCommunityIcons'),
  284: {
    __esModule: true,
    default: require('react-native').ActivityIndicator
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
  }), _e.LockScreen = function () {
    const e = (0, t.c)(32),
      {
        unlock: s,
        lockState: y,
        authError: j,
        authReady: k,
        biometricAvailable: w,
        isWebDemo: C
      } = (0, h.useFinance)(),
      S = "unlocking" === y || !k;
    let F, T, z, R, W;
    e[0] === Symbol.for("react.memo_cache_sentinel") ? (F = (0, x.jsxs)(u.default, {
      pointerEvents: "none",
      style: b.decorations,
      children: [(0, x.jsx)(u.default, {
        style: b.topGlow
      }), (0, x.jsx)(u.default, {
        style: b.bottomGlow
      })]
    }), e[0] = F) : F = e[0];
    e[1] === Symbol.for("react.memo_cache_sentinel") ? (T = (0, x.jsxs)(u.default, {
      style: b.brandBlock,
      children: [(0, x.jsxs)(u.default, {
        style: b.logo,
        children: [(0, x.jsx)(u.default, {
          style: b.logoCoin,
          children: (0, x.jsx)(c.default, {
            style: b.logoText,
            children: "\u20bd"
          })
        }), (0, x.jsx)(u.default, {
          style: b.logoSpark
        })]
      }), (0, x.jsx)(c.default, {
        style: b.brandName,
        children: "\u041c\u043e\u043d\u0435\u0442\u0430"
      }), (0, x.jsx)(c.default, {
        style: b.tagline,
        children: "\u041b\u0438\u0447\u043d\u044b\u0435 \u0444\u0438\u043d\u0430\u043d\u0441\u044b. \u0423\u0432\u0435\u0440\u0435\u043d\u043d\u043e\u0435 \u0437\u0430\u0432\u0442\u0440\u0430."
      })]
    }), e[1] = T) : T = e[1];
    e[2] === Symbol.for("react.memo_cache_sentinel") ? (z = (0, x.jsxs)(u.default, {
      style: b.lockBadge,
      children: [(0, x.jsx)(o.default, {
        name: "lock-outline",
        size: 17,
        color: f.palette.primary
      }), (0, x.jsx)(c.default, {
        style: b.lockBadgeText,
        children: "\u0417\u0410\u0429\u0418\u0429\u0401\u041d\u041d\u042b\u0419 \u0412\u0425\u041e\u0414"
      })]
    }), R = (0, x.jsx)(c.default, {
      style: b.title,
      children: "\u0412\u0445\u043e\u0434 \u0432 \u043f\u0440\u0438\u043b\u043e\u0436\u0435\u043d\u0438\u0435"
    }), W = (0, x.jsx)(c.default, {
      style: b.subtitle,
      children: "\u041f\u043e\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u0435 \u043b\u0438\u0447\u043d\u043e\u0441\u0442\u044c, \u0447\u0442\u043e\u0431\u044b \u043e\u0442\u043a\u0440\u044b\u0442\u044c \u0444\u0438\u043d\u0430\u043d\u0441\u043e\u0432\u044b\u0439 \u0434\u043d\u0435\u0432\u043d\u0438\u043a"
    }), e[2] = z, e[3] = R, e[4] = W) : (z = e[2], R = e[3], W = e[4]);
    const _ = C ? "lock-open-outline" : "fingerprint";
    let B;
    e[5] !== _ ? (B = (0, x.jsx)(u.default, {
      style: b.fingerprintOuter,
      children: (0, x.jsx)(u.default, {
        style: b.fingerprintInner,
        children: (0, x.jsx)(o.default, {
          name: _,
          size: 54,
          color: f.palette.primary
        })
      })
    }), e[5] = _, e[6] = B) : B = e[6];
    const E = C ? "\u0411\u0435\u0437\u043e\u043f\u0430\u0441\u043d\u044b\u0439 \u043f\u0440\u043e\u0441\u043c\u043e\u0442\u0440" : "\u0412\u0445\u043e\u0434 \u043f\u043e \u043e\u0442\u043f\u0435\u0447\u0430\u0442\u043a\u0443 \u043f\u0430\u043b\u044c\u0446\u0430";
    let I;
    e[7] !== E ? (I = (0, x.jsx)(c.default, {
      style: b.biometricTitle,
      children: E
    }), e[7] = E, e[8] = I) : I = e[8];
    const D = C ? "\u0412 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 \u0431\u0438\u043e\u043c\u0435\u0442\u0440\u0438\u044f \u043d\u0435\u0434\u043e\u0441\u0442\u0443\u043f\u043d\u0430" : w ? "\u041c\u043e\u0436\u043d\u043e \u0442\u0430\u043a\u0436\u0435 \u0438\u0441\u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u044c \u043a\u043e\u0434 \u0431\u043b\u043e\u043a\u0438\u0440\u043e\u0432\u043a\u0438 \u0443\u0441\u0442\u0440\u043e\u0439\u0441\u0442\u0432\u0430" : "\u041d\u0430\u0436\u043c\u0438\u0442\u0435 \u043a\u043d\u043e\u043f\u043a\u0443, \u0447\u0442\u043e\u0431\u044b \u043f\u0440\u043e\u0432\u0435\u0440\u0438\u0442\u044c \u0431\u0438\u043e\u043c\u0435\u0442\u0440\u0438\u044e";
    let A, H, v, O, G, L, M, N;
    e[9] !== D ? (A = (0, x.jsx)(c.default, {
      style: b.biometricHint,
      children: D
    }), e[9] = D, e[10] = A) : A = e[10];
    e[11] !== j ? (H = j ? (0, x.jsxs)(u.default, {
      style: b.errorBox,
      children: [(0, x.jsx)(o.default, {
        name: "alert-circle-outline",
        size: 18,
        color: f.palette.expense
      }), (0, x.jsx)(c.default, {
        style: b.error,
        children: j
      })]
    }) : null, e[11] = j, e[12] = H) : H = e[12];
    e[13] !== S ? (v = e => {
      const {
        pressed: t
      } = e;
      return [b.unlockButton, t && b.pressed, S && b.disabled];
    }, e[13] = S, e[14] = v) : v = e[14];
    e[15] !== C || e[16] !== S ? (O = S ? (0, x.jsx)(l.default, {
      color: f.palette.white
    }) : (0, x.jsxs)(x.Fragment, {
      children: [(0, x.jsx)(o.default, {
        name: C ? "arrow-right" : "fingerprint",
        size: 24,
        color: f.palette.white
      }), (0, x.jsx)(c.default, {
        style: b.unlockText,
        children: C ? "\u041e\u0442\u043a\u0440\u044b\u0442\u044c \u041c\u043e\u043d\u0435\u0442\u0443" : "\u0412\u043e\u0439\u0442\u0438 \u0432 \u041c\u043e\u043d\u0435\u0442\u0443"
      })]
    }), e[15] = C, e[16] = S, e[17] = O) : O = e[17];
    e[18] !== S || e[19] !== v || e[20] !== O || e[21] !== s ? (G = (0, x.jsx)(n.default, {
      accessibilityRole: "button",
      disabled: S,
      onPress: s,
      style: v,
      children: O
    }), e[18] = S, e[19] = v, e[20] = O, e[21] = s, e[22] = G) : G = e[22];
    e[23] !== A || e[24] !== H || e[25] !== G || e[26] !== B || e[27] !== I ? (L = (0, x.jsxs)(u.default, {
      style: b.loginCard,
      children: [z, R, W, B, I, A, H, G]
    }), e[23] = A, e[24] = H, e[25] = G, e[26] = B, e[27] = I, e[28] = L) : L = e[28];
    e[29] === Symbol.for("react.memo_cache_sentinel") ? (M = (0, x.jsxs)(u.default, {
      style: b.securityLine,
      children: [(0, x.jsx)(o.default, {
        name: "shield-check",
        size: 17,
        color: f.palette.primary
      }), (0, x.jsx)(c.default, {
        style: b.securityText,
        children: "\u0414\u0430\u043d\u043d\u044b\u0435 \u0437\u0430\u0448\u0438\u0444\u0440\u043e\u0432\u0430\u043d\u044b \u0438 \u0445\u0440\u0430\u043d\u044f\u0442\u0441\u044f \u043d\u0430 \u0443\u0441\u0442\u0440\u043e\u0439\u0441\u0442\u0432\u0435"
      })]
    }), e[29] = M) : M = e[29];
    e[30] !== L ? (N = (0, x.jsxs)(p.SafeAreaView, {
      style: b.safeArea,
      children: [F, (0, x.jsxs)(u.default, {
        style: b.content,
        children: [T, L, M]
      })]
    }), e[30] = L, e[31] = N) : N = e[31];
    return N;
  };
  var t = r(d[0]),
    o = e(r(d[1])),
    l = e(r(d[2])),
    n = e(r(d[3])),
    s = e(r(d[4])),
    c = e(r(d[5])),
    u = e(r(d[6])),
    p = r(d[7]),
    f = r(d[8]),
    h = r(d[9]),
    x = r(d[10]);
  const b = s.default.create({
    safeArea: {
      flex: 1,
      backgroundColor: f.palette.background,
      overflow: 'hidden'
    },
    decorations: {
      position: 'absolute',
      inset: 0,
      overflow: 'hidden'
    },
    topGlow: {
      position: 'absolute',
      width: 280,
      height: 280,
      borderRadius: 140,
      backgroundColor: '#E1EBFF',
      right: -120,
      top: -100,
      opacity: .85
    },
    bottomGlow: {
      position: 'absolute',
      width: 330,
      height: 230,
      borderRadius: 150,
      backgroundColor: '#D5E4FF',
      left: -130,
      bottom: -130,
      transform: [{
        rotate: '-12deg'
      }],
      opacity: .9
    },
    content: {
      flex: 1,
      width: '100%',
      maxWidth: 480,
      alignSelf: 'center',
      paddingHorizontal: f.spacing.xl,
      paddingTop: f.spacing.xl,
      paddingBottom: f.spacing.lg,
      justifyContent: 'space-between'
    },
    brandBlock: {
      alignItems: 'center'
    },
    logo: {
      width: 88,
      height: 88,
      borderRadius: 26,
      backgroundColor: '#DCE8FF',
      alignItems: 'center',
      justifyContent: 'center',
      ...f.shadow
    },
    logoCoin: {
      width: 58,
      height: 58,
      borderRadius: 20,
      backgroundColor: f.palette.primary,
      alignItems: 'center',
      justifyContent: 'center',
      transform: [{
        rotate: '-7deg'
      }]
    },
    logoText: {
      color: f.palette.white,
      fontSize: 34,
      fontWeight: '900'
    },
    logoSpark: {
      position: 'absolute',
      width: 13,
      height: 13,
      borderRadius: 7,
      backgroundColor: '#4A83E7',
      right: 12,
      top: 12,
      borderWidth: 3,
      borderColor: '#DCE8FF'
    },
    brandName: {
      color: f.palette.ink,
      fontSize: 34,
      fontWeight: '900',
      letterSpacing: -1,
      marginTop: f.spacing.md
    },
    tagline: {
      color: f.palette.muted,
      fontSize: 13,
      fontWeight: '600',
      marginTop: 3
    },
    loginCard: {
      backgroundColor: 'rgba(255,255,255,0.94)',
      borderRadius: f.radius.xl,
      padding: f.spacing.xl,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: '#E7EDF7',
      ...f.shadow
    },
    lockBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      backgroundColor: f.palette.primarySoft,
      borderRadius: f.radius.pill,
      paddingHorizontal: 11,
      paddingVertical: 7
    },
    lockBadgeText: {
      color: f.palette.primary,
      fontSize: 9,
      fontWeight: '900',
      letterSpacing: 1.1
    },
    title: {
      color: f.palette.ink,
      fontSize: 24,
      fontWeight: '900',
      letterSpacing: -.5,
      textAlign: 'center',
      marginTop: f.spacing.lg
    },
    subtitle: {
      color: f.palette.muted,
      fontSize: 12,
      lineHeight: 18,
      textAlign: 'center',
      maxWidth: 290,
      marginTop: 5
    },
    fingerprintOuter: {
      width: 112,
      height: 112,
      borderRadius: 56,
      backgroundColor: '#EDF3FF',
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: f.spacing.xl
    },
    fingerprintInner: {
      width: 86,
      height: 86,
      borderRadius: 43,
      backgroundColor: '#FFFFFF',
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: '#D8E5FA'
    },
    biometricTitle: {
      color: f.palette.ink,
      fontSize: 14,
      fontWeight: '800',
      marginTop: f.spacing.md
    },
    biometricHint: {
      color: f.palette.muted,
      fontSize: 10,
      lineHeight: 15,
      textAlign: 'center',
      marginTop: 3
    },
    errorBox: {
      width: '100%',
      flexDirection: 'row',
      alignItems: 'center',
      gap: f.spacing.sm,
      backgroundColor: f.palette.expenseSoft,
      borderRadius: f.radius.md,
      padding: f.spacing.md,
      marginTop: f.spacing.lg
    },
    error: {
      flex: 1,
      color: f.palette.expense,
      fontSize: 11,
      lineHeight: 16
    },
    unlockButton: {
      width: '100%',
      minHeight: 54,
      borderRadius: 15,
      backgroundColor: f.palette.primary,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: f.spacing.sm,
      marginTop: f.spacing.xl,
      shadowColor: f.palette.primary,
      shadowOffset: {
        width: 0,
        height: 8
      },
      shadowOpacity: .2,
      shadowRadius: 16,
      elevation: 4
    },
    unlockText: {
      color: f.palette.white,
      fontSize: 15,
      fontWeight: '800'
    },
    securityLine: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 7,
      paddingTop: f.spacing.lg
    },
    securityText: {
      color: f.palette.muted,
      fontSize: 10,
      fontWeight: '600'
    },
    pressed: {
      opacity: .86,
      transform: [{
        scale: .99
      }]
    },
    disabled: {
      opacity: .5
    }
  });
})(globalThis, id => dependencies[id], null, null, module, exports, [892, 803, 284, 299, 101, 246, 174, 894, 784, 785, 2]);
