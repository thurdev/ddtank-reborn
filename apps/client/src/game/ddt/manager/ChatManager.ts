// Gerado de `ddt/manager/ChatManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m, uint } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { ShopBugleView } from "../../shop/view/ShopBugleView";
import { ChatModel } from "../view/chat/ChatModel";
import { DebugStats } from "../../com/pickgliss/debug/DebugStats";
import { ChatData } from "../view/chat/ChatData";
import { ChatFormats } from "../view/chat/ChatFormats";
import { Helpers } from "../utils/Helpers";
import { ChatInputView } from "../view/chat/ChatInputView";
import { ChatOutputView } from "../view/chat/ChatOutputView";
import { PlayerManager } from "./PlayerManager";
import { ShopManager } from "./ShopManager";
import { LanguageMgr } from "./LanguageMgr";
import { EquipType } from "../data/EquipType";
import { SocketManager } from "./SocketManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { ChatEvent } from "../view/chat/ChatEvent";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { ErrorEvent } from "@ddt/flash/events/ErrorEvent";
import { StringHelper } from "../../road7th/utils/StringHelper";
import { CrazyTankSocketEvent } from "../events/CrazyTankSocketEvent";
import { PackageIn } from "../../road7th/comm/PackageIn";
import { Event } from "@ddt/flash/events/Event";
import { CaddyModel } from "../view/caddyII/CaddyModel";
import { ItemManager } from "./ItemManager";
import { CardInfo } from "../../cardSystem/data/CardInfo";
import { InventoryItemInfo } from "../data/goods/InventoryItemInfo";
import { IMController } from "../../im/IMController";
import { StateManager } from "./StateManager";
import { StateType } from "../states/StateType";
import { RoomManager } from "../../room/RoomManager";
import { GameManager } from "../../game/GameManager";
import { ChatHelper } from "../utils/ChatHelper";
import { Step } from "../../trainer/data/Step";
import { TaskManager } from "./TaskManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PackageOut } from "../../road7th/comm/PackageOut";
import { ePackageType } from "../data/socket/ePackageType";
import type { ChatView } from "../view/chat/ChatView";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";
import type { ItemTemplateInfo } from "../data/goods/ItemTemplateInfo";
import type { DictionaryData } from "../../road7th/data/DictionaryData";
import type { PlayerInfo } from "../data/player/PlayerInfo";

export class ChatManager extends EventDispatcher {
  declare _shopBugle: ShopBugleView;
  declare chatDisabled: boolean;
  declare _chatView: ChatView;
  declare _model: ChatModel;
  declare _state: number;
  declare _visibleSwitchEnable: boolean;
  declare _focusFuncEnabled: boolean;
  declare fpsContainer: DebugStats;

  static readonly CHAT_HALL_STATE: number = 0;
  static readonly CHAT_GAME_STATE: number = 1;
  static readonly CHAT_CLUB_STATE: number = 2;
  static readonly CHAT_WEDDINGLIST_STATE: number = 3;
  static readonly CHAT_WEDDINGROOM_STATE: number = 4;
  static readonly CHAT_ROOM_STATE: number = 5;
  static readonly CHAT_ROOMLIST_STATE: number = 6;
  static readonly CHAT_DUNGEONLIST_STATE: number = 7;
  static readonly CHAT_GAMEOVER_STATE: number = 8;
  static readonly CHAT_GAME_LOADING: number = 9;
  static readonly CHAT_DUNGEON_STATE: number = 10;
  static readonly CHAT_CONSORTIA_CHAT_VIEW: number = 12;
  static readonly CHAT_CONSORTIA_ALL: number = 13;
  static readonly CHAT_CIVIL_VIEW: number = 14;
  static readonly CHAT_TOFFLIST_VIEW: number = 15;
  static readonly CHAT_SHOP_STATE: number = 16;
  static readonly CHAT_HOTSPRING_VIEW: number = 17;
  static readonly CHAT_HOTSPRING_ROOM_VIEW: number = 18;
  static readonly CHAT_HOTSPRING_ROOM_GOLD_VIEW: number = 19;
  static readonly CHAT_TRAINER_STATE: number = 20;
  static readonly CHAT_GAMEOVER_TROPHY: number = 21;
  static readonly CHAT_TRAINER_ROOM_LOADING: number = 22;
  static readonly CHAT_LITTLEHALL: number = 26;
  static readonly CHAT_LITTLEGAME: number = 24;
  static readonly CHAT_FIGHT_LIB: number = 23;
  static readonly CHAT_ACADEMY_VIEW: number = 25;
  static readonly CHAT_FARM: number = 27;
  static readonly CHAT_WORLDBOS_ROOM: number = 28;
  static SHIELD_NOTICE: boolean = false;
  static _instance: ChatManager = null;

