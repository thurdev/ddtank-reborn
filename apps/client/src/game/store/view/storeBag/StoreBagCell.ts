// Gerado de `store/view/storeBag/StoreBagCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class } from "@ddt/flash/as3";
import { BagCell } from "../../../bagAndInfo/cell/BagCell";
import { DragEffect } from "../../../bagAndInfo/cell/DragEffect";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";
import { StrengthDataManager } from "../../StrengthDataManager";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { DragManager } from "../../../ddt/manager/DragManager";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { StoreDargEvent } from "../../events/StoreDargEvent";
import { BaglockedManager } from "../../../baglocked/BaglockedManager";
import { BagInfo } from "../../../ddt/data/BagInfo";
import { TweenMax } from "../../../com/greensock/TweenMax";
import type { ItemTemplateInfo } from "../../../ddt/data/goods/ItemTemplateInfo";
import type { Sprite } from "@ddt/flash/display/Sprite";

export class StoreBagCell extends BagCell {
  declare _light: boolean;

  constructor(param1: number, param2: ItemTemplateInfo = null, param3: boolean = true, param4: Sprite = null) {
    param1 |= 0;
    super(param1, param2, param3, param4);
  }

  dragDrop(param1: DragEffect): void {
    if (PlayerManager.Instance.Self.bagLocked) {
      return;
    }
    var _loc2_: InventoryItemInfo = $as(param1.data, InventoryItemInfo);
    if (!this.checkBagType(_loc2_)) {
      return;
    }
    if (StrengthDataManager.instance.autoFusion) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.fusion.donMoveGoods"));
      param1.action = DragEffect.NONE;
      DragManager.acceptDrag(this);
      return;
    }
    SocketManager.Instance.out.sendMoveGoods(_loc2_.BagType, _loc2_.Place, this.bagType, this.getPlace(_loc2_), 1);
    param1.action = DragEffect.NONE;
    DragManager.acceptDrag(this);
  }

  dragStart(): void {
    if (this._info && !this.locked && this.stage) {
      if (DragManager.startDrag(this, this._info, this.createDragImg(), this.stage.mouseX, this.stage.mouseY, DragEffect.MOVE, true, false, true)) {
        this.locked = true;
        this.dispatchEvent(new StoreDargEvent(this.info, StoreDargEvent.START_DARG, true));
      }
    }
  }

  dragStop(param1: DragEffect): void {
    if (PlayerManager.Instance.Self.bagLocked) {
      param1.action = DragEffect.NONE;
      super.dragStop(param1);
      BaglockedManager.Instance.show();
      this.dispatchEvent(new StoreDargEvent(this.info, StoreDargEvent.STOP_DARG, true));
      return;
    }
    if (param1.action == DragEffect.MOVE && param1.target == null) {
      this.locked = false;
      this.sellItem();
    }
    else if (param1.action == DragEffect.SPLIT && param1.target == null) {
      this.locked = false;
    }
    else {
      super.dragStop(param1);
    }
    this.dispatchEvent(new StoreDargEvent(this.info, StoreDargEvent.STOP_DARG, true));
  }

  getPlace(param1: InventoryItemInfo): number {
    return -1;
  }

  checkBagType(param1: InventoryItemInfo): boolean {
    if (param1 == null) {
      return false;
    }
    if (param1.BagType == this.bagType) {
      return false;
    }
    if (param1.CategoryID == 10 || param1.CategoryID == 11 || param1.CategoryID == 12 || param1.CategoryID == 20) {
      if (this.bagType == BagInfo.EQUIPBAG) {
        return false;
      }
      return true;
    }
    if (this.bagType == BagInfo.EQUIPBAG) {
      return true;
    }
    return false;
  }

  set light(param1: boolean) {
    if (this._light == param1) {
      return;
    }
    this._light = param1;
    if (param1) {
      this.showEffect();
    }
    else {
      this.hideEffect();
    }
  }

  showEffect(): void {
    TweenMax.to(this, 0.5, { "repeat": -1, "yoyo": true, "glowFilter": { "color": 16777011, "alpha": 1, "blurX": 8, "blurY": 8, "strength": 3, "inner": true } });
  }

  hideEffect(): void {
    TweenMax.killChildTweensOf(this.parent, false);
    this.filters = null;
  }

  dispose(): void {
    TweenMax.killChildTweensOf(this.parent, false);
    this.filters = null;
    super.dispose();
  }

}
$class(StoreBagCell, "store.view.storeBag.StoreBagCell", {
  fields(this: StoreBagCell) {
    this._light ??= false;
  },
  describe: "a:light:Boolean:writeonly",
});
