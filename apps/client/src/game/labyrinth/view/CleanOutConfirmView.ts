// Gerado de `labyrinth/view/CleanOutConfirmView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { SimpleAlert } from "../../com/pickgliss/ui/controls/alert/SimpleAlert";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";

export class CleanOutConfirmView extends SimpleAlert {
  declare _vip6cut: Bitmap;
  declare _vip9cut: Bitmap;

  constructor() {
    super();
  }

  set info(param1: AlertInfo) {
    super.info = param1;
    this._vip6cut = ComponentFactory.Instance.creat("ddt.labyrinth.CleanOutFrame.VIP6cut");
    this.addToContent(this._vip6cut);
    this._vip9cut = ComponentFactory.Instance.creat("ddt.labyrinth.CleanOutFrame.VIP9cut");
    this.addToContent(this._vip9cut);
  }

  onProppertiesUpdate(): void {
    super.onProppertiesUpdate();
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._vip6cut);
    this._vip6cut = null;
    ObjectUtils.disposeObject(this._vip9cut);
    this._vip9cut = null;
    super.dispose();
  }

}
$class(CleanOutConfirmView, "labyrinth.view.CleanOutConfirmView", {
  fields(this: CleanOutConfirmView) {
    this._vip6cut ??= null;
    this._vip9cut ??= null;
  },
  describe: "a:info:com.pickgliss.ui.vo::AlertInfo:writeonly",
});
