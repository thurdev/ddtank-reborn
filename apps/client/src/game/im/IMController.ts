// Gerado de `im/IMController.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $each, $init, $is, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { PresentRecordInfo } from "./info/PresentRecordInfo";
import { PlayerInfo } from "../ddt/data/player/PlayerInfo";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { CustomInfo } from "./info/CustomInfo";
import { MessageBox } from "./messagebox/MessageBox";
import { Timer } from "@ddt/flash/utils/Timer";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { IMEvent } from "./IMEvent";
import { SocketManager } from "../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../ddt/events/CrazyTankSocketEvent";
import { PathManager } from "../ddt/manager/PathManager";
import { MessageTipManager } from "../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { Event } from "@ddt/flash/events/Event";
import { FilterWordManager } from "../ddt/utils/FilterWordManager";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { Step } from "../trainer/data/Step";
import { PlayerPropertyEvent } from "../ddt/events/PlayerPropertyEvent";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import { StageReferance } from "../com/pickgliss/toplevel/StageReferance";
import { SharedManager } from "../ddt/manager/SharedManager";
import { Point } from "@ddt/flash/geom/Point";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { UIModuleLoader } from "../com/pickgliss/loader/UIModuleLoader";
import { UIModuleEvent } from "../com/pickgliss/events/UIModuleEvent";
import { UIModuleSmallLoading } from "../ddt/view/UIModuleSmallLoading";
import { UIModuleTypes } from "../ddt/data/UIModuleTypes";
import { BitmapLoader } from "../com/pickgliss/loader/BitmapLoader";
import { LoaderManager } from "../com/pickgliss/loader/LoaderManager";
import { BaseLoader } from "../com/pickgliss/loader/BaseLoader";
import { ChatManager } from "../ddt/manager/ChatManager";
import { FrameEvent } from "../com/pickgliss/events/FrameEvent";
import { InviteInfo } from "../ddt/data/InviteInfo";
import { InviteManager } from "../ddt/manager/InviteManager";
import { GameManager } from "../game/GameManager";
import { LuckStarManager } from "../luckStar/manager/LuckStarManager";
import { SoundManager } from "../ddt/manager/SoundManager";
import { ResponseInviteFrame } from "../invite/ResponseInviteFrame";
import { TextField } from "@ddt/flash/text/TextField";
import { TextFieldType } from "@ddt/flash/text/TextFieldType";
import { BagStore } from "../ddt/bagStore/BagStore";
import { StateManager } from "../ddt/manager/StateManager";
import { StateType } from "../ddt/states/StateType";
import { AlertManager } from "../com/pickgliss/ui/AlertManager";
import { StringHelper } from "../road7th/utils/StringHelper";
import { RequestVairableCreater } from "../ddt/utils/RequestVairableCreater";
import { LoadCMFriendList } from "../ddt/data/analyze/LoadCMFriendList";
import { LoaderEvent } from "../com/pickgliss/loader/LoaderEvent";
import { RecentContactsAnalyze } from "../ddt/data/analyze/RecentContactsAnalyze";
import { FriendListPlayer } from "../ddt/data/player/FriendListPlayer";
import { ConsortionModelControl } from "../consortion/ConsortionModelControl";
import { ConsortiaPlayerInfo } from "../ddt/data/player/ConsortiaPlayerInfo";
import type { IMView } from "./IMView";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";
import type { BaseAlerFrame } from "../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import type { DisplayLoader } from "../com/pickgliss/loader/DisplayLoader";
import type { PrivateChatFrame } from "./chatFrame/PrivateChatFrame";
import type { FriendGroupFrame } from "./FriendGroupFrame";
import type { PackageIn } from "../road7th/comm/PackageIn";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { InteractiveObject } from "@ddt/flash/display/InteractiveObject";
import type { DictionaryData } from "../road7th/data/DictionaryData";
import type { URLVariables } from "@ddt/flash/net/URLVariables";
import type { CMFriendInfo } from "../ddt/data/CMFriendInfo";
import type { SelfInfo } from "../ddt/data/player/SelfInfo";

export class IMController extends EventDispatcher {
  declare _existChat: PresentRecordInfo[];
  declare _imview: IMView;
  declare _currentPlayer: PlayerInfo;
  declare _panels: Dictionary;
  declare _name: string;
  declare _baseAlerFrame: BaseAlerFrame;
  declare _isShow: boolean;
  declare _recentContactsList: any[];
  declare _isLoadRecentContacts: boolean;
  declare _titleType: number;
  declare _loader: DisplayLoader;
  declare _icon: Bitmap;
  declare isLoadComplete: boolean;
  declare privateChatFocus: boolean;
  declare changeID: number;
  declare cancelflashState: boolean;
  declare customInfo: CustomInfo;
  declare deleteCustomID: number;
  declare _privateFrame: PrivateChatFrame;
  declare _lastId: number;
  declare _changeInfo: PlayerInfo;
  declare _messageBox: MessageBox;
  declare _timer: Timer;
  declare _groupFrame: FriendGroupFrame;
  declare _tempLock: boolean;
  declare _id: number;
  declare _groupId: number;
  declare _groupName: string;
  declare _isAddCMFriend: boolean;
  declare _deleteRecentContact: number;
  declare _likeFriendList: any[];

