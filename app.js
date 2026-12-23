try {
  require('@tencent-ai/workbuddy-analytics').init({ applicationId: '__WORKBUDDY_APPLICATION_ID__' });
} catch (_) {}

App({
    globalData: {
        appName: '闯关小达人',
        grade: '一年级',
        edition: '上海牛津英语 / 沪教版语文数学'
    },
});
