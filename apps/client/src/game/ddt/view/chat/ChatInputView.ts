// Gerado de `ddt/view/chat/ChatInputView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, int, uint } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ChatPrivateFrame } from "./ChatPrivateFrame";
import { Point } from "@ddt/flash/geom/Point";
import { ChatManager } from "../../manager/ChatManager";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../manager/LanguageMgr";
import { AlertInfo } from "../../../com/pickgliss/ui/vo/AlertInfo";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { ChatEvent } from "./ChatEvent";
import { SoundManager } from "../../manager/SoundManager";
import { MessageTipManager } from "../../manager/MessageTipManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { PlayerManager } from "../../manager/PlayerManager";
import { Step } from "../../../trainer/data/Step";
import { IMController } from "../../../im/IMController";
import { Event } from "@ddt/flash/events/Event";
import { ChatData } from "./ChatData";
import { ChatFormats } from "./ChatFormats";
import { Helpers } from "../../utils/Helpers";
import { getTimer } from "@ddt/flash/utils/functions";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { ChatChannelPanel } from "./ChatChannelPanel";
import type { ScaleFrameImage } from "../../../com/pickgliss/ui/image/ScaleFrameImage";
import type { ChatFacePanel } from "./ChatFacePanel";
import type { ChatFastReplyPanel } from "./ChatFastReplyPanel";
import type { ChatFriendListPanel } from "./ChatFriendListPanel";
import type { ChatInputField } from "./ChatInputField";
import type { SimpleBitmapButton } from "../../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { ChatBasePanel } from "./ChatBasePanel";

export class ChatInputView extends Sprite {
  declare _preChannel: number;
  declare _bg: Bitmap;
  declare _btnEnter: BaseButton;
  declare _channel: number;
  declare _channelBtn: Sprite;
  declare _channelPanel: ChatChannelPanel;
  declare _channelState: ScaleFrameImage;
  declare _faceBtn: BaseButton;
  declare _facePanel: ChatFacePanel;
  declare _fastReplyBtn: BaseButton;
  declare _fastReplyPanel: ChatFastReplyPanel;
  declare _friendListBtn: BaseButton;
  declare _friendListPanel: ChatFriendListPanel;
  declare _inputField: ChatInputField;
  declare _lastRecentSendTime: number;
  declare _lastSendChatTime: number;
  declare _chatPrivateFrame: ChatPrivateFrame;
  declare _friendListPanelPos: Point;
  declare _fastReplyPanelPos: Point;
  declare _facePanelPos: Point;
  declare _channelPanelPos: Point;
  declare _imBtnInGame: SimpleBitmapButton;
  declare _faceBtnInGame: SimpleBitmapButton;
  declare _fastReplyBtnInGame: SimpleBitmapButton;
  declare channelII: number;

  static readonly ADMIN_NOTICE: number = 8;
  static readonly BIG_BUGLE: number = 0;
  static readonly CHURCH_CHAT: number = 9;
  static readonly CONSORTIA: number = 3;
  static readonly CROSS_BUGLE: number = 15;
  static readonly CROSS_NOTICE: number = 12;
  static readonly CURRENT: number = 5;
  static readonly DEFENSE_TIP: number = 10;
  static readonly DEFY_AFFICHE: number = 11;
  static readonly HOTSPRING_ROOM: number = 13;
  static readonly PRIVATE: number = 2;
  static readonly SMALL_BUGLE: number = 1;
  static readonly SYS_NOTICE: number = 6;
  static readonly SYS_TIP: number = 7;
  static readonly TEAM: number = 4;
  static readonly GM_NOTICE: number = 14;
  static readonly WORLDBOSS_ROOM: number = 20;

  constructor() {
    super();
    $init(this);
    this.init();
    this.initEvent();
  }

  set enableGameState(param1: boolean) {
    if (param1) {
      this._facePanelPos.x -= 23;
      this.addChild(this._fastReplyBtnInGame);
      this.addChild(this._faceBtnInGame);
      this.addChild(this._imBtnInGame);
      if (this._faceBtn.parent) {
        this.removeChild(this._faceBtn);
      }
      if (this._fastReplyBtn.parent) {
        this.removeChild(this._fastReplyBtn);
      }
      if (this._friendListBtn.parent) {
        this.removeChild(this._friendListBtn);
      }
    }
    else {
      this._facePanelPos.x += 23;
      if (this._fastReplyBtnInGame.parent) {
        this.removeChild(this._fastReplyBtnInGame);
      }
      if (this._faceBtnInGame.parent) {
        this.removeChild(this._faceBtnInGame);
      }
      if (this._imBtnInGame.parent) {
        this.removeChild(this._imBtnInGame);
      }
      this.addChild(this._faceBtn);
      this.addChild(this._fastReplyBtn);
      this.addChild(this._friendListBtn);
    }
  }

