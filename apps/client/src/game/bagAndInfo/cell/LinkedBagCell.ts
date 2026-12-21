// Gerado de `bagAndInfo/cell/LinkedBagCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $is, $m } from "@ddt/flash/as3";
import { BagCell } from "./BagCell";
import { InteractiveEvent } from "../../com/pickgliss/events/InteractiveEvent";
import { DoubleClickManager } from "../../com/pickgliss/utils/DoubleClickManager";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { Event } from "@ddt/flash/events/Event";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { CellEvent } from "../../ddt/events/CellEvent";
import { DragEffect } from "./DragEffect";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import type { Sprite } from "@ddt/flash/display/Sprite";
import type { IDragable } from "../../ddt/interfaces/IDragable";

export class LinkedBagCell extends BagCell {
  declare _bagCell: BagCell;
  declare DoubleClickEnabled: boolean;

  constructor(param1: Sprite) {
    super(0, null, true, param1);
  }

  init(): void {
    this.addEventListener(InteractiveEvent.CLICK, $m(this, "__clickHandler"));
    this.addEventListener(InteractiveEvent.DOUBLE_CLICK, $m(this, "__doubleClickHandler"));
    DoubleClickManager.Instance.enableDoubleClick(this);
    super.init();
  }

  __clickHandler(param1: InteractiveEvent): void {
    if (this._info && !this.locked && this.stage && this.allowDrag) {
      SoundManager.instance.play("008");
    }
    this.dragStart();
  }

  get bagCell(): BagCell {
    return this._bagCell;
  }

  set bagCell(param1: BagCell) {
    if (this._bagCell) {
      this._bagCell.removeEventListener(Event.CHANGE, $m(this, "__changed"));
      if (this._bagCell.itemInfo && this._bagCell.itemInfo.BagType == 0) {
        PlayerManager.Instance.Self.Bag.unlockItem(this._bagCell.itemInfo);
      }
      else if (this._bagCell.itemInfo) {
        PlayerManager.Instance.Self.PropBag.unlockItem(this._bagCell.itemInfo);
      }
      this._bagCell.locked = false;
      this.info = null;
    }
    this._bagCell = param1;
    if (this._bagCell) {
      this._bagCell.addEventListener(Event.CHANGE, $m(this, "__changed"));
      this.info = this._bagCell.info;
    }
  }

  get place(): number {
    if (this._bagCell) {
      return this._bagCell.itemInfo.Place;
    }
    return -1;
  }

  __doubleClickHandler(param1: InteractiveEvent): void {
    if (!this.DoubleClickEnabled) {
      return;
    }
    if (($as(param1.currentTarget, BagCell)).info != null) {
      if (($as(param1.currentTarget, BagCell)).info != null) {
        this.dispatchEvent(new CellEvent(CellEvent.DOUBLE_CLICK, this, true));
      }
    }
  }

  dragStop(param1: DragEffect): void {
    if (PlayerManager.Instance.Self.bagLocked) {
      return;
    }
    if (this._bagCell) {
      if (param1.action != DragEffect.NONE || param1.target) {
        this._bagCell.dragStop(param1);
        this._bagCell.removeEventListener(Event.CHANGE, $m(this, "__changed"));
        this._bagCell = null;
        this.info = null;
      }
      else {
        this.locked = false;
      }
    }
  }

  __changed(param1: Event): void {
    this.info = this._bagCell == null ? null : this._bagCell.info;
    if (this._bagCell == null || this._bagCell.info == null) {
      this.clearLinkCell();
    }
    else {
      this._bagCell.locked = true;
    }
  }

  getSource(): IDragable {
    return this._bagCell;
  }

  clearLinkCell(): void {
    if (this._bagCell) {
      this._bagCell.removeEventListener(Event.CHANGE, $m(this, "__changed"));
      if (this._bagCell.itemInfo && this._bagCell.itemInfo.lock) {
        if (this._bagCell.itemInfo && this._bagCell.itemInfo.BagType == 0) {
          PlayerManager.Instance.Self.Bag.unlockItem(this._bagCell.itemInfo);
        }
        else {
          PlayerManager.Instance.Self.PropBag.unlockItem(this._bagCell.itemInfo);
        }
      }
      this._bagCell.locked = false;
    }
    this.bagCell = null;
  }

  set locked(param1: boolean) {
  }

  dispose(): void {
    this.removeEventListener(InteractiveEvent.CLICK, $m(this, "__clickHandler"));
    this.removeEventListener(InteractiveEvent.DOUBLE_CLICK, $m(this, "__doubleClickHandler"));
    DoubleClickManager.Instance.disableDoubleClick(this);
    this.clearLinkCell();
    if ($is(this.info, InventoryItemInfo)) {
      $dset(this.info, "lock", false);
    }
    super.dispose();
    this.bagCell = null;
  }

  get locked(): any { return super.locked; }
}
$class(LinkedBagCell, "bagAndInfo.cell.LinkedBagCell", {
  fields(this: LinkedBagCell) {
    this._bagCell ??= null;
    this.DoubleClickEnabled = true;
  },
  describe: "v:DoubleClickEnabled:Boolean;a:bagCell:bagAndInfo.cell::BagCell:readwrite;a:place:int:readonly;a:locked:Boolean:writeonly",
});
