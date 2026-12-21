// Gerado de `fightLib/script/TwentyDegree/DifficultTwentyDegree.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseScript } from "../BaseScript";
import { PopupFrameCommand } from "../../command/PopupFrameCommand";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import type { BaseFightLibCommand } from "../../command/BaseFightLibCommand";

export class DifficultTwentyDegree extends BaseScript {
  constructor(param1: any) {
    super(param1);
  }

  initializeScript(): void {
    var _loc1_: BaseFightLibCommand = new PopupFrameCommand(LanguageMgr.GetTranslation("tank.command.fightLibCommands.script.MeasureScree.DifficultTwentyDegree.command1"));
    var _loc2_: BaseFightLibCommand = new PopupFrameCommand(LanguageMgr.GetTranslation("tank.command.fightLibCommands.script.MeasureScree.DifficultTwentyDegree.command2"), LanguageMgr.GetTranslation("tank.command.fightLibCommands.script.MeasureScree.startTrain"), $m(this, "startTrain"));
    this._commonds.push(_loc1_);
    this._commonds.push(_loc2_);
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
$class(DifficultTwentyDegree, "fightLib.script.TwentyDegree.DifficultTwentyDegree");
