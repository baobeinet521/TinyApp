var bank = require('../../utils/question-bank.js');
var store = require('../../utils/progress-store.js');
var gradeSettings = require('../../utils/grade-settings.js');
var mediaSettings = require('../../utils/media-settings.js');
var mediaPlayer = require('../../utils/media-player.js');

var PRAISE_GOOD = [
    '太棒了！答对啦 ✨',
    '答对啦！Keep going!',
    '厉害！Good job!',
    '完美！Wonderful!',
    '真棒！Well done!'
];
var PRAISE_RETRY = [
    '差一点点，再想想！You can do it!',
    '没关系，换个选项试试！',
    '别急，仔细读一读题目～'
];
var CHEERS_HIGH = ['太厉害了！你是闯关小王者 🏆', '满分表现，为你点赞！🌟'];
var CHEERS_MID = ['闯关成功！你的努力看得见 👏', '做得不错，继续加油！🌈'];
var CHEERS_LOW = ['闯关完成！多读一遍解析，下次更棒 💪', '每一步都算数，再来一次会更熟练 ✨'];

function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = a[i];
        a[i] = a[j];
        a[j] = t;
    }
    return a;
}

function pick(list) {
    return list[Math.floor(Math.random() * list.length)];
}

function buildConfetti() {
    var colors = ['#ff7a8a', '#ffc857', '#4ecdc4', '#7c8cff', '#ff9f68', '#5bd6a0'];
    var pieces = [];
    for (var i = 0; i < 14; i++) {
        pieces.push({
            id: 'c' + i,
            left: (4 + (i * 6.7) % 92).toFixed(1) + '%',
            color: colors[i % colors.length],
            delay: ((i % 7) * 0.12).toFixed(2) + 's',
            duration: (1.7 + (i % 4) * 0.24).toFixed(2) + 's',
            size: (10 + (i % 3) * 4) + 'rpx',
            dir: i % 2 === 0 ? 'cw' : 'ccw'
        });
    }
    return pieces;
}

