/**
 * 年级、学习阶段与课外专题设置，本地持久化。
 * grade: 'g1'（一年级）| 'g2'（二年级）| 'extra'（课外专题）
 * phase: 'preview'（预习）| 'review'（复习）| 'hemiao'（英语禾苗课外），仅对应模式生效
 */

var KEY = 'grade_adventure_selection_v1';

function defaultSelection() {
    return { grade: 'g1', phase: 'preview' };
}

function normalize(raw) {
    var base = defaultSelection();
    if (!raw || typeof raw !== 'object') {
        return base;
    }
    if (raw.grade === 'g1' || raw.grade === 'g2' || raw.grade === 'extra') {
        base.grade = raw.grade;
    }
    if (raw.phase === 'preview' || raw.phase === 'review' || raw.phase === 'hemiao') {
        base.phase = raw.phase;
    }
    if (base.grade === 'extra') {
        base.phase = 'hemiao';
    }
    return base;
}

function getSelection() {
    try {
        return normalize(wx.getStorageSync(KEY));
    } catch (err) {
        return defaultSelection();
    }
}

function setSelection(grade, phase) {
    var next = normalize({ grade: grade, phase: phase });
    try {
        wx.setStorageSync(KEY, next);
    } catch (err) {}
    return next;
}

function getScope(grade, phase) {
    var sel = getSelection();
    var g = grade || sel.grade;
    var p = phase || sel.phase;
    if (g === 'extra') {
        return 'extra-hemiao';
    }
    return g === 'g2' ? 'g2-' + (p === 'review' ? 'review' : 'preview') : 'g1';
}

function scopeLabel(scope) {
    if (scope === 'extra-hemiao') return '英语禾苗 · 课外拓展';
    if (scope === 'g2-preview') return '二年级 · 预习';
    if (scope === 'g2-review') return '二年级 · 复习';
    return '一年级 · 全册复习';
}

function isExtra(grade) {
    return grade === 'extra';
}

module.exports = {
    getSelection: getSelection,
    setSelection: setSelection,
    getScope: getScope,
    scopeLabel: scopeLabel,
    isExtra: isExtra
};
