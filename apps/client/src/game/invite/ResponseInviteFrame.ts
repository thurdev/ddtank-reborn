// Gerado de `invite/ResponseInviteFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, $statics } from "@ddt/flash/as3";
import { Frame } from "../com/pickgliss/ui/controls/Frame";
import { Timer } from "@ddt/flash/utils/Timer";
import { DictionaryData } from "../road7th/data/DictionaryData";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { DisplayUtils } from "../com/pickgliss/utils/DisplayUtils";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Event } from "@ddt/flash/events/Event";
import { FocusEvent } from "@ddt/flash/events/FocusEvent";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import { StageReferance } from "../com/pickgliss/toplevel/StageReferance";
import { SoundManager } from "../ddt/manager/SoundManager";
import { GameManager } from "../game/GameManager";
import { StateManager } from "../ddt/manager/StateManager";
import { StateType } from "../ddt/states/StateType";
import { SocketManager } from "../ddt/manager/SocketManager";
import { MapManager } from "../ddt/manager/MapManager";
import { PositionUtils } from "../ddt/utils/PositionUtils";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../com/pickgliss/ui/text/FilterFrameText";
import type { ScaleFrameImage } from "../com/pickgliss/ui/image/ScaleFrameImage";
import type { TextButton } from "../com/pickgliss/ui/controls/TextButton";
import type { InviteInfo } from "../ddt/data/InviteInfo";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";
import type { Point } from "@ddt/flash/geom/Point";

export class ResponseInviteFrame extends Frame {
  declare _titleBackground: Bitmap;
  declare _responseTitle: FilterFrameText;
  declare _modeLabel: FilterFrameText;
  declare _mode: ScaleFrameImage;
  declare _leftLabel: FilterFrameText;
  declare _leftField: FilterFrameText;
  declare _rightLabel: FilterFrameText;
  declare _rightField: FilterFrameText;
  declare _levelField: FilterFrameText;
  declare _levelLabel: FilterFrameText;
  declare _tipField: FilterFrameText;
  declare _doButton: TextButton;
  declare _cancelButton: TextButton;
  declare _startTime: number;
  declare _elapsed: number;
  declare _titleString: string;
  declare _timeUnit: string;
  declare _startupMark: boolean;
  declare _markTime: number;
  declare _visible: boolean;
  declare _inviteInfo: InviteInfo;
  declare _resState: string;
  declare _timer: Timer;
  declare _uiReady: boolean;

  declare static InvitePool: DictionaryData;

  constructor() {
    super();
    this.configUi();
    this.addEvent();
    if (this._inviteInfo) {
      this.onUpdateData();
    }
    this._timer = new Timer(1000, this._markTime);
  }

  static removeInvite(param1: ResponseInviteFrame): void {
    ResponseInviteFrame.InvitePool.remove(String(param1.inviteInfo.playerid));
  }

  static clearInviteFrame(): void {
    var _loc2_: ResponseInviteFrame = null;
    var _loc1_: any[] = ResponseInviteFrame.InvitePool.list;
    while (_loc1_.length > 0) {
      _loc2_ = _loc1_[0];
      if (_loc2_) {
        ObjectUtils.disposeObject(_loc2_);
      }
    }
  }

  static newInvite(param1: InviteInfo): ResponseInviteFrame {
    var _loc2_: ResponseInviteFrame = null;
    if (ResponseInviteFrame.InvitePool.get(String(param1.playerid)) != null) {
      _loc2_ = ResponseInviteFrame.InvitePool.get(String(param1.playerid));
      _loc2_.inviteInfo = param1;
    }
    else {
      _loc2_ = ComponentFactory.Instance.creatComponentByStylename("ResponseInviteFrame");
      ResponseInviteFrame.InvitePool.add(String(param1.playerid), _loc2_);
      _loc2_.inviteInfo = param1;
    }
    return _loc2_;
  }

