// Gerado de `ddt/view/scenePathSearcher/PathAstarSearcher.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { PathIPathSearcher } from "./PathIPathSearcher";
import { PathAstarPoint } from "./PathAstarPoint";
import type { PathIHitTester } from "./PathIHitTester";
import type { Point } from "@ddt/flash/geom/Point";

export class PathAstarSearcher {
  declare open_list: any[];
  declare close_list: any[];
  declare path_arr: any[];
  declare setOut_point: PathAstarPoint;
  declare aim_point: PathAstarPoint;
  declare current_point: PathAstarPoint;
  declare step_len: number;
  declare hittest: PathIHitTester;
  declare record_start_point: PathAstarPoint;

  constructor(param1: number) {
    param1 |= 0;
    $init(this);
    this.step_len = param1;
  }

  search(param1: Point, param2: Point, param3: PathIHitTester): any[] {
    this.aim_point = new PathAstarPoint(param2.x, param2.y);
    this.record_start_point = new PathAstarPoint(param1.x, param1.y);
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    if (param2.x > param1.x) {
      _loc4_ = int(param1.x - (this.step_len - Math.abs(param2.x - param1.x) % this.step_len));
    }
    else {
      _loc4_ = int(param1.x + (this.step_len - Math.abs(param2.x - param1.x) % this.step_len));
    }
    if (param2.y > param1.y) {
      _loc5_ = int(param1.y - (this.step_len - Math.abs(param2.y - param1.y) % this.step_len));
    }
    else {
      _loc5_ = int(param1.y + (this.step_len - Math.abs(param2.y - param1.y) % this.step_len));
    }
    this.setOut_point = new PathAstarPoint(_loc4_, _loc5_);
    this.current_point = this.setOut_point;
    this.hittest = param3;
    this.init();
    this.findPath();
    return this.path_arr;
  }

  init(): void {
    this.open_list = new Array();
    this.close_list = new Array();
    this.path_arr = new Array();
  }

  findPath(): void {
    var _loc2_: any[] = null;
    var _loc3_: number = NaN;
    var _loc4_: number = NaN;
    var _loc5_: number = NaN;
    var _loc6_: number = 0;
    this.open_list.push(this.setOut_point);
    var _loc1_: boolean = true;
    while (this.open_list.length > 0 && _loc1_) {
      this.current_point = this.open_list.shift();
      if (this.current_point.x == this.aim_point.x && this.current_point.y == this.aim_point.y) {
        _loc1_ = false;
        this.aim_point = _loc2_[_loc6_];
        this.aim_point.source_point = this.current_point;
        break;
      }
      _loc2_ = new Array();
      _loc2_ = this.createNode(this.current_point);
      _loc3_ = 0;
      _loc4_ = 0;
      _loc5_ = 0;
      _loc6_ = 0;
      while (_loc6_ < _loc2_.length) {
        if (_loc2_[_loc6_].x == this.aim_point.x && _loc2_[_loc6_].y == this.aim_point.y) {
          _loc1_ = false;
          this.aim_point = _loc2_[_loc6_];
          this.aim_point.source_point = this.current_point;
          break;
        }
        if (this.existInArray(this.open_list, _loc2_[_loc6_]) == -1 && this.existInArray(this.close_list, _loc2_[_loc6_]) == -1) {
          if (!this.hittest.isHit(_loc2_[_loc6_])) {
            _loc2_[_loc6_].source_point = this.current_point;
            _loc3_ = this.getEvaluateG(_loc2_[_loc6_]);
            _loc5_ = this.getEvaluateH(_loc2_[_loc6_]);
            this.setEvaluate(_loc2_[_loc6_], _loc3_, _loc5_);
            this.open_list.push(_loc2_[_loc6_]);
          }
        }
        else if (this.existInArray(this.open_list, _loc2_[_loc6_]) != -1) {
          _loc3_ = this.getEvaluateG(_loc2_[_loc6_]);
          _loc5_ = this.getEvaluateH(_loc2_[_loc6_]);
          _loc4_ = _loc3_ + _loc5_;
          if (_loc4_ < _loc2_[_loc6_].f) {
            _loc2_[_loc6_].source_point = this.current_point;
            this.setEvaluate(_loc2_[_loc6_], _loc3_, _loc5_);
          }
        }
        else {
          _loc3_ = this.getEvaluateG(_loc2_[_loc6_]);
          _loc5_ = this.getEvaluateH(_loc2_[_loc6_]);
          _loc4_ = _loc3_ + _loc5_;
          if (_loc4_ < _loc2_[_loc6_].f) {
            _loc2_[_loc6_].source_point = this.current_point;
            this.setEvaluate(_loc2_[_loc6_], _loc3_, _loc5_);
            this.open_list.push(_loc2_[_loc6_]);
            this.close_list.splice(this.existInArray(this.close_list, _loc2_[_loc6_]), 1);
          }
        }
        _loc6_++;
      }
      this.close_list.push(this.current_point);
      this.open_list.sortOn("f", Array.NUMERIC);
      if (this.open_list.length > 30) {
        this.open_list = this.open_list.slice(0, 30);
      }
    }
    this.createPath();
  }

