// Gerado de `store/fineStore/view/GhostItemCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class } from "@ddt/flash/as3";
import { StoreCell } from "../../StoreCell";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { Point } from "@ddt/flash/geom/Point";
import { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../../baglocked/BaglockedManager";
import { EquipGhostManager } from "../../equipGhost/EquipGhostManager";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { DragManager } from "../../../ddt/manager/DragManager";
import { BagCell } from "../../../bagAndInfo/cell/BagCell";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { DragEffect } from "../../../bagAndInfo/cell/DragEffect";
import type { InteractiveEvent } from "../../../com/pickgliss/events/InteractiveEvent";
import type { ItemTemplateInfo } from "../../../ddt/data/goods/ItemTemplateInfo";

export class GhostItemCell extends StoreCell {
  constructor(param1: number) {
    param1 |= 0;
    var _loc2_: Sprite = new Sprite();
    var _loc3_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.ddtstore.EquipCellBG");
    _loc2_.addChild(_loc3_);
    super(_loc2_, param1);
    this.setContentSize(68, 68);
    this.PicPos = new Point(-3, 0);
  }

  dragDrop(param1: DragEffect): void {
    var _loc5_: InventoryItemInfo = null;
    var _loc2_: any = null;
    var _loc3_: any = null;
    var _loc4_: any = false;
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    if ((_loc5_ = $as(param1.data, InventoryItemInfo)) && param1.action != "split") {
      if ((_loc2_ = [1, 5, 7]).indexOf(_loc5_.CategoryID) == -1) {
        param1.action = "none";
        return;
      }
      _loc3_ = PlayerManager.Instance.Self.getGhostDataByCategoryID(_loc5_.CategoryID);
      if (_loc3_) {
        _loc4_ = _loc3_.level >= EquipGhostManager.getInstance().model.topLvDic.get(_loc3_.categoryID);
        if (_loc4_) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("equipGhost.upLevel"));
          param1.action = "none";
          return;
        }
      }
      EquipGhostManager.getInstance().chooseEquip(_loc5_);
      SocketManager.Instance.out.sendMoveGoods(_loc5_.BagType, _loc5_.Place, 12, this.index, 1);
      param1.action = "none";
      DragManager.acceptDrag(this);
    }
  }

  __doubleClickHandler(param1: InteractiveEvent): void {
    var _loc2_: any = null;
    if (!this.DoubleClickEnabled) {
      return;
    }
    if (this.info == null) {
      return;
    }
    if (($as(param1.currentTarget, BagCell)).info != null) {
      _loc2_ = EquipGhostManager.getInstance().model.getGhostData(this.info.CategoryID, 1);
      if (_loc2_ != null) {
        SocketManager.Instance.out.sendMoveGoods(12, this.index, _loc2_.bagType, _loc2_.place, 1);
      }
      EquipGhostManager.getInstance().clearEquip();
      if (!this.mouseSilenced) {
        SoundManager.instance.play("008");
      }
    }
  }

  set info(param1: ItemTemplateInfo) {
    super.info = param1;
    this.tipStyle = "ddtstore.GhostTips";
  }

  dispose(): void {
    super.dispose();
  }

}
$class(GhostItemCell, "store.fineStore.view.GhostItemCell", {
  describe: "a:info:ddt.data.goods::ItemTemplateInfo:writeonly",
});
