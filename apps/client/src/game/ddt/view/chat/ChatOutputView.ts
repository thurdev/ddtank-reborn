// Gerado de `ddt/view/chat/ChatOutputView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ChatModel } from "./ChatModel";
import { SelectedButtonGroup } from "../../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { ChatScrollBar } from "./ChatScrollBar";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ChatManager } from "../../manager/ChatManager";
import { StageReferance } from "../../../com/pickgliss/toplevel/StageReferance";
import { LanguageMgr } from "../../manager/LanguageMgr";
import { ShowTipManager } from "../../../com/pickgliss/ui/ShowTipManager";
import { SoundManager } from "../../manager/SoundManager";
import { ChatEvent } from "./ChatEvent";
import { ChatData } from "./ChatData";
import { ChatInputView } from "./ChatInputView";
import { PlayerManager } from "../../manager/PlayerManager";
import { Event } from "@ddt/flash/events/Event";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { EffectManager } from "../../../com/pickgliss/effect/EffectManager";
import { EffectTypes } from "../../../com/pickgliss/effect/EffectTypes";
import { PetSpriteController } from "../../../pet/sprite/PetSpriteController";
import { PositionUtils } from "../../utils/PositionUtils";
import type { ScaleFrameImage } from "../../../com/pickgliss/ui/image/ScaleFrameImage";
import type { SelectedButton } from "../../../com/pickgliss/ui/controls/SelectedButton";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { ChatOutputField } from "./ChatOutputField";
import type { IEffect } from "../../../com/pickgliss/effect/IEffect";
import type { SimpleBitmapButton } from "../../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { Point } from "@ddt/flash/geom/Point";

export class ChatOutputView extends Sprite {
  declare _bg: ScaleFrameImage;
  declare _consortiaBtn: SelectedButton;
  declare _currentBtn: SelectedButton;
  declare _privateBtn: SelectedButton;
  declare _petSpriteSwitcher: SelectedButton;
  declare _channel: number;
  declare _clearBtn: BaseButton;
  declare _currentOffset: number;
  declare _goBottomBtn: BaseButton;
  declare _isLocked: boolean;
  declare _leftBtnContainer: Sprite;
  declare _lockBtn: SelectedButton;
  declare _model: ChatModel;
  declare _outputField: ChatOutputField;
  declare _rightBtnContainer: Sprite;
  declare _scrollDownBtn: BaseButton;
  declare _scrollUpBtn: BaseButton;
  declare _goBottomBtnEffect: IEffect;
  declare _privateBtnEffect: IEffect;
  declare _group: SelectedButtonGroup;
  declare _hotAreaInGame: Sprite;
  declare _functionEnabled: boolean;
  declare _leftBtnContainerInGame: Sprite;
  declare _functionBtnInGame: SelectedButton;
  declare _lockBtnInGame: SelectedButton;
  declare _scrollUpBtnInGame: SimpleBitmapButton;
  declare _scrollDownBtnInGame: SimpleBitmapButton;
  declare _goBottomBtnInGame: SimpleBitmapButton;
  declare _clearBtnInGame: SimpleBitmapButton;
  declare _goBottomEffectInGame: IEffect;
  declare _more: SelectedButton;
  declare _leftScroll: ChatScrollBar;
  declare _ghostState: boolean;

  static readonly CHAT_OUPUT_CLUB: number = 1;
  static readonly CHAT_OUPUT_CURRENT: number = 0;
  static readonly CHAT_OUPUT_PRIVATE: number = 2;
  static readonly IN_GAME: number = 3;

  constructor() {
    super();
    $init(this);
    this.init();
  }

