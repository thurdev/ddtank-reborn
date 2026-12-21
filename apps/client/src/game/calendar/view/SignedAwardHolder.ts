// Gerado de `calendar/view/SignedAwardHolder.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { SignAwardCell } from "./SignAwardCell";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { CalendarModel } from "../CalendarModel";
import type { Point } from "@ddt/flash/geom/Point";
import type { DaylyGiveInfo } from "../../ddt/data/DaylyGiveInfo";

export class SignedAwardHolder extends Sprite {
  declare _back: DisplayObject;
  declare _model: CalendarModel;
  declare _awardCells: SignAwardCell[];

  constructor(param1: CalendarModel) {
    super();
    $init(this);
    this._model = param1;
    this.configUI();
  }

  setAwardsByCount(param1: number): void {
    param1 |= 0;
    var _loc2_: Point = null;
    var _loc3_: number = 0;
    var _loc4_: DaylyGiveInfo = null;
    var _loc5_: SignAwardCell = null;
    _loc2_ = null;
    _loc3_ = 0;
    _loc4_ = null;
    _loc5_ = null;
    this.clean();
    _loc2_ = ComponentFactory.Instance.creatCustomObject("Calendar.Award.cell.TopLeft");
    _loc3_ = 0;
    for (_loc4_ of $each(this._model.awards)) {
      if (_loc4_.AwardDays == param1) {
        _loc5_ = ComponentFactory.Instance.creatCustomObject("SignAwardCell");
        this._awardCells.push(_loc5_);
        _loc5_.info = ItemManager.Instance.getTemplateById(_loc4_.TemplateID);
        _loc5_.x = _loc2_.x + _loc3_ * 132;
        _loc5_.y = _loc2_.y;
        _loc5_.setCount(_loc4_.Count);
        this.addChild(_loc5_);
        _loc3_++;
      }
    }
  }

  clean(): void {
    var _loc1_: SignAwardCell = null;
    var _loc2_: number = 0;
    while (_loc2_ < this._awardCells.length) {
      _loc1_ = $as(this._awardCells[_loc2_], SignAwardCell);
      ObjectUtils.disposeObject(_loc1_);
      _loc1_ = null;
      _loc2_++;
    }
    this._awardCells.splice(0, this._awardCells.length);
  }

  configUI(): void {
    this._back = ComponentFactory.Instance.creatComponentByStylename("Calendar.AwardHolderBack");
    this.addChild(this._back);
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._back);
    this._back = null;
    this.clean();
    this._model = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(SignedAwardHolder, "calendar.view.SignedAwardHolder", {
  implements: [Disposeable],
  fields(this: SignedAwardHolder) {
    this._back ??= null;
    this._model ??= null;
    this._awardCells ??= null;
    this._awardCells = [];
  },
});
