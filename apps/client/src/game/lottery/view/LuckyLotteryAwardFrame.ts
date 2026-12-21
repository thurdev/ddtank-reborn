// Gerado de `lottery/view/LuckyLotteryAwardFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { LotteryPopupFrame } from "./LotteryPopupFrame";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { LotteryBuffCell } from "../cell/LotteryBuffCell";

export class LuckyLotteryAwardFrame extends LotteryPopupFrame {
  declare _bg: Bitmap;
  declare _awardCell: LotteryBuffCell;

  constructor() {
    super();
  }

  initFrame(): void {
    this._bg = ComponentFactory.Instance.creatBitmap("asset.luckyLottery.awardFrameAsset");
    this.addChild(this._bg);
    this._awardCell = ComponentFactory.Instance.creatCustomObject("lottery.winnerAwardsCell");
    this.addChild(this._awardCell);
    this._btnOk = ComponentFactory.Instance.creatComponentByStylename("lottery.LuckyAwardFrame.btnOk");
    this.addChild(this._btnOk);
    this._btnOk.addEventListener(MouseEvent.CLICK, $m(this, "__btnClick"));
  }

  setInfo(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    this._awardCell.info = ItemManager.Instance.getTemplateById(param1);
    this._awardCell.timeLimit = param2;
  }

  dispose(): void {
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._awardCell) {
      ObjectUtils.disposeObject(this._awardCell);
    }
    this._awardCell = null;
    super.dispose();
  }

}
$class(LuckyLotteryAwardFrame, "lottery.view.LuckyLotteryAwardFrame", {
  fields(this: LuckyLotteryAwardFrame) {
    this._bg ??= null;
    this._awardCell ??= null;
  },
});
