// Gerado de `fightLib/script/MeasureScree/EasyMeasureScreenScript.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { BaseScript } from "../BaseScript";
import { PopUpFrameWaitCommand } from "../../command/PopUpFrameWaitCommand";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { PopupFrameCommand } from "../../command/PopupFrameCommand";
import { ImmediateCommand } from "../../command/ImmediateCommand";
import { TimeCommand } from "../../command/TimeCommand";
import { CreateMonsterCommand } from "../../command/CreateMonsterCommand";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { BaseFightLibCommand } from "../../command/BaseFightLibCommand";

export class EasyMeasureScreenScript extends BaseScript {
  declare _arrow: MovieClip;

  constructor(param1: any) {
    super(param1);
  }

  initializeScript(): void {
    var _loc1_: BaseFightLibCommand = new PopUpFrameWaitCommand(LanguageMgr.GetTranslation("tank.command.fightLibCommands.script.MeasureScree.EasyMeasureScreenScript.command2"), $m(this, "clearMaskAndArrow"), null, null, null, null, false, false);
    _loc1_.excuteFunArr.push($m(this, "drawMaskAndWait"));
    var _loc2_: BaseFightLibCommand = new PopupFrameCommand(LanguageMgr.GetTranslation("tank.command.fightLibCommands.script.MeasureScree.EasyMeasureScreenScript.command2"));
    var _loc3_: BaseFightLibCommand = new ImmediateCommand();
    _loc3_.excuteFunArr.push($as(this._host.splitSmallMapDrager, "Function"));
    var _loc4_: BaseFightLibCommand = new PopupFrameCommand(LanguageMgr.GetTranslation("tank.command.fightLibCommands.script.MeasureScree.EasyMeasureScreenScript.command5"));
    var _loc5_: BaseFightLibCommand = new TimeCommand(11000);
    _loc5_.excuteFunArr.push($as(this._host.shineText, "Function"));
    var _loc6_: CreateMonsterCommand = new CreateMonsterCommand();
    _loc6_.excuteFunArr.push($as(this._host.blockSmallMap, "Function"));
    var _loc7_: BaseFightLibCommand = new PopupFrameCommand(LanguageMgr.GetTranslation("tank.command.fightLibCommands.script.MeasureScree.EasyMeasureScreenScript.command7"));
    var _loc8_: BaseFightLibCommand = new TimeCommand(7500);
    _loc8_.excuteFunArr.push($as(this._host.shineText2, "Function"));
    var _loc9_: BaseFightLibCommand = new PopupFrameCommand(LanguageMgr.GetTranslation("tank.command.fightLibCommands.script.MeasureScree.EasyMeasureScreenScript.command9"), LanguageMgr.GetTranslation("tank.command.fightLibCommands.script.MeasureScree.understood"), null, LanguageMgr.GetTranslation("tank.command.fightLibCommands.script.MeasureScree.watchAgain"), $m(this, "restart"), true, true);
    _loc9_.completeFunArr.push($as(this._host.activeSmallMap, "Function"));
    _loc9_.undoFunArr.push($as(this._host.restoreText, "Function"));
    _loc9_.undoFunArr.push($as(this._host.hideSmallMapSplit, "Function"));
    _loc9_.undoFunArr.push($as(this._host.activeSmallMap, "Function"));
    this._commonds.push(_loc1_);
    this._commonds.push(_loc2_);
    this._commonds.push(_loc3_);
    this._commonds.push(_loc6_);
    this._commonds.push(_loc4_);
    this._commonds.push(_loc5_);
    this._commonds.push(_loc7_);
    this._commonds.push(_loc8_);
    this._commonds.push(_loc9_);
    super.initializeScript();
  }

  start(): void {
    this._host.sendClientScriptStart();
    super.start();
  }

  drawMaskAndWait(): void {
    this._host.drawMasks();
    this._arrow = ComponentFactory.Instance.creatCustomObject("fightLib.GreenArrow");
    this._host.screanAddEvent();
    LayerManager.Instance.addToLayer(this._arrow, LayerManager.STAGE_DYANMIC_LAYER);
  }

  clearMaskAndArrow(): void {
    this._host.clearMask();
    this._arrow.stop();
    if (this._arrow.parent) {
      this._arrow.parent.removeChild(this._arrow);
    }
  }

  splitSmallMapDrager(): void {
    this._host.splitSmallMapDrager();
  }

  finish(): void {
    super.finish();
    this._host.sendClientScriptEnd();
    this._host.enableExist();
  }

}
$class(EasyMeasureScreenScript, "fightLib.script.MeasureScree.EasyMeasureScreenScript", {
  fields(this: EasyMeasureScreenScript) {
    this._arrow ??= null;
  },
});
