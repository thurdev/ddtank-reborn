// Gerado de `com/pickgliss/ui/ShowTipManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $is, $m, $statics, int } from "@ddt/flash/as3";
import { ITipedDisplay } from "./core/ITipedDisplay";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { Point } from "@ddt/flash/geom/Point";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Directions } from "../utils/Directions";
import { Component } from "./core/Component";
import { LayerManager } from "./LayerManager";
import { ITransformableTipedDisplay } from "./core/ITransformableTipedDisplay";
import { ComponentFactory } from "./ComponentFactory";
import { DirectionPos } from "./vo/DirectionPos";
import { StageReferance } from "../toplevel/StageReferance";
import { DisplayUtils } from "../utils/DisplayUtils";
import type { DisplayObjectContainer } from "@ddt/flash/display/DisplayObjectContainer";
import type { ITip } from "./tip/ITip";

export class ShowTipManager {
  declare _currentTipObject: ITipedDisplay;
  declare _simpleTipset: any;
  declare _tipContainer: DisplayObjectContainer;
  declare _tipedObjects: ITipedDisplay[];
  declare _tips: Dictionary;
  declare _updateTempTarget: ITipedDisplay;

  declare static StartPoint: Point;
  static _instance: ShowTipManager = null;

  constructor() {
    $init(this);
    this._tips = new Dictionary();
    this._tipedObjects = [];
  }

  static get Instance(): ShowTipManager {
    if (ShowTipManager._instance == null) {
      ShowTipManager._instance = new ShowTipManager();
    }
    return ShowTipManager._instance;
  }

  addTip(param1: ITipedDisplay): void {
    if (param1 == null) {
      return;
    }
    this.removeTipedObject(param1);
    this._tipedObjects.push(param1);
    param1.addEventListener(MouseEvent.ROLL_OVER, $m(this, "__onOver"));
    param1.addEventListener(MouseEvent.ROLL_OUT, $m(this, "__onOut"));
    if (this._currentTipObject == param1) {
      this.showTip(this._currentTipObject);
    }
  }

  getTipPosByDirction(param1: ITip, param2: ITipedDisplay, param3: number): Point {
    param3 |= 0;
    var _loc4_: Point = new Point();
    if (param3 == Directions.DIRECTION_T) {
      _loc4_.y = -param1.height - param2.tipGapV;
      _loc4_.x = (param2.width - param1.width) / 2;
    }
    else if (param3 == Directions.DIRECTION_L) {
      _loc4_.x = -param1.width - param2.tipGapH;
      _loc4_.y = (param2.height - param1.height) / 2;
    }
    else if (param3 == Directions.DIRECTION_R) {
      _loc4_.x = param2.width + param2.tipGapH;
      _loc4_.y = (param2.height - param1.height) / 2;
    }
    else if (param3 == Directions.DIRECTION_B) {
      _loc4_.y = param2.height + param2.tipGapV;
      _loc4_.x = (param2.width - param1.width) / 2;
    }
    else if (param3 == Directions.DIRECTION_TL) {
      _loc4_.y = -param1.height - param2.tipGapV;
      _loc4_.x = -param1.width - param2.tipGapH;
    }
    else if (param3 == Directions.DIRECTION_TR) {
      _loc4_.y = -param1.height - param2.tipGapV;
      _loc4_.x = param2.width + param2.tipGapH;
    }
    else if (param3 == Directions.DIRECTION_BL) {
      _loc4_.y = param2.height + param2.tipGapV;
      _loc4_.x = -param1.width - param2.tipGapH;
    }
    else if (param3 == Directions.DIRECTION_BR) {
      _loc4_.y = param2.height + param2.tipGapV;
      _loc4_.x = param2.width + param2.tipGapH;
    }
    return _loc4_;
  }

  hideTip(param1: ITipedDisplay): void {
    if (param1 == null) {
      return;
    }
    var _loc2_: ITip = this._tips.get(param1.tipStyle);
    if (_loc2_ == null) {
      return;
    }
    if (this._tipContainer.contains(_loc2_.asDisplayObject())) {
      this._tipContainer.removeChild(_loc2_.asDisplayObject());
    }
    this._currentTipObject = null;
  }

  removeCurrentTip(): void {
    this.hideTip(this._currentTipObject);
  }

  removeAllTip(): void {
    var _loc1_: ITip = null;
    for (_loc1_ of $each(this._tips)) {
      if (_loc1_.asDisplayObject().parent) {
        _loc1_.asDisplayObject().parent.removeChild(_loc1_.asDisplayObject());
      }
    }
  }

  removeTip(param1: ITipedDisplay): void {
    this.removeTipedObject(param1);
    if (this._currentTipObject == param1) {
      this.hideTip(this._currentTipObject);
    }
  }

