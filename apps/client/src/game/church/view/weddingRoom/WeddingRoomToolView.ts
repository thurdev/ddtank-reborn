// Gerado de `church/view/weddingRoom/WeddingRoomToolView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, Class } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { BaseLoader } from "../../../com/pickgliss/loader/BaseLoader";
import { ChurchInviteController } from "../invite/ChurchInviteController";
import { TweenLite } from "../../../com/greensock/TweenLite";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ChurchManager } from "../../../ddt/manager/ChurchManager";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { WeddingRoomEvent } from "../../events/WeddingRoomEvent";
import { ChurchRoomInfo } from "../../../ddt/data/ChurchRoomInfo";
import { Sine } from "../../../com/greensock/easing/Sine";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { LeavePageManager } from "../../../ddt/manager/LeavePageManager";
import { AlertManager } from "../../../com/pickgliss/ui/AlertManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { BaglockedManager } from "../../../baglocked/BaglockedManager";
import { GiftController } from "../../../giftSystem/GiftController";
import { BagAndInfoManager } from "../../../bagAndInfo/BagAndInfoManager";
import { BagAndGiftFrame } from "../../../bagAndInfo/BagAndGiftFrame";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { ChatData } from "../../../ddt/view/chat/ChatData";
import { ChatInputView } from "../../../ddt/view/chat/ChatInputView";
import { ChatManager } from "../../../ddt/manager/ChatManager";
import { Event } from "@ddt/flash/events/Event";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { StateManager } from "../../../ddt/manager/StateManager";
import { StateType } from "../../../ddt/states/StateType";
import { LoaderManager } from "../../../com/pickgliss/loader/LoaderManager";
import { ClassUtils } from "../../../com/pickgliss/utils/ClassUtils";
import type { ChurchRoomController } from "../../controller/ChurchRoomController";
import type { ChurchRoomModel } from "../../model/ChurchRoomModel";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import type { ChurchFireView } from "../churchFire/ChurchFireView";
import type { WeddingRoomGiftFrameForGuest } from "./frame/WeddingRoomGiftFrameForGuest";
import type { WeddingRoomConfigView } from "./frame/WeddingRoomConfigView";
import type { WeddingRoomContinuationView } from "./frame/WeddingRoomContinuationView";
import type { WeddingRoomGuestListView } from "./frame/WeddingRoomGuestListView";

export class WeddingRoomToolView extends Sprite {
  declare _controller: ChurchRoomController;
  declare _model: ChurchRoomModel;
  declare _churchRoomControler: ChurchRoomController;
  declare _toolBg: Bitmap;
  declare _toolSwitchBg: BaseButton;
  declare _toolSwitch: Bitmap;
  declare _switchEnable: boolean;
  declare _toolBtnRoomAdmin: BaseButton;
  declare _toolBtnInviteGuest: BaseButton;
  declare _toolBtnGift: BaseButton;
  declare _toolBtnFire: BaseButton;
  declare _toolBtnFill: BaseButton;
  declare _toolBtnExit: BaseButton;
  declare _toolBtnBack: BaseButton;
  declare _alertExit: BaseAlerFrame;
  declare _alertStartWedding: BaseAlerFrame;
  declare _fireLoader: BaseLoader;
  declare _churchFireView: ChurchFireView;
  declare _toolAdminBg: Bitmap;
  declare _startWeddingTip: Bitmap;
  declare _startWeddingTip2: Bitmap;
  declare _toolBtnStartWedding: BaseButton;
  declare _toolBtnAdminInviteGuest: BaseButton;
  declare _toolBtnGuestList: BaseButton;
  declare _toolBtnContinuation: BaseButton;
  declare _toolBtnModify: BaseButton;
  declare _adminToolVisible: boolean;
  declare _sendGifeToolVisible: boolean;
  declare _weddingRoomGiftFrameViewForGuest: WeddingRoomGiftFrameForGuest;
  declare _weddingRoomConfigView: WeddingRoomConfigView;
  declare _weddingRoomContinuationView: WeddingRoomContinuationView;
  declare _weddingRoomGuestListView: WeddingRoomGuestListView;
  declare _churchInviteController: ChurchInviteController;
  declare _startTipTween: TweenLite;
  declare _switchTween: TweenLite;
  declare _sendGiftToolBg: Bitmap;
  declare _toolSendGiftBtn: BaseButton;
  declare _toolSendCashBtn: BaseButton;
  declare _toolSendCashBtnForGuest: BaseButton;
  declare _isplayerStartTipMovieState: number;

  constructor() {
    super();
    $init(this);
    this.initialize();
  }

  get controller(): ChurchRoomController {
    return this._controller;
  }

  set controller(param1: ChurchRoomController) {
    this._controller = param1;
  }

  set churchRoomModel(param1: ChurchRoomModel) {
    this._model = param1;
  }

  set churchRoomControler(param1: ChurchRoomController) {
    this._churchRoomControler = param1;
  }

  initialize(): void {
    this.setView();
    this.setEvent();
  }

