// Gerado de `fightLib/script/SixtyDegree/EasySixtyDegreeScript.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { BaseScript } from "../BaseScript";
import { PopupFrameCommand } from "../../command/PopupFrameCommand";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ImmediateCommand } from "../../command/ImmediateCommand";
import { CreateMonsterCommand } from "../../command/CreateMonsterCommand";
import { WaittingCommand } from "../../command/WaittingCommand";
import { WeaponId } from "../../WeaponId";
import type { BaseFightLibCommand } from "../../command/BaseFightLibCommand";

export class EasySixtyDegreeScript extends BaseScript {
  declare _arr: any[];

  constructor(param1: any) {
    super(param1);
  }

  initializeScript(): void {
    var _loc1_: BaseFightLibCommand = new PopupFrameCommand(LanguageMgr.GetTranslation("tank.command.fightLibCommands.script.SixtyDegree.EasySixtyDegreeScript.command1"), "", null, "", null, true, false, this._arr);
    var _loc2_: BaseFightLibCommand = new PopupFrameCommand(LanguageMgr.GetTranslation("tank.command.fightLibCommands.script.SixtyDegree.EasySixtyDegreeScript.command2"), null, this._host.showPowerTable3);
    _loc2_.undoFunArr.push($as(this._host.hidePowerTable, "Function"));
    var _loc3_: BaseFightLibCommand = new PopupFrameCommand(LanguageMgr.GetTranslation("tank.command.fightLibCommands.script.SixtyDegree.EasySixtyDegreeScript.command4"));
    var _loc4_: PopupFrameCommand = new PopupFrameCommand(LanguageMgr.GetTranslation("tank.command.fightLibCommands.script.SixtyDegree.EasySixtyDegreeScript.command6"));
    var _loc5_: ImmediateCommand = new ImmediateCommand();
    _loc4_.completeFunArr.push($as(this._host.openShowTurn, "Function"));
    _loc4_.completeFunArr.push($as(this._host.skip, "Function"));
    var _loc6_: CreateMonsterCommand = new CreateMonsterCommand();
    _loc6_.excuteFunArr.push($as(this._host.waitAttack, "Function"));
    var _loc7_: WaittingCommand = new WaittingCommand(null);
    var _loc8_: BaseFightLibCommand = new PopupFrameCommand(LanguageMgr.GetTranslation("tank.command.fightLibCommands.script.SixtyDegree.EasySixtyDegreeScript.command7"), LanguageMgr.GetTranslation("tank.command.fightLibCommands.script.MeasureScree.startTrain"), $m(this, "startTrain"), LanguageMgr.GetTranslation("tank.command.fightLibCommands.script.MeasureScree.watchAgain"), $m(this, "restart"), true, true);
    _loc8_.excuteFunArr.push($as(this._host.closeShowTurn, "Function"));
    this._commonds.push(_loc1_);
    this._commonds.push(_loc2_);
    this._commonds.push(_loc3_);
    this._commonds.push(_loc4_);
    this._commonds.push(_loc6_);
    this._commonds.push(_loc7_);
    this._commonds.push(_loc8_);
    super.initializeScript();
  }

  startTrain(): void {
    this._host.continueGame();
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
$class(EasySixtyDegreeScript, "fightLib.script.SixtyDegree.EasySixtyDegreeScript", {
  fields(this: EasySixtyDegreeScript) {
    this._arr ??= null;
    this._arr = new Array(WeaponId.WeaponH, WeaponId.WeaponG, WeaponId.WeaponD, WeaponId.WeaponI);
  },
});
