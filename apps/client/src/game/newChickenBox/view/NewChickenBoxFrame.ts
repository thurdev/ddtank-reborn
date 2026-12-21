// Gerado de `newChickenBox/view/NewChickenBoxFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m, int } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { NewChickenBoxModel } from "../model/NewChickenBoxModel";
import { NewChickenBoxView } from "./NewChickenBoxView";
import { Timer } from "@ddt/flash/utils/Timer";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { ClassUtils } from "../../com/pickgliss/utils/ClassUtils";
import { Event } from "@ddt/flash/events/Event";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { LaterEquipmentGoodView } from "../../ddt/view/tips/LaterEquipmentGoodView";
import { Mouse } from "@ddt/flash/ui/Mouse";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { TimeManager } from "../../ddt/manager/TimeManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { NewChickenBoxEvents } from "../events/NewChickenBoxEvents";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { LeavePageManager } from "../../ddt/manager/LeavePageManager";
import { TextField } from "@ddt/flash/text/TextField";
import { SelectedCheckButton } from "../../com/pickgliss/ui/controls/SelectedCheckButton";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { TweenLite } from "../../com/greensock/TweenLite";
import { Sine } from "../../com/greensock/easing/Sine";
import { NewChickenBoxManager } from "../controller/NewChickenBoxManager";
import type { Sprite } from "@ddt/flash/display/Sprite";
import type { Image } from "../../com/pickgliss/ui/image/Image";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { TextButton } from "../../com/pickgliss/ui/controls/TextButton";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { Scale9CornerImage } from "../../com/pickgliss/ui/image/Scale9CornerImage";
import type { ScrollPanel } from "../../com/pickgliss/ui/controls/ScrollPanel";

export class NewChickenBoxFrame extends Frame {
  declare _model: NewChickenBoxModel;
  declare tipSprite: Sprite;
  declare _newBoxBG: Image;
  declare countNum: ScaleFrameImage;
  declare openCardTimes: Image;
  declare eyeBtn: BaseButton;
  declare startBnt: BaseButton;
  declare flushBnt: TextButton;
  declare msgText: FilterFrameText;
  declare newBoxView: NewChickenBoxView;
  declare _timer: Timer;
  declare timer1: Timer;
  declare timer2: Timer;
  declare _help_btn: BaseButton;
  declare egg: MovieClip;
  declare _helpPage: Frame;
  declare _helpPageCloseBtn: TextButton;
  declare _helpPageBg: Scale9CornerImage;
  declare _helpWord: MovieClip;
  declare eyepic: MovieClip;
  declare _refreshTimerTxt: FilterFrameText;
  declare _panel: ScrollPanel;
  declare frame: BaseAlerFrame;

