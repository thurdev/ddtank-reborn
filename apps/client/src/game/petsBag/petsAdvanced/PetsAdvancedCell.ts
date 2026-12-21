// Gerado de `petsBag/petsAdvanced/PetsAdvancedCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { BagCell } from "../../bagAndInfo/cell/BagCell";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { PetsAdvancedManager } from "./PetsAdvancedManager";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { Point } from "@ddt/flash/geom/Point";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { BagInfo } from "../../ddt/data/BagInfo";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { BagEvent } from "../../ddt/events/BagEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";
import type { QuickBuyFrame } from "../../ddt/command/QuickBuyFrame";

export class PetsAdvancedCell extends Sprite {
  declare _buyBtn: SimpleBitmapButton;
  declare _bagCell: BagCell;
  declare _count: number;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.addEvent();
  }

  initView(): void {
    var _loc1_: InventoryItemInfo = new InventoryItemInfo();
    switch (PetsAdvancedManager.Instance.currentViewType) {
      case 1:
        _loc1_.TemplateID = 11162;
        break;
      case 2:
        _loc1_.TemplateID = 11163;
        break;
      case 4:
        _loc1_.TemplateID = 201567;
    }
    _loc1_ = ItemManager.fill(_loc1_);
    _loc1_.BindType = 4;
    this._bagCell = new BagCell(0, null, false, null, false);
    this._bagCell.info = _loc1_;
    this._bagCell.PicPos = new Point(9, 9);
    this._bagCell.setBgVisible(false);
    this._bagCell.setContentSize(42, 42);
    this.updateCount();
    this.addChild(this._bagCell);
    this._buyBtn = ComponentFactory.Instance.creatComponentByStylename("petsBag.advanced.buybtn");
    this.addChild(this._buyBtn);
    this._buyBtn.visible = false;
  }

  getExpOfBagcell(): number {
    return int(this._bagCell.info.Property2);
  }

  getTempleteId(): number {
    return this._bagCell.info.TemplateID;
  }

  getPropName(): string {
    return this._bagCell.info.Name;
  }

  getCount(): number {
    return this._count;
  }

  updateCount(): void {
    var _loc1_: BagInfo = PlayerManager.Instance.Self.getBag(BagInfo.PROPBAG);
    this._count = _loc1_.getItemCountByTemplateId(this._bagCell.info.TemplateID);
    this._bagCell.setCount(this._count);
    this._bagCell.refreshTbxPos();
  }

  addEvent(): void {
    this._buyBtn.addEventListener(MouseEvent.CLICK, $m(this, "__buyHandler"));
    this.addEventListener(MouseEvent.ROLL_OVER, $m(this, "__overHandler"));
    this.addEventListener(MouseEvent.ROLL_OUT, $m(this, "__outHandler"));
    PlayerManager.Instance.Self.PropBag.addEventListener(BagEvent.UPDATE, $m(this, "__updateBag"));
  }

  __updateBag(param1: BagEvent): void {
    var _loc4_: InventoryItemInfo = null;
    var _loc5_: InventoryItemInfo = null;
    var _loc2_: BagInfo = $as(param1.target, BagInfo);
    var _loc3_: Dictionary = param1.changedSlots;
    for (_loc4_ of $each(_loc3_)) {
      _loc5_ = _loc2_.getItemAt(_loc4_.Place);
      if (_loc5_ && (_loc5_.TemplateID == 11162 || _loc5_.TemplateID == 11163 || _loc5_.TemplateID == 201567)) {
        this.updateCount();
      }
    }
  }

  __outHandler(param1: MouseEvent): void {
    this._buyBtn.visible = false;
  }

  __overHandler(param1: MouseEvent): void {
    this._buyBtn.visible = true;
  }

  __buyHandler(param1: MouseEvent): void {
    SoundManager.instance.playButtonSound();
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    var _loc2_: QuickBuyFrame = ComponentFactory.Instance.creatCustomObject("core.QuickFrame");
    _loc2_.setTitleText(LanguageMgr.GetTranslation("tank.view.store.matte.goldQuickBuy"));
    _loc2_.itemID = this._bagCell.info.TemplateID;
    _loc2_.recordLastBuyCount = true;
    LayerManager.Instance.addToLayer(_loc2_, LayerManager.GAME_TOP_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  removeEvent(): void {
    this._buyBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__buyHandler"));
    this.removeEventListener(MouseEvent.ROLL_OVER, $m(this, "__overHandler"));
    this.removeEventListener(MouseEvent.ROLL_OUT, $m(this, "__outHandler"));
    PlayerManager.Instance.Self.PropBag.removeEventListener(BagEvent.UPDATE, $m(this, "__updateBag"));
  }

  dispose(): void {
    this.removeEvent();
    while (this.numChildren) {
      ObjectUtils.disposeObject(this.getChildAt(0));
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(PetsAdvancedCell, "petsBag.petsAdvanced.PetsAdvancedCell", {
  implements: [Disposeable],
  fields(this: PetsAdvancedCell) {
    this._buyBtn ??= null;
    this._bagCell ??= null;
    this._count ??= 0;
  },
});
