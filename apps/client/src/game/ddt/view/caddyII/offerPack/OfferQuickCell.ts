// Gerado de `ddt/view/caddyII/offerPack/OfferQuickCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class } from "@ddt/flash/as3";
import { BaseCell } from "../../../../bagAndInfo/cell/BaseCell";
import { ISelectable } from "../../../../com/pickgliss/ui/controls/ISelectable";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { Shape } from "@ddt/flash/display/Shape";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import type { ScaleFrameImage } from "../../../../com/pickgliss/ui/image/ScaleFrameImage";
import type { Point } from "@ddt/flash/geom/Point";

export class OfferQuickCell extends BaseCell {
  declare _mcBg: ScaleFrameImage;
  declare _selected: boolean;

  constructor() {
    var _loc1_: Point = ComponentFactory.Instance.creatCustomObject("offer.quickCellSize");
    var _loc2_: Shape = new Shape();
    _loc2_.graphics.beginFill(16777215, 0);
    _loc2_.graphics.drawRect(0, 0, _loc1_.x, _loc1_.y);
    _loc2_.graphics.endFill();
    super(_loc2_);
    this.tipDirctions = "7,0";
    this.initView();
  }

  initView(): void {
    this._mcBg = ComponentFactory.Instance.creatComponentByStylename("offer.StoreShortcutCellBg");
    this._mcBg.setFrame(1);
    this.addChildAt(this._mcBg, 0);
    this.buttonMode = true;
  }

  set selected(param1: boolean) {
    if (this._selected == param1) {
      return;
    }
    this._selected = param1;
    if (this._selected) {
      this._mcBg.setFrame(2);
    }
    else {
      this._mcBg.setFrame(1);
    }
  }

  get selected(): boolean {
    return this._selected;
  }

  set autoSelect(param1: boolean) {
  }

  asDisplayObject(): DisplayObject {
    return $as(this, DisplayObject);
  }

  showBg(): void {
    this._mcBg.visible = true;
  }

  hideBg(): void {
    this._mcBg.visible = false;
  }

  dispose(): void {
    if (this._mcBg) {
      ObjectUtils.disposeObject(this._mcBg);
    }
    this._mcBg = null;
    super.dispose();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(OfferQuickCell, "ddt.view.caddyII.offerPack.OfferQuickCell", {
  implements: [ISelectable],
  fields(this: OfferQuickCell) {
    this._mcBg ??= null;
    this._selected ??= false;
  },
  describe: "a:selected:Boolean:readwrite;a:autoSelect:Boolean:writeonly",
});
