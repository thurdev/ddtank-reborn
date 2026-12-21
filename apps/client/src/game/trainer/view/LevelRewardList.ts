// Gerado de `trainer/view/LevelRewardList.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import type { BaseCell } from "../../bagAndInfo/cell/BaseCell";

export class LevelRewardList extends Sprite {
  declare _cells: BaseCell[];

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    this._cells = [];
  }

  addCell(param1: BaseCell): void {
    this._cells.push(param1);
    this.addChild(param1);
    this.arrangeCell();
  }

  arrangeCell(): void {
    var _loc1_: number = 0;
    _loc1_ = 0;
    _loc1_ = 0;
    while (_loc1_ < this._cells.length) {
      this._cells[_loc1_].scaleX = this._cells[_loc1_].scaleY = 1;
      if (_loc1_ == 0) {
        this.addChild(this._cells[0]);
        this._cells[0].x = this._cells[0].y = 0;
      }
      else {
        this.addChild(this._cells[_loc1_]);
        this._cells[_loc1_].x = this._cells[_loc1_ - 1].x + this._cells[_loc1_ - 1].width + 20;
      }
      _loc1_++;
    }
  }

  disopse(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._cells.length) {
      this._cells[_loc1_].dispose();
      _loc1_++;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(LevelRewardList, "trainer.view.LevelRewardList", {
  fields(this: LevelRewardList) {
    this._cells ??= null;
  },
});
