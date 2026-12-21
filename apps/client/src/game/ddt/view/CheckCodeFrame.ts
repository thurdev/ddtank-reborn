// Gerado de `ddt/view/CheckCodeFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, int, uint } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { Timer } from "@ddt/flash/utils/Timer";
import { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { TextFieldType } from "@ddt/flash/text/TextFieldType";
import { LanguageMgr } from "../manager/LanguageMgr";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { getTimer } from "@ddt/flash/utils/functions";
import { SoundManager } from "../manager/SoundManager";
import { Event } from "@ddt/flash/events/Event";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { FilterWordManager } from "../utils/FilterWordManager";
import { StateManager } from "../manager/StateManager";
import { StateType } from "../states/StateType";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { SocketManager } from "../manager/SocketManager";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { Scale9CornerImage } from "../../com/pickgliss/ui/image/Scale9CornerImage";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { CheckCodeData } from "../data/CheckCodeData";

export class CheckCodeFrame extends BaseAlerFrame {
  declare BACK_GOUND_GAPE: number;
  declare _time: number;
  declare _bgI: Bitmap;
  declare _bgII: Scale9CornerImage;
  declare _isShowed: boolean;
  declare _inputArr: any[];
  declare _input: string;
  declare _countDownTxt: FilterFrameText;
  declare _secondTxt: FilterFrameText;
  declare coutTimer: Timer;
  declare coutTimer_1: Timer;
  declare checkCount: number;
  declare _alertInfo: AlertInfo;
  declare okBtn: BaseButton;
  declare clearBtn: BaseButton;
  declare _numberArr: any[];
  declare _numViewArr: any[];
  declare _NOBtnIsOver: boolean;
  declare _cheatTime: number;
  declare speed: number;
  declare currentPic: Bitmap;
  declare _showTimer: Timer;
  declare count: number;

  static _instance: CheckCodeFrame = null;

  constructor() {
    var _loc2_: number = 0;
    var _loc3_: FilterFrameText = null;
    var _loc4_: BaseButton = null;
    var _loc6_: Bitmap = null;
    var _loc7_: any = null;
    var _loc8_: Sprite = null;
    _loc2_ = 0;
    _loc3_ = null;
    _loc4_ = null;
    var _loc5_: ScaleFrameImage = null;
    _loc6_ = null;
    _loc7_ = null;
    _loc8_ = null;
    super();
    this._bgI = ComponentFactory.Instance.creatBitmap("asset.core.checkCodeBgAsset");
    this.addToContent(this._bgI);
    this._bgII = ComponentFactory.Instance.creatComponentByStylename("store.checkCodeScale9BG");
    this.addToContent(this._bgII);
    this._inputArr = new Array();
    var _loc1_: number = 0;
    while (_loc1_ < 4) {
      _loc3_ = ComponentFactory.Instance.creatComponentByStylename("core.checkCodeInputTxt");
      _loc3_.type = TextFieldType.DYNAMIC;
      _loc3_.text = "*";
      _loc3_.x += _loc1_ * 39;
      this._inputArr.push(_loc3_);
      _loc3_.visible = false;
      this.addToContent(_loc3_);
      _loc1_++;
    }
    this.cancelButtonStyle = "core.simplebt";
    this.submitButtonStyle = "core.simplebt";
    this._alertInfo = new AlertInfo(LanguageMgr.GetTranslation("tank.view.enthrallCheckFrame.checkCode"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("clear"));
    this._alertInfo.moveEnable = false;
    this.info = this._alertInfo;
    this.escEnable = true;
    this.okBtn = this._submitButton;
    this.okBtn.addEventListener(MouseEvent.CLICK, $m(this, "__okBtnClick"));
    this.okBtn.enable = false;
    this.clearBtn = this._cancelButton;
    this.clearBtn.addEventListener(MouseEvent.CLICK, $m(this, "__clearBtnClick"));
    this.clearBtn.enable = false;
    this._countDownTxt = ComponentFactory.Instance.creatComponentByStylename("core.checkCodeCountDownTxt");
    this._countDownTxt.x += 15;
    this.addToContent(this._countDownTxt);
    this._secondTxt = ComponentFactory.Instance.creatComponentByStylename("core.checkCodeSecTxt");
    this._secondTxt.x += 15;
    this.addToContent(this._secondTxt);
    this._secondTxt.text = LanguageMgr.GetTranslation("FPSView.as.InviteAlertPanel.second");
    this._numberArr = new Array();
    this._numViewArr = new Array();
    _loc2_ = _loc2_;
    while (_loc2_ < 10) {
      _loc4_ = ComponentFactory.Instance.creatComponentByStylename("core.checkCodeNOBtn");
      _loc5_ = ComponentFactory.Instance.creatComponentByStylename("core.checkCodeNOBtnBg");
      _loc4_.backgound = _loc5_;
      _loc6_ = ComponentFactory.Instance.creatBitmap("asset.core.checkCodeNO" + String(_loc2_) + "Asset");
      _loc6_.x = (_loc4_.width - _loc6_.width) / 2;
      _loc6_.y = (_loc4_.height - _loc6_.height) / 2;
      _loc4_.addChild(_loc6_);
      _loc7_ = new Object();
      _loc8_ = new Sprite();
      _loc4_.x = -_loc4_.width / 2;
      _loc4_.y = -_loc4_.height / 2;
      _loc8_.addChild(_loc4_);
      _loc7_.view = _loc8_;
      _loc7_.NOView = _loc6_;
      _loc7_.id = _loc2_;
      _loc7_.angle = _loc2_ * 0.628;
      _loc7_.axisZ = 100;
      this._numberArr.push(_loc7_);
      this._numViewArr.push(_loc8_);
      this.addToContent(_loc8_);
      _loc8_.addEventListener(MouseEvent.CLICK, $m(this, "clicknumSp"));
      _loc8_.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "overnumSp"));
      _loc8_.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "outnumSp"));
      _loc2_++;
    }
    this.setnumViewCoord();
  }

  static get Instance(): CheckCodeFrame {
    if (CheckCodeFrame._instance == null) {
      CheckCodeFrame._instance = ComponentFactory.Instance.creatCustomObject("core.checkCodeFrame");
    }
    return CheckCodeFrame._instance;
  }

  get time(): number {
    return this._time;
  }

  set time(param1: number) {
    param1 |= 0;
    this._time = param1;
  }

  clicknumSp(param1: MouseEvent): void {
    if (this._cheatTime == 0) {
      this._cheatTime = uint(getTimer());
    }
    SoundManager.instance.play("008");
    if (this._input.length >= 4) {
      return;
    }
    this._input += String(this._numViewArr.indexOf(param1.currentTarget));
    this.textChange();
  }

  overnumSp(param1: MouseEvent): void {
    this._NOBtnIsOver = true;
  }

  outnumSp(param1: MouseEvent): void {
    this._NOBtnIsOver = false;
  }

  setnumViewCoord(): void {
  }

  math_z(param1: any): void {
  }

  inFrameStart(param1: Event): void {
    var _loc2_: number = int(Math.abs(Math.sqrt((this.mouseX - 356) * (this.mouseX - 356) + (this.mouseY - 166) * (this.mouseY - 166)) - 100));
    if (_loc2_ <= 100) {
      this.speed = _loc2_ / 200;
    }
    if (_loc2_ > 100) {
      this.speed = 0.5;
    }
    if (this._NOBtnIsOver == true) {
      this.speed = 0.02;
    }
    var _loc3_: number = 0;
    while (_loc3_ < this._numberArr.length) {
      this._numberArr[_loc3_].NOView.visible = true;
      if (this._NOBtnIsOver) {
        this._numberArr[_loc3_].NOView.visible = false;
      }
      this._numberArr[_loc3_].angle += this.speed * 0.1;
      this._numberArr[_loc3_].view.y = this._numberArr[_loc3_].axisZ * Math.cos(this._numberArr[_loc3_].angle) + 166;
      this._numberArr[_loc3_].view.x = this._numberArr[_loc3_].axisZ * Math.sin(this._numberArr[_loc3_].angle) + 356;
      _loc3_++;
    }
  }

  set data(param1: CheckCodeData) {
    if (this.currentPic && this.currentPic.parent) {
      this.removeChild(this.currentPic);
      this.currentPic.bitmapData.dispose();
      this.currentPic = null;
    }
    this.currentPic = param1.pic;
    this.currentPic.width = 170 - 2 * this.BACK_GOUND_GAPE;
    this.currentPic.height = 75 - 2 * this.BACK_GOUND_GAPE;
    this.currentPic.x = 30 + Math.random() * 2 * this.BACK_GOUND_GAPE;
    this.currentPic.y = 75 + Math.random() * 2 * this.BACK_GOUND_GAPE;
    this.addChild(this.currentPic);
  }

  __onTimeComplete(param1: TimerEvent): void {
    this._input = "";
    this.coutTimer.stop();
    this.coutTimer.reset();
    this.sendSelected();
  }

  __onTimeComplete_1(param1: TimerEvent): void {
    this._countDownTxt.text = (int(this._countDownTxt.text) - 1).toString();
  }

  textChange(): void {
    this.okBtn.enable = this.isValidText();
    this.clearBtn.enable = this.haveValidText();
    var _loc1_: number = 0;
    while (_loc1_ < this._inputArr.length) {
      this._inputArr[_loc1_].visible = false;
      if (_loc1_ < this._input.length) {
        this._inputArr[_loc1_].visible = true;
      }
      _loc1_++;
    }
  }

  haveValidText(): boolean {
    if (this._input.length == 0) {
      return false;
    }
    return true;
  }

  isValidText(): boolean {
    if (FilterWordManager.IsNullorEmpty(this._input)) {
      return false;
    }
    if (this._input.length != 4) {
      return false;
    }
    return true;
  }

  set tip(param1: string) {
  }

  show(): void {
    this.count = this.time;
    this._countDownTxt.text = (this.time - 1).toString();
    if (this.coutTimer) {
      this.coutTimer.stop();
      this.coutTimer.removeEventListener(TimerEvent.TIMER, $m(this, "__onTimeComplete"));
    }
    if (this.coutTimer_1) {
      this.coutTimer_1.stop();
      this.coutTimer_1.removeEventListener(TimerEvent.TIMER, $m(this, "__onTimeComplete"));
    }
    this.coutTimer = new Timer(this.time * 1000, 1);
    this.coutTimer_1 = new Timer(1000, this.time);
    if (StateManager.currentStateType == StateType.FIGHTING) {
      this._showTimer.addEventListener(TimerEvent.TIMER, $m(this, "__show"));
      this._showTimer.start();
    }
    else {
      this.popup();
    }
  }

  __show(param1: TimerEvent): void {
    if (StateManager.currentStateType != StateType.FIGHTING) {
      this._showTimer.removeEventListener(TimerEvent.TIMER, $m(this, "__show"));
      this._showTimer.stop();
      this.popup();
    }
  }

  popup(): void {
    SoundManager.instance.play("057");
    this.isShowed = true;
    this.x = 220 + (Math.random() * 150 - 75);
    this.y = 110 + (Math.random() * 200 - 100);
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_TOP_LAYER, false, LayerManager.BLCAK_BLOCKGOUND);
    this._input = "";
    this.restartTimer();
  }

  close(): void {
    if (this.coutTimer) {
      this.coutTimer.stop();
      this.coutTimer.removeEventListener(TimerEvent.TIMER, $m(this, "__onTimeComplete"));
    }
    if (this.coutTimer_1) {
      this.coutTimer_1.stop();
      this.coutTimer_1.removeEventListener(TimerEvent.TIMER, $m(this, "__onTimeComplete"));
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
    this.checkCount = 0;
    this._input = "";
    this.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__resposeHandler"));
    this.removeEventListener(Event.ENTER_FRAME, $m(this, "inFrameStart"));
    this.dispatchEvent(new Event(Event.CLOSE));
    this.textChange();
  }

  __onAddToStage(param1: Event): void {
    this.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__resposeHandler"));
  }

  __okBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (getTimer() - this._cheatTime <= 500) {
      this._input = "";
      SocketManager.Instance.out.sendCheckCode("cheat");
      return;
    }
    if (this.isValidText()) {
      this.sendSelected();
    }
  }

  __clearBtnClick(param1: MouseEvent): void {
    if (this.haveValidText()) {
      SoundManager.instance.play("008");
      this._input = "";
      this.textChange();
    }
  }

  __resposeHandler(param1: KeyboardEvent): void {
    if (param1.keyCode == Keyboard.ENTER) {
      this.__okBtnClick(null);
    }
  }

  sendSelected(): void {
    this.coutTimer.removeEventListener(TimerEvent.TIMER, $m(this, "__onTimeComplete"));
    if (!FilterWordManager.IsNullorEmpty(this._input)) {
      SocketManager.Instance.out.sendCheckCode(this._input);
    }
    else {
      SocketManager.Instance.out.sendCheckCode("");
      this.restartTimer();
    }
    this._input = "";
    ++this.checkCount;
    if (this.checkCount == 10) {
      this.checkCount = 0;
      this.coutTimer.removeEventListener(TimerEvent.TIMER, $m(this, "__onTimeComplete"));
      this.close();
    }
  }

  restartTimer(): void {
    this._cheatTime = 0;
    this.coutTimer.stop();
    this.coutTimer.reset();
    this.coutTimer.addEventListener(TimerEvent.TIMER, $m(this, "__onTimeComplete"));
    this.coutTimer.start();
    this.coutTimer_1.stop();
    this.coutTimer_1.reset();
    this.coutTimer_1.addEventListener(TimerEvent.TIMER, $m(this, "__onTimeComplete_1"));
    this.coutTimer_1.start();
    this._countDownTxt.text = (this.count - 1).toString();
    this.okBtn.enable = false;
    this.clearBtn.enable = false;
    this.removeEventListener(Event.ENTER_FRAME, $m(this, "inFrameStart"));
    this.addEventListener(Event.ENTER_FRAME, $m(this, "inFrameStart"));
    this.textChange();
  }

  get isShowed(): boolean {
    return this._isShowed;
  }

  set isShowed(param1: boolean) {
    this._isShowed = param1;
  }

}
$class(CheckCodeFrame, "ddt.view.CheckCodeFrame", {
  fields(this: CheckCodeFrame) {
    this.BACK_GOUND_GAPE = 3;
    this._time ??= 0;
    this._bgI ??= null;
    this._bgII ??= null;
    this._isShowed = true;
    this._inputArr ??= null;
    this._input ??= null;
    this._countDownTxt ??= null;
    this._secondTxt ??= null;
    this.coutTimer ??= null;
    this.coutTimer_1 ??= null;
    this.checkCount = 0;
    this._alertInfo ??= null;
    this.okBtn ??= null;
    this.clearBtn ??= null;
    this._numberArr ??= null;
    this._numViewArr ??= null;
    this._NOBtnIsOver = false;
    this._cheatTime = 0;
    this.speed = 10;
    this.currentPic ??= null;
    this._showTimer ??= null;
    this.count ??= 0;
    this._showTimer = new Timer(1000);
  },
  describe: "a:time:int:readwrite;a:data:ddt.data::CheckCodeData:writeonly;a:tip:String:writeonly;a:isShowed:Boolean:readwrite",
});
