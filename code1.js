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


gdjs.GameCode.userFunc0xad03b8 = function GDJSInlineCode(runtimeScene) {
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
};
gdjs.GameCode.eventsList0 = function(runtimeScene) {

{


gdjs.GameCode.userFunc0xad03b8(runtimeScene);

}


};gdjs.GameCode.userFunc0xdd84d8 = function GDJSInlineCode(runtimeScene) {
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
        ff.setY(600 - (hit - t) * oc2.fallSpeed);
      }
    }
  }
};
gdjs.GameCode.eventsList1 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Catcher"), gdjs.GameCode.GDCatcherObjects3);
gdjs.copyArray(gdjs.GameCode.GDFruitObjects2, gdjs.GameCode.GDFruitObjects3);


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameCode.GDFruitObjects3.length;i<l;++i) {
    if ( gdjs.GameCode.GDFruitObjects3[i].getY() >= 600 ) {
        isConditionTrue_0 = true;
        gdjs.GameCode.GDFruitObjects3[k] = gdjs.GameCode.GDFruitObjects3[i];
        ++k;
    }
}
gdjs.GameCode.GDFruitObjects3.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.GameCode.GDFruitObjects3.length === 0 ) ? 0 :gdjs.GameCode.GDFruitObjects3[0].getCenterXInScene()) >= (( gdjs.GameCode.GDCatcherObjects3.length === 0 ) ? 0 :gdjs.GameCode.GDCatcherObjects3[0].getPointX("")));
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = ((( gdjs.GameCode.GDFruitObjects3.length === 0 ) ? 0 :gdjs.GameCode.GDFruitObjects3[0].getCenterXInScene()) <= (( gdjs.GameCode.GDCatcherObjects3.length === 0 ) ? 0 :gdjs.GameCode.GDCatcherObjects3[0].getPointX("")) + (( gdjs.GameCode.GDCatcherObjects3.length === 0 ) ? 0 :gdjs.GameCode.GDCatcherObjects3[0].getWidth()));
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
    if ( gdjs.GameCode.GDFruitObjects3[i].getY() > 760 ) {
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


};gdjs.GameCode.eventsList2 = function(runtimeScene) {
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
{runtimeScene.getScene().getVariables().getFromIndex(15).add(30);
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
{runtimeScene.getScene().getVariables().getFromIndex(15).add(10);
}
elseEventsChainSatisfied = true;
}
}

}

}

};gdjs.GameCode.eventsList3 = function(runtimeScene) {

};gdjs.GameCode.eventsList4 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("GameOverDialog"), gdjs.GameCode.GDGameOverDialogObjects1);
{for(var i = 0, len = gdjs.GameCode.GDGameOverDialogObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDGameOverDialogObjects1[i].SetScore(runtimeScene.getScene().getVariables().getFromIndex(15).getAsNumber(), null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDGameOverDialogObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDGameOverDialogObjects1[i].SetBestScore(runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber(), null);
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


};gdjs.GameCode.eventsList5 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(14).getAsNumber() >= 2);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ComboText"), gdjs.GameCode.GDComboTextObjects2);
{for(var i = 0, len = gdjs.GameCode.GDComboTextObjects2.length ;i < len;++i) {
    gdjs.GameCode.GDComboTextObjects2[i].getBehavior("Text").setText("COMBO  x" + gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(14).getAsNumber()));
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
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(10).getAsBoolean();
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.GameCode.eventsList4(runtimeScene);} //End of subevents
}

}

}

};gdjs.GameCode.eventsList6 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(15).getAsNumber() > runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber());
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(6).setNumber(runtimeScene.getScene().getVariables().getFromIndex(15).getAsNumber());
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("GameOverDialog"), gdjs.GameCode.GDGameOverDialogObjects1);
{for(var i = 0, len = gdjs.GameCode.GDGameOverDialogObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDGameOverDialogObjects1[i].SetScore(runtimeScene.getScene().getVariables().getFromIndex(15).getAsNumber(), null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDGameOverDialogObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDGameOverDialogObjects1[i].SetBestScore(runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber(), null);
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
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(12).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(10).setBoolean(true);
}
{runtimeScene.getScene().getVariables().getFromIndex(7).setString("Game over");
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(11).getAsNumber() >= runtimeScene.getScene().getVariables().getFromIndex(9).getAsNumber());
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(9).getAsNumber() > 1);
}
}
if (!elseEventsChainSatisfied && isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(10).setBoolean(true);
}
{runtimeScene.getScene().getVariables().getFromIndex(7).setString("Song clear!");
}
elseEventsChainSatisfied = true;
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(10).getAsBoolean();
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.GameCode.eventsList6(runtimeScene);} //End of subevents
}

}

}

};gdjs.GameCode.eventsList8 = function(runtimeScene) {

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


};gdjs.GameCode.eventsList9 = function(runtimeScene) {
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


gdjs.GameCode.userFunc0xdd84d8(runtimeScene);

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("SongText"), gdjs.GameCode.GDSongTextObjects1);
{for(var i = 0, len = gdjs.GameCode.GDSongTextObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDSongTextObjects1[i].getBehavior("Text").setText(runtimeScene.getScene().getVariables().getFromIndex(8).getAsString());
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
gdjs.GameCode.eventsList1(runtimeScene);} //Subevents end.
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
{runtimeScene.getScene().getVariables().getFromIndex(14).add(1);
}

{ //Subevents: 
gdjs.GameCode.eventsList2(runtimeScene);} //Subevents end.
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
{runtimeScene.getScene().getVariables().getFromIndex(14).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(12).sub(12);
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
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(14).getAsNumber() > runtimeScene.getScene().getVariables().getFromIndex(13).getAsNumber());
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(13).setNumber(runtimeScene.getScene().getVariables().getFromIndex(14).getAsNumber());
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("HealthBar"), gdjs.GameCode.GDHealthBarObjects1);
gdjs.copyArray(runtimeScene.getObjects("ScoreCounter"), gdjs.GameCode.GDScoreCounterObjects1);
{for(var i = 0, len = gdjs.GameCode.GDScoreCounterObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDScoreCounterObjects1[i].SetScore(runtimeScene.getScene().getVariables().getFromIndex(15).getAsNumber(), null);
}
}
{for(var i = 0, len = gdjs.GameCode.GDHealthBarObjects1.length ;i < len;++i) {
    gdjs.GameCode.GDHealthBarObjects1[i].SetValue(runtimeScene.getScene().getVariables().getFromIndex(12).getAsNumber(), null);
}
}

{ //Subevents
gdjs.GameCode.eventsList5(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(10).getAsBoolean();
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.GameCode.eventsList7(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(10).getAsBoolean();
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.GameCode.eventsList8(runtimeScene);} //End of subevents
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

gdjs.GameCode.eventsList9(runtimeScene);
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


return;

}

gdjs['GameCode'] = gdjs.GameCode;
