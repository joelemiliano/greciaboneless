gdjs.GameCode = {};
gdjs.GameCode.localVariables = [];
gdjs.GameCode.idToCallbackMap = new Map();
gdjs.GameCode.forEachIndex2 = 0;

gdjs.GameCode.forEachObjects2 = [];

gdjs.GameCode.forEachTemporary2 = null;

gdjs.GameCode.forEachTotalCount2 = 0;

gdjs.GameCode.GDGameBgObjects1= [];
gdjs.GameCode.GDGameBgObjects2= [];
gdjs.GameCode.GDGameBgObjects3= [];
gdjs.GameCode.GDGameBgObjects4= [];
gdjs.GameCode.GDCatcherObjects1= [];
gdjs.GameCode.GDCatcherObjects2= [];
gdjs.GameCode.GDCatcherObjects3= [];
gdjs.GameCode.GDCatcherObjects4= [];
gdjs.GameCode.GDFruitObjects1= [];
gdjs.GameCode.GDFruitObjects2= [];
gdjs.GameCode.GDFruitObjects3= [];
gdjs.GameCode.GDFruitObjects4= [];
gdjs.GameCode.GDScoreCounterObjects1= [];
gdjs.GameCode.GDScoreCounterObjects2= [];
gdjs.GameCode.GDScoreCounterObjects3= [];
gdjs.GameCode.GDScoreCounterObjects4= [];
gdjs.GameCode.GDHealthBarObjects1= [];
gdjs.GameCode.GDHealthBarObjects2= [];
gdjs.GameCode.GDHealthBarObjects3= [];
gdjs.GameCode.GDHealthBarObjects4= [];
gdjs.GameCode.GDComboTextObjects1= [];
gdjs.GameCode.GDComboTextObjects2= [];
gdjs.GameCode.GDComboTextObjects3= [];
gdjs.GameCode.GDComboTextObjects4= [];
gdjs.GameCode.GDSongTextObjects1= [];
gdjs.GameCode.GDSongTextObjects2= [];
gdjs.GameCode.GDSongTextObjects3= [];
gdjs.GameCode.GDSongTextObjects4= [];
gdjs.GameCode.GDGameOverDialogObjects1= [];
gdjs.GameCode.GDGameOverDialogObjects2= [];
gdjs.GameCode.GDGameOverDialogObjects3= [];
gdjs.GameCode.GDGameOverDialogObjects4= [];
gdjs.GameCode.GDTouchLeftButtonObjects1= [];
gdjs.GameCode.GDTouchLeftButtonObjects2= [];
gdjs.GameCode.GDTouchLeftButtonObjects3= [];
gdjs.GameCode.GDTouchLeftButtonObjects4= [];
gdjs.GameCode.GDTouchRightButtonObjects1= [];
gdjs.GameCode.GDTouchRightButtonObjects2= [];
gdjs.GameCode.GDTouchRightButtonObjects3= [];
gdjs.GameCode.GDTouchRightButtonObjects4= [];
gdjs.GameCode.GDTouchDashObjects1= [];
gdjs.GameCode.GDTouchDashObjects2= [];
gdjs.GameCode.GDTouchDashObjects3= [];
gdjs.GameCode.GDTouchDashObjects4= [];


