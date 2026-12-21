// Gerado de `calendar/view/goodsExchange/GoodsExchangeCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, int } from "@ddt/flash/as3";
import { EmaillBagCell } from "../../../email/view/EmaillBagCell";
import { UICreatShortcut } from "../../../com/pickgliss/ui/UICreatShortcut";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { DragEffect } from "../../../bagAndInfo/cell/DragEffect";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { BagCell } from "../../../bagAndInfo/cell/BagCell";
import { DragManager } from "../../../ddt/manager/DragManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { Point } from "@ddt/flash/geom/Point";
import type { GoodsExchangeInfo } from "./GoodsExchangeInfo";
import type { Sprite } from "@ddt/flash/display/Sprite";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";

export class GoodsExchangeCell extends EmaillBagCell {
  declare _cellBG: Bitmap;
  declare _cellSize: Point;
  declare _goodsExchangeInfo: GoodsExchangeInfo;

  constructor() {
    super();
  }

  init(): void {
    this._cellBG = UICreatShortcut.creatAndAdd("Calendar.Activity.CellBg", this);
    this._cellSize = ComponentFactory.Instance.creatCustomObject("CalendarGrid.GoodsExchangeView.cellSize");
    super.init();
  }

  set goodsExchangeInfo(param1: GoodsExchangeInfo) {
    this._goodsExchangeInfo = param1;
  }

  dragDrop(param1: DragEffect): void {
    if (PlayerManager.Instance.Self.bagLocked) {
      return;
    }
    var _loc2_: InventoryItemInfo = $as(param1.data, InventoryItemInfo);
    if (_loc2_ && param1.action == DragEffect.MOVE) {
      param1.action = DragEffect.NONE;
      if (_loc2_.getRemainDate() <= 0) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.emailII.EmaillIIBagCell.RemainDate"));
      }
      else if (this.allowDragDrop(_loc2_)) {
        this.bagCell = $as(param1.source, BagCell);
        param1.action = DragEffect.LINK;
      }
      DragManager.acceptDrag(this);
    }
  }

  allowDragDrop(param1: InventoryItemInfo): boolean {
    if (param1.CategoryID != this._goodsExchangeInfo.goodsExchangeType) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("calendar.view.goodsExchange.warning"));
      return false;
    }
    if (this._goodsExchangeInfo.limitType == 0 && param1.StrengthenLevel < this._goodsExchangeInfo.limitValue) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("calendar.view.goodsExchange.warningI"));
      return false;
    }
    if (this._goodsExchangeInfo.limitType == 1 && int(param1.Property1) < this._goodsExchangeInfo.limitValue) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("calendar.view.goodsExchange.warningII"));
      return false;
    }
    return true;
  }

  updateSize(param1: Sprite): void {
    if (param1) {
      this._pic.width = this._cellSize.x;
      this._pic.height = this._cellSize.y;
      this._tbxCount.x = this._pic.width - this._tbxCount.width - 2;
      this._tbxCount.y = this._pic.height - this._tbxCount.height - 2;
    }
  }

  onMouseOver(param1: MouseEvent): void {
    this.buttonMode = true;
  }

}
$class(GoodsExchangeCell, "calendar.view.goodsExchange.GoodsExchangeCell", {
  fields(this: GoodsExchangeCell) {
    this._cellBG ??= null;
    this._cellSize ??= null;
    this._goodsExchangeInfo ??= null;
  },
  describe: "a:goodsExchangeInfo:calendar.view.goodsExchange::GoodsExchangeInfo:writeonly",
});
