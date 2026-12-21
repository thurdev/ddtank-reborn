// Gerado de `calendar/view/goodsExchange/BagCalendarFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BagFrame } from "../../../bagAndInfo/bag/BagFrame";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { BagView } from "../../../bagAndInfo/bag/BagView";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";

export class BagCalendarFrame extends BagFrame {
  constructor() {
    super();
    this.escEnable = true;
  }

  initView(): void {
    this._bagView = ComponentFactory.Instance.creatCustomObject("bagFrameBagView");
    this._bagView.info = PlayerManager.Instance.Self;
    this._bagView.setBagType(BagView.EQUIP);
    this.addToContent(this._bagView);
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_TOP_LAYER, false);
    this._isShow = true;
  }

  onResponse(param1: number): void {
    param1 |= 0;
    SoundManager.instance.play("008");
    switch (param1) {
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        this.hide();
    }
  }

}
$class(BagCalendarFrame, "calendar.view.goodsExchange.BagCalendarFrame");
