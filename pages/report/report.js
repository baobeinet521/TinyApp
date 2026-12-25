var bank = require('../../utils/question-bank.js');
var store = require('../../utils/progress-store.js');
var gradeSettings = require('../../utils/grade-settings.js');

Page({
    data: {
        scopeLabel: '',
        bankEdition: '',
        totalStars: 0,
        maxStars: 54,
        accuracy: 0,
        streakDays: 0,
        maxCombo: 0,
        wrongCount: 0,
        sessions: 0,
        title: '潜力小新星',
        totalQuestions: 0,
        bankNote: '',
        subjectRows: []
    },

    onLoad: function (options) {
        var opts = options || {};
        var sel = gradeSettings.getSelection();
        this.grade = opts.grade === 'g1' || opts.grade === 'g2' || opts.grade === 'extra' ? opts.grade : sel.grade;
        this.phase = opts.phase === 'review' || opts.phase === 'preview' || opts.phase === 'hemiao' ? opts.phase : sel.phase;
        if (this.grade === 'g2' || this.grade === 'extra') {
            gradeSettings.setSelection(this.grade, this.phase);
        }
    },

    onShow: function () {
        store.setScope(gradeSettings.getScope(this.grade, this.phase));
        this.refresh();
    },

    refresh: function () {
        var scope = store.getScope();
        var info = bank.getBank(this.grade, this.phase);
        var subjectIds = [];
        for (var s = 0; s < info.subjects.length; s++) {
            subjectIds.push(info.subjects[s].id);
        }
        var summary = store.getSummary(subjectIds);
        var rows = [];
        for (var i = 0; i < info.subjects.length; i++) {
            var s = info.subjects[i];
            var sub = summary.perSubject[s.id];
            var cells = [];
            for (var j = 0; j < 6; j++) {
                var count = sub.levels[j] || 0;
                cells.push({
                    label: j < 5 ? '第 ' + (j + 1) + ' 关' : '终极',
                    flags: [count >= 1, count >= 2, count >= 3]
                });
            }
            rows.push({
                id: s.id,
                name: s.name,
                icon: s.icon,
                color: s.color,
                soft: s.soft,
                stars: sub.stars,
                percent: Math.round((sub.stars / sub.maxStars) * 100),
                levelCells: cells
            });
        }
        var t = summary.totalStars;
        var ratio = summary.maxStars > 0 ? t / summary.maxStars : 0;
        var title = ratio >= 0.85 ? '闯关小王者 🏆'
            : (ratio >= 0.55 ? '学习小达人 🌟'
                : (ratio >= 0.25 ? '进步小能手 🌈' : '潜力小新星 ✨'));
        var scopeLabel = gradeSettings.scopeLabel(scope);
        var edition = this.grade === 'extra'
            ? '《英语禾苗》课外学习资料'
            : (this.grade === 'g2'
                ? (this.phase === 'preview'
                    ? '二年级上册牛津英语 / 部编语文 / 沪教版数学'
                    : '二年级上下册牛津英语 / 部编语文 / 沪教版数学')
                : '上海一年级牛津英语 / 沪教版语数全册');
        var bankNote = this.grade === 'extra'
            ? '📌 本模块题目依据《英语禾苗》课外学习资料（Welcome-1/2 + Unit1–7）编写，共 '
                + bank.countQuestions(this.grade, this.phase) + ' 道题，覆盖全部词汇、句型与 It is time to / for 重点语法。'
            : '📌 ' + scopeLabel + '题目依据' + edition + '常见考点编写，共 '
                + bank.countQuestions(this.grade, this.phase) + ' 道题。如学校有具体练习卷或真题，可提供后进一步定制。';
        this.setData({
            scopeLabel: scopeLabel,
            bankEdition: edition,
            bankNote: bankNote,
            totalQuestions: bank.countQuestions(this.grade, this.phase),
            totalStars: t,
            maxStars: summary.maxStars,
            accuracy: summary.accuracy,
            streakDays: summary.streakDays,
            maxCombo: summary.maxCombo,
            wrongCount: summary.wrongCount,
            sessions: summary.sessions,
            title: title,
            subjectRows: rows
        });
    },

    handleReset: function () {
        var self = this;
        var label = this.data.scopeLabel;
        wx.showModal({
            title: '重置学习进度',
            content: '将清空「' + label + '」的星级、学习记录和错题本，其他年级与阶段的进度不受影响，确定继续吗？',
            confirmText: '确定重置',
            confirmColor: '#e35d6b',
            success: function (res) {
                if (res.confirm) {
                    store.resetAll();
                    self.refresh();
                    wx.showToast({ title: '已重置', icon: 'success' });
                }
            }
        });
    }
});
