// Gerado de `game/view/WebSpeedTip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseTip } from "../../com/pickgliss/ui/tip/BaseTip";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { WebSpeedInfo } from "../../room/model/WebSpeedInfo";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";

export class WebSpeedTip extends BaseTip {
  declare _tempData: any;
  declare _bg: ScaleBitmapImage;
  declare _stateTxt: FilterFrameText;
  declare _delayTxt: FilterFrameText;
  declare _fpsTxt: FilterFrameText;
  declare _explain1: FilterFrameText;
  declare _explain2: FilterFrameText;
  declare _container: Sprite;

  constructor() {
    super();
  }

  init(): void {
    this._stateTxt = ComponentFactory.Instance.creatComponentByStylename("game.webSpeed.stateTxt");
    this._delayTxt = ComponentFactory.Instance.creatComponentByStylename("game.webSpeed.delayTxt");
    this._fpsTxt = ComponentFactory.Instance.creatComponentByStylename("game.webSpeed.fpsTxt");
    this._explain1 = ComponentFactory.Instance.creatComponentByStylename("game.webSpeed.explain1Txt");
    this._explain2 = ComponentFactory.Instance.creatComponentByStylename("game.webSpeed.explain2Txt");
    this._bg = ComponentFactory.Instance.creat("core.GoodsTipBg");
    this._container = new Sprite();
    this._container.addChild(this._stateTxt);
    this._container.addChild(this._delayTxt);
    this._container.addChild(this._fpsTxt);
    this._container.addChild(this._explain1);
    this._container.addChild(this._explain2);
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
    this._tempData = param1;
    if (param1.stateTxt == WebSpeedInfo.BEST) {
      this._stateTxt.htmlText = "<font color=\'#00FF33\'>" + param1.stateTxt + "</font>";
      this._delayTxt.htmlText = "<font color=\'#00FF33\'>" + param1.delayTxt + "</font>";
    }
    else if (param1.stateTxt == WebSpeedInfo.BETTER) {
      this._stateTxt.htmlText = "<font color=\'#cc9900\'>" + param1.stateTxt + "</font>";
      this._delayTxt.htmlText = "<font color=\'#cc9900\'>" + param1.delayTxt + "</font>";
    }
    else if (param1.stateTxt == WebSpeedInfo.WORST) {
      this._stateTxt.htmlText = "<font color=\'#ff0000\'>" + param1.stateTxt + "</font>";
      this._delayTxt.htmlText = "<font color=\'#ff0000\'>" + param1.delayTxt + "</font>";
    }
    this._fpsTxt.text = param1.fpsTxt;
    this._explain1.text = param1.explain1;
    this._explain2.htmlText = param1.explain2;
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

  dispose(): void {
    super.dispose();
    if (this._stateTxt) {
      ObjectUtils.disposeObject(this._stateTxt);
    }
    this._stateTxt = null;
    if (this._delayTxt) {
      ObjectUtils.disposeObject(this._delayTxt);
    }
    this._delayTxt = null;
    if (this._fpsTxt) {
      ObjectUtils.disposeObject(this._fpsTxt);
    }
    this._fpsTxt = null;
    if (this._explain1) {
      ObjectUtils.disposeObject(this._explain1);
    }
    this._explain1 = null;
    if (this._explain2) {
      ObjectUtils.disposeObject(this._explain2);
    }
    this._explain2 = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(WebSpeedTip, "game.view.WebSpeedTip", {
  fields(this: WebSpeedTip) {
    this._tempData ??= null;
    this._bg ??= null;
    this._stateTxt ??= null;
    this._delayTxt ??= null;
    this._fpsTxt ??= null;
    this._explain1 ??= null;
    this._explain2 ??= null;
    this._container ??= null;
  },
  describe: "a:tipData:Object:readwrite",
});
