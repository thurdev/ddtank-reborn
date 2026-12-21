// Gerado de `consortion/view/KeepPayTip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class } from "@ddt/flash/as3";
import { BaseTip } from "../../com/pickgliss/ui/tip/BaseTip";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";

export class KeepPayTip extends BaseTip {
  declare _tempData: any;
  declare _name: FilterFrameText;
  declare _decript: FilterFrameText;
  declare _time: FilterFrameText;
  declare _container: Sprite;
  declare _bg: ScaleBitmapImage;

  constructor() {
    super();
  }

  init(): void {
    this._container = new Sprite();
    this._name = ComponentFactory.Instance.creatComponentByStylename("keepPayTip.name");
    this._container.addChild(this._name);
    this._decript = ComponentFactory.Instance.creatComponentByStylename("keepPayTip.discript");
    this._container.addChild(this._decript);
    this._time = ComponentFactory.Instance.creatComponentByStylename("keepPayTip.time");
    this._container.addChild(this._time);
    this._bg = ComponentFactory.Instance.creat("core.GoodsTipBg");
    super.init();
    this.tipbackgound = this._bg;
  }

  dispose(): void {
    super.dispose();
    if (this._name) {
      ObjectUtils.disposeObject(this._name);
    }
    this._name = null;
    if (this._decript) {
      ObjectUtils.disposeObject(this._decript);
    }
    this._decript = null;
    if (this._time) {
      ObjectUtils.disposeObject(this._time);
    }
    this._time = null;
    if (this._container) {
      ObjectUtils.disposeObject(this._container);
    }
    this._container = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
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
    this._name.text = LanguageMgr.GetTranslation("tank.consortia.myconsortia.MyConsortiaInfoPane.week");
    this._decript.text = LanguageMgr.GetTranslation("tank.consortia.myconsortia.MyConsortiaInfoPane.time");
    this._time.text = $as(param1, "String");
    this._tempData = param1;
    this.drawBG();
  }

  reset(): void {
    this._bg.height = 0;
    this._bg.width = 0;
  }

  drawBG(param1: number = 0): void {
    param1 |= 0;
    this.reset();
    if (param1 == 0) {
      this._bg.width = this._container.width + 20;
      this._bg.height = this._container.height + 10;
    }
    else {
      this._bg.width = param1 + 2;
      this._bg.height = this._container.height + 5;
    }
    this._width = this._bg.width;
    this._height = this._bg.height;
  }

}
$class(KeepPayTip, "consortion.view.KeepPayTip", {
  fields(this: KeepPayTip) {
    this._tempData ??= null;
    this._name ??= null;
    this._decript ??= null;
    this._time ??= null;
    this._container ??= null;
    this._bg ??= null;
  },
  describe: "a:tipData:Object:readwrite",
});
