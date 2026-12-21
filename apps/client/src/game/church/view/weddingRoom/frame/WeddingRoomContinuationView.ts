// Gerado de `church/view/weddingRoom/frame/WeddingRoomContinuationView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, $statics } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertInfo } from "../../../../com/pickgliss/ui/vo/AlertInfo";
import { SelectedButtonGroup } from "../../../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { LanguageMgr } from "../../../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { FrameEvent } from "../../../../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../../../ddt/manager/SoundManager";
import { ChurchManager } from "../../../../ddt/manager/ChurchManager";
import { PlayerManager } from "../../../../ddt/manager/PlayerManager";
import { LeavePageManager } from "../../../../ddt/manager/LeavePageManager";
import { LayerManager } from "../../../../com/pickgliss/ui/LayerManager";
import { Event } from "@ddt/flash/events/Event";
import { ServerConfigManager } from "../../../../ddt/manager/ServerConfigManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ChurchRoomController } from "../../../controller/ChurchRoomController";
import type { SelectedButton } from "../../../../com/pickgliss/ui/controls/SelectedButton";

export class WeddingRoomContinuationView extends BaseAlerFrame {
  declare _bg: Bitmap;
  declare _controller: ChurchRoomController;
  declare _alertInfo: AlertInfo;
  declare _roomContinuationTime1SelectedBtn: SelectedButton;
  declare _roomContinuationTime2SelectedBtn: SelectedButton;
  declare _roomContinuationTime3SelectedBtn: SelectedButton;
  declare _roomContinuationTimeGroup: SelectedButtonGroup;
  declare _alert: BaseAlerFrame;

  declare static _roomMoney: any[];

  constructor() {
    super();
    this.initialize();
  }

  get controller(): ChurchRoomController {
    return this._controller;
  }

  set controller(param1: ChurchRoomController) {
    this._controller = param1;
  }

  initialize(): void {
    this.setView();
    this.setEvent();
  }

  setView(): void {
    this.cancelButtonStyle = "core.simplebt";
    this.submitButtonStyle = "core.simplebt";
    this._alertInfo = new AlertInfo("", LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"));
    this._alertInfo.moveEnable = false;
    this.info = this._alertInfo;
    this.escEnable = true;
    this._bg = ComponentFactory.Instance.creatBitmap("asset.church.room.continuationRoomFrameBgAsset");
    this.addToContent(this._bg);
    this._roomContinuationTime1SelectedBtn = ComponentFactory.Instance.creat("asset.church.roomContinuationTime1SelectedBtn");
    this.addToContent(this._roomContinuationTime1SelectedBtn);
    this._roomContinuationTime2SelectedBtn = ComponentFactory.Instance.creat("asset.church.roomContinuationTime2SelectedBtn");
    this.addToContent(this._roomContinuationTime2SelectedBtn);
    this._roomContinuationTime3SelectedBtn = ComponentFactory.Instance.creat("asset.church.roomContinuationTime3SelectedBtn");
    this.addToContent(this._roomContinuationTime3SelectedBtn);
    this._roomContinuationTimeGroup = new SelectedButtonGroup(false);
    this._roomContinuationTimeGroup.addSelectItem(this._roomContinuationTime1SelectedBtn);
    this._roomContinuationTimeGroup.addSelectItem(this._roomContinuationTime2SelectedBtn);
    this._roomContinuationTimeGroup.addSelectItem(this._roomContinuationTime3SelectedBtn);
    this._roomContinuationTimeGroup.selectIndex = 0;
  }

  setEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
    this._roomContinuationTime1SelectedBtn.addEventListener(MouseEvent.CLICK, $m(this, "onBtnClick"));
    this._roomContinuationTime2SelectedBtn.addEventListener(MouseEvent.CLICK, $m(this, "onBtnClick"));
    this._roomContinuationTime3SelectedBtn.addEventListener(MouseEvent.CLICK, $m(this, "onBtnClick"));
  }

  onBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
  }

  onFrameResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        this.dispose();
        break;
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        this.confirmSubmit();
    }
  }

  confirmSubmit(): void {
    if (this.checkMoney() && ChurchManager.instance.currentRoom) {
      this._controller.roomContinuation(this._roomContinuationTimeGroup.selectIndex + 2);
    }
    this.dispose();
  }

  checkMoney(): boolean {
    var _loc1_: any[] = WeddingRoomContinuationView._roomMoney;
    if (PlayerManager.Instance.Self.Money < _loc1_[this._roomContinuationTimeGroup.selectIndex]) {
      LeavePageManager.showFillFrame();
      this.dispose();
      return false;
    }
    return true;
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  removeView(): void {
    this._alertInfo = null;
    if (this._alert) {
      if (this._alert.parent) {
        this._alert.parent.removeChild(this._alert);
      }
      this._alert.dispose();
    }
    this._alert = null;
    if (this._bg) {
      if (this._bg.parent) {
        this._bg.parent.removeChild(this._bg);
      }
      this._bg.bitmapData.dispose();
      this._bg.bitmapData = null;
    }
    this._bg = null;
    if (this._roomContinuationTime1SelectedBtn) {
      if (this._roomContinuationTime1SelectedBtn.parent) {
        this._roomContinuationTime1SelectedBtn.parent.removeChild(this._roomContinuationTime1SelectedBtn);
      }
      this._roomContinuationTime1SelectedBtn.dispose();
    }
    this._roomContinuationTime1SelectedBtn = null;
    if (this._roomContinuationTime2SelectedBtn) {
      if (this._roomContinuationTime2SelectedBtn.parent) {
        this._roomContinuationTime2SelectedBtn.parent.removeChild(this._roomContinuationTime2SelectedBtn);
      }
      this._roomContinuationTime2SelectedBtn.dispose();
    }
    this._roomContinuationTime2SelectedBtn = null;
    if (this._roomContinuationTime3SelectedBtn) {
      if (this._roomContinuationTime3SelectedBtn.parent) {
        this._roomContinuationTime3SelectedBtn.parent.removeChild(this._roomContinuationTime3SelectedBtn);
      }
      this._roomContinuationTime3SelectedBtn.dispose();
    }
    this._roomContinuationTime3SelectedBtn = null;
    if (this._roomContinuationTimeGroup) {
      this._roomContinuationTimeGroup.dispose();
    }
    this._roomContinuationTimeGroup = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    this.dispatchEvent(new Event(Event.CLOSE));
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
    if (this._roomContinuationTime1SelectedBtn) {
      this._roomContinuationTime1SelectedBtn.removeEventListener(MouseEvent.CLICK, $m(this, "onBtnClick"));
    }
    if (this._roomContinuationTime2SelectedBtn) {
      this._roomContinuationTime2SelectedBtn.removeEventListener(MouseEvent.CLICK, $m(this, "onBtnClick"));
    }
    if (this._roomContinuationTime3SelectedBtn) {
      this._roomContinuationTime3SelectedBtn.removeEventListener(MouseEvent.CLICK, $m(this, "onBtnClick"));
    }
  }

  dispose(): void {
    this.removeEvent();
    super.dispose();
    this.removeView();
  }

}
$class(WeddingRoomContinuationView, "church.view.weddingRoom.frame.WeddingRoomContinuationView", {
  fields(this: WeddingRoomContinuationView) {
    this._bg ??= null;
    this._controller ??= null;
    this._alertInfo ??= null;
    this._roomContinuationTime1SelectedBtn ??= null;
    this._roomContinuationTime2SelectedBtn ??= null;
    this._roomContinuationTime3SelectedBtn ??= null;
    this._roomContinuationTimeGroup ??= null;
    this._alert ??= null;
  },
  describe: "a:controller:church.controller::ChurchRoomController:readwrite",
});
$statics(WeddingRoomContinuationView, ["_roomMoney"], () => {
  WeddingRoomContinuationView._roomMoney = ServerConfigManager.instance.findInfoByName(ServerConfigManager.MARRT_ROOM_CREATE_MONET).Value.split(",");
});
