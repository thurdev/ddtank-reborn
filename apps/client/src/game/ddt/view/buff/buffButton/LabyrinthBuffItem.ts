// Gerado de `ddt/view/buff/buffButton/LabyrinthBuffItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../../com/pickgliss/ui/core/Disposeable";
import { BuffInfo } from "../../../data/BuffInfo";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { TimeManager } from "../../../manager/TimeManager";
import { LanguageMgr } from "../../../manager/LanguageMgr";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import type { PropertyWaterBuffIcon } from "../../../../game/view/propertyWaterBuff/PropertyWaterBuffIcon";
import type { FilterFrameText } from "../../../../com/pickgliss/ui/text/FilterFrameText";

export class LabyrinthBuffItem extends Sprite {
  declare _iconList: PropertyWaterBuffIcon[];
  declare _buffDesc: FilterFrameText[];

  constructor(param1: BuffInfo) {
    super();
    $init(this);
    this._iconList = [];
    this._buffDesc = [];
    this.initView(param1);
  }

  initView(param1: BuffInfo): void {
    var _loc3_: FilterFrameText = null;
    _loc3_ = null;
    var _loc2_: PropertyWaterBuffIcon = ComponentFactory.Instance.creat("game.view.propertyWaterBuff.propertyWaterBuffIcon", [param1]);
    this._iconList.push(_loc2_);
    this.addChild(_loc2_);
    _loc3_ = ComponentFactory.Instance.creatComponentByStylename("bagAndInfo.info.GesteField");
    var _loc4_: number = ($as(_loc2_.tipData, BuffInfo)).getLeftTimeByUnit(TimeManager.DAY_TICKS) * 24 * 60 + ($as(_loc2_.tipData, BuffInfo)).getLeftTimeByUnit(TimeManager.HOUR_TICKS) * 60 + ($as(_loc2_.tipData, BuffInfo)).getLeftTimeByUnit(TimeManager.Minute_TICKS);
    _loc3_.text = LanguageMgr.GetTranslation("game.view.propertyWaterBuff.timerII", _loc4_);
    _loc3_.x = _loc2_.x + 47;
    _loc3_.y = _loc2_.y + 7;
    this._buffDesc.push(_loc3_);
    this.addChild(_loc3_);
  }

  dispose(): void {
    var _loc1_: PropertyWaterBuffIcon = null;
    var _loc2_: FilterFrameText = null;
    for (_loc1_ of $each(this._iconList)) {
      ObjectUtils.disposeObject(_loc1_);
      _loc1_ = null;
    }
    for (_loc2_ of $each(this._buffDesc)) {
      ObjectUtils.disposeObject(_loc2_);
      _loc2_ = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(LabyrinthBuffItem, "ddt.view.buff.buffButton.LabyrinthBuffItem", {
  implements: [Disposeable],
  fields(this: LabyrinthBuffItem) {
    this._iconList ??= null;
    this._buffDesc ??= null;
  },
});
