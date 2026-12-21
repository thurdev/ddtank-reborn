// Gerado de `auctionHouse/view/BrowserLeftSubStripAsset.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BrowserLeftStripAsset } from "./BrowserLeftStripAsset";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { GradientText } from "../../com/pickgliss/ui/text/GradientText";

export class BrowserLeftSubStripAsset extends BrowserLeftStripAsset {
  declare _type_text: FilterFrameText;

  constructor() {
    super();
  }

  initView(): void {
    this.bg = ComponentFactory.Instance.creat("auctionHouse.BrowseLeftSubStripBG");
    this.addChild(this.bg);
    this._type_text = ComponentFactory.Instance.creat("auctionHouse.BrowseLeftSubStripText");
    this._type_txt = ComponentFactory.Instance.creatComponentByStylename("auctionHouse.BrowseLeftStripTextFilt");
    this.addChild(this._type_text);
    this.icon = null;
  }

  set type_txt(param1: GradientText) {
    this._type_txt = param1;
    this._type_text.text = this._type_txt.text;
  }

  get type_txt(): GradientText {
    return this._type_txt;
  }

  set type_text(param1: string) {
    this._type_text.text = param1;
  }

  dispose(): void {
    super.dispose();
    if (this._type_text) {
      ObjectUtils.disposeObject(this._type_text);
    }
    this._type_text = null;
  }

}
$class(BrowserLeftSubStripAsset, "auctionHouse.view.BrowserLeftSubStripAsset", {
  fields(this: BrowserLeftSubStripAsset) {
    this._type_text ??= null;
  },
  describe: "a:type_txt:com.pickgliss.ui.text::GradientText:readwrite;a:type_text:String:writeonly",
});
