// Gerado de `lottery/view/CardLotteryNoResultFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { LotteryPopupFrame } from "./LotteryPopupFrame";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class CardLotteryNoResultFrame extends LotteryPopupFrame {
  declare _bgAsset: Bitmap;

  constructor() {
    super();
  }

  initFrame(): void {
    this._bgAsset = ComponentFactory.Instance.creatBitmap("asset.cardLottery.noResultBgAsset");
    this.addChild(this._bgAsset);
    this._btnOk = ComponentFactory.Instance.creatComponentByStylename("lottery.cardNoResultFrame.btnOk");
    this.addChild(this._btnOk);
    this._btnOk.addEventListener(MouseEvent.CLICK, $m(this, "__btnClick"));
  }

  dispose(): void {
    if (this._bgAsset) {
      ObjectUtils.disposeObject(this._bgAsset);
    }
    this._bgAsset = null;
    super.dispose();
  }

}
$class(CardLotteryNoResultFrame, "lottery.view.CardLotteryNoResultFrame", {
  fields(this: CardLotteryNoResultFrame) {
    this._bgAsset ??= null;
  },
});
