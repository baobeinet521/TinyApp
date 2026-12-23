var bank = require('../../utils/question-bank.js');
var store = require('../../utils/progress-store.js');

Page({
    data: {
        totalStars: 0,
        maxStars: 54,
        streakDays: 0,
        sessions: 0,
        wrongCount: 0,
        wrongTip: '暂时没有错题',
        accuracy: 0,
        subjectCards: []
    },

    onShow: function () {
        this.refresh();
    },

    refresh: function () {
        var summary = store.getSummary();
        var cards = [];
        for (var i = 0; i < bank.SUBJECTS.length; i++) {
            var s = bank.SUBJECTS[i];
            var info = summary.perSubject[s.id];
            var unlockedCount = 0;
            for (var j = 0; j < info.levels.length; j++) {
                if (info.levels[j] > 0) {
                    unlockedCount += 1;
                }
            }
            cards.push({
                id: s.id,
                name: s.name,
                icon: s.icon,
                tagline: s.tagline,
                color: s.color,
                soft: s.soft,
                stars: info.stars,
                percent: Math.round((info.stars / info.maxStars) * 100),
                unlockedCount: unlockedCount
            });
        }
        this.setData({
            totalStars: summary.totalStars,
            maxStars: summary.maxStars,
            streakDays: summary.streakDays,
            sessions: summary.sessions,
            wrongCount: summary.wrongCount,
            wrongTip: summary.wrongCount > 0 ? '有 ' + summary.wrongCount + ' 题待复习' : '全部掌握啦',
            accuracy: summary.accuracy,
            subjectCards: cards
        });
    },

    goSubject: function (event) {
        var id = event.currentTarget.dataset.id;
        wx.navigateTo({ url: '/pages/subject/subject?id=' + id });
    },

    goMistakes: function () {
        wx.navigateTo({ url: '/pages/mistakes/mistakes' });
    },

    goReport: function () {
        wx.navigateTo({ url: '/pages/report/report' });
    }
});
