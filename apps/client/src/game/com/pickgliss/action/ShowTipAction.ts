// Gerado de `com/pickgliss/action/ShowTipAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $is } from "@ddt/flash/as3";
import { BaseAction } from "./BaseAction";
import { ComponentSetting } from "../ui/ComponentSetting";
import { LayerManager } from "../ui/LayerManager";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class ShowTipAction extends BaseAction {
  declare _tip: DisplayObject;
  declare _sound: string;

  constructor(param1: DisplayObject, param2: string = null) {
    super();
    this._tip = param1;
    this._sound = param2;
  }

  act(): void {
    if (this._sound && $is(ComponentSetting.PLAY_SOUND_FUNC, "Function")) {
      ComponentSetting.PLAY_SOUND_FUNC(this._sound);
    }
    LayerManager.Instance.addToLayer(this._tip, LayerManager.GAME_TOP_LAYER, false, LayerManager.NONE_BLOCKGOUND, false);
  }

}
$class(ShowTipAction, "com.pickgliss.action.ShowTipAction", {
  fields(this: ShowTipAction) {
    this._tip ??= null;
    this._sound ??= null;
  },
});
