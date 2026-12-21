// Gerado de `lottery/view/LuckyLotteryFailureFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { LotteryPopupFrame } from "./LotteryPopupFrame";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class LuckyLotteryFailureFrame extends LotteryPopupFrame {
  declare _frameImage: Bitmap;

  constructor() {
    super();
  }

  initFrame(): void {
    this._frameImage = ComponentFactory.Instance.creatBitmap("asset.luckyLottery.failureFrameAsset");
    this.addChild(this._frameImage);
    this._btnOk = ComponentFactory.Instance.creatComponentByStylename("lottery.luckyFailureFrame.btnOk");
    this.addChild(this._btnOk);
    this._btnOk.addEventListener(MouseEvent.CLICK, $m(this, "__btnClick"));
  }

  dispose(): void {
    if (this._frameImage) {
      ObjectUtils.disposeObject(this._frameImage);
    }
    this._frameImage = null;
    super.dispose();
  }

}
$class(LuckyLotteryFailureFrame, "lottery.view.LuckyLotteryFailureFrame", {
  fields(this: LuckyLotteryFailureFrame) {
    this._frameImage ??= null;
  },
});