  constructor() {
    super();
    this._model = NewChickenBoxModel.instance;
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this.escEnable = true;
    this.titleText = LanguageMgr.GetTranslation("newChickenBox.newChickenTitle");
    this._newBoxBG = ComponentFactory.Instance.creatComponentByStylename("newChickenBox.newChickenBoxFrame.BG");
    this.addToContent(this._newBoxBG);
    this.countNum = ComponentFactory.Instance.creatComponentByStylename("newChickenBox.countNum");
    var _loc1_: number = this._model.canOpenCounts + 1 - this._model.countTime;
    this.countNum.setFrame(_loc1_);
    this.addToContent(this.countNum);
    this.openCardTimes = ComponentFactory.Instance.creatComponentByStylename("newChickenBox.openCardTimes");
    this.addToContent(this.openCardTimes);
    this.eyeBtn = ComponentFactory.Instance.creatComponentByStylename("newChickenBox.eyeBtn");
    this.eyeBtn.enable = false;
    this.eyeBtn.tipData = LanguageMgr.GetTranslation("newChickenBox.useEyeCost", this._model.eagleEyePrice[this._model.countEye]);
    PositionUtils.setPos(this.eyeBtn, "asset.newChickenBox.eagleEyePos");
    this.addToContent(this.eyeBtn);
    this._help_btn = ComponentFactory.Instance.creat("newChickenBox.helpPageBtn");
    this.addToContent(this._help_btn);
    this.firstEnterHelp();
    this.startBnt = ComponentFactory.Instance.creatComponentByStylename("newChickenBox.startBtn");
    if (this._model.isShowAll) {
      this.startBnt.enable = true;
    }
    else {
      this.startBnt.enable = false;
    }
    this.addToContent(this.startBnt);
    this.flushBnt = ComponentFactory.Instance.creatComponentByStylename("newChickenBox.freeFluashBnt");
    this.flushBnt.text = LanguageMgr.GetTranslation("newChickenBox.freeFlush");
    this.flushBnt.tipData = LanguageMgr.GetTranslation("newChickenBox.flushTipData");
    this.flushTip();
    this.addToContent(this.flushBnt);
    this._refreshTimerTxt = ComponentFactory.Instance.creatComponentByStylename("newChickenBox.text.adoptRefreshTimer");
    this.firestGetTime();
    this.addToContent(this._refreshTimerTxt);
    this.msgText = ComponentFactory.Instance.creatComponentByStylename("newChickenBox.TextStyle_1");
    this.addToContent(this.msgText);
    this.msgText.text = LanguageMgr.GetTranslation("newChickenBox.useMoneyMsg", this._model.openCardPrice[this._model.countTime]);
    this.newBoxView = new NewChickenBoxView();
    this.addToContent(this.newBoxView);
    this.eyepic = $as(ClassUtils.CreatInstance("asset.newChickenBox.eyePic"), MovieClip);
    this.eyepic.visible = false;
    this.eyepic.mouseChildren = false;
    this.eyepic.mouseEnabled = false;
    this.addEventListener(Event.ENTER_FRAME, $m(this, "useEyePic"));
    LayerManager.Instance.addToLayer(this.eyepic, LayerManager.GAME_TOP_LAYER);
    LaterEquipmentGoodView.isShow = false;
  }

  useEyePic(param1: Event): void {
    if (this._model.clickEagleEye) {
      this.eyepic.visible = true;
      Mouse.hide();
    }
    else {
      this.eyepic.visible = false;
      Mouse.show();
    }
    this.eyepic.x = this.mouseX;
    this.eyepic.y = this.mouseY;
  }

  flushTip(): void {
    this.timer1 = new Timer(60000, 0);
    this.timer1.addEventListener(TimerEvent.TIMER, $m(this, "updateTip"));
    this.timer1.start();
  }

  firestGetTime(): boolean {
    var _loc1_: boolean = false;
    var _loc6_: number = NaN;
    var _loc7_: number = 0;
    var _loc8_: number = 0;
    var _loc2_: Date = TimeManager.Instance.Now();
    var _loc3_: number = _loc2_.getTime();
    var _loc4_: number = this._model.lastFlushTime.getTime();
    var _loc5_: number = this._model.freeFlushTime * 60 * 1000;
    if (_loc3_ - _loc4_ > _loc5_) {
      this._refreshTimerTxt.text = LanguageMgr.GetTranslation("newChickenBox.flushTimecut", 0, 0);
      if (this.flushBnt) {
        this.flushBnt.text = LanguageMgr.GetTranslation("newChickenBox.freeFlush");
      }
      _loc1_ = true;
    }
    else {
      _loc6_ = _loc5_ - (_loc3_ - _loc4_);
      _loc7_ = int(_loc6_ / (1000 * 60 * 60));
      _loc8_ = int((_loc6_ - _loc7_ * 1000 * 60 * 60) / (1000 * 60));
      this._refreshTimerTxt.text = LanguageMgr.GetTranslation("newChickenBox.flushTimecut", _loc7_, _loc8_);
      if (this.flushBnt) {
        this.flushBnt.text = LanguageMgr.GetTranslation("newChickenBox.flushText");
      }
      _loc1_ = false;
    }
    return _loc1_;
  }

