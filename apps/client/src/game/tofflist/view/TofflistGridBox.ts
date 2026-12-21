// Gerado de `tofflist/view/TofflistGridBox.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int, uint } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { TofflistOrderList } from "./TofflistOrderList";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { Point } from "@ddt/flash/geom/Point";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class TofflistGridBox extends Sprite {
  declare _resourceArr: any[];
  declare _styleLinkArr: any[];
  declare _gridBg: ScaleFrameImage;
  declare _gridBgIdArr: any[];
  declare _orderList: TofflistOrderList;

  constructor() {
    super();
    $init(this);
    this._gridBgIdArr = [1, 2, 1, 4, 1, 5, 6, 5, 5, 4, 3, 4, 3, 8, 7, 8, 8];
    this._gridBg = ComponentFactory.Instance.creatComponentByStylename("toffilist.GridBg");
    this.addChild(this._gridBg);
    this._orderList = new TofflistOrderList();
    this._orderList.y = 25;
    this.addChild(this._orderList);
  }

  get orderList(): TofflistOrderList {
    return this._orderList;
  }

  dispose(): void {
    var _loc1_: DisplayObject = null;
    var _loc2_: number = 0;
    var _loc3_: number = uint(this._resourceArr.length);
    while (_loc2_ < _loc3_) {
      _loc1_ = this._resourceArr[_loc2_].dis;
      ObjectUtils.disposeObject(_loc1_);
      _loc1_ = null;
      this._resourceArr[_loc2_] = null;
      _loc2_++;
    }
    this._resourceArr = null;
    this._styleLinkArr = null;
    this._gridBgIdArr = null;
    ObjectUtils.disposeAllChildren(this);
    this._gridBg = null;
    this._orderList = null;
  }

  set resourceLink(param1: string) {
    var _loc2_: DisplayObject = null;
    var _loc6_: any = null;
    this._resourceArr = [];
    var _loc3_: any[] = param1.replace(/(\s*)|(\s*$)/g, "").split("|");
    var _loc4_: number = 0;
    var _loc5_: number = uint(_loc3_.length);
    while (_loc4_ < _loc5_) {
      _loc6_ = {};
      _loc6_.id = _loc3_[_loc4_].split("#")[0];
      _loc6_.className = _loc3_[_loc4_].split("#")[1];
      _loc2_ = ComponentFactory.Instance.creat(_loc6_.className);
      this.addChild(_loc2_);
      _loc6_.dis = _loc2_;
      this._resourceArr.push(_loc6_);
      _loc4_++;
    }
  }

  set setAllStyleXY(param1: string) {
    this._styleLinkArr = param1.replace(/(\s*)|(\s*$)/g, "").split("~");
    this.updateStyleXY(0);
  }

  updateStyleXY(param1: number = 0): void {
    param1 |= 0;
    var _loc8_: Point = null;
    var _loc2_: DisplayObject = null;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc7_: number = 0;
    _loc8_ = null;
    var _loc5_: number = uint(this._resourceArr.length);
    _loc3_ = 0;
    while (_loc3_ < _loc5_) {
      _loc2_ = this._resourceArr[_loc3_].dis;
      _loc2_.visible = false;
      _loc3_++;
    }
    var _loc6_: any[] = this._styleLinkArr[param1].split("|");
    _loc5_ = uint(_loc6_.length);
    _loc3_ = 0;
    while (_loc3_ < _loc5_) {
      _loc2_ = null;
      _loc7_ = int(_loc6_[_loc3_].split("#")[0]);
      _loc4_ = 0;
      while (_loc4_ < this._resourceArr.length) {
        if (_loc7_ == this._resourceArr[_loc4_].id) {
          _loc2_ = this._resourceArr[_loc4_].dis;
          break;
        }
        _loc4_++;
      }
      if (_loc2_) {
        _loc8_ = new Point();
        _loc8_.x = Number(_loc6_[_loc3_].split("#")[1].split(",")[0]);
        _loc8_.y = Number(_loc6_[_loc3_].split("#")[1].split(",")[1]);
        _loc2_.x = _loc8_.x;
        _loc2_.y = _loc8_.y;
        _loc2_.visible = true;
      }
      _loc3_++;
    }
    this._gridBg.setFrame(this._gridBgIdArr[param1]);
  }

}
$class(TofflistGridBox, "tofflist.view.TofflistGridBox", {
  implements: [Disposeable],
  fields(this: TofflistGridBox) {
    this._resourceArr ??= null;
    this._styleLinkArr ??= null;
    this._gridBg ??= null;
    this._gridBgIdArr ??= null;
    this._orderList ??= null;
  },
  describe: "a:orderList:tofflist.view::TofflistOrderList:readonly;a:resourceLink:String:writeonly;a:setAllStyleXY:String:writeonly",
});
