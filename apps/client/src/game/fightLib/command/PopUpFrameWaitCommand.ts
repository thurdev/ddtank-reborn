// Gerado de `fightLib/command/PopUpFrameWaitCommand.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { WaittingCommand } from "./WaittingCommand";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { FightLibAlertView } from "../view/FightLibAlertView";

export class PopUpFrameWaitCommand extends WaittingCommand {
  declare _frame: FightLibAlertView;

  constructor(param1: string, param2: Function, param3: string = "", param4: Function = null, param5: string = "", param6: Function = null, param7: boolean = true, param8: boolean = false) {
    super(param2);
    this._frame = ComponentFactory.Instance.creatCustomObject("fightLib.view.FightLibAlertView", [param1, param3, $m(this, "finish"), param5, param6, param7, param8]);
  }

  excute(): void {
    this._frame.show();
    super.excute();
  }

  undo(): void {
    this._frame.hide();
    super.undo();
  }

  finish(): void {
    super.finish();
    this._frame.hide();
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._frame);
    this._frame = null;
    super.dispose();
  }

}
$class(PopUpFrameWaitCommand, "fightLib.command.PopUpFrameWaitCommand", {
  fields(this: PopUpFrameWaitCommand) {
    this._frame ??= null;
  },
});
