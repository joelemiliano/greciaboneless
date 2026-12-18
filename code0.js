gdjs.MenuCode = {};
gdjs.MenuCode.localVariables = [];
gdjs.MenuCode.idToCallbackMap = new Map();
gdjs.MenuCode.GDDropZoneObjects1= [];
gdjs.MenuCode.GDDropZoneObjects2= [];
gdjs.MenuCode.GDTitleTextObjects1= [];
gdjs.MenuCode.GDTitleTextObjects2= [];
gdjs.MenuCode.GDFileTextObjects1= [];
gdjs.MenuCode.GDFileTextObjects2= [];
gdjs.MenuCode.GDDiffTextObjects1= [];
gdjs.MenuCode.GDDiffTextObjects2= [];
gdjs.MenuCode.GDEasyButtonObjects1= [];
gdjs.MenuCode.GDEasyButtonObjects2= [];
gdjs.MenuCode.GDNormalButtonObjects1= [];
gdjs.MenuCode.GDNormalButtonObjects2= [];
gdjs.MenuCode.GDHardButtonObjects1= [];
gdjs.MenuCode.GDHardButtonObjects2= [];
gdjs.MenuCode.GDStartButtonObjects1= [];
gdjs.MenuCode.GDStartButtonObjects2= [];
gdjs.MenuCode.GDOverdoseButtonObjects1= [];
gdjs.MenuCode.GDOverdoseButtonObjects2= [];
gdjs.MenuCode.GDTitleObjects1= [];
gdjs.MenuCode.GDTitleObjects2= [];
gdjs.MenuCode.GDgerciaObjects1= [];
gdjs.MenuCode.GDgerciaObjects2= [];


