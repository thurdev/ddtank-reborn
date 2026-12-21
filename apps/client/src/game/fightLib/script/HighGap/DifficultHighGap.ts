// Gerado de `fightLib/script/HighGap/DifficultHighGap.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseScript } from "../BaseScript";
import { PopupFrameCommand } from "../../command/PopupFrameCommand";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import type { BaseFightLibCommand } from "../../command/BaseFightLibCommand";

export class DifficultHighGap extends BaseScript {
  constructor(param1: any) {
    super(param1);
  }

  initializeScript(): void {
    var _loc1_: BaseFightLibCommand = new PopupFrameCommand(LanguageMgr.GetTranslation("tank.command.fightLibCommands.script.HighGap.DifficultHighGap.command1"), LanguageMgr.GetTranslation("tank.command.fightLibCommands.script.MeasureScree.startTrain"), $m(this, "startTrain"));
    this._commonds.push(_loc1_);
    super.initializeScript();
  }

  startTrain(): void {
    this._host.continueGame();
    this._host.skip();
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
$class(DifficultHighGap, "fightLib.script.HighGap.DifficultHighGap");
