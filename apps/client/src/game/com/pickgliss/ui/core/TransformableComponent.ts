// Gerado de `com/pickgliss/ui/core/TransformableComponent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { Component } from "./Component";
import { ITransformableTipedDisplay } from "./ITransformableTipedDisplay";
import { ShowTipManager } from "../ShowTipManager";

export class TransformableComponent extends Component {
  declare _tipWidth: number;
  declare _tipHeight: number;

  static readonly P_tipWidth: string = "tipWidth";
  static readonly P_tipHeight: string = "tipHeight";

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
    this.onPropertiesChanged(TransformableComponent.P_tipWidth);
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
    this.onPropertiesChanged(TransformableComponent.P_tipHeight);
  }

  onProppertiesUpdate(): void {
    if (this._changedPropeties.get(TransformableComponent.P_tipWidth) || this._changedPropeties.get(TransformableComponent.P_tipHeight) || this._changedPropeties.get(Component.P_tipDirction) || this._changedPropeties.get(Component.P_tipGap) || this._changedPropeties.get(Component.P_tipStyle) || this._changedPropeties.get(Component.P_tipData)) {
      ShowTipManager.Instance.addTip(this);
    }
  }

}
$class(TransformableComponent, "com.pickgliss.ui.core.TransformableComponent", {
  implements: [ITransformableTipedDisplay],
  fields(this: TransformableComponent) {
    this._tipWidth ??= 0;
    this._tipHeight ??= 0;
  },
  describe: "a:tipWidth:int:readwrite;a:tipHeight:int:readwrite",
});
