var bank = require('../../utils/question-bank.js');
var store = require('../../utils/progress-store.js');

Page({
    data: {
        subjectId: 'english',
        subject: {},
        levels: [],
        totalStars: 0,
        wrongCount: 0
    },

    onLoad: function (options) {
        var id = options && options.id ? options.id : 'english';
        var subject = bank.getSubject(id) || bank.SUBJECTS[0];
        wx.setNavigationBarTitle({ title: subject.name + '闯关地图' });
        this.setData({ subjectId: subject.id, subject: subject });
    },

    onShow: function () {
        this.refresh();
    },

    refresh: function () {
        var subjectId = this.data.subjectId;
        var subject = this.data.subject;
        var progress = store.getProgress();
        var stars = progress.subjects[subjectId].stars;
        var bestRate = progress.subjects[subjectId].bestRate;
        var prevSum = 0;
        for (var i = 0; i < 5; i++) {
            prevSum += stars[i];
        }
        var list = [];
        for (var j = 0; j < 6; j++) {
            var lv = bank.getLevel(subjectId, j);
            var locked = false;
            var lockTip = '';
            if (j === 0) {
                locked = false;
            } else if (j < 5) {
                locked = stars[j - 1] < 1;
                lockTip = '先完成第 ' + j + ' 关并获得 1 颗星';
            } else {
                locked = prevSum < 5;
                lockTip = '前 5 关累计满 5 颗星即可解锁';
            }
            var count = stars[j];
            list.push({
                no: j < 5 ? j + 1 : '终',
                name: lv.name,
                icon: lv.icon,
                unit: lv.unit,
                intro: lv.intro,
                locked: locked,
                lockTip: lockTip,
                starFlags: [count >= 1, count >= 2, count >= 3],
                bestRate: Math.round((bestRate[j] || 0) * 100)
            });
        }
        var wrongCount = 0;
        for (var k = 0; k < progress.wrongBook.length; k++) {
            if (progress.wrongBook[k].subject === subjectId) {
                wrongCount += 1;
            }
        }
        this.setData({
            levels: list,
            totalStars: prevSum + stars[5],
            wrongCount: wrongCount
        });
    },

    goLevel: function (event) {
        var index = Number(event.currentTarget.dataset.index);
        var item = this.data.levels[index];
        if (item.locked) {
            wx.showToast({ title: item.lockTip, icon: 'none', duration: 2200 });
            return;
        }
        wx.navigateTo({
            url: '/pages/game/game?subject=' + this.data.subjectId + '&level=' + index
        });
    },

    goMistakes: function () {
        wx.navigateTo({ url: '/pages/mistakes/mistakes?subject=' + this.data.subjectId });
    }
});
