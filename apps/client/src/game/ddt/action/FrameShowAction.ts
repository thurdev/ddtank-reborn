// Gerado de `ddt/action/FrameShowAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $is, $pre } from "@ddt/flash/as3";
import { BaseAction } from "../../com/pickgliss/action/BaseAction";

export class FrameShowAction extends BaseAction {
  declare _frame: any;
  declare _showFun: Function;

  constructor(param1: any, param2: Function = null, param3: number = 0) {
    param3 >>>= 0;
    var $pre__frame: any = null;
    $pre__frame = param1;
    var $pre__showFun: Function = null;
    $pre__showFun = param2;
    super(...$pre(new.target, { "_frame": $pre__frame, "_showFun": $pre__showFun }, [param3]) as [any]);
  }

  act(): void {
    if ($is(this._showFun, "Function")) {
      this._showFun();
    }
    else {
      this._frame.show();
    }
    super.act();
  }

}
$class(FrameShowAction, "ddt.action.FrameShowAction", {
  fields(this: FrameShowAction) {
    this._frame ??= null;
    this._showFun ??= null;
  },
});
