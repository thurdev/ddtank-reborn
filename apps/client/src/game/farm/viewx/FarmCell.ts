// Gerado de `farm/viewx/FarmCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $is, $m, $pre } from "@ddt/flash/as3";
import { BaseCell } from "../../bagAndInfo/cell/BaseCell";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { DragManager } from "../../ddt/manager/DragManager";
import { DragEffect } from "../../bagAndInfo/cell/DragEffect";
import { FarmFieldBlock } from "./FarmFieldBlock";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { Sprite } from "@ddt/flash/display/Sprite";

export class FarmCell extends BaseCell {
  declare _bgbmp: ScaleBitmapImage;
  declare _manureNum: FilterFrameText;
  declare _invInfo: InventoryItemInfo;
  declare _continueDrag: boolean;
  declare _contentData: BitmapData;

  constructor() {
    var $pre__bgbmp: ScaleBitmapImage = null;
    $pre__bgbmp = ComponentFactory.Instance.creatComponentByStylename("asset.farm.cropIconBg");
    super(...$pre(new.target, { "_bgbmp": $pre__bgbmp }, [$pre__bgbmp]) as [any]);
    this.buttonMode = true;
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overFilter"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__outFilter"));
  }

  __outFilter(param1: MouseEvent): void {
    this.filters = null;
  }

  __overFilter(param1: MouseEvent): void {
    this.filters = ComponentFactory.Instance.creatFilters("lightFilter");
  }

  createChildren(): void {
    super.createChildren();
    this._manureNum = ComponentFactory.Instance.creatComponentByStylename("farm.seedSelect.cropNum");
  }

  get itemInfo(): InventoryItemInfo {
    return this._invInfo;
  }

  set itemInfo(param1: InventoryItemInfo) {
    super.info = param1;
    this._invInfo = param1;
    if (param1) {
      this._manureNum.text = param1.Count.toString();
      this.addChild(this._manureNum);
    }
  }

  dragStart(): void {
    if (this._info && this.stage && this._allowDrag) {
      if (DragManager.startDrag(this, this._invInfo, this.createDragImg(), this.stage.mouseX, this.stage.mouseY, DragEffect.MOVE, false, false, false, false, false, null, 0, true)) {
        this.locked = true;
      }
    }
  }

  createContentComplete(): void {
    super.createContentComplete();
    this._contentData = new BitmapData(this._pic.width / this._pic.scaleX, this._pic.height / this._pic.scaleY, true, 0);
    this._contentData.draw(this._pic);
  }

  dragStop(param1: DragEffect): void {
    if ($is(param1.target, FarmFieldBlock)) {
      this.dragStart();
    }
  }

  createDragImg(): DisplayObject {
    var _loc1_: Bitmap = null;
    if (this._pic && this._pic.width > 0 && this._pic.height > 0) {
      _loc1_ = new Bitmap(this._contentData.clone(), "auto", true);
      _loc1_.width = 35;
      _loc1_.height = 35;
      return _loc1_;
    }
    return null;
  }

  updateSize(param1: Sprite): void {
    if (param1) {
      param1.width = this._contentWidth - 20;
      param1.height = this._contentHeight - 20;
      if (this._picPos != null) {
        param1.x = this._picPos.x;
      }
      else {
        param1.x = Math.abs(param1.width - this._contentWidth) / 2;
      }
      if (this._picPos != null) {
        param1.y = this._picPos.y;
      }
      else {
        param1.y = Math.abs(param1.height - this._contentHeight) / 2;
      }
    }
  }

  updateSizeII(param1: Sprite): void {
    param1.x = 13;
    param1.y = 10;
  }

}
$class(FarmCell, "farm.viewx.FarmCell", {
  fields(this: FarmCell) {
    this._bgbmp ??= null;
    this._manureNum ??= null;
    this._invInfo ??= null;
    this._continueDrag ??= false;
    this._contentData ??= null;
  },
  describe: "a:itemInfo:ddt.data.goods::InventoryItemInfo:readwrite",
});
