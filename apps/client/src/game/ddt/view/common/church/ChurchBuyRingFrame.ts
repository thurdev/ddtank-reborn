// Gerado de `ddt/view/common/church/ChurchBuyRingFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertInfo } from "../../../../com/pickgliss/ui/vo/AlertInfo";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { ShopManager } from "../../../manager/ShopManager";
import { FrameEvent } from "../../../../com/pickgliss/events/FrameEvent";
import { PathManager } from "../../../manager/PathManager";
import { PlayerManager } from "../../../manager/PlayerManager";
import { BagLockedGetFrame } from "../../../../baglocked/BagLockedGetFrame";
import { LeavePageManager } from "../../../manager/LeavePageManager";
import { SocketManager } from "../../../manager/SocketManager";
import { SoundManager } from "../../../manager/SoundManager";
import { LayerManager } from "../../../../com/pickgliss/ui/LayerManager";
import { Event } from "@ddt/flash/events/Event";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ShopItemInfo } from "../../../data/goods/ShopItemInfo";

export class ChurchBuyRingFrame extends BaseAlerFrame {
  declare _bg: Bitmap;
  declare _ringInfo: ShopItemInfo;
  declare _alertInfo: AlertInfo;
  declare _spouseID: number;
  declare _proposeStr: string;
  declare _useBugle: boolean;

  constructor() {
    super();
    this.initialize();
  }

  get useBugle(): boolean {
    return this._useBugle;
  }

  set useBugle(param1: boolean) {
    this._useBugle = param1;
  }

  get proposeStr(): string {
    return this._proposeStr;
  }

  set proposeStr(param1: string) {
    this._proposeStr = param1;
  }

  get spouseID(): number {
    return this._spouseID;
  }

  set spouseID(param1: number) {
    param1 |= 0;
    this._spouseID = param1;
  }

  initialize(): void {
    this.cancelButtonStyle = "core.simplebt";
    this.submitButtonStyle = "core.simplebt";
    this.escEnable = true;
    this._alertInfo = new AlertInfo();
    this._alertInfo.moveEnable = false;
    this.info = this._alertInfo;
    this._bg = ComponentFactory.Instance.creatBitmap("asset.church.ProposeBuyRingAsset");
    this.addToContent(this._bg);
    this._ringInfo = ShopManager.Instance.getMoneyShopItemByTemplateID(11103);
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
  }

  confirmSubmit(): void {
    if (PathManager.solveChurchEnable()) {
      if (PlayerManager.Instance.Self.bagLocked) {
        new BagLockedGetFrame().show();
        return;
      }
      if (this._ringInfo && PlayerManager.Instance.Self.Money < this._ringInfo.getItemPrice(1).moneyValue) {
        LeavePageManager.showFillFrame();
      }
      else {
        SocketManager.Instance.out.sendPropose(this._spouseID, this._proposeStr, this._useBugle);
      }
    }
    this.dispose();
  }

  onFrameResponse(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        SoundManager.instance.play("008");
        this.dispose();
        break;
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        SoundManager.instance.play("008");
        this.confirmSubmit();
    }
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  dispose(): void {
    super.dispose();
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
    this._ringInfo = null;
    this._alertInfo = null;
    if (this._bg) {
      if (this._bg.parent) {
        this._bg.parent.removeChild(this._bg);
      }
      this._bg.bitmapData.dispose();
      this._bg.bitmapData = null;
    }
    this._bg = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    this.dispatchEvent(new Event(Event.CLOSE));
  }

}
$class(ChurchBuyRingFrame, "ddt.view.common.church.ChurchBuyRingFrame", {
  fields(this: ChurchBuyRingFrame) {
    this._bg ??= null;
    this._ringInfo ??= null;
    this._alertInfo ??= null;
    this._spouseID ??= 0;
    this._proposeStr ??= null;
    this._useBugle ??= false;
  },
  describe: "a:useBugle:Boolean:readwrite;a:proposeStr:String:readwrite;a:spouseID:int:readwrite",
});