  setView(): void {
    this.loadFire();
    this._toolBg = ComponentFactory.Instance.creat("asset.church.room.toolBgAsset");
    this.addChild(this._toolBg);
    this._toolSwitchBg = ComponentFactory.Instance.creat("church.room.toolSwitchBgAsset");
    this.addChild(this._toolSwitchBg);
    this._toolSwitch = ComponentFactory.Instance.creat("asset.church.room.toolSwitchAsset");
    this.addChild(this._toolSwitch);
    this._toolBtnGift = ComponentFactory.Instance.creat("church.room.toolBtnGiftBtnAsset");
    this.addChild(this._toolBtnGift);
    this._toolBtnFire = ComponentFactory.Instance.creat("church.room.toolBtnFireBtnAsset");
    this.addChild(this._toolBtnFire);
    this._toolBtnFill = ComponentFactory.Instance.creat("church.room.toolBtnFillBtnAsset");
    this.addChild(this._toolBtnFill);
    this._toolBtnExit = ComponentFactory.Instance.creat("church.room.toolBtnExitBtnAsset");
    this.addChild(this._toolBtnExit);
    this._toolBtnBack = ComponentFactory.Instance.creat("church.room.toolBtnBackBtnAsset");
    this._toolBtnBack.visible = false;
    this.addChild(this._toolBtnBack);
    if (ChurchManager.instance.isAdmin(PlayerManager.Instance.Self)) {
      this.showAdminToolView();
    }
    else {
      this._toolBtnInviteGuest = ComponentFactory.Instance.creat("church.room.toolBtnInviteGuestBtnAsset");
      this.addChild(this._toolBtnInviteGuest);
      if (!ChurchManager.instance.isAdmin(PlayerManager.Instance.Self)) {
        if (this._toolBtnInviteGuest) {
          this._toolBtnInviteGuest.enable = ChurchManager.instance.currentRoom.canInvite;
        }
      }
    }
    this.showGiftToolView();
    this.GiftToolVisible = this._sendGifeToolVisible;
  }

  setEvent(): void {
    this._toolSwitchBg.addEventListener(MouseEvent.CLICK, $m(this, "toolSwitch"));
    this._toolBtnGift.addEventListener(MouseEvent.CLICK, $m(this, "onToolMenuClick"));
    this._toolBtnFire.addEventListener(MouseEvent.CLICK, $m(this, "onToolMenuClick"));
    this._toolBtnFill.addEventListener(MouseEvent.CLICK, $m(this, "onToolMenuClick"));
    this._toolBtnExit.addEventListener(MouseEvent.CLICK, $m(this, "onToolMenuClick"));
    this._toolBtnBack.addEventListener(MouseEvent.CLICK, $m(this, "onToolMenuClick"));
    this._toolSendGiftBtn.addEventListener(MouseEvent.CLICK, $m(this, "onToolMenuClick"));
    this._toolSendCashBtn.addEventListener(MouseEvent.CLICK, $m(this, "onToolMenuClick"));
    this._toolSendCashBtnForGuest.addEventListener(MouseEvent.CLICK, $m(this, "onToolMenuClick"));
    if (ChurchManager.instance.isAdmin(PlayerManager.Instance.Self)) {
      this._toolBtnGuestList.addEventListener(MouseEvent.CLICK, $m(this, "onToolMenuClick"));
      this._toolBtnContinuation.addEventListener(MouseEvent.CLICK, $m(this, "onToolMenuClick"));
      this._toolBtnModify.addEventListener(MouseEvent.CLICK, $m(this, "onToolMenuClick"));
      this._toolBtnRoomAdmin.addEventListener(MouseEvent.CLICK, $m(this, "onToolMenuClick"));
      this._toolBtnAdminInviteGuest.addEventListener(MouseEvent.CLICK, $m(this, "onToolMenuClick"));
      this._toolBtnStartWedding.addEventListener(MouseEvent.CLICK, $m(this, "onToolMenuClick"));
    }
    else {
      this._toolBtnInviteGuest.addEventListener(MouseEvent.CLICK, $m(this, "onToolMenuClick"));
    }
    ChurchManager.instance.currentRoom.addEventListener(WeddingRoomEvent.WEDDING_STATUS_CHANGE, $m(this, "__weddingStatusChange"));
    ChurchManager.instance.addEventListener(WeddingRoomEvent.SCENE_CHANGE, $m(this, "__updateBtn"));
    ChurchManager.instance.addEventListener(WeddingRoomEvent.SCENE_CHANGE, $m(this, "__updateBtn"));
  }

  resetView(): void {
    if (ChurchManager.instance.currentScene) {
      if (ChurchManager.instance.isAdmin(PlayerManager.Instance.Self)) {
        this._toolBtnStartWedding.enable = false;
        this._startWeddingTip.visible = false;
        this._startWeddingTip2.visible = false;
        if (this._startWeddingTip) {
          this._startWeddingTip.visible = false;
        }
        if (this._startWeddingTip2) {
          this._startWeddingTip2.visible = false;
        }
      }
      this._toolBtnBack.visible = true;
      this._toolBtnExit.visible = false;
    }
    else {
      if (ChurchManager.instance.isAdmin(PlayerManager.Instance.Self)) {
        this._toolBtnStartWedding.enable = true;
        this._startWeddingTip.visible = true;
        this._startWeddingTip2.visible = true;
        if (this._adminToolVisible) {
          if (this._startWeddingTip) {
            this._startWeddingTip.visible = true;
          }
          if (this._startWeddingTip2) {
            this._startWeddingTip2.visible = true;
          }
        }
        else {
          if (this._startWeddingTip) {
            this._startWeddingTip.visible = false;
          }
          if (this._startWeddingTip2) {
            this._startWeddingTip2.visible = false;
          }
        }
      }
      this._toolBtnBack.visible = false;
      this._toolBtnExit.visible = true;
    }
  }

