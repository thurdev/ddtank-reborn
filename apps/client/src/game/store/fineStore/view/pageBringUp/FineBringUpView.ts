// Gerado de `store/fineStore/view/pageBringUp/FineBringUpView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $is, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../../com/pickgliss/ui/core/Disposeable";
import { IObserver } from "./IObserver";
import { ForgeRightBgView } from "../../../forge/ForgeRightBgView";
import { FineBringUpCell } from "./FineBringUpCell";
import { FineBringUpBagListView } from "./FineBringUpBagListView";
import { FineBringUpRightDragSprite } from "./FineBringUpRightDragSprite";
import { FineBringUpLeftDragSprite } from "./FineBringUpLeftDragSprite";
import { OneLineTip } from "../../../../ddt/view/tips/OneLineTip";
import { BagInfo } from "../../../../ddt/data/BagInfo";
import { FineBringUpController } from "../../../FineBringUpController";
import { InventoryItemInfo } from "../../../../ddt/data/goods/InventoryItemInfo";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../../../ddt/utils/PositionUtils";
import { LanguageMgr } from "../../../../ddt/manager/LanguageMgr";
import { BringupScrollCell } from "./BringupScrollCell";
import { HelpFrameUtils } from "../../../../ddt/utils/HelpFrameUtils";
import { ServerConfigManager } from "../../../../ddt/manager/ServerConfigManager";
import { PlayerManager } from "../../../../ddt/manager/PlayerManager";
import { CellEvent } from "../../../../ddt/events/CellEvent";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { PlayerPropertyEvent } from "../../../../ddt/events/PlayerPropertyEvent";
import { MessageTipManager } from "../../../../ddt/manager/MessageTipManager";
import { BuySingleGoodsView } from "../../../../shop/view/BuySingleGoodsView";
import { LayerManager } from "../../../../com/pickgliss/ui/LayerManager";
import { TweenLite } from "../../../../com/greensock/TweenLite";
import { setTimeout } from "@ddt/flash/utils/functions";
import { Mouse } from "@ddt/flash/ui/Mouse";
import { StageReferance } from "../../../../com/pickgliss/toplevel/StageReferance";
import { LockableBagCell } from "../../../../bagAndInfo/cell/LockableBagCell";
import { GameInSocketOut } from "../../../../ddt/manager/GameInSocketOut";
import { SoundManager } from "../../../../ddt/manager/SoundManager";
import { BaglockedManager } from "../../../../baglocked/BaglockedManager";
import { LatentEnergyManager } from "../../../../latentEnergy/LatentEnergyManager";
import { LatentEnergyEvent } from "../../../../latentEnergy/LatentEnergyEvent";
import { NewHandContainer } from "../../../../trainer/view/NewHandContainer";
import { ArrowType } from "../../../../trainer/data/ArrowType";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { SimpleBitmapButton } from "../../../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { SelectedButton } from "../../../../com/pickgliss/ui/controls/SelectedButton";
import type { BaseButton } from "../../../../com/pickgliss/ui/controls/BaseButton";
import type { FilterFrameText } from "../../../../com/pickgliss/ui/text/FilterFrameText";
import type { MutipleImage } from "../../../../com/pickgliss/ui/image/MutipleImage";
import type { RichesButton } from "../../../../bagAndInfo/bag/RichesButton";
import type { ListPanel } from "../../../../com/pickgliss/ui/controls/ListPanel";
import type { CEvent } from "../../../../ddt/events/CEvent";
import type { ItemTemplateInfo } from "../../../../ddt/data/goods/ItemTemplateInfo";

