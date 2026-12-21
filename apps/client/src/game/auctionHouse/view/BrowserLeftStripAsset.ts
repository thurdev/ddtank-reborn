// Gerado de `auctionHouse/view/BrowserLeftStripAsset.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { GradientText } from "../../com/pickgliss/ui/text/GradientText";

export class BrowserLeftStripAsset extends Sprite {
  declare _bg: ScaleFrameImage;
  declare _icon: ScaleFrameImage;
  declare _type_txt: GradientText;

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creatComponentByStylename("auctionHouse.BrowseLeftStripBG");
    this.addChild(this._bg);
    this._icon = ComponentFactory.Instance.creatComponentByStylename("auctionHouse.BrowseLeftStripIcon");
    this.addChild(this._icon);
    this._type_txt = ComponentFactory.Instance.creatComponentByStylename("auctionHouse.BrowseLeftStripTextFilt");
    this.addChild(this._type_txt);
  }

  set bg(param1: ScaleFrameImage) {
    this._bg = param1;
  }

  set icon(param1: ScaleFrameImage) {
    this._icon = param1;
  }

  set type_txt(param1: GradientText) {
    this._type_txt = param1;
  }

  get bg(): ScaleFrameImage {
    return this._bg;
  }

  get icon(): ScaleFrameImage {
    return this._icon;
  }

  get type_txt(): GradientText {
    return this._type_txt;
  }

  dispose(): void {
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._icon) {
      ObjectUtils.disposeObject(this._icon);
    }
    this._icon = null;
    if (this._type_txt) {
      ObjectUtils.disposeObject(this._type_txt);
    }
    this._type_txt = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  set type_text(param1: string) {
  }

}
$class(BrowserLeftStripAsset, "auctionHouse.view.BrowserLeftStripAsset", {
  implements: [Disposeable],
  fields(this: BrowserLeftStripAsset) {
    this._bg ??= null;
    this._icon ??= null;
    this._type_txt ??= null;
  },
  describe: "a:bg:com.pickgliss.ui.image::ScaleFrameImage:readwrite;a:icon:com.pickgliss.ui.image::ScaleFrameImage:readwrite;a:type_txt:com.pickgliss.ui.text::GradientText:readwrite;a:type_text:String:writeonly",
});