  constructor() {
    super();
    $init(this);
  }

  static get Instance(): ChatManager {
    if (ChatManager._instance == null) {
      ChatManager._instance = new ChatManager();
    }
    return ChatManager._instance;
  }

  chat(param1: ChatData, param2: boolean = true): void {
    if (this.chatDisabled) {
      return;
    }
    if (param2) {
      ChatFormats.formatChatStyle(param1);
    }
    param1.htmlMessage = Helpers.deCodeString(param1.htmlMessage);
    this._model.addChat(param1);
  }

  get isInGame(): boolean {
    return this.output.isInGame();
  }

  set focusFuncEnabled(param1: boolean) {
    this._focusFuncEnabled = param1;
  }

  get focusFuncEnabled(): boolean {
    return this._focusFuncEnabled;
  }

  get input(): ChatInputView {
    return this._chatView.input;
  }

  set inputChannel(param1: number) {
    param1 |= 0;
    this._chatView.input.channel = param1;
  }

  get lock(): boolean {
    return this._chatView.output.isLock;
  }

  set lock(param1: boolean) {
    this._chatView.output.isLock = param1;
  }

  get model(): ChatModel {
    return this._model;
  }

  get output(): ChatOutputView {
    return this._chatView.output;
  }

  set outputChannel(param1: number) {
    param1 |= 0;
    this._chatView.output.channel = param1;
  }

  privateChatTo(param1: string, param2: number = 0, param3: any = null): void {
    param2 |= 0;
    this._chatView.input.setPrivateChatTo(param1, param2, param3);
  }

  sendBugle(param1: string, param2: number): void {
    param2 |= 0;
    if (PlayerManager.Instance.Self.PropBag.getItemCountByTemplateId(param2, true) <= 0) {
      if (ShopManager.Instance.getMoneyShopItemByTemplateID(param2)) {
        this.input.setInputText(param1);
      }
      this.sysChatYellow(LanguageMgr.GetTranslation("tank.manager.ChatManager.tool"));
      if (!this._shopBugle || !this._shopBugle.info) {
        this._shopBugle = new ShopBugleView(param2);
      }
      else if (this._shopBugle.type != param2) {
        this._shopBugle.dispose();
        this._shopBugle = null;
        this._shopBugle = new ShopBugleView(param2);
      }
    }
    else {
      param1 = Helpers.enCodeString(param1);
      if (param2 == EquipType.T_SBUGLE) {
        SocketManager.Instance.out.sendSBugle(param1);
      }
      else if (param2 == EquipType.T_BBUGLE) {
        SocketManager.Instance.out.sendBBugle(param1, param2);
      }
      else if (param2 == EquipType.T_CBUGLE) {
        SocketManager.Instance.out.sendCBugle(param1);
      }
    }
  }