  set enableGameState(param1: boolean) {
    if (param1) {
      if (this._more.selected) {
        this._more.selected = false;
        this.updateOutputViewState();
        this.bg = 3;
      }
      this._outputField.x = 25;
      this._outputField.y = 39;
      this.graphics.beginFill(16777215, 0);
      this.graphics.drawRect(-10, -10, 300, 120);
      this.graphics.endFill();
      this.isLock = false;
      this.addChild(this._leftBtnContainerInGame);
      if (this.contains(this._leftBtnContainer)) {
        this.removeChild(this._leftBtnContainer);
      }
      if (this._bg.parent) {
        this._bg.parent.removeChild(this._bg);
      }
      this.addEventListener(MouseEvent.ROLL_OVER, $m(this, "__onMouseRollOver"));
      this.addEventListener(MouseEvent.ROLL_OUT, $m(this, "__onMouseRollOut"));
    }
    else {
      this._ghostState = false;
      this._outputField.x = 32;
      this._outputField.y = 10;
      if (this.contains(this._leftBtnContainerInGame)) {
        this.removeChild(this._leftBtnContainerInGame);
      }
      this.addChild(this._leftBtnContainer);
      this.addChildAt(this._bg, 0);
      this.graphics.clear();
      this.removeEventListener(MouseEvent.ROLL_OVER, $m(this, "__onMouseRollOver"));
      this.removeEventListener(MouseEvent.ROLL_OUT, $m(this, "__onMouseRollOut"));
    }
  }

  set functionEnabled(param1: boolean) {
    if (ChatManager.Instance.view.parent) {
      ChatManager.Instance.view.parent.addChild(ChatManager.Instance.view);
    }
    if (!this.isInGame()) {
      return;
    }
    this._functionEnabled = param1;
    this._outputField.functionEnabled = this._functionEnabled;
    if (this._functionEnabled) {
      this._functionBtnInGame.selected = true;
      this._leftBtnContainerInGame.addChild(this._functionBtnInGame);
      this._leftBtnContainerInGame.addChild(this._clearBtnInGame);
      this.addChildAt(this._bg, 0);
      this._outputField.functionEnabled = this._functionEnabled;
      this.updateShine();
    }
    else {
      this._functionBtnInGame.selected = false;
      if (this._leftBtnContainerInGame.contains(this._functionBtnInGame)) {
        this._leftBtnContainerInGame.removeChild(this._functionBtnInGame);
      }
      if (this._leftBtnContainerInGame.contains(this._clearBtnInGame)) {
        this._leftBtnContainerInGame.removeChild(this._clearBtnInGame);
      }
      if (this._bg.parent) {
        this._bg.parent.removeChild(this._bg);
      }
    }
  }

  set ghostState(param1: boolean) {
    this._ghostState = param1;
    if (this._ghostState) {
      this.graphics.clear();
      this.removeEventListener(MouseEvent.ROLL_OVER, $m(this, "__onMouseRollOver"));
      this.removeEventListener(MouseEvent.ROLL_OUT, $m(this, "__onMouseRollOut"));
      if (this.parent) {
        this.parent.mouseEnabled = false;
      }
      this.mouseEnabled = false;
    }
  }

  __onMouseRollOver(param1: MouseEvent): void {
    if (ChatManager.Instance.view.parent) {
      ChatManager.Instance.view.parent.addChild(ChatManager.Instance.view);
    }
    this._leftBtnContainerInGame.addChild(this._functionBtnInGame);
    this._leftBtnContainerInGame.addChild(this._clearBtnInGame);
    this.addChildAt(this._bg, 0);
    if (this.parent) {
      this.parent.mouseEnabled = true;
    }
    this.mouseEnabled = true;
  }

  __onMouseRollOut(param1: MouseEvent): void {
    if (ChatManager.Instance.view.input.parent) {
      return;
    }
    if (this._leftBtnContainerInGame.contains(this._functionBtnInGame)) {
      this._leftBtnContainerInGame.removeChild(this._functionBtnInGame);
    }
    if (this._leftBtnContainerInGame.contains(this._clearBtnInGame)) {
      this._leftBtnContainerInGame.removeChild(this._clearBtnInGame);
    }
    if (this._bg.parent) {
      this._bg.parent.removeChild(this._bg);
    }
    StageReferance.stage.focus = null;
  }

  set bg(param1: number) {
    param1 |= 0;
    if (!isNaN(param1)) {
      this._bg.setFrame(param1);
    }
    if (this.isInGame()) {
      if (this._rightBtnContainer.parent) {
        this._rightBtnContainer.parent.removeChild(this._rightBtnContainer);
      }
    }
    else {
      this.addChild(this._rightBtnContainer);
    }
  }

  set channel(param1: number) {
    param1 |= 0;
    if (param1 < 0 || param1 > 2) {
      return;
    }
    if (this._channel == param1) {
      return;
    }
    this._channel = param1;
    this.updateCurrnetChannel();
  }

  get contentField(): ChatOutputField {
    return this._outputField;
  }

