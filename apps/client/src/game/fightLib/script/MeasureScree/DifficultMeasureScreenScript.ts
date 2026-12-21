// Gerado de `fightLib/script/MeasureScree/DifficultMeasureScreenScript.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { BaseScript } from "../BaseScript";
import { PopupFrameCommand } from "../../command/PopupFrameCommand";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { CreateMonsterCommand } from "../../command/CreateMonsterCommand";
import { TimeCommand } from "../../command/TimeCommand";
import type { BaseFightLibCommand } from "../../command/BaseFightLibCommand";

export class DifficultMeasureScreenScript extends BaseScript {
  constructor(param1: any) {
    super(param1);
  }

  initializeScript(): void {
    var _loc1_: BaseFightLibCommand = new PopupFrameCommand(LanguageMgr.GetTranslation("tank.command.fightLibCommands.script.MeasureScree.DifficultMeasureScreenScript.command2"));
    var _loc2_: CreateMonsterCommand = new CreateMonsterCommand();
    var _loc3_: TimeCommand = new TimeCommand(2000);
    _loc3_.completeFunArr.push(this._host.leftJustifyWithPlayer);
    var _loc4_: BaseFightLibCommand = new PopupFrameCommand(LanguageMgr.GetTranslation("tank.command.fightLibCommands.script.MeasureScree.DifficultMeasureScreenScript.command4"), LanguageMgr.GetTranslation("tank.command.fightLibCommands.script.MeasureScree.understood"), null, LanguageMgr.GetTranslation("tank.command.fightLibCommands.script.MeasureScree.watchAgain"), $m(this, "restart"), true, true);
    _loc4_.excuteFunArr.push($as(this._host.leftJustifyWithPlayer, "Function"));
    this._commonds.push(_loc1_);
    this._commonds.push(_loc2_);
    this._commonds.push(_loc3_);
    this._commonds.push(_loc4_);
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
$class(DifficultMeasureScreenScript, "fightLib.script.MeasureScree.DifficultMeasureScreenScript");
