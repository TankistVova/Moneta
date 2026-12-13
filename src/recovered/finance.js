// Recovered from the project's preserved web build on 2026-12-13.
// Screen behavior and styles are retained; native platform APIs are restored.
const dependencies = {};
(function (g, r, i, _a, m, e, d) {
  "use strict";

  Object.defineProperty(e, '__esModule', {
    value: !0
  }), Object.defineProperty(e, "expenseCategories", {
    enumerable: !0,
    get: function () {
      return t;
    }
  }), Object.defineProperty(e, "incomeCategories", {
    enumerable: !0,
    get: function () {
      return n;
    }
  }), Object.defineProperty(e, "allCategories", {
    enumerable: !0,
    get: function () {
      return o;
    }
  }), e.getCategory = function (n) {
    return o.find(t => t.id === n) ?? t.at(-1);
  }, e.createEmptyData = function () {
    return {
      transactions: [],
      budgets: []
    };
  }, e.removeLegacyDemoData = function (t) {
    return t.transactions.some(t => t.id.startsWith('seed-')) ? {
      data: {
        transactions: t.transactions.filter(t => !t.id.startsWith('seed-')),
        budgets: t.budgets
      },
      changed: !0
    } : {
      data: t,
      changed: !1
    };
  }, e.monthKey = c, e.transactionsForMonth = function (t, n = c()) {
    return t.filter(t => t.date.startsWith(n));
  }, e.summarize = function (t) {
    return t.reduce((t, n) => (t[n.type] += n.amount, t.balance += 'income' === n.type ? n.amount : -n.amount, t), {
      income: 0,
      expense: 0,
      balance: 0
    });
  }, e.categorySpending = function (t) {
    const n = new Map();
    return t.filter(t => 'expense' === t.type).forEach(t => n.set(t.category, (n.get(t.category) ?? 0) + t.amount)), Array.from(n, ([t, n]) => ({
      category: t,
      amount: n
    })).sort((t, n) => n.amount - t.amount);
  }, e.formatMoney = function (t, n = !1) {
    const o = new Intl.NumberFormat('ru-RU', {
      maximumFractionDigits: 0
    }).format(Math.abs(t));
    return `${n ? t >= 0 ? '+' : '\u2212' : ''}${o} \u20bd`;
  }, e.formatMonth = function (t = new Date()) {
    const n = new Intl.DateTimeFormat('ru-RU', {
      month: 'long',
      year: 'numeric'
    }).format(t);
    return n.charAt(0).toUpperCase() + n.slice(1);
  }, e.formatShortDate = function (t) {
    const n = new Date(`${t}T12:00:00`),
      o = a(new Date()),
      c = new Date();
    c.setDate(c.getDate() - 1);
    const u = a(c);
    return t === o ? '\u0421\u0435\u0433\u043e\u0434\u043d\u044f' : t === u ? '\u0412\u0447\u0435\u0440\u0430' : new Intl.DateTimeFormat('ru-RU', {
      day: 'numeric',
      month: 'long'
    }).format(n);
  }, e.lastMonths = function (t) {
    return Array.from({
      length: t
    }, (n, o) => {
      const a = new Date();
      return a.setDate(1), a.setMonth(a.getMonth() - (t - 1 - o)), {
        key: c(a),
        label: new Intl.DateTimeFormat('ru-RU', {
          month: 'short'
        }).format(a).replace('.', '')
      };
    });
  };
  const t = [{
      id: 'products',
      label: '\u041f\u0440\u043e\u0434\u0443\u043a\u0442\u044b',
      icon: 'basket-outline',
      color: '#39765F',
      background: '#E4F1EA'
    }, {
      id: 'transport',
      label: '\u0422\u0440\u0430\u043d\u0441\u043f\u043e\u0440\u0442',
      icon: 'car-outline',
      color: '#5377A6',
      background: '#E8EEF7'
    }, {
      id: 'home',
      label: '\u0414\u043e\u043c',
      icon: 'home-outline',
      color: '#9C6E3E',
      background: '#F4EBDD'
    }, {
      id: 'cafe',
      label: '\u041a\u0430\u0444\u0435',
      icon: 'coffee-outline',
      color: '#A45D50',
      background: '#F7E6E2'
    }, {
      id: 'subscriptions',
      label: '\u041f\u043e\u0434\u043f\u0438\u0441\u043a\u0438',
      icon: 'repeat',
      color: '#775FA3',
      background: '#EEE8F7'
    }, {
      id: 'health',
      label: '\u0417\u0434\u043e\u0440\u043e\u0432\u044c\u0435',
      icon: 'heart-pulse',
      color: '#B14F68',
      background: '#F8E4EA'
    }, {
      id: 'other',
      label: '\u0414\u0440\u0443\u0433\u043e\u0435',
      icon: 'dots-horizontal',
      color: '#66706D',
      background: '#ECEFED'
    }],
    n = [{
      id: 'salary',
      label: '\u0417\u0430\u0440\u043f\u043b\u0430\u0442\u0430',
      icon: 'briefcase-outline',
      color: '#39765F',
      background: '#E4F1EA'
    }, {
      id: 'scholarship',
      label: '\u0421\u0442\u0438\u043f\u0435\u043d\u0434\u0438\u044f',
      icon: 'school-outline',
      color: '#5377A6',
      background: '#E8EEF7'
    }, {
      id: 'freelance',
      label: '\u041f\u043e\u0434\u0440\u0430\u0431\u043e\u0442\u043a\u0430',
      icon: 'laptop',
      color: '#775FA3',
      background: '#EEE8F7'
    }, {
      id: 'gift',
      label: '\u041f\u043e\u0434\u0430\u0440\u043e\u043a',
      icon: 'gift-outline',
      color: '#B14F68',
      background: '#F8E4EA'
    }],
    o = [...t, ...n];
  function a(t) {
    return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
  }
  function c(t = new Date()) {
    return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}`;
  }
})(globalThis, id => dependencies[id], null, null, module, exports, []);