  __weddingStatusChange(param1: WeddingRoomEvent): void {
    if (ChurchManager.instance.currentScene) {
      return;
    }
    if (this._startWeddingTip) {
      if (this._startWeddingTip.parent) {
        this._startWeddingTip.parent.removeChild(this._startWeddingTip);
      }
    }
    if (this._startWeddingTip2) {
      if (this._startWeddingTip2.parent) {
        this._startWeddingTip2.parent.removeChild(this._startWeddingTip2);
      }
    }
    this._startTipTween = null;
    var _loc2_: string = ChurchManager.instance.currentRoom.status;
    if (!ChurchManager.instance.isAdmin(PlayerManager.Instance.Self)) {
      if (this._toolBtnInviteGuest) {
        this._toolBtnInviteGuest.enable = ChurchManager.instance.currentRoom.canInvite;
      }
    }
    if (_loc2_ == ChurchRoomInfo.WEDDING_ING) {
      if (this._toolBtnStartWedding) {
        this._toolBtnStartWedding.enable = false;
      }
      if (this._toolBtnAdminInviteGuest) {
        this._toolBtnAdminInviteGuest.enable = false;
      }
      if (this._toolBtnInviteGuest) {
        this._toolBtnInviteGuest.enable = false;
      }
      if (this._toolBtnFire) {
        this._toolBtnFire.enable = false;
      }
      if (this._churchFireView && this._churchFireView.parent) {
        this._churchFireView.parent.removeChild(this._churchFireView);
      }
    }
    else {
      if (this._toolBtnStartWedding) {
        this._toolBtnStartWedding.enable = true;
      }
      if (this._toolBtnAdminInviteGuest) {
        this._toolBtnAdminInviteGuest.enable = true;
      }
      if (this._toolBtnInviteGuest) {
        this._toolBtnInviteGuest.enable = true;
      }
      if (this._toolBtnFire) {
        this._toolBtnFire.enable = true;
      }
      if (this._toolBtnExit) {
        this._toolBtnExit.enable = true;
      }
      if (this._toolBtnBack) {
        this._toolBtnBack.enable = true;
      }
    }
  }

  __updateBtn(param1: WeddingRoomEvent): void {
    if (this._churchInviteController) {
      this._churchInviteController.hide();
    }
    if (ChurchManager.instance.currentScene) {
      this._toolBtnBack.visible = false;
      this._toolBtnExit.visible = true;
    }
    else {
      this._toolBtnBack.visible = true;
      this._toolBtnExit.visible = false;
    }
  }

  showAdminToolView(): void {
    this._toolAdminBg = ComponentFactory.Instance.creat("asset.church.room.toolAdminBgAsset");
    this.addChild(this._toolAdminBg);
    this._toolBtnStartWedding = ComponentFactory.Instance.creat("church.room.toolBtnStartWeddingBtnAsset");
    this.addChild(this._toolBtnStartWedding);
    this._toolBtnRoomAdmin = ComponentFactory.Instance.creat("church.room.toolBtnRoomAdminBtnAsset");
    this.addChild(this._toolBtnRoomAdmin);
    this._toolBtnGuestList = ComponentFactory.Instance.creat("church.room.toolBtnGuestListBtnAsset");
    this.addChild(this._toolBtnGuestList);
    this._toolBtnContinuation = ComponentFactory.Instance.creat("church.room.toolBtnContinuationBtnAsset");
    this.addChild(this._toolBtnContinuation);
    this._toolBtnAdminInviteGuest = ComponentFactory.Instance.creat("church.room.toolBtnAdminInviteGuestBtnAsset");
    this.addChild(this._toolBtnAdminInviteGuest);
    if (!ChurchManager.instance.isAdmin(PlayerManager.Instance.Self)) {
      if (this._toolBtnInviteGuest) {
        this._toolBtnInviteGuest.enable = ChurchManager.instance.currentRoom.canInvite;
      }
    }
    this._toolBtnModify = ComponentFactory.Instance.creat("church.room.toolBtnModifyBtnAsset");
    this.addChild(this._toolBtnModify);
    if (PlayerManager.Instance.Self.ID != ChurchManager.instance.currentRoom.createID) {
      this._toolBtnModify.enable = false;
    }
    if (!this._startWeddingTip) {
      this._startWeddingTip = ComponentFactory.Instance.creatBitmap("asset.church.room.startWeddingTipAsset");
    }
    this.addChild(this._startWeddingTip);
    if (!this._startWeddingTip2) {
      this._startWeddingTip2 = ComponentFactory.Instance.creatBitmap("asset.church.room.startWeddingTip2Asset");
    }
    this.addChild(this._startWeddingTip2);
    this.playerStartTipMovie();
  }

  set adminToolVisible(param1: boolean) {
    if (this._toolAdminBg) {
      this._toolAdminBg.visible = param1;
    }
    if (this._toolBtnStartWedding) {
      this._toolBtnStartWedding.visible = param1;
    }
    if (this._toolBtnGuestList) {
      this._toolBtnGuestList.visible = param1;
    }
    if (this._toolBtnContinuation) {
      this._toolBtnContinuation.visible = param1;
    }
    if (this._toolBtnAdminInviteGuest) {
      this._toolBtnAdminInviteGuest.visible = param1;
    }
    if (this._toolBtnModify) {
      this._toolBtnModify.visible = param1;
    }
    if (this._startWeddingTip) {
      this._startWeddingTip.visible = param1;
    }
    if (this._startWeddingTip2) {
      this._startWeddingTip2.visible = param1;
    }
    if (ChurchManager.instance.currentScene == true) {
      if (this._startWeddingTip) {
        this._startWeddingTip.visible = false;
      }
      if (this._startWeddingTip2) {
        this._startWeddingTip2.visible = false;
      }
    }
  }

  showGiftToolView(): void {
    this._sendGiftToolBg = ComponentFactory.Instance.creat("asset.church.room.toolAdminBgAsset");
    this._sendGiftToolBg.width = 120;
    this._sendGiftToolBg.x = 60;
    this.addChild(this._sendGiftToolBg);
    this._toolSendGiftBtn = ComponentFactory.Instance.creat("church.room.toolBtnSendGiftAsset");
    this.addChild(this._toolSendGiftBtn);
    this._toolSendCashBtn = ComponentFactory.Instance.creat("asset.church.room.adminToGuest");
    this._toolSendCashBtn.enable = false;
    this.addChild(this._toolSendCashBtn);
    this._toolSendCashBtn.visible = false;
    this._toolSendCashBtnForGuest = ComponentFactory.Instance.creat("church.room.toolBtnSendCashAsset");
    this.addChild(this._toolSendCashBtnForGuest);
    this._toolSendCashBtnForGuest.visible = false;
  }