  configUi(): void {
    this.titleText = LanguageMgr.GetTranslation("tank.invite.InviteView.request");
    this._titleBackground = ComponentFactory.Instance.creatBitmap("invite.response.background_response_title");
    this.addToContent(this._titleBackground);
    this._responseTitle = ComponentFactory.Instance.creatComponentByStylename("invite.response.TitleField");
    this._responseTitle.text = this._titleString;
    this.addToContent(this._responseTitle);
    this._modeLabel = ComponentFactory.Instance.creatComponentByStylename("invite.response.ModeLabel");
    this._modeLabel.text = LanguageMgr.GetTranslation("FPSView.as.InviteAlertPanel.ModeLabel");
    this.addToContent(this._modeLabel);
    this._mode = ComponentFactory.Instance.creatComponentByStylename("invite.response.GameMode");
    DisplayUtils.setFrame(this._mode, 1);
    this.addToContent(this._mode);
    this._leftLabel = ComponentFactory.Instance.creatComponentByStylename("invite.response.MapLabel");
    this._leftLabel.text = LanguageMgr.GetTranslation("FPSView.as.InviteAlertPanel.map");
    this.addToContent(this._leftLabel);
    this._leftField = ComponentFactory.Instance.creatComponentByStylename("invite.response.MapField");
    this.addToContent(this._leftField);
    this._rightLabel = ComponentFactory.Instance.creatComponentByStylename("invite.response.TimeLabel");
    this._rightLabel.text = LanguageMgr.GetTranslation("FPSView.as.InviteAlertPanel.huihetime");
    this.addToContent(this._rightLabel);
    this._rightField = ComponentFactory.Instance.creatComponentByStylename("invite.response.TimeField");
    this.addToContent(this._rightField);
    this._levelLabel = ComponentFactory.Instance.creatComponentByStylename("invite.response.LevelLabel");
    this.addToContent(this._levelLabel);
    this._levelField = ComponentFactory.Instance.creatComponentByStylename("invite.response.LevelField");
    this.addToContent(this._levelField);
    this._tipField = ComponentFactory.Instance.creatComponentByStylename("invite.response.TipField");
    this._tipField.text = LanguageMgr.GetTranslation("FPSView.as.InviteAlertPanel.meifanying");
    this.addToContent(this._tipField);
    this._doButton = ComponentFactory.Instance.creatComponentByStylename("invite.response.DoButton");
    this._doButton.text = LanguageMgr.GetTranslation("tank.room.RoomIIView2.affirm");
    this.addToContent(this._doButton);
    this._cancelButton = ComponentFactory.Instance.creatComponentByStylename("invite.response.CancelButton");
    this._cancelButton.text = LanguageMgr.GetTranslation("tank.view.DefyAfficheView.cancel");
    this.addToContent(this._cancelButton);
    this._uiReady = true;
  }

  addEvent(): void {
    this._doButton.addEventListener(MouseEvent.CLICK, $m(this, "__onInviteAccept"));
    this._cancelButton.addEventListener(MouseEvent.CLICK, $m(this, "__onCloseClick"));
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__toStage"));
    this.addEventListener(FocusEvent.FOCUS_IN, $m(this, "__focusIn"));
    this.addEventListener(FocusEvent.FOCUS_OUT, $m(this, "__focusOut"));
  }

  removeEvent(): void {
    this._doButton.removeEventListener(MouseEvent.CLICK, $m(this, "__onInviteAccept"));
    this._cancelButton.removeEventListener(MouseEvent.CLICK, $m(this, "__onCloseClick"));
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__toStage"));
    this.removeEventListener(FocusEvent.FOCUS_IN, $m(this, "__focusIn"));
    this.removeEventListener(FocusEvent.FOCUS_OUT, $m(this, "__focusOut"));
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__bodyClick"), true);
  }

