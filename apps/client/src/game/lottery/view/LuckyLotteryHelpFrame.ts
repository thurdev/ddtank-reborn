// Gerado de `lottery/view/LuckyLotteryHelpFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { LotteryPopupFrame } from "./LotteryPopupFrame";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class LuckyLotteryHelpFrame extends LotteryPopupFrame {
  declare _helpImage: Bitmap;

  constructor() {
    super();
    this.initFrame();
  }

  initFrame(): void {
    this._helpImage = ComponentFactory.Instance.creatBitmap("asset.luckyLottery.helpFrameAsset");
    this.addChild(this._helpImage);
    this._btnOk = ComponentFactory.Instance.creatComponentByStylename("lottery.luckyHelpFrame.btnOk");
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
$class(LuckyLotteryHelpFrame, "lottery.view.LuckyLotteryHelpFrame", {
  fields(this: LuckyLotteryHelpFrame) {
    this._helpImage ??= null;
  },
});
