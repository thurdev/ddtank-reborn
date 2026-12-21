// Gerado de `ddt/utils/Helpers.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $each, $init, $keys, $m, $statics, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { InteractiveObject } from "@ddt/flash/display/InteractiveObject";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Event } from "@ddt/flash/events/Event";
import { ColorMatrixFilter } from "@ddt/flash/filters/ColorMatrixFilter";
import type { Stage } from "@ddt/flash/display/Stage";
import type { TextField } from "@ddt/flash/text/TextField";
import type { TextFormat } from "@ddt/flash/text/TextFormat";
import type { DisplayObjectContainer } from "@ddt/flash/display/DisplayObjectContainer";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class Helpers {
  static _stage: Stage = null;
  static readonly STAGE_UP_EVENT: string = "STAGE_UP_EVENT";
  static readonly MOUSE_DOWN_AND_DRAGING_EVENT: string = "MOUSE_DOWN_AND_DRAGING_EVENT";
  declare static enterFrameDispatcher: Sprite;
  static readonly encode_arr: any[] = [["%", "%01"], ["]", "%02"], ["\\[", "%03"]];
  static readonly decode_arr: any[] = [["%", "%01"], ["]", "%02"], ["[", "%03"]];

  constructor() {
    $init(this);
  }

  static setTextfieldFormat(param1: TextField, param2: any, param3: boolean = false): void {
    var _loc5_: any = null;
    var _loc4_: TextFormat = param1.getTextFormat();
    for (_loc5_ of $keys(param2)) {
      $dset(_loc4_, _loc5_, param2[_loc5_] || _loc4_[_loc5_]);
    }
    if (param3) {
      param1.setTextFormat(_loc4_);
    }
    param1.defaultTextFormat = _loc4_;
  }

  static hidePosMc(param1: DisplayObjectContainer): void {
    var _loc3_: DisplayObject = null;
    var _loc2_: RegExp = /_pos$/;
    var _loc4_: number = 0;
    while (_loc4_ < param1.numChildren) {
      _loc3_ = param1.getChildAt(_loc4_);
      if (_loc2_.test(_loc3_.name)) {
        _loc3_.visible = false;
      }
      _loc4_++;
    }
  }

  static registExtendMouseEvent(param1: InteractiveObject): void {
    param1.addEventListener(MouseEvent.MOUSE_DOWN, $m(Helpers, "__dobjDown"));
  }

  static __dobjDown(param1: MouseEvent): void {
    var dobj: InteractiveObject = null;
    var fun_up: Function = null;
    var fun_move: Function = null;
    dobj = null;
    fun_up = null;
    fun_move = null;
    var e: MouseEvent = param1;
    dobj = $as(e.currentTarget, InteractiveObject);
    fun_up = (param1: MouseEvent): void => {
      dobj.dispatchEvent(new Event(Helpers.STAGE_UP_EVENT));
      dobj.stage.removeEventListener(MouseEvent.MOUSE_UP, fun_up);
      dobj.stage.removeEventListener(MouseEvent.MOUSE_MOVE, fun_move);
    };
    fun_move = (param1: MouseEvent): void => {
      dobj.dispatchEvent(new Event(Helpers.MOUSE_DOWN_AND_DRAGING_EVENT));
    };
    dobj.stage.addEventListener(MouseEvent.MOUSE_UP, fun_up);
    dobj.stage.addEventListener(MouseEvent.MOUSE_MOVE, fun_move);
  }

  static delayCall(param1: Function, param2: number = 1): void {
    param2 |= 0;
    var fun_new: Function = null;
    fun_new = null;
    var fun: Function = param1;
    var delay_frame: number = param2;
    fun_new = (param1: Event): void => {
      if (--delay_frame <= 0) {
        fun();
        Helpers.enterFrameDispatcher.removeEventListener(Event.ENTER_FRAME, fun_new);
      }
    };
    Helpers.enterFrameDispatcher.addEventListener(Event.ENTER_FRAME, fun_new);
  }

  static copyProperty(param1: any, param2: any, param3: any[] = null): void {
    var _loc4_: string = null;
    for (_loc4_ of $each(param3)) {
      $dset(param2, _loc4_, param1[_loc4_]);
    }
  }

  static enCodeString(param1: string): string {
    var _loc2_: number = 0;
    _loc2_ = 0;
    while (_loc2_ < Helpers.encode_arr.length) {
      param1 = param1.replace(new RegExp(Helpers.encode_arr[_loc2_][0], "g"), Helpers.encode_arr[_loc2_][1]);
      _loc2_++;
    }
    return param1;
  }

  static deCodeString(param1: string): string {
    var _loc2_: number = 0;
    _loc2_ = Helpers.decode_arr.length - 1;
    while (_loc2_ >= 0) {
      param1 = param1.replace(new RegExp(Helpers.decode_arr[_loc2_][1], "g"), Helpers.decode_arr[_loc2_][0]);
      _loc2_--;
    }
    return param1;
  }

  static setup(param1: Stage): void {
    Helpers._stage = param1;
  }

  static randomPick(param1: any[]): any {
    var _loc2_: number = param1.length;
    var _loc3_: number = int(Math.floor(_loc2_ * Math.random()));
    return param1[_loc3_];
  }

  static colorful(param1: DisplayObject): void {
    param1.filters = [];
  }

  static grey(param1: DisplayObject): void {
    var _loc2_: any[] = [];
    _loc2_ = _loc2_.concat([0.3086, 0.6094, 0.082, 0, 0]);
    _loc2_ = _loc2_.concat([0.3086, 0.6094, 0.082, 0, 0]);
    _loc2_ = _loc2_.concat([0.3086, 0.6094, 0.082, 0, 0]);
    _loc2_ = _loc2_.concat([0, 0, 0, 1, 0]);
    var _loc3_: ColorMatrixFilter = new ColorMatrixFilter(_loc2_);
    var _loc4_: any[] = [];
    _loc4_.push(_loc3_);
    param1.filters = _loc4_;
  }

  static spaceString(param1: number, param2: number = 8): string {
    param1 = +param1; param2 = +param2;
    var _loc3_: string = "";
    var _loc4_: number = int(param1 / param2);
    var _loc5_: number = 0;
    while (_loc5_ < _loc4_) {
      _loc3_ += " ";
      _loc5_++;
    }
    return _loc3_;
  }

}
$class(Helpers, "ddt.utils.Helpers");
$statics(Helpers, ["enterFrameDispatcher"], () => {
  Helpers.enterFrameDispatcher = new Sprite();
});
