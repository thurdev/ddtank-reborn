// Gerado de `ddt/view/tips/ChangeNumToolTip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $is } from "@ddt/flash/as3";
import { BaseTip } from "../../../com/pickgliss/ui/tip/BaseTip";
import { ITransformableTip } from "../../../com/pickgliss/ui/tip/ITransformableTip";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ChangeNumToolTipInfo } from "./ChangeNumToolTipInfo";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { ScaleBitmapImage } from "../../../com/pickgliss/ui/image/ScaleBitmapImage";

export class ChangeNumToolTip extends BaseTip {
  declare _title: FilterFrameText;
  declare _currentTxt: FilterFrameText;
  declare _totalTxt: FilterFrameText;
  declare _contentTxt: FilterFrameText;
  declare _container: Sprite;
  declare _tempData: any;
  declare _bg: ScaleBitmapImage;

  constructor() {
    super();
  }

  init(): void {
    this._title = ComponentFactory.Instance.creatComponentByStylename("ChangeNumToolTip.titleTxt");
    this._totalTxt = ComponentFactory.Instance.creatComponentByStylename("ChangeNumToolTip.totalTxt");
    this._contentTxt = ComponentFactory.Instance.creatComponentByStylename("ChangeNumToolTip.contentTxt");
    this._bg = ComponentFactory.Instance.creat("core.GoodsTipBg");
    this._container = new Sprite();
    this._container.addChild(this._title);
    this._container.addChild(this._totalTxt);
    this._container.addChild(this._contentTxt);
    super.init();
    this.tipbackgound = this._bg;
  }

  addChildren(): void {
    super.addChildren();
    this.addChild(this._container);
    this._container.mouseEnabled = false;
    this._container.mouseChildren = false;
    this.mouseChildren = false;
    this.mouseEnabled = false;
  }

  get tipData(): any {
    return this._tempData;
  }

  set tipData(param1: any) {
    if ($is(param1, ChangeNumToolTipInfo)) {
      this.update(param1.currentTxt, param1.title, param1.current, param1.total, param1.content);
    }
    else {
      this.visible = false;
    }
    this._tempData = param1;
  }

  update(param1: FilterFrameText, param2: string, param3: number, param4: number, param5: string): void {
    param3 |= 0; param4 |= 0;
    var _loc6_: FilterFrameText = this._currentTxt;
    this._currentTxt = param1;
    this._container.addChild(this._currentTxt);
    this._title.text = param2;
    this._currentTxt.text = String(param3);
    this._totalTxt.text = "/" + String(param4);
    this._contentTxt.text = param5;
    this.drawBG();
    if (_loc6_ != null && _loc6_ != this._currentTxt && _loc6_.parent) {
      _loc6_.parent.removeChild(_loc6_);
    }
  }

  reset(): void {
    this._bg.height = 0;
    this._bg.width = 0;
  }

  drawBG(param1: number = 0): void {
    param1 |= 0;
    this.reset();
    if (param1 == 0) {
      this._bg.width = this._container.width + 10;
      this._bg.height = this._container.height + 10;
    }
    else {
      this._bg.width = param1 + 2;
      this._bg.height = this._container.height + 10;
    }
    this._width = this._bg.width;
    this._height = this._bg.height;
  }

  get tipWidth(): number {
    return 0;
  }

  set tipWidth(param1: number) {
    param1 |= 0;
  }

  get tipHeight(): number {
    return 0;
  }

  set tipHeight(param1: number) {
    param1 |= 0;
  }

  dispose(): void {
    super.dispose();
    if (this._title) {
      ObjectUtils.disposeObject(this._title);
    }
    this._title = null;
    if (this._currentTxt) {
      ObjectUtils.disposeObject(this._currentTxt);
    }
    this._currentTxt = null;
    if (this._totalTxt) {
      ObjectUtils.disposeObject(this._totalTxt);
    }
    this._totalTxt = null;
    if (this._contentTxt) {
      ObjectUtils.disposeObject(this._contentTxt);
    }
    this._contentTxt = null;
    if (this._container) {
      ObjectUtils.disposeObject(this._container);
    }
    this._container = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ChangeNumToolTip, "ddt.view.tips.ChangeNumToolTip", {
  implements: [ITransformableTip],
  fields(this: ChangeNumToolTip) {
    this._title ??= null;
    this._currentTxt ??= null;
    this._totalTxt ??= null;
    this._contentTxt ??= null;
    this._container ??= null;
    this._tempData ??= null;
    this._bg ??= null;
  },
  describe: "a:tipData:Object:readwrite;a:tipWidth:int:readwrite;a:tipHeight:int:readwrite",
});
