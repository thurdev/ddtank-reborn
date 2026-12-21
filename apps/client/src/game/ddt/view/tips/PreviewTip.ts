// Gerado de `ddt/view/tips/PreviewTip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $is, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ITransformableTip } from "../../../com/pickgliss/ui/tip/ITransformableTip";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";

export class PreviewTip extends Sprite {
  declare _tipData: any;

  constructor() {
    super();
    $init(this);
  }

  get tipWidth(): number {
    return int(this.width);
  }

  set tipWidth(param1: number) {
    param1 |= 0;
  }

  get tipHeight(): number {
    return int(this.height);
  }

  set tipHeight(param1: number) {
    param1 |= 0;
  }

  get tipData(): any {
    return this._tipData;
  }

  set tipData(param1: any) {
    if (!param1 || $is(param1, DisplayObject) == false) {
      return;
    }
    if (param1 == this._tipData) {
      return;
    }
    this._tipData = param1;
    ObjectUtils.disposeAllChildren(this);
    this.addChild($as(this._tipData, DisplayObject));
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  dispose(): void {
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(PreviewTip, "ddt.view.tips.PreviewTip", {
  implements: [Disposeable, ITransformableTip],
  fields(this: PreviewTip) {
    this._tipData ??= null;
  },
  describe: "a:tipWidth:int:readwrite;a:tipHeight:int:readwrite;a:tipData:Object:readwrite",
});