  savePreChannel(): void {
    if (this._channel == ChatInputView.TEAM) {
      this._preChannel = ChatInputView.CURRENT;
    }
    this._preChannel = ChatInputView.CURRENT;
  }

  revertChannel(): void {
    if (this._preChannel != -1) {
      this.channel = this._preChannel;
      this._preChannel = -1;
    }
  }

  get fastReplyPanel(): ChatFastReplyPanel {
    return this._fastReplyPanel;
  }

  set channel(param1: number) {
    param1 |= 0;
    ChatManager.Instance.view.addChild(this);
    ChatManager.Instance.setFocus();
    if (this._channel == param1) {
      return;
    }
    this._channel = param1;
    this._channelState.setFrame(this._channel == ChatInputView.WORLDBOSS_ROOM ? int(5 + 1) : int(this._channel + 1));
    this._inputField.channel = this._channel;
    if (this._channel == ChatInputView.PRIVATE) {
      this._chatPrivateFrame = ComponentFactory.Instance.creatComponentByStylename("chat.PrivateFrame");
      this._chatPrivateFrame.info = new AlertInfo(LanguageMgr.GetTranslation("tank.view.scenechatII.PrivateChatIIView.privatename"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"));
      this._chatPrivateFrame.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
      LayerManager.Instance.addToLayer(this._chatPrivateFrame, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.ALPHA_BLOCKGOUND);
    }
  }

  __onCustomSetPrivateChatTo(param1: ChatEvent): void {
    this._channel = int(param1.data.channel);
    this._channelState.setFrame(this._channel + 1);
    this._inputField.channel = this._channel;
    ChatManager.Instance.setFocus();
    this.setPrivateChatTo(param1.data.nickName);
  }

  __frameEventHandler(param1: FrameEvent): void {
    var _loc2_: string = null;
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        _loc2_ = ($as(param1.currentTarget, ChatPrivateFrame)).currentFriend;
        if (!_loc2_) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.chat.SelectPlayerChatView.name"));
          return;
        }
        this.setPrivateChatTo(_loc2_);
        break;
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.CANCEL_CLICK:
        this.channel = ChatInputView.CURRENT;
    }
    this._chatPrivateFrame.dispose();
    this._chatPrivateFrame = null;
    ChatManager.Instance.setFocus();
  }

  set faceEnabled(param1: boolean) {
    this._faceBtn.enable = param1;
    this._faceBtnInGame.enable = param1;
  }

  getCurrentInputChannel(): number {
    if (this._channel != ChatInputView.CURRENT) {
      return this._channel;
    }
    var _loc1_: number = this._channel;
    switch (ChatManager.Instance.state) {
      case ChatManager.CHAT_WEDDINGROOM_STATE:
        _loc1_ = ChatInputView.CHURCH_CHAT;
        break;
      case ChatManager.CHAT_HOTSPRING_ROOM_VIEW:
      case ChatManager.CHAT_HOTSPRING_ROOM_GOLD_VIEW:
      case ChatManager.CHAT_LITTLEGAME:
        _loc1_ = ChatInputView.HOTSPRING_ROOM;
        break;
      case ChatManager.CHAT_ACADEMY_VIEW:
        _loc1_ = ChatInputView.CURRENT;
        break;
      case ChatManager.CHAT_WORLDBOS_ROOM:
        _loc1_ = ChatInputView.WORLDBOSS_ROOM;
        break;
    }
    return _loc1_;
  }

  get inputField(): ChatInputField {
    return this._inputField;
  }

  sendCurrentText(): void {
    this._inputField.sendCurrnetText();
  }

  setInputText(param1: string): void {
    this._inputField.setInputText(param1);
  }

  setPrivateChatTo(param1: string, param2: number = 0, param3: any = null): void {
    param2 |= 0;
    if (this._friendListPanel.parent) {
      this._friendListPanel.parent.removeChild(this._friendListPanel);
    }
    this._channel = ChatInputView.PRIVATE;
    this._channelState.setFrame(this._channel + 1);
    this._inputField.channel = this._channel;
    this._inputField.setPrivateChatName(param1, param2, param3);
    if (ChatManager.Instance.visibleSwitchEnable) {
      ChatManager.Instance.view.addChild(this);
    }
  }