export class FineBringUpView extends Sprite {
  declare _leftBg: MovieClip;
  declare _rightBgView: ForgeRightBgView;
  declare _bgCell: Bitmap;
  declare _upgrade: MovieClip;
  declare _eatExp: MovieClip;
  declare _bringUpItemCell: FineBringUpCell;
  declare _bagList: FineBringUpBagListView;
  declare _rightDrapSprite: FineBringUpRightDragSprite;
  declare _leftDrapSprite: FineBringUpLeftDragSprite;
  declare _buyExpBtn: SimpleBitmapButton;
  declare _bringUpEatAllBtn: SimpleBitmapButton;
  declare _bringUpEatBtn: SimpleBitmapButton;
  declare _bringUpLockBtn: SelectedButton;
  declare _mouseLockImg: Sprite;
  declare _mouseEatImg: Sprite;
  declare _isEatStatus: boolean;
  declare _helpBtn: BaseButton;
  declare _progress: MovieClip;
  declare _progressTips: OneLineTip;
  declare _progressTxt: FilterFrameText;
  declare _listData: BagInfo;
  declare _usingEatMouse: boolean;
  declare _moneyBoard: Sprite;
  declare showMoneyBG: MutipleImage;
  declare moneyTxt: FilterFrameText;
  declare bindMoneyTxt: FilterFrameText;
  declare medelTxt: FilterFrameText;
  declare _moneyButton: RichesButton;
  declare _bindMoneyButton: RichesButton;
  declare _medelButton: RichesButton;
  declare _scrollPanel: ListPanel;
  declare _refreshTooFast: boolean;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
    this.createAcceptDragSprite();
  }

  update(param1: any): void {
    var _loc2_: number = FineBringUpController.getInstance().progress($as(param1, InventoryItemInfo));
    if (this._progress.totalFrames >= _loc2_) {
      this._progress && this._progress.gotoAndStop(_loc2_);
      this._progressTxt && (this._progressTxt.text = _loc2_.toString() + "%");
    }
    else {
      this._progress && this._progress.gotoAndStop(0);
      this._progressTxt && (this._progressTxt.text = "0%");
    }
  }

  initView(): void {
    this._leftBg = ComponentFactory.Instance.creat("asset.store.bringup.leftBg");
    PositionUtils.setPos(this._leftBg, "storeBringUp.leftBgPos");
    this._leftBg.gotoAndStop(1);
    this.addChild(this._leftBg);
    this._rightBgView = new ForgeRightBgView();
    this._rightBgView.hideMoney();
    this._rightBgView.title1("");
    this._rightBgView.title2("");
    this._rightBgView.showStoreBagViewText(LanguageMgr.GetTranslation("tank.view.bagII.rightTip"), "", false);
    this._rightBgView.equipmentTipText().x = this._rightBgView.equipmentTipText().x - 40;
    this._rightBgView.bgFrame(2);
    PositionUtils.setPos(this._rightBgView, "storeBringUp.rightBgViewPos");
    this.addChild(this._rightBgView);
    this._bagList = new FineBringUpBagListView(BagInfo.EQUIPBAG, 7, 63);
    BringupScrollCell._bringupContent = this._bagList;
    this._scrollPanel = ComponentFactory.Instance.creat("bringup.scrollPanel");
    this._scrollPanel.vectorListModel.clear();
    this._scrollPanel.vectorListModel.appendAll([{}]);
    this.addChild(this._scrollPanel);
    this.refreshBagList();
    this._bgCell = ComponentFactory.Instance.creatBitmap("equipretrieve.trieveCell1");
    PositionUtils.setPos(this._bgCell, "storeBringUp.itemCellPos");
    this.addChild(this._bgCell);
    this._bringUpItemCell = new FineBringUpCell(0);
    this._bringUpItemCell.info = null;
    this._bringUpItemCell.register(this);
    this._bringUpItemCell.x = this._bgCell.x + 22;
    this._bringUpItemCell.y = this._bgCell.y + 24;
    this.addChild(this._bringUpItemCell);
    this._upgrade = ComponentFactory.Instance.creat("asset.strength.weaponUpgrades");
    this._upgrade.mouseEnabled = false;
    this._upgrade.mouseChildren = false;
    this._upgrade.x = this._bringUpItemCell.x + this._bringUpItemCell.width * 0.5;
    this._upgrade.y = this._bringUpItemCell.y + this._bringUpItemCell.height * 0.5;
    this._upgrade.gotoAndStop(this._upgrade.totalFrames);
    this.addChild(this._upgrade);
    this._eatExp = ComponentFactory.Instance.creat("accet.strength.starMovie");
    this._eatExp.mouseEnabled = false;
    this._eatExp.mouseChildren = false;
    PositionUtils.setPos(this._eatExp, "storeBringUp.expEatMCPos");
    this._eatExp.gotoAndStop(this._eatExp.totalFrames);
    this.addChild(this._eatExp);
    this._progress = ComponentFactory.Instance.creat("asset.store.bringup.progressbar");
    PositionUtils.setPos(this._progress, "storeBringUp.progressPos");
    this._progress.stop();
    this.addChild(this._progress);
    this._progressTips = new OneLineTip();
    this._progressTips.tipData = "0/0";
    this._progressTxt = ComponentFactory.Instance.creatComponentByStylename("ddt.store.view.exalt.StoreExaltProgressBar.percentage");
    PositionUtils.setPos(this._progressTxt, "storeBringUp.progressTxtPos");
    this._progressTxt.mouseEnabled = false;
    this._progressTxt.text = "0%";
    this.addChild(this._progressTxt);
    this._bringUpEatAllBtn = ComponentFactory.Instance.creat("storeBringUp.bringUpEatAllBtn");
    this.addChild(this._bringUpEatAllBtn);
    this._bringUpEatBtn = ComponentFactory.Instance.creat("storeBringUp.bringUpEatBtn");
    this.addChild(this._bringUpEatBtn);
    this._bringUpLockBtn = ComponentFactory.Instance.creat("bringup.lock.checkBoxBtn");
    this.addChild(this._bringUpLockBtn);
    this._mouseLockImg = new Sprite();
    this._mouseLockImg.addChild(ComponentFactory.Instance.creatBitmap("asset.store.bringup.lockCursor"));
    this._mouseEatImg = new Sprite();
    this._mouseEatImg.addChild(ComponentFactory.Instance.creatBitmap("asset.store.bringup.feedIcon"));
    this._helpBtn = HelpFrameUtils.Instance.simpleHelpButton(this, "ddtstore.HelpButton", null, LanguageMgr.GetTranslation("store.view.HelpButtonText"), "asset.store.bringup.help", 404, 484);
    PositionUtils.setPos(this._helpBtn, "storeFine.bringup.helpPos");
    this._buyExpBtn = ComponentFactory.Instance.creat("storeBringUp.buyExpBtn");
    this._buyExpBtn.tipStyle = "ddt.view.tips.OneLineTip";
    this._buyExpBtn.tipGapV = 6;
    this._buyExpBtn.tipGapH = 6;
    this._buyExpBtn.tipDirctions = "0,1,2";
    this._buyExpBtn.tipData = LanguageMgr.GetTranslation("tank.view.bagII.bringup.expBuyBtnTips");
    this.addChild(this._buyExpBtn);
    this._moneyBoard = new Sprite();
    this._moneyBoard.x = 414;
    this._moneyBoard.y = 49;
    this.addChild(this._moneyBoard);
    this.showMoneyBG = ComponentFactory.Instance.creatComponentByStylename("ddtstore.StoreBagView.MoneyPanelBg");
    this._moneyBoard.addChild(this.showMoneyBG);
    this.moneyTxt = ComponentFactory.Instance.creatComponentByStylename("ddtstore.StoreBagView.TicketText");
    this._moneyBoard.addChild(this.moneyTxt);
    this._moneyButton = ComponentFactory.Instance.creatCustomObject("ddtstore.StoreBagView.GoldButton");
    this._moneyButton.tipData = LanguageMgr.GetTranslation("tank.view.bagII.GoldDirections");
    this._moneyBoard.addChild(this._moneyButton);
    this.bindMoneyTxt = ComponentFactory.Instance.creatComponentByStylename("ddtstore.StoreBagView.GiftText");
    this._moneyBoard.addChild(this.bindMoneyTxt);
    this._bindMoneyButton = ComponentFactory.Instance.creatCustomObject("bagAndInfo.bag.GiftButton");
    this._bindMoneyButton = ComponentFactory.Instance.creatCustomObject("ddtstore.StoreBagView.GiftButton");
    var _loc1_: number = 6000;
    var _loc2_: number = int(ServerConfigManager.instance.VIPExtraBindMoneyUpper[PlayerManager.Instance.Self.VIPLevel - 1]);
    if (PlayerManager.Instance.Self.IsVIP) {
      this._bindMoneyButton.tipData = LanguageMgr.GetTranslation("tank.view.bagII.GiftDirections", (_loc1_ + _loc2_).toString());
    }
    else {
      this._bindMoneyButton.tipData = LanguageMgr.GetTranslation("tank.view.bagII.GiftDirections", _loc1_.toString());
    }
    this._moneyBoard.addChild(this._bindMoneyButton);
    this._medelButton = ComponentFactory.Instance.creatCustomObject("ddtstore.StoreBagView.MoneyButton");
    this._medelButton.tipData = LanguageMgr.GetTranslation("tank.view.bagII.MedalDirections", ServerConfigManager.instance.getBindBidLimit(PlayerManager.Instance.Self.Grade, PlayerManager.Instance.Self.VIPLevel));
    this._moneyBoard.addChild(this._medelButton);
    this.medelTxt = ComponentFactory.Instance.creatComponentByStylename("ddtstore.StoreBagView.GoldText");
    PositionUtils.setPos(this.medelTxt, "ddtstore.bringUp.GoldPos");
    this._moneyBoard.addChild(this.medelTxt);
    this.updateMoney();
    this.equipChangeHandler(null);
  }

  initEvent(): void {
    this._bagList.addEventListener(CellEvent.ITEM_CLICK, $m(this, "cellClickHandler"), false, 0, true);
    this._bagList.addEventListener(CellEvent.DOUBLE_CLICK, $m(this, "__cellDoubleClick"), false, 0, true);
    this._bringUpItemCell.addEventListener(Event.CHANGE, $m(this, "equipChangeHandler"), false, 0, true);
    this._progress.addEventListener(MouseEvent.ROLL_OVER, $m(this, "onProgressOver"));
    this._progress.addEventListener(MouseEvent.ROLL_OUT, $m(this, "onProgressOut"));
    this._bringUpEatAllBtn.addEventListener(MouseEvent.CLICK, $m(this, "onEatAllClick"));
    this._bringUpEatBtn.addEventListener(MouseEvent.CLICK, $m(this, "onEatBtnClick"));
    this._bringUpLockBtn.addEventListener(MouseEvent.CLICK, $m(this, "onLockBtnClick"));
    FineBringUpController.getInstance().addEventListener(FineBringUpController.EAT_MOUSE_STATUS_CHANGE, $m(this, "onBringUpEatResult"));
    PlayerManager.Instance.addEventListener("bring_up", $m(this, "__updateInventorySlot"));
    PlayerManager.Instance.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__propertyChange"));
    this._buyExpBtn.addEventListener(MouseEvent.CLICK, $m(this, "onBuyExpBtnClick"));
  }

  removeEvent(): void {
    this._bagList.removeEventListener(CellEvent.ITEM_CLICK, $m(this, "cellClickHandler"));
    this._bagList.removeEventListener(CellEvent.DOUBLE_CLICK, $m(this, "__cellDoubleClick"));
    this._bringUpItemCell.removeEventListener(Event.CHANGE, $m(this, "equipChangeHandler"));
    this._progress.addEventListener(MouseEvent.ROLL_OVER, $m(this, "onProgressOver"));
    this._progress.addEventListener(MouseEvent.ROLL_OUT, $m(this, "onProgressOut"));
    this._bringUpEatAllBtn.removeEventListener(MouseEvent.CLICK, $m(this, "onEatAllClick"));
    this._bringUpEatBtn.removeEventListener(MouseEvent.CLICK, $m(this, "onEatBtnClick"));
    this._bringUpLockBtn.removeEventListener(MouseEvent.CLICK, $m(this, "onLockBtnClick"));
    FineBringUpController.getInstance().removeEventListener(FineBringUpController.EAT_MOUSE_STATUS_CHANGE, $m(this, "onBringUpEatResult"));
    PlayerManager.Instance.removeEventListener("bring_up", $m(this, "__updateInventorySlot"));
    PlayerManager.Instance.Self.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__propertyChange"));
    this._buyExpBtn.removeEventListener(MouseEvent.CLICK, $m(this, "onBuyExpBtnClick"));
  }

  __updateInventorySlot(param1: CEvent): void {
    if (FineBringUpController.getInstance().onSending) {
      return;
    }
    this._listData = FineBringUpController.getInstance().getCanBringUpData();
    this._bagList.setData(this._listData);
    var _loc2_: InventoryItemInfo = PlayerManager.Instance.Self.getBag(BagInfo.STOREBAG).getItemAt(0);
    if (_loc2_ == null) {
      this._bringUpItemCell.info = _loc2_;
      return;
    }
    if (!(this._bringUpItemCell == null || FineBringUpController.getInstance().needPlayMovie == false)) {
      if (this._bringUpItemCell.lastLevel < int(_loc2_.Property1)) {
        this._upgrade.play();
      }
      else {
        this._eatExp.play();
      }
    }
    this._bringUpItemCell && (this._bringUpItemCell.info = _loc2_);
  }

  onProgressOut(param1: MouseEvent): void {
    this._progressTips && this._progressTips.parent && this.removeChild(this._progressTips);
  }

  onProgressOver(param1: MouseEvent): void {
    var _loc2_: ItemTemplateInfo = this._bringUpItemCell.info;
    var _loc3_: string = FineBringUpController.getInstance().progressTipData(this._bringUpItemCell.info);
    this._progressTips.tipData = _loc3_;
    this._progressTips.x = this.mouseX;
    this._progressTips.y = this.mouseY;
    this.addChild(this._progressTips);
  }

  __propertyChange(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get("Money") || param1.changedProperties.get("Gold") || param1.changedProperties.get("Gift") || param1.changedProperties.get("medal")) {
      this.updateMoney();
    }
  }

  updateMoney(): void {
    this.moneyTxt.text = String(PlayerManager.Instance.Self.Money);
    this.bindMoneyTxt.text = String(PlayerManager.Instance.Self.Gift);
  }

  onBuyExpBtnClick(param1: MouseEvent): void {
    var e: MouseEvent = param1;
    var onBuy: Function = null;
    onBuy = (param1: any): void => {
      FineBringUpController.getInstance().buyExp(param1.type, param1.num);
    };
    if (this._bringUpItemCell.info == null) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.bagII.bringup.PleaseSelect"), 0, false, 1);
      return;
    }
    var expData: any[] = FineBringUpController.getInstance().expDataArr(this._bringUpItemCell.info);
    if (expData[1] == 0) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.bagII.bringup.topLevel"), 0, false, 1);
      return;
    }
    FineBringUpController.getInstance().hideNewHandTip();
    var buyView: BuySingleGoodsView = new BuySingleGoodsView();
    LayerManager.Instance.addToLayer(buyView, 3, true, 1);
  }

  onBringUpEatResult(param1: CEvent): void {
    var e: CEvent = param1;
    var __info: InventoryItemInfo = null;
    if (this._refreshTooFast) {
      return;
    }
    this._refreshTooFast = true;
    TweenLite.delayedCall(1.5, (): void => {
      this._refreshTooFast = false;
    });
    if (e.data == "submited") {
      this.refreshBagList();
      __info = PlayerManager.Instance.Self.getBag(BagInfo.STOREBAG).getItemAt(0);
      this._bringUpItemCell && (this._bringUpItemCell.info = __info);
      this._listData = FineBringUpController.getInstance().getCanBringUpData();
      this._bagList.setData(this._listData);
    }
    if (this._isEatStatus == true) {
      setTimeout($m(this, "eatStatusChange"), 75);
    }
  }

  onEatBtnClick(param1: MouseEvent): void {
    if (FineBringUpController.getInstance().isMaxLevel($as(this._bringUpItemCell.info, InventoryItemInfo))) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.bagII.bringup.maxLevel"), 0, true, 1);
    }
    else {
      this._bringUpLockBtn.mouseEnabled = false;
      this._bringUpEatAllBtn.mouseEnabled = false;
      FineBringUpController.getInstance().hideNewHandTip();
      this._isEatStatus = true;
      param1.stopImmediatePropagation();
      this.eatStatusChange();
    }
  }

  eatStatusChange(): void {
    this._usingEatMouse = !this._usingEatMouse;
    if (this._usingEatMouse) {
      Mouse.hide();
      if (this._mouseEatImg == null) {
        this._mouseEatImg = new Sprite();
        this._mouseEatImg.addChild(ComponentFactory.Instance.creatBitmap("asset.store.bringup.feedIcon"));
      }
      StageReferance.stage.addChild(this._mouseEatImg);
      this._mouseEatImg.mouseChildren = this._mouseEatImg.mouseEnabled = false;
      this._mouseEatImg.x = StageReferance.stage.mouseX - this._mouseEatImg.width * 0.5;
      this._mouseEatImg.y = StageReferance.stage.mouseY - this._mouseEatImg.height * 0.5;
      this._mouseEatImg.startDrag(false);
      StageReferance.stage.addEventListener(MouseEvent.CLICK, $m(this, "onEatMouseClick"));
      this._bagList.removeEventListener(CellEvent.ITEM_CLICK, $m(this, "cellClickHandler"));
      this._bagList.removeEventListener(CellEvent.DOUBLE_CLICK, $m(this, "__cellDoubleClick"));
    }
    else {
      Mouse.show();
      if (this._mouseEatImg) {
        this._mouseEatImg.parent && StageReferance.stage.removeChild(this._mouseEatImg);
        this._mouseEatImg.stopDrag();
        FineBringUpController.getInstance().usingLock = false;
        this._bringUpLockBtn && (this._bringUpLockBtn.mouseEnabled = true);
        this._bringUpEatAllBtn && (this._bringUpEatAllBtn.mouseEnabled = true);
      }
      StageReferance.stage.removeEventListener(MouseEvent.CLICK, $m(this, "onEatMouseClick"));
      if (this._bagList) {
        this._bagList.addEventListener(CellEvent.ITEM_CLICK, $m(this, "cellClickHandler"), false, 0, true);
        this._bagList.addEventListener(CellEvent.DOUBLE_CLICK, $m(this, "__cellDoubleClick"), false, 0, true);
      }
    }
  }

  onEatMouseClick(param1: MouseEvent): void {
    var _loc2_: LockableBagCell = $as(param1.target, LockableBagCell);
    if (_loc2_ && _loc2_.info) {
      if (_loc2_.cellLocked) {
        return;
      }
      this.onEatClick($as(_loc2_.info, InventoryItemInfo));
      this._usingEatMouse = false;
      StageReferance.stage.removeEventListener(MouseEvent.CLICK, $m(this, "onEatMouseClick"));
      Mouse.show();
      if (this._mouseEatImg) {
        this._mouseEatImg.parent && StageReferance.stage.removeChild(this._mouseEatImg);
        this._mouseEatImg.stopDrag();
        FineBringUpController.getInstance().usingLock = false;
        this._bringUpLockBtn && (this._bringUpLockBtn.mouseEnabled = true);
        this._bringUpEatAllBtn && (this._bringUpEatAllBtn.mouseEnabled = true);
      }
    }
    else {
      this._isEatStatus = false;
      this.eatStatusChange();
    }
  }

  onEatClick(param1: InventoryItemInfo): void {
    if (FineBringUpController.getInstance().isMaxLevel($as(this._bringUpItemCell.info, InventoryItemInfo))) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.bagII.bringup.maxLevel"), 0, true, 1);
    }
    else {
      this._bringUpItemCell && FineBringUpController.getInstance().eatBtnClick($as(this._bringUpItemCell.info, InventoryItemInfo), param1);
    }
  }

  onEatAllClick(param1: MouseEvent): void {
    if (FineBringUpController.getInstance().isMaxLevel($as(this._bringUpItemCell.info, InventoryItemInfo))) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.bagII.bringup.maxLevel"), 0, true, 1);
    }
    else {
      FineBringUpController.getInstance().eatAllBtnClick($as(this._bringUpItemCell.info, InventoryItemInfo));
    }
  }

  onLockBtnClick(param1: MouseEvent): void {
    this._bringUpEatBtn.mouseEnabled = false;
    param1.stopImmediatePropagation();
    this.lockStatusChange();
  }

  lockStatusChange(): void {
    this._bringUpLockBtn.selected = FineBringUpController.getInstance().usingLock = !FineBringUpController.getInstance().usingLock;
    if (FineBringUpController.getInstance().usingLock) {
      Mouse.hide();
      StageReferance.stage.addChild(this._mouseLockImg);
      this._mouseLockImg.mouseChildren = this._mouseLockImg.mouseEnabled = false;
      this._mouseLockImg.x = StageReferance.stage.mouseX - this._mouseLockImg.width * 0.5;
      this._mouseLockImg.y = StageReferance.stage.mouseY - this._mouseLockImg.height * 0.5;
      this._mouseLockImg.startDrag(false);
      StageReferance.stage.addEventListener(MouseEvent.CLICK, $m(this, "onLockMouseClick"));
      this._bagList.removeEventListener(CellEvent.ITEM_CLICK, $m(this, "cellClickHandler"));
      this._bagList.removeEventListener(CellEvent.DOUBLE_CLICK, $m(this, "__cellDoubleClick"));
    }
    else {
      this._bringUpEatBtn && (this._bringUpEatBtn.mouseEnabled = true);
      Mouse.show();
      if (this._mouseLockImg) {
        this._mouseLockImg.parent && StageReferance.stage.removeChild(this._mouseLockImg);
        this._mouseLockImg.stopDrag();
      }
      StageReferance.stage.removeEventListener(MouseEvent.CLICK, $m(this, "onLockMouseClick"));
      if (this._bagList) {
        this._bagList.addEventListener(CellEvent.ITEM_CLICK, $m(this, "cellClickHandler"), false, 0, true);
        this._bagList.addEventListener(CellEvent.DOUBLE_CLICK, $m(this, "__cellDoubleClick"), false, 0, true);
      }
    }
  }

  onLockMouseClick(param1: MouseEvent): void {
    var _loc2_: LockableBagCell = $as(param1.target, LockableBagCell);
    if ($is(param1.target, FineBringUpCell)) {
      this.lockStatusChange();
    }
    if (_loc2_ && _loc2_.info) {
      _loc2_.cellLocked = !_loc2_.cellLocked;
      ($as(_loc2_.info, InventoryItemInfo)).cellLocked = _loc2_.cellLocked;
      GameInSocketOut.sendBringUpLockStatusUpdate(_loc2_.bagType, ($as(_loc2_.info, InventoryItemInfo)).Place, _loc2_.cellLocked);
    }
    else {
      this.lockStatusChange();
    }
  }

  createAcceptDragSprite(): void {
    this._leftDrapSprite = new FineBringUpLeftDragSprite();
    this._leftDrapSprite.mouseEnabled = false;
    this._leftDrapSprite.mouseChildren = false;
    this._leftDrapSprite.graphics.beginFill(0, 0);
    this._leftDrapSprite.graphics.drawRect(0, 0, 347, 404);
    this._leftDrapSprite.graphics.endFill();
    PositionUtils.setPos(this._leftDrapSprite, "storeBringUp.dragLeftPos");
    this.addChild(this._leftDrapSprite);
    this._rightDrapSprite = new FineBringUpRightDragSprite();
    this._rightDrapSprite.mouseEnabled = false;
    this._rightDrapSprite.mouseChildren = false;
    this._rightDrapSprite.graphics.beginFill(0, 0);
    this._rightDrapSprite.graphics.drawRect(0, 0, 374, 407);
    this._rightDrapSprite.graphics.endFill();
    PositionUtils.setPos(this._rightDrapSprite, "storeBringUp.dragRightPos");
    this.addChild(this._rightDrapSprite);
  }

  refreshBagList(): void {
    this._listData = FineBringUpController.getInstance().getCanBringUpData();
    this._bagList.setData(this._listData);
  }

  cellClickHandler(param1: CellEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: LockableBagCell = $as(param1.data, LockableBagCell);
    _loc2_.dragStart();
  }

  __cellDoubleClick(param1: CellEvent): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    var _loc2_: string = "";
    _loc2_ = LatentEnergyManager.EQUIP_MOVE;
    var _loc3_: LatentEnergyEvent = new LatentEnergyEvent(_loc2_);
    var _loc4_: LockableBagCell = $as(param1.data, LockableBagCell);
    _loc4_.cellLocked = false;
    _loc3_.info = $as(_loc4_.info, InventoryItemInfo);
    _loc3_.moveType = 1;
    FineBringUpController.getInstance().dispatchEvent(_loc3_);
  }

  equipChangeHandler(param1: Event): void {
    if (this._bringUpEatAllBtn == null || this._bringUpEatBtn == null) {
      return;
    }
    if (this._bringUpItemCell.info) {
      this._bringUpEatAllBtn.enable = true;
      this._bringUpEatBtn.enable = true;
    }
    else {
      this._bringUpEatAllBtn.enable = false;
      this._bringUpEatBtn.enable = false;
    }
  }

  dispose(): void {
    Mouse.show();
    this.removeEvent();
    NewHandContainer.Instance.clearArrowByID(ArrowType.BRING_UP);
    if (this._scrollPanel) {
      this._scrollPanel.vectorListModel.clear();
      ObjectUtils.disposeObject(this._scrollPanel);
      this._scrollPanel = null;
    }
    BringupScrollCell._bringupContent = null;
    if (this._bagList != null) {
      ObjectUtils.disposeObject(this._bagList);
      this._bagList = null;
    }
    if (this._bringUpItemCell != null) {
      ObjectUtils.disposeObject(this._bringUpItemCell);
      this._bringUpItemCell = null;
    }
    if (this._leftBg != null) {
      ObjectUtils.disposeObject(this._leftBg);
      this._leftBg = null;
    }
    if (this._progress != null) {
      ObjectUtils.disposeObject(this._progress);
      this._progress = null;
    }
    if (this._progressTxt != null) {
      ObjectUtils.disposeObject(this._progressTxt);
      this._progressTxt = null;
    }
    ObjectUtils.disposeObject(this._rightBgView);
    this._rightBgView = null;
    ObjectUtils.disposeObject(this._helpBtn);
    this._helpBtn = null;
    ObjectUtils.disposeObject(this._mouseLockImg);
    this._mouseLockImg = null;
    ObjectUtils.disposeObject(this._mouseEatImg);
    this._mouseEatImg = null;
    if (this._bringUpEatAllBtn != null) {
      ObjectUtils.disposeObject(this._bringUpEatAllBtn);
      this._bringUpEatAllBtn = null;
    }
    if (this._bringUpEatBtn != null) {
      ObjectUtils.disposeObject(this._bringUpEatBtn);
      this._bringUpEatBtn = null;
    }
    if (this.showMoneyBG != null) {
      ObjectUtils.disposeObject(this.showMoneyBG);
      this.showMoneyBG = null;
    }
    if (this.medelTxt != null) {
      ObjectUtils.disposeObject(this.medelTxt);
      this.medelTxt = null;
    }
    if (this.moneyTxt != null) {
      ObjectUtils.disposeObject(this.moneyTxt);
      this.moneyTxt = null;
    }
    if (this.bindMoneyTxt != null) {
      ObjectUtils.disposeObject(this.bindMoneyTxt);
      this.bindMoneyTxt = null;
    }
    if (this._moneyButton != null) {
      ObjectUtils.disposeObject(this._moneyButton);
      this._moneyButton = null;
    }
    if (this._bindMoneyButton != null) {
      ObjectUtils.disposeObject(this._bindMoneyButton);
      this._bindMoneyButton = null;
    }
    if (this._medelButton != null) {
      ObjectUtils.disposeObject(this._medelButton);
      this._medelButton = null;
    }
    if (this._buyExpBtn != null) {
      ObjectUtils.disposeObject(this._buyExpBtn);
      this._buyExpBtn = null;
    }
  }

}
$class(FineBringUpView, "store.fineStore.view.pageBringUp.FineBringUpView", {
  implements: [Disposeable, IObserver],
  fields(this: FineBringUpView) {
    this._leftBg ??= null;
    this._rightBgView ??= null;
    this._bgCell ??= null;
    this._upgrade ??= null;
    this._eatExp ??= null;
    this._bringUpItemCell ??= null;
    this._bagList ??= null;
    this._rightDrapSprite ??= null;
    this._leftDrapSprite ??= null;
    this._buyExpBtn ??= null;
    this._bringUpEatAllBtn ??= null;
    this._bringUpEatBtn ??= null;
    this._bringUpLockBtn ??= null;
    this._mouseLockImg ??= null;
    this._mouseEatImg ??= null;
    this._isEatStatus = false;
    this._helpBtn ??= null;
    this._progress ??= null;
    this._progressTips ??= null;
    this._progressTxt ??= null;
    this._listData ??= null;
    this._usingEatMouse = false;
    this._moneyBoard ??= null;
    this.showMoneyBG ??= null;
    this.moneyTxt ??= null;
    this.bindMoneyTxt ??= null;
    this.medelTxt ??= null;
    this._moneyButton ??= null;
    this._bindMoneyButton ??= null;
    this._medelButton ??= null;
    this._scrollPanel ??= null;
    this._refreshTooFast = false;
  },
});
