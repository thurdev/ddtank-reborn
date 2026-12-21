// Gerado de `store/view/transfer/StoreIITransferBG.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $keys, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { IStoreViewBG } from "../../IStoreViewBG";
import { TransferDragInArea } from "./TransferDragInArea";
import { TransferItemCell } from "./TransferItemCell";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { BagInfo } from "../../../ddt/data/BagInfo";
import { DragManager } from "../../../ddt/manager/DragManager";
import { DragEffect } from "../../../bagAndInfo/cell/DragEffect";
import { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { AlertManager } from "../../../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { EquipType } from "../../../ddt/data/EquipType";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { HoleConfirmAlert } from "./HoleConfirmAlert";
import { ExternalInterface } from "@ddt/flash/external/ExternalInterface";
import { navigateToURL } from "@ddt/flash/net/functions";
import { PathManager } from "../../../ddt/manager/PathManager";
import { URLRequest } from "@ddt/flash/net/URLRequest";
import { ConsortiaRateManager } from "../ConsortiaRateManager";
import type { MutipleImage } from "../../../com/pickgliss/ui/image/MutipleImage";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { MovieImage } from "../../../com/pickgliss/ui/image/MovieImage";
import type { Point } from "@ddt/flash/geom/Point";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { BagCell } from "../../../bagAndInfo/cell/BagCell";
import type { QuickBuyFrame } from "../../../ddt/command/QuickBuyFrame";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";
import type { HelpPrompt } from "../../HelpPrompt";
import type { HelpFrame } from "../../HelpFrame";

export class StoreIITransferBG extends Sprite {
  declare _bg: MutipleImage;
  declare _area: TransferDragInArea;
  declare _items: TransferItemCell[];
  declare _transferBtnAsset: BaseButton;
  declare _transferHelpAsset: BaseButton;
  declare transShine: MovieImage;
  declare transArr: MutipleImage;
  declare _pointArray: Point[];
  declare gold_txt: FilterFrameText;
  declare _transferBefore: boolean;
  declare _transferAfter: boolean;

  constructor() {
    super();
    $init(this);
    this.init();
    this.initEvent();
  }

  init(): void {
    var _loc2_: TransferItemCell = null;
    var _loc1_: number = 0;
    _loc2_ = null;
    this._bg = ComponentFactory.Instance.creatComponentByStylename("store.TransferBG");
    this.addChild(this._bg);
    this._transferBtnAsset = ComponentFactory.Instance.creatComponentByStylename("store.TransferBtn");
    this.addChild(this._transferBtnAsset);
    this._transferHelpAsset = ComponentFactory.Instance.creatComponentByStylename("store.StrengthNodeBtn");
    this.addChild(this._transferHelpAsset);
    this.transShine = ComponentFactory.Instance.creatComponentByStylename("store.StrengthButtonShine");
    this.transShine.mouseEnabled = false;
    this.transShine.mouseChildren = false;
    this.addChild(this.transShine);
    this.transArr = ComponentFactory.Instance.creatComponentByStylename("store.ArrowHeadTransferTip");
    this.addChild(this.transArr);
    this.gold_txt = ComponentFactory.Instance.creatComponentByStylename("store.TransferneedMoneyTxt");
    this.addChild(this.gold_txt);
    this.getCellsPoint();
    this._items = [];
    _loc1_ = 0;
    while (_loc1_ < 2) {
      _loc2_ = new TransferItemCell(_loc1_);
      _loc2_.addEventListener(Event.CHANGE, $m(this, "__itemInfoChange"));
      _loc2_.x = this._pointArray[_loc1_].x;
      _loc2_.y = this._pointArray[_loc1_].y;
      this.addChild(_loc2_);
      this._items.push(_loc2_);
      _loc1_++;
    }
    this._area = new TransferDragInArea(this._items);
    this.addChildAt(this._area, 0);
    this.hideArr();
    this.hide();
  }

  getCellsPoint(): void {
    var _loc2_: Point = null;
    this._pointArray = [];
    var _loc1_: number = 0;
    while (_loc1_ < 2) {
      _loc2_ = ComponentFactory.Instance.creatCustomObject("store.Transferpoint" + _loc1_);
      this._pointArray.push(_loc2_);
      _loc1_++;
    }
  }

  initEvent(): void {
    this._transferBtnAsset.addEventListener(MouseEvent.CLICK, $m(this, "__transferHandler"));
    this._transferHelpAsset.addEventListener(MouseEvent.CLICK, $m(this, "__openHelpHandler"));
  }

  removeEvent(): void {
    this._transferBtnAsset.removeEventListener(MouseEvent.CLICK, $m(this, "__transferHandler"));
    this._transferHelpAsset.removeEventListener(MouseEvent.CLICK, $m(this, "__openHelpHandler"));
  }

  startShine(param1: number): void {
    param1 |= 0;
    this._items[param1].startShine();
  }

  stopShine(): void {
    var _loc1_: number = 0;
    while (_loc1_ < 2) {
      this._items[_loc1_].stopShine();
      _loc1_++;
    }
  }

  showArr(): void {
    this.transArr.visible = true;
    this.transShine.movie.play();
  }

  hideArr(): void {
    this.transArr.visible = false;
    this.transShine.movie.gotoAndStop(1);
  }

  get area(): TransferItemCell[] {
    return this._items;
  }

  dragDrop(param1: BagCell): void {
    var _loc3_: TransferItemCell = null;
    if (param1 == null) {
      return;
    }
    var _loc2_: InventoryItemInfo = $as(param1.info, InventoryItemInfo);
    for (_loc3_ of $each(this._items)) {
      if (_loc3_.info == null) {
        if (this._items[0].info && this._items[0].info.CategoryID != _loc2_.CategoryID || this._items[1].info && this._items[1].info.CategoryID != _loc2_.CategoryID) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.fusion.TransferItemCell.put"));
          return;
        }
        SocketManager.Instance.out.sendMoveGoods(_loc2_.BagType, _loc2_.Place, BagInfo.STOREBAG, _loc3_.index, 1);
        DragManager.acceptDrag(_loc3_, DragEffect.NONE);
        return;
      }
    }
  }

  __transferHandler(param1: MouseEvent): void {
    var _loc4_: BaseAlerFrame = null;
    var _loc5_: BaseAlerFrame = null;
    SoundManager.instance.play("008");
    param1.stopImmediatePropagation();
    var _loc2_: TransferItemCell = $as(this._items[0], TransferItemCell);
    var _loc3_: TransferItemCell = $as(this._items[1], TransferItemCell);
    if (this._showDontClickTip()) {
      return;
    }
    if (_loc2_.info && _loc3_.info) {
      if (PlayerManager.Instance.Self.Gold < Number(this.gold_txt.text)) {
        _loc4_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("tank.room.RoomIIView2.notenoughmoney.title"), LanguageMgr.GetTranslation("tank.view.GoldInadequate"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
        _loc4_.moveEnable = false;
        _loc4_.addEventListener(FrameEvent.RESPONSE, $m(this, "_responseV"));
        return;
      }
      this.hideArr();
      this._transferAfter = false;
      this._transferBefore = false;
      if (EquipType.isArm(_loc2_.info) || EquipType.isCloth(_loc2_.info) || EquipType.isHead(_loc2_.info) || EquipType.isArm(_loc3_.info) || EquipType.isCloth(_loc3_.info) || EquipType.isHead(_loc3_.info)) {
        this.confirmTransferHole();
      }
      else {
        _loc5_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("store.view.transfer.StoreIITransferBG.sure"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, true, true, LayerManager.ALPHA_BLOCKGOUND);
        _loc5_.addEventListener(FrameEvent.RESPONSE, $m(this, "_responseII"));
      }
    }
    else {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.transfer.EmptyItem"));
    }
  }

  _responseV(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    ($as(param1.currentTarget, BaseAlerFrame)).removeEventListener(FrameEvent.RESPONSE, $m(this, "_responseV"));
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      this.okFastPurchaseGold();
    }
    ObjectUtils.disposeObject(param1.currentTarget);
  }

  okFastPurchaseGold(): void {
    var _loc1_: QuickBuyFrame = ComponentFactory.Instance.creatCustomObject("core.QuickFrame");
    _loc1_.setTitleText(LanguageMgr.GetTranslation("tank.view.store.matte.goldQuickBuy"));
    _loc1_.itemID = EquipType.GOLD_BOX;
    LayerManager.Instance.addToLayer(_loc1_, LayerManager.GAME_TOP_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  _response(param1: FrameEvent): void {
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      this.depositAction();
    }
    ObjectUtils.disposeObject(param1.target);
  }

  _responseII(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = (param1.currentTarget as BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "_responseII"));
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      this._transferAfter = true;
      this._transferBefore = true;
      this.sendSocket();
    }
    else {
      this.cannel();
    }
    ObjectUtils.disposeObject(param1.target);
  }

  cannel(): void {
    this.showArr();
  }

  confirmTransferHole(): void {
    var _loc1_: InventoryItemInfo = $as(this._items[0].info, InventoryItemInfo);
    var _loc2_: InventoryItemInfo = $as(this._items[1].info, InventoryItemInfo);
    var _loc3_: number = -1;
    var _loc4_: number = -1;
    var _loc5_: number = _loc1_.Hole1 + _loc1_.Hole2 + _loc1_.Hole3 + _loc1_.Hole4 + _loc2_.Hole1 + _loc2_.Hole2 + _loc2_.Hole3 + _loc2_.Hole4;
    if (_loc5_ > 0) {
      _loc3_ = 1;
    }
    if (_loc1_.Hole5 >= 0 || _loc1_.Hole6 >= 0 || _loc2_.Hole5 >= 0 || _loc2_.Hole6 >= 0 || _loc1_.Hole5Exp > 0 || _loc1_.Hole6Exp > 0 || _loc2_.Hole5Exp > 0 || _loc2_.Hole6Exp > 0) {
      _loc4_ = 1;
    }
    var _loc6_: HoleConfirmAlert = ComponentFactory.Instance.creatCustomObject("store.view.transfer.HoleConfirmAlert", [_loc3_, _loc4_]);
    _loc6_.addEventListener(FrameEvent.RESPONSE, $m(this, "__confirmHoleResponse"));
    LayerManager.Instance.addToLayer(_loc6_, LayerManager.STAGE_DYANMIC_LAYER, true, LayerManager.ALPHA_BLOCKGOUND);
  }

  __confirmHoleResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: HoleConfirmAlert = $as(param1.currentTarget, HoleConfirmAlert);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__confirmHoleResponse"));
    if (param1.responseCode == FrameEvent.ENTER_CLICK || param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      this._transferBefore = _loc2_.state1;
      this._transferAfter = _loc2_.state2;
      this.sendSocket();
    }
    else {
      this.showArr();
    }
    ObjectUtils.disposeObject(_loc2_);
  }

  depositAction(): void {
    if (ExternalInterface.available) {
      ExternalInterface.call("setFlashCall");
    }
    navigateToURL(new URLRequest(PathManager.solveFillPage()), "_blank");
  }

  isComposeStrengthen(param1: BagCell): boolean {
    if (param1.itemInfo.StrengthenLevel > 0) {
      return true;
    }
    if (param1.itemInfo.AttackCompose > 0) {
      return true;
    }
    if (param1.itemInfo.DefendCompose > 0) {
      return true;
    }
    if (param1.itemInfo.LuckCompose > 0) {
      return true;
    }
    if (param1.itemInfo.AgilityCompose > 0) {
      return true;
    }
    return false;
  }

  sendSocket(): void {
    SocketManager.Instance.out.sendItemTransfer(this._transferBefore, this._transferAfter);
  }

  __itemInfoChange(param1: Event): void {
    this.gold_txt.text = "0";
    var _loc2_: TransferItemCell = this._items[0];
    var _loc3_: TransferItemCell = this._items[1];
    if (_loc2_.info) {
      _loc2_.categoryId = -1;
      if (_loc3_.info) {
        _loc2_.categoryId = _loc2_.info.CategoryID;
      }
      _loc3_.categoryId = _loc2_.info.CategoryID;
    }
    else {
      _loc3_.categoryId = -1;
      if (_loc3_.info) {
        _loc2_.categoryId = _loc3_.info.CategoryID;
      }
      else {
        _loc2_.categoryId = -1;
      }
    }
    if (_loc2_.info) {
      _loc2_.Refinery = _loc3_.Refinery = _loc2_.info.RefineryLevel;
    }
    else if (_loc3_.info) {
      _loc2_.Refinery = _loc3_.Refinery = _loc3_.info.RefineryLevel;
    }
    else {
      _loc2_.Refinery = _loc3_.Refinery = -1;
    }
    if (_loc2_.info && _loc3_.info) {
      if (_loc2_.info.CategoryID != _loc3_.info.CategoryID) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.transfer.StoreIITransferBG.put"));
        return;
      }
      if (this.isComposeStrengthen(_loc2_) || this.isOpenHole(_loc2_) || this.isHasBead(_loc2_) || this.isComposeStrengthen(_loc3_) || this.isOpenHole(_loc3_) || this.isHasBead(_loc3_) || _loc2_.itemInfo.isHasLatentEnergy || _loc3_.itemInfo.isHasLatentEnergy) {
        this.showArr();
        this.goldMoney();
      }
      else {
        this.hideArr();
      }
    }
    else {
      this.hideArr();
    }
    if (_loc2_.info && !_loc3_.info) {
      ConsortiaRateManager.instance.sendTransferShowLightEvent(_loc2_.info, true);
    }
    else if (_loc3_.info && !_loc2_.info) {
      ConsortiaRateManager.instance.sendTransferShowLightEvent(_loc3_.info, true);
    }
    else {
      ConsortiaRateManager.instance.sendTransferShowLightEvent(null, false);
    }
  }

  _showDontClickTip(): boolean {
    var _loc1_: TransferItemCell = this._items[0];
    var _loc2_: TransferItemCell = this._items[1];
    if (_loc1_.info == null && _loc2_.info == null) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.transfer.NoItem"));
      return true;
    }
    if (_loc1_.info == null || _loc2_.info == null) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.transfer.EmptyItem"));
      return true;
    }
    if (!this.isComposeStrengthen(_loc1_) && !this.isOpenHole(_loc1_) && !this.isHasBead(_loc1_) && !this.isComposeStrengthen(_loc2_) && !this.isOpenHole(_loc2_) && !this.isHasBead(_loc2_) && !_loc1_.itemInfo.isHasLatentEnergy && !_loc2_.itemInfo.isHasLatentEnergy) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.showTips.transfer.dontTransferII"));
      return true;
    }
    return false;
  }

  isHasBead(param1: BagCell): boolean {
    var _loc2_: InventoryItemInfo = param1.itemInfo;
    return _loc2_.Hole1 + _loc2_.Hole2 + _loc2_.Hole3 + _loc2_.Hole4 + _loc2_.Hole5 + _loc2_.Hole6 > 0;
  }

  isOpenHole(param1: BagCell): boolean {
    if (param1.itemInfo.Hole5Level > 0 || param1.itemInfo.Hole6Level > 0 || param1.itemInfo.Hole5Exp > 0 || param1.itemInfo.Hole6Exp > 0) {
      return true;
    }
    return false;
  }

  goldMoney(): void {
    this.gold_txt.text = "10000";
  }

  show(): void {
    this.initEvent();
    this.visible = true;
    this.updateData();
  }

  refreshData(param1: Dictionary): void {
    var _loc2_: any = null;
    var _loc3_: number = 0;
    for (_loc2_ of $keys(param1)) {
      _loc3_ = int(_loc2_);
      if (_loc3_ < this._items.length) {
        this._items[_loc3_].info = PlayerManager.Instance.Self.StoreBag.items.get(_loc3_);
      }
    }
  }

  updateData(): void {
    var _loc1_: number = 0;
    while (_loc1_ < 2) {
      this._items[_loc1_].info = PlayerManager.Instance.Self.StoreBag.items.get(_loc1_);
      _loc1_++;
    }
  }

  hide(): void {
    this.removeEvent();
    this.visible = false;
  }

  __openHelpHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    param1.stopImmediatePropagation();
    var _loc2_: HelpPrompt = ComponentFactory.Instance.creat("store.transferHelp");
    var _loc3_: HelpFrame = ComponentFactory.Instance.creat("store.helpFrame");
    _loc3_.setView(_loc2_);
    _loc3_.titleText = LanguageMgr.GetTranslation("store.view.transfer.StoreIITransferBG.move");
    LayerManager.Instance.addToLayer(_loc3_, LayerManager.STAGE_DYANMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  clearTransferItemCell(): void {
    var _loc1_: TransferItemCell = this._items[0];
    var _loc2_: TransferItemCell = this._items[1];
    if (_loc1_.info != null) {
      SocketManager.Instance.out.sendMoveGoods(BagInfo.STOREBAG, _loc1_.index, _loc1_.itemBagType, -1);
    }
    if (_loc2_.info != null) {
      SocketManager.Instance.out.sendMoveGoods(BagInfo.STOREBAG, _loc2_.index, _loc2_.itemBagType, -1);
    }
  }

  dispose(): void {
    this.removeEvent();
    var _loc1_: number = 0;
    while (_loc1_ < this._items.length) {
      this._items[_loc1_].removeEventListener(Event.CHANGE, $m(this, "__itemInfoChange"));
      this._items[_loc1_].dispose();
      _loc1_++;
    }
    this._items = null;
    this._pointArray = null;
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._area) {
      ObjectUtils.disposeObject(this._area);
    }
    this._area = null;
    if (this._transferBtnAsset) {
      ObjectUtils.disposeObject(this._transferBtnAsset);
    }
    this._transferBtnAsset = null;
    if (this._transferHelpAsset) {
      ObjectUtils.disposeObject(this._transferHelpAsset);
    }
    this._transferHelpAsset = null;
    if (this.transShine) {
      ObjectUtils.disposeObject(this.transShine);
    }
    this.transShine = null;
    if (this.transArr) {
      ObjectUtils.disposeObject(this.transArr);
    }
    this.transArr = null;
    if (this.gold_txt) {
      ObjectUtils.disposeObject(this.gold_txt);
    }
    this.gold_txt = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(StoreIITransferBG, "store.view.transfer.StoreIITransferBG", {
  implements: [IStoreViewBG],
  fields(this: StoreIITransferBG) {
    this._bg ??= null;
    this._area ??= null;
    this._items ??= null;
    this._transferBtnAsset ??= null;
    this._transferHelpAsset ??= null;
    this.transShine ??= null;
    this.transArr ??= null;
    this._pointArray ??= null;
    this.gold_txt ??= null;
    this._transferBefore = false;
    this._transferAfter = false;
  },
  describe: "a:area:__AS3__.vec::Vector.<store.view.transfer::TransferItemCell>:readonly",
});