Page({
    data: {
        mode: 'level',
        subjectId: 'english',
        grade: 'g1',
        phase: 'preview',
        scopeLabel: '',
        levelIndex: 0,
        levelName: '',
        levelIcon: '🎯',
        subjectColor: '#4472ff',
        subjectSoft: '#eef2ff',
        questions: [],
        qIndex: 0,
        total: 0,
        currentQ: '',
        passage: '',
        choices: [],
        tries: 0,
        maxTries: 1,
        answered: false,
        feedback: null,
        combo: 0,
        score: 0,
        firstTryCorrect: 0,
        progressPercent: 0,
        isLast: false,
        hasTimer: false,
        timeLeft: 60,
        showResult: false,
        result: null,
        soundEnabled: true,
        visualEnabled: true,
        stageOutcome: '',
        stageKey: 0,
        confetti: buildConfetti()
    },

    timerId: null,
    stageTimer: null,
    wrongItems: [],
    finished: false,

    onLoad: function (options) {
        var opts = options || {};
        var cfg = mediaSettings.getSettings();
        var sel = gradeSettings.getSelection();
        var grade = opts.grade === 'g1' || opts.grade === 'g2' || opts.grade === 'extra' ? opts.grade : sel.grade;
        var phase = opts.phase === 'review' || opts.phase === 'preview' || opts.phase === 'hemiao' ? opts.phase : sel.phase;
        if (grade === 'g2' || grade === 'extra') {
            gradeSettings.setSelection(grade, phase);
        }
        store.setScope(gradeSettings.getScope(grade, phase));
        var scopeLabel = gradeSettings.scopeLabel(store.getScope());
        var subjectId = opts.subject || 'english';
        var subject = bank.getSubject(subjectId, grade, phase) || bank.getBank(grade, phase).subjects[0];
        var mode = opts.mode === 'wrong' ? 'wrong' : 'level';
        var levelIndex = mode === 'level' ? Number(opts.level || 0) : -1;
        var level = null;
        var questions = [];
        var levelName = '错题重练';
        var levelIcon = '📝';

        if (mode === 'level') {
            level = bank.getLevel(subject.id, levelIndex, grade, phase);
            if (!level) {
                level = bank.getLevel(subject.id, 0);
                levelIndex = 0;
            }
            levelName = level.name;
            levelIcon = level.icon;
            var list = level.questions;
            for (var i = 0; i < list.length; i++) {
                questions.push({
                    q: list[i].q,
                    options: list[i].options,
                    answer: list[i].answer,
                    explain: list[i].explain,
                    passage: level.passage,
                    subject: subject.id,
                    level: levelName,
                    levelIndex: levelIndex
                });
            }
            wx.setNavigationBarTitle({ title: scopeLabel + ' · ' + subject.name + ' · ' + levelName });
        } else {
            var progress = store.getProgress();
            var book = progress.wrongBook;
            var filterSubject = opts.subject && opts.subject !== 'all' ? opts.subject : '';
            for (var j = 0; j < book.length; j++) {
                if (filterSubject && book[j].subject !== filterSubject) {
                    continue;
                }
                questions.push({
                    q: book[j].q,
                    options: book[j].options,
                    answer: book[j].answer,
                    explain: book[j].explain,
                    passage: '',
                    subject: book[j].subject,
                    level: book[j].level,
                    levelIndex: -1
                });
            }
            wx.setNavigationBarTitle({ title: scopeLabel + ' · 错题重练' });
        }

        if (questions.length === 0) {
            this.setData({
                showResult: true,
                soundEnabled: cfg.sound,
                visualEnabled: cfg.visual,
                result: { empty: true, outcome: 'empty', title: '错题本空空的', cheer: '没有需要重练的题目，先去闯关吧！' }
            });
            return;
        }

        var hasTimer = mode === 'level' && levelIndex === 5;
        this.wrongItems = [];
        this.finished = false;
        this.allQuestions = questions;
        this.setData({
            mode: mode,
            subjectId: subject.id,
            grade: grade,
            phase: phase,
            scopeLabel: scopeLabel,
            levelIndex: levelIndex,
            levelName: levelName,
            levelIcon: levelIcon,
            subjectColor: subject.color,
            subjectSoft: subject.soft,
            questions: questions,
            total: questions.length,
            hasTimer: hasTimer,
            timeLeft: 60,
            qIndex: 0,
            combo: 0,
            score: 0,
            firstTryCorrect: 0,
            showResult: false,
            stageOutcome: '',
            soundEnabled: cfg.sound,
            visualEnabled: cfg.visual
        }, function () {
            this.prepareCurrent();
            if (hasTimer) {
                this.startTimer();
            }
        });
    },

    prepareCurrent: function () {
        var q = this.allQuestions[this.data.qIndex];
        var order = shuffle([0, 1, 2]);
        var newAnswer = 0;
        var choices = [];
        for (var i = 0; i < order.length; i++) {
            var oldIndex = order[i];
            if (oldIndex === q.answer) {
                newAnswer = i;
            }
            choices.push({
                label: ['A', 'B', 'C'][i],
                text: q.options[oldIndex],
                state: ''
            });
        }
        this.currentAnswer = newAnswer;
        this.setData({
            currentQ: q.q,
            passage: q.passage || '',
            choices: choices,
            tries: 0,
            answered: false,
            feedback: null,
            progressPercent: Math.round((this.data.qIndex / this.data.total) * 100),
            isLast: this.data.qIndex === this.data.total - 1
        });
    },

    handlePick: function (event) {
        if (this.data.answered || this.finished) {
            return;
        }
        var index = Number(event.currentTarget.dataset.index);
        if (this.data.choices[index].state === 'wrong') {
            return;
        }
        var q = this.allQuestions[this.data.qIndex];
        var choices = this.data.choices.slice();
        var combo = this.data.combo;
        var firstTryCorrect = this.data.firstTryCorrect;
        var score = this.data.score;
        var feedback = null;
        var answered = false;

        if (index === this.currentAnswer) {
            if (this.data.tries === 0) {
                firstTryCorrect += 1;
                combo += 1;
            } else {
                combo = 0;
            }
            score += 10 + (combo >= 3 ? 5 : 0);
            choices[index].state = 'correct';
            answered = true;
            feedback = {
                type: 'good',
                title: pick(PRAISE_GOOD) + (combo >= 3 ? ' 连击 ×' + combo + '！' : ''),
                explain: q.explain
            };
        } else {
            combo = 0;
            choices[index].state = 'wrong';
            var tries = this.data.tries + 1;
            if (tries < this.data.maxTries) {
                feedback = {
                    type: 'retry',
                    title: pick(PRAISE_RETRY),
                    explain: ''
                };
            } else {
                choices[this.currentAnswer].state = 'correct';
                answered = true;
                feedback = {
                    type: 'bad',
                    title: '正确答案是 ' + choices[this.currentAnswer].label + '. ' + choices[this.currentAnswer].text,
                    explain: q.explain
                };
                var wrongItem = {
                    scope: store.getScope(),
                    subject: q.subject,
                    level: q.level,
                    q: q.q,
                    options: q.options,
                    answer: q.answer,
                    explain: q.explain
                };
                // 答错立刻收录，中途退出或切页也不会丢失
                store.addWrongItemToBook(wrongItem);
                this.wrongItems.push(wrongItem);
            }
        }

        this.setData({
            choices: choices,
            tries: answered ? this.data.tries : this.data.tries + 1,
            answered: answered,
            combo: combo,
            score: score,
            firstTryCorrect: firstTryCorrect,
            feedback: feedback
        });
        if (feedback.type === 'good') {
            mediaPlayer.playPick('correct');
        } else if (feedback.type === 'bad') {
            mediaPlayer.playPick('wrong');
        }
    },

    handleNext: function () {
        if (this.data.qIndex + 1 >= this.data.total) {
            this.finish();
            return;
        }
        this.setData({ qIndex: this.data.qIndex + 1 }, function () {
            this.prepareCurrent();
        });
    },

    startTimer: function () {
        var self = this;
        this.timerId = setInterval(function () {
            if (self.finished) {
                self.stopTimer();
                return;
            }
            var left = self.data.timeLeft - 1;
            if (left <= 0) {
                self.setData({ timeLeft: 0 });
                self.stopTimer();
                self.finish();
            } else {
                self.setData({ timeLeft: left });
            }
        }, 1000);
    },

    stopTimer: function () {
        if (this.timerId) {
            clearInterval(this.timerId);
            this.timerId = null;
        }
    },

    finish: function () {
        if (this.finished) {
            return;
        }
        this.finished = true;
        this.stopTimer();
        var total = this.data.total;
        var firstRate = total > 0 ? this.data.firstTryCorrect / total : 0;
        var stars = 0;
        if (this.data.mode === 'wrong') {
            stars = firstRate >= 0.999 ? 3 : (firstRate >= 0.8 ? 2 : (firstRate >= 0.6 ? 1 : 0));
        } else if (this.data.levelIndex === 5) {
            stars = firstRate >= 0.85 ? 3 : (firstRate >= 0.6 ? 2 : (firstRate >= 0.4 ? 1 : 0));
        } else {
            stars = firstRate >= 0.999 ? 3 : (firstRate >= 0.8 ? 2 : (firstRate >= 0.6 ? 1 : 0));
        }

        var cheerList = stars >= 3 ? CHEERS_HIGH : (stars >= 2 ? CHEERS_MID : CHEERS_LOW);
        var title = stars >= 3 ? '太厉害了，满星通关！' : (stars >= 1 ? '闯关成功！' : '完成挑战啦！');
        var outcome = stars >= 1 ? 'success' : 'fail';
        var payload = {
            stars: stars,
            firstTryRate: firstRate,
            answered: total,
            correct: this.data.firstTryCorrect,
            maxCombo: this.data.combo
        };
        if (this.data.mode === 'level') {
            store.recordLevelResult(this.data.subjectId, this.data.levelIndex, payload);
        } else {
            store.recordPracticeResult(payload);
        }

        var self = this;
        var latest = mediaSettings.getSettings();
        // 在点击事件的同步调用栈中触发音频，避免异步回调被播放策略拦截
        mediaPlayer.playResult(outcome);
        this.setData({
            showResult: true,
            soundEnabled: latest.sound,
            visualEnabled: latest.visual,
            result: {
                empty: false,
                outcome: outcome,
                title: title,
                cheer: pick(cheerList),
                stars: stars,
                starFlags: [stars >= 1, stars >= 2, stars >= 3],
                firstRate: Math.round(firstRate * 100),
                correct: this.data.firstTryCorrect,
                total: total,
                combo: this.data.combo,
                score: this.data.score,
                wrongAdded: this.wrongItems.length,
                isFinal: this.data.levelIndex === 5,
                isWrongMode: this.data.mode === 'wrong',
                hasNextLevel: this.data.mode === 'level' && this.data.levelIndex < 5
            }
        }, function () {
            self.setData({
                stageOutcome: latest.visual ? outcome : '',
                stageKey: Date.now()
            });
            if (self.stageTimer) {
                clearTimeout(self.stageTimer);
                self.stageTimer = null;
            }
            if (latest.visual) {
                self.stageTimer = setTimeout(function () {
                    self.setData({ stageOutcome: '' });
                    self.stageTimer = null;
                }, 3200);
            }
        });
    },

    toggleSound: function () {
        var next = !this.data.soundEnabled;
        mediaSettings.setSetting('sound', next);
        if (!next) {
            mediaPlayer.stop();
        }
        this.setData({ soundEnabled: next });
    },

    handleReplay: function () {
        if (this.data.mode === 'wrong') {
            wx.navigateBack();
            return;
        }
        var scopeParam = '&grade=' + this.data.grade + '&phase=' + this.data.phase;
        wx.redirectTo({
            url: '/pages/game/game?subject=' + this.data.subjectId + '&level=' + this.data.levelIndex + scopeParam
        });
    },

    handleNextLevel: function () {
        if (!this.data.result || !this.data.result.hasNextLevel) {
            wx.navigateBack();
            return;
        }
        var next = this.data.levelIndex + 1;
        var scopeParam = '&grade=' + this.data.grade + '&phase=' + this.data.phase;
        wx.redirectTo({
            url: '/pages/game/game?subject=' + this.data.subjectId + '&level=' + next + scopeParam
        });
    },

    handleBack: function () {
        wx.navigateBack();
    },

    onUnload: function () {
        this.stopTimer();
        if (this.stageTimer) {
            clearTimeout(this.stageTimer);
            this.stageTimer = null;
        }
        mediaPlayer.stop();
    }
});
