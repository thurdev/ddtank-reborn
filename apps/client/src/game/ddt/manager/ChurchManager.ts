// Gerado de `ddt/manager/ChurchManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $init, $m, uint } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { ChurchRoomInfo } from "../data/ChurchRoomInfo";
import { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";
import { WeddingRoomEvent } from "../../church/events/WeddingRoomEvent";
import { LoaderManager } from "../../com/pickgliss/loader/LoaderManager";
import { PathManager } from "./PathManager";
import { LoaderEvent } from "../../com/pickgliss/loader/LoaderEvent";
import { StateManager } from "./StateManager";
import { StateType } from "../states/StateType";
import { UIModuleSmallLoading } from "../view/UIModuleSmallLoading";
import { Event } from "@ddt/flash/events/Event";
import { SocketManager } from "./SocketManager";
import { CrazyTankSocketEvent } from "../events/CrazyTankSocketEvent";
import { PlayerManager } from "./PlayerManager";
import { MessageTipManager } from "./MessageTipManager";
import { LanguageMgr } from "./LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { SoundManager } from "./SoundManager";
import { CacheSysManager } from "../../com/pickgliss/manager/CacheSysManager";
import { CacheConsts } from "../constants/CacheConsts";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { AlertAction } from "../../com/pickgliss/action/AlertAction";
import { ChatData } from "../view/chat/ChatData";
import { TaskManager } from "./TaskManager";
import { ExternalInterfaceManager } from "./ExternalInterfaceManager";
import { ServerManager } from "./ServerManager";
import { ChatInputView } from "../view/chat/ChatInputView";
import { FrameShowAction } from "../action/FrameShowAction";
import { StringHelper } from "../../road7th/utils/StringHelper";
import { ChatManager } from "./ChatManager";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { InviteManager } from "./InviteManager";
import { LuckStarManager } from "../../luckStar/manager/LuckStarManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import type { ChurchDialogueUnmarried } from "../view/common/church/ChurchDialogueUnmarried";
import type { ChurchProposeFrame } from "../view/common/church/ChurchProposeFrame";
import type { ChurchProposeResponseFrame } from "../view/common/church/ChurchProposeResponseFrame";
import type { ChurchMarryApplySuccess } from "../view/common/church/ChurchMarryApplySuccess";
import type { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import type { WeddingRoomGiftFrameView } from "../../church/view/weddingRoom/frame/WeddingRoomGiftFrameView";
import type { ChurchDialogueAgreePropose } from "../view/common/church/ChurchDialogueAgreePropose";
import type { ChurchDialogueRejectPropose } from "../view/common/church/ChurchDialogueRejectPropose";
import type { PackageIn } from "../../road7th/comm/PackageIn";
import type { ChurchInviteFrame } from "../view/common/church/ChurchInviteFrame";
import type { PlayerInfo } from "../data/player/PlayerInfo";
import type { BasePlayer } from "../data/player/BasePlayer";

export class ChurchManager extends EventDispatcher {
  declare _currentScene: boolean;
  declare _churchDialogueUnmarried: ChurchDialogueUnmarried;
  declare _churchProposeFrame: ChurchProposeFrame;
  declare _proposeResposeFrame: ChurchProposeResponseFrame;
  declare _churchMarryApplySuccess: ChurchMarryApplySuccess;
  declare _alertMarried: BaseAlerFrame;
  declare _weddingSuccessfulComplete: boolean;
  declare _selfRoom: ChurchRoomInfo;
  declare _currentRoom: ChurchRoomInfo;
  declare _mapLoader01: BaseLoader;
  declare _mapLoader02: BaseLoader;
  declare _isRemoveLoading: boolean;
  declare _weddingRoomGiftFrameView: WeddingRoomGiftFrameView;
  declare marryApplyList: any[];
  declare _churchDialogueAgreePropose: ChurchDialogueAgreePropose;
  declare _churchDialogueRejectPropose: ChurchDialogueRejectPropose;

  static readonly WEDDING_SCENE: boolean = false;
  static readonly MOON_SCENE: boolean = true;
  static readonly CIVIL_PLAYER_INFO_MODIFY: string = "civilplayerinfomodify";
  static readonly CIVIL_SELFINFO_CHANGE: string = "civilselfinfochange";
  static readonly SUBMIT_REFUND: string = "submitRefund";
  static _instance: ChurchManager = null;

  constructor() {
    super();
    $init(this);
  }

  static get instance(): ChurchManager {
    if (!ChurchManager._instance) {
      ChurchManager._instance = new ChurchManager();
    }
    return ChurchManager._instance;
  }

  get currentScene(): boolean {
    return this._currentScene;
  }

  set currentScene(param1: boolean) {
    if (this._currentScene == param1) {
      return;
    }
    this._currentScene = param1;
    this.dispatchEvent(new WeddingRoomEvent(WeddingRoomEvent.SCENE_CHANGE, this._currentScene));
  }

  get selfRoom(): ChurchRoomInfo {
    return this._selfRoom;
  }

  set selfRoom(param1: ChurchRoomInfo) {
    this._selfRoom = param1;
  }

  set currentRoom(param1: ChurchRoomInfo) {
    if (this._currentRoom == param1) {
      return;
    }
    this._currentRoom = param1;
    this.onChurchRoomInfoChange();
  }

  get currentRoom(): ChurchRoomInfo {
    return this._currentRoom;
  }

  onChurchRoomInfoChange(): void {
    if (this._currentRoom != null) {
      this.loadMap();
    }
  }

  loadMap(): void {
    this._mapLoader01 = LoaderManager.Instance.creatLoader(PathManager.solveChurchSceneSourcePath("Map01"), BaseLoader.MODULE_LOADER);
    this._mapLoader01.addEventListener(LoaderEvent.COMPLETE, $m(this, "onMapSrcLoadedComplete"));
    LoaderManager.Instance.startLoad(this._mapLoader01);
    this._mapLoader02 = LoaderManager.Instance.creatLoader(PathManager.solveChurchSceneSourcePath("Map02"), BaseLoader.MODULE_LOADER);
    this._mapLoader02.addEventListener(LoaderEvent.COMPLETE, $m(this, "onMapSrcLoadedComplete"));
    LoaderManager.Instance.startLoad(this._mapLoader02);
  }

  onMapSrcLoadedComplete(param1: LoaderEvent = null): void {
    if (this._mapLoader01.isSuccess && this._mapLoader02.isSuccess) {
      this.tryLoginScene();
    }
  }

  tryLoginScene(): void {
    if (StateManager.getState(StateType.CHURCH_ROOM) == null) {
      this._isRemoveLoading = false;
      UIModuleSmallLoading.Instance.addEventListener(Event.CLOSE, $m(this, "__loadingIsClose"));
    }
    StateManager.setState(StateType.CHURCH_ROOM);
  }

  __loadingIsClose(param1: Event): void {
    this._isRemoveLoading = true;
    UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__loadingIsClose"));
    SocketManager.Instance.out.sendExitRoom();
  }

  removeLoadingEvent(): void {
    if (!this._isRemoveLoading) {
      UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__loadingIsClose"));
    }
  }

  closeRefundView(): void {
    if (this._weddingRoomGiftFrameView) {
      if (this._weddingRoomGiftFrameView.parent) {
        this._weddingRoomGiftFrameView.parent.removeChild(this._weddingRoomGiftFrameView);
      }
      this._weddingRoomGiftFrameView.removeEventListener(Event.CLOSE, $m(this, "closeRoomGift"));
      this._weddingRoomGiftFrameView.dispose();
      this._weddingRoomGiftFrameView = null;
    }
  }

  setup(): void {
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.MARRY_ROOM_LOGIN, $m(this, "__roomLogin"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.MARRY_ROOM_STATE, $m(this, "__updateSelfRoom"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.PLAYER_EXIT_MARRY_ROOM, $m(this, "__removePlayer"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.MARRY_STATUS, $m(this, "__showPropose"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.MARRY_APPLY, $m(this, "__marryApply"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.MARRY_APPLY_REPLY, $m(this, "__marryApplyReply"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.DIVORCE_APPLY, $m(this, "__divorceApply"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.INVITE, $m(this, "__churchInvite"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.MARRYPROP_GET, $m(this, "__marryPropGet"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.AMARRYINFO_REFRESH, $m(this, "__upCivilPlayerView"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.MARRYINFO_GET, $m(this, "__getMarryInfo"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.MARRYROOMSENDGIFT, $m(this, "__showGiftView"));
    this.addEventListener(ChurchManager.SUBMIT_REFUND, $m(this, "__onSubmitRefund"));
  }

  __onSubmitRefund(param1: Event): void {
    SocketManager.Instance.out.refund();
  }

  __upCivilPlayerView(param1: CrazyTankSocketEvent): void {
    PlayerManager.Instance.Self.MarryInfoID = param1.pkg.readInt();
    var _loc2_: boolean = param1.pkg.readBoolean();
    if (_loc2_) {
      PlayerManager.Instance.Self.ID = param1.pkg.readInt();
      PlayerManager.Instance.Self.IsPublishEquit = param1.pkg.readBoolean();
      PlayerManager.Instance.Self.Introduction = param1.pkg.readUTF();
    }
    this.dispatchEvent(new Event(ChurchManager.CIVIL_PLAYER_INFO_MODIFY));
  }

  __getMarryInfo(param1: CrazyTankSocketEvent): void {
    PlayerManager.Instance.Self.Introduction = param1.pkg.readUTF();
    PlayerManager.Instance.Self.IsPublishEquit = param1.pkg.readBoolean();
    this.dispatchEvent(new Event(ChurchManager.CIVIL_SELFINFO_CHANGE));
  }

  __showPropose(param1: CrazyTankSocketEvent): void {
    var _loc2_: number = param1.pkg.readInt();
    var _loc3_: boolean = param1.pkg.readBoolean();
    if (_loc3_) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.manager.PlayerManager.married"));
    }
    else if (PlayerManager.Instance.Self.IsMarried) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.manager.PlayerManager.youMarried"));
    }
    else {
      this._churchProposeFrame = ComponentFactory.Instance.creat("common.church.ChurchProposeFrame");
      this._churchProposeFrame.addEventListener(Event.CLOSE, $m(this, "churchProposeFrameClose"));
      this._churchProposeFrame.spouseID = _loc2_;
      this._churchProposeFrame.show();
    }
  }

  __showGiftView(param1: CrazyTankSocketEvent): void {
    param1.pkg.readByte();
    var _loc2_: number = param1.pkg.readInt();
    if (this._weddingRoomGiftFrameView) {
      if (this._weddingRoomGiftFrameView.parent) {
        this._weddingRoomGiftFrameView.parent.removeChild(this._weddingRoomGiftFrameView);
      }
      this._weddingRoomGiftFrameView.removeEventListener(Event.CLOSE, $m(this, "closeRoomGift"));
      this._weddingRoomGiftFrameView.dispose();
      this._weddingRoomGiftFrameView = null;
    }
    else {
      this._weddingRoomGiftFrameView = ComponentFactory.Instance.creat("church.weddingRoom.frame.WeddingRoomGiftFrameView");
      this._weddingRoomGiftFrameView.addEventListener(Event.CLOSE, $m(this, "closeRoomGift"));
      this._weddingRoomGiftFrameView.txtMoney = _loc2_.toString();
      this._weddingRoomGiftFrameView.show();
    }
  }

  closeRoomGift(param1: Event = null): void {
    if (this._weddingRoomGiftFrameView) {
      this._weddingRoomGiftFrameView.removeEventListener(Event.CLOSE, $m(this, "closeRoomGift"));
      if (this._weddingRoomGiftFrameView.parent) {
        this._weddingRoomGiftFrameView.parent.removeChild(this._weddingRoomGiftFrameView);
      }
      this._weddingRoomGiftFrameView.dispose();
    }
    this._weddingRoomGiftFrameView = null;
  }

  churchProposeFrameClose(param1: Event): void {
    if (this._churchProposeFrame) {
      this._churchProposeFrame.removeEventListener(Event.CLOSE, $m(this, "churchProposeFrameClose"));
      if (this._churchProposeFrame.parent) {
        this._churchProposeFrame.parent.removeChild(this._churchProposeFrame);
      }
    }
    this._churchProposeFrame = null;
  }

  __marryApply(param1: CrazyTankSocketEvent): void {
    var _loc2_: number = param1.pkg.readInt();
    var _loc3_: string = param1.pkg.readUTF();
    var _loc4_: string = param1.pkg.readUTF();
    var _loc5_: number = param1.pkg.readInt();
    if (_loc2_ == PlayerManager.Instance.Self.ID) {
      this._churchMarryApplySuccess = ComponentFactory.Instance.creat("common.church.ChurchMarryApplySuccess");
      this._churchMarryApplySuccess.addEventListener(Event.CLOSE, $m(this, "churchMarryApplySuccessClose"));
      this._churchMarryApplySuccess.show();
      return;
    }
    if (this.checkMarryApplyList(_loc5_)) {
      return;
    }
    this.marryApplyList.push(_loc5_);
    SoundManager.instance.play("018");
    this._proposeResposeFrame = ComponentFactory.Instance.creat("common.church.ChurchProposeResponseFrame");
    this._proposeResposeFrame.addEventListener(Event.CLOSE, $m(this, "ProposeResposeFrameClose"));
    this._proposeResposeFrame.spouseID = _loc2_;
    this._proposeResposeFrame.spouseName = _loc3_;
    this._proposeResposeFrame.answerId = _loc5_;
    this._proposeResposeFrame.love = _loc4_;
    if (CacheSysManager.isLock(CacheConsts.ALERT_IN_FIGHT)) {
      CacheSysManager.getInstance().cache(CacheConsts.ALERT_IN_FIGHT, new AlertAction(this._proposeResposeFrame, LayerManager.GAME_UI_LAYER, LayerManager.BLCAK_BLOCKGOUND));
    }
    else {
      this._proposeResposeFrame.show();
    }
  }

  checkMarryApplyList(param1: number): boolean {
    param1 |= 0;
    var _loc2_: number = 0;
    while (_loc2_ < this.marryApplyList.length) {
      if (param1 == this.marryApplyList[_loc2_]) {
        return true;
      }
      _loc2_++;
    }
    return false;
  }

  churchMarryApplySuccessClose(param1: Event): void {
    if (this._churchMarryApplySuccess) {
      this._churchMarryApplySuccess.removeEventListener(Event.CLOSE, $m(this, "churchMarryApplySuccessClose"));
      if (this._churchMarryApplySuccess.parent) {
        this._churchMarryApplySuccess.parent.removeChild(this._churchMarryApplySuccess);
      }
      this._churchMarryApplySuccess.dispose();
    }
    this._churchMarryApplySuccess = null;
  }

  ProposeResposeFrameClose(param1: Event): void {
    if (this._proposeResposeFrame) {
      this._proposeResposeFrame.removeEventListener(Event.CLOSE, $m(this, "ProposeResposeFrameClose"));
      if (this._proposeResposeFrame.parent) {
        this._proposeResposeFrame.parent.removeChild(this._proposeResposeFrame);
      }
      this._proposeResposeFrame.dispose();
    }
    this._proposeResposeFrame = null;
  }

  __marryApplyReply(param1: CrazyTankSocketEvent): void {
    var _loc6_: ChatData = null;
    var _loc7_: string = null;
    var _loc2_: number = param1.pkg.readInt();
    var _loc3_: boolean = param1.pkg.readBoolean();
    var _loc4_: string = param1.pkg.readUTF();
    var _loc5_: boolean = param1.pkg.readBoolean();
    if (_loc3_) {
      PlayerManager.Instance.Self.IsMarried = true;
      PlayerManager.Instance.Self.SpouseID = _loc2_;
      PlayerManager.Instance.Self.SpouseName = _loc4_;
      TaskManager.onMarriaged();
      TaskManager.requestCanAcceptTask();
      if (PathManager.solveExternalInterfaceEnabel()) {
        ExternalInterfaceManager.sendToAgent(7, PlayerManager.Instance.Self.ID, PlayerManager.Instance.Self.NickName, ServerManager.Instance.zoneName, -1, "", _loc4_);
      }
    }
    if (_loc5_) {
      _loc6_ = new ChatData();
      _loc7_ = "";
      if (_loc3_) {
        _loc6_.channel = ChatInputView.SYS_NOTICE;
        _loc7_ = "<" + _loc4_ + ">" + LanguageMgr.GetTranslation("tank.manager.PlayerManager.isApplicant");
        this._churchDialogueAgreePropose = ComponentFactory.Instance.creat("common.church.ChurchDialogueAgreePropose");
        this._churchDialogueAgreePropose.msgInfo = _loc4_;
        this._churchDialogueAgreePropose.addEventListener(Event.CLOSE, $m(this, "churchDialogueAgreeProposeClose"));
        if (CacheSysManager.isLock(CacheConsts.ALERT_IN_FIGHT)) {
          CacheSysManager.getInstance().cache(CacheConsts.ALERT_IN_FIGHT, new FrameShowAction(this._churchDialogueAgreePropose));
        }
        else {
          this._churchDialogueAgreePropose.show();
        }
      }
      else {
        _loc6_.channel = ChatInputView.SYS_TIP;
        _loc7_ = "<" + _loc4_ + ">" + LanguageMgr.GetTranslation("tank.manager.PlayerManager.refuseMarry");
        if (this._churchDialogueRejectPropose) {
          this._churchDialogueRejectPropose.dispose();
        }
        this._churchDialogueRejectPropose = ComponentFactory.Instance.creat("common.church.ChurchDialogueRejectPropose");
        this._churchDialogueRejectPropose.msgInfo = _loc4_;
        this._churchDialogueRejectPropose.addEventListener(Event.CLOSE, $m(this, "churchDialogueRejectProposeClose"));
        if (CacheSysManager.isLock(CacheConsts.ALERT_IN_FIGHT)) {
          CacheSysManager.getInstance().cache(CacheConsts.ALERT_IN_FIGHT, new AlertAction(this._churchDialogueRejectPropose, LayerManager.GAME_DYNAMIC_LAYER, LayerManager.BLCAK_BLOCKGOUND, "018", true));
        }
        else {
          this._churchDialogueRejectPropose.show();
        }
      }
      _loc6_.msg = StringHelper.rePlaceHtmlTextField(_loc7_);
      ChatManager.Instance.chat(_loc6_);
    }
    else if (_loc3_) {
      this._alertMarried = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("tank.view.task.TaskCatalogContentView.tip"), LanguageMgr.GetTranslation("tank.manager.PlayerManager.youAndOtherMarried", _loc4_), LanguageMgr.GetTranslation("ok"), "", false, false, false, 0, CacheConsts.ALERT_IN_FIGHT);
      this._alertMarried.addEventListener(FrameEvent.RESPONSE, $m(this, "marriedResponse"));
    }
  }

  marriedResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        if (this._alertMarried) {
          if (this._alertMarried.parent) {
            this._alertMarried.parent.removeChild(this._alertMarried);
          }
          this._alertMarried.dispose();
        }
        this._alertMarried = null;
    }
    ObjectUtils.disposeObject(param1.target);
  }

  churchDialogueRejectProposeClose(param1: Event): void {
    if (this._churchDialogueRejectPropose) {
      this._churchDialogueRejectPropose.removeEventListener(Event.CLOSE, $m(this, "churchDialogueRejectProposeClose"));
      if (this._churchDialogueRejectPropose.parent) {
        this._churchDialogueRejectPropose.parent.removeChild(this._churchDialogueRejectPropose);
      }
      this._churchDialogueRejectPropose.dispose();
    }
    this._churchDialogueRejectPropose = null;
  }

  churchDialogueAgreeProposeClose(param1: Event): void {
    if (this._churchDialogueAgreePropose) {
      this._churchDialogueAgreePropose.removeEventListener(Event.CLOSE, $m(this, "churchDialogueAgreeProposeClose"));
      if (this._churchDialogueAgreePropose.parent) {
        this._churchDialogueAgreePropose.parent.removeChild(this._churchDialogueAgreePropose);
      }
      this._churchDialogueAgreePropose.dispose();
    }
    this._churchDialogueAgreePropose = null;
  }

  __divorceApply(param1: CrazyTankSocketEvent): void {
    var _loc2_: boolean = param1.pkg.readBoolean();
    var _loc3_: boolean = param1.pkg.readBoolean();
    if (!_loc2_) {
      return;
    }
    PlayerManager.Instance.Self.IsMarried = false;
    PlayerManager.Instance.Self.SpouseID = 0;
    PlayerManager.Instance.Self.SpouseName = "";
    ChurchManager.instance.selfRoom = null;
    if (!_loc3_) {
      SoundManager.instance.play("018");
      this._churchDialogueUnmarried = ComponentFactory.Instance.creat("ddt.common.church.ChurchDialogueUnmarried");
      if (CacheSysManager.isLock(CacheConsts.ALERT_IN_FIGHT)) {
        CacheSysManager.getInstance().cache(CacheConsts.ALERT_IN_FIGHT, new AlertAction(this._churchDialogueUnmarried, LayerManager.GAME_DYNAMIC_LAYER, LayerManager.BLCAK_BLOCKGOUND));
      }
      else {
        this._churchDialogueUnmarried.show();
      }
      this._churchDialogueUnmarried.addEventListener(Event.CLOSE, $m(this, "churchDialogueUnmarriedClose"));
    }
    else {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.manager.PlayerManager.divorce"));
    }
    if (StateManager.currentStateType == StateType.CHURCH_ROOM && (this.currentRoom.brideID == PlayerManager.Instance.Self.ID || this.currentRoom.createID == PlayerManager.Instance.Self.ID)) {
      StateManager.setState(StateType.CHURCH_ROOM_LIST);
    }
  }

  churchDialogueUnmarriedClose(param1: Event): void {
    SoundManager.instance.play("008");
    if (this._churchDialogueUnmarried) {
      this._churchDialogueUnmarried.removeEventListener(Event.CLOSE, $m(this, "churchDialogueUnmarriedClose"));
      if (this._churchDialogueUnmarried.parent) {
        this._churchDialogueUnmarried.parent.removeChild(this._churchDialogueUnmarried);
      }
      this._churchDialogueUnmarried.dispose();
    }
    this._churchDialogueUnmarried = null;
  }

  __churchInvite(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = null;
    var _loc3_: any = null;
    var _loc4_: ChurchInviteFrame = null;
    if (InviteManager.Instance.enabled) {
      _loc2_ = param1.pkg;
      _loc3_ = new Object();
      $dset(_loc3_, "inviteID", _loc2_.readInt());
      $dset(_loc3_, "inviteName", _loc2_.readUTF());
      $dset(_loc3_, "IsVip", _loc2_.readBoolean());
      $dset(_loc3_, "VIPLevel", _loc2_.readInt());
      $dset(_loc3_, "roomID", _loc2_.readInt());
      $dset(_loc3_, "roomName", _loc2_.readUTF());
      $dset(_loc3_, "pwd", _loc2_.readUTF());
      $dset(_loc3_, "sceneIndex", _loc2_.readInt());
      if (LuckStarManager.Instance.openState) {
        return;
      }
      _loc4_ = ComponentFactory.Instance.creatComponentByStylename("common.church.ChurchInviteFrame");
      _loc4_.msgInfo = _loc3_;
      _loc4_.show();
      SoundManager.instance.play("018");
    }
  }

  __marryPropGet(param1: CrazyTankSocketEvent): void {
    var _loc6_: ChurchRoomInfo = null;
    var _loc2_: PackageIn = param1.pkg;
    PlayerManager.Instance.Self.IsMarried = _loc2_.readBoolean();
    PlayerManager.Instance.Self.SpouseID = _loc2_.readInt();
    PlayerManager.Instance.Self.SpouseName = _loc2_.readUTF();
    var _loc3_: boolean = _loc2_.readBoolean();
    var _loc4_: number = _loc2_.readInt();
    var _loc5_: boolean = _loc2_.readBoolean();
    if (_loc3_) {
      if (!ChurchManager.instance.selfRoom) {
        _loc6_ = new ChurchRoomInfo();
        _loc6_.id = _loc4_;
        ChurchManager.instance.selfRoom = _loc6_;
      }
    }
    else {
      ChurchManager.instance.selfRoom = null;
    }
  }

  __roomLogin(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: boolean = _loc2_.readBoolean();
    if (!_loc3_) {
      return;
    }
    var _loc4_: ChurchRoomInfo = new ChurchRoomInfo();
    _loc4_.id = _loc2_.readInt();
    _loc4_.roomName = _loc2_.readUTF();
    _loc4_.mapID = _loc2_.readInt();
    _loc4_.valideTimes = uint(_loc2_.readInt());
    _loc4_.currentNum = uint(_loc2_.readInt());
    _loc4_.createID = _loc2_.readInt();
    _loc4_.createName = _loc2_.readUTF();
    _loc4_.groomID = _loc2_.readInt();
    _loc4_.groomName = _loc2_.readUTF();
    _loc4_.brideID = _loc2_.readInt();
    _loc4_.brideName = _loc2_.readUTF();
    _loc4_.creactTime = _loc2_.readDate();
    _loc4_.isStarted = _loc2_.readBoolean();
    var _loc5_: number = _loc2_.readByte();
    if (_loc5_ == 1) {
      _loc4_.status = ChurchRoomInfo.WEDDING_NONE;
    }
    else {
      _loc4_.status = ChurchRoomInfo.WEDDING_ING;
    }
    _loc4_.discription = _loc2_.readUTF();
    _loc4_.canInvite = _loc2_.readBoolean();
    var _loc6_: number = _loc2_.readInt();
    ChurchManager.instance.currentScene = _loc6_ == 1 ? Boolean(Boolean(false)) : Boolean(Boolean(true));
    _loc4_.isUsedSalute = _loc2_.readBoolean();
    this.currentRoom = _loc4_;
    if (this.isAdmin(PlayerManager.Instance.Self)) {
      this.selfRoom = _loc4_;
    }
  }

  __updateSelfRoom(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: number = _loc2_.readInt();
    var _loc4_: boolean = _loc2_.readBoolean();
    if (!_loc4_) {
      this.selfRoom = null;
      return;
    }
    if (this.selfRoom == null) {
      this.selfRoom = new ChurchRoomInfo();
    }
    this.selfRoom.id = _loc2_.readInt();
    this.selfRoom.roomName = _loc2_.readUTF();
    this.selfRoom.mapID = _loc2_.readInt();
    this.selfRoom.valideTimes = uint(_loc2_.readInt());
    this.selfRoom.createID = _loc2_.readInt();
    this.selfRoom.groomID = _loc2_.readInt();
    this.selfRoom.brideID = _loc2_.readInt();
    this.selfRoom.creactTime = _loc2_.readDate();
    this.selfRoom.isUsedSalute = _loc2_.readBoolean();
  }

  __removePlayer(param1: CrazyTankSocketEvent): void {
    var _loc2_: number = param1.pkg.clientId;
    if (_loc2_ == PlayerManager.Instance.Self.ID) {
      StateManager.setState(StateType.CHURCH_ROOM_LIST);
    }
  }

  isAdmin(param1: PlayerInfo): boolean {
    if (this._currentRoom && param1) {
      return param1.ID == this._currentRoom.groomID || param1.ID == this._currentRoom.brideID;
    }
    return false;
  }

  sendValidateMarry(param1: BasePlayer): void {
    if (PlayerManager.Instance.Self.Grade < 10) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.manager.PlayerManager.notLvWoo"));
    }
    else if (param1.Grade < 10) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.manager.PlayerManager.notOtherLvWoo"));
    }
    else if (PlayerManager.Instance.Self.IsMarried) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.manager.PlayerManager.IsMarried"));
    }
    else if (PlayerManager.Instance.Self.Sex == param1.Sex) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.manager.PlayerManager.notAllow"));
    }
    else if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
    }
    else {
      SocketManager.Instance.out.sendValidateMarry(param1.ID);
    }
  }

}
$class(ChurchManager, "ddt.manager.ChurchManager", {
  fields(this: ChurchManager) {
    this._currentScene = false;
    this._churchDialogueUnmarried ??= null;
    this._churchProposeFrame ??= null;
    this._proposeResposeFrame ??= null;
    this._churchMarryApplySuccess ??= null;
    this._alertMarried ??= null;
    this._weddingSuccessfulComplete ??= false;
    this._selfRoom ??= null;
    this._currentRoom ??= null;
    this._mapLoader01 ??= null;
    this._mapLoader02 ??= null;
    this._isRemoveLoading = true;
    this._weddingRoomGiftFrameView ??= null;
    this.marryApplyList ??= null;
    this._churchDialogueAgreePropose ??= null;
    this._churchDialogueRejectPropose ??= null;
    this.marryApplyList = new Array();
  },
  describe: "v:_weddingSuccessfulComplete:Boolean;v:_selfRoom:ddt.data::ChurchRoomInfo;a:currentScene:Boolean:readwrite;a:selfRoom:ddt.data::ChurchRoomInfo:readwrite;a:currentRoom:ddt.data::ChurchRoomInfo:readwrite",
});
