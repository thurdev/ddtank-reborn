// Gerado de `fightLib/command/PopupFrameCommand.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseFightLibCommand } from "./BaseFightLibCommand";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { FightLibAlertView } from "../view/FightLibAlertView";

export class PopupFrameCommand extends BaseFightLibCommand {
  declare _frame: FightLibAlertView;
  declare _callBack: Function;
  declare _okLable: string;
  declare _cancelLabel: string;
  declare _cancelFunc: Function;

  constructor(param1: string, param2: string = "", param3: Function = null, param4: string = "", param5: Function = null, param6: boolean = true, param7: boolean = false, param8: any[] = null) {
    super();
    this._frame = ComponentFactory.Instance.creatCustomObject("fightLib.view.FightLibAlertView", [param1, param2, $m(this, "finish"), param4, param5, param6, param7, param8]);
    this._callBack = param3;
    this._okLable = param2;
    this._cancelLabel = param4;
    this._cancelFunc = param5;
  }

  excute(): void {
    super.excute();
    this._frame.show();
  }

  finish(): void {
    if (this._callBack != null) {
      this._callBack();
    }
    this._frame.hide();
    super.finish();
  }

  undo(): void {
    this._frame.hide();
    super.undo();
  }

  dispose(): void {
    if (this._frame) {
      this._frame.hide();
      ObjectUtils.disposeObject(this._frame);
      this._frame = null;
    }
    this._callBack = null;
    super.dispose();
  }

}
$class(PopupFrameCommand, "fightLib.command.PopupFrameCommand", {
  fields(this: PopupFrameCommand) {
    this._frame ??= null;
    this._callBack ??= null;
    this._okLable ??= null;
    this._cancelLabel ??= null;
    this._cancelFunc ??= null;
  },
});
