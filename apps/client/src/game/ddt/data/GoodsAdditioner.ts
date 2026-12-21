// Gerado de `ddt/data/GoodsAdditioner.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Point } from "@ddt/flash/geom/Point";
import type { GoodsAdditionAnalyer } from "./analyze/GoodsAdditionAnalyer";

export class GoodsAdditioner {
  declare _additionArr: any[];

  static _instance: GoodsAdditioner = null;

  constructor() {
    $init(this);
  }

  static get Instance(): GoodsAdditioner {
    if (GoodsAdditioner._instance == null) {
      GoodsAdditioner._instance = new GoodsAdditioner();
    }
    return GoodsAdditioner._instance;
  }

  addGoodsAddition(param1: GoodsAdditionAnalyer): void {
    this._additionArr = param1.additionArr;
  }

  getpropertySuccessRate(param1: number, param2: number, param3: number, param4: number): Point {
    param1 |= 0; param2 |= 0; param3 |= 0; param4 |= 0;
    if (param1 != 17) {
      param2 = 0;
    }
    param3 += 1;
    if (this._additionArr == null) {
      return null;
    }
    var _loc5_: Point = new Point();
    var _loc6_: any[] = new Array();
    var _loc7_: any[] = new Array();
    _loc6_ = this._additionArr;
    var _loc8_: number = 0;
    while (_loc8_ < _loc6_.length) {
      if (_loc6_[_loc8_].ItemCatalog == param1) {
        _loc7_.push(_loc6_[_loc8_]);
      }
      _loc8_++;
    }
    _loc6_ = _loc7_;
    _loc7_ = new Array();
    _loc8_ = 0;
    while (_loc8_ < _loc6_.length) {
      if (_loc6_[_loc8_].SubCatalog == param2) {
        _loc7_.push(_loc6_[_loc8_]);
      }
      _loc8_++;
    }
    _loc6_ = _loc7_;
    _loc7_ = new Array();
    _loc8_ = 0;
    while (_loc8_ < _loc6_.length) {
      if (_loc6_[_loc8_].StrengthenLevel == param3) {
        _loc7_.push(_loc6_[_loc8_]);
      }
      _loc8_++;
    }
    _loc6_ = _loc7_;
    _loc7_ = new Array();
    _loc8_ = 0;
    while (_loc8_ < _loc6_.length) {
      if (_loc6_[_loc8_].FailtureTimes == param4) {
        _loc5_.x = Number(_loc6_[_loc8_].PropertyPlus);
        _loc5_.y = Number(_loc6_[_loc8_].SuccessRatePlus);
      }
      _loc8_++;
    }
    return _loc5_;
  }

}
$class(GoodsAdditioner, "ddt.data.GoodsAdditioner", {
  fields(this: GoodsAdditioner) {
    this._additionArr ??= null;
  },
});
