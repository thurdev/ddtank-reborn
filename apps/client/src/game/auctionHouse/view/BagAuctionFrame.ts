// Gerado de `auctionHouse/view/BagAuctionFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BagFrame } from "../../bagAndInfo/bag/BagFrame";
import { AuctionBagView } from "./AuctionBagView";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { CellEvent } from "../../ddt/events/CellEvent";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";

export class BagAuctionFrame extends BagFrame {
  constructor() {
    super();
    this.escEnable = true;
  }

  initView(): void {
    this._bagView = new AuctionBagView();
    this._bagView.isNeedCard(false);
    this._bagView.info = PlayerManager.Instance.Self;
    this.addToContent(this._bagView);
    PositionUtils.setPos(this._bagView, "AutionBagView.Pos");
  }

  __onCloseClick(param1: MouseEvent): void {
    super.__onCloseClick(null);
  }

  onResponse(param1: number): void {
    param1 |= 0;
    SoundManager.instance.play("008");
    switch (param1) {
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        this.hide();
        this.dispatchEvent(new CellEvent(CellEvent.BAG_CLOSE));
    }
  }

}
$class(BagAuctionFrame, "auctionHouse.view.BagAuctionFrame");
