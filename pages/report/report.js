var bank = require('../../utils/question-bank.js');
var store = require('../../utils/progress-store.js');

Page({
    data: {
        totalStars: 0,
        maxStars: 54,
        accuracy: 0,
        streakDays: 0,
        maxCombo: 0,
        wrongCount: 0,
        sessions: 0,
        title: '潜力小新星',
        totalQuestions: 0,
        subjectRows: []
    },

    onShow: function () {
        this.refresh();
    },

    refresh: function () {
        var summary = store.getSummary();
        var rows = [];
        for (var i = 0; i < bank.SUBJECTS.length; i++) {
            var s = bank.SUBJECTS[i];
            var info = summary.perSubject[s.id];
            var cells = [];
            for (var j = 0; j < 6; j++) {
                var count = info.levels[j] || 0;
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
                stars: info.stars,
                percent: Math.round((info.stars / info.maxStars) * 100),
                levelCells: cells
            });
        }
        var t = summary.totalStars;
        var title = t >= 45 ? '闯关小王者 🏆'
            : (t >= 30 ? '学习小达人 🌟'
                : (t >= 15 ? '进步小能手 🌈' : '潜力小新星 ✨'));
        var questionCount = 0;
        for (var k = 0; k < bank.SUBJECTS.length; k++) {
            questionCount += bank.SUBJECTS[k].finalPool.length;
            for (var m = 0; m < bank.SUBJECTS[k].levels.length; m++) {
                questionCount += bank.SUBJECTS[k].levels[m].questions.length;
            }
        }
        this.setData({
            totalQuestions: questionCount,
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
        wx.showModal({
            title: '重置学习进度',
            content: '将清空所有星级、学习记录和错题本，此操作不可恢复，确定继续吗？',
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
