/**
 * 本地学习进度存储（无需登录，离线可用）
 * 保存星级、连击、首答正确率、错题本与连续学习天数。
 * 按「学习范围」隔离：一年级、二年级预习、二年级复习、英语禾苗课外各自独立进度与错题本。
 */

var SCOPE_KEYS = {
    'g1': 'grade1_adventure_progress_v1',
    'g2-preview': 'grade2_preview_progress_v1',
    'g2-review': 'grade2_review_progress_v1',
    'extra-hemiao': 'hemiao_extra_progress_v1'
};
var currentScope = 'g1';

function setScope(scope) {
    currentScope = SCOPE_KEYS[scope] ? scope : 'g1';
    return currentScope;
}

function getScope() {
    return currentScope;
}

function storageKey() {
    return SCOPE_KEYS[currentScope] || SCOPE_KEYS.g1;
}

var LEVEL_COUNT = 6; // 5 个关卡 + 1 个终极题库

function todayKey() {
    var d = new Date();
    var m = d.getMonth() + 1;
    var day = d.getDate();
    return d.getFullYear() + '-' + (m < 10 ? '0' + m : '' + m) + '-' + (day < 10 ? '0' + day : '' + day);
}

function dayDiff(a, b) {
    var ta = new Date(a + 'T00:00:00').getTime();
    var tb = new Date(b + 'T00:00:00').getTime();
    return Math.round((tb - ta) / 86400000);
}

function emptyStars() {
    return [0, 0, 0, 0, 0, 0];
}

function emptySubjectStats() {
    return {
        stars: emptyStars(),
        bestRate: [0, 0, 0, 0, 0, 0]
    };
}

function defaultProgress() {
    return {
        version: 1,
        subjects: {
            english: emptySubjectStats(),
            chinese: emptySubjectStats(),
            math: emptySubjectStats(),
            hemiao: emptySubjectStats()
        },
        wrongBook: [],
        stats: {
            totalAnswered: 0,
            totalCorrect: 0,
            maxCombo: 0,
            sessions: 0
        },
        streakDays: 0,
        lastPlayDate: ''
    };
}

function normalize(raw) {
    var base = defaultProgress();
    if (!raw || typeof raw !== 'object') {
        return base;
    }
    var ids = ['english', 'chinese', 'math', 'hemiao'];
    for (var s = 0; s < ids.length; s++) {
        var id = ids[s];
        if (raw.subjects && raw.subjects[id]) {
            var src = raw.subjects[id];
            for (var i = 0; i < LEVEL_COUNT; i++) {
                if (typeof src.stars === 'object' && src.stars && typeof src.stars[i] === 'number') {
                    base.subjects[id].stars[i] = src.stars[i];
                }
                if (typeof src.bestRate === 'object' && src.bestRate && typeof src.bestRate[i] === 'number') {
                    base.subjects[id].bestRate[i] = src.bestRate[i];
                }
            }
        }
    }
    if (Array.isArray(raw.wrongBook)) {
        base.wrongBook = raw.wrongBook;
    }
    if (raw.stats && typeof raw.stats === 'object') {
        base.stats.totalAnswered = Number(raw.stats.totalAnswered) || 0;
        base.stats.totalCorrect = Number(raw.stats.totalCorrect) || 0;
        base.stats.maxCombo = Number(raw.stats.maxCombo) || 0;
        base.stats.sessions = Number(raw.stats.sessions) || 0;
    }
    base.streakDays = Number(raw.streakDays) || 0;
    base.lastPlayDate = raw.lastPlayDate || '';
    return base;
}

function getProgress() {
    try {
        var raw = wx.getStorageSync(storageKey());
        return normalize(raw);
    } catch (err) {
        return defaultProgress();
    }
}

function saveProgress(progress) {
    try {
        wx.setStorageSync(storageKey(), progress);
        return true;
    } catch (err) {
        return false;
    }
}

function touchStreak(progress) {
    var today = todayKey();
    if (progress.lastPlayDate === today) {
        return;
    }
    if (progress.lastPlayDate && dayDiff(progress.lastPlayDate, today) === 1) {
        progress.streakDays += 1;
    } else {
        progress.streakDays = 1;
    }
    progress.lastPlayDate = today;
}

function recordLevelResult(subjectId, levelIndex, payload) {
    var progress = getProgress();
    if (!progress.subjects[subjectId] || levelIndex < 0 || levelIndex >= LEVEL_COUNT) {
        return progress;
    }
    var stars = Number(payload.stars) || 0;
    var rate = Number(payload.firstTryRate) || 0;
    var target = progress.subjects[subjectId];
    if (stars > target.stars[levelIndex]) {
        target.stars[levelIndex] = stars;
    }
    if (rate > target.bestRate[levelIndex]) {
        target.bestRate[levelIndex] = rate;
    }
    progress.stats.totalAnswered += Number(payload.answered) || 0;
    progress.stats.totalCorrect += Number(payload.correct) || 0;
    if ((Number(payload.maxCombo) || 0) > progress.stats.maxCombo) {
        progress.stats.maxCombo = Number(payload.maxCombo);
    }
    progress.stats.sessions += 1;
    touchStreak(progress);

    var wrongItems = Array.isArray(payload.wrongItems) ? payload.wrongItems : [];
    for (var i = 0; i < wrongItems.length; i++) {
        addWrongItem(progress, wrongItems[i]);
    }
    saveProgress(progress);
    return progress;
}

