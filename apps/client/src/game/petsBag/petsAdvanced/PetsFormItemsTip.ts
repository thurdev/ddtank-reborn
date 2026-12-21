// Gerado de `petsBag/petsAdvanced/PetsFormItemsTip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ITransformableTip } from "../../com/pickgliss/ui/tip/ITransformableTip";
import { PetsFormItemsTipItem } from "./PetsFormItemsTipItem";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class PetsFormItemsTip extends Sprite {
  declare _bg: ScaleBitmapImage;
  declare _title: FilterFrameText;
  declare _data: any;
  declare _tipWidth: number;
  declare _tipHeight: number;
  declare _rule: ScaleBitmapImage;
  declare _itemVec: PetsFormItemsTipItem[];

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    var _loc2_: PetsFormItemsTipItem = null;
    this._bg = ComponentFactory.Instance.creatComponentByStylename("petsBag.form.petsTip.bg");
    this.addChild(this._bg);
    this._title = ComponentFactory.Instance.creatComponentByStylename("petsBag.form.petsTip.titleTxt");
    this.addChild(this._title);
    this._rule = ComponentFactory.Instance.creatComponentByStylename("HRuleAsset");
    this._rule.width = this._bg.width;
    this.addChild(this._rule);
    PositionUtils.setPos(this._rule, "hall.tip.rule.pos");
    this._itemVec = [];
    var _loc1_: number = 1;
    while (_loc1_ < 5) {
      _loc2_ = new PetsFormItemsTipItem(_loc1_);
      this.addChild(_loc2_);
      this._itemVec.push(_loc2_);
      _loc1_++;
    }
  }

  get tipData(): any {
    return this._data;
  }

  set tipData(param1: any) {
    if (param1 != null) {
      this._data = param1;
      this._title.text = this._data["title"];
      this._itemVec[0].isActive = this._data["isActive"];
      this._itemVec[0].value = this._data["state"];
      this._itemVec[1].value = this._data["activeValue"];
      this._itemVec[2].value = this._data["propertyValue"];
      this._itemVec[3].value = this._data["getValue"];
    }
  }

  get tipWidth(): number {
    return this._tipWidth;
  }

  set tipWidth(param1: number) {
    param1 |= 0;
    this._tipWidth = param1;
  }

  get tipHeight(): number {
    return int(this._bg.height);
  }

  set tipHeight(param1: number) {
    param1 |= 0;
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  dispose(): void {
    var _loc1_: PetsFormItemsTipItem = null;
    ObjectUtils.disposeObject(this._bg);
    this._bg = null;
    ObjectUtils.disposeObject(this._title);
    this._title = null;
    ObjectUtils.disposeObject(this._rule);
    this._rule = null;
    for (_loc1_ of $each(this._itemVec)) {
      ObjectUtils.disposeObject(_loc1_);
      _loc1_ = null;
    }
    this._itemVec = null;
    this._data = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(PetsFormItemsTip, "petsBag.petsAdvanced.PetsFormItemsTip", {
  implements: [ITransformableTip],
  fields(this: PetsFormItemsTip) {
    this._bg ??= null;
    this._title ??= null;
    this._data ??= null;
    this._tipWidth ??= 0;
    this._tipHeight ??= 0;
    this._rule ??= null;
    this._itemVec ??= null;
  },
  describe: "a:tipData:Object:readwrite;a:tipWidth:int:readwrite;a:tipHeight:int:readwrite",
});
