// Gerado de `latentEnergy/LatentEnergyItemCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { BagCell } from "../bagAndInfo/cell/BagCell";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { InteractiveEvent } from "../com/pickgliss/events/InteractiveEvent";
import { DoubleClickManager } from "../com/pickgliss/utils/DoubleClickManager";
import { LatentEnergyManager } from "./LatentEnergyManager";
import { LatentEnergyEvent } from "./LatentEnergyEvent";
import { InventoryItemInfo } from "../ddt/data/goods/InventoryItemInfo";
import { SoundManager } from "../ddt/manager/SoundManager";
import type { ItemTemplateInfo } from "../ddt/data/goods/ItemTemplateInfo";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class LatentEnergyItemCell extends BagCell {
  constructor(param1: number, param2: ItemTemplateInfo = null, param3: boolean = true, param4: DisplayObject = null, param5: boolean = true) {
    param1 |= 0;
    super(param1, param2, param3, param4, param5);
  }

  createChildren(): void {
    super.createChildren();
    if (this._tbxCount) {
      ObjectUtils.disposeObject(this._tbxCount);
    }
    this._tbxCount = ComponentFactory.Instance.creat("latentEnergyFrame.itemCell.countTxt");
    this._tbxCount.mouseEnabled = false;
    this.addChild(this._tbxCount);
  }

  initEvent(): void {
    super.initEvent();
    this.addEventListener(InteractiveEvent.CLICK, $m(this, "__clickHandler"));
    this.addEventListener(InteractiveEvent.DOUBLE_CLICK, $m(this, "__doubleClickHandler"));
    DoubleClickManager.Instance.enableDoubleClick(this);
    LatentEnergyManager.instance.addEventListener(LatentEnergyManager.ITEM_MOVE, $m(this, "itemMoveHandler"));
    LatentEnergyManager.instance.addEventListener(LatentEnergyManager.ITEM_MOVE2, $m(this, "itemMoveHandler2"));
  }

  itemMoveHandler(param1: LatentEnergyEvent): void {
    var _loc2_: LatentEnergyEvent = null;
    if (this.info == param1.info) {
      return;
    }
    if (this.info) {
      _loc2_ = new LatentEnergyEvent(LatentEnergyManager.ITEM_MOVE2);
      _loc2_.info = $as(this.info, InventoryItemInfo);
      _loc2_.moveType = 3;
      LatentEnergyManager.instance.dispatchEvent(_loc2_);
    }
    this.info = param1.info;
  }

  itemMoveHandler2(param1: LatentEnergyEvent): void {
    if (this.info != param1.info || param1.moveType != 2) {
      return;
    }
    this.info = null;
  }

  __doubleClickHandler(param1: InteractiveEvent): void {
    if (!this.info) {
      return;
    }
    SoundManager.instance.play("008");
    var _loc2_: LatentEnergyEvent = new LatentEnergyEvent(LatentEnergyManager.ITEM_MOVE2);
    _loc2_.info = $as(this.info, InventoryItemInfo);
    _loc2_.moveType = 2;
    LatentEnergyManager.instance.dispatchEvent(_loc2_);
  }

  removeEvent(): void {
    super.removeEvent();
    this.removeEventListener(InteractiveEvent.CLICK, $m(this, "__clickHandler"));
    this.removeEventListener(InteractiveEvent.DOUBLE_CLICK, $m(this, "__doubleClickHandler"));
    DoubleClickManager.Instance.disableDoubleClick(this);
    LatentEnergyManager.instance.removeEventListener(LatentEnergyManager.ITEM_MOVE, $m(this, "itemMoveHandler"));
    LatentEnergyManager.instance.removeEventListener(LatentEnergyManager.ITEM_MOVE2, $m(this, "itemMoveHandler2"));
  }

  __clickHandler(param1: InteractiveEvent): void {
    SoundManager.instance.play("008");
    this.dragStart();
  }

  clearInfo(): void {
    var _loc1_: LatentEnergyEvent = null;
    if (this.info) {
      _loc1_ = new LatentEnergyEvent(LatentEnergyManager.ITEM_MOVE2);
      _loc1_.info = $as(this.info, InventoryItemInfo);
      _loc1_.moveType = 2;
      LatentEnergyManager.instance.dispatchEvent(_loc1_);
    }
  }

}
$class(LatentEnergyItemCell, "latentEnergy.LatentEnergyItemCell");
