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


gdjs.MenuCode.userFunc0xad0fb8 = function GDJSInlineCode(runtimeScene) {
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
    var cfgs = {
      Easy: { density: 0.55, maxPerBeat: 1, offbeat: 0, minGap: 0.24 },
      Normal: { density: 0.78, maxPerBeat: 2, offbeat: 0.35, minGap: 0.15 },
      Hard: { density: 0.95, maxPerBeat: 3, offbeat: 0.7, minGap: 0.1 }
    };
    var cfg = cfgs[difficulty] || cfgs.Normal;
    var beatSec = 60 / bestBpm;
    var notes = [];
    var minX = 110;
    var maxX = 1170;
    var lastX = 640;
    var push = function (time, strength) {
      var x = lastX + (Math.random() * 2 - 1) * 300;
      if (x < minX) x = minX + Math.random() * 90;
      if (x > maxX) x = maxX - Math.random() * 90;
      x = Math.max(minX, Math.min(maxX, x));
      lastX = x;
      notes.push({ time: time + 2.5, x: Math.round(x), type: strength > 0.85 ? 1 : 0 });
    };
    for (var t = bestPhase; t < nFrames; t += beatFrames) {
      var idx2 = Math.round(t);
      if (idx2 >= nFrames) break;
      var time = (t * hop) / sr;
      var rel = energy[idx2] / (mean + 0.000001);
      if (rel < 0.45) continue;
      if (Math.random() > cfg.density) continue;
      var count = Math.max(1, Math.min(cfg.maxPerBeat, Math.floor(rel * 1.6)));
      for (var k = 0; k < count; k++) push(time + (k * beatSec) / count, rel);
      if (Math.random() < cfg.offbeat) push(time + beatSec * 0.5, rel * 0.7);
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
    if (d === 'Hard') return 0.85;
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


gdjs.MenuCode.userFunc0xad0fb8(runtimeScene);

}


};gdjs.MenuCode.mapOfGDgdjs_9546MenuCode_9546GDDropZoneObjects1Objects = Hashtable.newFrom({"DropZone": gdjs.MenuCode.GDDropZoneObjects1});
gdjs.MenuCode.userFunc0xd818a8 = function GDJSInlineCode(runtimeScene) {
"use strict";
  if (window.__oc && window.__oc.input) window.__oc.input.click();
};
gdjs.MenuCode.eventsList1 = function(runtimeScene) {

{


gdjs.MenuCode.userFunc0xd818a8(runtimeScene);

}


};gdjs.MenuCode.userFunc0xa42a40 = function GDJSInlineCode(runtimeScene) {
"use strict";
  window.__oc.setDiff('Easy');
};
gdjs.MenuCode.eventsList2 = function(runtimeScene) {

{


gdjs.MenuCode.userFunc0xa42a40(runtimeScene);

}


};gdjs.MenuCode.userFunc0x9b3ff8 = function GDJSInlineCode(runtimeScene) {
"use strict";
  window.__oc.setDiff('Normal');
};
gdjs.MenuCode.eventsList3 = function(runtimeScene) {

{


gdjs.MenuCode.userFunc0x9b3ff8(runtimeScene);

}


};gdjs.MenuCode.userFunc0xad0710 = function GDJSInlineCode(runtimeScene) {
"use strict";
  window.__oc.setDiff('Hard');
};
gdjs.MenuCode.eventsList4 = function(runtimeScene) {

{


gdjs.MenuCode.userFunc0xad0710(runtimeScene);

}


};gdjs.MenuCode.userFunc0xe390d8 = function GDJSInlineCode(runtimeScene) {
"use strict";
  window.__oc.setDiff('Hard');
};
gdjs.MenuCode.eventsList5 = function(runtimeScene) {

{


gdjs.MenuCode.userFunc0xe390d8(runtimeScene);

}


};gdjs.MenuCode.userFunc0xdd85a0 = function GDJSInlineCode(runtimeScene) {
"use strict";
  window.__oc.setDiff('Overdose');
};
gdjs.MenuCode.eventsList6 = function(runtimeScene) {

{


gdjs.MenuCode.userFunc0xdd85a0(runtimeScene);

}


};gdjs.MenuCode.userFunc0xdef718 = function GDJSInlineCode(runtimeScene) {
"use strict";
  window.__oc.prepareGame(runtimeScene);
};
gdjs.MenuCode.eventsList7 = function(runtimeScene) {

{


gdjs.MenuCode.userFunc0xdef718(runtimeScene);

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
