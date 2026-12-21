// Gerado de `game/view/buff/FightBuffBar.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { BuffCell } from "./BuffCell";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { FightBuffInfo } from "../../../ddt/data/FightBuffInfo";

export class FightBuffBar extends Sprite {
  declare _buffCells: BuffCell[];

  constructor() {
    super();
    $init(this);
    this.mouseEnabled = false;
    this.mouseChildren = false;
  }

  clearBuff(): void {
    var _loc1_: BuffCell = null;
    for (_loc1_ of $each(this._buffCells)) {
      _loc1_.clearSelf();
    }
  }

  drawBuff(): void {
  }

  update(param1: FightBuffInfo[]): void {
    var _loc5_: BuffCell = null;
    var _loc4_: number = 0;
    _loc5_ = null;
    this.clearBuff();
    var _loc2_: number = param1.length;
    _loc4_ = 0;
    while (_loc4_ < _loc2_) {
      if (_loc4_ + 1 > this._buffCells.length) {
        _loc5_ = new BuffCell();
        this._buffCells.push(_loc5_);
      }
      else {
        _loc5_ = this._buffCells[_loc4_];
      }
      _loc5_.setInfo(param1[_loc4_]);
      _loc5_.x = (_loc4_ & 3) * 24;
      _loc5_.y = -(_loc4_ >> 2) * 24;
      this.addChild(_loc5_);
      _loc4_++;
    }
  }

  dispose(): void {
    var _loc1_: BuffCell = this._buffCells.shift();
    while (_loc1_) {
      ObjectUtils.disposeObject(_loc1_);
      _loc1_ = this._buffCells.shift();
    }
    this._buffCells = null;
  }

}
$class(FightBuffBar, "game.view.buff.FightBuffBar", {
  implements: [Disposeable],
  fields(this: FightBuffBar) {
    this._buffCells ??= null;
    this._buffCells = [];
  },
});
