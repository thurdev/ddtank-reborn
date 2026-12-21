// Gerado de `phy/object/PhysicalObj.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, int } from "@ddt/flash/as3";
import { Physics } from "./Physics";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Point } from "@ddt/flash/geom/Point";
import { MathUtils } from "../../road7th/utils/MathUtils";
import type { SmallObject } from "./SmallObject";

export class PhysicalObj extends Physics {
  declare _id: number;
  declare _testRect: Rectangle;
  declare _canCollided: boolean;
  declare _isLiving: boolean;
  declare _layerType: number;
  declare _drawPointContainer: Sprite;

  constructor(param1: number, param2: number = 1, param3: number = 1, param4: number = 1, param5: number = 1, param6: number = 1) {
    param1 |= 0; param2 |= 0; param3 = +param3; param4 = +param4; param5 = +param5; param6 = +param6;
    super(param3, param4, param5, param6);
    this._id = param1;
    this._layerType = param2;
    this._canCollided = false;
    this._testRect = new Rectangle(-5, -5, 10, 10);
    this._isLiving = true;
  }

  get Id(): number {
    return this._id;
  }

  get layerType(): number {
    return this._layerType;
  }

  setCollideRect(param1: number, param2: number, param3: number, param4: number): void {
    param1 |= 0; param2 |= 0; param3 |= 0; param4 |= 0;
    this._testRect.top = param2;
    this._testRect.left = param1;
    this._testRect.right = param3;
    this._testRect.bottom = param4;
  }

  getCollideRect(): Rectangle {
    return this._testRect.clone();
  }

  get canCollided(): boolean {
    return this._canCollided;
  }

  set canCollided(param1: boolean) {
    this._canCollided = param1;
  }

  get smallView(): SmallObject {
    return null;
  }

  get isLiving(): boolean {
    return this._isLiving;
  }

  moveTo(param1: Point): void {
    var _loc2_: number = NaN;
    var _loc3_: number = NaN;
    var _loc4_: number = 0;
    var _loc5_: number = NaN;
    var _loc6_: Point = null;
    var _loc7_: Point = null;
    var _loc8_: number = 0;
    var _loc9_: Rectangle = null;
    var _loc10_: any[] = null;
    if (Point.distance(param1, this.pos) >= 3) {
      _loc2_ = Math.abs(int(param1.x) - int(this.x));
      _loc3_ = Math.abs(int(param1.y) - int(this.y));
      _loc4_ = _loc2_ > _loc3_ ? int(int(_loc2_)) : int(int(_loc3_));
      _loc5_ = 1 / Number(_loc4_);
      _loc6_ = this.pos;
      _loc8_ = int(Math.abs(_loc4_));
      while (_loc8_ > 0) {
        _loc7_ = Point.interpolate(_loc6_, param1, _loc5_ * _loc8_);
        _loc9_ = this.getCollideRect();
        _loc9_.offset(_loc7_.x, _loc7_.y);
        _loc10_ = this._map.getPhysicalObjects(_loc9_, this);
        if (_loc10_.length > 0) {
          this.pos = _loc7_;
          this.collideObject(_loc10_);
        }
        else if (!this._map.IsRectangleEmpty(_loc9_)) {
          this.pos = _loc7_;
          this.collideGround();
        }
        else if (this._map.IsOutMap(_loc7_.x, _loc7_.y)) {
          this.pos = _loc7_;
          this.flyOutMap();
        }
        if (!this._isMoving) {
          return;
        }
        _loc8_ -= 3;
      }
      this.pos = param1;
    }
  }

  calcObjectAngle(param1: number = 16): number {
    param1 = +param1;
    var _loc2_: any[] = null;
    var _loc3_: any[] = null;
    var _loc4_: Point = null;
    var _loc5_: Point = null;
    var _loc6_: number = NaN;
    var _loc7_: number = NaN;
    var _loc8_: number = NaN;
    var _loc9_: number = NaN;
    var _loc10_: number = 0;
    var _loc11_: number = 0;
    if (this._map) {
      _loc2_ = new Array();
      _loc3_ = new Array();
      _loc4_ = new Point();
      _loc5_ = new Point();
      _loc6_ = param1;
      _loc7_ = 1;
      while (_loc7_ <= _loc6_) {
        _loc10_ = -10;
        while (_loc10_ <= 10) {
          if (this._map.IsEmpty(this.x + _loc7_, this.y - _loc10_)) {
            if (_loc10_ == -10) {
              break;
            }
            _loc2_.push(new Point(this.x + _loc7_, this.y - _loc10_));
            break;
          }
          _loc10_++;
        }
        _loc11_ = -10;
        while (_loc11_ <= 10) {
          if (this._map.IsEmpty(this.x - _loc7_, this.y - _loc11_)) {
            if (_loc11_ == -10) {
              break;
            }
            _loc3_.push(new Point(this.x - _loc7_, this.y - _loc11_));
            break;
          }
          _loc11_++;
        }
        _loc7_ += 2;
      }
      _loc4_ = new Point(this.x, this.y);
      _loc5_ = new Point(this.x, this.y);
      _loc8_ = 0;
      while (_loc8_ < _loc2_.length) {
        _loc4_ = _loc4_.add(_loc2_[_loc8_]);
        _loc8_++;
      }
      _loc9_ = 0;
      while (_loc9_ < _loc3_.length) {
        _loc5_ = _loc5_.add(_loc3_[_loc9_]);
        _loc9_++;
      }
      _loc4_.x /= _loc2_.length + 1;
      _loc4_.y /= _loc2_.length + 1;
      _loc5_.x /= _loc3_.length + 1;
      _loc5_.y /= _loc3_.length + 1;
      return MathUtils.GetAngleTwoPoint(_loc4_, _loc5_);
    }
    return 0;
  }

