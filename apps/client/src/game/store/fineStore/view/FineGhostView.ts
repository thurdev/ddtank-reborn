// Gerado de `store/fineStore/view/FineGhostView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $keys, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { StoreBagController } from "../../view/storeBag/StoreBagController";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { EquipGhostManager } from "../../equipGhost/EquipGhostManager";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { HelpFrameUtils } from "../../../ddt/utils/HelpFrameUtils";
import { GhostStoneCell } from "./GhostStoneCell";
import { GhostItemCell } from "./GhostItemCell";
import { StoreBagView } from "../../view/storeBag/StoreBagView";
import { StoreBagCell } from "../../view/storeBag/StoreBagCell";
import { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { BaglockedManager } from "../../../baglocked/BaglockedManager";
import { TweenMax } from "../../../com/greensock/TweenMax";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { MathUtils } from "../../../road7th/utils/MathUtils";
import type { StoreDragInArea } from "../../StoreDragInArea";
import type { StoneCellFrame } from "../../view/StoneCellFrame";
import type { SimpleBitmapButton } from "../../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { SelectedCheckButton } from "../../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { StoreController } from "../../StoreController";
import type { StoreDargEvent } from "../../events/StoreDargEvent";
import type { ItemTemplateInfo } from "../../../ddt/data/goods/ItemTemplateInfo";
import type { Point } from "@ddt/flash/geom/Point";
import type { CellEvent } from "../../../ddt/events/CellEvent";
import type { BagCell } from "../../../bagAndInfo/cell/BagCell";
import type { BagEvent } from "../../../ddt/events/BagEvent";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";
import type { CEvent } from "../../../ddt/events/CEvent";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";

export class FineGhostView extends Sprite {
  declare _area: StoreDragInArea;
  declare _items: any[];
  declare _luckyStoneCell: StoneCellFrame;
  declare _ghostStoneCell: StoneCellFrame;
  declare _equipmentCell: StoneCellFrame;
  declare _ghostBtn: SimpleBitmapButton;
  declare _ghostHelpBtn: BaseButton;
  declare _ratioTxt: FilterFrameText;
  declare _continuesBtn: SelectedCheckButton;
  declare _controller: StoreBagController;
  declare _view: DisplayObject;
  declare _moveSprite: Sprite;
  declare _successBit: Bitmap;
  declare _failBit: Bitmap;

  constructor(param1: StoreController) {
    super();
    $init(this);
    this._controller = new StoreBagController(param1.Model);
    this._controller.model.currentPanel = 7;
    this.initView();
    this.initEvent();
  }

  initEvent(): void {
    PlayerManager.Instance.Self.StoreBag.addEventListener("update", $m(this, "refreshData"));
    PlayerManager.Instance.Self.StoreBag.addEventListener("clearStoreBag", $m(this, "updateData"));
    EquipGhostManager.getInstance().addEventListener("equip_ghost_result", $m(this, "onEquipGhostResult"));
    EquipGhostManager.getInstance().addEventListener("equip_ghost_ratio", $m(this, "onEquipGhostRatio"));
    EquipGhostManager.getInstance().addEventListener("equip_ghost_state", $m(this, "onEquipGhostState"));
    this._ghostBtn.addEventListener("click", $m(this, "equipGhost"));
    this.addEventListener("startDarg", $m(this, "startShine"));
    this.addEventListener("stopDarg", $m(this, "stopShine"));
  }

  removeEvent(): void {
    var _loc1_: number = 0;
    PlayerManager.Instance.Self.StoreBag.removeEventListener("update", $m(this, "refreshData"));
    PlayerManager.Instance.Self.StoreBag.removeEventListener("clearStoreBag", $m(this, "updateData"));
    if (this._items) {
      _loc1_ = 0;
      while (_loc1_ < this._items.length) {
        this._items[_loc1_].dispose();
        this._items[_loc1_] = null;
        _loc1_++;
      }
    }
    this._ghostBtn.removeEventListener("click", $m(this, "equipGhost"));
    EquipGhostManager.getInstance().removeEventListener("equip_ghost_result", $m(this, "onEquipGhostResult"));
    EquipGhostManager.getInstance().removeEventListener("equip_ghost_ratio", $m(this, "onEquipGhostRatio"));
    EquipGhostManager.getInstance().removeEventListener("equip_ghost_state", $m(this, "onEquipGhostState"));
    this.removeEventListener("startDarg", $m(this, "startShine"));
    this.removeEventListener("stopDarg", $m(this, "stopShine"));
  }

  startShine(param1: StoreDargEvent): void {
    var _loc2_: any = null;
    var _loc3_: ItemTemplateInfo = param1.sourceInfo;
    if (_loc3_ == null) {
      return;
    }
    var _loc4_: number = 1;
    if (_loc3_.CategoryID == 11) {
      if (_loc3_.Property1 == "117") {
        _loc4_ = 0;
      }
      else {
        if (_loc3_.Property1 != "118") {
          return;
        }
        _loc4_ = 2;
      }
    }
    if (this._items != null && this._items.length > _loc4_) {
      _loc2_ = this._items[_loc4_];
      if (_loc2_) {
        _loc2_.startShine();
      }
    }
  }

  stopShine(param1: StoreDargEvent): void {
    var _loc2_: number = 0;
    _loc2_ = 0;
    while (this._items && _loc2_ < this._items.length) {
      this._items[_loc2_].stopShine();
      _loc2_++;
    }
  }

  initView(): void {
    var _loc1_: number = 0;
    var _loc2_: any = null;
    var _loc3_: Bitmap = ComponentFactory.Instance.creatBitmap("equipGhost.leftBg");
    PositionUtils.setPos(_loc3_, "equipGhost.leftBgPos");
    this.addChild(_loc3_);
    this._luckyStoneCell = ComponentFactory.Instance.creatCustomObject("equipGhost.LuckySymbolCell");
    this._luckyStoneCell.label = LanguageMgr.GetTranslation("equipGhost.luck");
    this.addChild(this._luckyStoneCell);
    this._ghostStoneCell = ComponentFactory.Instance.creatCustomObject("equipGhost.StrengthenStoneCell");
    this._ghostStoneCell.label = LanguageMgr.GetTranslation("equipGhost.stone");
    this.addChild(this._ghostStoneCell);
    this._equipmentCell = ComponentFactory.Instance.creatCustomObject("equipGhost.EquipmentCell");
    this._equipmentCell.label = LanguageMgr.GetTranslation("store.Strength.StrengthenEquipmentCellText");
    this.addChild(this._equipmentCell);
    this._ghostBtn = ComponentFactory.Instance.creatComponentByStylename("equipGhost.ghostButton");
    this.addChild(this._ghostBtn);
    this._ghostHelpBtn = HelpFrameUtils.Instance.simpleHelpButton(this, "ddtstore.HelpButton", null, LanguageMgr.GetTranslation("store.StoreIIGhost.say"), "ddtstore.HelpFrame.GhostText", 404, 484);
    PositionUtils.setPos(this._ghostHelpBtn, "equipGhost.helpBtnPos");
    var _loc4_: Point = null;
    this._items = [];
    _loc1_ = 0;
    while (_loc1_ < 3) {
      if (_loc1_ == 0) {
        _loc2_ = new GhostStoneCell(["117"], _loc1_);
      }
      else if (_loc1_ == 1) {
        _loc2_ = new GhostItemCell(_loc1_);
      }
      else if (_loc1_ == 2) {
        _loc2_ = new GhostStoneCell(["118"], _loc1_);
      }
      _loc4_ = ComponentFactory.Instance.creatCustomObject("equipGhost.ghostPos" + _loc1_);
      _loc2_.x = _loc4_.x;
      _loc2_.y = _loc4_.y;
      this.addChild(_loc2_);
      this._items.push(_loc2_);
      _loc1_++;
    }
    this._ratioTxt = ComponentFactory.Instance.creatComponentByStylename("equipGhost.successRatioTxt");
    this._ratioTxt.htmlText = LanguageMgr.GetTranslation("equipGhost.ratioLowTxt");
    this.addChild(this._ratioTxt);
    this._continuesBtn = ComponentFactory.Instance.creatComponentByStylename("equipGhost.continuousBtn");
    this.addChild(this._continuesBtn);
    this._view = this._controller.getView();
    this._view.visible = true;
    ($as(this._view, StoreBagView)).EquipList.setData(this._controller.model.canGhostEquipList);
    ($as(this._view, StoreBagView)).PropList.setData(this._controller.model.canGhostPropList);
    ($as(this._view, StoreBagView)).enableCellDoubleClick(true, $m(this, "dragDrop"));
    PositionUtils.setPos(this._view, "equipGhost.rightViewPos");
    this.addChild(this._view);
  }

  dragDrop(param1: CellEvent): void {
    var _loc2_: number = 0;
    var _loc3_: any = null;
    var _loc4_: any = null;
    var _loc5_: any = false;
    var _loc6_: BagCell = $as(param1.data, StoreBagCell);
    if (_loc6_ == null) {
      return;
    }
    var _loc7_: InventoryItemInfo = $as(_loc6_.info, InventoryItemInfo);
    if (_loc7_ == null) {
      return;
    }
    var _loc8_: number = 0;
    var _loc9_: any = this._items;
    for (_loc3_ of $each(this._items)) {
      if (_loc3_.info == _loc7_) {
        _loc3_.info = null;
        _loc6_.locked = false;
        return;
      }
    }
    _loc2_ = 1;
    if (_loc7_.CategoryID == 11) {
      if (_loc7_.Property1 == "117") {
        _loc2_ = 0;
      }
      else {
        if (_loc7_.Property1 != "118") {
          return;
        }
        _loc2_ = 2;
      }
    }
    if (_loc2_ == 1) {
      _loc4_ = PlayerManager.Instance.Self.getGhostDataByCategoryID(_loc7_.CategoryID);
      if (_loc4_) {
        _loc5_ = _loc4_.level >= EquipGhostManager.getInstance().model.topLvDic.get(_loc7_.CategoryID);
        if (_loc5_) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("equipGhost.upLevel"));
          return;
        }
      }
      SocketManager.Instance.out.sendMoveGoods(_loc7_.BagType, _loc7_.Place, 12, _loc2_, _loc7_.Count, true);
      EquipGhostManager.getInstance().chooseEquip(_loc7_);
    }
    else {
      SocketManager.Instance.out.sendMoveGoods(_loc7_.BagType, _loc7_.Place, 12, _loc2_, _loc7_.Count, true);
      if (_loc2_ == 0) {
        EquipGhostManager.getInstance().chooseLuckyMaterial(_loc7_);
      }
      else {
        EquipGhostManager.getInstance().chooseStoneMaterial(_loc7_);
      }
    }
  }

  refreshData(param1: BagEvent): void {
    var _loc2_: any = 0;
    var _loc3_: Dictionary = param1.changedSlots;
    var _loc4_: number = 0;
    var _loc5_: any = _loc3_;
    for (_loc2_ of $keys(_loc3_)) {
      if (_loc2_ < this._items.length) {
        this._items[_loc2_].info = PlayerManager.Instance.Self.StoreBag.items.get(_loc2_);
        if (_loc2_ == 0) {
          EquipGhostManager.getInstance().chooseLuckyMaterial(this._items[_loc2_].info);
        }
        else if (_loc2_ == 2) {
          EquipGhostManager.getInstance().chooseStoneMaterial(this._items[_loc2_].info);
        }
      }
    }
  }

  updateData(param1: CEvent = null): void {
    var _loc2_: number = 0;
    _loc2_ = 0;
    while (_loc2_ < 3) {
      this._items[_loc2_].info = PlayerManager.Instance.Self.StoreBag.items.get(_loc2_);
      _loc2_++;
    }
    this._ratioTxt.htmlText = LanguageMgr.GetTranslation("equipGhost.ratioLowTxt");
  }

  equipGhost(param1: MouseEvent): void {
    param1.stopImmediatePropagation();
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    if (this.checkMaterial()) {
      EquipGhostManager.getInstance().requestEquipGhost();
    }
  }

  checkMaterial(): boolean {
    var _loc1_: boolean = true;
    if (this._items[1].info == null) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("equipGhost.material1"));
      _loc1_ = false;
    }
    else if (this._items[2].info == null) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("equipGhost.material2"));
      _loc1_ = false;
    }
    return _loc1_;
  }

  show(): void {
    this.visible = true;
    this.updateData();
  }

  dispose(): void {
    TweenMax.killTweensOf(this._moveSprite);
    SoundManager.instance.resumeMusic();
    SoundManager.instance.stop("063");
    SoundManager.instance.stop("064");
    this.removeEvent();
    EquipGhostManager.getInstance().clearEquip();
    EquipGhostManager.getInstance().chooseStoneMaterial(null);
    EquipGhostManager.getInstance().chooseLuckyMaterial(null);
    this._items = null;
    if (this._area) {
      this._area.dispose();
    }
    this._area = null;
    if (this._luckyStoneCell) {
      ObjectUtils.disposeObject(this._luckyStoneCell);
    }
    this._luckyStoneCell = null;
    if (this._ghostStoneCell) {
      ObjectUtils.disposeObject(this._ghostStoneCell);
    }
    this._ghostStoneCell = null;
    if (this._ghostBtn) {
      ObjectUtils.disposeObject(this._ghostBtn);
    }
    this._ghostBtn = null;
    if (this._ghostHelpBtn) {
      ObjectUtils.disposeObject(this._ghostHelpBtn);
    }
    this._ghostHelpBtn = null;
    if (this._equipmentCell) {
      ObjectUtils.disposeObject(this._equipmentCell);
    }
    this._equipmentCell = null;
    ($as(this._view, StoreBagView)).enableCellDoubleClick(false, $m(this, "dragDrop"));
    if (this._view) {
      ObjectUtils.disposeObject(this._view);
    }
    this._view = null;
    if (this._ratioTxt) {
      ObjectUtils.disposeObject(this._ratioTxt);
    }
    this._ratioTxt = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  onEquipGhostResult(param1: CEvent): void {
    var _loc2_: boolean = param1.data;
    if (!_loc2_) {
      this.showResultEffect(false);
    }
    else {
      this.showResultEffect();
    }
  }

  showResultEffect(param1: boolean = true): void {
    this._ghostBtn.enable = true;
    if (!this._moveSprite) {
      this._moveSprite = new Sprite();
      this._moveSprite.mouseEnabled = false;
      this._moveSprite.mouseChildren = false;
      this.addChild(this._moveSprite);
    }
    if (param1) {
      this._successBit = this._successBit || ComponentFactory.Instance.creatBitmap("store.StoreIISuccessBitAsset");
      this._successBit.visible = true;
      if (this._failBit) {
        this._failBit.visible = false;
      }
      this._moveSprite.addChild(this._successBit);
      SoundManager.instance.pauseMusic();
      SoundManager.instance.play("063", false, false);
    }
    else {
      this._failBit = this._failBit || ComponentFactory.Instance.creatBitmap("store.StoreIIFailBitAsset");
      this._failBit.visible = true;
      if (this._successBit) {
        this._successBit.visible = false;
      }
      this._moveSprite.addChild(this._failBit);
      SoundManager.instance.pauseMusic();
      SoundManager.instance.play("064", false, false);
    }
    TweenMax.killTweensOf(this._moveSprite);
    this._moveSprite.y = 170;
    this._moveSprite.alpha = 1;
    TweenMax.to(this._moveSprite, 0.4, { "delay": 1.4, "y": 54, "alpha": 0, "onComplete": $m(this, "continueGhost"), "onCompleteParams": [param1] });
  }

  continueGhost(param1: boolean): void {
    SoundManager.instance.resumeMusic();
    SoundManager.instance.stop("063");
    SoundManager.instance.stop("064");
    var _loc2_: boolean = this._items && this._items.length > 2 && this._items[2].info != null;
    if (!param1 && this._continuesBtn.selected && _loc2_) {
      EquipGhostManager.getInstance().requestEquipGhost();
    }
  }

  onEquipGhostRatio(param1: CEvent): void {
    var _loc2_: number = MathUtils.getValueInRange(Number(param1.data), 1, 99);
    if (_loc2_ < 5) {
      this._ratioTxt.htmlText = LanguageMgr.GetTranslation("equipGhost.ratioLowTxt");
    }
    else {
      this._ratioTxt.htmlText = LanguageMgr.GetTranslation("equipGhost.ratioTxt", _loc2_);
    }
  }

  onEquipGhostState(param1: CEvent): void {
    var _loc2_: boolean = $as(param1.data, "Boolean");
    if (this._ghostBtn) {
      this._ghostBtn.enable = _loc2_;
    }
  }

}
$class(FineGhostView, "store.fineStore.view.FineGhostView", {
  implements: [Disposeable],
  fields(this: FineGhostView) {
    this._area ??= null;
    this._items ??= null;
    this._luckyStoneCell ??= null;
    this._ghostStoneCell ??= null;
    this._equipmentCell ??= null;
    this._ghostBtn ??= null;
    this._ghostHelpBtn ??= null;
    this._ratioTxt ??= null;
    this._continuesBtn ??= null;
    this._controller ??= null;
    this._view ??= null;
    this._moveSprite ??= null;
    this._successBit ??= null;
    this._failBit ??= null;
  },
});