  setSimpleTip(param1: ITipedDisplay, param2: string = ""): void {
    if (this._simpleTipset == null) {
      return;
    }
    if ($is(param1, Component)) {
      (param1 as Component).beginChanges();
    }
    param1.tipStyle = this._simpleTipset.tipStyle;
    param1.tipData = param2;
    param1.tipDirctions = this._simpleTipset.tipDirctions;
    param1.tipGapV = int(this._simpleTipset.tipGapV);
    param1.tipGapH = int(this._simpleTipset.tipGapH);
    if ($is(param1, Component)) {
      (param1 as Component).commitChanges();
    }
  }

  setup(): void {
    this._tipContainer = LayerManager.Instance.getLayerByType(LayerManager.GAME_TOP_LAYER);
  }

  showTip(param1: any): void {
    var _loc2_: any = this._tips.get(param1.tipStyle);
    if ($is(param1, ITipedDisplay)) {
      this.setCommonTip(param1, _loc2_);
      _loc2_ = this._tips.get(param1.tipStyle);
    }
    if ($is(param1, ITransformableTipedDisplay)) {
      _loc2_.tipWidth = param1.tipWidth;
      _loc2_.tipHeight = param1.tipHeight;
    }
    this.configPosition(param1, _loc2_);
    this._currentTipObject = param1;
    this._tipContainer.addChild(_loc2_.asDisplayObject());
  }

  getTipInstanceByStylename(param1: string): ITip {
    return this._tips.get(param1);
  }

  updatePos(): void {
    if (!this._updateTempTarget) {
      return;
    }
    this.showTip(this._updateTempTarget);
  }

  setCommonTip(param1: any, param2: any): void {
    if (param2 == null) {
      if (param1.tipStyle == null) {
        return;
      }
      param2 = this.createTipByStyleName(param1.tipStyle);
      if (param2 == null) {
        return;
      }
    }
    param2.tipData = param1.tipData;
  }

  createTipByStyleName(param1: string): any {
    this._tips.set(param1, ComponentFactory.Instance.creat(param1));
    return this._tips.get(param1);
  }

  configPosition(param1: any, param2: any): void {
    var _loc3_: Point = this._tipContainer.globalToLocal(param1.localToGlobal(ShowTipManager.StartPoint));
    var _loc4_: Point = new Point();
    var _loc5_: DirectionPos = this.getTipPriorityDirction(param2, param1, param1.tipDirctions);
    _loc4_ = this.getTipPosByDirction(param2, param1, _loc5_.direction);
    if (_loc5_.offsetX < int.MAX_VALUE / 2) {
      param2.x = _loc4_.x + _loc3_.x + _loc5_.offsetX;
    }
    else {
      param2.x = _loc4_.x + _loc3_.x;
    }
    if (_loc5_.offsetY < int.MAX_VALUE / 2) {
      param2.y = _loc4_.y + _loc3_.y + _loc5_.offsetY;
    }
    else {
      param2.y = _loc4_.y + _loc3_.y;
    }
  }

  __onOut(param1: MouseEvent): void {
    var _loc2_: ITipedDisplay = $as(param1.currentTarget, ITipedDisplay);
    this.hideTip(_loc2_);
    this._updateTempTarget = null;
  }

  __onOver(param1: MouseEvent): void {
    var _loc2_: ITipedDisplay = $as(param1.currentTarget, ITipedDisplay);
    if (_loc2_.tipStyle == null) {
      return;
    }
    this.showTip(_loc2_);
    this._updateTempTarget = _loc2_;
  }

  getTipPriorityDirction(param1: ITip, param2: ITipedDisplay, param3: string): DirectionPos {
    var _loc5_: DirectionPos = null;
    var _loc9_: Point = null;
    var _loc10_: Point = null;
    var _loc11_: Point = null;
    var _loc12_: DirectionPos = null;
    var _loc4_: any[] = param3.split(",");
    var _loc6_: DirectionPos[] = [];
    var _loc7_: Point = this._tipContainer.globalToLocal(param2.localToGlobal(ShowTipManager.StartPoint));
    var _loc8_: number = 0;
    while (_loc8_ < _loc4_.length) {
      _loc9_ = this.getTipPosByDirction(param1, param2, _loc4_[_loc8_]);
      _loc10_ = new Point(_loc9_.x + _loc7_.x, _loc9_.y + _loc7_.y);
      _loc11_ = new Point(_loc9_.x + _loc7_.x + param1.width, _loc9_.y + _loc7_.y + param1.height);
      _loc12_ = this.creatDirectionPos(_loc10_, _loc11_, int(_loc4_[_loc8_]));
      if (_loc12_.offsetX == 0 && _loc12_.offsetY == 0) {
        _loc5_ = _loc12_;
        break;
      }
      _loc6_.push(_loc12_);
      _loc8_++;
    }
    if (_loc5_ == null) {
      _loc5_ = this.searchFixedDirectionPos(_loc6_);
    }
    return _loc5_;
  }