  updateTip(param1: TimerEvent): void {
    this.firestGetTime();
  }

  removeEvent(): void {
    this.removeEventListener(Event.ENTER_FRAME, $m(this, "useEyePic"));
    this.removeEventListener(MouseEvent.CLICK, $m(this, "clickFrame"));
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__confirmResponse"));
    if (this.startBnt) {
      this.startBnt.removeEventListener(MouseEvent.CLICK, $m(this, "clickStart"));
    }
    if (this.eyeBtn) {
      this.eyeBtn.removeEventListener(MouseEvent.CLICK, $m(this, "clickEye"));
    }
    if (this.flushBnt) {
      this.flushBnt.removeEventListener(MouseEvent.CLICK, $m(this, "flushItem"));
    }
    this._model.removeEventListener(NewChickenBoxEvents.CANCLICKENABLE, $m(this, "playMovie"));
    this._model.removeEventListener("mouseShapoff", $m(this, "mouseoff"));
    if (this._help_btn) {
      this._help_btn.removeEventListener(MouseEvent.CLICK, $m(this, "__help"));
    }
    if (this._helpPageCloseBtn) {
      this._helpPageCloseBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__helpPageClose"));
      this._helpPage.removeEventListener(FrameEvent.RESPONSE, $m(this, "__helpResponseHandler"));
    }
  }

  mouseoff(param1: Event): void {
    this.eyepic.visible = false;
    Mouse.show();
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__confirmResponse"));
    this.startBnt.addEventListener(MouseEvent.CLICK, $m(this, "clickStart"));
    this.eyeBtn.addEventListener(MouseEvent.CLICK, $m(this, "clickEye"));
    this.flushBnt.addEventListener(MouseEvent.CLICK, $m(this, "flushItem"));
    this._model.addEventListener(NewChickenBoxEvents.CANCLICKENABLE, $m(this, "playMovie"));
    this._model.addEventListener("mouseShapoff", $m(this, "mouseoff"));
    this._help_btn.addEventListener(MouseEvent.CLICK, $m(this, "__help"));
    this.addEventListener(MouseEvent.CLICK, $m(this, "clickFrame"));
  }

  clickFrame(param1: MouseEvent): void {
    if (this._model.clickEagleEye) {
      this.eyepic.visible = false;
      Mouse.show();
      this._model.clickEagleEye = false;
    }
  }

  firstEnterHelp(): void {
    if (this._model.firstEnterHelp) {
      this._model.firstEnterHelp = false;
      if (!this._helpPage) {
        this.createHelpPage();
      }
      StageReferance.stage.focus = this._helpPage;
      this._helpPage.visible = !!this._helpPage.visible ? Boolean(Boolean(false)) : Boolean(Boolean(true));
    }
  }

  __help(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.eyepic.visible = false;
    Mouse.show();
    this._model.clickEagleEye = false;
    param1.stopImmediatePropagation();
    if (!this._helpPage) {
      this.createHelpPage();
    }
    StageReferance.stage.focus = this._helpPage;
    this._helpPage.visible = !!this._helpPage.visible ? Boolean(Boolean(false)) : Boolean(Boolean(true));
  }

  createHelpPage(): void {
    this._helpPage = ComponentFactory.Instance.creat("newChickenBox.helpPageFrame");
    this._helpPage.escEnable = true;
    this._helpPage.titleText = LanguageMgr.GetTranslation("tank.view.emailII.ReadingView.useHelp");
    LayerManager.Instance.addToLayer(this._helpPage, LayerManager.GAME_TOP_LAYER, true);
    this._helpPageBg = ComponentFactory.Instance.creatComponentByStylename("newChickenBox.helpPageFrameBG");
    this._helpPage.addToContent(this._helpPageBg);
    this._helpPageCloseBtn = ComponentFactory.Instance.creat("newChickenBox.helpPageCloseBtn");
    this._helpPageCloseBtn.text = LanguageMgr.GetTranslation("close");
    this._helpPage.addToContent(this._helpPageCloseBtn);
    this._helpPageCloseBtn.addEventListener(MouseEvent.CLICK, $m(this, "__helpPageClose"));
    this._helpWord = ComponentFactory.Instance.creat("asset.newChickenBox.helpPageWord");
    this._panel = ComponentFactory.Instance.creatComponentByStylename("newChickenBox.ReaderScrollpanel");
    this._panel.setView(this._helpWord);
    this._panel.invalidateViewport(false);
    this._helpPage.addToContent(this._panel);
    this._helpPage.visible = false;
    this._helpPage.addEventListener(FrameEvent.RESPONSE, $m(this, "__helpResponseHandler"));
  }

