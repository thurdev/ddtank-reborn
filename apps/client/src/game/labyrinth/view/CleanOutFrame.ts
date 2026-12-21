// Gerado de `labyrinth/view/CleanOutFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m, int } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { Timer } from "@ddt/flash/utils/Timer";
import { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { UICreatShortcut } from "../../com/pickgliss/ui/UICreatShortcut";
import { LabyrinthManager } from "../LabyrinthManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { PlayerState } from "../../ddt/data/player/PlayerState";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { DictionaryEvent } from "../../road7th/data/DictionaryEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { CleanOutInfo } from "../data/CleanOutInfo";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { ServerConfigManager } from "../../ddt/manager/ServerConfigManager";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { LeavePageManager } from "../../ddt/manager/LeavePageManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { Sprite } from "@ddt/flash/display/Sprite";
import type { ListPanel } from "../../com/pickgliss/ui/controls/ListPanel";
import type { TextFormat } from "@ddt/flash/text/TextFormat";
import type { Event } from "@ddt/flash/events/Event";

export class CleanOutFrame extends BaseAlerFrame {
  declare _rightBG: Bitmap;
  declare _leftBG: Bitmap;
  declare _startCleanOutBtn: SimpleBitmapButton;
  declare _speededUpBtn: SimpleBitmapButton;
  declare _cancelBtn: SimpleBitmapButton;
  declare _rightValue: FilterFrameText;
  declare _rightValueI: FilterFrameText;
  declare _rightValueII: FilterFrameText;
  declare _tipContainer: Sprite;
  declare _tipTitle: FilterFrameText;
  declare _tipContent: FilterFrameText;
  declare _list: ListPanel;
  declare _textFormat: TextFormat;
  declare _timer: Timer;
  declare _remainTime: number;
  declare _currentRemainTime: number;
  declare _chatBtn: SimpleBitmapButton;
  declare _vipIcon: Bitmap;
  declare _freeAccTips: FilterFrameText;
  declare _currentFloor: number;
  declare _btnState: number;

  constructor() {
    super();
  }

  init(): void {
    super.init();
    var _loc1_: AlertInfo = new AlertInfo(LanguageMgr.GetTranslation("ddt.labyrinth.CleanOutFrame.title"));
    _loc1_.moveEnable = false;
    this.info = _loc1_;
    this._rightBG = ComponentFactory.Instance.creatBitmap("ddt.labyrinth.CleanOutFrame.rightBG");
    this.addToContent(this._rightBG);
    this._leftBG = ComponentFactory.Instance.creatBitmap("ddt.labyrinth.CleanOutFrame.leftBG");
    this.addToContent(this._leftBG);
    this._startCleanOutBtn = ComponentFactory.Instance.creatComponentByStylename("ddt.view.CleanOutFrame.startCleanOutButton");
    this.addToContent(this._startCleanOutBtn);
    this._speededUpBtn = ComponentFactory.Instance.creatComponentByStylename("ddt.view.CleanOutFrame.speededUpButton");
    this.addToContent(this._speededUpBtn);
    this._cancelBtn = ComponentFactory.Instance.creatComponentByStylename("ddt.view.CleanOutFrame.cancelButton");
    this.addToContent(this._cancelBtn);
    this._rightValue = ComponentFactory.Instance.creatComponentByStylename("ddt.labyrinth.CleanOutFrame.rightValue");
    this.addToContent(this._rightValue);
    this._rightValueI = ComponentFactory.Instance.creatComponentByStylename("ddt.labyrinth.CleanOutFrame.rightValueI");
    this.addToContent(this._rightValueI);
    this._rightValueII = ComponentFactory.Instance.creatComponentByStylename("ddt.labyrinth.CleanOutFrame.rightValueII");
    this.addToContent(this._rightValueII);
    this._chatBtn = ComponentFactory.Instance.creatComponentByStylename("ddt.labyrinth.chatButton");
    this._chatBtn.tipData = LanguageMgr.GetTranslation("tank.game.ToolStripView.chat");
    this.addToContent(this._chatBtn);
    this._vipIcon = ComponentFactory.Instance.creat("asset.seniorVipIcon.small_9");
    PositionUtils.setPos(this._vipIcon, "ddt.labyrinth.vipIconPos");
    this.addToContent(this._vipIcon);
    this._freeAccTips = ComponentFactory.Instance.creatComponentByStylename("ddt.labyrinth.freeAccTips");
    this.addToContent(this._freeAccTips);
    this._freeAccTips.text = LanguageMgr.GetTranslation("ddt.labyrinth.CleanOutFrame.freeAccTips");
    this._tipContainer = ComponentFactory.Instance.creatCustomObject("labyrinth.CleanOutFrame.tipContainer");
    this.addToContent(this._tipContainer);
    this._tipTitle = UICreatShortcut.creatTextAndAdd("ddt.labyrinth.CleanOutFrame.tipTitleText", LanguageMgr.GetTranslation("ddt.labyrinth.CleanOutFrame.leftTitle"), this._tipContainer);
    this._tipContent = UICreatShortcut.creatTextAndAdd("ddt.labyrinth.CleanOutFrame.tipContentText", LanguageMgr.GetTranslation("ddt.labyrinth.CleanOutFrame.leftTip"), this._tipContainer);
    this._textFormat = ComponentFactory.Instance.model.getSet("ddt.labyrinth.CleanOutFrame.rightValueIITF");
    this._currentFloor = LabyrinthManager.Instance.model.currentFloor;
    this._list = ComponentFactory.Instance.creatComponentByStylename("ddt.labyrinth.CleanOutFrame.List");
    this.addToContent(this._list);
    this.btnState = 0;
    this.initEvent();
    PlayerManager.Instance.Self.playerState = new PlayerState(PlayerState.CLEAN_OUT, PlayerState.AUTO);
    SocketManager.Instance.out.sendFriendState(PlayerManager.Instance.Self.playerState.StateID);
  }

  initEvent(): void {
    this._startCleanOutBtn.addEventListener(MouseEvent.CLICK, $m(this, "__startCleanOut"));
    this._speededUpBtn.addEventListener(MouseEvent.CLICK, $m(this, "__speededUp"));
    this._cancelBtn.addEventListener(MouseEvent.CLICK, $m(this, "__cancel"));
    this._chatBtn.addEventListener(MouseEvent.CLICK, $m(this, "__chatClick"));
    LabyrinthManager.Instance.model.cleanOutInfos.addEventListener(DictionaryEvent.ADD, $m(this, "__addInfo"));
    LabyrinthManager.Instance.addEventListener(LabyrinthManager.UPDATE_REMAIN_TIME, $m(this, "__updateRemainTime"));
    LabyrinthManager.Instance.addEventListener(LabyrinthManager.UPDATE_INFO, $m(this, "__updateInfo"));
  }

  __chatClick(param1: MouseEvent): void {
    SoundManager.instance.playButtonSound();
    LabyrinthManager.Instance.chat();
  }

  __updateInfo(param1: Event): void {
    this.updateTextVlaue();
    this.updateButton();
  }

  __updateRemainTime(param1: Event): void {
    if (this._timer) {
      this._timer.stop();
      this._timer.removeEventListener(TimerEvent.TIMER, $m(this, "__updateTimer"));
      this._timer = null;
    }
    this._remainTime = LabyrinthManager.Instance.model.remainTime;
    this._currentRemainTime = LabyrinthManager.Instance.model.currentRemainTime;
    if (this._remainTime > 0) {
      this._timer = new Timer(1000, this._remainTime);
      this._timer.addEventListener(TimerEvent.TIMER, $m(this, "__updateTimer"));
      this._timer.start();
    }
  }

  removeEvent(): void {
    this._startCleanOutBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__startCleanOut"));
    this._speededUpBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__speededUp"));
    this._cancelBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__cancel"));
    LabyrinthManager.Instance.model.cleanOutInfos.removeEventListener(DictionaryEvent.ADD, $m(this, "__addInfo"));
    LabyrinthManager.Instance.removeEventListener(LabyrinthManager.UPDATE_REMAIN_TIME, $m(this, "__updateRemainTime"));
    LabyrinthManager.Instance.removeEventListener(LabyrinthManager.UPDATE_INFO, $m(this, "__updateInfo"));
  }

  updateRightValueI(): void {
    var _loc1_: number = 0;
    if (this._btnState == 0 || this._btnState == 2) {
      _loc1_ = LabyrinthManager.Instance.model.cleanOutAllTime;
    }
    else {
      _loc1_ = this._remainTime;
    }
    var _loc2_: string = _loc1_ / 60 >= 10 ? String(Math.floor(_loc1_ / 60)) : "0" + String(Math.floor(_loc1_ / 60));
    var _loc3_: string = _loc1_ % 60 >= 10 ? String(Math.floor(_loc1_ % 60)) : "0" + String(Math.floor(_loc1_ % 60));
    this._rightValueI.text = "00 : " + _loc2_ + " : " + _loc3_;
  }

  __updateTimer(param1: TimerEvent): void {
    if (this._remainTime != 0) {
      --this._remainTime;
    }
    if (this._currentRemainTime != 0) {
      --this._currentRemainTime;
    }
    this.updateRightValueI();
    if (this._currentRemainTime == 0) {
      SocketManager.Instance.out.labyrinthCleanOutTimerComplete();
    }
  }

  __addInfo(param1: DictionaryEvent): void {
    this._list.vectorListModel.removeAt(this._list.vectorListModel.elements.length - 1);
    this._list.vectorListModel.append($as(param1.data, CleanOutInfo));
    ++this._currentFloor;
    if (this._currentFloor != LabyrinthManager.Instance.model.myProgress + 1) {
      this._list.vectorListModel.append(null);
    }
  }

  __cancel(param1: MouseEvent): void {
    SoundManager.instance.playButtonSound();
    this.btnState = 0;
    SocketManager.Instance.out.labyrinthStopCleanOut();
    LabyrinthManager.Instance.model.cleanOutInfos.clear();
    this._list.vectorListModel.clear();
    if (this._timer) {
      this._timer.stop();
      this._timer.removeEventListener(TimerEvent.TIMER, $m(this, "__updateTimer"));
      this._timer = null;
    }
    this.onResponse(FrameEvent.CLOSE_CLICK);
  }

  __speededUp(param1: MouseEvent): void {
    var _loc2_: string = null;
    SoundManager.instance.playButtonSound();
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    var _loc3_: number = int(Math.ceil(LabyrinthManager.Instance.model.remainTime / 60) * ServerConfigManager.instance.WarriorFamRaidPricePerMin);
    if (PlayerManager.Instance.Self.IsVIP && PlayerManager.Instance.Self.VIPLevel >= 4) {
      _loc3_ = int(Math.ceil(_loc3_ / 2));
      _loc2_ = LanguageMgr.GetTranslation("ddt.labyrinth.CleanOutFrame.warning", _loc3_);
    }
    else {
      _loc2_ = LanguageMgr.GetTranslation("ddt.labyrinth.CleanOutFrame.warning", _loc3_);
    }
    var _loc4_: BaseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), _loc2_, LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, true, true, LayerManager.BLCAK_BLOCKGOUND);
    _loc4_.moveEnable = false;
    _loc4_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onFrameEvent"));
  }

  __onFrameEvent(param1: FrameEvent): void {
    SoundManager.instance.playButtonSound();
    var _loc2_: BaseAlerFrame = (param1.currentTarget as BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onFrameEvent"));
    ObjectUtils.disposeObject(param1.target);
    var _loc3_: number = int(Math.ceil(LabyrinthManager.Instance.model.remainTime / 60) * ServerConfigManager.instance.WarriorFamRaidPricePerMin);
    if (PlayerManager.Instance.Self.IsVIP && PlayerManager.Instance.Self.VIPLevel >= 4) {
      _loc3_ = int(Math.ceil(_loc3_ / 2));
    }
    if (param1.responseCode == FrameEvent.ENTER_CLICK || param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      if (PlayerManager.Instance.Self.Money < _loc3_) {
        LeavePageManager.showFillFrame();
        _loc2_ = null;
        return;
      }
      SocketManager.Instance.out.labyrinthSpeededUpCleanOut(false);
      _loc2_ = null;
      this.btnState = 2;
      this.reset();
    }
  }

  reset(): void {
    if (this._timer) {
      this._timer.stop();
      this._timer.removeEventListener(TimerEvent.TIMER, $m(this, "__updateTimer"));
      this._timer = null;
    }
    this._rightValueI.text = "00 : 00 : 00";
  }

  __startCleanOut(param1: MouseEvent): void {
    SoundManager.instance.playButtonSound();
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    if (PlayerManager.Instance.Self.Money < LabyrinthManager.Instance.model.cleanOutGold) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("shop.view.giftLack"));
      return;
    }
    this.btnState = 1;
    this._list.vectorListModel.append(null);
    SocketManager.Instance.out.labyrinthCleanOut();
  }

  set btnState(param1: number) {
    param1 |= 0;
    switch (param1) {
      case 0:
        this._btnState = 0;
        this._startCleanOutBtn.visible = true;
        this._tipContainer.visible = true;
        this._speededUpBtn.visible = false;
        this._cancelBtn.visible = false;
        this._list.visible = false;
        break;
      case 1:
        this._btnState = 1;
        this._startCleanOutBtn.visible = false;
        this._tipContainer.visible = false;
        this._speededUpBtn.visible = true;
        this._cancelBtn.visible = true;
        this._list.visible = true;
        break;
      case 2:
        this._btnState = 2;
        this._startCleanOutBtn.visible = false;
        this._tipContainer.visible = false;
        this._speededUpBtn.visible = true;
        this._cancelBtn.visible = true;
        this._list.visible = true;
    }
    this.updateTextVlaue();
  }

  updateTextVlaue(): void {
    var _loc1_: number = LabyrinthManager.Instance.model.myProgress;
    var _loc2_: number = LabyrinthManager.Instance.model.currentFloor - 1;
    var _loc3_: number = LabyrinthManager.Instance.model.cleanOutGold;
    this._remainTime = LabyrinthManager.Instance.model.remainTime;
    if (this._btnState == 0 || this._btnState == 2) {
      this._rightValue.text = LanguageMgr.GetTranslation("ddt.labyrinth.CleanOutFrame.rightValueTextII", _loc1_);
      this._rightValueII.text = String(_loc3_);
      if (this._btnState == 2) {
        this._rightValue.text = LanguageMgr.GetTranslation("ddt.labyrinth.CleanOutFrame.rightValueText", _loc1_);
        this._rightValueII.text = LabyrinthManager.Instance.model.accumulateExp.toString();
      }
    }
    else {
      this._rightValue.text = LanguageMgr.GetTranslation("ddt.labyrinth.CleanOutFrame.rightValueText", _loc2_);
      this._rightValueII.text = LabyrinthManager.Instance.model.accumulateExp.toString();
    }
    this.updateRightValueI();
    this.updateButton();
  }

  updateButton(): void {
    var _loc1_: boolean = LabyrinthManager.Instance.model.currentFloor == LabyrinthManager.Instance.model.myProgress + 1;
    if (!LabyrinthManager.Instance.model.completeChallenge || _loc1_) {
      this._startCleanOutBtn.enable = false;
      this._speededUpBtn.enable = false;
      this.reset();
    }
  }

  continueCleanOut(): void {
    this.btnState = 1;
    this._list.vectorListModel.append(null);
    SocketManager.Instance.out.labyrinthCleanOut();
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.ALPHA_BLOCKGOUND);
  }

  dispose(): void {
    SocketManager.Instance.out.labyrinthStopCleanOut();
    PlayerManager.Instance.Self.playerState = new PlayerState(PlayerState.ONLINE, PlayerState.AUTO);
    SocketManager.Instance.out.sendFriendState(PlayerManager.Instance.Self.playerState.StateID);
    this.removeEvent();
    if (this._timer) {
      this._timer.stop();
      this._timer.removeEventListener(TimerEvent.TIMER, $m(this, "__updateTimer"));
      this._timer = null;
    }
    super.dispose();
    ObjectUtils.disposeObject(this._rightBG);
    this._rightBG = null;
    ObjectUtils.disposeObject(this._leftBG);
    this._leftBG = null;
    ObjectUtils.disposeObject(this._startCleanOutBtn);
    this._startCleanOutBtn = null;
    ObjectUtils.disposeObject(this._speededUpBtn);
    this._speededUpBtn = null;
    ObjectUtils.disposeObject(this._cancelBtn);
    this._cancelBtn = null;
    ObjectUtils.disposeObject(this._rightValue);
    this._rightValue = null;
    ObjectUtils.disposeObject(this._rightValueI);
    this._rightValueI = null;
    ObjectUtils.disposeObject(this._rightValueII);
    this._rightValueII = null;
    ObjectUtils.disposeObject(this._tipContainer);
    this._tipContainer = null;
    ObjectUtils.disposeObject(this._tipTitle);
    this._tipTitle = null;
    ObjectUtils.disposeObject(this._tipContent);
    this._tipContent = null;
    ObjectUtils.disposeObject(this._list);
    this._list = null;
    ObjectUtils.disposeObject(this._chatBtn);
    this._chatBtn = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(CleanOutFrame, "labyrinth.view.CleanOutFrame", {
  fields(this: CleanOutFrame) {
    this._rightBG ??= null;
    this._leftBG ??= null;
    this._startCleanOutBtn ??= null;
    this._speededUpBtn ??= null;
    this._cancelBtn ??= null;
    this._rightValue ??= null;
    this._rightValueI ??= null;
    this._rightValueII ??= null;
    this._tipContainer ??= null;
    this._tipTitle ??= null;
    this._tipContent ??= null;
    this._list ??= null;
    this._textFormat ??= null;
    this._timer ??= null;
    this._remainTime ??= 0;
    this._currentRemainTime ??= 0;
    this._chatBtn ??= null;
    this._vipIcon ??= null;
    this._freeAccTips ??= null;
    this._currentFloor = 0;
    this._btnState ??= 0;
  },
});
