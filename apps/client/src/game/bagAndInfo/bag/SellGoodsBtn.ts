// Gerado de `bagAndInfo/bag/SellGoodsBtn.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $is, $m } from "@ddt/flash/as3";
import { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import { IDragable } from "../../ddt/interfaces/IDragable";
import { SellGoodsFrame } from "./SellGoodsFrame";
import { ColorMatrixFilter } from "@ddt/flash/filters/ColorMatrixFilter";
import { BagCell } from "../cell/BagCell";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { DragManager } from "../../ddt/manager/DragManager";
import { DragEffect } from "../cell/DragEffect";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { ICell } from "../../ddt/interfaces/ICell";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { EquipType } from "../../ddt/data/EquipType";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ChatManager } from "../../ddt/manager/ChatManager";
import { Event } from "@ddt/flash/events/Event";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class SellGoodsBtn extends SimpleBitmapButton {
  declare isActive: boolean;
  declare sellFrame: SellGoodsFrame;
  declare lightingFilter: ColorMatrixFilter;
  declare _dragTarget: BagCell;

  static readonly StopSell: string = "stopsell";

  constructor() {
    super();
    this.init();
  }

  init(): void {
    this.buttonMode = true;
    super.init();
  }

  dragStart(param1: number, param2: number): void {
    param1 = +param1; param2 = +param2;
    this.isActive = true;
    var _loc3_: Bitmap = ComponentFactory.Instance.creatBitmap("bagAndInfo.bag.sellIconAsset");
    DragManager.startDrag(this, this, _loc3_, param1, param2, DragEffect.MOVE, false);
  }

  dragStop(param1: DragEffect): void {
    var _loc2_: BagCell = null;
    this.isActive = false;
    if (PlayerManager.Instance.Self.bagLocked && $is(param1.target, ICell)) {
      BaglockedManager.Instance.show();
      return;
    }
    if (param1.action == DragEffect.MOVE && $is(param1.target, ICell)) {
      _loc2_ = $as(param1.target, BagCell);
      if (_loc2_ && _loc2_.info) {
        if (EquipType.isValuableEquip(_loc2_.info)) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.bagII.SellGoodsBtn.CantSellEquip"));
          ChatManager.Instance.sysChatYellow(LanguageMgr.GetTranslation("tank.view.bagII.SellGoodsBtn.CantSellEquip"));
          _loc2_.locked = false;
          this.dispatchEvent(new Event(SellGoodsBtn.StopSell));
        }
        else if (EquipType.isPetSpeciallFood(_loc2_.info)) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.bagAndInfo.sell.CanNotSell"));
          _loc2_.locked = false;
          this.dispatchEvent(new Event(SellGoodsBtn.StopSell));
        }
        else if (_loc2_.info.CategoryID == 34) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.bagAndInfo.sell.CanNotSell"));
          _loc2_.locked = false;
          this.dispatchEvent(new Event(SellGoodsBtn.StopSell));
        }
        else {
          this._dragTarget = _loc2_;
          SoundManager.instance.play("008");
          if (this.sellFrame == null) {
            this.sellFrame = ComponentFactory.Instance.creatComponentByStylename("sellGoodsFrame");
            this.sellFrame.itemInfo = this._dragTarget.itemInfo;
            this.sellFrame.addEventListener(SellGoodsFrame.CANCEL, $m(this, "cancelBack"));
            this.sellFrame.addEventListener(SellGoodsFrame.OK, $m(this, "confirmBack"));
          }
          LayerManager.Instance.addToLayer(this.sellFrame, LayerManager.GAME_TOP_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
        }
      }
      else {
        this.dispatchEvent(new Event(SellGoodsBtn.StopSell));
      }
    }
    else {
      this.dispatchEvent(new Event(SellGoodsBtn.StopSell));
    }
  }

  getSource(): IDragable {
    return this;
  }

  getDragData(): any {
    return this;
  }

  confirmBack(param1: Event): void {
    if (this.stage) {
      this.dragStart(this.stage.mouseX, this.stage.mouseY);
    }
    this.__disposeSellFrame();
  }

  setUpLintingFilter(): void {
    var _loc1_: any[] = new Array();
    _loc1_ = _loc1_.concat([1, 0, 0, 0, 25]);
    _loc1_ = _loc1_.concat([0, 1, 0, 0, 25]);
    _loc1_ = _loc1_.concat([0, 0, 1, 0, 25]);
    _loc1_ = _loc1_.concat([0, 0, 0, 1, 0]);
    this.lightingFilter = new ColorMatrixFilter(_loc1_);
  }

  dispose(): void {
    if (this._dragTarget) {
      this._dragTarget.locked = false;
    }
    PlayerManager.Instance.Self.Bag.unLockAll();
    this.__disposeSellFrame();
    super.dispose();
  }

  __disposeSellFrame(): void {
    if (this.sellFrame) {
      this.sellFrame.removeEventListener(SellGoodsFrame.CANCEL, $m(this, "cancelBack"));
      this.sellFrame.removeEventListener(SellGoodsFrame.OK, $m(this, "confirmBack"));
      this.sellFrame.dispose();
    }
    this.sellFrame = null;
  }

  cancelBack(param1: Event): void {
    if (this._dragTarget) {
      this._dragTarget.locked = false;
    }
    if (this.stage) {
      this.dragStart(this.stage.mouseX, this.stage.mouseY);
    }
    this.__disposeSellFrame();
  }

}
$class(SellGoodsBtn, "bagAndInfo.bag.SellGoodsBtn", {
  implements: [IDragable],
  fields(this: SellGoodsBtn) {
    this.isActive = false;
    this.sellFrame ??= null;
    this.lightingFilter ??= null;
    this._dragTarget ??= null;
  },
  describe: "v:isActive:Boolean",
});