gdjs.GameCode.userFunc0xa5ff98 = function GDJSInlineCode(runtimeScene) {
"use strict";
  var oc = window.__oc = window.__oc || {};
  oc.gameScene = runtimeScene;
  oc.spawnIndex = 0;
  oc.songTime = 0;
  oc.lastCt = -1;
  oc.lastCtTime = 0;
  if (oc.audio) { try { oc.audio.pause(); } catch (e) {} }
  oc.audio = null;
  if (oc.file && oc.beatmap) {
    oc.audio = new Audio(URL.createObjectURL(oc.file));
    oc.audio.currentTime = 0;
    var pr = oc.audio.play();
    if (pr && pr.catch) pr.catch(function () {});
  }
  var sv0 = runtimeScene.getVariables();
  sv0.get('SongDuration').setNumber(oc.duration || 0);
  sv0.get('SongName').setString(oc.songName || (oc.file ? oc.file.name : ''));
  sv0.get('SongTime').setNumber(0);
  sv0.get('NotesCaught').setNumber(0);
  sv0.get('NotesTotal').setNumber(oc.beatmap ? oc.beatmap.filter(function (n) { return n.time <= (oc.duration || 0) + 0.01; }).length : 0);
};
gdjs.GameCode.eventsList0 = function(runtimeScene) {

{


gdjs.GameCode.userFunc0xa5ff98(runtimeScene);

}


};gdjs.GameCode.userFunc0x1137478 = function GDJSInlineCode(runtimeScene) {
"use strict";
  var oc2 = window.__oc;
  if (oc2 && oc2.beatmap && oc2.audio) {
    var rs = runtimeScene;
    var sv = rs.getVariables();
    var audio2 = oc2.audio;
    var now = performance.now();
    var ct = audio2.currentTime;
    if (ct !== oc2.lastCt) { oc2.lastCt = ct; oc2.lastCtTime = now; }
    var t = ct;
    if (!audio2.paused && !audio2.ended) {
      var extra = (now - oc2.lastCtTime) / 1000;
      if (extra > 0 && extra < 0.3) t = ct + extra;
    }
    var gh = 720;
    try { var gcam = rs.getLayer("").getCamera(); if (gcam) gh = gcam.getHeight(); } catch (e) {}
    var ky = gh / 720;
    var catchY = 600 * ky;
    sv.get('CatchLineY').setNumber(catchY);
    sv.get('MissLineY').setNumber(760 * ky);
    if (audio2.ended) t = Math.max(t, sv.get('SongDuration').getAsNumber());
    oc2.songTime = t;
    sv.get('SongTime').setNumber(t);
    if (sv.get('GameOver').getAsBoolean()) {
      if (!audio2.paused) { try { audio2.pause(); } catch (e) {} }
    } else {
      var lead = oc2.leadTime;
      while (oc2.spawnIndex < oc2.beatmap.length && t >= oc2.beatmap[oc2.spawnIndex].time - lead) {
        var note = oc2.beatmap[oc2.spawnIndex];
        var fruit = rs.createObject('Fruit');
        if (fruit) {
          var big = note.type === 1;
          fruit.setX(note.x - (big ? 32 : 24));
          fruit.setY(-80);
          if (big) {
            fruit.setWidth(64);
            fruit.setHeight(64);
            fruit.setColor('255;205;60');
          } else {
            var pal = ['255;96;96', '255;164;72', '255;224;102', '126;222;132', '120;176;255', '198;140;255'];
            fruit.setColor(pal[Math.floor(Math.random() * pal.length)]);
          }
          var fv = fruit.getVariables();
          fv.get('HitTime').setNumber(note.time);
          fv.get('Type').setNumber(note.type);
          fv.get('Caught').setNumber(0);
        }
        oc2.spawnIndex = oc2.spawnIndex + 1;
      }
      var fallen = rs.getObjects('Fruit');
      for (var fi = 0; fi < fallen.length; fi++) {
        var ff = fallen[fi];
        var hit = ff.getVariables().get('HitTime').getAsNumber();
        ff.setY(catchY - (hit - t) * ((catchY + 80) / oc2.leadTime));
      }
    }
  }
};
gdjs.GameCode.eventsList1 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{

gdjs.copyArray(runtimeScene.getObjects("TouchDash"), gdjs.GameCode.GDTouchDashObjects2);

elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDTouchDashObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDTouchDashObjects2[i].getBehavior("ButtonFSM").IsPressed(null) ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDTouchDashObjects2[k] = gdjs.GameCode.GDTouchDashObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDTouchDashObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.GameCode.GDCatcherObjects1, gdjs.GameCode.GDCatcherObjects2);

