// Gerado de `trainer/view/LevelRewardCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseCell } from "../../bagAndInfo/cell/BaseCell";
import { CellContentCreator } from "../../bagAndInfo/cell/CellContentCreator";
import { EquipType } from "../../ddt/data/EquipType";
import { TweenMax } from "../../com/greensock/TweenMax";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";
import type { Sprite } from "@ddt/flash/display/Sprite";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";

export class LevelRewardCell extends BaseCell {
  constructor(param1: ItemTemplateInfo = null) {
    super(null, param1, false, true);
  }

  createChildren(): void {
    this._pic = new CellContentCreator();
    this._pic.mouseEnabled = false;
  }

  updateSize(param1: Sprite): void {
    if (param1) {
      this._pic.width = this.getSize();
      this._pic.height = this.getSize();
      this._pic.x = -this.getSize() * 0.5;
      this._pic.y = -this.getSize() * 0.5;
    }
  }

  getSize(): number {
    return this.info.CategoryID == EquipType.FRIGHTPROP ? Number(Number(42)) : Number(Number(48));
  }

  get height(): number {
    return 48;
  }

  get width(): number {
    return 48;
  }

  onMouseOver(param1: MouseEvent): void {
    this.scaleY = 1.3;
    this.scaleX = 1.3;
    this.showEffect();
  }

  onMouseOut(param1: MouseEvent): void {
    this.scaleY = 1;
    this.scaleX = 1;
    this.hideEffect();
  }

  showEffect(): void {
    TweenMax.to(this, 0.5, { "repeat": -1, "yoyo": true, "glowFilter": { "color": 16777011, "alpha": 1, "blurX": 8, "blurY": 8, "strength": 3 } });
  }

  hideEffect(): void {
    TweenMax.killChildTweensOf(this.parent, false);
    this.filters = null;
    this._pic.width = this._pic.height = this.getSize();
    this._pic.x = this._pic.y = -this.getSize() * 0.5;
  }

}
$class(LevelRewardCell, "trainer.view.LevelRewardCell", {
  describe: "a:height:Number:readonly;a:width:Number:readonly",
});