  get currentOffset(): number {
    return this._currentOffset;
  }

  set currentOffset(param1: number) {
    param1 |= 0;
    this._currentOffset = param1;
    this.updateCurrnetChannel();
  }

  goBottom(): void {
    this._outputField.toBottom();
  }

  get isLock(): boolean {
    return this._isLocked;
  }

  set isLock(param1: boolean) {
    if (this._isLocked == param1) {
      return;
    }
    this._isLocked = param1;
    this._lockBtnInGame.selected = this._lockBtn.selected = this._isLocked;
    this._outputField.mouseEnabled = !this._isLocked;
    this._outputField.mouseChildren = !this._isLocked;
    if (!this.isInGame()) {
      if (this.parent) {
        this.parent.mouseEnabled = !param1;
      }
      this.mouseEnabled = !param1;
    }
    else if (!this._ghostState) {
      if (this.parent) {
        this.parent.mouseEnabled = true;
      }
      this.mouseEnabled = true;
    }
    this.setChannelBtnVisible(!param1);
    this.setBgVisible(!param1);
    this.setLockBtnTipData(this._isLocked);
  }

  setLockBtnTipData(param1: boolean): void {
    if (param1) {
      this._lockBtn.tipData = LanguageMgr.GetTranslation("chat.UnLock");
    }
    else {
      this._lockBtn.tipData = LanguageMgr.GetTranslation("chat.Lock");
    }
    this._lockBtnInGame.tipData = this._lockBtn.tipData;
    ShowTipManager.Instance.hideTip(this._lockBtn);
    ShowTipManager.Instance.hideTip(this._lockBtnInGame);
  }

  set lockEnable(param1: boolean) {
    this._lockBtnInGame.enable = this._lockBtn.enable = param1;
  }

  setBgVisible(param1: boolean): void {
    if (!this.isInGame()) {
      if (param1) {
        this.addChildAt(this._bg, 0);
      }
      else if (this._bg.parent) {
        this._bg.parent.removeChild(this._bg);
      }
    }
  }

  setChannelBtnVisible(param1: boolean): void {
    if (!this.isInGame()) {
      if (param1) {
        this.addChild(this._rightBtnContainer);
      }
      else if (this._rightBtnContainer.parent) {
        this._rightBtnContainer.parent.removeChild(this._rightBtnContainer);
      }
    }
  }