  set GiftToolVisible(param1: boolean) {
    if (this._toolSendGiftBtn) {
      this._toolSendGiftBtn.visible = param1;
    }
    if (this._sendGiftToolBg) {
      this._sendGiftToolBg.visible = param1;
    }
    if (!param1) {
      this._toolSendCashBtnForGuest.visible = false;
      this._toolSendCashBtn.visible = false;
    }
    else if (this.isGuest()) {
      this._toolSendCashBtnForGuest.visible = true;
      this._toolSendCashBtn.visible = false;
    }
    else {
      this._toolSendCashBtnForGuest.visible = false;
      this._toolSendCashBtn.visible = true;
    }
  }

  playerStartTipMovie(): void {
    if (this._isplayerStartTipMovieState == 1) {
      this._isplayerStartTipMovieState = 0;
      this._startTipTween = TweenLite.to(this._startWeddingTip2, 0.3, { "y": this._startWeddingTip2.y - 10, "ease": $m(Sine, "easeInOut"), "onComplete": $m(this, "playerStartTipMovie") });
    }
    else {
      this._isplayerStartTipMovieState = 1;
      this._startTipTween = TweenLite.to(this._startWeddingTip2, 0.3, { "y": this._startWeddingTip2.y + 10, "ease": $m(Sine, "easeInOut"), "onComplete": $m(this, "playerStartTipMovie") });
    }
  }

  isGuest(): boolean {
    var _loc1_: any[] = [ChurchManager.instance.currentRoom.groomName, ChurchManager.instance.currentRoom.brideName];
    var _loc2_: number = _loc1_.indexOf(PlayerManager.Instance.Self.NickName);
    return _loc2_ >= 0 ? Boolean(Boolean(false)) : Boolean(Boolean(true));
  }

