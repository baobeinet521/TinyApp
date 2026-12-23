var bank = require('../../utils/question-bank.js');
var store = require('../../utils/progress-store.js');

Page({
    data: {
        activeTab: 'all',
        tabs: [],
        items: []
    },

    onLoad: function (options) {
        this.activeTab = options && options.subject ? options.subject : 'all';
    },

    onShow: function () {
        this.refresh();
    },

    refresh: function () {
        var progress = store.getProgress();
        var book = progress.wrongBook;
        var counts = { all: book.length, english: 0, chinese: 0, math: 0 };
        for (var i = 0; i < book.length; i++) {
            var s = book[i].subject;
            if (typeof counts[s] === 'number') {
                counts[s] += 1;
            }
        }
        var tabDefs = [
            { id: 'all', name: '全部' },
            { id: 'english', name: '英语' },
            { id: 'chinese', name: '语文' },
            { id: 'math', name: '数学' }
        ];
        var tabs = [];
        for (var t = 0; t < tabDefs.length; t++) {
            tabs.push({
                id: tabDefs[t].id,
                name: tabDefs[t].name,
                count: counts[tabDefs[t].id],
                active: tabDefs[t].id === this.activeTab
            });
        }

        var items = [];
        for (var j = 0; j < book.length; j++) {
            var row = book[j];
            if (this.activeTab !== 'all' && row.subject !== this.activeTab) {
                continue;
            }
            var subject = bank.getSubject(row.subject);
            var optionList = [];
            for (var k = 0; k < row.options.length; k++) {
                optionList.push({
                    label: ['A', 'B', 'C'][k] || String(k + 1),
                    text: row.options[k],
                    isAnswer: k === row.answer
                });
            }
            items.push({
                key: row.key,
                subject: row.subject,
                subjectName: subject ? subject.name : '综合',
                color: subject ? subject.color : '#4472ff',
                soft: subject ? subject.soft : '#eef2ff',
                level: row.level,
                q: row.q,
                explain: row.explain,
                times: row.times || 1,
                optionList: optionList
            });
        }
        this.setData({
            activeTab: this.activeTab,
            tabs: tabs,
            items: items
        });
    },

    switchTab: function (event) {
        this.activeTab = event.currentTarget.dataset.id;
        this.refresh();
    },

    handleMastered: function (event) {
        var key = event.currentTarget.dataset.key;
        var self = this;
        wx.showModal({
            title: '标记为已掌握',
            content: '移除这道错题吗？下次答错还会重新收进来。',
            confirmText: '移除',
            confirmColor: '#3b64e8',
            success: function (res) {
                if (res.confirm) {
                    store.removeWrongItem(key);
                    self.refresh();
                    wx.showToast({ title: '已掌握，真棒！', icon: 'success' });
                }
            }
        });
    },

    handlePractice: function () {
        var subject = this.activeTab === 'all' ? 'all' : this.activeTab;
        wx.navigateTo({ url: '/pages/game/game?mode=wrong&subject=' + subject });
    },

    goHome: function () {
        wx.reLaunch({ url: '/pages/index/index' });
    }
});
