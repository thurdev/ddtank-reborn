// Gerado de `store/view/strength/StreangthItemCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { StoreCell } from "../../StoreCell";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { DragEffect } from "../../../bagAndInfo/cell/DragEffect";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../../baglocked/BaglockedManager";
import { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { PathManager } from "../../../ddt/manager/PathManager";
import { SharedManager } from "../../../ddt/manager/SharedManager";
import { AlertManager } from "../../../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { BagInfo } from "../../../ddt/data/BagInfo";
import { DragManager } from "../../../ddt/manager/DragManager";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { StoneType } from "../../../ddt/data/StoneType";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";

export class StreangthItemCell extends StoreCell {
  declare _stoneType: string;
  declare _actionState: boolean;

  constructor(param1: number) {
    param1 |= 0;
    var _loc2_: Sprite = new Sprite();
    var _loc3_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.store.EquipCellBG");
    _loc2_.addChild(_loc3_);
    super(_loc2_, param1);
  }

  set stoneType(param1: string) {
    this._stoneType = param1;
  }

  set actionState(param1: boolean) {
    this._actionState = param1;
  }

  get actionState(): boolean {
    return this._actionState;
  }

  dragDrop(param1: DragEffect): void {
    var _loc3_: BaseAlerFrame = null;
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
        if (_loc2_.StrengthenLevel >= PathManager.solveStrengthMax()) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.StrengthItemCell.up"));
          return;
        }
        if (_loc2_.StrengthenLevel == 9 && !SharedManager.Instance.isAffirm) {
          SharedManager.Instance.isAffirm = true;
          SharedManager.Instance.save();
          _loc3_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("tank.game.GameViewBase.HintTitle"), LanguageMgr.GetTranslation("store.view.strength.clew"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, true, true, LayerManager.ALPHA_BLOCKGOUND);
          _loc3_.info.showCancel = false;
          _loc3_.addEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
        }
        SocketManager.Instance.out.sendMoveGoods(_loc2_.BagType, _loc2_.Place, BagInfo.STOREBAG, this.index, 1);
        this._actionState = true;
        param1.action = DragEffect.NONE;
        DragManager.acceptDrag(this);
        this.reset();
      }
      else if (!this.isAdaptToStone(_loc2_)) {}
    }
  }

  _response(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    param1.currentTarget.removeEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
    ObjectUtils.disposeObject(param1.currentTarget);
  }

  isAdaptToStone(param1: InventoryItemInfo): boolean {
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

  reset(): void {
    this._stoneType = "";
  }

  dispose(): void {
    super.dispose();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(StreangthItemCell, "store.view.strength.StreangthItemCell", {
  fields(this: StreangthItemCell) {
    this._stoneType = "";
    this._actionState ??= false;
  },
  describe: "a:stoneType:String:writeonly;a:actionState:Boolean:readwrite",
});
