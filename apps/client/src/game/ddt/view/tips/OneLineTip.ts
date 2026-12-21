// Gerado de `ddt/view/tips/OneLineTip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ITransformableTip } from "../../../com/pickgliss/ui/tip/ITransformableTip";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { StringHelper } from "../../../road7th/utils/StringHelper";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { ScaleBitmapImage } from "../../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class OneLineTip extends Sprite {
  declare _bg: ScaleBitmapImage;
  declare _contentTxt: FilterFrameText;
  declare _data: any;
  declare _tipWidth: number;
  declare _tipHeight: number;

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    this._bg = ComponentFactory.Instance.creatComponentByStylename("core.commonTipBg");
    this._contentTxt = ComponentFactory.Instance.creatComponentByStylename("core.commonTipText");
    this.addChild(this._bg);
    this.addChild(this._contentTxt);
  }

  get tipData(): any {
    return this._data;
  }

  set tipData(param1: any) {
    this._data = param1;
    this._contentTxt.text = StringHelper.trim(String(this._data));
    this.updateTransform();
  }

  updateTransform(): void {
    this._bg.width = this._contentTxt.width + 16;
    this._bg.height = this._contentTxt.height + 8;
    this._contentTxt.x = this._bg.x + 8;
    this._contentTxt.y = this._bg.y + 4;
  }

  get tipWidth(): number {
    return this._tipWidth;
  }

  set tipWidth(param1: number) {
    param1 |= 0;
    if (this._tipWidth != param1) {
      this._tipWidth = param1;
      this.updateTransform();
    }
  }

  get tipHeight(): number {
    return int(this._bg.height);
  }

  set tipHeight(param1: number) {
    param1 |= 0;
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  dispose(): void {
    ObjectUtils.disposeAllChildren(this);
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._contentTxt) {
      ObjectUtils.disposeObject(this._contentTxt);
    }
    this._contentTxt = null;
    this._data = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(OneLineTip, "ddt.view.tips.OneLineTip", {
  implements: [ITransformableTip],
  fields(this: OneLineTip) {
    this._bg ??= null;
    this._contentTxt ??= null;
    this._data ??= null;
    this._tipWidth ??= 0;
    this._tipHeight ??= 0;
  },
  describe: "a:tipData:Object:readwrite;a:tipWidth:int:readwrite;a:tipHeight:int:readwrite",
});
