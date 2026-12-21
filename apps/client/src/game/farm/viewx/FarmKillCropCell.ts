// Gerado de `farm/viewx/FarmKillCropCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $is, $m, $pre } from "@ddt/flash/as3";
import { BaseCell } from "../../bagAndInfo/cell/BaseCell";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { DragManager } from "../../ddt/manager/DragManager";
import { DragEffect } from "../../bagAndInfo/cell/DragEffect";
import { FarmFieldBlock } from "./FarmFieldBlock";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { Sprite } from "@ddt/flash/display/Sprite";

export class FarmKillCropCell extends BaseCell {
  declare _bgbmp: BaseButton;
  declare _invInfo: InventoryItemInfo;
  declare _killCropIcon: Bitmap;

  constructor() {
    var $pre__bgbmp: BaseButton = null;
    $pre__bgbmp = ComponentFactory.Instance.creatComponentByStylename("farm.doKillBtn");
    super(...$pre(new.target, { "_bgbmp": $pre__bgbmp }, [$pre__bgbmp]) as [any]);
    this.buttonMode = true;
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overFilter"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__outFilter"));
    this.addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
  }

  setBtnVis(param1: boolean): void {
    this._bgbmp.enable = param1;
    if (param1 == false) {
      this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overFilter"));
      this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__outFilter"));
      this.removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    }
    else {
      this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overFilter"));
      this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__outFilter"));
      this.addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    }
  }

  __clickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.dragStart();
  }

  __outFilter(param1: MouseEvent): void {
    this.filters = null;
    this._bgbmp.x += 15;
  }

  __overFilter(param1: MouseEvent): void {
    this.filters = ComponentFactory.Instance.creatFilters("lightFilter");
    this._bgbmp.x -= 15;
  }

  createChildren(): void {
    super.createChildren();
  }

  get itemInfo(): InventoryItemInfo {
    return this._invInfo;
  }

  set itemInfo(param1: InventoryItemInfo) {
    super.info = param1;
    this._invInfo = param1;
  }

  get killCropIcon(): DisplayObject {
    return new Bitmap(this._killCropIcon.bitmapData.clone(), "auto", true);
  }

  dragStart(): void {
    if (this.stage && this._allowDrag) {
      if (DragManager.startDrag(this, this._invInfo, this.killCropIcon, this.stage.mouseX, this.stage.mouseY, DragEffect.MOVE, false, false, false, false, false, null, 0, true)) {
        this.locked = true;
      }
    }
  }

  dragStop(param1: DragEffect): void {
    if ($is(param1.target, FarmFieldBlock)) {
      this.dragStart();
    }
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

  dispose(): void {
    super.dispose();
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overFilter"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__outFilter"));
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    if (this._bgbmp) {
      ObjectUtils.disposeObject(this._bgbmp);
    }
    this._bgbmp = null;
    if (this._killCropIcon) {
      ObjectUtils.disposeObject(this._killCropIcon);
    }
    this._killCropIcon = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(FarmKillCropCell, "farm.viewx.FarmKillCropCell", {
  fields(this: FarmKillCropCell) {
    this._bgbmp ??= null;
    this._invInfo ??= null;
    this._killCropIcon ??= null;
    this._killCropIcon = ComponentFactory.Instance.creatBitmap("assets.farm.killCropImg");
  },
  describe: "a:itemInfo:ddt.data.goods::InventoryItemInfo:readwrite",
});