  calcObjectAngleDebug(param1: number = 16): number {
    param1 = +param1;
    var _loc2_: any[] = null;
    var _loc3_: any[] = null;
    var _loc4_: Point = null;
    var _loc5_: Point = null;
    var _loc6_: number = NaN;
    var _loc7_: number = NaN;
    var _loc8_: number = NaN;
    var _loc9_: number = NaN;
    var _loc10_: number = 0;
    var _loc11_: number = 0;
    if (this._map) {
      _loc2_ = new Array();
      _loc3_ = new Array();
      _loc4_ = new Point();
      _loc5_ = new Point();
      _loc6_ = param1;
      _loc7_ = 1;
      while (_loc7_ <= _loc6_) {
        _loc10_ = -10;
        while (_loc10_ <= 10) {
          if (this._map.IsEmpty(this.x + _loc7_, this.y - _loc10_)) {
            if (_loc10_ == -10) {
              break;
            }
            _loc2_.push(new Point(this.x + _loc7_, this.y - _loc10_));
            break;
          }
          _loc10_++;
        }
        _loc11_ = -10;
        while (_loc11_ <= 10) {
          if (this._map.IsEmpty(this.x - _loc7_, this.y - _loc11_)) {
            if (_loc11_ == -10) {
              break;
            }
            _loc3_.push(new Point(this.x - _loc7_, this.y - _loc11_));
            break;
          }
          _loc11_++;
        }
        _loc7_ += 2;
      }
      _loc4_ = new Point(this.x, this.y);
      _loc5_ = new Point(this.x, this.y);
      _loc8_ = 0;
      while (_loc8_ < _loc2_.length) {
        _loc4_ = _loc4_.add(_loc2_[_loc8_]);
        _loc8_++;
      }
      this.drawPoint(_loc2_, true);
      _loc9_ = 0;
      while (_loc9_ < _loc3_.length) {
        _loc5_ = _loc5_.add(_loc3_[_loc9_]);
        _loc9_++;
      }
      this.drawPoint(_loc3_, false);
      _loc4_.x /= _loc2_.length + 1;
      _loc4_.y /= _loc2_.length + 1;
      _loc5_.x /= _loc3_.length + 1;
      _loc5_.y /= _loc3_.length + 1;
      return MathUtils.GetAngleTwoPoint(_loc4_, _loc5_);
    }
    return 0;
  }

  drawPoint(param1: any[], param2: boolean): void {
    if (this._drawPointContainer == null) {
      this._drawPointContainer = new Sprite();
    }
    if (param2) {
      this._drawPointContainer.graphics.clear();
    }
    var _loc3_: number = 0;
    while (_loc3_ < param1.length) {
      this._drawPointContainer.graphics.beginFill(16711680);
      this._drawPointContainer.graphics.drawCircle(param1[_loc3_].x, param1[_loc3_].y, 2);
      this._drawPointContainer.graphics.endFill();
      _loc3_++;
    }
    this._map.addChild(this._drawPointContainer);
  }

  flyOutMap(): void {
    if (this._isLiving) {
      this.die();
    }
  }

  collideObject(param1: any[]): void {
    var _loc2_: PhysicalObj = null;
    for (_loc2_ of $each(param1)) {
      _loc2_.collidedByObject(this);
    }
  }

  collideGround(): void {
    if (this._isMoving) {
      this.stopMoving();
    }
  }

  collidedByObject(param1: PhysicalObj): void {
  }

  setActionMapping(param1: string, param2: string): void {
  }

  die(): void {
    this._isLiving = false;
    if (this._isMoving) {
      this.stopMoving();
    }
  }

  getTestRect(): Rectangle {
    return this._testRect.clone();
  }

  isBox(): boolean {
    return false;
  }

}
$class(PhysicalObj, "phy.object.PhysicalObj", {
  fields(this: PhysicalObj) {
    this._id ??= 0;
    this._testRect ??= null;
    this._canCollided ??= false;
    this._isLiving ??= false;
    this._layerType ??= 0;
    this._drawPointContainer ??= null;
  },
  describe: "a:Id:int:readonly;a:layerType:int:readonly;a:canCollided:Boolean:readwrite;a:smallView:phy.object::SmallObject:readonly;a:isLiving:Boolean:readonly",
});
