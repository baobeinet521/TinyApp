/**
 * 闯关音视频播放器（本地离线资源，根路径引用代码包内文件）
 * - 复用 InnerAudioContext 实例，避免反复创建/销毁和冷启动解码造成的短促杂音
 * - playPick: 每题作答后的即时音效（correct / wrong）
 * - playResult: 结算音效 + 中文语音鼓励语（success / fail）
 * 统一受 media-settings.js 的 sound 开关控制。
 */

var settings = require('./media-settings.js');

var PICK_MAP = {
    correct: '/assets/media/sfx-correct.wav',
    wrong: '/assets/media/sfx-wrong.wav'
};

var pickContext = null;
var pickSrc = '';
var sfxContext = null;
var sfxSrc = '';
var voiceContext = null;
var voiceSrc = '';
var playToken = 0;
var optionApplied = false;

function applyAudioOption() {
    if (optionApplied) {
        return;
    }
    optionApplied = true;
    try {
        if (typeof wx.setInnerAudioOption === 'function') {
            // 基础库 2.3.0 起 obeyMuteSwitch 需通过全局接口设置
            wx.setInnerAudioOption({
                obeyMuteSwitch: false,
                speakerOn: true,
                mixWithOther: false,
                fail: function () {}
            });
        }
    } catch (err) {}
}

function createContext(src) {
    applyAudioOption();
    var ctx = wx.createInnerAudioContext();
    ctx.src = src;
    ctx.volume = 1;
    ctx.obeyMuteSwitch = false;
    ctx.onError(function (res) {
        console.warn('[闯关音效] 音频播放失败:', src, res && res.errMsg ? res.errMsg : res);
    });
    return ctx;
}

function safeStop(ctx) {
    if (!ctx) {
        return;
    }
    try {
        ctx.stop();
    } catch (err) {}
}

function stopPick() {
    safeStop(pickContext);
}

function stopResult() {
    playToken += 1;
    safeStop(sfxContext);
    safeStop(voiceContext);
}

function stop() {
    stopPick();
    stopResult();
}

function playPick(kind) {
    var path = PICK_MAP[kind];
    if (!path) {
        return;
    }
    stopPick();
    var cfg = settings.getSettings();
    if (!cfg.sound) {
        return;
    }
    try {
        if (!pickContext) {
            pickContext = createContext(path);
            pickSrc = path;
        } else {
            if (pickSrc !== path) {
                pickContext.src = path;
                pickSrc = path;
            } else {
                try { pickContext.seek(0); } catch (err) {}
            }
        }
        pickContext.play();
    } catch (err) {
        console.warn('[闯关音效] 播放异常:', err);
    }
}

function playResult(kind) {
    stopResult();
    var cfg = settings.getSettings();
    if (!cfg.sound) {
        return;
    }
    var suffix = kind === 'success' ? 'success' : 'fail';
    var sfxPath = '/assets/media/sfx-' + suffix + '.wav';
    var voicePath = '/assets/media/voice-' + suffix + '.wav';
    var token = playToken;

    try {
        if (!sfxContext) {
            sfxContext = createContext(sfxPath);
            sfxSrc = sfxPath;
        } else if (sfxSrc !== sfxPath) {
            sfxContext.src = sfxPath;
            sfxSrc = sfxPath;
        }
        if (!voiceContext) {
            voiceContext = createContext(voicePath);
            voiceSrc = voicePath;
        } else if (voiceSrc !== voicePath) {
            voiceContext.src = voicePath;
            voiceSrc = voicePath;
        }

        // 每次重新绑定 ended 回调（复用实例时避免旧闭包残留）
        sfxContext.onEnded(function () {
            if (token !== playToken || !settings.getSettings().sound) {
                return;
            }
            if (voiceContext) {
                try { voiceContext.seek(0); } catch (err) {}
                voiceContext.play();
            }
        });
        try { sfxContext.seek(0); } catch (err) {}
        sfxContext.play();
    } catch (err) {
        console.warn('[闯关音效] 结算播放异常:', err);
    }
}

function preview() {
    playResult('success');
}

module.exports = {
    applyAudioOption: applyAudioOption,
    playPick: playPick,
    playResult: playResult,
    preview: preview,
    stop: stop
};
