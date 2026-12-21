// Gerado de `ddt/manager/DragManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Sprite } from "@ddt/flash/display/Sprite";
import { DragEffect } from "../../bagAndInfo/cell/DragEffect";
import { InGameCursor } from "./InGameCursor";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Event } from "@ddt/flash/events/Event";
import { IAcceptDrag } from "../interfaces/IAcceptDrag";
import { Point } from "@ddt/flash/geom/Point";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { IDragable } from "../interfaces/IDragable";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { Stage } from "@ddt/flash/display/Stage";

export class DragManager extends EventDispatcher {
  static readonly DRAG_IN_RANGE_TOP: string = "dragInRangeTop";
  static readonly DRAG_IN_RANGE_BUTTOM: string = "dragOutRangeButtom";
  static readonly DRAG_IN_HOT: string = "dragInHot";
  static _isDraging: boolean = false;
  static _proxy: Sprite = null;
  static _dragEffect: DragEffect = null;
  static _source: IDragable = null;
  static _throughAll: boolean = false;
  static _wheelFun: Function = null;
  static _passSelf: boolean = false;
  static _isUpDrag: boolean = false;
  static _changCardStateFun: Function = null;
  static _responseRectangle: DisplayObject = null;
  static _responseRange: number = 0;
  static _isContinue: boolean = false;

  constructor() {
    super();
    $init(this);
  }

  static get proxy(): Sprite {
    return DragManager._proxy;
  }

  static get isDraging(): boolean {
    return DragManager._isDraging;
  }

  static startDrag(param1: IDragable, param2: any, param3: DisplayObject, param4: number, param5: number, param6: string = "none", param7: boolean = true, param8: boolean = false, param9: boolean = false, param10: boolean = false, param11: boolean = false, param12: DisplayObject = null, param13: number = 0, param14: boolean = false): boolean {
    param4 |= 0; param5 |= 0; param13 |= 0;
    if (!DragManager._isDraging && param3) {
      DragManager._responseRectangle = param12;
      DragManager._responseRange = param13;
      DragManager._isContinue = param14;
      DragManager._passSelf = param10;
      DragManager._isUpDrag = param11;
      DragManager._isDraging = true;
      DragManager._proxy = new Sprite();
      param3.x = -param3.width / 2;
      param3.y = -param3.height / 2;
      DragManager._proxy.addChild(param3);
      InGameCursor.hide();
      DragManager._proxy.x = param4;
      DragManager._proxy.y = param5;
      DragManager._proxy.mouseEnabled = param7;
      DragManager._proxy.mouseChildren = false;
      DragManager._proxy.startDrag();
      DragManager._throughAll = param9;
      DragManager._dragEffect = new DragEffect(param1.getSource(), param2, param6);
      DragManager._source = param1;
      LayerManager.Instance.addToLayer(DragManager._proxy, LayerManager.STAGE_DYANMIC_LAYER);
      if (param7) {
        DragManager._proxy.addEventListener(MouseEvent.CLICK, $m(DragManager, "__stopDrag"));
        DragManager._proxy.addEventListener(MouseEvent.MOUSE_UP, $m(DragManager, "__upDrag"));
        DragManager._proxy.addEventListener(MouseEvent.MOUSE_WHEEL, $m(DragManager, "__dispatchWheel"));
      }
      else {
        if (!param8) {
          DragManager._proxy.stage.addEventListener(MouseEvent.MOUSE_DOWN, $m(DragManager, "__stageMouseDown"), true);
        }
        DragManager._proxy.stage.addEventListener(MouseEvent.CLICK, $m(DragManager, "__stopDrag"), true);
        DragManager._proxy.stage.addEventListener(MouseEvent.MOUSE_UP, $m(DragManager, "__upDrag"), true);
        DragManager._proxy.parent.mouseEnabled = false;
      }
      if (DragManager._responseRectangle != null && DragManager._responseRange != 0) {
        DragManager._proxy.addEventListener(Event.ENTER_FRAME, $m(DragManager, "__checkResponse"));
      }
      DragManager._proxy.addEventListener(Event.REMOVED_FROM_STAGE, $m(DragManager, "__removeFromStage"));
      return true;
    }
    return false;
  }

  static __checkResponse(param1: Event): void {
    var _loc2_: boolean = DragManager._proxy.stage.mouseY > DragManager._responseRectangle.y && DragManager._proxy.stage.mouseY < DragManager._responseRectangle.y + DragManager._responseRange;
    var _loc3_: boolean = DragManager._proxy.stage.mouseY > DragManager._responseRectangle.y + DragManager._responseRectangle.height - DragManager._responseRange && DragManager._proxy.stage.mouseY < DragManager._responseRectangle.y + DragManager._responseRectangle.height;
    var _loc4_: boolean = DragManager._proxy.stage.mouseX > DragManager._responseRectangle.x && DragManager._proxy.stage.mouseX < DragManager._responseRectangle.x + DragManager._responseRectangle.width;
    if (_loc2_ && _loc4_) {
      DragManager._responseRectangle.dispatchEvent(new Event(DragManager.DRAG_IN_RANGE_TOP));
    }
    else if (_loc3_ && _loc4_) {
      DragManager._responseRectangle.dispatchEvent(new Event(DragManager.DRAG_IN_RANGE_BUTTOM));
    }
  }

  static ListenWheelEvent(param1: Function): void {
    DragManager._wheelFun = param1;
  }

  static removeListenWheelEvent(): void {
    DragManager._wheelFun = null;
    DragManager._changCardStateFun = null;
  }

