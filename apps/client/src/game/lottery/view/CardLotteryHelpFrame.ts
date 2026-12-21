// Gerado de `lottery/view/CardLotteryHelpFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { LotteryPopupFrame } from "./LotteryPopupFrame";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class CardLotteryHelpFrame extends LotteryPopupFrame {
  declare _helpImage: Bitmap;

  constructor() {
    super();
  }

  initFrame(): void {
    this._helpImage = ComponentFactory.Instance.creatBitmap("asset.cardLottery.helpFrameAsset");
    this.addChild(this._helpImage);
    this._btnOk = ComponentFactory.Instance.creatComponentByStylename("lottery.cardHelpFrame.btnOk");
    this.addChild(this._btnOk);
    this._btnOk.addEventListener(MouseEvent.CLICK, $m(this, "__btnClick"));
  }

  dispose(): void {
    if (this._helpImage) {
      ObjectUtils.disposeObject(this._helpImage);
    }
    this._helpImage = null;
    super.dispose();
  }

}
$class(CardLotteryHelpFrame, "lottery.view.CardLotteryHelpFrame", {
  fields(this: CardLotteryHelpFrame) {
    this._helpImage ??= null;
  },
});