  sendChat(param1: ChatData): void {
    if (param1.msg == "showDebugStatus -fps") {
      if (!this.fpsContainer) {
        this.fpsContainer = new DebugStats();
        LayerManager.Instance.addToLayer(this.fpsContainer, LayerManager.STAGE_TOP_LAYER);
      }
      else {
        if (this.fpsContainer.parent) {
          this.fpsContainer.parent.removeChild(this.fpsContainer);
        }
        this.fpsContainer = null;
      }
      return;
    }
    if (this.chatDisabled) {
      return;
    }
    if (param1.channel == ChatInputView.PRIVATE) {
      this.sendPrivateMessage(param1.receiver, param1.msg, param1.receiverID);
    }
    else if (param1.channel == ChatInputView.CROSS_BUGLE) {
      this.sendBugle(param1.msg, EquipType.T_CBUGLE);
    }
    else if (param1.channel == ChatInputView.BIG_BUGLE) {
      this.sendBugle(param1.msg, EquipType.T_BBUGLE);
    }
    else if (param1.channel == ChatInputView.SMALL_BUGLE) {
      this.sendBugle(param1.msg, EquipType.T_SBUGLE);
    }
    else if (param1.channel == ChatInputView.CONSORTIA) {
      this.sendMessage(param1.channel, param1.sender, param1.msg, false);
      this.dispatchEvent(new ChatEvent(ChatEvent.SEND_CONSORTIA));
    }
    else if (param1.channel == ChatInputView.TEAM) {
      this.sendMessage(param1.channel, param1.sender, param1.msg, true);
    }
    else if (param1.channel == ChatInputView.CURRENT) {
      this.sendMessage(param1.channel, param1.sender, param1.msg, false);
    }
    else if (param1.channel == ChatInputView.CHURCH_CHAT) {
      this.sendMessage(param1.channel, param1.sender, param1.msg, false);
    }
    else if (param1.channel == ChatInputView.HOTSPRING_ROOM) {
      this.sendMessage(param1.channel, param1.sender, param1.msg, false);
    }
    else if (param1.channel == ChatInputView.WORLDBOSS_ROOM) {
      this.sendMessage(param1.channel, param1.sender, param1.msg, false);
    }
  }

  checkSupportNativeCursor(param1: MouseEvent): boolean {
    var _loc2_: DisplayObject = $as(param1.target, DisplayObject);
    if (_loc2_ == null) {
      return true;
    }
    if (this.input.contains(_loc2_) || this.output.contains(_loc2_)) {
      return false;
    }
    return true;
  }

  sendFace(param1: number): void {
    param1 |= 0;
    SocketManager.Instance.out.sendFace(param1);
  }

  setFocus(): void {
    this._chatView.input.inputField.setFocus();
  }

  releaseFocus(): void {
    StageReferance.stage.focus = StageReferance.stage;
  }

  setup(): void {
    if (this._chatView) {
      throw new ErrorEvent("ChatManager setup Error :", false, false, "");
    }
    this.initView();
    this.initEvent();
  }

  get state(): number {
    return this._state;
  }

  set state(param1: number) {
    param1 |= 0;
    if (this._state == param1) {
      return;
    }
    this._state = param1;
    this._chatView.state = this._state;
  }

  switchVisible(): void {
    if (this._visibleSwitchEnable) {
      if (this._chatView.input.parent) {
        this._chatView.input.parent.removeChild(this._chatView.input);
        this._chatView.output.functionEnabled = false;
        this._chatView.input.fastReplyPanel.isEditing = false;
        StageReferance.stage.focus = null;
      }
      else {
        this._chatView.addChild(this.input);
        this._chatView.output.functionEnabled = true;
        this._chatView.input.inputField.setFocus();
      }
    }
    this._chatView.input.hidePanel();
  }

  sysChatRed(param1: string): void {
    var _loc2_: ChatData = new ChatData();
    _loc2_.channel = ChatInputView.SYS_NOTICE;
    _loc2_.msg = StringHelper.trim(param1);
    this.chat(_loc2_);
  }

  sysChatYellow(param1: string): void {
    var _loc2_: ChatData = new ChatData();
    _loc2_.channel = ChatInputView.SYS_TIP;
    _loc2_.msg = StringHelper.trim(param1);
    this.chat(_loc2_);
  }

  sysChatLinkYellow(param1: string): void {
    var _loc2_: ChatData = new ChatData();
    _loc2_.type = ChatFormats.CLICK_EFFORT;
    _loc2_.channel = ChatInputView.SYS_TIP;
    _loc2_.msg = StringHelper.trim(param1);
    this.chat(_loc2_);
  }

  get view(): ChatView {
    return this._chatView;
  }

  get visibleSwitchEnable(): boolean {
    return this._visibleSwitchEnable;
  }

  set visibleSwitchEnable(param1: boolean) {
    if (this._visibleSwitchEnable == param1) {
      return;
    }
    this._visibleSwitchEnable = param1;
  }