  __helpPageClose(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._helpPage.visible = false;
  }

  __helpResponseHandler(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      this._helpPage.visible = false;
    }
    StageReferance.stage.focus = this;
  }

  playMovie(param1: NewChickenBoxEvents): void {
    this.eyeBtn.enable = true;
    this.__start();
  }

  clickStart(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.startBnt.enable = false;
    SocketManager.Instance.out.sendClickStartBntNewChickenBox();
  }

  flushItem(param1: MouseEvent): void {
    var _loc4_: number = 0;
    var _loc5_: Date = null;
    var _loc6_: number = NaN;
    var _loc7_: number = NaN;
    var _loc8_: number = NaN;
    var _loc9_: number = NaN;
    var _loc10_: number = 0;
    var _loc11_: number = 0;
    var _loc12_: number = 0;
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    Mouse.show();
    var _loc2_: number = this._model.flushPrice;
    var _loc3_: boolean = this.firestGetTime();
    if (!_loc3_ && PlayerManager.Instance.Self.Money < _loc2_) {
      LeavePageManager.showFillFrame();
      return;
    }
    if (this._model.AlertFlush && !_loc3_) {
      this.openAlertFrame();
    }
    else if (_loc3_) {
      this.startBnt.enable = true;
      this.eyeBtn.enable = false;
      _loc4_ = this._model.canOpenCounts + 1;
      this.countNum.setFrame(_loc4_);
      this._model.countTime = 0;
      this._model.countEye = 0;
      _loc5_ = TimeManager.Instance.Now();
      _loc6_ = _loc5_.getTime();
      _loc7_ = this._model.lastFlushTime.getTime();
      _loc8_ = this._model.freeFlushTime * 60 * 1000;
      _loc9_ = _loc8_;
      _loc10_ = int(_loc9_ / (1000 * 60 * 60));
      _loc11_ = int((_loc9_ - _loc10_ * 1000 * 60 * 60) / (1000 * 60));
      this._refreshTimerTxt.text = LanguageMgr.GetTranslation("newChickenBox.flushTimecut", _loc10_, _loc11_);
      if (this.flushBnt) {
        this.flushBnt.text = LanguageMgr.GetTranslation("newChickenBox.flushText");
      }
      this._model.canclickEnable = false;
      SocketManager.Instance.out.sendFlushNewChickenBox();
    }
    else {
      this.startBnt.enable = true;
      _loc12_ = this._model.canOpenCounts + 1;
      this.countNum.setFrame(_loc12_);
      this._model.countTime = 0;
      this._model.countEye = 0;
      this.eyeBtn.enable = false;
      this._model.canclickEnable = false;
      SocketManager.Instance.out.sendFlushNewChickenBox();
    }
  }

  openAlertFrame(): BaseAlerFrame {
    var _loc1_: string = LanguageMgr.GetTranslation("newChickenBox.useMoneyAlert", this._model.flushPrice);
    var _loc2_: TextField = new TextField();
    var _loc3_: SelectedCheckButton = ComponentFactory.Instance.creatComponentByStylename("newChickenBox.selectBnt");
    _loc3_.text = LanguageMgr.GetTranslation("newChickenBox.noAlert");
    _loc3_.addEventListener(MouseEvent.CLICK, $m(this, "noAlertEable"));
    if (this.frame) {
      ObjectUtils.disposeObject(this.frame);
    }
    this.frame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("newChickenBox.newChickenTitle"), _loc1_, LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, true, false, 2);
    this.frame.addChild(_loc3_);
    this.frame.addEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
    return this.frame;
  }

  noAlertEable(param1: MouseEvent): void {
    var _loc2_: SelectedCheckButton = $as(param1.currentTarget, SelectedCheckButton);
    if (_loc2_.selected) {
      this._model.AlertFlush = false;
    }
    else {
      this._model.AlertFlush = true;
    }
  }

  __onResponse(param1: FrameEvent): void {
    var _loc3_: number = 0;
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = $as(param1.target, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
    _loc2_.dispose();
    if (param1.responseCode == FrameEvent.ENTER_CLICK || param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      this.startBnt.enable = true;
      this.eyeBtn.enable = false;
      _loc3_ = this._model.canOpenCounts + 1;
      this.countNum.setFrame(_loc3_);
      this._model.countTime = 0;
      this._model.countEye = 0;
      this._model.canclickEnable = false;
      SocketManager.Instance.out.sendFlushNewChickenBox();
    }
  }

  clickEye(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._model.countEye >= this._model.canEagleEyeCounts) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("newChickenBox.eyeNotUseEnable"));
      return;
    }
    if (this._model.canclickEnable) {
      this.eyepic.visible = true;
      Mouse.hide();
      this._model.clickEagleEye = true;
      param1.stopImmediatePropagation();
    }
  }

  __start(): void {
    TweenLite.to(this.newBoxView, 0.5, { "alpha": 0, "scaleX": 0, "scaleY": 0, "x": 470, "y": 300, "ease": $m(Sine, "easeInOut") });
    this._timer = new Timer(500, 1);
    this._timer.start();
    this._timer.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "_timerComplete"));
  }

  showOutItem(param1: Event): void {
    TweenLite.to(this.newBoxView, 0.5, { "alpha": 1, "scaleX": 1, "scaleY": 1, "x": 0, "y": 0, "ease": $m(Sine, "easeInOut") });
    var _loc2_: MovieClip = $as(param1.currentTarget, MovieClip);
    _loc2_.removeEventListener("showItems", $m(this, "showOutItem"));
    this.removeChild(_loc2_);
    _loc2_ = null;
  }

  _timerComplete(param1: TimerEvent): void {
    this.egg = $as(ClassUtils.CreatInstance("asset.newChickenBox.dan"), MovieClip);
    this.egg.addEventListener("showItems", $m(this, "showOutItem"));
    PositionUtils.setPos(this.egg, "newChickenBox.eggPos");
    this.addChild(this.egg);
    this.egg.mouseEnabled = false;
    this.egg.mouseChildren = false;
    var _loc2_: number = 0;
    while (_loc2_ < this._model.itemList.length) {
      this._model.itemList[_loc2_].setBg(3);
      _loc2_++;
    }
    this._timer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "_timerComplete"));
    this._timer = null;
    this.msgText.text = LanguageMgr.GetTranslation("newChickenBox.useMoneyMsg", this._model.openCardPrice[this._model.countTime]);
  }

  __confirmResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__confirmResponse"));
    switch (param1.responseCode) {
      case FrameEvent.CLOSE_CLICK:
        this.dispose();
        NewChickenBoxManager.instance.firstEnter = true;
        this._model.countTime = 0;
        this._model.countTime = 0;
        if (this.eyepic) {
          this.eyepic.visible = false;
        }
        Mouse.show();
        this._model.clickEagleEye = false;
        break;
      case FrameEvent.ESC_CLICK:
        this.dispose();
        NewChickenBoxManager.instance.firstEnter = true;
        this._model.countTime = 0;
        this._model.countTime = 0;
        if (this.eyepic) {
          this.eyepic.visible = false;
        }
        Mouse.show();
        this._model.clickEagleEye = false;
    }
  }

  helpPageDispose(): void {
    if (this._helpPage) {
      if (this._helpPageCloseBtn) {
        ObjectUtils.disposeObject(this._helpPageCloseBtn);
      }
      this._helpPageCloseBtn = null;
      if (this._helpPageBg) {
        ObjectUtils.disposeObject(this._helpPageBg);
      }
      this._helpPageBg = null;
      if (this._helpWord) {
        ObjectUtils.disposeObject(this._helpWord);
      }
      this._helpWord = null;
      this._helpPage.dispose();
      if (this._helpPage && this._helpPage.parent) {
        this._helpPage.parent.removeChild(this._helpPage);
      }
      this._helpPage = null;
    }
  }

  dispose(): void {
    this.removeEvent();
    TweenLite.killTweensOf(this.newBoxView);
    if (this.egg) {
      this.egg.removeEventListener("showItems", $m(this, "showOutItem"));
      if (this.egg.parent) {
        this.removeChild(this.egg);
      }
      this.egg = null;
    }
    if (this._newBoxBG) {
      ObjectUtils.disposeObject(this._newBoxBG);
    }
    this._newBoxBG = null;
    if (this.countNum) {
      ObjectUtils.disposeObject(this.countNum);
    }
    this.countNum = null;
    if (this.flushBnt) {
      ObjectUtils.disposeObject(this.flushBnt);
    }
    this.flushBnt = null;
    if (this._help_btn) {
      ObjectUtils.disposeObject(this._help_btn);
    }
    this._help_btn = null;
    if (this.openCardTimes) {
      ObjectUtils.disposeObject(this.openCardTimes);
    }
    this.openCardTimes = null;
    if (this._newBoxBG) {
      ObjectUtils.disposeObject(this._newBoxBG);
    }
    this._newBoxBG = null;
    if (this.startBnt) {
      ObjectUtils.disposeObject(this.startBnt);
    }
    this.startBnt = null;
    if (this.msgText) {
      ObjectUtils.disposeObject(this.msgText);
    }
    this.msgText = null;
    if (this.newBoxView) {
      this.newBoxView.dispose();
    }
    this.newBoxView = null;
    if (this.frame) {
      this.frame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
      this.frame.dispose();
    }
    this.helpPageDispose();
    if (this.eyepic) {
      ObjectUtils.disposeObject(this.eyepic);
      this.eyepic = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
    LaterEquipmentGoodView.isShow = true;
    super.dispose();
  }

}
$class(NewChickenBoxFrame, "newChickenBox.view.NewChickenBoxFrame", {
  implements: [Disposeable],
  fields(this: NewChickenBoxFrame) {
    this._model ??= null;
    this.tipSprite ??= null;
    this._newBoxBG ??= null;
    this.countNum ??= null;
    this.openCardTimes ??= null;
    this.eyeBtn ??= null;
    this.startBnt ??= null;
    this.flushBnt ??= null;
    this.msgText ??= null;
    this.newBoxView ??= null;
    this._timer ??= null;
    this.timer1 ??= null;
    this.timer2 ??= null;
    this._help_btn ??= null;
    this.egg ??= null;
    this._helpPage ??= null;
    this._helpPageCloseBtn ??= null;
    this._helpPageBg ??= null;
    this._helpWord ??= null;
    this.eyepic ??= null;
    this._refreshTimerTxt ??= null;
    this._panel ??= null;
    this.frame ??= null;
  },
  describe: "v:countNum:com.pickgliss.ui.image::ScaleFrameImage;v:eyeBtn:com.pickgliss.ui.controls::BaseButton;v:startBnt:com.pickgliss.ui.controls::BaseButton;v:flushBnt:com.pickgliss.ui.controls::TextButton;v:msgText:com.pickgliss.ui.text::FilterFrameText;v:newBoxView:newChickenBox.view::NewChickenBoxView;v:frame:com.pickgliss.ui.controls.alert::BaseAlerFrame",
});