  onToolMenuClick(param1: MouseEvent): void {
    switch (param1.currentTarget) {
      case this._toolBtnGift:
        SoundManager.instance.play("008");
        this.GiftToolVisible = !this._sendGifeToolVisible;
        this._sendGifeToolVisible = !this._sendGifeToolVisible;
        this._adminToolVisible = this.adminToolVisible = false;
        break;
      case this._toolBtnFire:
        if (this._toolBtnFire.enable == true) {
          SoundManager.instance.play("008");
        }
        this.openFireList();
        break;
      case this._toolBtnFill:
        LeavePageManager.leaveToFillPath();
        break;
      case this._toolBtnBack:
        if (this._toolBtnBack.enable == true) {
          SoundManager.instance.play("008");
        }
        this.exitRoom();
        break;
      case this._toolBtnExit:
        if (this._toolBtnExit.enable == true) {
          SoundManager.instance.play("008");
        }
        if (!this._alertExit) {
          this._alertExit = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("church.weddingRoom.WeddingRoomControler.leaveRoom"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
          this._alertExit.addEventListener(FrameEvent.RESPONSE, $m(this, "exitResponse"));
        }
        break;
      case this._toolBtnRoomAdmin:
        SoundManager.instance.play("008");
        this._sendGifeToolVisible = this.GiftToolVisible = false;
        this.adminToolVisible = !this._adminToolVisible;
        this._adminToolVisible = !this._adminToolVisible;
        break;
      case this._toolBtnModify:
        SoundManager.instance.play("008");
        this.openRoomConfig();
        break;
      case this._toolBtnContinuation:
        if (PlayerManager.Instance.Self.bagLocked) {
          BaglockedManager.Instance.show();
          SoundManager.instance.play("008");
          return;
        }
        SoundManager.instance.play("008");
        this.openRoomContinuation();
        break;
      case this._toolBtnGuestList:
        SoundManager.instance.play("008");
        this.openGuestList();
        break;
      case this._toolBtnInviteGuest:
      case this._toolBtnAdminInviteGuest:
        SoundManager.instance.play("008");
        this.openInviteGuest();
        break;
      case this._toolBtnStartWedding:
        SoundManager.instance.play("008");
        this.openStartWedding();
        break;
      case this._toolSendGiftBtn:
        SoundManager.instance.play("008");
        GiftController.Instance.inChurch = true;
        BagAndInfoManager.Instance.showBagAndInfo(BagAndGiftFrame.GIFTVIEW);
        break;
      case this._toolSendCashBtn:
        SoundManager.instance.play("008");
        SocketManager.Instance.out.requestRefund();
        this.giftViewForGuest();
        break;
      case this._toolSendCashBtnForGuest:
        SoundManager.instance.play("008");
        this.giftView();
    }
  }

  giftViewForGuest(): void {
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
  }

  giftView(): void {
    var _loc1_: ChatData = null;
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    if (PlayerManager.Instance.Self.Money < 100) {
      _loc1_ = new ChatData();
      _loc1_.channel = ChatInputView.SYS_NOTICE;
      _loc1_.msg = LanguageMgr.GetTranslation("church.churchScene.SceneControler.startWedding.Money");
      ChatManager.Instance.chat(_loc1_);
      return;
    }
    if (this._weddingRoomGiftFrameViewForGuest) {
      if (this._weddingRoomGiftFrameViewForGuest.parent) {
        this._weddingRoomGiftFrameViewForGuest.parent.removeChild(this._weddingRoomGiftFrameViewForGuest);
      }
      this._weddingRoomGiftFrameViewForGuest.removeEventListener(Event.CLOSE, $m(this, "closeRoomGift"));
      this._weddingRoomGiftFrameViewForGuest.dispose();
      this._weddingRoomGiftFrameViewForGuest = null;
    }
    else {
      this._weddingRoomGiftFrameViewForGuest = ComponentFactory.Instance.creat("church.weddingRoom.frame.WeddingRoomGiftFrameViewForGuest");
      this._weddingRoomGiftFrameViewForGuest.addEventListener(Event.CLOSE, $m(this, "closeRoomGift"));
      this._weddingRoomGiftFrameViewForGuest.controller = this._controller;
      this._weddingRoomGiftFrameViewForGuest.show();
    }
  }

  exitResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        this.exitRoom();
        break;
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        if (this._alertExit) {
          if (this._alertExit.parent) {
            this._alertExit.parent.removeChild(this._alertExit);
          }
          this._alertExit.dispose();
        }
        this._alertExit = null;
    }
    ObjectUtils.disposeObject(param1.target);
  }

  exitRoom(): void {
    if (ChurchManager.instance.currentScene && ChurchManager.instance.currentRoom.status == ChurchRoomInfo.WEDDING_NONE) {
      ChurchManager.instance.currentScene = false;
    }
    else {
      StateManager.setState(StateType.CHURCH_ROOM_LIST);
    }
  }

  toolSwitch(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._switchEnable) {
      this._switchTween = null;
      this._switchTween = TweenLite.to(this, 0.5, { "x": this.stage.stageWidth - this.width + (this.width - 34), "ease": $m(Sine, "easeInOut") });
      this._switchEnable = false;
    }
    else {
      this._switchTween = null;
      this._switchTween = TweenLite.to(this, 0.5, { "x": this.stage.stageWidth - this.width, "ease": $m(Sine, "easeInOut") });
      this._switchEnable = true;
    }
  }

  loadFire(): void {
    this._fireLoader = LoaderManager.Instance.creatLoader("Catharine.swf", BaseLoader.MODULE_LOADER);
    //this._fireLoader = LoaderManager.Instance.creatLoader(PathManager.solveCatharineSwf,BaseLoader.MODULE_LOADER);
    LoaderManager.Instance.startLoad(this._fireLoader);
  }

  get isFireLoaded(): boolean {
    var fireClass: any = null;
    try {
      fireClass = $as(ClassUtils.uiSourceDomain.getDefinition("tank.church.fireAcect.FireItemAccect02"), "Class");
      if (fireClass) {
        return true;
      }
      return false;
    } catch (e: any) {
      return false;
    }
    return false;
  }

  openFireList(): void {
    this.closeRoomGuestList();
    this.closeInviteGuest();
    if (!this.isFireLoaded) {
      AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("church.churchScene.SceneUI.switchVisibleFireList"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, false, false, LayerManager.ALPHA_BLOCKGOUND);
      return;
    }
    if (!this._churchFireView) {
      this._churchFireView = ComponentFactory.Instance.creatCustomObject("church.churchFire.ChurchFireView", [this._controller, this._model]);
    }
    if (this._churchFireView.parent) {
      this._churchFireView.parent.removeChild(this._churchFireView);
    }
    else {
      LayerManager.Instance.addToLayer(this._churchFireView, LayerManager.GAME_TOP_LAYER);
    }
  }

  openRoomConfig(): void {
    if (this._weddingRoomConfigView) {
      if (this._weddingRoomConfigView.parent) {
        this._weddingRoomConfigView.parent.removeChild(this._weddingRoomConfigView);
      }
      this._weddingRoomConfigView.removeEventListener(Event.CLOSE, $m(this, "closeRoomConfig"));
      this._weddingRoomConfigView.dispose();
      this._weddingRoomConfigView = null;
    }
    else {
      this._weddingRoomConfigView = ComponentFactory.Instance.creat("church.weddingRoom.frame.WeddingRoomConfigView");
      this._weddingRoomConfigView.addEventListener(Event.CLOSE, $m(this, "closeRoomConfig"));
      this._weddingRoomConfigView.controller = this._controller;
      this._weddingRoomConfigView.show();
    }
  }

  openRoomContinuation(): void {
    if (this._weddingRoomContinuationView) {
      if (this._weddingRoomContinuationView.parent) {
        this._weddingRoomContinuationView.parent.removeChild(this._weddingRoomContinuationView);
      }
      this._weddingRoomContinuationView.removeEventListener(Event.CLOSE, $m(this, "closeRoomContinuation"));
      this._weddingRoomContinuationView.dispose();
      this._weddingRoomContinuationView = null;
    }
    else {
      this._weddingRoomContinuationView = ComponentFactory.Instance.creat("church.weddingRoom.frame.WeddingRoomContinuationView");
      this._weddingRoomContinuationView.addEventListener(Event.CLOSE, $m(this, "closeRoomContinuation"));
      this._weddingRoomContinuationView.controller = this._controller;
      this._weddingRoomContinuationView.show();
    }
  }

  openGuestList(): void {
    this.closeFireList();
    this.closeInviteGuest();
    if (this._weddingRoomGuestListView) {
      if (this._weddingRoomGuestListView.parent) {
        this._weddingRoomGuestListView.parent.removeChild(this._weddingRoomGuestListView);
      }
      this._weddingRoomGuestListView.removeEventListener(Event.CLOSE, $m(this, "closeRoomGuestList"));
      this._weddingRoomGuestListView.dispose();
      this._weddingRoomGuestListView = null;
    }
    else {
      this._weddingRoomGuestListView = ComponentFactory.Instance.creatCustomObject("church.weddingRoom.frame.WeddingRoomGuestListView", [this._controller, this._model]);
      this._weddingRoomGuestListView.addEventListener(Event.CLOSE, $m(this, "closeRoomGuestList"));
      this._weddingRoomGuestListView.show();
    }
  }

  openInviteGuest(): void {
    this.closeFireList();
    this.closeRoomGuestList();
    if (this._churchInviteController == null) {
      this._churchInviteController = new ChurchInviteController();
    }
    if (this._churchInviteController.getView().parent) {
      this._churchInviteController.getView().parent.removeChild(this._churchInviteController.getView());
    }
    else {
      this._churchInviteController.refleshList(0);
      this._churchInviteController.showView();
    }
  }

  openStartWedding(): void {
    if (this._toolBtnStartWedding.enable == true) {
      SoundManager.instance.play("008");
    }
    this._alertStartWedding = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("tank.view.task.TaskCatalogContentView.tip"), LanguageMgr.GetTranslation("are.you.sure.to.marry"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, false, false, LayerManager.ALPHA_BLOCKGOUND);
    this._alertStartWedding.addEventListener(FrameEvent.RESPONSE, $m(this, "startWeddingResponse"));
  }

  startWeddingResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        this._controller.startWedding();
        this.closeStartWedding();
        break;
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        this.closeStartWedding();
    }
    ObjectUtils.disposeObject(param1.target);
  }

  closeStartWedding(): void {
    if (this._alertStartWedding) {
      if (this._alertStartWedding.parent) {
        this._alertStartWedding.parent.removeChild(this._alertStartWedding);
      }
      this._alertStartWedding.dispose();
    }
    this._alertStartWedding = null;
  }

  closeFireList(): void {
    if (this._churchFireView && this._churchFireView.parent) {
      this._churchFireView.parent.removeChild(this._churchFireView);
    }
  }

  closeRoomGift(param1: Event = null): void {
    if (this._weddingRoomGiftFrameViewForGuest) {
      this._weddingRoomGiftFrameViewForGuest.removeEventListener(Event.CLOSE, $m(this, "closeRoomGift"));
      if (this._weddingRoomGiftFrameViewForGuest.parent) {
        this._weddingRoomGiftFrameViewForGuest.parent.removeChild(this._weddingRoomGiftFrameViewForGuest);
      }
      this._weddingRoomGiftFrameViewForGuest.dispose();
    }
    this._weddingRoomGiftFrameViewForGuest = null;
  }

  closeRoomConfig(param1: Event = null): void {
    if (this._weddingRoomConfigView) {
      this._weddingRoomConfigView.removeEventListener(Event.CLOSE, $m(this, "closeRoomConfig"));
      if (this._weddingRoomConfigView.parent) {
        this._weddingRoomConfigView.parent.removeChild(this._weddingRoomConfigView);
      }
      this._weddingRoomConfigView.dispose();
    }
    this._weddingRoomConfigView = null;
  }

  closeRoomContinuation(param1: Event = null): void {
    if (this._weddingRoomContinuationView) {
      this._weddingRoomContinuationView.removeEventListener(Event.CLOSE, $m(this, "closeRoomContinuation"));
      if (this._weddingRoomContinuationView.parent) {
        this._weddingRoomContinuationView.parent.removeChild(this._weddingRoomContinuationView);
      }
      this._weddingRoomContinuationView.dispose();
    }
    this._weddingRoomContinuationView = null;
  }

  closeRoomGuestList(param1: Event = null): void {
    if (this._weddingRoomGuestListView) {
      this._weddingRoomGuestListView.removeEventListener(Event.CLOSE, $m(this, "closeRoomGuestList"));
      if (this._weddingRoomGuestListView.parent) {
        this._weddingRoomGuestListView.parent.removeChild(this._weddingRoomGuestListView);
      }
      this._weddingRoomGuestListView.dispose();
    }
    this._weddingRoomGuestListView = null;
  }

  closeInviteGuest(param1: Event = null): void {
    if (this._churchInviteController && this._churchInviteController.getView() && this._churchInviteController.getView().parent) {
      this._churchInviteController.getView().parent.removeChild(this._churchInviteController.getView());
    }
  }

  removeView(): void {
    if (this._toolBg) {
      if (this._toolBg.parent) {
        this._toolBg.parent.removeChild(this._toolBg);
      }
      this._toolBg.bitmapData.dispose();
      this._toolBg.bitmapData = null;
    }
    this._toolBg = null;
    if (this._startWeddingTip2) {
      if (this._startWeddingTip2.parent) {
        this._startWeddingTip2.parent.removeChild(this._startWeddingTip2);
      }
      this._startWeddingTip2.bitmapData.dispose();
      this._startWeddingTip2.bitmapData = null;
    }
    this._startWeddingTip2 = null;
    if (this._toolSwitchBg) {
      if (this._toolSwitchBg.parent) {
        this._toolSwitchBg.parent.removeChild(this._toolSwitchBg);
      }
      this._toolSwitchBg.dispose();
    }
    this._toolSwitchBg = null;
    if (this._toolSwitch) {
      if (this._toolSwitch.parent) {
        this._toolSwitch.parent.removeChild(this._toolSwitch);
      }
      this._toolSwitch.bitmapData.dispose();
      this._toolSwitch.bitmapData = null;
    }
    this._toolSwitch = null;
    if (this._toolAdminBg) {
      if (this._toolAdminBg.parent) {
        this._toolAdminBg.parent.removeChild(this._toolAdminBg);
      }
      this._toolAdminBg.bitmapData.dispose();
      this._toolAdminBg.bitmapData = null;
    }
    this._toolAdminBg = null;
    if (this._startWeddingTip) {
      if (this._startWeddingTip.parent) {
        this._startWeddingTip.parent.removeChild(this._startWeddingTip);
      }
      this._startWeddingTip.bitmapData.dispose();
      this._startWeddingTip.bitmapData = null;
    }
    this._startWeddingTip = null;
    if (this._toolBtnRoomAdmin) {
      if (this._toolBtnRoomAdmin.parent) {
        this._toolBtnRoomAdmin.parent.removeChild(this._toolBtnRoomAdmin);
      }
      this._toolBtnRoomAdmin.dispose();
    }
    this._toolBtnRoomAdmin = null;
    if (this._toolBtnGift) {
      if (this._toolBtnGift.parent) {
        this._toolBtnGift.parent.removeChild(this._toolBtnGift);
      }
      this._toolBtnGift.dispose();
    }
    this._toolBtnGift = null;
    if (this._toolBtnFire) {
      if (this._toolBtnFire.parent) {
        this._toolBtnFire.parent.removeChild(this._toolBtnFire);
      }
      this._toolBtnFire.dispose();
    }
    this._toolBtnFire = null;
    if (this._toolBtnFill) {
      if (this._toolBtnFill.parent) {
        this._toolBtnFill.parent.removeChild(this._toolBtnFill);
      }
      this._toolBtnFill.dispose();
    }
    this._toolBtnFill = null;
    if (this._toolBtnExit) {
      if (this._toolBtnExit.parent) {
        this._toolBtnExit.parent.removeChild(this._toolBtnExit);
      }
      this._toolBtnExit.dispose();
    }
    this._toolBtnExit = null;
    if (this._toolBtnBack) {
      if (this._toolBtnBack.parent) {
        this._toolBtnBack.parent.removeChild(this._toolBtnBack);
      }
      this._toolBtnBack.dispose();
    }
    this._toolBtnBack = null;
    if (this._toolBtnStartWedding) {
      if (this._toolBtnStartWedding.parent) {
        this._toolBtnStartWedding.parent.removeChild(this._toolBtnStartWedding);
      }
      this._toolBtnStartWedding.dispose();
    }
    this._toolBtnStartWedding = null;
    if (this._toolBtnAdminInviteGuest) {
      if (this._toolBtnAdminInviteGuest.parent) {
        this._toolBtnAdminInviteGuest.parent.removeChild(this._toolBtnAdminInviteGuest);
      }
      this._toolBtnAdminInviteGuest.dispose();
    }
    this._toolBtnAdminInviteGuest = null;
    if (this._toolBtnGuestList) {
      if (this._toolBtnGuestList.parent) {
        this._toolBtnGuestList.parent.removeChild(this._toolBtnGuestList);
      }
      this._toolBtnGuestList.dispose();
    }
    this._toolBtnGuestList = null;
    if (this._toolBtnContinuation) {
      if (this._toolBtnContinuation.parent) {
        this._toolBtnContinuation.parent.removeChild(this._toolBtnContinuation);
      }
      this._toolBtnContinuation.dispose();
    }
    this._toolBtnContinuation = null;
    if (this._toolBtnModify) {
      if (this._toolBtnModify.parent) {
        this._toolBtnModify.parent.removeChild(this._toolBtnModify);
      }
      this._toolBtnModify.dispose();
    }
    this._toolBtnModify = null;
    if (this._alertExit) {
      if (this._alertExit.parent) {
        this._alertExit.parent.removeChild(this._alertExit);
      }
      this._alertExit.dispose();
    }
    this._alertExit = null;
    this._fireLoader = null;
    if (this._churchFireView) {
      if (this._churchFireView.parent) {
        this._churchFireView.parent.removeChild(this._churchFireView);
      }
      this._churchFireView.dispose();
    }
    this._churchFireView = null;
    if (this._weddingRoomGiftFrameViewForGuest) {
      if (this._weddingRoomGiftFrameViewForGuest.parent) {
        this._weddingRoomGiftFrameViewForGuest.parent.removeChild(this._weddingRoomGiftFrameViewForGuest);
      }
      this._weddingRoomGiftFrameViewForGuest.dispose();
    }
    this._weddingRoomGiftFrameViewForGuest = null;
    if (this._weddingRoomConfigView) {
      if (this._weddingRoomConfigView.parent) {
        this._weddingRoomConfigView.parent.removeChild(this._weddingRoomConfigView);
      }
      this._weddingRoomConfigView.dispose();
    }
    this._weddingRoomConfigView = null;
    if (this._weddingRoomContinuationView) {
      if (this._weddingRoomContinuationView.parent) {
        this._weddingRoomContinuationView.parent.removeChild(this._weddingRoomContinuationView);
      }
      this._weddingRoomContinuationView.dispose();
    }
    this._weddingRoomContinuationView = null;
    if (this._weddingRoomGuestListView) {
      if (this._weddingRoomGuestListView.parent) {
        this._weddingRoomGuestListView.parent.removeChild(this._weddingRoomGuestListView);
      }
      this._weddingRoomGuestListView.dispose();
    }
    this._weddingRoomGuestListView = null;
    if (this._toolBtnInviteGuest) {
      if (this._toolBtnInviteGuest.parent) {
        this._toolBtnInviteGuest.parent.removeChild(this._toolBtnInviteGuest);
      }
      this._toolBtnInviteGuest.dispose();
    }
    this._toolBtnInviteGuest = null;
    if (this._alertStartWedding) {
      if (this._alertStartWedding.parent) {
        this._alertStartWedding.parent.removeChild(this._alertStartWedding);
      }
      this._alertStartWedding.dispose();
    }
    this._alertStartWedding = null;
    if (this._sendGiftToolBg) {
      if (this._sendGiftToolBg.parent) {
        this._sendGiftToolBg.parent.removeChild(this._sendGiftToolBg);
      }
      ObjectUtils.disposeObject(this._sendGiftToolBg);
    }
    this._sendGiftToolBg = null;
    if (this._toolSendGiftBtn) {
      if (this._toolSendGiftBtn.parent) {
        this._toolSendGiftBtn.parent.removeChild(this._toolSendGiftBtn);
      }
      ObjectUtils.disposeObject(this._toolSendGiftBtn);
    }
    this._toolSendGiftBtn = null;
    if (this._toolSendCashBtn) {
      if (this._toolSendCashBtn.parent) {
        this._toolSendCashBtn.parent.removeChild(this._toolSendCashBtn);
      }
      ObjectUtils.disposeObject(this._toolSendCashBtn);
    }
    this._toolSendCashBtn = null;
    if (this._toolSendCashBtnForGuest) {
      if (this._toolSendCashBtnForGuest.parent) {
        this._toolSendCashBtnForGuest.parent.removeChild(this._toolSendCashBtnForGuest);
      }
      ObjectUtils.disposeObject(this._toolSendCashBtnForGuest);
    }
    this._toolSendCashBtnForGuest = null;
    if (this._churchInviteController) {
      this._churchInviteController.dispose();
    }
    this._churchInviteController = null;
    if (this._switchTween) {
      this._switchTween.kill();
    }
    this._switchTween = null;
    if (this._startTipTween) {
      this._startTipTween.kill();
    }
    this._startTipTween = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  removeEvent(): void {
    ChurchManager.instance.currentRoom.removeEventListener(WeddingRoomEvent.WEDDING_STATUS_CHANGE, $m(this, "__weddingStatusChange"));
    ChurchManager.instance.removeEventListener(WeddingRoomEvent.SCENE_CHANGE, $m(this, "__updateBtn"));
    ChurchManager.instance.removeEventListener(WeddingRoomEvent.SCENE_CHANGE, $m(this, "__updateBtn"));
    this._toolSwitchBg.removeEventListener(MouseEvent.CLICK, $m(this, "toolSwitch"));
    this._toolBtnGift.removeEventListener(MouseEvent.CLICK, $m(this, "onToolMenuClick"));
    this._toolBtnFire.removeEventListener(MouseEvent.CLICK, $m(this, "onToolMenuClick"));
    this._toolBtnFill.removeEventListener(MouseEvent.CLICK, $m(this, "onToolMenuClick"));
    this._toolBtnExit.removeEventListener(MouseEvent.CLICK, $m(this, "onToolMenuClick"));
    this._toolSendGiftBtn.removeEventListener(MouseEvent.CLICK, $m(this, "onToolMenuClick"));
    this._toolSendCashBtn.removeEventListener(MouseEvent.CLICK, $m(this, "onToolMenuClick"));
    this._toolSendCashBtnForGuest.removeEventListener(MouseEvent.CLICK, $m(this, "onToolMenuClick"));
    if (this._toolBtnRoomAdmin) {
      this._toolBtnRoomAdmin.removeEventListener(MouseEvent.CLICK, $m(this, "onToolMenuClick"));
    }
    if (this._toolBtnModify) {
      this._toolBtnModify.removeEventListener(MouseEvent.CLICK, $m(this, "onToolMenuClick"));
    }
    if (this._toolBtnContinuation) {
      this._toolBtnContinuation.removeEventListener(MouseEvent.CLICK, $m(this, "onToolMenuClick"));
    }
    if (this._toolBtnGuestList) {
      this._toolBtnGuestList.removeEventListener(MouseEvent.CLICK, $m(this, "onToolMenuClick"));
    }
    if (this._toolBtnStartWedding) {
      this._toolBtnStartWedding.removeEventListener(MouseEvent.CLICK, $m(this, "onToolMenuClick"));
    }
    if (this._toolBtnAdminInviteGuest) {
      this._toolBtnAdminInviteGuest.removeEventListener(MouseEvent.CLICK, $m(this, "onToolMenuClick"));
    }
    if (this._weddingRoomGiftFrameViewForGuest) {
      this._weddingRoomGiftFrameViewForGuest.removeEventListener(Event.CLOSE, $m(this, "closeRoomGift"));
    }
    if (this._weddingRoomConfigView) {
      this._weddingRoomConfigView.removeEventListener(Event.CLOSE, $m(this, "closeRoomConfig"));
    }
    if (this._weddingRoomContinuationView) {
      this._weddingRoomContinuationView.removeEventListener(Event.CLOSE, $m(this, "closeRoomContinuation"));
    }
    if (this._weddingRoomGuestListView) {
      this._weddingRoomGuestListView.removeEventListener(Event.CLOSE, $m(this, "closeRoomGuestList"));
    }
    if (this._alertExit) {
      this._alertExit.removeEventListener(FrameEvent.RESPONSE, $m(this, "exitResponse"));
    }
    if (this._alertStartWedding) {
      this._alertStartWedding.removeEventListener(FrameEvent.RESPONSE, $m(this, "startWeddingResponse"));
    }
  }

  dispose(): void {
    this.removeEvent();
    this.removeView();
  }

}
$class(WeddingRoomToolView, "church.view.weddingRoom.WeddingRoomToolView", {
  implements: [Disposeable],
  fields(this: WeddingRoomToolView) {
    this._controller ??= null;
    this._model ??= null;
    this._churchRoomControler ??= null;
    this._toolBg ??= null;
    this._toolSwitchBg ??= null;
    this._toolSwitch ??= null;
    this._switchEnable = true;
    this._toolBtnRoomAdmin ??= null;
    this._toolBtnInviteGuest ??= null;
    this._toolBtnGift ??= null;
    this._toolBtnFire ??= null;
    this._toolBtnFill ??= null;
    this._toolBtnExit ??= null;
    this._toolBtnBack ??= null;
    this._alertExit ??= null;
    this._alertStartWedding ??= null;
    this._fireLoader ??= null;
    this._churchFireView ??= null;
    this._toolAdminBg ??= null;
    this._startWeddingTip ??= null;
    this._startWeddingTip2 ??= null;
    this._toolBtnStartWedding ??= null;
    this._toolBtnAdminInviteGuest ??= null;
    this._toolBtnGuestList ??= null;
    this._toolBtnContinuation ??= null;
    this._toolBtnModify ??= null;
    this._adminToolVisible = true;
    this._sendGifeToolVisible = false;
    this._weddingRoomGiftFrameViewForGuest ??= null;
    this._weddingRoomConfigView ??= null;
    this._weddingRoomContinuationView ??= null;
    this._weddingRoomGuestListView ??= null;
    this._churchInviteController ??= null;
    this._startTipTween ??= null;
    this._switchTween ??= null;
    this._sendGiftToolBg ??= null;
    this._toolSendGiftBtn ??= null;
    this._toolSendCashBtn ??= null;
    this._toolSendCashBtnForGuest ??= null;
    this._isplayerStartTipMovieState = 0;
  },
  describe: "v:_toolSendCashBtn:com.pickgliss.ui.controls::BaseButton;v:_toolSendCashBtnForGuest:com.pickgliss.ui.controls::BaseButton;a:controller:church.controller::ChurchRoomController:readwrite;a:churchRoomModel:church.model::ChurchRoomModel:writeonly;a:churchRoomControler:church.controller::ChurchRoomController:writeonly",
});