{for(var i = 0, len = gdjs.GameCode.GDCatcherObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDCatcherObjects2[i].setX(gdjs.GameCode.GDCatcherObjects2[i].getX() - (1900 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
/* Reuse gdjs.GameCode.GDCatcherObjects1 */
{for(var i = 0, len = gdjs.GameCode.GDCatcherObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDCatcherObjects1[i].setX(gdjs.GameCode.GDCatcherObjects1[i].getX() - (950 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
elseEventsChainSatisfied = true;
}
}

}

}

};gdjs.GameCode.eventsList2 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{

gdjs.copyArray(runtimeScene.getObjects("TouchDash"), gdjs.GameCode.GDTouchDashObjects2);

elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDTouchDashObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDTouchDashObjects2[i].getBehavior("ButtonFSM").IsPressed(null) ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDTouchDashObjects2[k] = gdjs.GameCode.GDTouchDashObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDTouchDashObjects2.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.GameCode.GDCatcherObjects1, gdjs.GameCode.GDCatcherObjects2);

{for(var i = 0, len = gdjs.GameCode.GDCatcherObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDCatcherObjects2[i].setX(gdjs.GameCode.GDCatcherObjects2[i].getX() + (1900 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
/* Reuse gdjs.GameCode.GDCatcherObjects1 */
{for(var i = 0, len = gdjs.GameCode.GDCatcherObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDCatcherObjects1[i].setX(gdjs.GameCode.GDCatcherObjects1[i].getX() + (950 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
elseEventsChainSatisfied = true;
}
}

}

}

};gdjs.GameCode.eventsList3 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Catcher"), gdjs.GameCode.GDCatcherObjects3);
gdjs.copyArray(gdjs.GameCode.GDFruitObjects2, gdjs.GameCode.GDFruitObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.GameCode.GDFruitObjects3.length === 0 ) ? 0 :gdjs.GameCode.GDFruitObjects3[0].getCenterYInScene()) >= runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber());
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.GameCode.GDFruitObjects3.length === 0 ) ? 0 :gdjs.GameCode.GDFruitObjects3[0].getCenterXInScene()) >= (( gdjs.GameCode.GDCatcherObjects3.length === 0 ) ? 0 :gdjs.GameCode.GDCatcherObjects3[0].getPointX("")) - (( gdjs.GameCode.GDFruitObjects3.length === 0 ) ? 0 :gdjs.GameCode.GDFruitObjects3[0].getWidth()) / 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.GameCode.GDFruitObjects3.length === 0 ) ? 0 :gdjs.GameCode.GDFruitObjects3[0].getCenterXInScene()) <= (( gdjs.GameCode.GDCatcherObjects3.length === 0 ) ? 0 :gdjs.GameCode.GDCatcherObjects3[0].getPointX("")) + (( gdjs.GameCode.GDCatcherObjects3.length === 0 ) ? 0 :gdjs.GameCode.GDCatcherObjects3[0].getWidth()) + (( gdjs.GameCode.GDFruitObjects3.length === 0 ) ? 0 :gdjs.GameCode.GDFruitObjects3[0].getWidth()) / 2);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDFruitObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDFruitObjects3[i].getVariableNumber(gdjs.GameCode.GDFruitObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDFruitObjects3[k] = gdjs.GameCode.GDFruitObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDFruitObjects3.length = k;
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDFruitObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDFruitObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDFruitObjects3[i].returnVariable(gdjs.GameCode.GDFruitObjects3[i].getVariables().getFromIndex(0)).setNumber(1);
}
}
}

}


