// Gerado de `phy/maps/Map.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, $is, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { ParticleEnginee } from "../../par/enginees/ParticleEnginee";
import { DisplayObjectRenderer } from "../../par/renderer/DisplayObjectRenderer";
import { Event } from "@ddt/flash/events/Event";
import { Point } from "@ddt/flash/geom/Point";
import { Physics } from "../object/Physics";
import { PhysicalObj } from "../object/PhysicalObj";
import { PhysicsLayer } from "../object/PhysicsLayer";
import { getTimer } from "@ddt/flash/utils/functions";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { Ground } from "./Ground";
import type { DisplayObjectContainer } from "@ddt/flash/display/DisplayObjectContainer";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class Map extends Sprite {
  declare wind: number;
  declare windRate: number;
  declare gravity: number;
  declare airResistance: number;
  declare _objects$Map: Dictionary;
  declare _phyicals: Dictionary;
  declare _bound: Rectangle;
  declare _partical: ParticleEnginee;
  declare _sky: DisplayObject;
  declare _stone: Ground;
  declare _middle: DisplayObject;
  declare _ground: Ground;
  declare _livingLayer: Sprite;
  declare _phyLayer: Sprite;
  declare _mapThing: Sprite;
  declare _lastCheckTime: number;
  declare _frameTimeOverCount: number;
  declare _mapChanged: boolean;
  declare _isLackOfFPS: boolean;

  static FRAME_TIME_OVER_TAG: number = 0;
  static FRAME_OVER_COUNT_TAG: number = 0;

  constructor(param1: DisplayObject, param2: Ground = null, param3: Ground = null, param4: DisplayObject = null) {
    super();
    $init(this);
    this._phyicals = new Dictionary();
    this._objects$Map = new Dictionary();
    this._sky = param1;
    this.addChild(this._sky);
    this.graphics.beginFill(0, 1);
    this.graphics.drawRect(0, 0, this._sky.width * 1.5, this._sky.height * 1.5);
    this.graphics.endFill();
    this._stone = param3;
    this._middle = param4;
    if (this._middle) {
      this.addChild(this._middle);
    }
    if (this._stone) {
      this.addChild(this._stone);
    }
    this._ground = param2;
    if (this._ground) {
      this.addChild(this._ground);
    }
    this._livingLayer = new Sprite();
    this.addChild(this._livingLayer);
    this._phyLayer = new Sprite();
    this.addChild(this._phyLayer);
    this._mapThing = new Sprite();
    this.addChild(this._mapThing);
    var _loc5_: DisplayObjectRenderer = new DisplayObjectRenderer();
    this._phyLayer.addChild(_loc5_);
    this._partical = new ParticleEnginee(_loc5_);
    if (this._ground) {
      this._bound = new Rectangle(0, 0, this._ground.width, this._ground.height);
    }
    else {
      this._bound = new Rectangle(0, 0, this._stone.width, this._stone.height);
    }
    this.addEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
  }

  get bound(): Rectangle {
    return this._bound;
  }

  get sky(): DisplayObject {
    return this._sky;
  }

  get mapThingLayer(): DisplayObjectContainer {
    return this._mapThing;
  }

  get ground(): Ground {
    return this._ground;
  }

  get stone(): Ground {
    return this._stone;
  }

  get particleEnginee(): ParticleEnginee {
    return this._partical;
  }

  Dig(param1: Point, param2: Bitmap, param3: Bitmap = null): void {
    this._mapChanged = true;
    if (this._ground) {
      this._ground.Dig(param1, param2, param3);
    }
    if (this._stone) {
      this._stone.Dig(param1, param2, param3);
    }
  }

  get mapChanged(): boolean {
    return this._mapChanged;
  }

  resetMapChanged(): void {
    this._mapChanged = false;
  }

  IsEmpty(param1: number, param2: number): boolean {
    param1 |= 0; param2 |= 0;
    return (this._ground == null || this._ground.IsEmpty(param1, param2)) && (this._stone == null || this._stone.IsEmpty(param1, param2));
  }

  IsRectangleEmpty(param1: Rectangle): boolean {
    return (this._ground == null || this._ground.IsRectangeEmptyQuick(param1)) && (this._stone == null || this._stone.IsRectangeEmptyQuick(param1));
  }

  findYLineNotEmptyPointDown(param1: number, param2: number, param3: number): Point {
    param1 |= 0; param2 |= 0; param3 |= 0;
    param1 = param1 < 0 ? int(int(0)) : (param1 >= this._bound.width ? int(int(this._bound.width - 1)) : int(int(param1)));
    param2 = param2 < 0 ? int(int(0)) : int(int(param2));
    param3 = param2 + param3 >= this._bound.height ? int(int(this._bound.height - param2 - 1)) : int(int(param3));
    var _loc4_: number = 0;
    while (_loc4_ < param3) {
      if (!this.IsEmpty(param1 - 1, param2) || !this.IsEmpty(param1 + 1, param2)) {
        return new Point(param1, param2);
      }
      param2++;
      _loc4_++;
    }
    return null;
  }

  findYLineNotEmptyPointUp(param1: number, param2: number, param3: number): Point {
    param1 |= 0; param2 |= 0; param3 |= 0;
    param1 = param1 < 0 ? int(int(0)) : (param1 > this._bound.width ? int(int(this._bound.width)) : int(int(param1)));
    param2 = param2 < 0 ? int(int(0)) : int(int(param2));
    param3 = param2 + param3 > this._bound.height ? int(int(this._bound.height - param2)) : int(int(param3));
    var _loc4_: number = 0;
    while (_loc4_ < param3) {
      if (!this.IsEmpty(param1 - 1, param2) || !this.IsEmpty(param1 + 1, param2)) {
        return new Point(param1, param2);
      }
      param2--;
      _loc4_++;
    }
    return null;
  }

  findNextWalkPoint(param1: number, param2: number, param3: number, param4: number, param5: number): Point {
    param1 |= 0; param2 |= 0; param3 |= 0; param4 |= 0; param5 |= 0;
    if (param3 != 1 && param3 != -1) {
      return null;
    }
    var _loc6_: number = param1 + param3 * param4;
    if (_loc6_ < 0 || _loc6_ > this._bound.width) {
      return null;
    }
    var _loc7_: Point = this.findYLineNotEmptyPointDown(_loc6_, param2 - param5 - 1, this._bound.height);
    if (_loc7_) {
      if (Math.abs(_loc7_.y - param2) > param5) {
        _loc7_ = null;
      }
    }
    return _loc7_;
  }

  canMove(param1: number, param2: number): boolean {
    param1 |= 0; param2 |= 0;
    return this.IsEmpty(param1, param2) && !this.IsOutMap(param1, param2);
  }

  IsOutMap(param1: number, param2: number): boolean {
    param1 |= 0; param2 |= 0;
    if (param1 < this._bound.x || param1 > this._bound.width || param2 > this._bound.height) {
      return true;
    }
    return false;
  }

  addPhysical(param1: Physics): void {
    if ($is(param1, PhysicalObj)) {
      this._phyicals.set(param1, param1);
      if (param1.layer == PhysicsLayer.GhostBox) {
        this._phyLayer.addChild(param1);
      }
      else if (param1.layer == PhysicsLayer.SimpleObject) {
        this._livingLayer.addChild(param1);
      }
      else if (param1.layer == PhysicsLayer.GameLiving) {
        this._livingLayer.addChild(param1);
      }
      else if (param1.layer == PhysicsLayer.Tomb || param1.layer == PhysicsLayer.AppointBottom) {
        this._livingLayer.addChildAt(param1, 0);
      }
      else {
        this._phyLayer.addChild(param1);
      }
    }
    else {
      this._objects$Map.set(param1, param1);
      this.addChild(param1);
    }
    param1.setMap(this);
  }

  addToPhyLayer(param1: DisplayObject): void {
    this._phyLayer.addChild(param1);
  }

  get livngLayer(): DisplayObjectContainer {
    return this._livingLayer;
  }

  addMapThing(param1: Physics): void {
    this._mapThing.addChild(param1);
    param1.setMap(this);
    if ($is(param1, PhysicalObj)) {
      this._phyicals.set(param1, param1);
    }
    else {
      this._objects$Map.set(param1, param1);
    }
  }

  removeMapThing(param1: Physics): void {
    this._mapThing.removeChild(param1);
    param1.setMap(null);
    if ($is(param1, PhysicalObj)) {
      this._phyicals.delete(param1);
    }
    else {
      this._objects$Map.delete(param1);
    }
  }

  setTopPhysical(param1: Physics): void {
    param1.parent.setChildIndex(param1, param1.parent.numChildren - 1);
  }

  hasSomethingMoving(): boolean {
    var _loc1_: PhysicalObj = null;
    for (_loc1_ of $each(this._phyicals)) {
      if (_loc1_.isMoving()) {
        return true;
      }
    }
    return false;
  }

  removePhysical(param1: Physics): void {
    if (param1.parent) {
      param1.parent.removeChild(param1);
    }
    param1.setMap(null);
    if ($is(param1, PhysicalObj)) {
      if (this._phyicals == null || !this._phyicals.get(param1)) {
        return;
      }
      this._phyicals.delete(param1);
    }
    else {
      if (this._objects$Map && !this._objects$Map.get(param1)) {
        return;
      }
      this._objects$Map.delete(param1);
    }
  }

  hidePhysical(param1: PhysicalObj): void {
    var _loc2_: PhysicalObj = null;
    for (_loc2_ of $each(this._phyicals)) {
      if (_loc2_ != param1) {
        _loc2_.visible = false;
      }
    }
  }

  showPhysical(): void {
    var _loc1_: PhysicalObj = null;
    for (_loc1_ of $each(this._phyicals)) {
      _loc1_.visible = true;
    }
  }

  getPhysicalObjects(param1: Rectangle, param2: PhysicalObj): any[] {
    var _loc4_: PhysicalObj = null;
    var _loc5_: Rectangle = null;
    var _loc3_: any[] = new Array();
    for (_loc4_ of $each(this._phyicals)) {
      if (_loc4_ != param2 && _loc4_.isLiving && _loc4_.canCollided) {
        _loc5_ = _loc4_.getCollideRect();
        _loc5_.offset(_loc4_.x, _loc4_.y);
        if (_loc5_.intersects(param1)) {
          _loc3_.push(_loc4_);
        }
      }
    }
    return _loc3_;
  }

  getPhysicalObjectByPoint(param1: Point, param2: number, param3: PhysicalObj = null): any[] {
    param2 = +param2;
    var _loc5_: PhysicalObj = null;
    var _loc4_: any[] = new Array();
    for (_loc5_ of $each(this._phyicals)) {
      if (_loc5_ != param3 && _loc5_.isLiving && Point.distance(param1, _loc5_.pos) <= param2) {
        _loc4_.push(_loc5_);
      }
    }
    return _loc4_;
  }

  getBoxesByRect(param1: Rectangle): any[] {
    var _loc3_: PhysicalObj = null;
    var _loc4_: Rectangle = null;
    var _loc2_: any[] = new Array();
    for (_loc3_ of $each(this._phyicals)) {
      if (_loc3_.isBox() && _loc3_.isLiving) {
        _loc4_ = _loc3_.getTestRect();
        _loc4_.offset(_loc3_.x, _loc3_.y);
        if (_loc4_.intersects(param1)) {
          _loc2_.push(_loc3_);
        }
      }
    }
    return _loc2_;
  }

  __enterFrame(param1: Event): void {
    this.update();
  }

  update(): void {
    var _loc2_: Physics = null;
    var _loc1_: number = this.numChildren;
    for (_loc2_ of $each(this._phyicals)) {
      _loc2_.update(0.04);
    }
    this._partical.update();
  }

  checkOverFrameRate$Map(): void {
    if (this._isLackOfFPS) {
      return;
    }
    var _loc1_: number = getTimer();
    if (this._lastCheckTime == 0) {
      this._lastCheckTime = _loc1_ - 40;
    }
    if (_loc1_ - this._lastCheckTime > Map.FRAME_TIME_OVER_TAG) {
      ++this._frameTimeOverCount;
    }
    else {
      if (this._frameTimeOverCount > 0) {}
      this._frameTimeOverCount = 0;
    }
    this._lastCheckTime = _loc1_;
    if (this._frameTimeOverCount > Map.FRAME_OVER_COUNT_TAG) {
      this._isLackOfFPS = true;
    }
  }

  getCollidedPhysicalObjects(param1: Rectangle, param2: PhysicalObj): any[] {
    var _loc4_: PhysicalObj = null;
    var _loc5_: Rectangle = null;
    var _loc3_: any[] = new Array();
    for (_loc4_ of $each(this._phyicals)) {
      if (_loc4_ != param2 && _loc4_.canCollided) {
        _loc5_ = _loc4_.getCollideRect();
        _loc5_.offset(_loc4_.x, _loc4_.y);
        if (_loc5_.intersects(param1)) {
          _loc3_.push(_loc4_);
        }
      }
    }
    return _loc3_;
  }

  get isLackOfFPS(): boolean {
    return this._isLackOfFPS;
  }

  dispose(): void {
    var _loc3_: DisplayObject = null;
    this.removeEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
    var _loc1_: number = this.numChildren;
    var _loc2_: number = int(_loc1_ - 1);
    while (_loc2_ >= 0) {
      _loc3_ = this.getChildAt(_loc2_);
      if ($is(_loc3_, Physics)) {
        (_loc3_ as Physics).dispose();
      }
      _loc2_--;
    }
    this._partical.dispose();
    if (this._ground) {
      this._ground.dispose();
    }
    this._ground = null;
    if (this._stone) {
      this._stone.dispose();
    }
    this._stone = null;
    if (this._middle) {
      if (this._middle.parent) {
        this._middle.parent.removeChild(this._middle);
      }
      this._middle = null;
    }
    this.removeChild(this._sky);
    this._sky = null;
    if (this._mapThing && this._mapThing.parent) {
      this._mapThing.parent.removeChild(this._mapThing);
    }
    ObjectUtils.disposeAllChildren(this);
    this._phyicals = null;
    this._objects$Map = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(Map, "phy.maps.Map", {
  fields(this: Map) {
    this.wind = 3;
    this.windRate = 1;
    this.gravity = 9.8;
    this.airResistance = 2;
    this._objects$Map ??= null;
    this._phyicals ??= null;
    this._bound ??= null;
    this._partical ??= null;
    this._sky ??= null;
    this._stone ??= null;
    this._middle ??= null;
    this._ground ??= null;
    this._livingLayer ??= null;
    this._phyLayer ??= null;
    this._mapThing ??= null;
    this._lastCheckTime = 0;
    this._frameTimeOverCount = 0;
    this._mapChanged = false;
    this._isLackOfFPS = false;
  },
  describe: "v:wind:Number;v:windRate:Number;v:gravity:Number;v:airResistance:Number;a:bound:flash.geom::Rectangle:readonly;a:sky:flash.display::DisplayObject:readonly;a:mapThingLayer:flash.display::DisplayObjectContainer:readonly;a:ground:phy.maps::Ground:readonly;a:stone:phy.maps::Ground:readonly;a:particleEnginee:par.enginees::ParticleEnginee:readonly;a:mapChanged:Boolean:readonly;a:livngLayer:flash.display::DisplayObjectContainer:readonly;a:isLackOfFPS:Boolean:readonly",
});
