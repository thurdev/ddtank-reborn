// Gerado de `store/view/storeBag/StoreBagView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { StoreBagListView } from "./StoreBagListView";
import { StoreSingleBagListView } from "./StoreSingleBagListView";
import { StoreBagbgbmp } from "./StoreBagbgbmp";
import { Shape } from "@ddt/flash/display/Shape";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { CellEvent } from "../../../ddt/events/CellEvent";
import { CellMenu } from "../../../bagAndInfo/bag/CellMenu";
import { PlayerPropertyEvent } from "../../../ddt/events/PlayerPropertyEvent";
import { StoreMainView } from "../../StoreMainView";
import { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";
import { BagCell } from "../../../bagAndInfo/cell/BagCell";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { EquipType } from "../../../ddt/data/EquipType";
import { BreakGoodsView } from "../../../bagAndInfo/bag/BreakGoodsView";
import { AddPricePanel } from "../../../ddt/view/goods/AddPricePanel";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { PlayerInfo } from "../../../ddt/data/player/PlayerInfo";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { StoreBagController } from "./StoreBagController";
import type { StoreModel } from "../../data/StoreModel";
import type { ScaleFrameImage } from "../../../com/pickgliss/ui/image/ScaleFrameImage";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { RichesButton } from "../../../bagAndInfo/bag/RichesButton";
import type { StoreBagBgWHPoint } from "../../StoreBagBgWHPoint";
import type { MutipleImage } from "../../../com/pickgliss/ui/image/MutipleImage";
import type { Event } from "@ddt/flash/events/Event";

export class StoreBagView extends Sprite {
  declare _controller: StoreBagController;
  declare _model: StoreModel;
  declare _equipmentView: StoreBagListView;
  declare _propView: StoreBagListView;
  declare _singleView: StoreSingleBagListView;
  declare _bitmapBg: StoreBagbgbmp;
  declare bagBg: ScaleFrameImage;
  declare msg_txt: ScaleFrameImage;
  declare goldTxt: FilterFrameText;
  declare moneyTxt: FilterFrameText;
  declare giftTxt: FilterFrameText;
  declare _goldButton: RichesButton;
  declare _giftButton: RichesButton;
  declare _moneyButton: RichesButton;
  declare _bgPoint: StoreBagBgWHPoint;
  declare _bgShape: Shape;

  constructor() {
    super();
    $init(this);
  }

  setup(param1: StoreBagController): void {
    this._controller = param1;
    this._model = this._controller.model;
    this.init();
    this.initEvents();
  }

  init(): void {
    this._bitmapBg = new StoreBagbgbmp();
    this.addChildAt(this._bitmapBg, 0);
    this.bagBg = ComponentFactory.Instance.creatComponentByStylename("store.bagBG");
    this._bgPoint = ComponentFactory.Instance.creatCustomObject("store.bagBGWHPoint");
    this._bgShape = new Shape();
    this.bagBg.addChild(this._bgShape);
    this.addChild(this.bagBg);
    var _loc1_: MutipleImage = ComponentFactory.Instance.creatComponentByStylename("store.ShowMoneyBG");
    this.addChild(_loc1_);
    this.msg_txt = ComponentFactory.Instance.creatComponentByStylename("store.bagMsg");
    this.addChild(this.msg_txt);
    this.msg_txt.setFrame(1);
    this.moneyTxt = ComponentFactory.Instance.creatComponentByStylename("store.bagMoneyTxt");
    this.addChild(this.moneyTxt);
    this._goldButton = ComponentFactory.Instance.creatCustomObject("store.StoreBagView.GoldButton");
    this._goldButton.tipData = LanguageMgr.GetTranslation("tank.view.bagII.GoldDirections");
    this.addChild(this._goldButton);
    this.giftTxt = ComponentFactory.Instance.creatComponentByStylename("store.bagGiftTxt");
    this.addChild(this.giftTxt);
    this._giftButton = ComponentFactory.Instance.creatCustomObject("store.StoreBagView.GiftButton");
    this._giftButton.tipData = LanguageMgr.GetTranslation("tank.view.bagII.GiftDirections");
    this.addChild(this._giftButton);
    this._moneyButton = ComponentFactory.Instance.creatCustomObject("store.StoreBagView.MoneyButton");
    this._moneyButton.tipData = LanguageMgr.GetTranslation("tank.view.bagII.MoneyDirections");
    this.addChild(this._moneyButton);
    this.goldTxt = ComponentFactory.Instance.creatComponentByStylename("store.bagGoldTxt");
    this.addChild(this.goldTxt);
    this._equipmentView = ComponentFactory.Instance.creatCustomObject("store.StoreBagListViewEquip");
    this._propView = ComponentFactory.Instance.creatCustomObject("store.StoreBagListViewProp");
    this._singleView = ComponentFactory.Instance.creatCustomObject("store.StoreSingleBagListView");
    this._equipmentView.setup(0, this._controller, StoreBagListView.SMALLGRID);
    this._propView.setup(1, this._controller, StoreBagListView.SMALLGRID);
    this._singleView.setup(0, this._controller, StoreSingleBagListView.SINGLEBAG);
    this.addChild(this._equipmentView);
    this.addChild(this._propView);
    this.addChild(this._singleView);
    this.updateMoney();
  }

  initEvents(): void {
    this._equipmentView.addEventListener(CellEvent.ITEM_CLICK, $m(this, "__cellClick"));
    this._propView.addEventListener(CellEvent.ITEM_CLICK, $m(this, "__cellClick"));
    this._singleView.addEventListener(CellEvent.ITEM_CLICK, $m(this, "__cellClick"));
    CellMenu.instance.addEventListener(CellMenu.ADDPRICE, $m(this, "__cellAddPrice"));
    CellMenu.instance.addEventListener(CellMenu.MOVE, $m(this, "__cellMove"));
    this._model.info.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__propertyChange"));
  }

  removeEvents(): void {
    this._equipmentView.removeEventListener(CellEvent.ITEM_CLICK, $m(this, "__cellClick"));
    this._propView.removeEventListener(CellEvent.ITEM_CLICK, $m(this, "__cellClick"));
    CellMenu.instance.removeEventListener(CellMenu.ADDPRICE, $m(this, "__cellAddPrice"));
    CellMenu.instance.removeEventListener(CellMenu.MOVE, $m(this, "__cellMove"));
    this._model.info.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__propertyChange"));
  }

  setData(param1: StoreModel): void {
    if (this._controller.currentPanel == StoreMainView.STRENGTH) {
      this._equipmentView.setData(this._model.canStrthEqpmtList);
      this._propView.setData(this._model.strthAndANchList);
      this.bagBg.setFrame(1);
      this._bgShape.graphics.clear();
      this._bgShape.graphics.beginFill(int(this._bgPoint.pointArr[0]));
      this._bgShape.graphics.drawRect(Number(this._bgPoint.pointArr[1]), Number(this._bgPoint.pointArr[2]), Number(this._bgPoint.pointArr[3]), Number(this._bgPoint.pointArr[4]));
      this._bgShape.graphics.drawRect(Number(this._bgPoint.pointArr[5]), Number(this._bgPoint.pointArr[6]), Number(this._bgPoint.pointArr[7]), Number(this._bgPoint.pointArr[8]));
      this.changeToDoubleBagView();
    }
    else if (this._controller.currentPanel == StoreMainView.COMPOSE) {
      this._equipmentView.setData(this._model.canCpsEquipmentList);
      this._propView.setData(this._model.cpsAndANchList);
      this.bagBg.setFrame(1);
      this._bgShape.graphics.clear();
      this._bgShape.graphics.beginFill(int(this._bgPoint.pointArr[0]));
      this._bgShape.graphics.drawRect(Number(this._bgPoint.pointArr[1]), Number(this._bgPoint.pointArr[2]), Number(this._bgPoint.pointArr[3]), Number(this._bgPoint.pointArr[4]));
      this._bgShape.graphics.drawRect(Number(this._bgPoint.pointArr[5]), Number(this._bgPoint.pointArr[6]), Number(this._bgPoint.pointArr[7]), Number(this._bgPoint.pointArr[8]));
      this.changeToDoubleBagView();
    }
    else if (this._controller.currentPanel == StoreMainView.FUSION) {
      this._equipmentView.setData(this._model.canRongLiangEquipmengtList);
      this._propView.setData(this._model.canRongLiangPropList);
      this.bagBg.setFrame(1);
      this._bgShape.graphics.clear();
      this._bgShape.graphics.beginFill(int(this._bgPoint.pointArr[0]));
      this._bgShape.graphics.drawRect(Number(this._bgPoint.pointArr[1]), Number(this._bgPoint.pointArr[2]), Number(this._bgPoint.pointArr[3]), Number(this._bgPoint.pointArr[4]));
      this._bgShape.graphics.drawRect(Number(this._bgPoint.pointArr[5]), Number(this._bgPoint.pointArr[6]), Number(this._bgPoint.pointArr[7]), Number(this._bgPoint.pointArr[8]));
      this.changeToDoubleBagView();
    }
    else if (this._controller.currentPanel == StoreMainView.EMBED) {
      this._equipmentView.setData(this._model.canEmbedEquipList);
      this._propView.setData(this._model.canEmbedPropList);
      this.bagBg.setFrame(1);
      this._bgShape.graphics.clear();
      this._bgShape.graphics.beginFill(int(this._bgPoint.pointArr[0]));
      this._bgShape.graphics.drawRect(Number(this._bgPoint.pointArr[1]), Number(this._bgPoint.pointArr[2]), Number(this._bgPoint.pointArr[3]), Number(this._bgPoint.pointArr[4]));
      this._bgShape.graphics.drawRect(Number(this._bgPoint.pointArr[5]), Number(this._bgPoint.pointArr[6]), Number(this._bgPoint.pointArr[7]), Number(this._bgPoint.pointArr[8]));
      this.changeToDoubleBagView();
    }
    else if (this._controller.currentPanel == StoreMainView.LIANGHUA) {
      this._equipmentView.setData(this._model.canLianhuaEquipList);
      this._propView.setData(this._model.canLianhuaPropList);
      this.bagBg.setFrame(1);
      this._bgShape.graphics.clear();
      this._bgShape.graphics.beginFill(int(this._bgPoint.pointArr[0]));
      this._bgShape.graphics.drawRect(Number(this._bgPoint.pointArr[1]), Number(this._bgPoint.pointArr[2]), Number(this._bgPoint.pointArr[3]), Number(this._bgPoint.pointArr[4]));
      this._bgShape.graphics.drawRect(Number(this._bgPoint.pointArr[5]), Number(this._bgPoint.pointArr[6]), Number(this._bgPoint.pointArr[7]), Number(this._bgPoint.pointArr[8]));
      this.changeToDoubleBagView();
    }
    else if (this._controller.currentPanel == StoreMainView.EXALT) {
      this._equipmentView.setData(this._model.canExaltEqpmtList);
      this._propView.setData(this._model.exaltRock);
      this.bagBg.setFrame(1);
      this._bgShape.graphics.clear();
      this._bgShape.graphics.beginFill(int(this._bgPoint.pointArr[0]));
      this._bgShape.graphics.drawRect(Number(this._bgPoint.pointArr[1]), Number(this._bgPoint.pointArr[2]), Number(this._bgPoint.pointArr[3]), Number(this._bgPoint.pointArr[4]));
      this._bgShape.graphics.drawRect(Number(this._bgPoint.pointArr[5]), Number(this._bgPoint.pointArr[6]), Number(this._bgPoint.pointArr[7]), Number(this._bgPoint.pointArr[8]));
      this.changeToDoubleBagView();
    }
    else if (this._controller.currentPanel == StoreMainView.WISHBEAD) {
      this._equipmentView.setData(this._model.canWishBeadEqpmtList);
      this._propView.setData(this._model.wishBeadRock);
      this.bagBg.setFrame(1);
      this._bgShape.graphics.clear();
      this._bgShape.graphics.beginFill(int(this._bgPoint.pointArr[0]));
      this._bgShape.graphics.drawRect(Number(this._bgPoint.pointArr[1]), Number(this._bgPoint.pointArr[2]), Number(this._bgPoint.pointArr[3]), Number(this._bgPoint.pointArr[4]));
      this._bgShape.graphics.drawRect(Number(this._bgPoint.pointArr[5]), Number(this._bgPoint.pointArr[6]), Number(this._bgPoint.pointArr[7]), Number(this._bgPoint.pointArr[8]));
      this.changeToDoubleBagView();
    }
    else if (this._controller.currentPanel == StoreMainView.LatentEnergy) {
      this._equipmentView.setData(this._model.canLatentEnergyEqpmtList);
      this._propView.setData(this._model.PotentialRock);
      this.bagBg.setFrame(1);
      this._bgShape.graphics.clear();
      this._bgShape.graphics.beginFill(int(this._bgPoint.pointArr[0]));
      this._bgShape.graphics.drawRect(Number(this._bgPoint.pointArr[1]), Number(this._bgPoint.pointArr[2]), Number(this._bgPoint.pointArr[3]), Number(this._bgPoint.pointArr[4]));
      this._bgShape.graphics.drawRect(Number(this._bgPoint.pointArr[5]), Number(this._bgPoint.pointArr[6]), Number(this._bgPoint.pointArr[7]), Number(this._bgPoint.pointArr[8]));
      this.changeToDoubleBagView();
    }
    else if (this._controller.currentPanel == StoreMainView.GemStone) {
      this.bagBg.setFrame(2);
      this._bgShape.graphics.clear();
      this._bgShape.graphics.beginFill(int(this._bgPoint.pointArr[0]));
      this._bgShape.graphics.drawRect(Number(this._bgPoint.pointArr[1]), Number(this._bgPoint.pointArr[2]), Number(this._bgPoint.pointArr[3]), Number(this._bgPoint.pointArr[4]));
      this._bgShape.graphics.drawRect(Number(this._bgPoint.pointArr[5]), Number(this._bgPoint.pointArr[6]), Number(this._bgPoint.pointArr[7]), Number(this._bgPoint.pointArr[8]));
      this.changeToDoubleBagView();
    }
    else {
      this._singleView.setData(this._model.canTransEquipmengtList);
      this.bagBg.setFrame(3);
      this._bgShape.graphics.clear();
      this._bgShape.graphics.beginFill(int(this._bgPoint.pointArr[0]));
      this._bgShape.graphics.drawRect(Number(this._bgPoint.pointArr[9]), Number(this._bgPoint.pointArr[10]), Number(this._bgPoint.pointArr[11]), Number(this._bgPoint.pointArr[12]));
      this.changeToSingleBagView();
    }
  }

  changeToSingleBagView(): void {
    this._equipmentView.visible = false;
    this._propView.visible = false;
    this._singleView.visible = true;
  }

  changeToDoubleBagView(): void {
    this._equipmentView.visible = true;
    this._propView.visible = true;
    this._singleView.visible = false;
  }

  __cellClick(param1: CellEvent): void {
    var _loc3_: InventoryItemInfo = null;
    param1.stopImmediatePropagation();
    var _loc2_: BagCell = $as(param1.data, BagCell);
    if (_loc2_) {
      _loc3_ = $as(_loc2_.info, InventoryItemInfo);
    }
    if (_loc3_ == null) {
      return;
    }
    if (!_loc2_.locked) {
      SoundManager.instance.play("008");
      if (!EquipType.isPackage(_loc3_)) {
        _loc2_.dragStart();
      }
    }
  }

  createBreakWin(param1: BagCell): void {
    SoundManager.instance.play("008");
    var _loc2_: BreakGoodsView = new BreakGoodsView();
    _loc2_.cell = param1;
    _loc2_.show();
  }

  __cellAddPrice(param1: Event): void {
    var _loc2_: BagCell = CellMenu.instance.cell;
    if (_loc2_) {
      AddPricePanel.Instance.setInfo(_loc2_.itemInfo, false);
      LayerManager.Instance.addToLayer(AddPricePanel.Instance, LayerManager.STAGE_DYANMIC_LAYER, true);
    }
  }

  __cellMove(param1: Event): void {
    SoundManager.instance.play("008");
    var _loc2_: BagCell = CellMenu.instance.cell;
    if (_loc2_) {
      _loc2_.dragStart();
    }
  }

  getPropCell(param1: number): BagCell {
    param1 |= 0;
    return this._propView.getCellByPos(param1);
  }

  getEquipCell(param1: number): BagCell {
    param1 |= 0;
    return this._equipmentView.getCellByPos(param1);
  }

  get EquipList(): StoreBagListView {
    return this._equipmentView;
  }

  get PropList(): StoreBagListView {
    return this._propView;
  }

  __propertyChange(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get("Money") || param1.changedProperties.get("Gold") || param1.changedProperties.get(PlayerInfo.GIFT)) {
      this.updateMoney();
    }
  }

  updateMoney(): void {
    this.goldTxt.text = String(PlayerManager.Instance.Self.Gold);
    this.moneyTxt.text = String(PlayerManager.Instance.Self.Money);
    this.giftTxt.text = String(PlayerManager.Instance.Self.Gift);
  }

  enableCellDoubleClick(param1: boolean, param2: Function): void {
    if (param1 && param2) {
      this._equipmentView.addEventListener("doubleclick", param2);
      this._propView.addEventListener("doubleclick", param2);
    }
    else {
      this._equipmentView.removeEventListener("doubleclick", param2);
      this._propView.removeEventListener("doubleclick", param2);
    }
  }

  dispose(): void {
    this.removeEvents();
    if (this._bitmapBg) {
      ObjectUtils.disposeObject(this._bitmapBg);
    }
    this._bitmapBg = null;
    if (this.bagBg) {
      ObjectUtils.disposeObject(this.bagBg);
    }
    this.bagBg = null;
    if (this.msg_txt) {
      ObjectUtils.disposeObject(this.msg_txt);
    }
    this.msg_txt = null;
    if (this._equipmentView) {
      ObjectUtils.disposeObject(this._equipmentView);
    }
    this._equipmentView = null;
    if (this._propView) {
      ObjectUtils.disposeObject(this._propView);
    }
    this._propView = null;
    if (this._singleView) {
      ObjectUtils.disposeObject(this._singleView);
    }
    this._singleView = null;
    if (this.goldTxt) {
      ObjectUtils.disposeObject(this.goldTxt);
    }
    this.goldTxt = null;
    if (this.moneyTxt) {
      ObjectUtils.disposeObject(this.moneyTxt);
    }
    this.moneyTxt = null;
    if (this.giftTxt) {
      ObjectUtils.disposeObject(this.giftTxt);
    }
    this.giftTxt = null;
    if (this._goldButton) {
      ObjectUtils.disposeObject(this._goldButton);
    }
    this._goldButton = null;
    if (this._giftButton) {
      ObjectUtils.disposeObject(this._giftButton);
    }
    this._giftButton = null;
    if (this._moneyButton) {
      ObjectUtils.disposeObject(this._moneyButton);
    }
    this._moneyButton = null;
    if (this._bgShape) {
      ObjectUtils.disposeObject(this._bgShape);
    }
    this._bgShape = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(StoreBagView, "store.view.storeBag.StoreBagView", {
  implements: [Disposeable],
  fields(this: StoreBagView) {
    this._controller ??= null;
    this._model ??= null;
    this._equipmentView ??= null;
    this._propView ??= null;
    this._singleView ??= null;
    this._bitmapBg ??= null;
    this.bagBg ??= null;
    this.msg_txt ??= null;
    this.goldTxt ??= null;
    this.moneyTxt ??= null;
    this.giftTxt ??= null;
    this._goldButton ??= null;
    this._giftButton ??= null;
    this._moneyButton ??= null;
    this._bgPoint ??= null;
    this._bgShape ??= null;
  },
  describe: "v:msg_txt:com.pickgliss.ui.image::ScaleFrameImage;a:EquipList:store.view.storeBag::StoreBagListView:readonly;a:PropList:store.view.storeBag::StoreBagListView:readonly",
});
