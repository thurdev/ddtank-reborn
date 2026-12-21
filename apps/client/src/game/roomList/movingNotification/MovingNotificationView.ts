// Gerado de `roomList/movingNotification/MovingNotificationView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, uint } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Timer } from "@ddt/flash/utils/Timer";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { Event } from "@ddt/flash/events/Event";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Shape } from "@ddt/flash/display/Shape";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { TextFormat } from "@ddt/flash/text/TextFormat";

export class MovingNotificationView extends Sprite {
  declare _list: any[];
  declare _mask: Shape;
  declare _currentIndex: number;
  declare _currentMovingFFT: FilterFrameText;
  declare _textFields: FilterFrameText[];
  declare _keyWordTF: TextFormat;
  declare _timer: Timer;
  declare i: number;

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    this._currentIndex = 0;
    this._timer = new Timer(15000);
    this.scrollRect = ComponentFactory.Instance.creatCustomObject("roomList.MovingNotification.DisplayRect");
    this._keyWordTF = ComponentFactory.Instance.model.getSet("roomList.MovingNotificationKeyWordTF");
  }

  get list(): any[] {
    return this._list;
  }

  set list(param1: any[]) {
    if (param1 && this._list != param1) {
      this._list = param1;
      this.updateTextFields();
      this.updateCurrentTTF();
    }
    if (this._list) {
      this._timer.addEventListener(TimerEvent.TIMER, $m(this, "stopEnterFrame"));
      this.addEventListener(Event.ENTER_FRAME, $m(this, "moveFFT"));
    }
  }

  stopEnterFrame(param1: TimerEvent): void {
    this._timer.stop();
    this.addEventListener(Event.ENTER_FRAME, $m(this, "moveFFT"));
  }

  clearTextFields(): void {
    var _loc1_: FilterFrameText = this._textFields.shift();
    while (_loc1_ != null) {
      ObjectUtils.disposeObject(_loc1_);
      _loc1_ = this._textFields.shift();
    }
  }

  updateTextFields(): void {
    var _loc2_: FilterFrameText = null;
    var _loc3_: string = null;
    var _loc4_: number[] = null;
    var _loc5_: number[] = null;
    this.clearTextFields();
    var _loc1_: number = 0;
    while (_loc1_ < this._list.length) {
      _loc2_ = ComponentFactory.Instance.creatComponentByStylename("roomList.MovingNotificationText");
      _loc3_ = this._list[_loc1_];
      _loc4_ = [];
      _loc5_ = [];
      while (_loc3_.indexOf("{") > -1) {
        _loc4_.push(_loc3_.indexOf("{"));
        _loc5_.push(_loc3_.indexOf("}"));
        _loc3_ = _loc3_.replace("{", "");
        _loc3_ = _loc3_.replace("}", "");
      }
      _loc2_.text = _loc3_;
      while (_loc4_.length > 0) {
        _loc2_.setTextFormat(this._keyWordTF, _loc4_.shift(), _loc5_.shift() - 1);
      }
      this._textFields.push(_loc2_);
      if (!this.contains(_loc2_)) {
        this.addChildAt(_loc2_, 0);
      }
      _loc1_++;
    }
  }

  updateCurrentTTF(): void {
    if (this.i > this._list.length - 1) {
      this.i = 1;
    }
    this._currentIndex = uint(this.i - 1);
    this._currentMovingFFT = this._textFields[this._currentIndex];
    ++this.i;
  }

  moveFFT(param1: Event): void {
    if (this._currentMovingFFT) {
      this._currentMovingFFT.y -= 1;
      if (this._currentMovingFFT.y == -1) {
        this._timer.start();
        this.removeEventListener(Event.ENTER_FRAME, $m(this, "moveFFT"));
      }
      if (this._currentMovingFFT.y < -(this._currentMovingFFT.textHeight + 2)) {
        this._currentMovingFFT.y = 22;
        this.updateCurrentTTF();
      }
    }
  }

  dispose(): void {
    this.removeEventListener(Event.ENTER_FRAME, $m(this, "moveFFT"));
    this._timer.stop();
    this.clearTextFields();
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(MovingNotificationView, "roomList.movingNotification.MovingNotificationView", {
  fields(this: MovingNotificationView) {
    this._list ??= null;
    this._mask ??= null;
    this._currentIndex ??= 0;
    this._currentMovingFFT ??= null;
    this._textFields ??= null;
    this._keyWordTF ??= null;
    this._timer ??= null;
    this.i = 1;
    this._textFields = [];
  },
  describe: "a:list:Array:readwrite",
});
