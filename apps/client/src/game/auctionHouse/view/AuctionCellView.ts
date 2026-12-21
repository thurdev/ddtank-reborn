// Gerado de `auctionHouse/view/AuctionCellView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { LinkedBagCell } from "../../bagAndInfo/cell/LinkedBagCell";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { DragEffect } from "../../bagAndInfo/cell/DragEffect";
import { AuctionSellLeftAler } from "./AuctionSellLeftAler";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { BagCell } from "../../bagAndInfo/cell/BagCell";
import { AuctionSellEvent } from "../event/AuctionSellEvent";
import { DragManager } from "../../ddt/manager/DragManager";
import { Event } from "@ddt/flash/events/Event";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";

export class AuctionCellView extends LinkedBagCell {
  declare _picRect: Rectangle;
  declare _temporaryInfo: InventoryItemInfo;
  declare _temporaryCount: number;
  declare _goodsCount: number;

  static readonly SELECT_BID_GOOD: string = "selectBidGood";
  static readonly SELECT_GOOD: string = "selectGood";
  static readonly CELL_MOUSEOVER: string = "Cell_mouseOver";
  static readonly CELL_MOUSEOUT: string = "Cell_mouseOut";

  constructor() {
    var _loc1_: Sprite = new Sprite();
    _loc1_.addChild(ComponentFactory.Instance.creatBitmap("asset.auctionHouse.CellBgIIAsset"));
    super(_loc1_);
    this.tipDirctions = "7";
    ($as(this._bg, Sprite)).graphics.beginFill(0, 0);
    ($as(this._bg, Sprite)).graphics.drawRect(-5, -5, 203, 55);
    ($as(this._bg, Sprite)).graphics.endFill();
    this._picRect = ComponentFactory.Instance.creatCustomObject("auctionHouse.sell.cell.PicRect");
    this.PicPos = this._picRect.topLeft;
  }

  createChildren(): void {
    super.createChildren();
  }

  dragDrop(param1: DragEffect): void {
    var _loc3_: AuctionSellLeftAler = null;
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    var _loc2_: InventoryItemInfo = $as(param1.data, InventoryItemInfo);
    if (_loc2_ && param1.action != DragEffect.SPLIT) {
      param1.action = DragEffect.NONE;
      if (_loc2_.getRemainDate() <= 0) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.auctionHouse.view.AuctionCellView.Object"));
      }
      else if (_loc2_.IsBinds) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.auctionHouse.view.AuctionCellView.Sale"));
      }
      else {
        this._goodsCount = 1;
        this.bagCell = $as(param1.source, BagCell);
        this._temporaryCount = this.bagCell.itemInfo.Count;
        this._temporaryInfo = this.bagCell.itemInfo;
        if (this.bagCell.itemInfo.Count > 1) {
          _loc3_ = ComponentFactory.Instance.creat("auctionHouse.AuctionSellLeftAler");
          _loc3_.show(this._temporaryInfo.Count);
          _loc3_.addEventListener(AuctionSellEvent.SELL, $m(this, "_alerSell"));
          _loc3_.addEventListener(AuctionSellEvent.NOTSELL, $m(this, "_alerNotSell"));
        }
        DragManager.acceptDrag(this.bagCell, DragEffect.LINK);
      }
    }
  }

  _alerSell(param1: AuctionSellEvent): void {
    var _loc2_: AuctionSellLeftAler = $as(param1.currentTarget, AuctionSellLeftAler);
    this._goodsCount = param1.sellCount;
    this._temporaryInfo.Count = param1.sellCount;
    this.info = this._temporaryInfo;
    if (this.bagCell) {
      this.bagCell.itemInfo.Count = this._temporaryCount;
    }
    _loc2_.dispose();
    if (_loc2_ && _loc2_.parent) {
      this.removeChild(_loc2_);
    }
    _loc2_ = null;
  }

  _alerNotSell(param1: AuctionSellEvent): void {
    var _loc2_: AuctionSellLeftAler = $as(param1.currentTarget, AuctionSellLeftAler);
    this.info = null;
    this.bagCell.locked = false;
    this.bagCell = null;
    _loc2_.dispose();
    if (_loc2_ && _loc2_.parent) {
      this.removeChild(_loc2_);
    }
    _loc2_ = null;
  }

  get goodsCount(): number {
    return this._goodsCount;
  }

  dragStop(param1: DragEffect): void {
    super.dragStop(param1);
  }

  onMouseClick(param1: MouseEvent): void {
    super.onMouseClick(param1);
    this.dispatchEvent(new Event(AuctionCellView.SELECT_BID_GOOD));
  }

  onMouseOver(param1: MouseEvent): void {
    this.dispatchEvent(new Event(AuctionCellView.CELL_MOUSEOVER));
  }

  onMouseOut(param1: MouseEvent): void {
    this.dispatchEvent(new Event(AuctionCellView.CELL_MOUSEOUT));
  }

  onObjectClicked(): void {
    super.dragStart();
  }

  dispose(): void {
    super.dispose();
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  updateCount(): void {
    if (this._tbxCount == null) {
      return;
    }
    if (this._info && this.itemInfo && this.itemInfo.MaxCount > 1) {
      this._tbxCount.visible = true;
      this._tbxCount.text = String(this.itemInfo.Count);
      this._tbxCount.x = this._picRect.right - this._tbxCount.width;
      this._tbxCount.y = this._picRect.bottom - this._tbxCount.height;
      this.addChild(this._tbxCount);
    }
    else {
      this._tbxCount.visible = false;
    }
  }

}
$class(AuctionCellView, "auctionHouse.view.AuctionCellView", {
  fields(this: AuctionCellView) {
    this._picRect ??= null;
    this._temporaryInfo ??= null;
    this._temporaryCount ??= 0;
    this._goodsCount ??= 0;
    this._goodsCount = 1;
  },
  describe: "a:goodsCount:int:readonly",
});