  __bBugle(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = $as(param1.pkg, PackageIn);
    var _loc3_: ChatData = new ChatData();
    _loc3_.bigBuggleType = uint(_loc2_.readInt());
    _loc3_.channel = ChatInputView.BIG_BUGLE;
    _loc3_.senderID = _loc2_.readInt();
    _loc3_.receiver = "";
    _loc3_.sender = _loc2_.readUTF();
    _loc3_.msg = _loc2_.readUTF();
    this.chat(_loc3_);
  }

  __bugleBuyHandler(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    _loc2_.position = uint(SocketManager.PACKAGE_CONTENT_START_INDEX);
    var _loc3_: number = _loc2_.readInt();
    var _loc4_: number = _loc2_.readInt();
    if (_loc4_ == 3 && _loc3_ == 1) {
      this.input.sendCurrentText();
    }
    else if (_loc4_ == 5 && _loc3_ >= 1) {
      this.dispatchEvent(new Event(CrazyTankSocketEvent.BUY_BEAD));
    }
  }

  __cBugle(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = $as(param1.pkg, PackageIn);
    var _loc3_: ChatData = new ChatData();
    _loc3_.channel = ChatInputView.CROSS_BUGLE;
    _loc3_.zoneID = _loc2_.readInt();
    _loc3_.senderID = _loc2_.readInt();
    _loc3_.receiver = "";
    _loc3_.sender = _loc2_.readUTF();
    _loc3_.msg = _loc2_.readUTF();
    _loc3_.zoneName = _loc2_.readUTF();
    this.chat(_loc3_);
  }

  __consortiaChat(param1: CrazyTankSocketEvent): void {
    var _loc3_: number = 0;
    var _loc4_: ChatData = null;
    var _loc2_: PackageIn = $as(param1.pkg, PackageIn);
    if (_loc2_.clientId != PlayerManager.Instance.Self.ID) {
      _loc3_ = _loc2_.readByte();
      _loc4_ = new ChatData();
      _loc4_.channel = ChatInputView.CONSORTIA;
      _loc4_.senderID = _loc2_.clientId;
      _loc4_.receiver = "";
      _loc4_.sender = _loc2_.readUTF();
      _loc4_.msg = _loc2_.readUTF();
      this.chatCheckSelf(_loc4_);
    }
  }

  __defyAffiche(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = $as(param1.pkg, PackageIn);
    var _loc3_: ChatData = new ChatData();
    _loc3_.msg = _loc2_.readUTF();
    _loc3_.channel = ChatInputView.DEFY_AFFICHE;
    this.chatCheckSelf(_loc3_);
  }

