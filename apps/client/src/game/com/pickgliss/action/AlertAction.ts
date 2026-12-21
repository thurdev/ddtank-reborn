// Gerado de `com/pickgliss/action/AlertAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $is } from "@ddt/flash/as3";
import { BaseAction } from "./BaseAction";
import { ComponentSetting } from "../ui/ComponentSetting";
import { LayerManager } from "../ui/LayerManager";
import { StageReferance } from "../toplevel/StageReferance";
import type { BaseAlerFrame } from "../ui/controls/alert/BaseAlerFrame";

export class AlertAction extends BaseAction {
  declare _alert: BaseAlerFrame;
  declare _layerType: number;
  declare _blockBackgound: number;
  declare _soundStr: string;
  declare _center: boolean;

  constructor(param1: BaseAlerFrame, param2: number, param3: number, param4: string = null, param5: boolean = true) {
    param2 |= 0; param3 |= 0;
    super();
    this._alert = param1;
    this._layerType = param2;
    this._blockBackgound = param3;
    this._soundStr = param4;
    this._center = param5;
  }

  act(): void {
    if (this._soundStr && $is(ComponentSetting.PLAY_SOUND_FUNC, "Function")) {
      ComponentSetting.PLAY_SOUND_FUNC(this._soundStr);
    }
    LayerManager.Instance.addToLayer(this._alert, this._layerType, this._alert.info.frameCenter, this._blockBackgound);
    StageReferance.stage.focus = this._alert;
  }

}
$class(AlertAction, "com.pickgliss.action.AlertAction", {
  fields(this: AlertAction) {
    this._alert ??= null;
    this._layerType ??= 0;
    this._blockBackgound ??= 0;
    this._soundStr ??= null;
    this._center ??= false;
  },
});