  searchFixedDirectionPos(param1: DirectionPos[]): DirectionPos {
    var _loc2_: DirectionPos = null;
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    var _loc3_: DirectionPos[] = param1.reverse();
    var _loc4_: number = 0;
    while (_loc4_ < _loc3_.length) {
      if (_loc2_ == null) {
        _loc2_ = _loc3_[_loc4_];
      }
      else {
        _loc5_ = int(Math.abs(_loc3_[_loc4_].offsetX) + Math.abs(_loc3_[_loc4_].offsetY));
        _loc6_ = int(Math.abs(_loc2_.offsetX) + Math.abs(_loc2_.offsetY));
        if (_loc5_ <= _loc6_) {
          _loc2_ = _loc3_[_loc4_];
        }
      }
      _loc4_++;
    }
    return _loc2_;
  }

  creatDirectionPos(param1: Point, param2: Point, param3: number): DirectionPos {
    param3 |= 0;
    var _loc4_: DirectionPos = new DirectionPos();
    _loc4_.direction = param3;
    if (param3 == Directions.DIRECTION_T) {
      if (param1.y < 0) {
        _loc4_.offsetY = int(int.MAX_VALUE / 2);
      }
      else {
        _loc4_.offsetY = 0;
      }
      if (param1.x < 0) {
        _loc4_.offsetX = int(-param1.x);
      }
      else if (param2.x > StageReferance.stageWidth) {
        _loc4_.offsetX = int(StageReferance.stageWidth - param2.x);
      }
      else {
        _loc4_.offsetX = 0;
      }
    }
    else if (param3 == Directions.DIRECTION_L) {
      if (param1.x < 0) {
        _loc4_.offsetX = int(int.MAX_VALUE / 2);
      }
      else {
        _loc4_.offsetX = 0;
      }
      if (param1.y < 0) {
        _loc4_.offsetY = int(-param1.y);
      }
      else if (param2.y > StageReferance.stageHeight) {
        _loc4_.offsetY = int(StageReferance.stageHeight - param2.y);
      }
      else {
        _loc4_.offsetY = 0;
      }
    }
    else if (param3 == Directions.DIRECTION_R) {
      if (param2.x > StageReferance.stageWidth) {
        _loc4_.offsetX = int(int.MAX_VALUE / 2);
      }
      else {
        _loc4_.offsetX = 0;
      }
      if (param1.y < 0) {
        _loc4_.offsetY = int(-param1.y);
      }
      else if (param2.y > StageReferance.stageHeight) {
        _loc4_.offsetY = int(StageReferance.stageHeight - param2.y);
      }
      else {
        _loc4_.offsetY = 0;
      }
    }
    else if (param3 == Directions.DIRECTION_B) {
      if (param2.y > StageReferance.stageHeight) {
        _loc4_.offsetY = int(int.MAX_VALUE / 2);
      }
      else {
        _loc4_.offsetY = 0;
      }
      if (param1.x < 0) {
        _loc4_.offsetX = int(-param1.x);
      }
      else if (param2.x > StageReferance.stageWidth) {
        _loc4_.offsetX = int(StageReferance.stageWidth - param2.x);
      }
      else {
        _loc4_.offsetX = 0;
      }
    }
    else if (DisplayUtils.isInTheStage(param1) && DisplayUtils.isInTheStage(param2)) {
      _loc4_.offsetX = 0;
      _loc4_.offsetY = 0;
    }
    else {
      _loc4_.offsetY = int(int.MAX_VALUE / 2);
      _loc4_.offsetX = int(int.MAX_VALUE / 2);
    }
    return _loc4_;
  }

  removeTipedObject(param1: ITipedDisplay): void {
    var _loc2_: number = this._tipedObjects.indexOf(param1);
    param1.removeEventListener(MouseEvent.ROLL_OVER, $m(this, "__onOver"));
    param1.removeEventListener(MouseEvent.ROLL_OUT, $m(this, "__onOut"));
    if (_loc2_ != -1) {
      this._tipedObjects.splice(_loc2_, 1);
    }
  }

}
$class(ShowTipManager, "com.pickgliss.ui.ShowTipManager", {
  fields(this: ShowTipManager) {
    this._currentTipObject ??= null;
    this._simpleTipset ??= null;
    this._tipContainer ??= null;
    this._tipedObjects ??= null;
    this._tips ??= null;
    this._updateTempTarget ??= null;
  },
});
$statics(ShowTipManager, ["StartPoint"], () => {
  ShowTipManager.StartPoint = new Point(0, 0);
});
