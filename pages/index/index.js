var bank = require('../../utils/question-bank.js');
var store = require('../../utils/progress-store.js');
var gradeSettings = require('../../utils/grade-settings.js');
var mediaSettings = require('../../utils/media-settings.js');
var mediaPlayer = require('../../utils/media-player.js');

Page({
    data: {
        grade: 'g1',
        phase: 'preview',
        gradeLabel: '一年级',
        phaseLabel: '🌱 预习新知',
        scopeLabel: '一年级 · 全册复习',
        heroSub: '一年级 · 全册复习 · 语数英闯关',
        sectionTitle: '选一科，开始闯关',
        bankSubtitle: '',
        bankEdition: '',
        questionCount: 0,
        totalStars: 0,
        maxStars: 54,
        streakDays: 0,
        sessions: 0,
        wrongCount: 0,
        wrongTip: '暂时没有错题',
        accuracy: 0,
        subjectCards: [],
        soundEnabled: true,
        visualEnabled: true
    },

    onShow: function () {
        var sel = gradeSettings.getSelection();
        store.setScope(gradeSettings.getScope(sel.grade, sel.phase));
        this.setData({ grade: sel.grade, phase: sel.phase });
        this.refresh();
    },

    refresh: function () {
        var sel = gradeSettings.getSelection();
        store.setScope(gradeSettings.getScope(sel.grade, sel.phase));
        var info = bank.getBank(sel.grade, sel.phase);
        var subjectIds = [];
        for (var k = 0; k < info.subjects.length; k++) {
            subjectIds.push(info.subjects[k].id);
        }
        var summary = store.getSummary(subjectIds);
        var cfg = mediaSettings.getSettings();
        var cards = [];
        for (var i = 0; i < info.subjects.length; i++) {
            var s = info.subjects[i];
            var sub = summary.perSubject[s.id];
            var unlockedCount = 0;
            for (var j = 0; j < sub.levels.length; j++) {
                if (sub.levels[j] > 0) {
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
                stars: sub.stars,
                percent: Math.round((sub.stars / sub.maxStars) * 100),
                unlockedCount: unlockedCount
            });
        }
        var edition = sel.grade === 'extra'
            ? '《英语禾苗》课外学习资料'
            : (sel.grade === 'g2'
                ? (sel.phase === 'preview'
                    ? '二年级上册牛津英语 / 部编语文 / 沪教版数学'
                    : '二年级上下册牛津英语 / 部编语文 / 沪教版数学')
                : '上海一年级牛津英语 / 沪教版语数全册');
        var scopeLabel = gradeSettings.scopeLabel(store.getScope());
        var gradeLabel = sel.grade === 'g1' ? '一年级' : (sel.grade === 'g2' ? '二年级' : '🌱 课外英语');
        var phaseLabel = sel.phase === 'review' ? '🔁 综合复习' : '🌱 预习新知';
        this.setData({
            grade: sel.grade,
            phase: sel.phase,
            gradeLabel: gradeLabel,
            phaseLabel: phaseLabel,
            scopeLabel: scopeLabel,
            heroSub: sel.grade === 'extra' ? scopeLabel + ' · 词汇句型专项' : scopeLabel + ' · 语数英闯关',
            sectionTitle: sel.grade === 'extra' ? '开始课外闯关' : '选一科，开始闯关',
            bankSubtitle: info.subtitle,
            bankEdition: edition,
            questionCount: bank.countQuestions(sel.grade, sel.phase),
            totalStars: summary.totalStars,
            maxStars: summary.maxStars,
            streakDays: summary.streakDays,
            sessions: summary.sessions,
            wrongCount: summary.wrongCount,
            wrongTip: summary.wrongCount > 0 ? '有 ' + summary.wrongCount + ' 题待复习' : '全部掌握啦',
            accuracy: summary.accuracy,
            subjectCards: cards,
            soundEnabled: cfg.sound,
            visualEnabled: cfg.visual
        });
    },

    onSoundChange: function (event) {
        var enabled = !!event.detail.value;
        mediaSettings.setSetting('sound', enabled);
        if (!enabled) {
            mediaPlayer.stop();
        }
        this.setData({ soundEnabled: enabled });
    },

    onVisualChange: function (event) {
        var enabled = !!event.detail.value;
        mediaSettings.setSetting('visual', enabled);
        this.setData({ visualEnabled: enabled });
    },

    onPreviewSound: function () {
        if (!mediaSettings.getSettings().sound) {
            wx.showToast({ title: '请先打开「音效与语音播报」', icon: 'none' });
            return;
        }
        mediaPlayer.preview();
    },

    goSubject: function (event) {
        var id = event.currentTarget.dataset.id;
        var sel = gradeSettings.getSelection();
        wx.navigateTo({
            url: '/pages/subject/subject?id=' + id + '&grade=' + sel.grade + '&phase=' + sel.phase
        });
    },

    goMistakes: function () {
        var sel = gradeSettings.getSelection();
        wx.navigateTo({ url: '/pages/mistakes/mistakes?grade=' + sel.grade + '&phase=' + sel.phase });
    },

    goReport: function () {
        var sel = gradeSettings.getSelection();
        wx.navigateTo({ url: '/pages/report/report?grade=' + sel.grade + '&phase=' + sel.phase });
    }
});
