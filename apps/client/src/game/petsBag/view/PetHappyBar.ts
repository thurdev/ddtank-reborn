// Gerado de `petsBag/view/PetHappyBar.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, int } from "@ddt/flash/as3";
import { Component } from "../../com/pickgliss/ui/core/Component";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { PetInfo } from "../../pet/date/PetInfo";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";

export class PetHappyBar extends Component {
  declare SPACE: number;
  declare COUNT: number;
  declare _heartImgVec: Bitmap[];
  declare _info: PetInfo;
  declare _lvTxt: FilterFrameText;

  static readonly petPercentArray: any[] = ["0%", "60%", "80%", "100%"];
  static readonly fullHappyValue: number = 10000;

  constructor() {
    super();
    this._heartImgVec = [];
    this.initView();
  }

  get info(): PetInfo {
    return this._info;
  }

  set info(param1: PetInfo) {
    this._info = param1;
    this.tipData = this._info;
    this.happyStatus = !!Boolean(this._info) ? int(int(this._info.PetHappyStar)) : int(int(0));
    this._lvTxt.text = !!Boolean(this._info) ? this._info.Level.toString() : "";
  }

  gapWidth(): number {
    return this._lvTxt.x + 28;
  }

  initView(): void {
    this._lvTxt = ComponentFactory.Instance.creatComponentByStylename("petsBag.text.Lv");
    this.addChild(this._lvTxt);
  }

  set happyStatus(param1: number) {
    param1 |= 0;
    if (param1 > 0) {
      if (param1 > this.COUNT) {
        param1 = this.COUNT;
      }
      this.update(param1);
    }
    else {
      this.remove();
    }
  }

  update(param1: number): void {
    param1 |= 0;
    var _loc3_: Bitmap = null;
    this.remove();
    var _loc2_: number = 0;
    while (_loc2_ < param1) {
      _loc3_ = ComponentFactory.Instance.creatBitmap("assets.petsBag.heart2");
      this._heartImgVec.push(_loc3_);
      this.addChild(_loc3_);
      if (_loc2_ == 0) {
        _loc3_.x = this.gapWidth() + 2 + _loc2_ * _loc3_.width + this.SPACE;
      }
      else if (_loc2_ == 1) {
        _loc3_.x = this.gapWidth() + 5 + _loc2_ * _loc3_.width + this.SPACE;
      }
      else if (_loc2_ == 2) {
        _loc3_.x = this.gapWidth() + 8 + _loc2_ * _loc3_.width + this.SPACE;
      }
      _loc2_++;
    }
  }

  remove(): void {
    var _loc1_: number = 0;
    var _loc2_: number = this._heartImgVec.length;
    _loc1_ = 0;
    while (_loc1_ < _loc2_) {
      ObjectUtils.disposeObject(this._heartImgVec[_loc1_]);
      _loc1_++;
    }
    this._heartImgVec.splice(0, this._heartImgVec.length);
  }

  dispose(): void {
    this.remove();
    this._heartImgVec = null;
    if (this._lvTxt) {
      ObjectUtils.disposeObject(this._lvTxt);
      this._lvTxt = null;
    }
    super.dispose();
  }

}
$class(PetHappyBar, "petsBag.view.PetHappyBar", {
  implements: [Disposeable],
  fields(this: PetHappyBar) {
    this.SPACE = 2;
    this.COUNT = 3;
    this._heartImgVec ??= null;
    this._info ??= null;
    this._lvTxt ??= null;
  },
  describe: "a:info:pet.date::PetInfo:readwrite",
});
