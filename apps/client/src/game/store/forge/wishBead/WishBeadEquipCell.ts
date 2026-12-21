// Gerado de `store/forge/wishBead/WishBeadEquipCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { BagCell } from "../../../bagAndInfo/cell/BagCell";
import { InteractiveEvent } from "../../../com/pickgliss/events/InteractiveEvent";
import { DoubleClickManager } from "../../../com/pickgliss/utils/DoubleClickManager";
import { WishBeadManager } from "./WishBeadManager";
import { WishBeadEvent } from "./WishBeadEvent";
import { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import type { ItemTemplateInfo } from "../../../ddt/data/goods/ItemTemplateInfo";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class WishBeadEquipCell extends BagCell {
  constructor(param1: number, param2: ItemTemplateInfo = null, param3: boolean = true, param4: DisplayObject = null, param5: boolean = true) {
    param1 |= 0;
    super(param1, param2, param3, param4, param5);
  }

  initEvent(): void {
    super.initEvent();
    this.addEventListener(InteractiveEvent.CLICK, $m(this, "__clickHandler"));
    this.addEventListener(InteractiveEvent.DOUBLE_CLICK, $m(this, "__doubleClickHandler"));
    DoubleClickManager.Instance.enableDoubleClick(this);
    WishBeadManager.instance.addEventListener(WishBeadManager.EQUIP_MOVE, $m(this, "equipMoveHandler"));
    WishBeadManager.instance.addEventListener(WishBeadManager.EQUIP_MOVE2, $m(this, "equipMoveHandler2"));
  }

  equipMoveHandler(param1: WishBeadEvent): void {
    var _loc2_: WishBeadEvent = null;
    if (this.info == param1.info) {
      return;
    }
    if (this.info) {
      _loc2_ = new WishBeadEvent(WishBeadManager.EQUIP_MOVE2);
      _loc2_.info = $as(this.info, InventoryItemInfo);
      _loc2_.moveType = 3;
      WishBeadManager.instance.dispatchEvent(_loc2_);
    }
    this.info = param1.info;
  }

  equipMoveHandler2(param1: WishBeadEvent): void {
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
    var _loc2_: WishBeadEvent = new WishBeadEvent(WishBeadManager.EQUIP_MOVE2);
    _loc2_.info = $as(this.info, InventoryItemInfo);
    _loc2_.moveType = 2;
    WishBeadManager.instance.dispatchEvent(_loc2_);
  }

  removeEvent(): void {
    super.removeEvent();
    this.removeEventListener(InteractiveEvent.CLICK, $m(this, "__clickHandler"));
    this.removeEventListener(InteractiveEvent.DOUBLE_CLICK, $m(this, "__doubleClickHandler"));
    DoubleClickManager.Instance.disableDoubleClick(this);
    WishBeadManager.instance.removeEventListener(WishBeadManager.EQUIP_MOVE, $m(this, "equipMoveHandler"));
    WishBeadManager.instance.removeEventListener(WishBeadManager.EQUIP_MOVE2, $m(this, "equipMoveHandler2"));
  }

  __clickHandler(param1: InteractiveEvent): void {
    SoundManager.instance.play("008");
    this.dragStart();
  }

  clearInfo(): void {
    var _loc1_: WishBeadEvent = null;
    if (this.info) {
      _loc1_ = new WishBeadEvent(WishBeadManager.EQUIP_MOVE2);
      _loc1_.info = $as(this.info, InventoryItemInfo);
      _loc1_.moveType = 2;
      WishBeadManager.instance.dispatchEvent(_loc1_);
    }
  }

}
$class(WishBeadEquipCell, "store.forge.wishBead.WishBeadEquipCell");
