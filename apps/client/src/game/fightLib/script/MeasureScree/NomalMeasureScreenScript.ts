// Gerado de `fightLib/script/MeasureScree/NomalMeasureScreenScript.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { BaseScript } from "../BaseScript";
import { PopupFrameCommand } from "../../command/PopupFrameCommand";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { CreateMonsterCommand } from "../../command/CreateMonsterCommand";
import { TimeCommand } from "../../command/TimeCommand";
import type { BaseFightLibCommand } from "../../command/BaseFightLibCommand";

export class NomalMeasureScreenScript extends BaseScript {
  constructor(param1: any) {
    super(param1);
  }

  initializeScript(): void {
    var _loc1_: BaseFightLibCommand = new PopupFrameCommand(LanguageMgr.GetTranslation("tank.command.fightLibCommands.script.MeasureScree.NomalMeasureScreenScript.command2"));
    _loc1_.excuteFunArr.push($as(this._host.blockSmallMap, "Function"));
    var _loc2_: CreateMonsterCommand = new CreateMonsterCommand();
    var _loc3_: TimeCommand = new TimeCommand(2000);
    _loc3_.completeFunArr.push(this._host.leftJustifyWithPlayer);
    _loc3_.completeFunArr.push($as(this._host.addRedPointInSmallMap, "Function"));
    _loc3_.undoFunArr.push($as(this._host.removeRedPointInSmallMap, "Function"));
    var _loc4_: BaseFightLibCommand = new PopupFrameCommand(LanguageMgr.GetTranslation("tank.command.fightLibCommands.script.MeasureScree.NomalMeasureScreenScript.command4"));
    var _loc5_: BaseFightLibCommand = new PopupFrameCommand(LanguageMgr.GetTranslation("tank.command.fightLibCommands.script.MeasureScree.NomalMeasureScreenScript.command5"), LanguageMgr.GetTranslation("tank.command.fightLibCommands.script.MeasureScree.understood"), null, LanguageMgr.GetTranslation("tank.command.fightLibCommands.script.MeasureScree.watchAgain"), $m(this, "restart"), true, true);
    _loc5_.excuteFunArr.push($as(this._host.leftJustifyWithRedPoint, "Function"));
    _loc5_.completeFunArr.push($as(this._host.removeRedPointInSmallMap, "Function"));
    _loc5_.completeFunArr.push($as(this._host.activeSmallMap, "Function"));
    this._commonds.push(_loc1_);
    this._commonds.push(_loc2_);
    this._commonds.push(_loc3_);
    this._commonds.push(_loc4_);
    this._commonds.push(_loc5_);
    super.initializeScript();
  }

  start(): void {
    this._host.sendClientScriptStart();
    super.start();
  }

  finish(): void {
    super.finish();
    this._host.sendClientScriptEnd();
    this._host.enableExist();
  }

}
$class(NomalMeasureScreenScript, "fightLib.script.MeasureScree.NomalMeasureScreenScript");
