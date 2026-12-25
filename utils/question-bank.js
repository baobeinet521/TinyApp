/**
 * 语数英 + 课外专题闯关题库路由层
 * - 一年级：utils/bank-grade1.js（全册复习）
 * - 二年级：utils/bank-grade2.js（预习 / 复习两套内容）
 * - 课外专题：utils/bank-hemiao.js（英语禾苗课外拓展）
 * 兼容旧的 SUBJECTS / getSubject / getLevel / findQuestion 调用（默认一年级）。
 */

var grade1 = require('./bank-grade1.js');
var grade2 = require('./bank-grade2.js');
var hemiao = require('./bank-hemiao.js');

function normalizeContext(grade, phase) {
    if (grade === 'extra') {
        return { grade: 'extra', phase: 'hemiao' };
    }
    var g = grade === 'g2' ? 'g2' : 'g1';
    var p = phase === 'review' ? 'review' : 'preview';
    return { grade: g, phase: g === 'g2' ? p : 'review' };
}

function getBank(grade, phase) {
    var ctx = normalizeContext(grade, phase);
    if (ctx.grade === 'extra') {
        return {
            grade: 'extra',
            phase: 'hemiao',
            label: hemiao.label,
            subtitle: hemiao.subtitle,
            subjects: hemiao.subjects
        };
    }
    if (ctx.grade === 'g2') {
        var pack = ctx.phase === 'review' ? grade2.REVIEW : grade2.PREVIEW;
        return {
            grade: 'g2',
            phase: ctx.phase,
            label: pack.label,
            subtitle: pack.subtitle,
            subjects: pack.subjects
        };
    }
    return {
        grade: 'g1',
        phase: 'review',
        label: '一年级 · 全册复习',
        subtitle: '牛津上海版 1A/1B · 沪教版语数全册',
        subjects: grade1.SUBJECTS
    };
}

function getSubject(subjectId, grade, phase) {
    var list = getBank(grade, phase).subjects;
    for (var i = 0; i < list.length; i++) {
        if (list[i].id === subjectId) {
            return list[i];
        }
    }
    return null;
}

function getLevel(subjectId, levelIndex, grade, phase) {
    var subject = getSubject(subjectId, grade, phase);
    if (!subject) {
        return null;
    }
    if (levelIndex === 5) {
        return {
            name: '终极快问快答',
            icon: '⚡',
            unit: subject.finalUnit || '综合题 · 60 秒挑战',
            intro: subject.finalIntro || '全册考点大集合，看看你能答对多少题！',
            passage: null,
            questions: subject.finalPool
        };
    }
    if (levelIndex >= 0 && levelIndex < subject.levels.length) {
        return subject.levels[levelIndex];
    }
    return null;
}

function findQuestion(subjectId, levelIndex, qIndex, grade, phase) {
    var level = getLevel(subjectId, levelIndex, grade, phase);
    if (!level || qIndex < 0 || qIndex >= level.questions.length) {
        return null;
    }
    return level.questions[qIndex];
}

function countQuestions(grade, phase) {
    var list = getBank(grade, phase).subjects;
    var total = 0;
    for (var i = 0; i < list.length; i++) {
        total += list[i].finalPool.length;
        for (var j = 0; j < list[i].levels.length; j++) {
            total += list[i].levels[j].questions.length;
        }
    }
    return total;
}

module.exports = {
    SUBJECTS: grade1.SUBJECTS,
    GRADE1: grade1.SUBJECTS,
    GRADE2_PREVIEW: grade2.PREVIEW.subjects,
    GRADE2_REVIEW: grade2.REVIEW.subjects,
    EXTRA_HEMIAO: hemiao.subjects,
    getBank: getBank,
    getSubject: getSubject,
    getLevel: getLevel,
    findQuestion: findQuestion,
    countQuestions: countQuestions
};