  show(): void {
    if (!this.stage) {
      LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, false);
    }
  }

  __focusOut(param1: FocusEvent): void {
    this.addEventListener(MouseEvent.CLICK, $m(this, "__bodyClick"), true);
  }

  __bodyClick(param1: MouseEvent): void {
    StageReferance.stage.focus = this;
  }

  __toStage(param1: Event): void {
    var _loc2_: ResponseInviteFrame = null;
    var _loc3_: Rectangle = null;
    var _loc4_: Rectangle = null;
    var _loc7_: Point = null;
    if (ResponseInviteFrame.InvitePool.length > 1) {
      _loc2_ = ResponseInviteFrame.InvitePool.list[ResponseInviteFrame.InvitePool.length - 2];
      _loc3_ = _loc2_.getBounds(this.stage);
      _loc4_ = ComponentFactory.Instance.creatCustomObject("invite.response.DispalyRect");
      _loc7_ = ComponentFactory.Instance.creatCustomObject("invite.response.FrameOffset");
      if (_loc3_.right + _loc7_.x >= _loc4_.right || _loc3_.bottom + _loc7_.y >= _loc4_.bottom) {
        this.x = _loc4_.x;
        this.y = _loc4_.y;
      }
      else {
        this.x = _loc3_.x + _loc7_.x;
        this.y = _loc3_.y + _loc7_.y;
      }
    }
    else {
      _loc3_ = this.getBounds(this);
      this.x = StageReferance.stageWidth - _loc3_.width >> 1;
      this.y = StageReferance.stageHeight - _loc3_.height >> 1;
    }
  }

  __focusIn(param1: FocusEvent): void {
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__bodyClick"), true);
    this.bringToTop();
  }

  bringToTop(): void {
    if (this.parent) {
      this.parent.setChildIndex(this, this.parent.numChildren - 1);
    }
  }

  __onInviteAccept(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    GameManager.Instance.setup();
    if (StateManager.currentStateType == StateType.ROOM_LIST) {
      SocketManager.Instance.out.sendGameLogin(1, -1, this._inviteInfo.roomid, this._inviteInfo.password, true);
    }
    else if (StateManager.currentStateType == StateType.DUNGEON_LIST) {
      SocketManager.Instance.out.sendGameLogin(2, -1, this._inviteInfo.roomid, this._inviteInfo.password, true);
    }
    else {
      SocketManager.Instance.out.sendGameLogin(4, -1, this._inviteInfo.roomid, this._inviteInfo.password, true);
    }
    this.close();
    ResponseInviteFrame.clearInviteFrame();
  }

  onUpdateData(): void {
    var _loc1_: InviteInfo = this._inviteInfo;
    var _loc2_: number = 1;
    if (_loc1_.secondType == 1) {
      _loc2_ = 5;
    }
    if (_loc1_.secondType == 2) {
      _loc2_ = 7;
    }
    if (_loc1_.secondType == 3) {
      _loc2_ = 10;
    }
    if (_loc1_.secondType == 4) {
      _loc2_ = 15;
    }
    this.titleText = LanguageMgr.GetTranslation("tank.invite.response.title", _loc1_.nickname);
    if (_loc1_.isOpenBoss) {
      this._titleString = LanguageMgr.GetTranslation("FPSView.as.InviteAlertPanel.yaoqingniboss");
    }
    this._responseTitle.text = "“" + _loc1_.nickname + "”" + this._titleString;
    if (_loc1_.gameMode < 2) {
      DisplayUtils.setFrame(this._mode, _loc1_.gameMode + 1);
      this._rightLabel.text = LanguageMgr.GetTranslation("FPSView.as.InviteAlertPanel.huihetime");
      this._rightField.text = _loc2_ + LanguageMgr.GetTranslation("FPSView.as.InviteAlertPanel.second");
      this._leftLabel.text = LanguageMgr.GetTranslation("FPSView.as.InviteAlertPanel.map");
      this._leftField.text = String(MapManager.getMapName(_loc1_.mapid));
    }
    else if (_loc1_.gameMode == 2) {
      DisplayUtils.setFrame(this._mode, _loc1_.gameMode + 1);
      this._rightLabel.text = LanguageMgr.GetTranslation("tank.view.common.levelRange");
      this._rightField.text = this.getLevelLimits(_loc1_.levelLimits);
      this._leftLabel.text = LanguageMgr.GetTranslation("tank.view.common.roomLevel");
      this._leftField.text = this.getRoomHardLevel(_loc1_.hardLevel);
    }
    else if (_loc1_.gameMode > 2) {
      DisplayUtils.setFrame(this._mode, _loc1_.gameMode + 1);
      if (_loc1_.gameMode == 11) {
        DisplayUtils.setFrame(this._mode, 5);
      }
      this._leftLabel.text = LanguageMgr.GetTranslation("tank.view.common.duplicateName");
      this._leftField.text = String(MapManager.getMapName(_loc1_.mapid));
      this._rightLabel.text = LanguageMgr.GetTranslation("tank.view.common.gameLevel");
      this._rightField.text = this.getRoomHardLevel(_loc1_.hardLevel);
    }
    if (_loc1_.barrierNum == -1 || _loc1_.gameMode < 2) {
      this._levelLabel.visible = this._levelField.visible = false;
    }
    else {
      PositionUtils.setPos(this._rightLabel, "invite.TimeLabel.setsPos");
      PositionUtils.setPos(this._rightField, "invite.TimeField.setsPos");
      PositionUtils.setPos(this._leftLabel, "invite.MapLabel.setsPos");
      PositionUtils.setPos(this._leftField, "invite.MapField.setsPos");
      PositionUtils.setPos(this._levelLabel, "invite.LevelLabel.setsPos");
      PositionUtils.setPos(this._levelField, "invite.LevelField.setsPos");
      this._levelLabel.visible = this._levelField.visible = true;
      this._levelLabel.text = LanguageMgr.GetTranslation("tank.view.common.InviteAlertPanel.pass");
      this._levelField.text = String(_loc1_.barrierNum <= 0 ? 1 : _loc1_.barrierNum);
    }
    if (_loc1_.gameMode > 2 && (_loc1_.mapid <= 0 || _loc1_.mapid >= 10000)) {
      this._leftField.text = LanguageMgr.GetTranslation("FPSView.as.InviteAlertPanel.nochoice");
      this._rightField.text = LanguageMgr.GetTranslation("FPSView.as.InviteAlertPanel.nochoice");
      this._levelField.text = LanguageMgr.GetTranslation("FPSView.as.InviteAlertPanel.nochoice");
    }
    this.restartMark();
  }

  __onMark(param1: TimerEvent): void {
    this._tipField.text = LanguageMgr.GetTranslation("FPSView.as.InviteAlertPanel.ruguo", this._markTime - this._timer.currentCount);
  }

  __onMarkComplete(param1: TimerEvent): void {
    this.markComplete();
  }

  __onCloseClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.close();
  }

  getLevelLimits(param1: number): string {
    param1 |= 0;
    var _loc2_: string = "";
    switch (param1) {
      case 1:
        _loc2_ = "1-10";
        break;
      case 2:
        _loc2_ = "11-20";
        break;
      case 3:
        _loc2_ = "20-30";
        break;
      case 4:
        _loc2_ = "30-40";
        break;
      default:
        _loc2_ = "";
    }
    return _loc2_ + LanguageMgr.GetTranslation("grade");
  }

  getRoomHardLevel(param1: number): string {
    param1 |= 0;
    switch (param1) {
      case 0:
        return LanguageMgr.GetTranslation("tank.room.difficulty.simple");
      case 1:
        return LanguageMgr.GetTranslation("tank.room.difficulty.normal");
      case 2:
        return LanguageMgr.GetTranslation("tank.room.difficulty.hard");
      case 3:
        return LanguageMgr.GetTranslation("tank.room.difficulty.hero");
      default:
        return "";
    }
  }

  restartMark(): void {
    if (this._startupMark) {
      this._timer.removeEventListener(TimerEvent.TIMER, $m(this, "__onMark"));
      this._timer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__onMarkComplete"));
      this._timer.stop();
    }
    this._startupMark = true;
    this._timer.addEventListener(TimerEvent.TIMER, $m(this, "__onMark"));
    this._timer.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__onMarkComplete"));
    this._timer.reset();
    this._timer.start();
  }

  markComplete(): void {
    this._startupMark = false;
    this._timer.removeEventListener(TimerEvent.TIMER, $m(this, "__onMark"));
    this._timer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__onMarkComplete"));
    this.close();
  }

  close(): void {
    ObjectUtils.disposeObject(this);
  }

  get inviteInfo(): InviteInfo {
    return this._inviteInfo;
  }

  set inviteInfo(param1: InviteInfo) {
    this._inviteInfo = param1;
    if (this._uiReady) {
      this.onUpdateData();
    }
  }

  dispose(): void {
    this.removeEvent();
    this._timer.removeEventListener(TimerEvent.TIMER, $m(this, "__onMark"));
    this._timer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__onMarkComplete"));
    this._timer = null;
    if (this._titleBackground) {
      ObjectUtils.disposeObject(this._titleBackground);
      this._titleBackground = null;
    }
    if (this._responseTitle) {
      ObjectUtils.disposeObject(this._responseTitle);
      this._responseTitle = null;
    }
    if (this._modeLabel) {
      ObjectUtils.disposeObject(this._modeLabel);
      this._modeLabel = null;
    }
    if (this._mode) {
      ObjectUtils.disposeObject(this._mode);
      this._mode = null;
    }
    if (this._leftLabel) {
      ObjectUtils.disposeObject(this._leftLabel);
      this._leftLabel = null;
    }
    if (this._leftField) {
      ObjectUtils.disposeObject(this._leftField);
      this._leftField = null;
    }
    if (this._rightLabel) {
      ObjectUtils.disposeObject(this._rightLabel);
      this._rightLabel = null;
    }
    if (this._rightField) {
      ObjectUtils.disposeObject(this._rightField);
      this._rightField = null;
    }
    if (this._tipField) {
      ObjectUtils.disposeObject(this._tipField);
      this._tipField = null;
    }
    if (this._doButton) {
      ObjectUtils.disposeObject(this._doButton);
      this._doButton = null;
    }
    if (this._cancelButton) {
      ObjectUtils.disposeObject(this._cancelButton);
      this._cancelButton = null;
    }
    if (this._levelLabel) {
      ObjectUtils.disposeObject(this._levelLabel);
      this._levelLabel = null;
    }
    if (this._levelField) {
      ObjectUtils.disposeObject(this._levelLabel);
      this._levelField = null;
    }
    ResponseInviteFrame.removeInvite(this);
    super.dispose();
  }

}
$class(ResponseInviteFrame, "invite.ResponseInviteFrame", {
  fields(this: ResponseInviteFrame) {
    this._titleBackground ??= null;
    this._responseTitle ??= null;
    this._modeLabel ??= null;
    this._mode ??= null;
    this._leftLabel ??= null;
    this._leftField ??= null;
    this._rightLabel ??= null;
    this._rightField ??= null;
    this._levelField ??= null;
    this._levelLabel ??= null;
    this._tipField ??= null;
    this._doButton ??= null;
    this._cancelButton ??= null;
    this._startTime = 0;
    this._elapsed = 0;
    this._titleString ??= null;
    this._timeUnit ??= null;
    this._startupMark = false;
    this._markTime = 15;
    this._visible = true;
    this._inviteInfo ??= null;
    this._resState ??= null;
    this._timer ??= null;
    this._uiReady = false;
    this._titleString = LanguageMgr.GetTranslation("FPSView.as.InviteAlertPanel.yaoqingni");
    this._timeUnit = LanguageMgr.GetTranslation("FPSView.as.InviteAlertPanel.second");
  },
  describe: "a:inviteInfo:ddt.data::InviteInfo:readwrite",
});
$statics(ResponseInviteFrame, ["InvitePool"], () => {
  ResponseInviteFrame.InvitePool = new DictionaryData(true);
});
