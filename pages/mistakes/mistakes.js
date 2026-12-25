var bank = require('../../utils/question-bank.js');
var store = require('../../utils/progress-store.js');
var gradeSettings = require('../../utils/grade-settings.js');

Page({
    data: {
        activeTab: 'all',
        scopeLabel: '',
        tabs: [],
        items: []
    },

    onLoad: function (options) {
        var opts = options || {};
        var sel = gradeSettings.getSelection();
        this.grade = opts.grade === 'g1' || opts.grade === 'g2' || opts.grade === 'extra' ? opts.grade : sel.grade;
        this.phase = opts.phase === 'review' || opts.phase === 'preview' || opts.phase === 'hemiao' ? opts.phase : sel.phase;
        if (this.grade === 'g2' || this.grade === 'extra') {
            gradeSettings.setSelection(this.grade, this.phase);
        }
        store.setScope(gradeSettings.getScope(this.grade, this.phase));
        this.activeTab = opts.subject ? opts.subject : 'all';
    },

    onShow: function () {
        store.setScope(gradeSettings.getScope(this.grade, this.phase));
        this.refresh();
    },

    refresh: function () {
        var scope = store.getScope();
        var progress = store.getProgress();
        var book = [];
        for (var b = 0; b < progress.wrongBook.length; b++) {
            var row0 = progress.wrongBook[b];
            if (!row0.scope || row0.scope === scope) {
                book.push(row0);
            }
        }
        var counts = { all: book.length };
        var tabDefs = [{ id: 'all', name: '全部' }];
        var bankSubjects = bank.getBank(this.grade, this.phase).subjects;
        for (var c = 0; c < bankSubjects.length; c++) {
            counts[bankSubjects[c].id] = 0;
            tabDefs.push({ id: bankSubjects[c].id, name: bankSubjects[c].name });
        }
        for (var i = 0; i < book.length; i++) {
            var s = book[i].subject;
            if (typeof counts[s] === 'number') {
                counts[s] += 1;
            }
        }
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
            var subject = bank.getSubject(row.subject, this.grade, this.phase);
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
            scopeLabel: gradeSettings.scopeLabel(scope),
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
        wx.navigateTo({ url: '/pages/game/game?mode=wrong&subject=' + subject
            + '&grade=' + this.grade + '&phase=' + this.phase });
    },

    goHome: function () {
        wx.reLaunch({ url: '/pages/index/index' });
    }
});
