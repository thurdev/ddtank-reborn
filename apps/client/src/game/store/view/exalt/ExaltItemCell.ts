// Gerado de `store/view/exalt/ExaltItemCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { StreangthItemCell } from "../strength/StreangthItemCell";
import { DragEffect } from "../../../bagAndInfo/cell/DragEffect";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../../baglocked/BaglockedManager";
import { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { BagInfo } from "../../../ddt/data/BagInfo";
import { DragManager } from "../../../ddt/manager/DragManager";
import { StoneType } from "../../../ddt/data/StoneType";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { CellContentCreator } from "../../../bagAndInfo/cell/CellContentCreator";
import { EquipType } from "../../../ddt/data/EquipType";
import { GoodTipInfo } from "../../../ddt/view/tips/GoodTipInfo";
import { Event } from "@ddt/flash/events/Event";
import type { ItemTemplateInfo } from "../../../ddt/data/goods/ItemTemplateInfo";

export class ExaltItemCell extends StreangthItemCell {
  constructor(param1: number) {
    param1 |= 0;
    super(param1);
  }

  dragDrop(param1: DragEffect): void {
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    var _loc2_: InventoryItemInfo = $as(param1.data, InventoryItemInfo);
    if (_loc2_ && param1.action != DragEffect.SPLIT) {
      param1.action = DragEffect.NONE;
      if (_loc2_.getRemainDate() <= 0) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.fusion.AccessoryDragInArea.overdue"));
      }
      else if (_loc2_.CanStrengthen && this.isAdaptToStone(_loc2_)) {
        SocketManager.Instance.out.sendMoveGoods(_loc2_.BagType, _loc2_.Place, BagInfo.STOREBAG, this.index, 1);
        this._actionState = true;
        param1.action = DragEffect.NONE;
        DragManager.acceptDrag(this);
        this.reset();
      }
    }
  }

  isAdaptToStone(param1: InventoryItemInfo): boolean {
    if (param1.StrengthenLevel >= 15) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.exalt.warningI"));
      return false;
    }
    if (this._stoneType == "") {
      return true;
    }
    if (this._stoneType == StoneType.STRENGTH && param1.RefineryLevel <= 0) {
      return true;
    }
    if (this._stoneType == StoneType.STRENGTH_1 && param1.RefineryLevel > 0) {
      return true;
    }
    return false;
  }

  set info(param1: ItemTemplateInfo) {
    if (this._info == param1 && !this._info) {
      return;
    }
    if (this._info) {
      this.clearCreatingContent();
      ObjectUtils.disposeObject(this._pic);
      this._pic = null;
      this.clearLoading();
      this._tipData = null;
      this.locked = false;
    }
    this._info = param1;
    if (this._info) {
      if (this._showLoading) {
        this.createLoading();
      }
      this._pic = new CellContentCreator();
      this._pic.info = this._info;
      this._pic.loadSync($m(this, "createContentComplete"));
      this.addChild(this._pic);
      if (this._info.CategoryID != EquipType.CARDEQUIP) {
        this.tipStyle = "ddtstore.ExaltTips";
        this._tipData = new GoodTipInfo();
        (this._tipData as GoodTipInfo).itemInfo = this.info;
      }
    }
    this.dispatchEvent(new Event(Event.CHANGE));
  }

}
$class(ExaltItemCell, "store.view.exalt.ExaltItemCell", {
  describe: "a:info:ddt.data.goods::ItemTemplateInfo:writeonly",
});
