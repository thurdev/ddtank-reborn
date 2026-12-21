// Gerado de `ddt/manager/DropGoodsManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, int } from "@ddt/flash/as3";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { Point } from "@ddt/flash/geom/Point";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { BaseCell } from "../../bagAndInfo/cell/BaseCell";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { Sprite } from "@ddt/flash/display/Sprite";
import { setTimeout, clearTimeout } from "@ddt/flash/utils/functions";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { TweenVars } from "../data/TweenVars";
import { TimelineLite } from "../../com/greensock/TimelineLite";
import { TweenMax } from "../../com/greensock/TweenMax";
import { Sine } from "../../com/greensock/easing/Sine";
import { MovieClipWrapper } from "../../road7th/utils/MovieClipWrapper";
import { SoundManager } from "./SoundManager";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { ClassUtils } from "../../com/pickgliss/utils/ClassUtils";
import type { DisplayObjectContainer } from "@ddt/flash/display/DisplayObjectContainer";
import type { ItemTemplateInfo } from "../data/goods/ItemTemplateInfo";
import type { InventoryItemInfo } from "../data/goods/InventoryItemInfo";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class DropGoodsManager {
  declare parentContainer: DisplayObjectContainer;
  declare beginPoint: Point;
  declare endPoint: Point;
  declare goodsList: ItemTemplateInfo[];
  declare timeOutIdArr: any[];
  declare tweenArr: any[];
  declare intervalId: number;
  declare goodsTipList: ItemTemplateInfo[];
  declare _info: InventoryItemInfo;

  static _isEmailAniam: boolean = true;

  constructor(param1: Point, param2: Point) {
    $init(this);
    this.parentContainer = StageReferance.stage;
    this.beginPoint = param1;
    this.endPoint = param2;
    this.goodsList = [];
    this.goodsTipList = [];
    this.timeOutIdArr = new Array();
    this.tweenArr = new Array();
  }

  static play(param1: any[], param2: Point = null, param3: Point = null, param4: boolean = false): void {
    var _loc7_: ItemTemplateInfo = null;
    var _loc8_: BaseCell = null;
    var _loc9_: number = 0;
    DropGoodsManager._isEmailAniam = param4;
    if (param2 == null) {
      param2 = ComponentFactory.Instance.creatCustomObject("dropGoodsManager.beginPoint");
    }
    if (param3 == null) {
      param3 = ComponentFactory.Instance.creatCustomObject("dropGoodsManager.bagPoint");
    }
    var _loc5_: DropGoodsManager = new DropGoodsManager(param2, param3);
    _loc5_.setGoodsList(param1);
    var _loc6_: number = 0;
    while (_loc6_ < _loc5_.goodsList.length) {
      _loc7_ = _loc5_.goodsList[_loc6_];
      _loc8_ = new BaseCell(new Sprite(), _loc7_);
      _loc8_.setContentSize(48, 48);
      _loc9_ = setTimeout($m(_loc5_, "packUp"), 200 + _loc6_ * 200, _loc8_, $m(_loc5_, "onCompletePackUp"));
      _loc5_.timeOutIdArr.push(_loc9_);
      _loc6_++;
    }
  }

  onPetCompletePackUp(param1: DisplayObject): void {
    ObjectUtils.disposeObject(param1);
    this.dispose();
  }

  packUp(param1: DisplayObject, param2: Function): void {
    clearTimeout(this.timeOutIdArr.shift());
    param1.x = this.beginPoint.x;
    param1.y = this.beginPoint.y;
    param1.alpha = 0.5;
    param1.scaleX = 0.85;
    param1.scaleY = 0.85;
    this.parentContainer.addChild(param1);
    var _loc3_: Point = this.endPoint;
    var _loc4_: Point = new Point(this.beginPoint.x - (this.beginPoint.x - _loc3_.x) / 2, this.beginPoint.y - 100);
    var _loc5_: Point = new Point(_loc4_.x - (_loc4_.x - this.beginPoint.x) / 2, this.beginPoint.y - 60);
    var _loc6_: Point = new Point(_loc3_.x - (_loc3_.x - _loc4_.x) / 2, this.beginPoint.y + 30);
    var _loc7_: TweenVars = $as(ComponentFactory.Instance.creatCustomObject("dropGoodsManager.tweenVars1"), TweenVars);
    var _loc8_: TweenVars = $as(ComponentFactory.Instance.creatCustomObject("dropGoodsManager.tweenVars2"), TweenVars);
    var _loc9_: TimelineLite = new TimelineLite();
    _loc9_.append(TweenMax.to(param1, _loc7_.duration, { "alpha": _loc7_.alpha, "scaleX": _loc7_.scaleX, "scaleY": _loc7_.scaleY, "bezierThrough": [{ "x": _loc5_.x, "y": _loc5_.y }, { "x": _loc4_.x, "y": _loc4_.y }], "ease": $m(Sine, "easeInOut") }));
    _loc9_.append(TweenMax.to(param1, _loc8_.duration, { "alpha": _loc8_.alpha, "scaleX": _loc8_.scaleX, "scaleY": _loc8_.scaleY, "bezierThrough": [{ "x": _loc6_.x, "y": _loc6_.y }, { "x": _loc3_.x, "y": _loc3_.y }], "ease": $m(Sine, "easeInOut"), "onComplete": param2, "onCompleteParams": [param1] }));
    this.tweenArr.push(_loc9_);
  }

  onCompletePackUp(param1: DisplayObject): void {
    var _loc2_: MovieClipWrapper = null;
    var _loc3_: MovieClipWrapper = null;
    if (param1 && this.parentContainer.contains(param1)) {
      ObjectUtils.disposeObject(param1);
      param1 = null;
    }
    /*if(_isEmailAniam)
    {
    _loc2_ = this.getEmailAniam();
    if(_loc2_.movie)
    {
    this.parentContainer.addChild(_loc2_.movie);
    }
    }
    else
    {
    _loc3_ = this.getBagAniam();
    if(_loc3_.movie)
    {
    this.parentContainer.addChild(_loc3_.movie);
    }
    }*/
    SoundManager.instance.play("008");
    if (this.tweenArr.length > 0) {
      this.tweenArr.shift().clear();
    }
    else {
      this.dispose();
    }
  }

  getBagAniam(): MovieClipWrapper {
    var _loc1_: MovieClip = null;
    _loc1_ = $as(ClassUtils.CreatInstance("asset.toolbar.bagMCAsset"), MovieClip);
    var _loc2_: Point = ComponentFactory.Instance.creatCustomObject("dropGoods.bagPoint");
    _loc1_.x = _loc2_.x;
    _loc1_.y = _loc2_.y;
    var _loc3_: MovieClipWrapper = new MovieClipWrapper(_loc1_, true, true);
    return _loc3_;
  }

  /*private function getEmailAniam() : MovieClipWrapper
  {
  var _loc2_:Point = null;
  var _loc1_:MovieClip = ClassUtils.CreatInstance("asset.toolbar.mailMCAsset") as MovieClip;
  _loc2_ = ComponentFactory.Instance.creatCustomObject("dropGoods.emailPoint");
  _loc1_.x = _loc2_.x;
  _loc1_.y = _loc2_.y;
  var _loc3_:MovieClipWrapper = new MovieClipWrapper(_loc1_,true,true);
  return _loc3_;
  }*/
  setGoodsList(param1: any[]): void {
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    var _loc7_: any = null;
    var _loc8_: number = 0;
    var _loc9_: number = 0;
    var _loc2_: any[] = new Array();
    _loc3_ = 0;
    while (_loc3_ < param1.length) {
      _loc4_ = 0;
      while (true) {
        if (_loc4_ >= this.goodsList.length) {
          _loc6_ = 0;
          _loc7_ = new Object();
          _loc4_ = 0;
          while (_loc4_ < param1.length) {
            if (param1[_loc3_].TemplateID == param1[_loc4_].TemplateID) {
              _loc6_++;
            }
            _loc4_++;
          }
          _loc7_.item = param1[_loc3_];
          _loc7_.count = _loc6_;
          _loc2_.push(_loc7_);
          break;
        }
        if (param1[_loc3_].TemplateID == this.goodsList[_loc4_].TemplateID) {
          break;
        }
        _loc4_++;
      }
      _loc3_++;
    }
    if (_loc2_.length > 7) {
      _loc3_ = 0;
      while (_loc3_ < _loc2_.length && _loc3_ < 10) {
        this.goodsList.push(_loc2_[_loc3_].item);
        _loc3_++;
      }
    }
    else {
      _loc3_ = 0;
      while (_loc3_ < _loc2_.length) {
        _loc8_ = int(_loc2_[_loc3_].count);
        if (_loc8_ == 1) {
          this.goodsList.push(_loc2_[_loc3_].item);
        }
        else if (_loc8_ > 1 && _loc8_ <= 3) {
          _loc5_ = int(Math.random() * 2 + 2);
          _loc9_ = 0;
          while (_loc9_ < _loc5_) {
            this.goodsList.push(_loc2_[_loc3_].item);
            _loc9_++;
          }
        }
        else if (_loc8_ > 3) {
          _loc5_ = int(Math.random() * 3 + 2);
          _loc9_ = 0;
          while (_loc9_ < _loc5_) {
            this.goodsList.push(_loc2_[_loc3_].item);
            _loc9_++;
          }
        }
        _loc3_++;
      }
    }
  }

  dispose(): void {
    this.parentContainer = null;
    this.beginPoint = null;
    this.endPoint = null;
    this.goodsList = null;
    this.timeOutIdArr = null;
    while (this.tweenArr.length > 0) {
      this.tweenArr.shift().clear();
    }
    this.tweenArr = null;
    this.goodsTipList = null;
    this._info = null;
  }

}
$class(DropGoodsManager, "ddt.manager.DropGoodsManager", {
  implements: [Disposeable],
  fields(this: DropGoodsManager) {
    this.parentContainer ??= null;
    this.beginPoint ??= null;
    this.endPoint ??= null;
    this.goodsList ??= null;
    this.timeOutIdArr ??= null;
    this.tweenArr ??= null;
    this.intervalId ??= 0;
    this.goodsTipList ??= null;
    this._info ??= null;
  },
  describe: "v:parentContainer:flash.display::DisplayObjectContainer;v:beginPoint:flash.geom::Point;v:endPoint:flash.geom::Point",
});