  createPath(): void {
    var _loc1_: PathAstarPoint = new PathAstarPoint();
    _loc1_ = this.aim_point;
    while (_loc1_ != this.setOut_point) {
      this.path_arr.unshift(_loc1_);
      if (_loc1_.source_point == null) {
        this.path_arr = new Array();
        this.path_arr.push(this.record_start_point, this.record_start_point);
      }
      continue;
      _loc1_ = _loc1_.source_point;
      return;
    }
    this.path_arr.splice(0, 0, this.record_start_point);
  }

  setEvaluate(param1: PathAstarPoint, param2: number, param3: number): void {
    param2 = +param2; param3 = +param3;
    param1.g = int(param2);
    param1.h = int(param3);
    param1.f = param1.g + param1.h;
  }

  getEvaluateG(param1: PathAstarPoint): number {
    var _loc2_: number = 0;
    if (this.current_point.x == param1.x || this.current_point.y == param1.y) {
      _loc2_ = 10;
    }
    else {
      _loc2_ = 14;
    }
    return int(_loc2_ + this.current_point.g);
  }

  getEvaluateH(param1: PathAstarPoint): number {
    return int(Math.abs(this.aim_point.x - param1.x) * 10 + Math.abs(this.aim_point.y - param1.y) * 10);
  }

  createNode(param1: PathAstarPoint): any[] {
    var _loc2_: any[] = new Array();
    _loc2_.push(new PathAstarPoint(param1.x, param1.y - this.step_len));
    _loc2_.push(new PathAstarPoint(param1.x - this.step_len, param1.y));
    _loc2_.push(new PathAstarPoint(param1.x + this.step_len, param1.y));
    _loc2_.push(new PathAstarPoint(param1.x, param1.y + this.step_len));
    _loc2_.push(new PathAstarPoint(param1.x - this.step_len, param1.y - this.step_len));
    _loc2_.push(new PathAstarPoint(param1.x + this.step_len, param1.y - this.step_len));
    _loc2_.push(new PathAstarPoint(param1.x - this.step_len, param1.y + this.step_len));
    _loc2_.push(new PathAstarPoint(param1.x + this.step_len, param1.y + this.step_len));
    return _loc2_;
  }

  existInArray(param1: any[], param2: PathAstarPoint): number {
    var _loc3_: number = -1;
    var _loc4_: number = 0;
    while (_loc4_ < param1.length) {
      if (param1[_loc4_].x == param2.x && param1[_loc4_].y == param2.y) {
        _loc3_ = _loc4_;
        break;
      }
      _loc4_++;
    }
    return _loc3_;
  }

}
$class(PathAstarSearcher, "ddt.view.scenePathSearcher.PathAstarSearcher", {
  implements: [PathIPathSearcher],
  fields(this: PathAstarSearcher) {
    this.open_list ??= null;
    this.close_list ??= null;
    this.path_arr ??= null;
    this.setOut_point ??= null;
    this.aim_point ??= null;
    this.current_point ??= null;
    this.step_len ??= 0;
    this.hittest ??= null;
    this.record_start_point ??= null;
  },
});
