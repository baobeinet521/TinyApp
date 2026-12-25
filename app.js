try {
  require('@tencent-ai/workbuddy-analytics').init({ applicationId: '__WORKBUDDY_APPLICATION_ID__' });
} catch (_) {}

App({
    globalData: {
        appName: '闯关小达人',
        grade: '一年级 / 二年级',
        edition: '上海牛津英语 / 部编语文 / 沪教版数学'
    },
    onLaunch: function () {
        try {
            require('./utils/media-player.js').applyAudioOption();
        } catch (_) {}
    }
});
