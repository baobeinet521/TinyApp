/**
 * 闯关音视频效果开关设置（本地持久化，无需登录）
 * sound: 音效与语音播报
 * visual: 成功/失败画面动效
 */

var STORAGE_KEY = 'grade1_adventure_media_v1';

function defaults() {
    return {
        sound: true,
        visual: true
    };
}

function getSettings() {
    var base = defaults();
    try {
        var raw = wx.getStorageSync(STORAGE_KEY);
        if (raw && typeof raw === 'object') {
            if (typeof raw.sound === 'boolean') {
                base.sound = raw.sound;
            }
            if (typeof raw.visual === 'boolean') {
                base.visual = raw.visual;
            }
        }
    } catch (err) {
        // 本地存储异常时回退为默认开启
    }
    return base;
}

function saveSettings(settings) {
    try {
        wx.setStorageSync(STORAGE_KEY, settings);
        return true;
    } catch (err) {
        return false;
    }
}

function setSetting(key, value) {
    var settings = getSettings();
    if (key !== 'sound' && key !== 'visual') {
        return settings;
    }
    settings[key] = !!value;
    saveSettings(settings);
    return settings;
}

module.exports = {
    getSettings: getSettings,
    setSetting: setSetting,
    saveSettings: saveSettings
};
