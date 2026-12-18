gdjs.Vete_32alvCode = {};
gdjs.Vete_32alvCode.localVariables = [];
gdjs.Vete_32alvCode.idToCallbackMap = new Map();
gdjs.Vete_32alvCode.GDPistolaObjects1= [];
gdjs.Vete_32alvCode.GDPistolaObjects2= [];
gdjs.Vete_32alvCode.GDPistolaObjects3= [];


gdjs.Vete_32alvCode.asyncCallback14853572 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Vete_32alvCode.localVariables);
{gdjs.evtTools.runtimeScene.stopGame(runtimeScene);
}
gdjs.Vete_32alvCode.localVariables.length = 0;
}
gdjs.Vete_32alvCode.idToCallbackMap.set(14853572, gdjs.Vete_32alvCode.asyncCallback14853572);
gdjs.Vete_32alvCode.eventsList0 = function(runtimeScene, asyncObjectsList) {

{


{
const parentAsyncObjectsList = asyncObjectsList;
{
const asyncObjectsList = gdjs.LongLivedObjectsList.from(parentAsyncObjectsList);
asyncObjectsList.backupLocalVariablesContainers(gdjs.Vete_32alvCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.3), (runtimeScene) => (gdjs.Vete_32alvCode.asyncCallback14853572(runtimeScene, asyncObjectsList)), 14853572, asyncObjectsList);
}
}

}


};gdjs.Vete_32alvCode.asyncCallback14852444 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Vete_32alvCode.localVariables);
gdjs.copyArray(runtimeScene.getObjects("Pistola"), gdjs.Vete_32alvCode.GDPistolaObjects2);
{gdjs.evtTools.sound.playSound(runtimeScene, "awp_02.wav", false, 100, 1);
}
{for(var i = 0, len = gdjs.Vete_32alvCode.GDPistolaObjects2.length ;i < len;++i) {
    gdjs.Vete_32alvCode.GDPistolaObjects2[i].getBehavior("ShakeObject_PositionAngleScale").ShakeObject_PositionAngleScale(1, 10, 10, 0, 0, 0, false, null);
}
}
{for(var i = 0, len = gdjs.Vete_32alvCode.GDPistolaObjects2.length ;i < len;++i) {
    gdjs.Vete_32alvCode.GDPistolaObjects2[i].setY(gdjs.Vete_32alvCode.GDPistolaObjects2[i].getY() + (20));
}
}

{ //Subevents
gdjs.Vete_32alvCode.eventsList0(runtimeScene, asyncObjectsList);} //End of subevents
gdjs.Vete_32alvCode.localVariables.length = 0;
}
gdjs.Vete_32alvCode.idToCallbackMap.set(14852444, gdjs.Vete_32alvCode.asyncCallback14852444);
gdjs.Vete_32alvCode.eventsList1 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Vete_32alvCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(6.21), (runtimeScene) => (gdjs.Vete_32alvCode.asyncCallback14852444(runtimeScene, asyncObjectsList)), 14852444, asyncObjectsList);
}
}

}


};gdjs.Vete_32alvCode.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {

{ //Subevents
gdjs.Vete_32alvCode.eventsList1(runtimeScene);} //End of subevents
}

}


};

gdjs.Vete_32alvCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Vete_32alvCode.GDPistolaObjects1.length = 0;
gdjs.Vete_32alvCode.GDPistolaObjects2.length = 0;
gdjs.Vete_32alvCode.GDPistolaObjects3.length = 0;

gdjs.Vete_32alvCode.eventsList2(runtimeScene);
gdjs.Vete_32alvCode.GDPistolaObjects1.length = 0;
gdjs.Vete_32alvCode.GDPistolaObjects2.length = 0;
gdjs.Vete_32alvCode.GDPistolaObjects3.length = 0;


return;

}

gdjs['Vete_32alvCode'] = gdjs.Vete_32alvCode;
