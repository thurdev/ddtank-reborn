// Gerado de `latentEnergy/LatentEnergyEquipCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $is, $m } from "@ddt/flash/as3";
import { BagCell } from "../bagAndInfo/cell/BagCell";
import { GoodTipInfo } from "../ddt/view/tips/GoodTipInfo";
import { InteractiveEvent } from "../com/pickgliss/events/InteractiveEvent";
import { DoubleClickManager } from "../com/pickgliss/utils/DoubleClickManager";
import { LatentEnergyManager } from "./LatentEnergyManager";
import { LatentEnergyEvent } from "./LatentEnergyEvent";
import { InventoryItemInfo } from "../ddt/data/goods/InventoryItemInfo";
import { SoundManager } from "../ddt/manager/SoundManager";
import type { ItemTemplateInfo } from "../ddt/data/goods/ItemTemplateInfo";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class LatentEnergyEquipCell extends BagCell {
  declare _latentEnergyItemId: number;

  constructor(param1: number, param2: ItemTemplateInfo = null, param3: boolean = true, param4: DisplayObject = null, param5: boolean = true) {
    param1 |= 0;
    super(param1, param2, param3, param4, param5);
  }

  set latentEnergyItemId(param1: number) {
    param1 |= 0;
    this._latentEnergyItemId = param1;
    if (this._tipData && $is(this._tipData, GoodTipInfo)) {
      ($as(this._tipData, GoodTipInfo)).latentEnergyItemId = this._latentEnergyItemId;
    }
  }

  set info(param1: ItemTemplateInfo) {
    super.info = param1;
    if (this._tipData && $is(this._tipData, GoodTipInfo)) {
      ($as(this._tipData, GoodTipInfo)).latentEnergyItemId = this._latentEnergyItemId;
    }
  }

  get tipStyle(): string {
    return "latentEnergy.LatentEnergyPreTip";
  }

  initEvent(): void {
    super.initEvent();
    this.addEventListener(InteractiveEvent.CLICK, $m(this, "__clickHandler"));
    this.addEventListener(InteractiveEvent.DOUBLE_CLICK, $m(this, "__doubleClickHandler"));
    DoubleClickManager.Instance.enableDoubleClick(this);
    LatentEnergyManager.instance.addEventListener(LatentEnergyManager.EQUIP_MOVE, $m(this, "equipMoveHandler"));
    LatentEnergyManager.instance.addEventListener(LatentEnergyManager.EQUIP_MOVE2, $m(this, "equipMoveHandler2"));
  }

  equipMoveHandler(param1: LatentEnergyEvent): void {
    var _loc2_: LatentEnergyEvent = null;
    if (this.info == param1.info) {
      return;
    }
    if (this.info) {
      _loc2_ = new LatentEnergyEvent(LatentEnergyManager.EQUIP_MOVE2);
      _loc2_.info = $as(this.info, InventoryItemInfo);
      _loc2_.moveType = 3;
      LatentEnergyManager.instance.dispatchEvent(_loc2_);
    }
    this.info = param1.info;
  }

  equipMoveHandler2(param1: LatentEnergyEvent): void {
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
    var _loc2_: LatentEnergyEvent = new LatentEnergyEvent(LatentEnergyManager.EQUIP_MOVE2);
    _loc2_.info = $as(this.info, InventoryItemInfo);
    _loc2_.moveType = 2;
    LatentEnergyManager.instance.dispatchEvent(_loc2_);
  }

  removeEvent(): void {
    super.removeEvent();
    this.removeEventListener(InteractiveEvent.CLICK, $m(this, "__clickHandler"));
    this.removeEventListener(InteractiveEvent.DOUBLE_CLICK, $m(this, "__doubleClickHandler"));
    DoubleClickManager.Instance.disableDoubleClick(this);
    LatentEnergyManager.instance.removeEventListener(LatentEnergyManager.EQUIP_MOVE, $m(this, "equipMoveHandler"));
    LatentEnergyManager.instance.removeEventListener(LatentEnergyManager.EQUIP_MOVE2, $m(this, "equipMoveHandler2"));
  }

  __clickHandler(param1: InteractiveEvent): void {
    SoundManager.instance.play("008");
    this.dragStart();
  }

  clearInfo(): void {
    var _loc1_: LatentEnergyEvent = null;
    if (this.info) {
      _loc1_ = new LatentEnergyEvent(LatentEnergyManager.EQUIP_MOVE2);
      _loc1_.info = $as(this.info, InventoryItemInfo);
      _loc1_.moveType = 2;
      LatentEnergyManager.instance.dispatchEvent(_loc1_);
    }
  }

  set tipStyle(value: any) { super.tipStyle = value; }
}
$class(LatentEnergyEquipCell, "latentEnergy.LatentEnergyEquipCell", {
  fields(this: LatentEnergyEquipCell) {
    this._latentEnergyItemId ??= 0;
  },
  describe: "a:latentEnergyItemId:int:writeonly;a:info:ddt.data.goods::ItemTemplateInfo:writeonly;a:tipStyle:String:readonly",
});