  static __dispatchWheel(param1: MouseEvent): void {
    if (DragManager._passSelf && DragManager._wheelFun != null) {
      DragManager._wheelFun(param1);
    }
  }

  static changeCardState(param1: Function): void {
    DragManager._changCardStateFun = param1;
  }

  static __stageMouseDown(param1: Event): void {
    param1.stopImmediatePropagation();
    DragManager._proxy.stage.removeEventListener(MouseEvent.MOUSE_DOWN, $m(DragManager, "__stageMouseDown"), true);
  }

  static __removeFromStage(param1: Event): void {
    DragManager._proxy.removeEventListener(MouseEvent.CLICK, $m(DragManager, "__stopDrag"));
    DragManager._proxy.removeEventListener(MouseEvent.MOUSE_UP, $m(DragManager, "__upDrag"));
    DragManager._proxy.removeEventListener(Event.REMOVED_FROM_STAGE, $m(DragManager, "__removeFromStage"));
    DragManager._proxy.stage.removeEventListener(MouseEvent.MOUSE_DOWN, $m(DragManager, "__stageMouseDown"), true);
    DragManager._proxy.removeEventListener(MouseEvent.MOUSE_WHEEL, $m(DragManager, "__dispatchWheel"));
    if (DragManager._responseRectangle != null && DragManager._responseRange != 0) {
      DragManager._proxy.removeEventListener(Event.ENTER_FRAME, $m(DragManager, "__checkResponse"));
    }
    InGameCursor.show();
    DragManager.acceptDrag(null);
  }

  static __upDrag(param1: MouseEvent): void {
    if (DragManager._isUpDrag) {
      DragManager.__stopDrag(param1);
    }
  }

  static __stopDrag(param1: MouseEvent): void {
    var _loc2_: any[] = null;
    var _loc3_: Stage = null;
    var _loc4_: boolean = false;
    var _loc5_: DisplayObject = null;
    var _loc6_: DisplayObject = null;
    var _loc7_: boolean = false;
    var _loc8_: IAcceptDrag = null;
    var isDragdrop: boolean = false;
    try {
      if (DragManager._passSelf && DragManager._changCardStateFun != null) {
        DragManager._changCardStateFun();
      }
      _loc2_ = DragManager._proxy.stage.getObjectsUnderPoint(new Point(param1.stageX, param1.stageY));
      _loc3_ = DragManager._proxy.stage;
      _loc4_ = true;
      InGameCursor.show();
      if (_loc3_) {
        _loc3_.removeEventListener(MouseEvent.CLICK, $m(DragManager, "__stopDrag"));
        _loc3_.removeEventListener(MouseEvent.MOUSE_UP, $m(DragManager, "__upDrag"));
      }
      DragManager._proxy.removeEventListener(MouseEvent.CLICK, $m(DragManager, "__stopDrag"));
      DragManager._proxy.removeEventListener(MouseEvent.MOUSE_UP, $m(DragManager, "__upDrag"));
      DragManager._proxy.removeEventListener(MouseEvent.MOUSE_WHEEL, $m(DragManager, "__dispatchWheel"));
      DragManager._proxy.removeEventListener(Event.REMOVED_FROM_STAGE, $m(DragManager, "__removeFromStage"));
      if (DragManager._responseRectangle != null && DragManager._responseRange != 0) {
        DragManager._proxy.removeEventListener(Event.ENTER_FRAME, $m(DragManager, "__checkResponse"));
      }
      param1.stopImmediatePropagation();
      if (DragManager._proxy.parent) {
        DragManager._proxy.parent.removeChild(DragManager._proxy);
      }
      _loc2_ = _loc2_.reverse();
      isDragdrop = false;
      for (_loc5_ of $each(_loc2_)) {
        if (!DragManager._proxy.contains(_loc5_)) {
          _loc6_ = _loc5_;
          _loc7_ = false;
          while (_loc6_ && _loc6_ != _loc3_) {
            if (!DragManager._passSelf && Object.is(_loc6_, DragManager._source)) {
              DragManager._dragEffect.action = DragEffect.NONE;
              _loc7_ = true;
              break;
            }
            _loc8_ = $as(_loc6_, IAcceptDrag);
            if (_loc8_) {
              if (_loc4_) {
                _loc8_.dragDrop(DragManager._dragEffect);
                isDragdrop = true;
                if (DragManager._throughAll == false) {
                  _loc4_ = false;
                }
              }
              if (!DragManager._isDraging) {
                _loc7_ = true;
                break;
              }
            }
            _loc6_ = _loc6_.parent;
          }
          if (_loc7_) {
            break;
          }
        }
      }
      if (!DragManager._isContinue || !isDragdrop) {
        ObjectUtils.disposeAllChildren(DragManager._proxy);
      }
    } catch (e: any) {
    }
    if (DragManager._source) {
      ObjectUtils.disposeAllChildren(DragManager._proxy);
      DragManager.acceptDrag(null);
    }
  }

  static acceptDrag(param1: IAcceptDrag, param2: string = null): void {
    DragManager._isDraging = false;
    var _loc3_: IDragable = DragManager._source;
    var _loc4_: DragEffect = DragManager._dragEffect;
    try {
      _loc4_.target = param1;
      if (param2) {
        _loc4_.action = param2;
      }
      _loc3_.dragStop(_loc4_);
    } catch (e: any) {
    }
    if (!DragManager._isContinue) {
      DragManager._source = null;
      DragManager._dragEffect = null;
    }
  }

}
$class(DragManager, "ddt.manager.DragManager");
