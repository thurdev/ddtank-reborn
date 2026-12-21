// Gerado de `texpSystem/view/TexpTip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, uint } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ITransformableTip } from "../../com/pickgliss/ui/tip/ITransformableTip";
import { TexpInfo } from "../data/TexpInfo";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { TexpManager } from "../controller/TexpManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class TexpTip extends Sprite {
  declare _tipData: TexpInfo;
  declare _tipWidth: number;
  declare _tipHeight: number;
  declare _bg: ScaleBitmapImage;
  declare _name: FilterFrameText;
  declare _content: FilterFrameText;

  static readonly NAME_COLOR: any[] = [2417048, 15938098, 3586815, 6938624, 16756224];

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    this._bg = ComponentFactory.Instance.creatComponentByStylename("texpSystem.texpTip.bg");
    this._name = ComponentFactory.Instance.creatComponentByStylename("texpSystem.texpTip.name");
    this._content = ComponentFactory.Instance.creatComponentByStylename("texpSystem.texpTip.content");
    this.addChild(this._bg);
    this.addChild(this._name);
    this.addChild(this._content);
  }

  get tipWidth(): number {
    return this._tipWidth;
  }

  set tipWidth(param1: number) {
    param1 |= 0;
    this._tipWidth = param1;
  }

  get tipHeight(): number {
    return this._tipHeight;
  }

  set tipHeight(param1: number) {
    param1 |= 0;
    this._tipHeight = param1;
  }

  get tipData(): any {
    return this._tipData;
  }

  set tipData(param1: any) {
    if (!param1) {
      return;
    }
    var _loc2_: TexpInfo = $as(param1, TexpInfo);
    if (this._tipData == _loc2_) {
      return;
    }
    this._tipData = _loc2_;
    this._name.text = "[" + TexpManager.Instance.getName(this._tipData.type) + "]";
    this._name.textColor = uint(TexpTip.NAME_COLOR[this._tipData.type]);
    this._content.htmlText = LanguageMgr.GetTranslation("texpSystem.view.TexpView.tipContent", this._tipData.lv, TexpManager.Instance.getName(this._tipData.type), this._tipData.currEffect);
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  dispose(): void {
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._name) {
      ObjectUtils.disposeObject(this._name);
    }
    this._name = null;
    if (this._content) {
      ObjectUtils.disposeObject(this._content);
    }
    this._content = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    this._tipData = null;
  }

}
$class(TexpTip, "texpSystem.view.TexpTip", {
  implements: [ITransformableTip],
  fields(this: TexpTip) {
    this._tipData ??= null;
    this._tipWidth ??= 0;
    this._tipHeight ??= 0;
    this._bg ??= null;
    this._name ??= null;
    this._content ??= null;
  },
  describe: "a:tipWidth:int:readwrite;a:tipHeight:int:readwrite;a:tipData:Object:readwrite",
});