gdjs.MenuCode.userFunc0x95bfb0 = function GDJSInlineCode(runtimeScene) {
"use strict";
  var oc = window.__oc = window.__oc || {};
  oc.scene = runtimeScene;
  if (oc.audio) { try { oc.audio.pause(); } catch (e) {} }
  if (!oc.input) {
    var input = document.createElement('input');
    input.type = 'file';
    input.accept = 'audio/*';
    input.style.position = 'fixed';
    input.style.left = '-9999px';
    document.body.appendChild(input);
    input.addEventListener('change', function () {
      if (input.files && input.files[0]) oc.loadFile(input.files[0]);
    });
    oc.input = input;
  }
  if (!oc.dropBound) {
    oc.dropBound = true;
    var stop = function (e) { e.preventDefault(); e.stopPropagation(); };
    document.addEventListener('dragover', stop);
    document.addEventListener('drop', function (e) {
      stop(e);
      var dt = e.dataTransfer;
      if (dt && dt.files && dt.files.length) oc.loadFile(dt.files[0]);
    });
  }
  oc.difficulty = oc.difficulty || 'Normal';
  oc.setText = function (objectName, text) {
    try {
      var objs = oc.scene.getObjects(objectName);
      if (objs.length) objs[0].setText(text);
    } catch (e) {}
  };
  oc.setDiff = function (d) {
    oc.difficulty = d;
    oc.setText('DiffText', 'Difficulty:  ' + d);
  };
  oc.statusLine = function (text) { oc.setText('FileText', text); };
  oc.loadFile = async function (file) {
    oc.file = file;
    oc.audioBuffer = null;
    oc.beatmap = null;
    oc.statusLine('Reading ' + file.name + ' ...');
    try {
      var buf = await file.arrayBuffer();
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!oc.audioCtx) oc.audioCtx = new AC();
      var decoded = await oc.audioCtx.decodeAudioData(buf);
      oc.audioBuffer = decoded;
      oc.duration = decoded.duration;
      var m = Math.floor(decoded.duration / 60);
      var s = Math.floor(decoded.duration % 60);
      oc.statusLine(file.name + '   ' + m + ':' + (s < 10 ? '0' : '') + s);
    } catch (err) {
      oc.statusLine('Could not read this file. Try an MP3.');
    }
  };
  oc.generateBeatmap = function (audioBuffer, difficulty) {
    var sr = audioBuffer.sampleRate;
    var nCh = audioBuffer.numberOfChannels;
    var ch0 = audioBuffer.getChannelData(0);
    var ch1 = nCh > 1 ? audioBuffer.getChannelData(1) : null;
    var len = audioBuffer.length;
    var hop = 1024;
    var nFrames = Math.max(1, Math.floor(len / hop));
    var energy = new Float32Array(nFrames);
    var i;
    var j;
    for (i = 0; i < nFrames; i++) {
      var start = i * hop;
      var sum = 0;
      for (j = 0; j < hop; j++) {
        var a = ch0[start + j] || 0;
        var b = ch1 ? (ch1[start + j] || 0) : 0;
        var v = (a + b) * 0.5;
        sum += v * v;
      }
      energy[i] = Math.sqrt(sum / hop);
    }
    var onset = new Float32Array(nFrames);
    for (i = 1; i < nFrames; i++) {
      var d = energy[i] - energy[i - 1];
      onset[i] = d > 0 ? d : 0;
    }
    var maxOnset = 0;
    for (i = 0; i < nFrames; i++) { if (onset[i] > maxOnset) maxOnset = onset[i]; }
    if (maxOnset > 0) { for (i = 0; i < nFrames; i++) onset[i] = onset[i] / maxOnset; }
    var frameRate = sr / hop;
    var bestBpm = 120;
    var bestScore = -1;
    for (var bpm = 70; bpm <= 180; bpm += 0.5) {
      var lag = Math.round(frameRate * 60 / bpm);
      if (lag < 2 || lag >= nFrames) continue;
      var sc = 0;
      for (i = 0; i + lag < nFrames; i++) sc += onset[i] * onset[i + lag];
      sc = sc / (nFrames - lag);
      if (sc > bestScore) { bestScore = sc; bestBpm = bpm; }
    }
    var beatFrames = frameRate * 60 / bestBpm;
    var bestPhase = 0;
    var bestPhaseScore = -1;
    for (var phase = 0; phase < beatFrames; phase += 0.25) {
      var ps = 0;
      for (var tt = phase; tt < nFrames; tt += beatFrames) {
        var idx = Math.round(tt);
        if (idx < nFrames) ps += onset[idx];
      }
      if (ps > bestPhaseScore) { bestPhaseScore = ps; bestPhase = phase; }
    }
    var mean = 0;
    for (i = 0; i < nFrames; i++) mean += energy[i];
    mean = mean / nFrames;
    var beatSec = 60 / bestBpm;
    var P = {
      Easy:     { gate: 0.55, minGap: 0.40,  jump: 150, alt: 0.15, streamP: 0.02, burstP: 0.03, streamDiv: 1, streamLen: [1, 1] },
      Normal:   { gate: 0.42, minGap: 0.10,  jump: 170, alt: 0.75, streamP: 0.50, burstP: 0.10, streamDiv: 4, streamLen: [4, 8] },
      Hard:     { gate: 0.42, minGap: 0.13,  jump: 280, alt: 0.85, streamP: 0.25, burstP: 0.45, streamDiv: 4, streamLen: [3, 6] },
      Overdose: { gate: 0.40, minGap: 0.08, jump: 260, alt: 0.8, streamP: 0.42, burstP: 0.22, streamDiv: 4, streamStep: 0.105, streamLen: [4, 7], dxScale: 0.75 }
    };
    var cfg = P[difficulty] || P.Normal;
    var notes = [];
    var minX = 110;
    var maxX = 1170;
    var lastX = 640;
    var lastDir = 1;
    var push = function (time, strength, dx) {
      var x;
      if (dx !== undefined) {
        x = lastX + dx;
      } else {
        lastDir = -lastDir;
        x = lastX + lastDir * cfg.jump * (0.5 + Math.random() * 0.8);
      }
      if (x < minX) { x = minX + Math.random() * 120; lastDir = 1; }
      if (x > maxX) { x = maxX - Math.random() * 120; lastDir = -1; }
      x = Math.max(minX, Math.min(maxX, x));
      lastX = x;
      notes.push({ time: time + 2.5, x: Math.round(x), type: strength > 0.85 ? 1 : 0 });
    };
    var pickDiv = function () {
      if (cfg.streamStep) {
        var d = Math.round(beatSec / cfg.streamStep);
        return Math.max(2, Math.min(12, d));
      }
      return cfg.streamDiv;
    };
    var stream = function (time, rel, div, len) {
      var step = beatSec / div;
      var dir = Math.random() < 0.5 ? -1 : 1;
      var dxs = cfg.dxScale || 1;
      for (var k = 0; k < len; k++) {
        var dx = dir * cfg.jump * dxs * (0.45 + Math.random() * 0.55);
        push(time + k * step, rel * (1 - k * 0.04), dx);
        if (Math.random() > cfg.alt) dir = -dir;
      }
    };
    var burst = function (time, rel) {
      var step = beatSec / pickDiv();
      var len = 2 + Math.floor(Math.random() * 3);
      var dir = Math.random() < 0.5 ? -1 : 1;
      for (var k = 0; k < len; k++) {
        push(time + k * step, rel * 0.8, dir * cfg.jump * (0.8 + Math.random() * 0.6));
        dir = -dir;
      }
    };
    for (var t = bestPhase; t < nFrames; t += beatFrames) {
      var idx2 = Math.round(t);
      if (idx2 >= nFrames) break;
      var time = (t * hop) / sr;
      var rel = energy[idx2] / (mean + 0.000001);
      if (rel < cfg.gate) continue;
      var energyK = Math.max(0.25, Math.min(1.3, rel / 1.1));
      var roll = Math.random();
      var sp = cfg.streamP * energyK;
      var bp = cfg.burstP * energyK;
      if (roll < sp) {
        var len = cfg.streamLen[0] + Math.floor(Math.random() * (cfg.streamLen[1] - cfg.streamLen[0] + 1));
        stream(time, rel, pickDiv(), len);
      } else if (roll < sp + bp) {
        burst(time, rel);
      } else if (Math.random() < 0.75 * energyK) {
        push(time, rel);
        if (Math.random() < 0.25) push(time + beatSec * 0.5, rel * 0.7);
      }
    }
    notes.sort(function (p, q) { return p.time - q.time; });
    var out = [];
    for (i = 0; i < notes.length; i++) {
      var n = notes[i];
      if (out.length === 0 || n.time - out[out.length - 1].time >= cfg.minGap) out.push(n);
    }
    return out;
  };
  oc.leadFor = function (d) {
    if (d === 'Easy') return 1.4;
    if (d === 'Hard') return 0.95;
    if (d === 'Overdose') return 0.8;
    return 1.1;
  };
  oc.prepareGame = function (sceneObj) {
    if (!oc.audioBuffer || !oc.file) {
      oc.statusLine('Load an MP3 file first - drop it anywhere.');
      sceneObj.getVariables().get('ReadyToStart').setBoolean(false);
      return;
    }
    var beatmap = oc.generateBeatmap(oc.audioBuffer, oc.difficulty);
    oc.beatmap = beatmap;
    oc.leadTime = oc.leadFor(oc.difficulty);
    oc.fallSpeed = (600 + 80) / oc.leadTime;
    oc.songName = oc.file.name;
    sceneObj.getVariables().get('ReadyToStart').setBoolean(beatmap.length > 0);
    if (beatmap.length === 0) oc.statusLine('This track is too quiet to build a map from.');
  };
  oc.setDiff(oc.difficulty);
  if (oc.file && oc.audioBuffer) {
    var mm = Math.floor(oc.duration / 60);
    var ss = Math.floor(oc.duration % 60);
    oc.statusLine(oc.file.name + '   ' + mm + ':' + (ss < 10 ? '0' : '') + ss);
  } else {
    oc.statusLine('Drop an MP3 file anywhere  -  or click the box');
  }
  runtimeScene.getVariables().get('ReadyToStart').setBoolean(false);
};
gdjs.MenuCode.eventsList0 = function(runtimeScene) {

{


gdjs.MenuCode.userFunc0x95bfb0(runtimeScene);

}


};gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDDropZoneObjects1Objects = Hashtable.newFrom({"DropZone": gdjs.MenuCode.GDDropZoneObjects1});
gdjs.MenuCode.userFunc0xa0d780 = function GDJSInlineCode(runtimeScene) {
"use strict";
  if (window.__oc && window.__oc.input) window.__oc.input.click();
};
gdjs.MenuCode.eventsList1 = function(runtimeScene) {

{


gdjs.MenuCode.userFunc0xa0d780(runtimeScene);

}


};gdjs.MenuCode.userFunc0x1136198 = function GDJSInlineCode(runtimeScene) {
"use strict";
  window.__oc.setDiff('Easy');
};
gdjs.MenuCode.eventsList2 = function(runtimeScene) {

{


gdjs.MenuCode.userFunc0x1136198(runtimeScene);

}


};gdjs.MenuCode.userFunc0x104aa18 = function GDJSInlineCode(runtimeScene) {
"use strict";
  window.__oc.setDiff('Normal');
};
gdjs.MenuCode.eventsList3 = function(runtimeScene) {

{


gdjs.MenuCode.userFunc0x104aa18(runtimeScene);

}


};gdjs.MenuCode.userFunc0x104ae00 = function GDJSInlineCode(runtimeScene) {
"use strict";
  window.__oc.setDiff('Hard');
};
gdjs.MenuCode.eventsList4 = function(runtimeScene) {

{


gdjs.MenuCode.userFunc0x104ae00(runtimeScene);

}


};gdjs.MenuCode.userFunc0xa09970 = function GDJSInlineCode(runtimeScene) {
"use strict";
  window.__oc.setDiff('Hard');
};
gdjs.MenuCode.eventsList5 = function(runtimeScene) {

{


gdjs.MenuCode.userFunc0xa09970(runtimeScene);

}


};gdjs.MenuCode.userFunc0x104b0a0 = function GDJSInlineCode(runtimeScene) {
"use strict";
  window.__oc.setDiff('Overdose');
};
gdjs.MenuCode.eventsList6 = function(runtimeScene) {

{


gdjs.MenuCode.userFunc0x104b0a0(runtimeScene);

}


};gdjs.MenuCode.userFunc0x961368 = function GDJSInlineCode(runtimeScene) {
"use strict";
  window.__oc.prepareGame(runtimeScene);
};
gdjs.MenuCode.eventsList7 = function(runtimeScene) {

{


gdjs.MenuCode.userFunc0x961368(runtimeScene);

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Game", false);
}
}

}


};gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDgerciaObjects1Objects = Hashtable.newFrom({"gercia": gdjs.MenuCode.GDgerciaObjects1});
gdjs.MenuCode.eventsList8 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {

{ //Subevents
gdjs.MenuCode.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("DropZone"), gdjs.MenuCode.GDDropZoneObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDDropZoneObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.MenuCode.eventsList1(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("EasyButton"), gdjs.MenuCode.GDEasyButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MenuCode.GDEasyButtonObjects1.length;i<l;++i) {
    if ( gdjs.MenuCode.GDEasyButtonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.MenuCode.GDEasyButtonObjects1[k] = gdjs.MenuCode.GDEasyButtonObjects1[i];
        ++k;
    }
}
gdjs.MenuCode.GDEasyButtonObjects1.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.MenuCode.eventsList2(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NormalButton"), gdjs.MenuCode.GDNormalButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MenuCode.GDNormalButtonObjects1.length;i<l;++i) {
    if ( gdjs.MenuCode.GDNormalButtonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.MenuCode.GDNormalButtonObjects1[k] = gdjs.MenuCode.GDNormalButtonObjects1[i];
        ++k;
    }
}
gdjs.MenuCode.GDNormalButtonObjects1.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.MenuCode.eventsList3(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("HardButton"), gdjs.MenuCode.GDHardButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MenuCode.GDHardButtonObjects1.length;i<l;++i) {
    if ( gdjs.MenuCode.GDHardButtonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.MenuCode.GDHardButtonObjects1[k] = gdjs.MenuCode.GDHardButtonObjects1[i];
        ++k;
    }
}
gdjs.MenuCode.GDHardButtonObjects1.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.MenuCode.eventsList4(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("HardButton"), gdjs.MenuCode.GDHardButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MenuCode.GDHardButtonObjects1.length;i<l;++i) {
    if ( gdjs.MenuCode.GDHardButtonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.MenuCode.GDHardButtonObjects1[k] = gdjs.MenuCode.GDHardButtonObjects1[i];
        ++k;
    }
}
gdjs.MenuCode.GDHardButtonObjects1.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.MenuCode.eventsList5(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("OverdoseButton"), gdjs.MenuCode.GDOverdoseButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MenuCode.GDOverdoseButtonObjects1.length;i<l;++i) {
    if ( gdjs.MenuCode.GDOverdoseButtonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.MenuCode.GDOverdoseButtonObjects1[k] = gdjs.MenuCode.GDOverdoseButtonObjects1[i];
        ++k;
    }
}
gdjs.MenuCode.GDOverdoseButtonObjects1.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.MenuCode.eventsList6(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("StartButton"), gdjs.MenuCode.GDStartButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MenuCode.GDStartButtonObjects1.length;i<l;++i) {
    if ( gdjs.MenuCode.GDStartButtonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.MenuCode.GDStartButtonObjects1[k] = gdjs.MenuCode.GDStartButtonObjects1[i];
        ++k;
    }
}
gdjs.MenuCode.GDStartButtonObjects1.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.MenuCode.eventsList7(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playMusic(runtimeScene, "dj peligro chico poto roto [zLWN-KOq2sQ].mp3", true, 60, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Title"), gdjs.MenuCode.GDTitleObjects1);
{for(var i = 0, len = gdjs.MenuCode.GDTitleObjects1.length ;i < len;++i) {
    gdjs.MenuCode.GDTitleObjects1[i].returnVariable(gdjs.MenuCode.GDTitleObjects1[i].getVariables().getFromIndex(1)).setNumber(0.625);
}
}
{for(var i = 0, len = gdjs.MenuCode.GDTitleObjects1.length ;i < len;++i) {
    gdjs.MenuCode.GDTitleObjects1[i].resetTimer("BeatTimer");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Title"), gdjs.MenuCode.GDTitleObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MenuCode.GDTitleObjects1.length;i<l;++i) {
    if ( gdjs.MenuCode.GDTitleObjects1[i].getTimerElapsedTimeInSecondsOrNaN("BeatTimer") > 0.625 ) {
        isConditionTrue_0 = true;
        gdjs.MenuCode.GDTitleObjects1[k] = gdjs.MenuCode.GDTitleObjects1[i];
        ++k;
    }
}
gdjs.MenuCode.GDTitleObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.MenuCode.GDTitleObjects1 */
{for(var i = 0, len = gdjs.MenuCode.GDTitleObjects1.length ;i < len;++i) {
    gdjs.MenuCode.GDTitleObjects1[i].resetTimer("BeatTimer");
}
}
{for(var i = 0, len = gdjs.MenuCode.GDTitleObjects1.length ;i < len;++i) {
    gdjs.MenuCode.GDTitleObjects1[i].getBehavior("Scale").setScale(1.2);
}
}
{for(var i = 0, len = gdjs.MenuCode.GDTitleObjects1.length ;i < len;++i) {
    gdjs.MenuCode.GDTitleObjects1[i].getBehavior("Tween").addObjectScaleTween3("Pulse", 1, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.5, false, true);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("gercia"), gdjs.MenuCode.GDgerciaObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDgerciaObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.systemInfo.isNativeDesktopApp(runtimeScene);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Vete alv", true);
}
}

}


};

gdjs.MenuCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.MenuCode.GDDropZoneObjects1.length = 0;
gdjs.MenuCode.GDDropZoneObjects2.length = 0;
gdjs.MenuCode.GDTitleTextObjects1.length = 0;
gdjs.MenuCode.GDTitleTextObjects2.length = 0;
gdjs.MenuCode.GDFileTextObjects1.length = 0;
gdjs.MenuCode.GDFileTextObjects2.length = 0;
gdjs.MenuCode.GDDiffTextObjects1.length = 0;
gdjs.MenuCode.GDDiffTextObjects2.length = 0;
gdjs.MenuCode.GDEasyButtonObjects1.length = 0;
gdjs.MenuCode.GDEasyButtonObjects2.length = 0;
gdjs.MenuCode.GDNormalButtonObjects1.length = 0;
gdjs.MenuCode.GDNormalButtonObjects2.length = 0;
gdjs.MenuCode.GDHardButtonObjects1.length = 0;
gdjs.MenuCode.GDHardButtonObjects2.length = 0;
gdjs.MenuCode.GDStartButtonObjects1.length = 0;
gdjs.MenuCode.GDStartButtonObjects2.length = 0;
gdjs.MenuCode.GDOverdoseButtonObjects1.length = 0;
gdjs.MenuCode.GDOverdoseButtonObjects2.length = 0;
gdjs.MenuCode.GDTitleObjects1.length = 0;
gdjs.MenuCode.GDTitleObjects2.length = 0;
gdjs.MenuCode.GDgerciaObjects1.length = 0;
gdjs.MenuCode.GDgerciaObjects2.length = 0;

gdjs.MenuCode.eventsList8(runtimeScene);
gdjs.MenuCode.GDDropZoneObjects1.length = 0;
gdjs.MenuCode.GDDropZoneObjects2.length = 0;
gdjs.MenuCode.GDTitleTextObjects1.length = 0;
gdjs.MenuCode.GDTitleTextObjects2.length = 0;
gdjs.MenuCode.GDFileTextObjects1.length = 0;
gdjs.MenuCode.GDFileTextObjects2.length = 0;
gdjs.MenuCode.GDDiffTextObjects1.length = 0;
gdjs.MenuCode.GDDiffTextObjects2.length = 0;
gdjs.MenuCode.GDEasyButtonObjects1.length = 0;
gdjs.MenuCode.GDEasyButtonObjects2.length = 0;
gdjs.MenuCode.GDNormalButtonObjects1.length = 0;
gdjs.MenuCode.GDNormalButtonObjects2.length = 0;
gdjs.MenuCode.GDHardButtonObjects1.length = 0;
gdjs.MenuCode.GDHardButtonObjects2.length = 0;
gdjs.MenuCode.GDStartButtonObjects1.length = 0;
gdjs.MenuCode.GDStartButtonObjects2.length = 0;
gdjs.MenuCode.GDOverdoseButtonObjects1.length = 0;
gdjs.MenuCode.GDOverdoseButtonObjects2.length = 0;
gdjs.MenuCode.GDTitleObjects1.length = 0;
gdjs.MenuCode.GDTitleObjects2.length = 0;
gdjs.MenuCode.GDgerciaObjects1.length = 0;
gdjs.MenuCode.GDgerciaObjects2.length = 0;


return;

}

gdjs['MenuCode'] = gdjs.MenuCode;
