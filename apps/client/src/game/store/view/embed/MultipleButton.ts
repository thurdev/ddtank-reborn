// Gerado de `store/view/embed/MultipleButton.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import { ITransformableTipedDisplay } from "../../../com/pickgliss/ui/core/ITransformableTipedDisplay";
import { Component } from "../../../com/pickgliss/ui/core/Component";
import { ShowTipManager } from "../../../com/pickgliss/ui/ShowTipManager";

export class MultipleButton extends BaseButton {
  declare P_tipWidth: string;
  declare P_tipHeight: string;
  declare _tipWidth: number;
  declare _tipHeight: number;

  constructor() {
    super();
  }

  get tipWidth(): number {
    return this._tipWidth;
  }

  set tipWidth(param1: number) {
    param1 |= 0;
    if (this._tipWidth == param1) {
      return;
    }
    this._tipWidth = param1;
    this.onPropertiesChanged(this.P_tipWidth);
  }

  get tipHeight(): number {
    return this._tipHeight;
  }

  set tipHeight(param1: number) {
    param1 |= 0;
    if (this._tipHeight == param1) {
      return;
    }
    this._tipHeight = param1;
    this.onPropertiesChanged(this.P_tipHeight);
  }

  onProppertiesUpdate(): void {
    if (this._changedPropeties.get(Component.P_tipDirction) || this._changedPropeties.get(Component.P_tipGap) || this._changedPropeties.get(Component.P_tipStyle) || this._changedPropeties.get(Component.P_tipData) || this._changedPropeties.get(this.P_tipWidth) || this._changedPropeties.get(this.P_tipHeight)) {
      ShowTipManager.Instance.addTip(this);
    }
  }

}
$class(MultipleButton, "store.view.embed.MultipleButton", {
  implements: [ITransformableTipedDisplay],
  fields(this: MultipleButton) {
    this.P_tipWidth = "tipWidth";
    this.P_tipHeight = "tipHeight";
    this._tipWidth ??= 0;
    this._tipHeight ??= 0;
  },
  describe: "v:P_tipWidth:String;v:P_tipHeight:String;a:tipWidth:int:readwrite;a:tipHeight:int:readwrite",
});
