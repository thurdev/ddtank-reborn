// Gerado de `bagAndInfo/bag/BagFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { BagView } from "./BagView";
import type { AuctionBagView } from "../../auctionHouse/view/AuctionBagView";

export class BagFrame extends Frame {
  declare _bagView: BagView;
  declare _isShow: boolean;
  declare _emailBagView: AuctionBagView;

  constructor() {
    super();
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this._bagView = ComponentFactory.Instance.creatCustomObject("bagFrameBagView");
    this._bagView.info = PlayerManager.Instance.Self;
    this._emailBagView = ComponentFactory.Instance.creatCustomObject("email.view.EmailBagView.Frame");
    this._emailBagView.info = PlayerManager.Instance.Self;
    this.addToContent(this._bagView);
  }

  graySortBtn(): void {
    this._bagView.sortBagEnable = false;
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
  }

  __responseHandler(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        this.dispose();
    }
  }

  get bagView(): BagView {
    return this._bagView;
  }

  get emailBagView(): AuctionBagView {
    return this._emailBagView;
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, false);
    this._isShow = true;
  }

  hide(): void {
    if (this.parent) {
      this.parent.removeChild(this);
      this._isShow = false;
    }
  }

  get isShow(): boolean {
    return this._isShow;
  }

  dispose(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    if (this._bagView) {
      this._bagView.dispose();
    }
    if (this._bagView) {
      ObjectUtils.disposeObject(this._bagView);
    }
    this._bagView = null;
    if (this._emailBagView) {
      this._emailBagView.dispose();
    }
    if (this._emailBagView) {
      ObjectUtils.disposeObject(this._emailBagView);
    }
    this._emailBagView = null;
    super.dispose();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(BagFrame, "bagAndInfo.bag.BagFrame", {
  fields(this: BagFrame) {
    this._bagView ??= null;
    this._isShow ??= false;
    this._emailBagView ??= null;
  },
  describe: "a:bagView:bagAndInfo.bag::BagView:readonly;a:emailBagView:auctionHouse.view::AuctionBagView:readonly;a:isShow:Boolean:readonly",
});