  __leftBtnsClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    switch (param1.currentTarget) {
      case this._lockBtn:
      case this._lockBtnInGame:
        this.isLock = !this.isLock;
        this.setLockBtnTipData(this.isLock);
        if (this._lockBtn.parent != null && !this.isInGame()) {
          ShowTipManager.Instance.showTip(this._lockBtn);
        }
        if (this.isInGame() && this._lockBtnInGame.parent != null) {
          ShowTipManager.Instance.showTip(this._lockBtnInGame);
        }
        if (!this._isLocked && !this.isInGame()) {
          this.addChild(this._rightBtnContainer);
        }
        else if (this._rightBtnContainer.parent) {
          this._rightBtnContainer.parent.removeChild(this._rightBtnContainer);
        }
        break;
      case this._clearBtn:
      case this._clearBtnInGame:
        this._model.reset();
        this.updateCurrnetChannel();
        this._privateBtnEffect.stop();
        break;
      case this._goBottomBtn:
      case this._goBottomBtnInGame:
        this._currentOffset = 0;
        this.updateCurrnetChannel();
    }
  }

  __onAddChat(param1: ChatEvent): void {
    var _loc2_: ChatData = $as(param1.data, ChatData);
    if (_loc2_.channel == ChatInputView.PRIVATE && _loc2_.sender != PlayerManager.Instance.Self.NickName && this._channel != ChatOutputView.CHAT_OUPUT_PRIVATE && this._channel != ChatOutputView.CHAT_OUPUT_CURRENT) {
      this._privateBtnEffect.play();
    }
    if (this._model.getInputInOutputChannel(_loc2_.channel, this._channel)) {
      if (this._currentOffset == 0) {
        this.updateCurrnetChannel();
      }
    }
  }

  __onMouseWheel(param1: MouseEvent): void {
    if (param1.delta > 0) {
      ++this._currentOffset;
    }
    else if (this._currentOffset > 0) {
      --this._currentOffset;
    }
    this.updateCurrnetChannel();
  }

  __onScroll(param1: Event = null): void {
    SoundManager.instance.play("008");
    switch (param1.currentTarget) {
      case this._scrollDownBtn:
      case this._scrollDownBtnInGame:
        if (this._currentOffset > 0) {
          --this._currentOffset;
        }
        break;
      case this._scrollUpBtn:
      case this._scrollUpBtnInGame:
        ++this._currentOffset;
    }
    this.updateCurrnetChannel();
  }

  __textFieldBindScroll(param1: number = 0): void {
    param1 |= 0;
    if (this._currentOffset == param1) {
      return;
    }
    this._currentOffset = param1;
    this.updateCurrnetChannel();
  }

  __rightBtnsSelected(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    switch (param1.currentTarget) {
      case this._privateBtn:
        this.channel = ChatOutputView.CHAT_OUPUT_PRIVATE;
        this._privateBtnEffect.stop();
        break;
      case this._consortiaBtn:
        this.channel = ChatOutputView.CHAT_OUPUT_CLUB;
        ChatManager.Instance.inputChannel = ChatInputView.CONSORTIA;
        break;
      case this._currentBtn:
        this.channel = ChatOutputView.CHAT_OUPUT_CURRENT;
        ChatManager.Instance.inputChannel = ChatInputView.CURRENT;
    }
  }

  init(): void {
    this._bg = ComponentFactory.Instance.creatComponentByStylename("chat.OutputBg");
    this._outputField = ComponentFactory.Instance.creatCustomObject("chat.OutputField");
    this._model = new ChatModel();
    this._bg.setFrame(1);
    this.addChild(this._bg);
    this.addChild(this._outputField);
    this._model = ChatManager.Instance.model;
    this.initBtns();
    this.initEvent();
  }

  initBtns(): void {
    this._group = new SelectedButtonGroup();
    this._leftBtnContainer = ComponentFactory.Instance.creatCustomObject("chat.OutputViewLeftBtnContainer");
    this._leftBtnContainerInGame = ComponentFactory.Instance.creatCustomObject("chat.OutputViewLeftBtnContainerInGame");
    this._rightBtnContainer = ComponentFactory.Instance.creatCustomObject("chat.OutputViewRightBtnContainer");
    this._lockBtn = ComponentFactory.Instance.creatComponentByStylename("chat.LockBtn");
    this._clearBtn = ComponentFactory.Instance.creatComponentByStylename("chat.ClearBtn");
    this._scrollUpBtn = ComponentFactory.Instance.creatComponentByStylename("chat.ScrollUpBtn");
    this._scrollDownBtn = ComponentFactory.Instance.creatComponentByStylename("chat.ScrollDownBtn");
    this._goBottomBtn = ComponentFactory.Instance.creatComponentByStylename("chat.GoBottomBtn");
    this._functionBtnInGame = ComponentFactory.Instance.creatComponentByStylename("chat.FunctionBtnInGame");
    this._lockBtnInGame = ComponentFactory.Instance.creatComponentByStylename("chat.LockBtnInGame");
    this._clearBtnInGame = ComponentFactory.Instance.creatComponentByStylename("chat.ClearBtnInGame");
    this._scrollUpBtnInGame = ComponentFactory.Instance.creatComponentByStylename("chat.ScrollUpBtnInGame");
    this._scrollDownBtnInGame = ComponentFactory.Instance.creatComponentByStylename("chat.ScrollDownBtnInGame");
    this._goBottomBtnInGame = ComponentFactory.Instance.creatComponentByStylename("chat.GoBottomBtnInGame");
    this._currentBtn = ComponentFactory.Instance.creat("chat.CurrentBtn");
    this._consortiaBtn = ComponentFactory.Instance.creat("chat.ConsortiaBtn");
    this._privateBtn = ComponentFactory.Instance.creat("chat.PrivateBtn");
    this._petSpriteSwitcher = ComponentFactory.Instance.creatComponentByStylename("chat.PetSpriteSwitcher");
    this._petSpriteSwitcher.selected = false;
    this._petSpriteSwitcher.enable = false;
    this._more = ComponentFactory.Instance.creatComponentByStylename("chat.MoreSwitcher");
    this._more.selected = false;
    var _loc1_: Point = ComponentFactory.Instance.creatCustomObject("chat.OriginPos");
    var _loc2_: Point = ComponentFactory.Instance.creatCustomObject("chat.PrivateBtnEffectPos");
    this._goBottomBtnEffect = EffectManager.Instance.creatEffect(EffectTypes.ADD_MOVIE_EFFECT, this._goBottomBtn, "asset.chat.GoBottomBtn", "chat.ChatGoBottomShineEffect");
    this._privateBtnEffect = EffectManager.Instance.creatEffect(EffectTypes.ADD_MOVIE_EFFECT, this._privateBtn, "asset.chat.PrivateBtn_01", "chat.ChatPrivateShineEffect", _loc1_, _loc2_);
    this._goBottomEffectInGame = EffectManager.Instance.creatEffect(EffectTypes.ADD_MOVIE_EFFECT, this._goBottomBtnInGame, "asset.chat.GoBottomBtnInGame", "chat.ChatGoBottomShineEffectInGame");
    this._functionEnabled = false;
    this._scrollUpBtnInGame.pressEnable = this._scrollDownBtnInGame.pressEnable = this._scrollUpBtn.pressEnable = this._scrollDownBtn.pressEnable = true;
    this._lockBtnInGame.tipData = this._lockBtn.tipData = LanguageMgr.GetTranslation("chat.Lock");
    this._clearBtnInGame.tipData = this._clearBtn.tipData = LanguageMgr.GetTranslation("chat.Clear");
    this._scrollUpBtnInGame.tipData = this._scrollUpBtn.tipData = LanguageMgr.GetTranslation("chat.ScrollUp");
    this._scrollDownBtnInGame.tipData = this._scrollDownBtn.tipData = LanguageMgr.GetTranslation("chat.ScrollDown");
    this._goBottomBtnInGame.tipData = this._goBottomBtn.tipData = LanguageMgr.GetTranslation("chat.Bottom");
    this._functionBtnInGame.tipData = LanguageMgr.GetTranslation("chat.Function");
    this._leftScroll = new ChatScrollBar($m(this, "__textFieldBindScroll"));
    this._leftScroll.Height = 220;
    this._leftScroll.x = 4;
    this._leftScroll.y = 66;
    this._leftBtnContainer.addChild(this._lockBtn);
    this._leftBtnContainer.addChild(this._clearBtn);
    this._leftBtnContainer.addChild(this._scrollUpBtn);
    this._leftBtnContainer.addChild(this._scrollDownBtn);
    this._leftBtnContainer.addChild(this._goBottomBtn);
    this._leftBtnContainer.addChild(this._leftScroll);
    this._leftBtnContainerInGame.addChild(this._lockBtnInGame);
    this._leftBtnContainerInGame.addChild(this._scrollUpBtnInGame);
    this._leftBtnContainerInGame.addChild(this._scrollDownBtnInGame);
    this._leftBtnContainerInGame.addChild(this._goBottomBtnInGame);
    this._group.addSelectItem(this._currentBtn);
    this._group.addSelectItem(this._consortiaBtn);
    this._group.addSelectItem(this._privateBtn);
    this._rightBtnContainer.addChild(this._currentBtn);
    this._rightBtnContainer.addChild(this._consortiaBtn);
    this._rightBtnContainer.addChild(this._privateBtn);
    this._rightBtnContainer.addChild(this._more);
    this._rightBtnContainer.addChild(this._petSpriteSwitcher);
    this.addChild(this._leftBtnContainer);
  }

  moreState(param1: boolean): void {
    if (param1 == this._more.selected) {
      return;
    }
    this._more.selected = param1;
    this.updateOutputViewState();
  }

  openPetSprite(param1: boolean): void {
    this._petSpriteSwitcher.selected = param1;
  }

  enablePetSpriteSwitcher(param1: boolean): void {
    this._petSpriteSwitcher.enable = param1;
  }

  PetSpriteSwitchVisible(param1: boolean): void {
    this._petSpriteSwitcher.visible = param1;
  }

  initEvent(): void {
    this._model.addEventListener(ChatEvent.ADD_CHAT, $m(this, "__onAddChat"));
    this._outputField.addEventListener(MouseEvent.MOUSE_WHEEL, $m(this, "__onMouseWheel"));
    this._lockBtn.addEventListener(MouseEvent.CLICK, $m(this, "__leftBtnsClick"));
    this._clearBtn.addEventListener(MouseEvent.CLICK, $m(this, "__leftBtnsClick"));
    this._goBottomBtn.addEventListener(MouseEvent.CLICK, $m(this, "__leftBtnsClick"));
    this._lockBtnInGame.addEventListener(MouseEvent.CLICK, $m(this, "__leftBtnsClick"));
    this._clearBtnInGame.addEventListener(MouseEvent.CLICK, $m(this, "__leftBtnsClick"));
    this._goBottomBtnInGame.addEventListener(MouseEvent.CLICK, $m(this, "__leftBtnsClick"));
    this._scrollUpBtn.addEventListener(Event.CHANGE, $m(this, "__onScroll"));
    this._scrollDownBtn.addEventListener(Event.CHANGE, $m(this, "__onScroll"));
    this._scrollUpBtnInGame.addEventListener(Event.CHANGE, $m(this, "__onScroll"));
    this._scrollDownBtnInGame.addEventListener(Event.CHANGE, $m(this, "__onScroll"));
    this._privateBtn.addEventListener(MouseEvent.CLICK, $m(this, "__rightBtnsSelected"));
    this._consortiaBtn.addEventListener(MouseEvent.CLICK, $m(this, "__rightBtnsSelected"));
    this._currentBtn.addEventListener(MouseEvent.CLICK, $m(this, "__rightBtnsSelected"));
    this._petSpriteSwitcher.addEventListener(MouseEvent.CLICK, $m(this, "__switchPetSprite"));
    this._functionBtnInGame.addEventListener(MouseEvent.CLICK, $m(this, "__functionSwitch"));
    PetSpriteController.Instance.addEventListener(Event.CLOSE, $m(this, "petSpriteClose"));
    PetSpriteController.Instance.addEventListener(Event.OPEN, $m(this, "petSpriteOpen"));
    this._more.addEventListener(MouseEvent.CLICK, $m(this, "__moreSwitcherClick"));
  }

  __moreSwitcherClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.updateOutputViewState();
  }

  updateOutputViewState(): void {
    if (this._more.selected) {
      this.bg = 6;
      PositionUtils.setPos(this._bg, "chat.Bg.more");
      PositionUtils.setPos(this._leftBtnContainer, "chat.LeftBtnContainer.more");
      PositionUtils.setPos(this._rightBtnContainer, "chat.RightBtnContainer.more");
      PositionUtils.setPos(this._outputField, "chat.outputField.more");
      PositionUtils.setPos(this._scrollDownBtn, "chat.scrollDownBtn.more");
      PositionUtils.setPos(this._goBottomBtn, "chat.GotoBottomBtn.more");
      this._outputField.contentHeight = 340;
      this._leftScroll.visible = true;
      if (PetSpriteController.Instance.petSprite) {
        PositionUtils.setPos(PetSpriteController.Instance.petSprite, "chat.PetSprite.more");
        PetSpriteController.Instance.petSprite.petSpriteLand.y = PetSpriteController.Instance.petSprite.y + 59;
      }
    }
    else {
      this.bg = 2;
      PositionUtils.setPos(this._bg, "chat.Bg.lessen");
      PositionUtils.setPos(this._leftBtnContainer, "chat.LeftBtnContainer.lessen");
      PositionUtils.setPos(this._rightBtnContainer, "chat.RightBtnContainer.lessen");
      PositionUtils.setPos(this._outputField, "chat.outputField.lessen");
      PositionUtils.setPos(this._scrollDownBtn, "chat.scrollDownBtn.less");
      PositionUtils.setPos(this._goBottomBtn, "chat.GotoBottomBtn.less");
      this._outputField.contentHeight = 118;
      this._leftScroll.visible = false;
      if (PetSpriteController.Instance.petSprite) {
        PositionUtils.setPos(PetSpriteController.Instance.petSprite, "chat.PetSprite.lessen");
        if (PetSpriteController.Instance.petSprite.petSpriteLand) {
          PetSpriteController.Instance.petSprite.petSpriteLand.y = PetSpriteController.Instance.petSprite.y + 65;
        }
      }
    }
    if (ChatManager.Instance.state == ChatManager.CHAT_GAME_LOADING) {
      this.bg = 3;
      this._bg.visible = false;
      this._rightBtnContainer.visible = false;
    }
    else {
      this._bg.visible = true;
      this._rightBtnContainer.visible = true;
    }
    this.updateCurrnetChannel();
  }

  __switchPetSprite(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    PetSpriteController.Instance.switchPetSprite(this._petSpriteSwitcher.selected);
    PositionUtils.setPos(PetSpriteController.Instance.petSprite, !!this._more.selected ? "chat.PetSprite.more" : "chat.PetSprite.lessen");
  }

  petSpriteClose(param1: Event): void {
    this._petSpriteSwitcher.selected = false;
    PetSpriteController.Instance.switchPetSprite(this._petSpriteSwitcher.selected);
  }

  petSpriteOpen(param1: Event): void {
    this._petSpriteSwitcher.selected = true;
    PetSpriteController.Instance.switchPetSprite(this._petSpriteSwitcher.selected);
  }

  __functionSwitch(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    ChatManager.Instance.switchVisible();
  }

  isInGame(): boolean {
    return this._bg.getFrame == ChatOutputView.IN_GAME;
  }

  updateCurrnetChannel(): void {
    var _loc1_: any = null;
    if (this.isInGame()) {
      _loc1_ = this._model.getChatsByOutputChannel(this._channel, this._currentOffset, 5);
    }
    else {
      _loc1_ = this._model.getChatsByOutputChannel(this._channel, this._currentOffset, !!this._more.selected ? int(int(16)) : int(int(6)));
      this._leftScroll.length = this._model.getRowsByOutputChangel(this._channel);
      this._leftScroll.currentIndex = this._currentOffset;
    }
    this._currentOffset = int(_loc1_["offset"]);
    this._outputField.setChats(_loc1_["result"]);
    this.goBottom();
    this.updateShine();
    this._privateBtn.selected = this._consortiaBtn.selected = this._currentBtn.selected = false;
    this._privateBtn.selected = this._channel == ChatOutputView.CHAT_OUPUT_PRIVATE;
    this._consortiaBtn.selected = this._channel == ChatOutputView.CHAT_OUPUT_CLUB;
    this._currentBtn.selected = this._channel == ChatOutputView.CHAT_OUPUT_CURRENT;
  }

  updateShine(): void {
    if (this._currentOffset != 0) {
      this._goBottomBtnEffect.play();
    }
    else {
      this._goBottomBtnEffect.stop();
    }
    if (this._currentOffset != 0) {
      this._goBottomEffectInGame.play();
    }
    else {
      this._goBottomEffectInGame.stop();
    }
  }

}
$class(ChatOutputView, "ddt.view.chat.ChatOutputView", {
  fields(this: ChatOutputView) {
    this._bg ??= null;
    this._consortiaBtn ??= null;
    this._currentBtn ??= null;
    this._privateBtn ??= null;
    this._petSpriteSwitcher ??= null;
    this._channel = -1;
    this._clearBtn ??= null;
    this._currentOffset = 0;
    this._goBottomBtn ??= null;
    this._isLocked = false;
    this._leftBtnContainer ??= null;
    this._lockBtn ??= null;
    this._model ??= null;
    this._outputField ??= null;
    this._rightBtnContainer ??= null;
    this._scrollDownBtn ??= null;
    this._scrollUpBtn ??= null;
    this._goBottomBtnEffect ??= null;
    this._privateBtnEffect ??= null;
    this._group ??= null;
    this._hotAreaInGame ??= null;
    this._functionEnabled ??= false;
    this._leftBtnContainerInGame ??= null;
    this._functionBtnInGame ??= null;
    this._lockBtnInGame ??= null;
    this._scrollUpBtnInGame ??= null;
    this._scrollDownBtnInGame ??= null;
    this._goBottomBtnInGame ??= null;
    this._clearBtnInGame ??= null;
    this._goBottomEffectInGame ??= null;
    this._more ??= null;
    this._leftScroll ??= null;
    this._ghostState ??= false;
  },
  describe: "a:enableGameState:Boolean:writeonly;a:functionEnabled:Boolean:writeonly;a:ghostState:Boolean:writeonly;a:bg:int:writeonly;a:channel:int:writeonly;a:contentField:ddt.view.chat::ChatOutputField:readonly;a:currentOffset:int:readwrite;a:isLock:Boolean:readwrite;a:lockEnable:Boolean:writeonly",
});