  __getItemMsgHandler(param1: CrazyTankSocketEvent): void {
    var _loc8_: string = null;
    var _loc9_: string = null;
    var _loc16_: string = null;
    var _loc2_: PackageIn = $as(param1.pkg, PackageIn);
    var _loc3_: string = _loc2_.readUTF();
    var _loc4_: number = _loc2_.readInt();
    var _loc5_: number = _loc2_.readInt();
    var _loc6_: boolean = _loc2_.readBoolean();
    var _loc7_: number = _loc2_.readInt();
    if (_loc4_ == 0) {
      _loc9_ = LanguageMgr.GetTranslation("tank.game.GameView.unexpectedBattle");
    }
    else if (_loc4_ == 2) {
      _loc9_ = LanguageMgr.GetTranslation("tank.game.GameView.RouletteBattle");
    }
    else if (_loc4_ == 1) {
      _loc9_ = LanguageMgr.GetTranslation("tank.game.GameView.dungeonBattle");
    }
    else if (_loc4_ == 3) {
      _loc9_ = LanguageMgr.GetTranslation("tank.game.GameView.CaddyBattle");
    }
    else if (_loc4_ == 4) {
      _loc9_ = LanguageMgr.GetTranslation("tank.game.GameView.beadBattle");
    }
    else if (_loc4_ == 5) {
      _loc9_ = LanguageMgr.GetTranslation("tank.game.GameView.GiftBattle");
    }
    if (_loc7_ == 1) {
      _loc8_ = LanguageMgr.GetTranslation("tank.game.GameView.getgoodstip.broadcast", "[" + _loc3_ + "]", _loc9_);
    }
    else if (_loc7_ == 2) {
      _loc8_ = LanguageMgr.GetTranslation("tank.game.GameView.getgoodstip", _loc3_, _loc9_);
    }
    else if (_loc7_ == 3) {
      _loc16_ = _loc2_.readUTF();
      _loc8_ = LanguageMgr.GetTranslation("tank.manager.congratulateGain", "[" + _loc3_ + "]", _loc16_);
      CaddyModel.instance.appendAwardsInfo(_loc3_, _loc5_, false, "", -1, _loc4_);
    }
    var _loc10_: ItemTemplateInfo = ItemManager.Instance.getTemplateById(_loc5_);
    var _loc11_: string = "[" + _loc10_.Name + "]";
    var _loc12_: ChatData = new ChatData();
    _loc12_.channel = ChatInputView.SYS_NOTICE;
    _loc12_.msg = _loc8_ + _loc11_;
    var _loc13_: any[] = ChatFormats.getTagsByChannel(_loc12_.channel);
    _loc8_ = StringHelper.rePlaceHtmlTextField(_loc8_);
    var _loc14_: string = ChatFormats.creatBracketsTag(_loc8_, ChatFormats.CLICK_USERNAME);
    var _loc15_: string = ChatFormats.creatGoodTag("[" + _loc10_.Name + "]", ChatFormats.CLICK_GOODS, _loc10_.TemplateID, _loc10_.Quality, _loc6_, _loc12_);
    _loc12_.htmlMessage = _loc13_[0] + _loc14_ + _loc15_ + _loc13_[1] + "<BR>";
    _loc12_.htmlMessage = Helpers.deCodeString(_loc12_.htmlMessage);
    this._model.addChat(_loc12_);
  }

  __goodLinkGetHandler(param1: CrazyTankSocketEvent): void {
    var _loc5_: string = null;
    var _loc6_: CardInfo = null;
    var _loc7_: string = null;
    var _loc2_: InventoryItemInfo = new InventoryItemInfo();
    var _loc3_: PackageIn = param1.pkg;
    var _loc4_: number = _loc3_.readInt();
    if (_loc4_ < 4) {
      _loc5_ = _loc3_.readUTF();
      _loc2_.TemplateID = _loc3_.readInt();
      _loc2_.ItemID = _loc3_.readInt();
      _loc2_.StrengthenLevel = _loc3_.readInt();
      _loc2_.AttackCompose = _loc3_.readInt();
      _loc2_.AgilityCompose = _loc3_.readInt();
      _loc2_.LuckCompose = _loc3_.readInt();
      _loc2_.DefendCompose = _loc3_.readInt();
      _loc2_.ValidDate = _loc3_.readInt();
      _loc2_.IsBinds = _loc3_.readBoolean();
      _loc2_.IsJudge = _loc3_.readBoolean();
      _loc2_.IsUsed = _loc3_.readBoolean();
      if (_loc2_.IsUsed) {
        _loc2_.BeginDate = _loc3_.readUTF();
      }
      _loc2_.Hole1 = _loc3_.readInt();
      _loc2_.Hole2 = _loc3_.readInt();
      _loc2_.Hole3 = _loc3_.readInt();
      _loc2_.Hole4 = _loc3_.readInt();
      _loc2_.Hole5 = _loc3_.readInt();
      _loc2_.Hole6 = _loc3_.readInt();
      _loc2_.Hole = _loc3_.readUTF();
      ItemManager.fill(_loc2_);
      _loc2_.Pic = _loc3_.readUTF();
      _loc2_.RefineryLevel = _loc3_.readInt();
      _loc2_.DiscolorValidDate = _loc3_.readDateString();
      _loc2_.Hole5Level = _loc3_.readByte();
      _loc2_.Hole5Exp = _loc3_.readInt();
      _loc2_.Hole6Level = _loc3_.readByte();
      _loc2_.Hole6Exp = _loc3_.readInt();
      _loc2_.isGold = _loc3_.readBoolean();
      if (_loc2_.isGold) {
        _loc2_.goldValidDate = _loc3_.readInt();
        _loc2_.goldBeginTime = _loc3_.readDateString();
      }
      this.model.addLink(_loc5_, _loc2_);
      this.output.contentField.showLinkGoodsInfo(_loc2_, 1);
    }
    else if (_loc4_ == 4) {
      _loc6_ = new CardInfo();
      _loc7_ = _loc3_.readUTF();
      _loc6_.TemplateID = _loc3_.readInt();
      _loc6_.CardID = _loc3_.readInt();
      _loc6_.Count = _loc3_.readInt();
      _loc6_.CardGP = _loc3_.readInt();
      _loc6_.Level = _loc3_.readInt();
      _loc6_.Place = _loc3_.readInt();
      _loc6_.UserID = _loc3_.readInt();
      _loc6_.Agility = _loc3_.readInt();
      _loc6_.Attack = _loc3_.readInt();
      _loc6_.Defence = _loc3_.readInt();
      _loc6_.Luck = _loc3_.readInt();
      _loc6_.Guard = _loc3_.readInt();
      _loc6_.Damage = _loc3_.readInt();
      this.model.addLinkCardInfo(_loc7_, _loc6_);
      this.output.contentField.showLinkGoodsInfo(_loc6_.templateInfo, 1, _loc6_);
    }
  }