  hidePanel(): void {
    if (this._channelPanel.parent) {
      this._channelPanel.parent.removeChild(this._channelPanel);
    }
    if (this._friendListPanel.parent) {
      this._friendListPanel.parent.removeChild(this._friendListPanel);
    }
    if (this._fastReplyPanel.parent) {
      this._fastReplyPanel.parent.removeChild(this._fastReplyPanel);
    }
    if (this._facePanel.parent) {
      this._facePanel.parent.removeChild(this._facePanel);
    }
  }

  showFastReplypanel(): void {
    this._fastReplyPanel.setText();
  }

  __panelBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    param1.stopImmediatePropagation();
    switch (param1.currentTarget) {
      case this._channelBtn:
        this.showPanel(this._channelPanel, this._channelPanelPos);
        break;
      case this._friendListBtn:
        this.showPanel(this._friendListPanel, this._friendListPanelPos);
        this._friendListPanel.refreshAllList();
        break;
      case this._fastReplyBtn:
      case this._fastReplyBtnInGame:
        this.showPanel(this._fastReplyPanel, this._fastReplyPanelPos);
        break;
      case this._faceBtn:
      case this._faceBtnInGame:
        this.showPanel(this._facePanel, this._facePanelPos);
        break;
      case this._imBtnInGame:
        if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.CIVIL_OPEN)) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.functionLimitTip", 5));
          return;
        }
        IMController.Instance.switchVisible();
        break;
    }
  }

  showPanel(param1: ChatBasePanel, param2: Point): void {
    param1.x = this.localToGlobal(new Point(param2.x, param2.y)).x;
    param1.y = this.localToGlobal(new Point(param2.x, param2.y)).y;
    param1.setVisible = true;
  }

  __onChannelSelected(param1: ChatEvent): void {
    this.channel = int(param1.data);
  }

  __onEnterClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.sendCurrentText();
  }

  __onFaceSelect(param1: Event): void {
    ChatManager.Instance.sendFace(this._facePanel.selected);
  }

  __onFastSelect(param1: Event): void {
    this.setInputText(this._fastReplyPanel.selectedWrod);
    this.sendCurrentText();
  }

  __onInputTextChanged(param1: ChatEvent): void {
    var _loc3_: boolean = false;
    var _loc2_: ChatData = new ChatData();
    _loc2_.channel = this.channelII = uint(this.getCurrentInputChannel());
    _loc2_.msg = String(param1.data);
    _loc2_.sender = PlayerManager.Instance.Self.NickName;
    _loc2_.senderID = int(PlayerManager.Instance.Self.ID);
    _loc2_.receiver = this._inputField.privateChatName;
    _loc2_.sender = ChatFormats.replaceUnacceptableChar(_loc2_.sender);
    _loc2_.receiver = ChatFormats.replaceUnacceptableChar(this._inputField.privateChatName);
    if (this.checkCanSendChannel(_loc2_)) {
      _loc3_ = false;
      _loc3_ = _loc2_.channel == ChatInputView.CROSS_BUGLE || _loc2_.channel == ChatInputView.BIG_BUGLE || _loc2_.channel == ChatInputView.SMALL_BUGLE || this.checkCanSendTime();
      if (_loc3_) {
        ChatManager.Instance.sendChat(_loc2_);
        if (_loc2_.channel != ChatInputView.BIG_BUGLE && _loc2_.channel != ChatInputView.SMALL_BUGLE && _loc2_.channel != ChatInputView.CROSS_BUGLE) {
          _loc2_.msg = Helpers.enCodeString(_loc2_.msg);
          ChatManager.Instance.chat(_loc2_);
        }
      }
    }
    ChatManager.Instance.output.currentOffset = 0;
  }

  checkCanSendChannel(param1: ChatData): boolean {
    if (param1.channel == ChatInputView.PRIVATE && param1.receiver == PlayerManager.Instance.Self.NickName) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.manager.ChatManagerII.cannot"));
      return false;
    }
    if (param1.channel == ChatInputView.CONSORTIA && PlayerManager.Instance.Self.ConsortiaID == 0) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.manager.ChatManagerII.you"));
      return false;
    }
    if (param1.channel == ChatInputView.TEAM) {
      if (ChatManager.Instance.state != ChatManager.CHAT_ROOM_STATE && ChatManager.Instance.state != ChatManager.CHAT_GAME_STATE && ChatManager.Instance.state != ChatManager.CHAT_GAMEOVER_STATE && ChatManager.Instance.state != ChatManager.CHAT_DUNGEON_STATE && ChatManager.Instance.state != ChatManager.CHAT_GAME_LOADING) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.manager.ChatManagerII.now"));
        return false;
      }
    }
    return true;
  }

  checkCanSendTime(): boolean {
    if (this.channelII == ChatInputView.CHURCH_CHAT) {
      if (getTimer() - this._lastSendChatTime < 5000) {
        ChatManager.Instance.sysChatRed(LanguageMgr.GetTranslation("tank.view.chat.ChatInput.time1"));
        return false;
      }
      this._lastSendChatTime = getTimer();
    }
    else {
      if (getTimer() - this._lastSendChatTime < 1000) {
        ChatManager.Instance.sysChatRed(LanguageMgr.GetTranslation("tank.view.chat.ChatInput.time2"));
        return false;
      }
      this._lastSendChatTime = getTimer();
    }
    if (this._channel != ChatInputView.CURRENT) {
      return true;
    }
    if (getTimer() - this._lastRecentSendTime < 30000) {
      if ((ChatManager.Instance.state == ChatManager.CHAT_WEDDINGLIST_STATE || ChatManager.Instance.state == ChatManager.CHAT_DUNGEONLIST_STATE || ChatManager.Instance.state == ChatManager.CHAT_ROOMLIST_STATE || ChatManager.Instance.state == ChatManager.CHAT_HALL_STATE || ChatManager.Instance.state == ChatManager.CHAT_CONSORTIA_CHAT_VIEW || ChatManager.Instance.state == ChatManager.CHAT_CLUB_STATE || ChatManager.Instance.state == ChatManager.CHAT_CIVIL_VIEW || ChatManager.Instance.state == ChatManager.CHAT_TOFFLIST_VIEW || ChatManager.Instance.state == ChatManager.CHAT_ACADEMY_VIEW || ChatManager.Instance.state == ChatManager.CHAT_HOTSPRING_VIEW || ChatManager.Instance.state == ChatManager.CHAT_FARM || ChatManager.Instance.state == ChatManager.CHAT_LITTLEHALL) && this._channel == ChatInputView.CURRENT) {
        ChatManager.Instance.sysChatRed(LanguageMgr.GetTranslation("tank.view.chat.ChatInputView.channel"));
        return false;
      }
      this._lastRecentSendTime = getTimer();
    }
    else {
      this._lastRecentSendTime = getTimer();
    }
    return true;
  }

  init(): void {
    this._channelBtn = new Sprite();
    this._bg = ComponentFactory.Instance.creatBitmap("asset.chat.InputBg");
    this._channelState = ComponentFactory.Instance.creatComponentByStylename("chat.ChannelState");
    this._btnEnter = ComponentFactory.Instance.creatComponentByStylename("chat.InputEnterBtn");
    this._friendListBtn = ComponentFactory.Instance.creatComponentByStylename("chat.InputFriendListBtn");
    this._fastReplyBtn = ComponentFactory.Instance.creatComponentByStylename("chat.InputFastReplyBtn");
    this._faceBtn = ComponentFactory.Instance.creatComponentByStylename("chat.InputFaceBtn");
    this._faceBtnInGame = ComponentFactory.Instance.creatComponentByStylename("chat.InputFaceInGameBtn");
    this._fastReplyBtnInGame = ComponentFactory.Instance.creatComponentByStylename("chat.InputFastReplyInGameBtn");
    this._imBtnInGame = ComponentFactory.Instance.creatComponentByStylename("chat.InputIMBtn");
    this._inputField = ComponentFactory.Instance.creatCustomObject("chat.InputField");
    this._channelPanel = ComponentFactory.Instance.creatCustomObject("chat.ChannelPanel");
    this._channelPanelPos = ComponentFactory.Instance.creatCustomObject("chat.ChannelPanelPos");
    this._facePanel = ComponentFactory.Instance.creatCustomObject("chat.FacePanel");
    this._facePanelPos = ComponentFactory.Instance.creatCustomObject("chat.FacePanelPos");
    this._fastReplyPanel = ComponentFactory.Instance.creatCustomObject("chat.FastReplyPanel");
    this._fastReplyPanelPos = ComponentFactory.Instance.creatCustomObject("chat.FastReplyPanelPos");
    this._friendListPanel = ComponentFactory.Instance.creatCustomObject("chat.FriendListPanel");
    this._friendListPanelPos = ComponentFactory.Instance.creatCustomObject("chat.FriendListPanelPos");
    this._btnEnter.tipData = LanguageMgr.GetTranslation("chat.Send");
    this._friendListBtn.tipData = LanguageMgr.GetTranslation("chat.FriendList");
    this._fastReplyBtnInGame.tipData = this._fastReplyBtn.tipData = LanguageMgr.GetTranslation("chat.FastReply");
    this._faceBtnInGame.tipData = this._faceBtn.tipData = LanguageMgr.GetTranslation("chat.Expression");
    this._imBtnInGame.tipData = LanguageMgr.GetTranslation("chat.Friend");
    this._channelState.setFrame(1);
    this._friendListPanel.setup($m(this, "setPrivateChatTo"), false);
    this.addChild(this._bg);
    this.addChild(this._btnEnter);
    this.addChild(this._friendListBtn);
    this.addChild(this._fastReplyBtn);
    this.addChild(this._faceBtn);
    this.addChild(this._inputField);
    this.addChild(this._channelBtn);
    this._channelBtn.addChild(this._channelState);
  }

  initEvent(): void {
    this._channelBtn.buttonMode = true;
    this._channelPanel.addEventListener(ChatEvent.INPUT_CHANNEL_CHANNGED, $m(this, "__onChannelSelected"));
    this._fastReplyPanel.addEventListener(Event.SELECT, $m(this, "__onFastSelect"));
    this._facePanel.addEventListener(Event.SELECT, $m(this, "__onFaceSelect"));
    this._channelBtn.addEventListener(MouseEvent.CLICK, $m(this, "__panelBtnClick"));
    this._friendListBtn.addEventListener(MouseEvent.CLICK, $m(this, "__panelBtnClick"));
    this._fastReplyBtn.addEventListener(MouseEvent.CLICK, $m(this, "__panelBtnClick"));
    this._faceBtn.addEventListener(MouseEvent.CLICK, $m(this, "__panelBtnClick"));
    this._faceBtnInGame.addEventListener(MouseEvent.CLICK, $m(this, "__panelBtnClick"));
    this._fastReplyBtnInGame.addEventListener(MouseEvent.CLICK, $m(this, "__panelBtnClick"));
    this._imBtnInGame.addEventListener(MouseEvent.CLICK, $m(this, "__panelBtnClick"));
    this._inputField.addEventListener(ChatEvent.INPUT_CHANNEL_CHANNGED, $m(this, "__onChannelSelected"));
    this._inputField.addEventListener(ChatEvent.INPUT_TEXT_CHANGED, $m(this, "__onInputTextChanged"));
    this._inputField.addEventListener(ChatEvent.CUSTOM_SET_PRIVATE_CHAT_TO, $m(this, "__onCustomSetPrivateChatTo"));
    this._btnEnter.addEventListener(MouseEvent.CLICK, $m(this, "__onEnterClick"));
  }

}
$class(ChatInputView, "ddt.view.chat.ChatInputView", {
  fields(this: ChatInputView) {
    this._preChannel = -1;
    this._bg ??= null;
    this._btnEnter ??= null;
    this._channel = 0;
    this._channelBtn ??= null;
    this._channelPanel ??= null;
    this._channelState ??= null;
    this._faceBtn ??= null;
    this._facePanel ??= null;
    this._fastReplyBtn ??= null;
    this._fastReplyPanel ??= null;
    this._friendListBtn ??= null;
    this._friendListPanel ??= null;
    this._inputField ??= null;
    this._lastRecentSendTime = -30000;
    this._lastSendChatTime = -30000;
    this._chatPrivateFrame ??= null;
    this._friendListPanelPos ??= null;
    this._fastReplyPanelPos ??= null;
    this._facePanelPos ??= null;
    this._channelPanelPos ??= null;
    this._imBtnInGame ??= null;
    this._faceBtnInGame ??= null;
    this._fastReplyBtnInGame ??= null;
    this.channelII ??= 0;
  },
  describe: "a:enableGameState:Boolean:writeonly;a:fastReplyPanel:ddt.view.chat::ChatFastReplyPanel:readonly;a:channel:int:writeonly;a:faceEnabled:Boolean:writeonly;a:inputField:ddt.view.chat::ChatInputField:readonly",
});
