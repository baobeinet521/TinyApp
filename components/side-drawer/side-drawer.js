/**
 * 左侧抽屉导航：小学（一年级 / 二年级含预习复习）与课外拓展（英语·英语禾苗）
 */
var gradeSettings = require('../../utils/grade-settings.js');
var bank = require('../../utils/question-bank.js');
var store = require('../../utils/progress-store.js');

Component({
    data: {
        open: false,
        scopeLabel: '',
        groups: []
    },

    lifetimes: {
        attached: function () {
            this.refresh();
        }
    },

    pageLifetimes: {
        show: function () {
            this.refresh();
        }
    },

    methods: {
        refresh: function () {
            var sel = gradeSettings.getSelection();
            var scope = gradeSettings.getScope(sel.grade, sel.phase);
            var g1Count = bank.countQuestions('g1', 'review');
            var g2Preview = bank.countQuestions('g2', 'preview');
            var g2Review = bank.countQuestions('g2', 'review');
            var extraCount = bank.countQuestions('extra', 'hemiao');
            var groups = [
                {
                    id: 'primary',
                    title: '🏫 小学',
                    items: [
                        {
                            id: 'g1',
                            name: '一年级',
                            desc: '全册复习 · 语数英 ' + g1Count + ' 题',
                            icon: '1️⃣',
                            color: '#4472ff',
                            soft: '#eef2ff',
                            grade: 'g1',
                            phase: 'preview',
                            active: scope === 'g1',
                            children: null
                        },
                        {
                            id: 'g2',
                            name: '二年级',
                            desc: '预习 / 复习 · 语数英 ' + (g2Preview + g2Review) + ' 题',
                            icon: '2️⃣',
                            color: '#f26d7d',
                            soft: '#fff0f2',
                            grade: 'g2',
                            phase: sel.grade === 'g2' ? sel.phase : 'preview',
                            active: scope === 'g2-preview' || scope === 'g2-review',
                            children: [
                                {
                                    id: 'g2-preview',
                                    name: '预习新知',
                                    icon: '🌱',
                                    desc: '二年级上册 · 语数英 ' + g2Preview + ' 题',
                                    grade: 'g2',
                                    phase: 'preview',
                                    active: scope === 'g2-preview'
                                },
                                {
                                    id: 'g2-review',
                                    name: '综合复习',
                                    icon: '🔁',
                                    desc: '二年级上下册 · 语数英 ' + g2Review + ' 题',
                                    grade: 'g2',
                                    phase: 'review',
                                    active: scope === 'g2-review'
                                }
                            ]
                        }
                    ]
                },
                {
                    id: 'extra',
                    title: '🎒 课外拓展',
                    items: [
                        {
                            id: 'extra-hemiao',
                            name: '英语',
                            desc: '英语禾苗 · ' + extraCount + ' 题',
                            icon: '🌱',
                            color: '#f28b3c',
                            soft: '#fff5ea',
                            grade: 'extra',
                            phase: 'hemiao',
                            active: scope === 'extra-hemiao',
                            children: null
                        }
                    ]
                }
            ];
            this.setData({
                scopeLabel: gradeSettings.scopeLabel(scope),
                groups: groups
            });
        },

        openDrawer: function () {
            this.setData({ open: true });
        },

        closeDrawer: function () {
            this.setData({ open: false });
        },

        onSelect: function (event) {
            var grade = event.currentTarget.dataset.grade;
            var phase = event.currentTarget.dataset.phase;
            gradeSettings.setSelection(grade, phase);
            store.setScope(gradeSettings.getScope(grade, phase));
            this.setData({ open: false });
            wx.reLaunch({ url: '/pages/index/index' });
        }
    }
});
