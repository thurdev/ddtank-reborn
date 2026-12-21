// Gerado de `auctionHouse/view/AuctionCellViewII.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { LinkedBagCell } from "../../bagAndInfo/cell/LinkedBagCell";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { Point } from "@ddt/flash/geom/Point";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { DragEffect } from "../../bagAndInfo/cell/DragEffect";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";

export class AuctionCellViewII extends LinkedBagCell {
  static readonly SELECT_BID_GOOD: string = "selectBidGood";
  static readonly SELECT_GOOD: string = "selectGood";

  constructor() {
    var _loc1_: Sprite = new Sprite();
    _loc1_.addChild(ComponentFactory.Instance.creatBitmap("asset.auctionHouse.StripGoodsCellBG"));
    super(_loc1_);
    this.tipDirctions = "7,5,2,6,4,1";
    this.PicPos = new Point(2, 1);
  }

  createChildren(): void {
    super.createChildren();
    this._tbxCount = null;
  }

  dragDrop(param1: DragEffect): void {
  }

  onMouseClick(param1: MouseEvent): void {
  }

  onMouseOver(param1: MouseEvent): void {
  }

  onMouseOut(param1: MouseEvent): void {
  }

  dispose(): void {
    super.dispose();
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(AuctionCellViewII, "auctionHouse.view.AuctionCellViewII");