  static readonly HAS_NEW_MESSAGE: string = "hasNewMessage";
  static readonly NO_MESSAGE: string = "nomessage";
  static readonly ALERT_MESSAGE: string = "alertMessage";
  static readonly MAX_MESSAGE_IN_BOX: number = 10;
  static _instance: IMController = null;

  constructor() {
    super();
    $init(this);
    this._existChat = [];
  }

  static get Instance(): IMController {
    if (IMController._instance == null) {
      IMController._instance = new IMController();
    }
    return IMController._instance;
  }

  setup(): void {
    PlayerManager.Instance.addEventListener(IMEvent.ADDNEW_FRIEND, $m(this, "__addNewFriend"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.GAME_INVITE, $m(this, "__receiveInvite"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.FRIEND_RESPONSE, $m(this, "__friendResponse"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.ONE_ON_ONE_TALK, $m(this, "__privateTalkHandler"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.ADD_CUSTOM_FRIENDS, $m(this, "__addCustomHandler"));
    if (PathManager.CommunityExist()) {
      this.loadIcon();
    }
  }

  __addCustomHandler(param1: CrazyTankSocketEvent): void {
    var _loc7_: number = 0;
    var _loc8_: number = 0;
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: number = _loc2_.readByte();
    var _loc4_: boolean = _loc2_.readBoolean();
    var _loc5_: number = _loc2_.readInt();
    var _loc6_: string = _loc2_.readUTF();
    switch (_loc3_) {
      case 1:
        if (_loc4_) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("IM.addCustom.success", _loc6_));
          this.customInfo = new CustomInfo();
          this.customInfo.ID = _loc5_;
          this.customInfo.Name = _loc6_;
          this.dispatchEvent(new IMEvent(IMEvent.ADD_NEW_GROUP));
        }
        else {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("IM.addCustom.fail", _loc6_));
        }
        break;
      case 2:
        if (_loc4_) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("IM.deleteCustom.success", _loc6_));
          PlayerManager.Instance.deleteCustomGroup(_loc5_);
          _loc7_ = 0;
          while (_loc7_ < PlayerManager.Instance.customList.length) {
            if (PlayerManager.Instance.customList[_loc7_].ID == _loc5_) {
              PlayerManager.Instance.customList.splice(_loc7_, 1);
              break;
            }
            _loc7_++;
          }
          this.deleteCustomID = _loc5_;
          this.dispatchEvent(new IMEvent(IMEvent.DELETE_GROUP));
        }
        else {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("IM.deleteCustom.fail", _loc6_));
        }
        break;
      case 3:
        if (_loc4_) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("IM.alertCustom.success"));
          this.customInfo = new CustomInfo();
          this.customInfo.ID = _loc5_;
          this.customInfo.Name = _loc6_;
          _loc8_ = 0;
          while (_loc8_ < PlayerManager.Instance.customList.length) {
            if (PlayerManager.Instance.customList[_loc8_].ID == _loc5_) {
              PlayerManager.Instance.customList[_loc8_].Name = _loc6_;
              break;
            }
            _loc8_++;
          }
          this.dispatchEvent(new IMEvent(IMEvent.UPDATE_GROUP));
        }
        else {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("IM.alertCustom.fail"));
        }
    }
  }

  checkHasNew(param1: number): boolean {
    param1 |= 0;
    var _loc2_: number = 0;
    while (_loc2_ < this._existChat.length) {
      if (param1 == this._existChat[_loc2_].id && this._existChat[_loc2_].exist == PresentRecordInfo.UNREAD) {
        return true;
      }
      _loc2_++;
    }
    return false;
  }

  __privateTalkHandler(param1: CrazyTankSocketEvent): void {
    var _loc8_: PresentRecordInfo = null;
    var _loc10_: number = 0;
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: number = _loc2_.readInt();
    var _loc4_: string = _loc2_.readUTF();
    var _loc5_: Date = _loc2_.readDate();
    var _loc6_: string = _loc2_.readUTF();
    var _loc7_: boolean = _loc2_.readBoolean();
    var _loc9_: number = 0;
    while (_loc9_ < this._existChat.length) {
      if (this._existChat[_loc9_].id == _loc3_) {
        _loc8_ = this._existChat[_loc9_];
        _loc8_.addMessage(_loc4_, _loc5_, _loc6_);
        if (_loc4_ != PlayerManager.Instance.Self.NickName) {
          this._existChat.splice(_loc9_, 1);
          this._existChat.unshift(_loc8_);
        }
        break;
      }
      _loc9_++;
    }
    if (_loc8_ == null) {
      _loc8_ = new PresentRecordInfo();
      _loc8_.id = _loc3_;
      _loc8_.addMessage(_loc4_, _loc5_, _loc6_);
      this._existChat.unshift(_loc8_);
    }
    this.saveInShared(_loc8_);
    this.getMessage();
    this.saveRecentContactsID(_loc8_.id);
    if (this._privateFrame != null && this._privateFrame.parent && this._privateFrame.playerInfo.ID == _loc3_) {
      _loc10_ = 0;
      while (_loc10_ < this._existChat.length) {
        if (this._existChat[_loc10_].id == _loc3_) {
          this._privateFrame.addMessage(this._existChat[_loc10_].lastMessage);
          this._existChat[_loc10_].exist = PresentRecordInfo.SHOW;
          break;
        }
        _loc10_++;
      }
    }
    else {
      this.setExist(_loc3_, PresentRecordInfo.UNREAD);
      this.changeID = _loc3_;
      this.cancelflashState = false;
      this.dispatchEvent(new Event(IMController.HAS_NEW_MESSAGE));
    }
    if (PlayerManager.Instance.Self.playerState.AutoReply != "" && _loc4_ != PlayerManager.Instance.Self.NickName && !_loc7_) {
      SocketManager.Instance.out.sendOneOnOneTalk(_loc3_, FilterWordManager.filterWrod(PlayerManager.Instance.Self.playerState.AutoReply), true);
    }
  }

  setExist(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc3_: number = 0;
    while (_loc3_ < this._existChat.length) {
      if (this._existChat[_loc3_].id == param1) {
        this._existChat[_loc3_].exist = param2;
        break;
      }
      _loc3_++;
    }
  }

  alertPrivateFrame(param1: number = 0): void {
    param1 |= 0;
    var messages: string[] = null;
    var tempInfo: PresentRecordInfo = null;
    var id: number = param1;
    if (this._privateFrame == null) {
      this._privateFrame = ComponentFactory.Instance.creatComponentByStylename("privateChatFrame");
    }
    if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.IM_OPEN)) {
      return;
    }
    if (id == 0 && (this._existChat.length == 0 || this._existChat.length == 1 && this._privateFrame.parent)) {
      return;
    }
    if (id != 0 && this._lastId == id) {
      return;
    }
    if (this._privateFrame.parent) {
      this.setExist(this._lastId, PresentRecordInfo.HIDE);
      this._privateFrame.parent.removeChild(this._privateFrame);
    }
    if (id != 0) {
      this._changeInfo = PlayerManager.Instance.findPlayer(id);
      this._lastId = id;
    }
    else {
      this._changeInfo = PlayerManager.Instance.findPlayer(this._existChat[0].id);
      this._lastId = this._existChat[0].id;
    }
    try {
      this._privateFrame.playerInfo = this._changeInfo;
    } catch (e: any) {
      SocketManager.Instance.out.sendItemEquip(this._changeInfo.ID, false);
      this._changeInfo.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__IDChange"));
    }
    var i: number = 0;
    while (i < this._existChat.length) {
      if (this._existChat[i].id == this._lastId) {
        this._existChat[i].exist = PresentRecordInfo.SHOW;
        messages = this._existChat[i].messages;
        this._privateFrame.addAllMessage(messages);
        tempInfo = this._existChat[i];
        this.changeID = this._existChat[i].id;
        this.dispatchEvent(new Event(IMController.ALERT_MESSAGE));
        this._existChat.splice(i, 1);
        this._existChat.push(tempInfo);
        break;
      }
      i++;
    }
    if (!this.hasUnreadMessage()) {
      this.dispatchEvent(new Event(IMController.NO_MESSAGE));
    }
    this.getMessage();
    this.saveRecentContactsID(id);
    LayerManager.Instance.addToLayer(this._privateFrame, LayerManager.GAME_TOP_LAYER, true);
  }

  cancelFlash(): void {
    this.cancelflashState = true;
    this.dispatchEvent(new Event(IMController.NO_MESSAGE));
  }

  hasUnreadMessage(): boolean {
    var _loc1_: number = 0;
    while (_loc1_ < this._existChat.length) {
      if (this._existChat[_loc1_].exist == PresentRecordInfo.UNREAD) {
        return true;
      }
      _loc1_++;
    }
    return false;
  }

  __IDChange(param1: PlayerPropertyEvent): void {
    this._changeInfo.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__IDChange"));
    this._privateFrame.playerInfo = this._changeInfo;
  }

  hidePrivateFrame(param1: number): void {
    param1 |= 0;
    StageReferance.stage.focus = StageReferance.stage;
    var _loc2_: number = 0;
    while (_loc2_ < this._existChat.length) {
      if (param1 == this._existChat[_loc2_].id) {
        break;
      }
      if (_loc2_ == this._existChat.length - 1) {
        this.createPresentRecordInfo(param1);
      }
      _loc2_++;
    }
    if (this._existChat.length == 0) {
      this.createPresentRecordInfo(param1);
    }
    this._lastId = 0;
    if (this._privateFrame.parent) {
      this._privateFrame.parent.removeChild(this._privateFrame);
    }
    this.setExist(param1, PresentRecordInfo.HIDE);
  }

  createPresentRecordInfo(param1: number): void {
    param1 |= 0;
    var _loc2_: PresentRecordInfo = null;
    _loc2_ = new PresentRecordInfo();
    _loc2_.id = param1;
    _loc2_.exist = PresentRecordInfo.HIDE;
    this._existChat.push(_loc2_);
  }

  disposePrivateFrame(param1: number): void {
    param1 |= 0;
    StageReferance.stage.focus = StageReferance.stage;
    this._lastId = 0;
    if (this._privateFrame.parent) {
      this._privateFrame.parent.removeChild(this._privateFrame);
    }
    this.removePrivateMessage(param1);
  }

  removePrivateMessage(param1: number): void {
    param1 |= 0;
    var _loc2_: number = 0;
    while (_loc2_ < this._existChat.length) {
      if (this._existChat[_loc2_].id == param1) {
        this.changeID = param1;
        this.dispatchEvent(new Event(IMController.ALERT_MESSAGE));
        this._existChat.splice(_loc2_, 1);
        break;
      }
      _loc2_++;
    }
    if (!this.hasUnreadMessage()) {
      this.dispatchEvent(new Event(IMController.NO_MESSAGE));
    }
  }

  saveInShared(param1: PresentRecordInfo): void {
    var _loc2_: any[] = null;
    if (SharedManager.Instance.privateChatRecord.get(param1.id) == null) {
      SharedManager.Instance.privateChatRecord.set(param1.id, param1.recordMessage);
    }
    else {
      _loc2_ = SharedManager.Instance.privateChatRecord.get(param1.id);
      if (_loc2_ != param1.recordMessage) {
        _loc2_.push(param1.lastRecordMessage);
      }
      SharedManager.Instance.privateChatRecord.set(param1.id, _loc2_);
    }
    SharedManager.Instance.save();
  }

  showMessageBox(param1: DisplayObject): void {
    var _loc2_: Point = null;
    if (this._messageBox == null) {
      this._messageBox = new MessageBox();
      this._timer = new Timer(200);
      this._timer.addEventListener(TimerEvent.TIMER, $m(this, "__timerHandler"));
    }
    if (this.getMessage().length > 0) {
      LayerManager.Instance.addToLayer(this._messageBox, LayerManager.GAME_TOP_LAYER);
      _loc2_ = param1.localToGlobal(new Point(0, 0));
      this._messageBox.y = _loc2_.y - this._messageBox.height;
      this._messageBox.x = _loc2_.x - this._messageBox.width / 2 + param1.width / 2;
      if (this._messageBox.x + this._messageBox.width > StageReferance.stageWidth) {
        this._messageBox.x = StageReferance.stageWidth - this._messageBox.width - 10;
      }
    }
    this._timer.stop();
  }

  getMessage(): PresentRecordInfo[] {
    var _loc2_: number = 0;
    var _loc1_: PresentRecordInfo[] = [];
    if (this._messageBox) {
      _loc2_ = 0;
      while (_loc2_ < this._existChat.length) {
        if (this._existChat[_loc2_].exist != PresentRecordInfo.SHOW) {
          _loc1_.push(this._existChat[_loc2_]);
        }
        if (_loc1_.length == IMController.MAX_MESSAGE_IN_BOX) {
          break;
        }
        _loc2_++;
      }
      this._messageBox.message = _loc1_;
    }
    return _loc1_;
  }

  __timerHandler(param1: TimerEvent): void {
    if (!this._messageBox.overState) {
      this._messageBox.parent.removeChild(this._messageBox);
      this._timer.stop();
    }
  }

  hideMessageBox(): void {
    if (this._messageBox && this._messageBox.parent && this._timer) {
      this._timer.reset();
      this._timer.start();
    }
  }

  setupRecentContactsList(): void {
    if (!this._recentContactsList) {
      this._recentContactsList = [];
    }
    this._recentContactsList = SharedManager.Instance.recentContactsID[PlayerManager.Instance.Self.ID];
    this._isLoadRecentContacts = true;
  }

  switchVisible(): void {
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onUIModuleComplete"));
    UIModuleSmallLoading.Instance.progress = 0;
    UIModuleSmallLoading.Instance.show();
    UIModuleSmallLoading.Instance.addEventListener(Event.CLOSE, $m(this, "__onClose"));
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__onProgress"));
    UIModuleLoader.Instance.addUIModuleImp(UIModuleTypes.IM);
  }

  get icon(): Bitmap {
    return $as(this._loader.content, Bitmap);
  }

  loadIcon(): void {
    this._loader = $as(LoaderManager.Instance.creatAndStartLoad(PathManager.CommunityIcon(), BaseLoader.BITMAP_LOADER), BitmapLoader);
  }

  __friendResponse(param1: CrazyTankSocketEvent): void {
    var _loc6_: string = null;
    var _loc2_: number = param1.pkg.clientId;
    var _loc3_: number = param1.pkg.readInt();
    var _loc4_: string = param1.pkg.readUTF();
    var _loc5_: boolean = param1.pkg.readBoolean();
    if (_loc5_) {
      _loc6_ = LanguageMgr.GetTranslation("tank.view.im.IMController.sameCityfriend");
      _loc6_ = _loc6_.replace(/r/g, "[" + _loc4_ + "]");
    }
    else {
      _loc6_ = "[" + _loc4_ + "]" + LanguageMgr.GetTranslation("tank.view.im.IMController.friend");
    }
    ChatManager.Instance.sysChatYellow(_loc6_);
  }

  __onProgress(param1: UIModuleEvent): void {
    UIModuleSmallLoading.Instance.progress = int(param1.loader.progress * 100);
  }

  __onClose(param1: Event): void {
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onUIModuleComplete"));
    UIModuleSmallLoading.Instance.hide();
    UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__onClose"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__onProgress"));
  }

  __addNewFriend(param1: IMEvent): void {
    this._currentPlayer = $as(param1.data, PlayerInfo);
  }

  privateChat(): void {
    if (this._currentPlayer != null) {
      ChatManager.Instance.privateChatTo(this._currentPlayer.NickName, this._currentPlayer.ID);
    }
  }

  set isShow(param1: boolean) {
    this._isShow = param1;
  }

  hide(): void {
    this._imview.dispose();
    this._imview = null;
  }

  show(): void {
    this._imview = null;
    if (this._imview == null) {
      this._imview = ComponentFactory.Instance.creat("IMFrame");
      this._imview.addEventListener(FrameEvent.RESPONSE, $m(this, "__imviewEvent"));
    }
    LayerManager.Instance.addToLayer(this._imview, LayerManager.GAME_DYNAMIC_LAYER, false);
  }

  __onUIModuleComplete(param1: UIModuleEvent): void {
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onUIModuleComplete"));
    UIModuleSmallLoading.Instance.hide();
    if (param1.module == UIModuleTypes.IM) {
      if (this._isLoadRecentContacts) {
        PlayerManager.Instance.addEventListener(PlayerManager.RECENT_CONTAST_COMPLETE, $m(this, "__recentContactsComplete"));
        this.loadRecentContacts();
      }
      else {
        if (!this.isLoadComplete) {
          return;
        }
        if (this._isShow) {
          this.hide();
        }
        else {
          this.show();
          this._isShow = true;
          this._isLoadRecentContacts = false;
        }
      }
    }
  }

  __recentContactsComplete(param1: Event): void {
    PlayerManager.Instance.removeEventListener(PlayerManager.RECENT_CONTAST_COMPLETE, $m(this, "__recentContactsComplete"));
    if (!this.isLoadComplete) {
      return;
    }
    if (this._isShow) {
      this.hide();
    }
    else {
      this.show();
      this._isShow = true;
      this._isLoadRecentContacts = false;
    }
  }

  __receiveInvite(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = null;
    var _loc3_: InviteInfo = null;
    if (this.getInviteState() && InviteManager.Instance.enabled) {
      if (PlayerManager.Instance.Self.Grade < 4) {
        return;
      }
      if (!SharedManager.Instance.showInvateWindow) {
        return;
      }
      _loc2_ = param1.pkg;
      _loc3_ = new InviteInfo();
      _loc3_.playerid = _loc2_.readInt();
      _loc3_.roomid = _loc2_.readInt();
      _loc3_.mapid = _loc2_.readInt();
      _loc3_.secondType = _loc2_.readByte();
      _loc3_.gameMode = _loc2_.readByte();
      _loc3_.hardLevel = _loc2_.readByte();
      _loc3_.levelLimits = _loc2_.readByte();
      _loc3_.nickname = _loc2_.readUTF();
      _loc3_.IsVip = _loc2_.readBoolean();
      _loc3_.VIPLevel = _loc2_.readInt();
      _loc3_.RN = _loc2_.readUTF();
      _loc3_.password = _loc2_.readUTF();
      _loc3_.barrierNum = _loc2_.readInt();
      _loc3_.isOpenBoss = _loc2_.readBoolean();
      if (_loc3_.gameMode > 2 && PlayerManager.Instance.Self.Grade < GameManager.MinLevelDuplicate) {
        return;
      }
      if (LuckStarManager.Instance.openState) {
        return;
      }
      this.startReceiveInvite(_loc3_);
    }
  }

  startReceiveInvite(param1: InviteInfo): void {
    SoundManager.instance.play("018");
    var _loc2_: InteractiveObject = StageReferance.stage.focus;
    var _loc3_: ResponseInviteFrame = ResponseInviteFrame.newInvite(param1);
    _loc3_.show();
    if ($is(_loc2_, TextField)) {
      if ((_loc2_ as TextField).type == TextFieldType.INPUT) {
        StageReferance.stage.focus = _loc2_;
      }
    }
  }

  getInviteState(): boolean {
    if (!SharedManager.Instance.showInvateWindow) {
      return false;
    }
    if (BagStore.instance.storeOpenAble) {
      return false;
    }
    switch (StateManager.currentStateType) {
      case StateType.MAIN:
      case StateType.ROOM_LIST:
      case StateType.DUNGEON_LIST:
        return true;
      default:
        return false;
    }
  }

  set titleType(param1: number) {
    param1 |= 0;
    this._titleType = param1;
  }

  get titleType(): number {
    return this._titleType;
  }

  addFriend(param1: string): void {
    if (this.isMaxFriend()) {
      return;
    }
    this._name = param1;
    if (!this.checkFriendExist(this._name)) {
      this.alertGroupFrame(this._name);
    }
  }

  isMaxFriend(): boolean {
    var _loc1_: number = 0;
    if (PlayerManager.Instance.Self.IsVIP) {
      _loc1_ = PlayerManager.Instance.Self.VIPLevel + 2;
    }
    if (PlayerManager.Instance.friendList.length >= 200 + _loc1_ * 50) {
      this._baseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.im.IMController.addFriend", 200 + _loc1_ * 50), "", "", false, false, false, LayerManager.ALPHA_BLOCKGOUND);
      this._baseAlerFrame.addEventListener(FrameEvent.RESPONSE, $m(this, "__close"));
      return true;
    }
    return false;
  }

  alertGroupFrame(param1: string): void {
    if (this._groupFrame == null) {
      this._groupFrame = ComponentFactory.Instance.creatComponentByStylename("friendGroupFrame");
      this._groupFrame.nickName = param1;
    }
    LayerManager.Instance.addToLayer(this._groupFrame, LayerManager.STAGE_DYANMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    this._tempLock = ChatManager.Instance.lock;
    StageReferance.stage.focus = this._groupFrame;
  }

  clearGroupFrame(): void {
    this._groupFrame = null;
  }

  __close(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    if (this._baseAlerFrame) {
      this._baseAlerFrame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__close"));
      this._baseAlerFrame.dispose();
      this._baseAlerFrame = null;
    }
  }

  addBlackList(param1: string): void {
    if (PlayerManager.Instance.blackList.length >= 100) {
      this._baseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.im.IMController.addBlackList"), "", "", false, false, false, LayerManager.ALPHA_BLOCKGOUND);
      this._baseAlerFrame.addEventListener(FrameEvent.RESPONSE, $m(this, "__closeII"));
      return;
    }
    this._name = param1;
    if (!this.checkBlackListExit(param1)) {
      if (this._baseAlerFrame) {
        this._baseAlerFrame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventII"));
        this._baseAlerFrame.dispose();
        this._baseAlerFrame = null;
      }
      this._baseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.im.IMController.issure"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, true, true);
      this._baseAlerFrame.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEvent"));
      this._tempLock = ChatManager.Instance.lock;
    }
  }

  __closeII(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    if (this._baseAlerFrame) {
      this._baseAlerFrame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__closeII"));
      this._baseAlerFrame.dispose();
      this._baseAlerFrame = null;
    }
  }

  __frameEvent(param1: FrameEvent): void {
    if (StateManager.currentStateType == StateType.MAIN) {
      ChatManager.Instance.lock = this._tempLock;
    }
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        if (this._baseAlerFrame) {
          this._baseAlerFrame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEvent"));
          this._baseAlerFrame.dispose();
          this._baseAlerFrame = null;
        }
        this.__addBlack();
        break;
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        if (this._baseAlerFrame) {
          this._baseAlerFrame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEvent"));
          this._baseAlerFrame.dispose();
          this._baseAlerFrame = null;
        }
    }
  }

  __frameEventII(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    if (StateManager.currentStateType == StateType.MAIN) {
      ChatManager.Instance.lock = this._tempLock;
    }
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        if (this._baseAlerFrame) {
          this._baseAlerFrame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventII"));
          this._baseAlerFrame.dispose();
          this._baseAlerFrame = null;
        }
        this.alertGroupFrame(this._name);
        break;
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        if (this._baseAlerFrame) {
          this._baseAlerFrame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventII"));
          this._baseAlerFrame.dispose();
          this._baseAlerFrame = null;
        }
    }
  }

  __addBlack(): void {
    SoundManager.instance.play("008");
    SocketManager.Instance.out.sendAddFriend(this._name, 1);
    this._name = "";
  }

  __addFriend(): void {
    SoundManager.instance.play("008");
    SocketManager.Instance.out.sendAddFriend(this._name, 0);
    this._name = "";
  }

  deleteFriend(param1: number, param2: boolean = false): void {
    param1 |= 0;
    this._id = param1;
    this.disposeAlert();
    if (!param2) {
      this._baseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.im.IMFriendItem.deleteFriend"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, true, true, LayerManager.ALPHA_BLOCKGOUND);
      this._baseAlerFrame.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventIII"));
    }
    else {
      this._baseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.im.IMBlackItem.sure"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, true, true, LayerManager.ALPHA_BLOCKGOUND);
      this._baseAlerFrame.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventIII"));
    }
  }

  deleteGroup(param1: number, param2: string): void {
    param1 |= 0;
    this._groupId = param1;
    this._groupName = param2;
    this.disposeAlert();
    this._baseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.im.IMGourp.sure", param2), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, true, true, LayerManager.ALPHA_BLOCKGOUND);
    this._baseAlerFrame.addEventListener(FrameEvent.RESPONSE, $m(this, "__deleteGroupEvent"));
  }

  __deleteGroupEvent(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        this.disposeAlert();
        SocketManager.Instance.out.sendCustomFriends(2, this._groupId, this._groupName);
        break;
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        this.disposeAlert();
    }
  }

  __frameEventIII(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        this.disposeAlert();
        SocketManager.Instance.out.sendDelFriend(this._id);
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.im.IMController.success"));
        this._id = -1;
        break;
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        this.disposeAlert();
    }
  }

  disposeAlert(): void {
    if (this._baseAlerFrame) {
      this._baseAlerFrame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventIII"));
      this._baseAlerFrame.dispose();
      this._baseAlerFrame = null;
    }
  }

  checkBlackListExit(param1: string): boolean {
    var _loc3_: PlayerInfo = null;
    if (param1 == PlayerManager.Instance.Self.NickName) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.im.IMController.cannot"));
      return true;
    }
    var _loc2_: DictionaryData = PlayerManager.Instance.blackList;
    for (_loc3_ of $each(_loc2_)) {
      if (_loc3_.NickName == param1) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.im.IMController.thisplayer"));
        return true;
      }
    }
    return false;
  }

  checkFriendExist(param1: string): boolean {
    var _loc3_: PlayerInfo = null;
    var _loc4_: DictionaryData = null;
    var _loc5_: PlayerInfo = null;
    if (!param1) {
      return true;
    }
    if (param1.toLowerCase() == PlayerManager.Instance.Self.NickName.toLowerCase()) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.im.IMController.cannotAddSelfFriend"));
      return true;
    }
    var _loc2_: DictionaryData = PlayerManager.Instance.friendList;
    for (_loc3_ of $each(_loc2_)) {
      if (_loc3_.NickName == param1) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.im.IMController.chongfu"));
        return true;
      }
    }
    _loc4_ = PlayerManager.Instance.blackList;
    for (_loc5_ of $each(_loc4_)) {
      if (_loc5_.NickName == param1) {
        this._name = param1;
        this._baseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.im.IMController.thisone"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, true, true, LayerManager.ALPHA_BLOCKGOUND);
        this._baseAlerFrame.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventII"));
        return true;
      }
    }
    return false;
  }

  isFriend(param1: string): boolean {
    var _loc3_: PlayerInfo = null;
    var _loc2_: DictionaryData = PlayerManager.Instance.friendList;
    for (_loc3_ of $each(_loc2_)) {
      if (_loc3_.NickName == param1) {
        return true;
      }
    }
    return false;
  }

  isBlackList(param1: string): boolean {
    var _loc3_: PlayerInfo = null;
    var _loc2_: DictionaryData = PlayerManager.Instance.blackList;
    for (_loc3_ of $each(_loc2_)) {
      if (_loc3_.NickName == param1) {
        return true;
      }
    }
    return false;
  }

  __imviewEvent(param1: FrameEvent): void {
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      SoundManager.instance.play("008");
      this.hide();
    }
  }

  createConsortiaLoader(): void {
    var _loc1_: URLVariables = null;
    var _loc2_: BaseLoader = null;
    if (!StringHelper.isNullOrEmpty(PathManager.CommunityFriendList())) {
      _loc1_ = RequestVairableCreater.creatWidthKey(true);
      $dset(_loc1_, "uid", PlayerManager.Instance.Account.Account);
      _loc2_ = LoaderManager.Instance.creatLoader(PathManager.CommunityFriendList(), BaseLoader.REQUEST_LOADER, _loc1_);
      _loc2_.analyzer = new LoadCMFriendList($m(this, "setupCMFriendList"));
      _loc2_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
      LoaderManager.Instance.startLoad(_loc2_);
    }
  }

  setupCMFriendList(param1: LoadCMFriendList): void {
    this.dispatchEvent(new Event(Event.COMPLETE));
    if (PlayerManager.Instance.Self.IsFirst == 1 && this._isAddCMFriend) {
      this.cmFriendAddToFriend();
    }
  }

  cmFriendAddToFriend(): void {
    var _loc3_: CMFriendInfo = null;
    this._isAddCMFriend = false;
    var _loc1_: DictionaryData = PlayerManager.Instance.CMFriendList;
    var _loc2_: DictionaryData = PlayerManager.Instance.friendList;
    for (_loc3_ of $each(_loc1_)) {
      if (_loc3_.IsExist && !_loc2_.get(_loc3_.UserId)) {
        SocketManager.Instance.out.sendAddFriend(_loc3_.NickName, 0, true);
        _loc1_.remove(_loc3_.UserName);
      }
    }
  }

  __onLoadError(param1: LoaderEvent): void {
  }

  loadRecentContacts(): void {
    var _loc1_: URLVariables = RequestVairableCreater.creatWidthKey(true);
    $dset(_loc1_, "id", PlayerManager.Instance.Self.ID);
    $dset(_loc1_, "recentContacts", this.getFullRecentContactsID());
    var _loc2_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("IMRecentContactsList.ashx"), BaseLoader.REQUEST_LOADER, _loc1_);
    _loc2_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.LoadingBuddyListFailure");
    _loc2_.analyzer = new RecentContactsAnalyze($m(PlayerManager.Instance, "setupRecentContacts"));
    _loc2_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    LoaderManager.Instance.startLoad(_loc2_);
    this._isLoadRecentContacts = false;
  }

  get recentContactsList(): any[] {
    return this._recentContactsList;
  }

  getFullRecentContactsID(): string {
    var _loc2_: number = 0;
    var _loc1_: string = "";
    for (_loc2_ of $each(this._recentContactsList)) {
      if (_loc2_ != 0) {
        _loc1_ += String(_loc2_) + ",";
      }
    }
    _loc1_ = _loc1_.substr(0, _loc1_.length - 1);
    if (_loc1_ == "") {
      _loc1_ = "0";
    }
    return _loc1_;
  }

  saveRecentContactsID(param1: number = 0): void {
    param1 |= 0;
    if (!this._recentContactsList) {
      this._recentContactsList = [];
    }
    if (param1 == PlayerManager.Instance.Self.ID) {
      return;
    }
    if (this._recentContactsList.length < 20) {
      if (this.testIdentical(param1) != -1) {
        this._recentContactsList.splice(this.testIdentical(param1), 1);
      }
      this._recentContactsList.unshift(param1);
    }
    else {
      if (this.testIdentical(param1) != -1) {
        this._recentContactsList.splice(this.testIdentical(param1), 1);
      }
      else {
        this._recentContactsList.splice(-1, 1);
      }
      this._recentContactsList.unshift(param1);
    }
    $dset(SharedManager.Instance.recentContactsID, String(PlayerManager.Instance.Self.ID), this._recentContactsList);
    SharedManager.Instance.save();
    this._isLoadRecentContacts = true;
  }

  deleteRecentContacts(param1: number = 0): void {
    param1 |= 0;
    if (!this._recentContactsList) {
      return;
    }
    this._deleteRecentContact = param1;
    if (this._baseAlerFrame) {
      this._baseAlerFrame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__deleteRecentContact"));
      this._baseAlerFrame.dispose();
      this._baseAlerFrame = null;
    }
    this._baseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("im.IMController.deleteRecentContactsInfo"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, true, true, LayerManager.ALPHA_BLOCKGOUND);
    this._baseAlerFrame.addEventListener(FrameEvent.RESPONSE, $m(this, "__deleteRecentContact"));
  }

  __deleteRecentContact(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        if (this._baseAlerFrame) {
          this._baseAlerFrame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__deleteRecentContact"));
          this._baseAlerFrame.dispose();
          this._baseAlerFrame = null;
        }
        if (this.testIdentical(this._deleteRecentContact) != -1) {
          this._recentContactsList.splice(this.testIdentical(this._deleteRecentContact), 1);
          if (this._deleteRecentContact != 0) {
            PlayerManager.Instance.deleteRecentContact(this._deleteRecentContact);
          }
        }
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.im.IMController.success"));
        $dset(SharedManager.Instance.recentContactsID, String(PlayerManager.Instance.Self.ID), this._recentContactsList);
        SharedManager.Instance.save();
        this._isLoadRecentContacts = true;
        break;
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.CANCEL_CLICK:
        if (this._baseAlerFrame) {
          this._baseAlerFrame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__deleteRecentContact"));
          this._baseAlerFrame.dispose();
          this._baseAlerFrame = null;
        }
    }
  }

  testIdentical(param1: number): number {
    param1 |= 0;
    var _loc2_: number = 0;
    if (this._recentContactsList) {
      _loc2_ = 0;
      while (_loc2_ < this._recentContactsList.length) {
        if (this._recentContactsList[_loc2_] == param1) {
          return _loc2_;
        }
        _loc2_++;
      }
    }
    return -1;
  }

  getRecentContactsStranger(): any[] {
    var _loc2_: FriendListPlayer = null;
    var _loc1_: any[] = [];
    for (_loc2_ of $each(PlayerManager.Instance.recentContacts)) {
      if (this.testAlikeName(_loc2_.NickName)) {
        _loc1_.push(_loc2_);
      }
    }
    return _loc1_;
  }

  testAlikeName(param1: string): boolean {
    var _loc2_: any[] = [];
    _loc2_ = PlayerManager.Instance.friendList.list;
    _loc2_ = _loc2_.concat(PlayerManager.Instance.blackList.list);
    _loc2_ = _loc2_.concat(ConsortionModelControl.Instance.model.memberList.list);
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_.length) {
      if ($is(_loc2_[_loc3_], FriendListPlayer) && ($as(_loc2_[_loc3_], FriendListPlayer)).NickName == param1) {
        return false;
      }
      if ($is(_loc2_[_loc3_], ConsortiaPlayerInfo) && ($as(_loc2_[_loc3_], ConsortiaPlayerInfo)).NickName == param1) {
        return false;
      }
      _loc3_++;
    }
    return true;
  }

  sortAcademyPlayer(param1: any[]): any[] {
    var _loc5_: PlayerInfo = null;
    var _loc6_: PlayerInfo = null;
    var _loc2_: any[] = [];
    var _loc3_: SelfInfo = PlayerManager.Instance.Self;
    if (_loc3_.getMasterOrApprentices().length <= 0) {
      return param1;
    }
    var _loc4_: DictionaryData = _loc3_.getMasterOrApprentices();
    if (_loc3_.getMasterOrApprentices().length > 0) {
      for (_loc5_ of $each(param1)) {
        if (_loc4_.get(_loc5_.ID) && _loc5_.ID != _loc3_.ID) {
          if (_loc5_.ID == _loc3_.masterID) {
            _loc2_.unshift(_loc5_);
          }
          else {
            _loc2_.push(_loc5_);
          }
        }
      }
      for (_loc6_ of $each(_loc2_)) {
        param1.splice(param1.indexOf(_loc6_), 1);
      }
    }
    return _loc2_.concat(param1);
  }

  set likeFriendList(param1: any[]) {
    this._likeFriendList = param1;
  }

  get likeFriendList(): any[] {
    return this._likeFriendList;
  }

}
$class(IMController, "im.IMController", {
  fields(this: IMController) {
    this._existChat ??= null;
    this._imview ??= null;
    this._currentPlayer ??= null;
    this._panels ??= null;
    this._name ??= null;
    this._baseAlerFrame ??= null;
    this._isShow ??= false;
    this._recentContactsList ??= null;
    this._isLoadRecentContacts ??= false;
    this._titleType ??= 0;
    this._loader ??= null;
    this._icon ??= null;
    this.isLoadComplete = false;
    this.privateChatFocus ??= false;
    this.changeID ??= 0;
    this.cancelflashState ??= false;
    this.customInfo ??= null;
    this.deleteCustomID ??= 0;
    this._privateFrame ??= null;
    this._lastId ??= 0;
    this._changeInfo ??= null;
    this._messageBox ??= null;
    this._timer ??= null;
    this._groupFrame ??= null;
    this._tempLock ??= false;
    this._id ??= 0;
    this._groupId ??= 0;
    this._groupName ??= null;
    this._isAddCMFriend = true;
    this._deleteRecentContact ??= 0;
    this._likeFriendList ??= null;
  },
  describe: "v:isLoadComplete:Boolean;v:privateChatFocus:Boolean;v:changeID:int;v:cancelflashState:Boolean;v:customInfo:im.info::CustomInfo;v:deleteCustomID:int;a:icon:flash.display::Bitmap:readonly;a:isShow:Boolean:writeonly;a:titleType:int:readwrite;a:recentContactsList:Array:readonly;a:likeFriendList:Array:readwrite",
});
