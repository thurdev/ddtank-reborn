// Gerado de `fightLib/script/TwentyDegree/EasyTwentyDegree.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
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

export class EasyTwentyDegree extends BaseScript {
  declare _arr: any[];

  constructor(param1: any) {
    super(param1);
  }

  initializeScript(): void {
    var _loc1_: BaseFightLibCommand = new PopupFrameCommand(LanguageMgr.GetTranslation("tank.command.fightLibCommands.script.MeasureScree.EasyTwentyDegree.command1"), "", null, "", null, true, false, this._arr);
    var _loc2_: BaseFightLibCommand = new PopupFrameCommand(LanguageMgr.GetTranslation("tank.command.fightLibCommands.script.MeasureScree.EasyTwentyDegree.command2"));
    var _loc3_: BaseFightLibCommand = new PopupFrameCommand(LanguageMgr.GetTranslation("tank.command.fightLibCommands.script.MeasureScree.EasyTwentyDegree.command4"));
    _loc3_.excuteFunArr.push($as(this._host.showPowerTable1, "Function"));
    _loc3_.undoFunArr.push($as(this._host.hidePowerTable, "Function"));
    var _loc4_: PopupFrameCommand = new PopupFrameCommand(LanguageMgr.GetTranslation("tank.command.fightLibCommands.script.MeasureScree.EasyTwentyDegree.command6"), null);
    var _loc5_: ImmediateCommand = new ImmediateCommand();
    _loc5_.excuteFunArr.push($as(this._host.splitSmallMapDrager, "Function"));
    _loc5_.completeFunArr.push($as(this._host.openShowTurn, "Function"));
    _loc5_.completeFunArr.push($as(this._host.skip, "Function"));
    var _loc6_: CreateMonsterCommand = new CreateMonsterCommand();
    _loc6_.excuteFunArr.push($as(this._host.waitAttack, "Function"));
    var _loc7_: WaittingCommand = new WaittingCommand(null);
    var _loc8_: BaseFightLibCommand = new PopupFrameCommand(LanguageMgr.GetTranslation("tank.command.fightLibCommands.script.MeasureScree.EasyTwentyDegree.command7"), LanguageMgr.GetTranslation("tank.command.fightLibCommands.script.MeasureScree.startTrain"), $m(this, "startTrain"), LanguageMgr.GetTranslation("tank.command.fightLibCommands.script.MeasureScree.watchAgain"), $m(this, "restart"), true, true);
    _loc8_.excuteFunArr.push($as(this._host.closeShowTurn, "Function"));
    _loc8_.undoFunArr.push($as(this._host.hideSmallMapSplit, "Function"));
    this._commonds.push(_loc1_);
    this._commonds.push(_loc2_);
    this._commonds.push(_loc3_);
    this._commonds.push(_loc4_);
    this._commonds.push(_loc5_);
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

  next(): void {
    var _loc1_: BaseFightLibCommand = null;
    if (this._index < this._commonds.length) {
      _loc1_ = this._commonds[this._index++];
      _loc1_.excute();
    }
    else {
      this.finish();
    }
  }

}
$class(EasyTwentyDegree, "fightLib.script.TwentyDegree.EasyTwentyDegree", {
  fields(this: EasyTwentyDegree) {
    this._arr ??= null;
    this._arr = new Array(WeaponId.WeaponA, WeaponId.WeaponB, WeaponId.WeaponC, WeaponId.WeaponD, WeaponId.WeaponE, WeaponId.WeaponF);
  },
});
