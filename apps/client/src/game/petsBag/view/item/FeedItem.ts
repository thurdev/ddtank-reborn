// Gerado de `petsBag/view/item/FeedItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $is, $keys, $m, int } from "@ddt/flash/as3";
import { BaseCell } from "../../../bagAndInfo/cell/BaseCell";
import { ShineObject } from "../../../ddt/command/ShineObject";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { BagEvent } from "../../../ddt/events/BagEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";
import { DragEffect } from "../../../bagAndInfo/cell/DragEffect";
import { PetFoodNumberSelectFrame } from "../PetFoodNumberSelectFrame";
import { BaglockedManager } from "../../../baglocked/BaglockedManager";
import { EquipType } from "../../../ddt/data/EquipType";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { BagInfo } from "../../../ddt/data/BagInfo";
import { PetBagController } from "../../controller/PetBagController";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { DragManager } from "../../../ddt/manager/DragManager";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { PetconfigAnalyzer } from "../../../ddt/data/analyze/PetconfigAnalyzer";
import { CellEvent } from "../../../ddt/events/CellEvent";
import { FarmFieldBlock } from "../../../farm/viewx/FarmFieldBlock";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";
import type { ItemTemplateInfo } from "../../../ddt/data/goods/ItemTemplateInfo";

export class FeedItem extends BaseCell {
  declare _tbxCount: FilterFrameText;
  declare _shiner: ShineObject;

  constructor() {
    super(undefined, null, false);
    this._showLoading = false;
    this._bg = ComponentFactory.Instance.creatBitmap("assets.petsBag.petFeedPnlBg");
    this.initView();
  }

  initView(): void {
    this._tbxCount = ComponentFactory.Instance.creatComponentByStylename("BagCellCountText");
    this._tbxCount.mouseEnabled = false;
    this.addChild(this._tbxCount);
    this._shiner = new ShineObject(ComponentFactory.Instance.creat("asset.petBagSystem.cellShine"));
    this.addChild(this._shiner);
    this._shiner.mouseEnabled = false;
    this._shiner.mouseChildren = false;
  }

  startShine(): void {
    this._shiner.shine();
  }

  stopShine(): void {
    this._shiner.stopShine();
  }

  updateCount(): void {
    if (this._tbxCount) {
      if (this._info && this.itemInfo && this.itemInfo.MaxCount > 1) {
        this._tbxCount.text = String(this.itemInfo.Count);
        this._tbxCount.visible = true;
        this.addChild(this._tbxCount);
      }
      else {
        this._tbxCount.visible = false;
      }
    }
  }

  initEvent(): void {
    super.initEvent();
    PlayerManager.Instance.Self.StoreBag.addEventListener(BagEvent.UPDATE, $m(this, "__updateStoreBag"));
  }

  __updateStoreBag(param1: BagEvent): void {
    var _loc2_: any = null;
    var _loc3_: number = 0;
    for (_loc2_ of $keys(param1.changedSlots)) {
      _loc3_ = int(_loc2_);
      if (_loc3_ == 0) {
        this.info = PlayerManager.Instance.Self.StoreBag.items.get(0);
      }
    }
  }

  onMouseClick(param1: MouseEvent): void {
    if (this._info && this.allowDrag) {
      SoundManager.instance.play("008");
      this.dragStart();
    }
  }

  removeEvent(): void {
    PlayerManager.Instance.Self.StoreBag.removeEventListener(BagEvent.UPDATE, $m(this, "__updateStoreBag"));
    super.removeEvent();
  }

  get itemInfo(): InventoryItemInfo {
    return $as(this._info, InventoryItemInfo);
  }

  set info(param1: ItemTemplateInfo) {
    super.info = param1;
    this.updateCount();
  }