  __privateChat(param1: CrazyTankSocketEvent): void {
    var _loc3_: ChatData = null;
    var _loc2_: PackageIn = param1.pkg;
    if (_loc2_.clientId) {
      _loc3_ = new ChatData();
      _loc3_.channel = ChatInputView.PRIVATE;
      _loc3_.receiverID = _loc2_.readInt();
      _loc3_.senderID = _loc2_.clientId;
      _loc3_.receiver = _loc2_.readUTF();
      _loc3_.sender = _loc2_.readUTF();
      _loc3_.msg = _loc2_.readUTF();
      _loc3_.isAutoReply = _loc2_.readBoolean();
      this.chatCheckSelf(_loc3_);
      if (_loc3_.senderID != PlayerManager.Instance.Self.ID) {
        IMController.Instance.saveRecentContactsID(_loc3_.senderID);
      }
      else if (_loc3_.receiverID != PlayerManager.Instance.Self.ID) {
        IMController.Instance.saveRecentContactsID(_loc3_.receiverID);
      }
    }
  }

  __receiveFace(param1: CrazyTankSocketEvent): void {
    var _loc2_: any = {};
    _loc2_.playerid = param1.pkg.clientId;
    _loc2_.faceid = param1.pkg.readInt();
    _loc2_.delay = param1.pkg.readInt();
    this.dispatchEvent(new ChatEvent(ChatEvent.SHOW_FACE, _loc2_));
  }

  __sBugle(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = $as(param1.pkg, PackageIn);
    var _loc3_: ChatData = new ChatData();
    _loc3_.channel = ChatInputView.SMALL_BUGLE;
    _loc3_.senderID = _loc2_.readInt();
    _loc3_.receiver = "";
    _loc3_.sender = _loc2_.readUTF();
    _loc3_.msg = _loc2_.readUTF();
    this.chat(_loc3_);
  }

  __sceneChat(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = $as(param1.pkg, PackageIn);
    var _loc3_: ChatData = new ChatData();
    _loc3_.zoneID = _loc2_.readInt();
    _loc3_.channel = uint(_loc2_.readByte());
    if (_loc2_.readBoolean()) {
      _loc3_.channel = ChatInputView.TEAM;
    }
    _loc3_.senderID = _loc2_.clientId;
    _loc3_.receiver = "";
    _loc3_.sender = _loc2_.readUTF();
    _loc3_.msg = _loc2_.readUTF();
    this.chatCheckSelf(_loc3_);
    this.addRecentContacts(_loc3_.senderID);
  }

