// Gerado de `ddt/view/tips/PropTxtTip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $is, int } from "@ddt/flash/as3";
import { BaseTip } from "../../../com/pickgliss/ui/tip/BaseTip";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PropTxtTipInfo } from "./PropTxtTipInfo";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { ScaleBitmapImage } from "../../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { TextFormat } from "@ddt/flash/text/TextFormat";

export class PropTxtTip extends BaseTip {
  declare property_txt: FilterFrameText;
  declare detail_txt: FilterFrameText;
  declare _bg: ScaleBitmapImage;
  declare _tempData: any;
  declare _oriW: number;
  declare _oriH: number;

  constructor() {
    super();
  }

  init(): void {
    this.mouseChildren = false;
    this.mouseEnabled = false;
    super.init();
    this._bg = ComponentFactory.Instance.creat("core.GoodsTipBg");
    this.property_txt = ComponentFactory.Instance.creat("core.PerpertyTxt");
    this.detail_txt = ComponentFactory.Instance.creat("core.DetailTxt");
    var _loc1_: number = int(this.detail_txt.width);
    this.detail_txt.multiline = true;
    this.detail_txt.wordWrap = true;
    this.detail_txt.width = _loc1_;
    this.detail_txt.selectable = false;
    this.property_txt.selectable = false;
    this.tipbackgound = this._bg;
    this._oriW = 250;
    this._oriH = 90;
  }

  addChildren(): void {
    super.addChildren();
    if (this.property_txt) {
      this.addChild(this.property_txt);
    }
    if (this.detail_txt) {
      this.addChild(this.detail_txt);
      this.updateWH();
    }
  }

  get tipData(): any {
    return this._tempData;
  }

  set tipData(param1: any) {
    if ($is(param1, PropTxtTipInfo)) {
      this._tempData = param1;
      this.visible = true;
      this.propertyText(param1.property);
      this.detailText(param1.detail);
      this.propertyTextColor(param1.color);
    }
    else {
      this.visible = false;
    }
  }

  dispose(): void {
    ObjectUtils.disposeObject(this.property_txt);
    this.property_txt = null;
    ObjectUtils.disposeObject(this.detail_txt);
    this.detail_txt = null;
    super.dispose();
  }

  propertyTextColor(param1: number): void {
    param1 >>>= 0;
    var _loc2_: TextFormat = this.property_txt.getTextFormat();
    _loc2_.color = param1;
    this.property_txt.setTextFormat(_loc2_);
  }

  propertyText(param1: string): void {
    this.property_txt.text = param1;
  }

  detailText(param1: string): void {
    this.detail_txt.text = param1;
    this.updateWH();
  }

  updateWH(): void {
    if (this.detail_txt.y + this.detail_txt.height >= this._oriH) {
      this._bg.height = this.detail_txt.y + this.detail_txt.height + 2;
    }
    else {
      this._bg.height = this._oriH;
    }
    this._bg.width = this._oriW;
    this._width = this._bg.width;
    this._height = this._bg.height;
  }

}
$class(PropTxtTip, "ddt.view.tips.PropTxtTip", {
  fields(this: PropTxtTip) {
    this.property_txt ??= null;
    this.detail_txt ??= null;
    this._bg ??= null;
    this._tempData ??= null;
    this._oriW ??= 0;
    this._oriH ??= 0;
  },
  describe: "a:tipData:Object:readwrite",
});