  dragDrop(param1: DragEffect): void {
    var _loc3_: PetFoodNumberSelectFrame = null;
    var _loc4_: number = 0;
    if (!this.mouseEnabled) {
      return;
    }
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    var _loc2_: InventoryItemInfo = $as(param1.data, InventoryItemInfo);
    if (_loc2_ && _loc2_.CategoryID == EquipType.FOOD) {
      if (EquipType.isPetSpeciallFood(_loc2_)) {
        if (this.info) {
          SocketManager.Instance.out.sendClearStoreBag();
        }
        param1.action = DragEffect.NONE;
        SocketManager.Instance.out.sendMoveGoods(_loc2_.BagType, _loc2_.Place, BagInfo.STOREBAG, -1, 1);
      }
      else {
        _loc3_ = ComponentFactory.Instance.creatComponentByStylename("petsBag.PetFoodNumberSelectFrame");
        _loc3_.foodInfo = _loc2_;
        _loc3_.petInfo = PetBagController.instance().petModel.currentPetInfo;
        _loc3_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onFoodAmountResponse"));
        _loc4_ = this.needMaxFood(PetBagController.instance().petModel.currentPetInfo.Hunger, int(_loc2_.Property1));
        if (PetBagController.instance().petModel.currentPetInfo.Level == 65 || PetBagController.instance().petModel.currentPetInfo.Level == PlayerManager.Instance.Self.Grade) {
          _loc3_.show(_loc4_);
        }
        else {
          _loc3_.show(_loc2_.Count);
        }
      }
      param1.action = DragEffect.NONE;
      DragManager.acceptDrag(this);
    }
    else {
      param1.action = DragEffect.NONE;
      DragManager.acceptDrag(this);
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.fusion.TransferItemCell.current"));
    }
  }

  needMaxFood(param1: number, param2: number): number {
    param1 |= 0; param2 |= 0;
    var _loc3_: number = 0;
    var _loc4_: number = PetconfigAnalyzer.PetCofnig.MaxHunger - param1;
    return int(int(Math.ceil(_loc4_ / Number(param2))));
  }

  __onFoodAmountResponse(param1: FrameEvent): void {
    var _loc2_: PetFoodNumberSelectFrame = null;
    var _loc3_: InventoryItemInfo = null;
    SoundManager.instance.play("008");
    _loc2_ = (param1.currentTarget as PetFoodNumberSelectFrame);
    switch (param1.responseCode) {
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
        _loc2_.dispose();
        break;
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        _loc3_ = _loc2_.foodInfo;
        if (this.info) {
          SocketManager.Instance.out.sendClearStoreBag();
        }
        SocketManager.Instance.out.sendMoveGoods(_loc3_.BagType, _loc3_.Place, BagInfo.STOREBAG, 0, _loc2_.amount, true);
        _loc2_.dispose();
    }
  }

  dragStop(param1: DragEffect): void {
    SoundManager.instance.play("008");
    this.dispatchEvent(new CellEvent(CellEvent.DRAGSTOP, null, true));
    var _loc2_: InventoryItemInfo = $as(param1.data, InventoryItemInfo);
    if (param1.action == DragEffect.MOVE && param1.target == null) {
      if (_loc2_ && _loc2_.BagType == 11) {
        param1.action = DragEffect.NONE;
        super.dragStop(param1);
      }
      else if (_loc2_ && _loc2_.BagType == 12) {
        this.locked = false;
      }
      else {
        this.locked = false;
      }
    }
    else if (param1.action == DragEffect.SPLIT && param1.target == null) {
      this.locked = false;
    }
    else if ($is(param1.target, FarmFieldBlock)) {
      this.locked = false;
    }
    else {
      super.dragStop(param1);
    }
  }

  dispose(): void {
    if (this._tbxCount) {
      ObjectUtils.disposeObject(this._tbxCount);
      this._tbxCount = null;
    }
    if (this._shiner) {
      ObjectUtils.disposeObject(this._shiner);
      this._shiner = null;
    }
    ObjectUtils.disposeAllChildren(this);
    super.dispose();
  }

  get info(): any { return super.info; }
}
$class(FeedItem, "petsBag.view.item.FeedItem", {
  fields(this: FeedItem) {
    this._tbxCount ??= null;
    this._shiner ??= null;
  },
  describe: "a:itemInfo:ddt.data.goods::InventoryItemInfo:readonly;a:info:ddt.data.goods::ItemTemplateInfo:writeonly",
});
