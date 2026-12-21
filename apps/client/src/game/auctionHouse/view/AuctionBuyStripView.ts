// Gerado de `auctionHouse/view/AuctionBuyStripView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseStripView } from "./BaseStripView";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { StripCurBuyPriceView } from "./StripCurBuyPriceView";
import type { StripTip } from "../../ddt/command/StripTip";

export class AuctionBuyStripView extends BaseStripView {
  declare _curPrice: StripCurBuyPriceView;
  declare _lefTip: StripTip;

  constructor() {
    super();
  }

  initView(): void {
    super.initView();
    this.back_mc.width = 924;
    this.stripSelect_bit.width = 924;
    this.leftBG.width = 867;
    this._name.x = 61;
    this._count.x = 302;
    this._leftTime.x = 380;
    this._lefTip = ComponentFactory.Instance.creat("auctionHouse.view.StripLeftTime");
    this._lefTip.x = this._leftTime.x;
    this._leftTime.y = 0;
    this._leftTime.x = 0;
    this._lefTip.setView(this._leftTime);
    this.addChild(this._lefTip);
    this._curPrice = ComponentFactory.Instance.creat("auctionHouse.view.StripCurBuyPriceView");
    this._curPrice.setup(1);
    this.addChild(this._curPrice);
    this.addEvent$AuctionBuyStripView();
  }

  addEvent$AuctionBuyStripView(): void {
    this._leftTime.mouseEnabled = true;
  }

  clearSelectStrip(): void {
    super.clearSelectStrip();
    this.removeChild(this._curPrice);
  }

  updateInfo(): void {
    super.updateInfo();
    this._curPrice.info = this._info;
    this._lefTip.width = this._leftTime.textWidth;
    this._lefTip.height = this._leftTime.textHeight;
    this._lefTip.tipData = this._info.getSithTimeDescription();
  }

  dispose(): void {
    super.dispose();
    if (this._curPrice) {
      ObjectUtils.disposeObject(this._curPrice);
    }
    this._curPrice = null;
    if (this._lefTip) {
      ObjectUtils.disposeObject(this._lefTip);
    }
    this._lefTip = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(AuctionBuyStripView, "auctionHouse.view.AuctionBuyStripView", {
  fields(this: AuctionBuyStripView) {
    this._curPrice ??= null;
    this._lefTip ??= null;
  },
});
