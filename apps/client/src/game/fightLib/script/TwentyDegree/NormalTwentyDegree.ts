// Gerado de `fightLib/script/TwentyDegree/NormalTwentyDegree.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { BaseScript } from "../BaseScript";
import { PopupFrameCommand } from "../../command/PopupFrameCommand";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import type { BaseFightLibCommand } from "../../command/BaseFightLibCommand";

export class NormalTwentyDegree extends BaseScript {
  constructor(param1: any) {
    super(param1);
  }

  initializeScript(): void {
    var _loc1_: BaseFightLibCommand = new PopupFrameCommand(LanguageMgr.GetTranslation("tank.command.fightLibCommands.script.MeasureScree.NormalTwentyDegree.command2"), LanguageMgr.GetTranslation("tank.command.fightLibCommands.script.MeasureScree.startTrain"), $m(this, "startTrain"));
    _loc1_.excuteFunArr.push($as(this._host.showPowerTable2, "Function"));
    _loc1_.undoFunArr.push($as(this._host.hidePowerTable, "Function"));
    this._commonds.push(_loc1_);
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
$class(NormalTwentyDegree, "fightLib.script.TwentyDegree.NormalTwentyDegree");
