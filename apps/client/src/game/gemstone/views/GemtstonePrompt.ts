// Gerado de `gemstone/views/GemtstonePrompt.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class GemtstonePrompt extends Frame {
  declare _btn: SimpleBitmapButton;
  declare _goodsContent: Bitmap;
  declare _goods: Bitmap;

  constructor() {
    super();
    this.backStyle = "SimpleFrameBackgoundOne";
    this.closestyle = "core.closebt";
    this.stylename = "caddyAwardListFrame";
    this.titleStyle = "FrameTitleTextStyle";
    this.titleOuterRectPosString = "15,10,5";
    this.x = 160;
    this.y = 40;
    this.closeInnerRectString = "44,19,6,30,14";
    this.width = 300;
    this.height = 200;
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "response"));
    this._goodsContent = ComponentFactory.Instance.creatBitmap("asset.toolbar.GemstoneAlert.back");
    this.addToContent(this._goodsContent);
    this._goods = ComponentFactory.Instance.creatBitmap("asset.toolbar.GemstoneAlert.attck");
    this.addToContent(this._goods);
    this._btn = ComponentFactory.Instance.creatComponentByStylename("lookBtn");
    this._btn.addEventListener(MouseEvent.CLICK, $m(this, "clickHander"));
    this.addToContent(this._btn);
  }

  clickHander(param1: MouseEvent): void {
    ObjectUtils.disposeObject(this);
  }

  response(param1: FrameEvent): void {
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      ObjectUtils.disposeObject(this);
    }
  }

  dispose(): void {
    this._btn.addEventListener(MouseEvent.CLICK, $m(this, "clickHander"));
    if (this._goodsContent) {
      ObjectUtils.disposeObject(this._goodsContent);
    }
    this._goodsContent = null;
    if (this._goods) {
      ObjectUtils.disposeObject(this._goods);
    }
    this._goods = null;
    if (this._btn) {
      ObjectUtils.disposeObject(this._btn);
    }
    this._btn = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(GemtstonePrompt, "gemstone.views.GemtstonePrompt", {
  fields(this: GemtstonePrompt) {
    this._btn ??= null;
    this._goodsContent ??= null;
    this._goods ??= null;
  },
});