  addRecentContacts(param1: number): void {
    param1 |= 0;
    if (StateManager.currentStateType == StateType.DUNGEON_ROOM || StateManager.currentStateType == StateType.CHALLENGE_ROOM || StateManager.currentStateType == StateType.MATCH_ROOM || StateManager.currentStateType == StateType.MISSION_ROOM || StateManager.currentStateType == StateType.GAME_LOADING) {
      if (RoomManager.Instance.isIdenticalRoom(param1)) {
        IMController.Instance.saveRecentContactsID(param1);
      }
    }
    else if (StateManager.currentStateType == StateType.FIGHTING) {
      if (GameManager.Instance.isIdenticalGame(param1)) {
        IMController.Instance.saveRecentContactsID(param1);
      }
    }
  }

  __sysNotice(param1: CrazyTankSocketEvent): void {
    var _loc4_: any[] = null;
    var _loc7_: number = 0;
    var _loc8_: string = null;
    var _loc9_: number = 0;
    var _loc10_: string = null;
    var _loc2_: number = param1.pkg.readInt();
    var _loc3_: string = param1.pkg.readUTF();
    var _loc5_: ChatData = new ChatData();
    var _loc6_: boolean = false;
    switch (_loc2_) {
      case 0:
        _loc5_.channel = ChatInputView.GM_NOTICE;
        break;
      case 1:
      case 5:
      case 20:
        _loc6_ = true;
      case 9:
      case 2:
      case 6:
      case 7:
        _loc5_.channel = ChatInputView.SYS_TIP;
        break;
      case 3:
        _loc5_.channel = ChatInputView.SYS_NOTICE;
        break;
      case 8:
        _loc5_.channel = ChatInputView.CONSORTIA;
        break;
      case 10:
      case 11:
      case 18:
        _loc6_ = true;
      case 13:
        _loc5_.zoneID = param1.pkg.readInt();
        _loc5_.channel = ChatInputView.CROSS_NOTICE;
        break;
      case 12:
        _loc5_.zoneID = param1.pkg.readInt();
        _loc5_.channel = ChatInputView.CROSS_NOTICE;
        break;
      default:
        _loc5_.channel = ChatInputView.SYS_TIP;
    }
    if (param1 && param1.pkg.bytesAvailable) {
      _loc4_ = ChatHelper.readGoodsLinks(param1.pkg, _loc6_, _loc2_);
    }
    _loc5_.type = _loc2_;
    _loc5_.msg = StringHelper.rePlaceHtmlTextField(_loc3_);
    _loc5_.link = _loc4_;
    this.chat(_loc5_);
    if (_loc2_ == 12 && param1.pkg.bytesAvailable) {
      _loc7_ = param1.pkg.readInt();
      if (_loc7_ > 0) {
        _loc8_ = param1.pkg.readUTF();
        _loc9_ = param1.pkg.readInt();
        _loc10_ = param1.pkg.readUTF();
        if (_loc8_ != PlayerManager.Instance.Self.NickName) {
          CaddyModel.instance.appendAwardsInfo(_loc8_, _loc9_, true, _loc10_, _loc5_.zoneID, _loc7_);
        }
      }
    }
  }