function addWrongItem(progress, item) {
    if (!item || !item.q) {
        return;
    }
    var key = currentScope + '|' + item.subject + '|' + item.q;
    for (var i = 0; i < progress.wrongBook.length; i++) {
        if (progress.wrongBook[i].key === key || progress.wrongBook[i].key === item.subject + '|' + item.q) {
            progress.wrongBook[i].times = (progress.wrongBook[i].times || 1) + 1;
            progress.wrongBook[i].addedAt = todayKey();
            progress.wrongBook[i].scope = currentScope;
            return;
        }
    }
    progress.wrongBook.unshift({
        key: key,
        scope: currentScope,
        subject: item.subject,
        level: item.level,
        q: item.q,
        options: item.options,
        answer: item.answer,
        explain: item.explain,
        times: 1,
        addedAt: todayKey()
    });
    if (progress.wrongBook.length > 120) {
        progress.wrongBook.length = 120;
    }
}

function addWrongItemToBook(item) {
    var progress = getProgress();
    addWrongItem(progress, item);
    saveProgress(progress);
    return progress;
}

function removeWrongItem(key) {
    var progress = getProgress();
    var next = [];
    for (var i = 0; i < progress.wrongBook.length; i++) {
        if (progress.wrongBook[i].key !== key) {
            next.push(progress.wrongBook[i]);
        }
    }
    progress.wrongBook = next;
    saveProgress(progress);
    return progress;
}

function recordPracticeResult(payload) {
    var progress = getProgress();
    progress.stats.totalAnswered += Number(payload.answered) || 0;
    progress.stats.totalCorrect += Number(payload.correct) || 0;
    if ((Number(payload.maxCombo) || 0) > progress.stats.maxCombo) {
        progress.stats.maxCombo = Number(payload.maxCombo);
    }
    progress.stats.sessions += 1;
    touchStreak(progress);
    var wrongItems = Array.isArray(payload.wrongItems) ? payload.wrongItems : [];
    for (var i = 0; i < wrongItems.length; i++) {
        addWrongItem(progress, wrongItems[i]);
    }
    saveProgress(progress);
    return progress;
}

function getSummary(subjectIds) {
    var progress = getProgress();
    var ids = Array.isArray(subjectIds) && subjectIds.length
        ? subjectIds
        : ['english', 'chinese', 'math'];
    var perSubject = {};
    var totalStars = 0;
    for (var i = 0; i < ids.length; i++) {
        var id = ids[i];
        var s = progress.subjects[id].stars;
        var sum = 0;
        for (var j = 0; j < s.length; j++) {
            sum += s[j];
        }
        totalStars += sum;
        perSubject[id] = { stars: sum, maxStars: LEVEL_COUNT * 3, levels: s.slice() };
    }
    var totalAnswered = progress.stats.totalAnswered;
    var accuracy = totalAnswered > 0
        ? Math.round((progress.stats.totalCorrect / totalAnswered) * 100)
        : 0;
    return {
        progress: progress,
        perSubject: perSubject,
        totalStars: totalStars,
        maxStars: ids.length * LEVEL_COUNT * 3,
        accuracy: accuracy,
        wrongCount: progress.wrongBook.length,
        streakDays: progress.streakDays,
        maxCombo: progress.stats.maxCombo,
        sessions: progress.stats.sessions
    };
}

function resetAll() {
    var fresh = defaultProgress();
    saveProgress(fresh);
    return fresh;
}

function resetAllScopes() {
    for (var key in SCOPE_KEYS) {
        if (Object.prototype.hasOwnProperty.call(SCOPE_KEYS, key)) {
            try {
                wx.setStorageSync(SCOPE_KEYS[key], defaultProgress());
            } catch (err) {}
        }
    }
    return defaultProgress();
}

module.exports = {
    getProgress: getProgress,
    saveProgress: saveProgress,
    setScope: setScope,
    getScope: getScope,
    recordLevelResult: recordLevelResult,
    recordPracticeResult: recordPracticeResult,
    removeWrongItem: removeWrongItem,
    addWrongItemToBook: addWrongItemToBook,
    getSummary: getSummary,
    resetAll: resetAll,
    resetAllScopes: resetAllScopes,
    todayKey: todayKey,
    LEVEL_COUNT: LEVEL_COUNT
};
