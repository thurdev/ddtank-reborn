// Gerado de `auctionHouse/view/AuctionBagView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class } from "@ddt/flash/as3";
import { BagView } from "../../bagAndInfo/bag/BagView";
import { AuctionBagEquipListView } from "./AuctionBagEquipListView";
import { AuctionBagListView } from "./AuctionBagListView";
import { BagCell } from "../../bagAndInfo/cell/BagCell";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { SoundManager } from "../../ddt/manager/SoundManager";
import type { Event } from "@ddt/flash/events/Event";
import type { CellEvent } from "../../ddt/events/CellEvent";

export class AuctionBagView extends BagView {
  constructor() {
    super();
  }

  initBagList(): void {
    this._equiplist = new AuctionBagEquipListView(0, 31, 79, 7, this._equipBagPage);
    this._proplist = new AuctionBagListView(1, 0, 48, 7);
    this._equiplist.x = this._proplist.x = 14;
    this._equiplist.y = this._proplist.y = 54;
    this._equiplist.width = this._proplist.width = 330;
    this._equiplist.height = this._proplist.height = 320;
    this._proplist.visible = false;
    this._lists = [this._equiplist, this._proplist];
    this._currentList = this._equiplist;
    this.addChild(this._equiplist);
    this.addChild(this._proplist);
  }

  set_breakBtn_enable(): void {
    if (this._breakBtn) {
      this._breakBtn.enable = false;
    }
    if (this._sellBtn) {
      this._sellBtn.enable = false;
    }
    if (this._keySetBtn) {
      this._keySetBtn.enable = false;
    }
    if (this._sortBagBtn) {
      this._sortBagBtn.enable = false;
    }
    if (this._trieveBtn) {
      this._trieveBtn.enable = false;
    }
    if (this._continueBtn) {
      this._continueBtn.enable = false;
    }
  }

  setBagType(param1: number): void {
    param1 |= 0;
    this._breakBtn.enable = false;
    if (this._bagType == param1) {
      return;
    }
    this._bagType = param1;
    this._btnGroup.selectIndex = this._bagType;
    this._equiplist.visible = this._bagType == BagView.EQUIP;
    this._proplist.visible = !this._equiplist.visible;
    this.setBagCountShow(this._bagType);
    this.set_breakBtn_enable();
  }

  adjustEvent(): void {
  }

  __cellOpen(param1: Event): void {
  }

  __cellClick(param1: CellEvent): void {
    var _loc2_: BagCell = null;
    var _loc3_: InventoryItemInfo = null;
    if (!this._sellBtn.isActive) {
      param1.stopImmediatePropagation();
      _loc2_ = $as(param1.data, BagCell);
      if (_loc2_) {
        _loc3_ = $as(_loc2_.info, InventoryItemInfo);
      }
      if (_loc3_ == null) {
        return;
      }
      if (!_loc2_.locked) {
        SoundManager.instance.play("008");
        _loc2_.dragStart();
      }
    }
  }

}
$class(AuctionBagView, "auctionHouse.view.AuctionBagView");