{

gdjs.copyArray(gdjs.GameCode.GDFruitObjects2, gdjs.GameCode.GDFruitObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDFruitObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDFruitObjects3[i].getY() > runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDFruitObjects3[k] = gdjs.GameCode.GDFruitObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDFruitObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDFruitObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDFruitObjects3[i].getVariableNumber(gdjs.GameCode.GDFruitObjects3[i].getVariables().getFromIndex(0)) == 0 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDFruitObjects3[k] = gdjs.GameCode.GDFruitObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDFruitObjects3.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDFruitObjects3 */
{for(var i = 0, len = gdjs.GameCode.GDFruitObjects3.length ;i < len;++i) {
    gdjs.GameCode.GDFruitObjects3[i].returnVariable(gdjs.GameCode.GDFruitObjects3[i].getVariables().getFromIndex(0)).setNumber(2);
}
}
}

}


};gdjs.GameCode.eventsList4 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{

gdjs.copyArray(gdjs.GameCode.GDFruitObjects2, gdjs.GameCode.GDFruitObjects3);


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDFruitObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDFruitObjects3[i].getVariableNumber(gdjs.GameCode.GDFruitObjects3[i].getVariables().getFromIndex(1)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDFruitObjects3[k] = gdjs.GameCode.GDFruitObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDFruitObjects3.length = k;
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(19).add(30);
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
{runtimeScene.getScene().getVariables().getFromIndex(19).add(10);
}
elseEventsChainSatisfied = true;
}
}

}

}

};gdjs.GameCode.eventsList5 = function(runtimeScene) {

};gdjs.GameCode.eventsList6 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("GameOverDialog"), gdjs.GameCode.GDGameOverDialogObjects1);
{for(var i = 0, len = gdjs.GameCode.GDGameOverDialogObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDGameOverDialogObjects1[i].SetScore(runtimeScene.getScene().getVariables().getFromIndex(19).getAsNumber(), null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDGameOverDialogObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDGameOverDialogObjects1[i].SetBestScore(runtimeScene.getScene().getVariables().getFromIndex(10).getAsNumber(), null);
}
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "GameOver");
}
{for(var i = 0, len = gdjs.GameCode.GDGameOverDialogObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDGameOverDialogObjects1[i].TweenIn(null);
}
}
}

}


};gdjs.GameCode.eventsList7 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(18).getAsNumber() >= 2);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ComboText"), gdjs.GameCode.GDComboTextObjects2);
{for(var i = 0, len = gdjs.GameCode.GDComboTextObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDComboTextObjects2[i].getBehavior("Text").setText("COMBO  x" + gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(18).getAsNumber()));
}
}
{for(var i = 0, len = gdjs.GameCode.GDComboTextObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDComboTextObjects2[i].getBehavior("Scale").setScale(1.2);
}
}
{for(var i = 0, len = gdjs.GameCode.GDComboTextObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDComboTextObjects2[i].getBehavior("Tween").addObjectScaleTween3("Pulsecombo", 1, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.3, false, true);
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
gdjs.copyArray(runtimeScene.getObjects("ComboText"), gdjs.GameCode.GDComboTextObjects2);
{for(var i = 0, len = gdjs.GameCode.GDComboTextObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDComboTextObjects2[i].getBehavior("Text").setText("");
}
}
elseEventsChainSatisfied = true;
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(14).getAsBoolean();
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.GameCode.eventsList6(runtimeScene);} //End of subevents
}

}

}

};gdjs.GameCode.eventsList8 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(19).getAsNumber() > runtimeScene.getScene().getVariables().getFromIndex(10).getAsNumber());
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(10).setNumber(runtimeScene.getScene().getVariables().getFromIndex(19).getAsNumber());
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("GameOverDialog"), gdjs.GameCode.GDGameOverDialogObjects1);
{for(var i = 0, len = gdjs.GameCode.GDGameOverDialogObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDGameOverDialogObjects1[i].SetScore(runtimeScene.getScene().getVariables().getFromIndex(19).getAsNumber(), null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDGameOverDialogObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDGameOverDialogObjects1[i].SetBestScore(runtimeScene.getScene().getVariables().getFromIndex(10).getAsNumber(), null);
}
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "GameOver");
}
{for(var i = 0, len = gdjs.GameCode.GDGameOverDialogObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDGameOverDialogObjects1[i].TweenIn(null);
}
}
}

}


};gdjs.GameCode.eventsList9 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(15).getAsNumber() >= runtimeScene.getScene().getVariables().getFromIndex(13).getAsNumber());
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(13).getAsNumber() > 1);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(14).setBoolean(true);
}
{runtimeScene.getScene().getVariables().getFromIndex(11).setString("Song clear!");
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(16).getAsNumber() <= 0);
}
if (!elseEventsChainSatisfied && isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(14).setBoolean(true);
}
{runtimeScene.getScene().getVariables().getFromIndex(11).setString("Game over");
}
elseEventsChainSatisfied = true;
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(14).getAsBoolean();
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.GameCode.eventsList8(runtimeScene);} //End of subevents
}

}

}

};gdjs.GameCode.eventsList10 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("GameOverDialog"), gdjs.GameCode.GDGameOverDialogObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDGameOverDialogObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDGameOverDialogObjects2[i].IsRestartClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDGameOverDialogObjects2[k] = gdjs.GameCode.GDGameOverDialogObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDGameOverDialogObjects2.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, gdjs.evtTools.runtimeScene.getSceneName(runtimeScene), false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("GameOverDialog"), gdjs.GameCode.GDGameOverDialogObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDGameOverDialogObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDGameOverDialogObjects1[i].IsBackClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDGameOverDialogObjects1[k] = gdjs.GameCode.GDGameOverDialogObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDGameOverDialogObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Menu", false);
}
}

}


};gdjs.GameCode.eventsList11 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(9).setString("D");
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() / runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() >= 0.97);
}
if (!elseEventsChainSatisfied && isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(9).setString("SS");
}
elseEventsChainSatisfied = true;
}
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() / runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() >= 0.90);
}
if (!elseEventsChainSatisfied && isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(9).setString("S");
}
elseEventsChainSatisfied = true;
}
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() / runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() >= 0.80);
}
if (!elseEventsChainSatisfied && isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(9).setString("A");
}
elseEventsChainSatisfied = true;
}
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() / runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() >= 0.65);
}
if (!elseEventsChainSatisfied && isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(9).setString("B");
}
elseEventsChainSatisfied = true;
}
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() / runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() >= 0.50);
}
if (!elseEventsChainSatisfied && isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(9).setString("C");
}
elseEventsChainSatisfied = true;
}
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
{runtimeScene.getScene().getVariables().getFromIndex(9).setString("D");
}
elseEventsChainSatisfied = true;
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("GameOverDialog"), gdjs.GameCode.GDGameOverDialogObjects1);
{for(var i = 0, len = gdjs.GameCode.GDGameOverDialogObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDGameOverDialogObjects1[i].SetTitle(runtimeScene.getScene().getVariables().getFromIndex(11).getAsString() + gdjs.evtTools.string.newLine() + "RANK: " + runtimeScene.getScene().getVariables().getFromIndex(9).getAsString(), null);
}
}
}

}

}

};gdjs.GameCode.eventsList12 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {

{ //Subevents
gdjs.GameCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


gdjs.GameCode.userFunc0x1137478(runtimeScene);

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("SongText"), gdjs.GameCode.GDSongTextObjects1);
{for(var i = 0, len = gdjs.GameCode.GDSongTextObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSongTextObjects1[i].getBehavior("Text").setText(runtimeScene.getScene().getVariables().getFromIndex(12).getAsString());
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Left");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "j");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "LShift");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Catcher"), gdjs.GameCode.GDCatcherObjects1);
{for(var i = 0, len = gdjs.GameCode.GDCatcherObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDCatcherObjects1[i].setX(gdjs.GameCode.GDCatcherObjects1[i].getX() - (1900 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCatcherObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDCatcherObjects1[i].getBehavior("Flippable").flipX(true);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Left");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "j");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.input.isKeyPressed(runtimeScene, "LShift"));
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Catcher"), gdjs.GameCode.GDCatcherObjects1);
{for(var i = 0, len = gdjs.GameCode.GDCatcherObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDCatcherObjects1[i].setX(gdjs.GameCode.GDCatcherObjects1[i].getX() - (950 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCatcherObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDCatcherObjects1[i].getBehavior("Flippable").flipX(true);
}
}
}

}


{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Right");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "l");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "LShift");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Catcher"), gdjs.GameCode.GDCatcherObjects1);
{for(var i = 0, len = gdjs.GameCode.GDCatcherObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDCatcherObjects1[i].setX(gdjs.GameCode.GDCatcherObjects1[i].getX() + (1900 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCatcherObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDCatcherObjects1[i].getBehavior("Flippable").flipX(false);
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Right");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "l");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (!elseEventsChainSatisfied && isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Catcher"), gdjs.GameCode.GDCatcherObjects1);
{for(var i = 0, len = gdjs.GameCode.GDCatcherObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDCatcherObjects1[i].setX(gdjs.GameCode.GDCatcherObjects1[i].getX() + (950 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene)));
}
}
{for(var i = 0, len = gdjs.GameCode.GDCatcherObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDCatcherObjects1[i].getBehavior("Flippable").flipX(false);
}
}
elseEventsChainSatisfied = true;
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TouchLeftButton"), gdjs.GameCode.GDTouchLeftButtonObjects1);
gdjs.copyArray(runtimeScene.getObjects("TouchRightButton"), gdjs.GameCode.GDTouchRightButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDTouchLeftButtonObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDTouchLeftButtonObjects1[i].getBehavior("ButtonFSM").IsPressed(null) ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDTouchLeftButtonObjects1[k] = gdjs.GameCode.GDTouchLeftButtonObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDTouchLeftButtonObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDTouchRightButtonObjects1.length;i<l;++i) {
    if ( !(gdjs.GameCode.GDTouchRightButtonObjects1[i].getBehavior("ButtonFSM").IsPressed(null)) ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDTouchRightButtonObjects1[k] = gdjs.GameCode.GDTouchRightButtonObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDTouchRightButtonObjects1.length = k;
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Catcher"), gdjs.GameCode.GDCatcherObjects1);
{for(var i = 0, len = gdjs.GameCode.GDCatcherObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDCatcherObjects1[i].getBehavior("Flippable").flipX(true);
}
}

{ //Subevents
gdjs.GameCode.eventsList1(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("TouchLeftButton"), gdjs.GameCode.GDTouchLeftButtonObjects1);
gdjs.copyArray(runtimeScene.getObjects("TouchRightButton"), gdjs.GameCode.GDTouchRightButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDTouchRightButtonObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDTouchRightButtonObjects1[i].getBehavior("ButtonFSM").IsPressed(null) ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDTouchRightButtonObjects1[k] = gdjs.GameCode.GDTouchRightButtonObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDTouchRightButtonObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDTouchLeftButtonObjects1.length;i<l;++i) {
    if ( !(gdjs.GameCode.GDTouchLeftButtonObjects1[i].getBehavior("ButtonFSM").IsPressed(null)) ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDTouchLeftButtonObjects1[k] = gdjs.GameCode.GDTouchLeftButtonObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDTouchLeftButtonObjects1.length = k;
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Catcher"), gdjs.GameCode.GDCatcherObjects1);
{for(var i = 0, len = gdjs.GameCode.GDCatcherObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDCatcherObjects1[i].getBehavior("Flippable").flipX(false);
}
}

{ //Subevents
gdjs.GameCode.eventsList2(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Catcher"), gdjs.GameCode.GDCatcherObjects1);
{for(var i = 0, len = gdjs.GameCode.GDCatcherObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDCatcherObjects1[i].setX(gdjs.evtTools.common.clamp((gdjs.GameCode.GDCatcherObjects1[i].getPointX("")), 0, 1280 - (gdjs.GameCode.GDCatcherObjects1[i].getWidth())));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Fruit"), gdjs.GameCode.GDFruitObjects1);

for (gdjs.GameCode.forEachIndex2 = 0;gdjs.GameCode.forEachIndex2 < gdjs.GameCode.GDFruitObjects1.length;++gdjs.GameCode.forEachIndex2) {
gdjs.GameCode.GDFruitObjects2.length = 0;


gdjs.GameCode.forEachTemporary2 = gdjs.GameCode.GDFruitObjects1[gdjs.GameCode.forEachIndex2];
gdjs.GameCode.GDFruitObjects2.push(gdjs.GameCode.forEachTemporary2);
let isConditionTrue_0 = false;
if (true) {

{ //Subevents: 
gdjs.GameCode.eventsList3(runtimeScene);} //Subevents end.
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Fruit"), gdjs.GameCode.GDFruitObjects1);

for (gdjs.GameCode.forEachIndex2 = 0;gdjs.GameCode.forEachIndex2 < gdjs.GameCode.GDFruitObjects1.length;++gdjs.GameCode.forEachIndex2) {
gdjs.GameCode.GDFruitObjects2.length = 0;


gdjs.GameCode.forEachTemporary2 = gdjs.GameCode.GDFruitObjects1[gdjs.GameCode.forEachIndex2];
gdjs.GameCode.GDFruitObjects2.push(gdjs.GameCode.forEachTemporary2);
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDFruitObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDFruitObjects2[i].getVariableNumber(gdjs.GameCode.GDFruitObjects2[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDFruitObjects2[k] = gdjs.GameCode.GDFruitObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDFruitObjects2.length = k;
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(18).add(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(1).add(1);
}

{ //Subevents: 
gdjs.GameCode.eventsList4(runtimeScene);} //Subevents end.
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Fruit"), gdjs.GameCode.GDFruitObjects1);

for (gdjs.GameCode.forEachIndex2 = 0;gdjs.GameCode.forEachIndex2 < gdjs.GameCode.GDFruitObjects1.length;++gdjs.GameCode.forEachIndex2) {
gdjs.GameCode.GDFruitObjects2.length = 0;


gdjs.GameCode.forEachTemporary2 = gdjs.GameCode.GDFruitObjects1[gdjs.GameCode.forEachIndex2];
gdjs.GameCode.GDFruitObjects2.push(gdjs.GameCode.forEachTemporary2);
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDFruitObjects2.length;i<l;++i) {
    if ( gdjs.GameCode.GDFruitObjects2[i].getVariableNumber(gdjs.GameCode.GDFruitObjects2[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDFruitObjects2[k] = gdjs.GameCode.GDFruitObjects2[i];
        ++k;
    }
}
gdjs.GameCode.GDFruitObjects2.length = k;
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(18).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(16).sub(12);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Fruit"), gdjs.GameCode.GDFruitObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDFruitObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDFruitObjects1[i].getVariableNumber(gdjs.GameCode.GDFruitObjects1[i].getVariables().getFromIndex(0)) == 1 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDFruitObjects1[k] = gdjs.GameCode.GDFruitObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDFruitObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDFruitObjects1 */
{for(var i = 0, len = gdjs.GameCode.GDFruitObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDFruitObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "crunch.wav", false, 100, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Fruit"), gdjs.GameCode.GDFruitObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDFruitObjects1.length;i<l;++i) {
    if ( gdjs.GameCode.GDFruitObjects1[i].getVariableNumber(gdjs.GameCode.GDFruitObjects1[i].getVariables().getFromIndex(0)) == 2 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDFruitObjects1[k] = gdjs.GameCode.GDFruitObjects1[i];
        ++k;
    }
}
gdjs.GameCode.GDFruitObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.GameCode.GDFruitObjects1 */
{for(var i = 0, len = gdjs.GameCode.GDFruitObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDFruitObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(18).getAsNumber() > runtimeScene.getScene().getVariables().getFromIndex(17).getAsNumber());
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(17).setNumber(runtimeScene.getScene().getVariables().getFromIndex(18).getAsNumber());
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("HealthBar"), gdjs.GameCode.GDHealthBarObjects1);
gdjs.copyArray(runtimeScene.getObjects("ScoreCounter"), gdjs.GameCode.GDScoreCounterObjects1);
{for(var i = 0, len = gdjs.GameCode.GDScoreCounterObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDScoreCounterObjects1[i].SetScore(runtimeScene.getScene().getVariables().getFromIndex(19).getAsNumber(), null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDHealthBarObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHealthBarObjects1[i].SetValue(runtimeScene.getScene().getVariables().getFromIndex(16).getAsNumber(), null);
}
}

{ //Subevents
gdjs.GameCode.eventsList7(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(14).getAsBoolean();
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.GameCode.eventsList9(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(14).getAsBoolean();
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.GameCode.eventsList10(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.systemInfo.hasTouchScreen(runtimeScene);
}
if (isConditionTrue_0) {
{gdjs.evtTools.camera.showLayer(runtimeScene, "TouchUI");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(14).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(14784076);
}
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.GameCode.eventsList11(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TouchDash"), gdjs.GameCode.GDTouchDashObjects1);
gdjs.copyArray(runtimeScene.getObjects("TouchLeftButton"), gdjs.GameCode.GDTouchLeftButtonObjects1);
gdjs.copyArray(runtimeScene.getObjects("TouchRightButton"), gdjs.GameCode.GDTouchRightButtonObjects1);
{for(var i = 0, len = gdjs.GameCode.GDTouchLeftButtonObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDTouchLeftButtonObjects1[i].getBehavior("Opacity").setOpacity(140);
}
}
{for(var i = 0, len = gdjs.GameCode.GDTouchRightButtonObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDTouchRightButtonObjects1[i].getBehavior("Opacity").setOpacity(140);
}
}
{for(var i = 0, len = gdjs.GameCode.GDTouchDashObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDTouchDashObjects1[i].getBehavior("Opacity").setOpacity(140);
}
}
}

}

}

};

gdjs.GameCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.GameCode.GDGameBgObjects1.length = 0;
gdjs.GameCode.GDGameBgObjects2.length = 0;
gdjs.GameCode.GDGameBgObjects3.length = 0;
gdjs.GameCode.GDGameBgObjects4.length = 0;
gdjs.GameCode.GDCatcherObjects1.length = 0;
gdjs.GameCode.GDCatcherObjects2.length = 0;
gdjs.GameCode.GDCatcherObjects3.length = 0;
gdjs.GameCode.GDCatcherObjects4.length = 0;
gdjs.GameCode.GDFruitObjects1.length = 0;
gdjs.GameCode.GDFruitObjects2.length = 0;
gdjs.GameCode.GDFruitObjects3.length = 0;
gdjs.GameCode.GDFruitObjects4.length = 0;
gdjs.GameCode.GDScoreCounterObjects1.length = 0;
gdjs.GameCode.GDScoreCounterObjects2.length = 0;
gdjs.GameCode.GDScoreCounterObjects3.length = 0;
gdjs.GameCode.GDScoreCounterObjects4.length = 0;
gdjs.GameCode.GDHealthBarObjects1.length = 0;
gdjs.GameCode.GDHealthBarObjects2.length = 0;
gdjs.GameCode.GDHealthBarObjects3.length = 0;
gdjs.GameCode.GDHealthBarObjects4.length = 0;
gdjs.GameCode.GDComboTextObjects1.length = 0;
gdjs.GameCode.GDComboTextObjects2.length = 0;
gdjs.GameCode.GDComboTextObjects3.length = 0;
gdjs.GameCode.GDComboTextObjects4.length = 0;
gdjs.GameCode.GDSongTextObjects1.length = 0;
gdjs.GameCode.GDSongTextObjects2.length = 0;
gdjs.GameCode.GDSongTextObjects3.length = 0;
gdjs.GameCode.GDSongTextObjects4.length = 0;
gdjs.GameCode.GDGameOverDialogObjects1.length = 0;
gdjs.GameCode.GDGameOverDialogObjects2.length = 0;
gdjs.GameCode.GDGameOverDialogObjects3.length = 0;
gdjs.GameCode.GDGameOverDialogObjects4.length = 0;
gdjs.GameCode.GDTouchLeftButtonObjects1.length = 0;
gdjs.GameCode.GDTouchLeftButtonObjects2.length = 0;
gdjs.GameCode.GDTouchLeftButtonObjects3.length = 0;
gdjs.GameCode.GDTouchLeftButtonObjects4.length = 0;
gdjs.GameCode.GDTouchRightButtonObjects1.length = 0;
gdjs.GameCode.GDTouchRightButtonObjects2.length = 0;
gdjs.GameCode.GDTouchRightButtonObjects3.length = 0;
gdjs.GameCode.GDTouchRightButtonObjects4.length = 0;
gdjs.GameCode.GDTouchDashObjects1.length = 0;
gdjs.GameCode.GDTouchDashObjects2.length = 0;
gdjs.GameCode.GDTouchDashObjects3.length = 0;
gdjs.GameCode.GDTouchDashObjects4.length = 0;

gdjs.GameCode.eventsList12(runtimeScene);
gdjs.GameCode.GDGameBgObjects1.length = 0;
gdjs.GameCode.GDGameBgObjects2.length = 0;
gdjs.GameCode.GDGameBgObjects3.length = 0;
gdjs.GameCode.GDGameBgObjects4.length = 0;
gdjs.GameCode.GDCatcherObjects1.length = 0;
gdjs.GameCode.GDCatcherObjects2.length = 0;
gdjs.GameCode.GDCatcherObjects3.length = 0;
gdjs.GameCode.GDCatcherObjects4.length = 0;
gdjs.GameCode.GDFruitObjects1.length = 0;
gdjs.GameCode.GDFruitObjects2.length = 0;
gdjs.GameCode.GDFruitObjects3.length = 0;
gdjs.GameCode.GDFruitObjects4.length = 0;
gdjs.GameCode.GDScoreCounterObjects1.length = 0;
gdjs.GameCode.GDScoreCounterObjects2.length = 0;
gdjs.GameCode.GDScoreCounterObjects3.length = 0;
gdjs.GameCode.GDScoreCounterObjects4.length = 0;
gdjs.GameCode.GDHealthBarObjects1.length = 0;
gdjs.GameCode.GDHealthBarObjects2.length = 0;
gdjs.GameCode.GDHealthBarObjects3.length = 0;
gdjs.GameCode.GDHealthBarObjects4.length = 0;
gdjs.GameCode.GDComboTextObjects1.length = 0;
gdjs.GameCode.GDComboTextObjects2.length = 0;
gdjs.GameCode.GDComboTextObjects3.length = 0;
gdjs.GameCode.GDComboTextObjects4.length = 0;
gdjs.GameCode.GDSongTextObjects1.length = 0;
gdjs.GameCode.GDSongTextObjects2.length = 0;
gdjs.GameCode.GDSongTextObjects3.length = 0;
gdjs.GameCode.GDSongTextObjects4.length = 0;
gdjs.GameCode.GDGameOverDialogObjects1.length = 0;
gdjs.GameCode.GDGameOverDialogObjects2.length = 0;
gdjs.GameCode.GDGameOverDialogObjects3.length = 0;
gdjs.GameCode.GDGameOverDialogObjects4.length = 0;
gdjs.GameCode.GDTouchLeftButtonObjects1.length = 0;
gdjs.GameCode.GDTouchLeftButtonObjects2.length = 0;
gdjs.GameCode.GDTouchLeftButtonObjects3.length = 0;
gdjs.GameCode.GDTouchLeftButtonObjects4.length = 0;
gdjs.GameCode.GDTouchRightButtonObjects1.length = 0;
gdjs.GameCode.GDTouchRightButtonObjects2.length = 0;
gdjs.GameCode.GDTouchRightButtonObjects3.length = 0;
gdjs.GameCode.GDTouchRightButtonObjects4.length = 0;
gdjs.GameCode.GDTouchDashObjects1.length = 0;
gdjs.GameCode.GDTouchDashObjects2.length = 0;
gdjs.GameCode.GDTouchDashObjects3.length = 0;
gdjs.GameCode.GDTouchDashObjects4.length = 0;


return;

}

gdjs['GameCode'] = gdjs.GameCode;
