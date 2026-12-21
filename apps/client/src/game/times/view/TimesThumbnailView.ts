// Gerado de `times/view/TimesThumbnailView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { TimesThumbnailPoint } from "./TimesThumbnailPoint";
import { SelectedButtonGroup } from "../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { TimesPicInfo } from "../data/TimesPicInfo";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { TimesController } from "../TimesController";

export class TimesThumbnailView extends Sprite {
  declare _controller: TimesController;
  declare _pointArr: TimesThumbnailPoint[];
  declare _spacing: number;
  declare _pointGroup: SelectedButtonGroup;
  declare _pointIdx: number;

  constructor(param1: TimesController) {
    super();
    $init(this);
    this._controller = param1;
    this.init();
  }

  init(): void {
    var _loc9_: TimesThumbnailPoint = null;
    var _loc3_: number = 0;
    var _loc7_: number = 0;
    var _loc8_: TimesPicInfo = null;
    _loc9_ = null;
    this._pointGroup = new SelectedButtonGroup();
    this._pointArr = [];
    var _loc1_: number[] = [];
    var _loc2_: number = 0;
    var _loc4_: any[] = this._controller.model.contentInfos;
    var _loc5_: number = 0;
    while (_loc5_ < _loc4_.length) {
      _loc1_.push(_loc4_[_loc5_].length);
      _loc3_ += _loc1_[_loc5_];
      _loc5_++;
    }
    if (_loc3_ != 0) {
      this._spacing = int(360 / (_loc3_ - 1));
    }
    var _loc6_: number = 0;
    while (_loc6_ < _loc4_.length) {
      _loc7_ = 0;
      while (_loc7_ < _loc1_[_loc6_]) {
        _loc8_ = new TimesPicInfo();
        _loc8_.targetCategory = _loc6_;
        _loc8_.targetPage = _loc7_;
        _loc9_ = new TimesThumbnailPoint(_loc8_);
        _loc9_.tipStyle = "times.view.TimesThumbnailPointTip";
        _loc9_.tipDirctions = "0";
        _loc9_.tipGapV = 10;
        _loc9_.tipData = { "isRevertTip": Boolean(_loc2_ > _loc3_ / 2), "category": _loc6_, "page": _loc7_ };
        _loc9_.x = _loc2_++ * this._spacing;
        this._pointGroup.addSelectItem(_loc9_);
        this.addChild(_loc9_);
        this._pointArr.push(_loc9_);
        _loc7_++;
      }
      _loc6_++;
    }
    this._pointGroup.selectIndex = 0;
  }

  set pointIdx(param1: number) {
    param1 |= 0;
    if (this._pointIdx == param1) {
      return;
    }
    this._pointArr[this._pointIdx].pointPlay("rollOut");
    this._pointIdx = param1;
    this._pointArr[this._pointIdx].pointStop("selected");
    this._pointGroup.selectIndex = this._pointIdx;
  }

  dispose(): void {
    this._controller = null;
    ObjectUtils.disposeObject(this._pointGroup);
    this._pointGroup = null;
    this._pointArr = null;
    this._controller = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(TimesThumbnailView, "times.view.TimesThumbnailView", {
  implements: [Disposeable],
  fields(this: TimesThumbnailView) {
    this._controller ??= null;
    this._pointArr ??= null;
    this._spacing ??= 0;
    this._pointGroup ??= null;
    this._pointIdx ??= 0;
  },
  describe: "a:pointIdx:int:writeonly",
});