  chatCheckSelf(param1: ChatData): void {
    var _loc2_: DictionaryData = null;
    var _loc3_: PlayerInfo = null;
    if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.CONSORTIA_CHAT) && TaskManager.getQuestDataByID(344) && param1.channel == ChatInputView.CONSORTIA) {
      SocketManager.Instance.out.sendQuestCheck(344, 1, 0);
      SocketManager.Instance.out.syncWeakStep(Step.CONSORTIA_CHAT);
    }
    if (param1.zoneID != -1 && param1.zoneID != PlayerManager.Instance.Self.ZoneID) {
      if (param1.sender != PlayerManager.Instance.Self.NickName || param1.zoneID != PlayerManager.Instance.Self.ZoneID) {
        this.chat(param1);
        return;
      }
    }
    else if (param1.sender != PlayerManager.Instance.Self.NickName) {
      if (param1.channel == ChatInputView.CONSORTIA) {
        _loc2_ = PlayerManager.Instance.blackList;
        for (_loc3_ of $each(_loc2_)) {
          if (_loc3_.NickName == param1.sender) {
            return;
          }
        }
      }
      this.chat(param1);
    }
  }

  addTimePackTip(param1: string): void {
    var _loc2_: ChatData = new ChatData();
    _loc2_.type = ChatFormats.CLICK_TIME_GIFTPACK;
    _loc2_.channel = ChatInputView.SYS_TIP;
    _loc2_.msg = LanguageMgr.GetTranslation("ddt.timeGiftPack.tip", param1);
    ChatManager.Instance.chat(_loc2_);
  }

  initEvent(): void {
    if (!ChatManager.SHIELD_NOTICE) {
      SocketManager.Instance.addEventListener(CrazyTankSocketEvent.S_BUGLE, $m(this, "__sBugle"));
      SocketManager.Instance.addEventListener(CrazyTankSocketEvent.B_BUGLE, $m(this, "__bBugle"));
      SocketManager.Instance.addEventListener(CrazyTankSocketEvent.C_BUGLE, $m(this, "__cBugle"));
      SocketManager.Instance.addEventListener(CrazyTankSocketEvent.GET_ITEM_MESS, $m(this, "__getItemMsgHandler"));
    }
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.CHAT_PERSONAL, $m(this, "__privateChat"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.SCENE_CHAT, $m(this, "__sceneChat"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.CONSORTIA_CHAT, $m(this, "__consortiaChat"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.SCENE_FACE, $m(this, "__receiveFace"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.SYS_NOTICE, $m(this, "__sysNotice"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.DEFY_AFFICHE, $m(this, "__defyAffiche"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.BUY_GOODS, $m(this, "__bugleBuyHandler"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.LINKGOODSINFO_GET, $m(this, "__goodLinkGetHandler"));
  }

  initView(): void {
    ChatFormats.setup();
    this._model = new ChatModel();
    this._chatView = ComponentFactory.Instance.creatCustomObject("chat.View");
    this.state = ChatManager.CHAT_HALL_STATE;
    this.inputChannel = ChatInputView.CURRENT;
    this.outputChannel = ChatOutputView.CHAT_OUPUT_CURRENT;
  }

  sendMessage(param1: number, param2: string, param3: string, param4: boolean): void {
    param1 |= 0;
    param3 = Helpers.enCodeString(param3);
    var _loc5_: PackageOut = new PackageOut(ePackageType.SCENE_CHAT);
    _loc5_.writeByte(param1);
    _loc5_.writeBoolean(param4);
    _loc5_.writeUTF(param2);
    _loc5_.writeUTF(param3);
    SocketManager.Instance.out.sendPackage(_loc5_);
  }

  sendPrivateMessage(param1: string, param2: string, param3: number = 0, param4: boolean = false): void {
    param3 = +param3;
    param2 = Helpers.enCodeString(param2);
    var _loc5_: PackageOut = new PackageOut(ePackageType.CHAT_PERSONAL);
    _loc5_.writeInt(param3);
    _loc5_.writeUTF(param1);
    _loc5_.writeUTF(PlayerManager.Instance.Self.NickName);
    _loc5_.writeUTF(param2);
    _loc5_.writeBoolean(param4);
    SocketManager.Instance.out.sendPackage(_loc5_);
    if (RoomManager.Instance.current && !RoomManager.Instance.current.isCrossZone) {
      IMController.Instance.saveRecentContactsID(param3);
    }
  }

}
$class(ChatManager, "ddt.manager.ChatManager", {
  fields(this: ChatManager) {
    this._shopBugle ??= null;
    this.chatDisabled = false;
    this._chatView ??= null;
    this._model ??= null;
    this._state = -1;
    this._visibleSwitchEnable = false;
    this._focusFuncEnabled = true;
    this.fpsContainer ??= null;
  },
  describe: "v:chatDisabled:Boolean;a:isInGame:Boolean:readonly;a:focusFuncEnabled:Boolean:readwrite;a:input:ddt.view.chat::ChatInputView:readonly;a:inputChannel:int:writeonly;a:lock:Boolean:readwrite;a:model:ddt.view.chat::ChatModel:readonly;a:output:ddt.view.chat::ChatOutputView:readonly;a:outputChannel:int:writeonly;a:state:int:readwrite;a:view:ddt.view.chat::ChatView:readonly;a:visibleSwitchEnable:Boolean:readwrite",
});
