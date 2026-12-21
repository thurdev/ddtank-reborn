// Gerado de `store/view/strength/StoreIIStrengthBG.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $is, $keys, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { IStoreViewBG } from "../../IStoreViewBG";
import { StoreDragInArea } from "../../StoreDragInArea";
import { SpellAlertFrame } from "./SpellAlertFrame";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { StoneType } from "../../../ddt/data/StoneType";
import { StrengthStone } from "./StrengthStone";
import { StoneCell } from "../../StoneCell";
import { StreangthItemCell } from "./StreangthItemCell";
import { Event } from "@ddt/flash/events/Event";
import { EquipType } from "../../../ddt/data/EquipType";
import { BagStore } from "../../../ddt/bagStore/BagStore";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ConsortiaRateManager } from "../ConsortiaRateManager";
import { Step } from "../../../trainer/data/Step";
import { NewHandQueue } from "../../../trainer/controller/NewHandQueue";
import { NewHandContainer } from "../../../trainer/view/NewHandContainer";
import { ArrowType } from "../../../trainer/data/ArrowType";
import { GoodTipInfo } from "../../../ddt/view/tips/GoodTipInfo";
import { ItemTemplateInfo } from "../../../ddt/data/goods/ItemTemplateInfo";
import { BaseLoader } from "../../../com/pickgliss/loader/BaseLoader";
import { LoaderManager } from "../../../com/pickgliss/loader/LoaderManager";
import { PathManager } from "../../../ddt/manager/PathManager";
import { StrengthenLevelIIAnalyzer } from "../../analyze/StrengthenLevelIIAnalyzer";
import { LoaderEvent } from "../../../com/pickgliss/loader/LoaderEvent";
import { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertManager } from "../../../com/pickgliss/ui/AlertManager";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { BagInfo } from "../../../ddt/data/BagInfo";
import { DragManager } from "../../../ddt/manager/DragManager";
import { DragEffect } from "../../../bagAndInfo/cell/DragEffect";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { SharedManager } from "../../../ddt/manager/SharedManager";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { WeakGuildManager } from "../../../trainer/controller/WeakGuildManager";
import { getTimer } from "@ddt/flash/utils/functions";
import { VipController } from "../../../vip/VipController";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { MutipleImage } from "../../../com/pickgliss/ui/image/MutipleImage";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { Point } from "@ddt/flash/geom/Point";
import type { MovieImage } from "../../../com/pickgliss/ui/image/MovieImage";
import type { MySmithLevel } from "./MySmithLevel";
import type { BuyItemButton } from "../../../ddt/view/common/BuyItemButton";
import type { BuyGiftBagButton } from "./BuyGiftBagButton";
import type { ShowSuccessRate } from "../../ShowSuccessRate";
import type { StoreCell } from "../../StoreCell";
import type { BagCell } from "../../../bagAndInfo/cell/BagCell";
import type { QuickBuyFrame } from "../../../ddt/command/QuickBuyFrame";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { HelpFrame } from "../../HelpFrame";

export class StoreIIStrengthBG extends Sprite {
  declare _area: StoreDragInArea;
  declare _items: any[];
  declare _rateList1: Dictionary;
  declare _rateList2: Dictionary;
  declare _rateList3: Dictionary;
  declare _rateList4: Dictionary;
  declare _strength_btn: BaseButton;
  declare _strengHelp: BaseButton;
  declare _bg: MutipleImage;
  declare _gold_txt: FilterFrameText;
  declare _pointArray: Point[];
  declare _strthShine: MovieImage;
  declare _startStrthTip: MutipleImage;
  declare _consortiaSmith: MySmithLevel;
  declare _sBuyLucky: BuyItemButton;
  declare _sBuyHierogram: BuyItemButton;
  declare _sBuyStrengthStoneCell: BuyItemButton;
  declare _sBuyGiftBag: BuyGiftBagButton;
  declare _spellAlertFrame: SpellAlertFrame;
  declare _lastStrengthTime: number;
  declare _showSuccessRate: ShowSuccessRate;
  declare rateItems: any[];

  constructor() {
    super();
    $init(this);
    this.init();
    this.initEvent();
  }

  init(): void {
    var _loc7_: StoreCell = null;
    var _loc1_: number = 0;
    _loc7_ = null;
    this._items = new Array();
    this._area = new StoreDragInArea(this._items);
    this.addChildAt(this._area, 0);
    this._bg = ComponentFactory.Instance.creatComponentByStylename("store.StrengthBG");
    this.addChild(this._bg);
    this._strength_btn = ComponentFactory.Instance.creatComponentByStylename("store.StrengthBtn");
    this.addChild(this._strength_btn);
    this._strthShine = ComponentFactory.Instance.creatComponentByStylename("store.StrengthButtonShine");
    this._strthShine.mouseEnabled = false;
    this._strthShine.mouseChildren = false;
    this.addChild(this._strthShine);
    this._startStrthTip = ComponentFactory.Instance.creatComponentByStylename("store.ArrowHeadTip");
    this.addChild(this._startStrthTip);
    this._strengHelp = ComponentFactory.Instance.creatComponentByStylename("store.StrengthNodeBtn");
    this.addChild(this._strengHelp);
    this.getCellsPoint();
    _loc1_ = 0;
    while (_loc1_ < 6) {
      if (_loc1_ == 0 || _loc1_ == 1 || _loc1_ == 2) {
        _loc7_ = new StrengthStone([StoneType.STRENGTH, StoneType.STRENGTH_1], _loc1_);
      }
      else if (_loc1_ == 4) {
        _loc7_ = new StoneCell([StoneType.LUCKY], _loc1_);
      }
      else if (_loc1_ == 3) {
        _loc7_ = new StoneCell([StoneType.SOULSYMBOL], _loc1_);
      }
      else if (_loc1_ == 5) {
        _loc7_ = new StreangthItemCell(_loc1_);
      }
      _loc7_.addEventListener(Event.CHANGE, $m(this, "__itemInfoChange"));
      _loc7_.x = this._pointArray[_loc1_].x;
      _loc7_.y = this._pointArray[_loc1_].y;
      this.addChild(_loc7_);
      this._items.push(_loc7_);
      _loc1_++;
    }
    this._sBuyLucky = ComponentFactory.Instance.creat("store.BuyLuckyBtn");
    this._sBuyLucky.setup(EquipType.LUCKY, 1, true);
    this.addChild(this._sBuyLucky);
    this._sBuyHierogram = ComponentFactory.Instance.creat("store.BuyHierogramBtn");
    this._sBuyHierogram.setup(EquipType.SYMBLE, 1, true);
    this.addChild(this._sBuyHierogram);
    this._sBuyStrengthStoneCell = ComponentFactory.Instance.creat("store.BuyStoneBtn");
    this._sBuyStrengthStoneCell.setup(EquipType.STRENGTH_STONE4, 1, true);
    this.addChild(this._sBuyStrengthStoneCell);
    this._sBuyGiftBag = ComponentFactory.Instance.creat("store.BuyGiftBagBtn");
    this._sBuyGiftBag.tipData = this.getGiftBagTipInfo();
    this.addChild(this._sBuyGiftBag);
    this._consortiaSmith = ComponentFactory.Instance.creatCustomObject("store.MySmithLevel");
    this.addChild(this._consortiaSmith);
    this.hide();
    this.hideArr();
    if (BagStore.instance.controllerInstance.Model.rateList1 == null) {
      this.loadStrengthenLevel();
    }
    else {
      this._rateList1 = BagStore.instance.controllerInstance.Model.rateList1;
      this._rateList2 = BagStore.instance.controllerInstance.Model.rateList2;
      this._rateList3 = BagStore.instance.controllerInstance.Model.rateList3;
      this._rateList4 = BagStore.instance.controllerInstance.Model.rateList4;
    }
    this._showSuccessRate = ComponentFactory.Instance.creatCustomObject("store.ShowSuccessRate");
    this._showSuccessRate.showVIPRate();
    var _loc2_: string = LanguageMgr.GetTranslation("store.StoreIIComposeBG.StrengthenStonStrip");
    var _loc3_: string = LanguageMgr.GetTranslation("store.StoreIIComposeBG.LuckSignStrip");
    var _loc4_: string = LanguageMgr.GetTranslation("store.StoreIIComposeBG.ConsortiaAddStrip");
    var _loc5_: string = LanguageMgr.GetTranslation("store.StoreIIComposeBG.VIPAddStrip");
    var _loc6_: string = LanguageMgr.GetTranslation("store.StoreIIComposeBG.AllNumStrip");
    if (PlayerManager.Instance.Self.ConsortiaID == 0) {
      _loc4_ = LanguageMgr.GetTranslation("tank.view.store.consortiaRateI");
    }
    if (!PlayerManager.Instance.Self.IsVIP) {
      _loc5_ = LanguageMgr.GetTranslation("store.StoreIIComposeBG.NoVIPAddStrip");
    }
    this._showSuccessRate.showAllTips(_loc2_, _loc3_, _loc4_, _loc6_);
    this._showSuccessRate.showVIPTip(_loc5_);
    this.addChild(this._showSuccessRate);
  }

  initEvent(): void {
    this._strength_btn.addEventListener(MouseEvent.CLICK, $m(this, "__strengthClick"));
    this._strengHelp.addEventListener(MouseEvent.CLICK, $m(this, "__openHelp"));
    ConsortiaRateManager.instance.addEventListener(ConsortiaRateManager.CHANGE_CONSORTIA, $m(this, "_consortiaLoadComplete"));
  }

  removeEvents(): void {
    this._strength_btn.removeEventListener(MouseEvent.CLICK, $m(this, "__strengthClick"));
    this._strengHelp.removeEventListener(MouseEvent.CLICK, $m(this, "__openHelp"));
    ConsortiaRateManager.instance.removeEventListener(ConsortiaRateManager.CHANGE_CONSORTIA, $m(this, "_consortiaLoadComplete"));
    var _loc1_: number = 0;
    while (_loc1_ < 6) {
      this._items[_loc1_].removeEventListener(Event.CHANGE, $m(this, "__itemInfoChange"));
      _loc1_++;
    }
  }

  userGuide(): void {
    if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.GUIDE_STRENGTH) && PlayerManager.Instance.Self.Grade >= 8) {
      NewHandQueue.Instance.push(new Step(Step.STRENGTH_WEAPON_TIP, $m(this, "exeWeaponTip"), $m(this, "preWeaponTip"), $m(this, "finWeaponTip")));
      NewHandQueue.Instance.push(new Step(Step.STRENGTH_STONE_TIP, $m(this, "exeStoneTip"), $m(this, "preStoneTip"), $m(this, "finStoneTip")));
    }
  }

  preWeaponTip(): void {
    NewHandContainer.Instance.showArrow(ArrowType.STR_WEAPON, 0, "trainer.strWeaponArrowPos", "asset.trainer.txtWeaponTip", "trainer.strWeaponTipPos");
  }

  exeWeaponTip(): boolean {
    return this._items[5].info;
  }

  finWeaponTip(): void {
    NewHandContainer.Instance.clearArrowByID(ArrowType.STR_WEAPON);
  }

  preStoneTip(): void {
    NewHandContainer.Instance.showArrow(ArrowType.STR_WEAPON, 45, "trainer.strStoneArrowPos", "asset.trainer.txtStoneTip", "trainer.strStoneTipPos");
  }

  exeStoneTip(): boolean {
    return this._items[0].info || this._items[1].info || this._items[2].info;
  }

  finStoneTip(): void {
    this.disposeUserGuide();
  }

  disposeUserGuide(): void {
    NewHandContainer.Instance.clearArrowByID(ArrowType.STR_WEAPON);
    NewHandQueue.Instance.dispose();
  }

  getCellsPoint(): void {
    var _loc2_: Point = null;
    this._pointArray = [];
    var _loc1_: number = 0;
    while (_loc1_ < 6) {
      _loc2_ = ComponentFactory.Instance.creatCustomObject("store.Strengthpoint" + _loc1_);
      this._pointArray.push(_loc2_);
      _loc1_++;
    }
  }

  getGiftBagTipInfo(): GoodTipInfo {
    var _loc1_: ItemTemplateInfo = new ItemTemplateInfo();
    _loc1_.Name = LanguageMgr.GetTranslation("tank.view.common.BuyGiftBagButton.initliziItemTemplate.excellent");
    _loc1_.Quality = 4;
    _loc1_.TemplateID = 2;
    _loc1_.CategoryID = 11;
    _loc1_.Description = LanguageMgr.GetTranslation("tank.view.common.BuyGiftBagButton.initliziItemTemplate.info");
    var _loc2_: GoodTipInfo = new GoodTipInfo();
    _loc2_.itemInfo = _loc1_;
    _loc2_.isBalanceTip = false;
    _loc2_.typeIsSecond = false;
    return _loc2_;
  }

  loadStrengthenLevel(): void {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("ItemStrengthenList.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("store.view.fusion.LoadStrengthenListError");
    _loc1_.analyzer = new StrengthenLevelIIAnalyzer($m(this, "__searchResult"));
    LoaderManager.Instance.startLoad(_loc1_);
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
  }

  __searchResult(param1: StrengthenLevelIIAnalyzer): void {
    this._rateList1 = BagStore.instance.controllerInstance.Model.rateList1 = param1.LevelItems1;
    this._rateList2 = BagStore.instance.controllerInstance.Model.rateList2 = param1.LevelItems2;
    this._rateList3 = BagStore.instance.controllerInstance.Model.rateList3 = param1.LevelItems3;
    this._rateList4 = BagStore.instance.controllerInstance.Model.rateList4 = param1.LevelItems4;
  }

  __onLoadError(param1: LoaderEvent): void {
    var _loc2_: string = param1.loader.loadErrorMessage;
    if (param1.loader.analyzer) {
      _loc2_ = param1.loader.loadErrorMessage + "\n" + param1.loader.analyzer.message;
    }
    var _loc3_: BaseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("alert"), param1.loader.loadErrorMessage, LanguageMgr.GetTranslation("tank.view.bagII.baglocked.sure"));
    _loc3_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponse"));
  }

  __onAlertResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    param1.currentTarget.addEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponse"));
    ObjectUtils.disposeObject(param1.currentTarget);
  }

  get area(): any[] {
    return this._items;
  }

  isAdaptToItem(param1: InventoryItemInfo): boolean {
    if (param1.Property1 == StoneType.SOULSYMBOL || param1.Property1 == StoneType.LUCKY) {
      return true;
    }
    if (this._items[5].info == null) {
      return true;
    }
    if (this._items[5].info.RefineryLevel > 0) {
      if (param1.Property1 == "35") {
        return true;
      }
      return false;
    }
    if (param1.Property1 == "35") {
      return false;
    }
    return true;
  }

  isAdaptToStone(param1: InventoryItemInfo): boolean {
    if (param1.Property1 == StoneType.SOULSYMBOL || param1.Property1 == StoneType.LUCKY) {
      return true;
    }
    if (this._items[0].info != null && this._items[0].info.Property1 != param1.Property1) {
      return false;
    }
    if (this._items[1].info != null && this._items[1].info.Property1 != param1.Property1) {
      return false;
    }
    if (this._items[2].info != null && this._items[2].info.Property1 != param1.Property1) {
      return false;
    }
    return true;
  }

  itemIsAdaptToStone(param1: InventoryItemInfo): boolean {
    if (param1.RefineryLevel > 0) {
      if (this._items[0].info != null && this._items[0].info.Property1 != "35") {
        return false;
      }
      if (this._items[1].info != null && this._items[1].info.Property1 != "35") {
        return false;
      }
      if (this._items[2].info != null && this._items[2].info.Property1 != "35") {
        return false;
      }
      return true;
    }
    if (this._items[0].info != null && this._items[0].info.Property1 == "35") {
      return false;
    }
    if (this._items[1].info != null && this._items[1].info.Property1 == "35") {
      return false;
    }
    if (this._items[2].info != null && this._items[2].info.Property1 == "35") {
      return false;
    }
    return true;
  }

  dragDrop(param1: BagCell): void {
    var _loc3_: StoreCell = null;
    var _loc4_: BaseAlerFrame = null;
    if (param1 == null) {
      return;
    }
    var _loc2_: InventoryItemInfo = $as(param1.info, InventoryItemInfo);
    for (_loc3_ of $each(this._items)) {
      if (_loc3_.info == _loc2_) {
        _loc3_.info = null;
        param1.locked = false;
        return;
      }
    }
    for (_loc3_ of $each(this._items)) {
      if (_loc3_) {
        if ($is(_loc3_, StoneCell)) {
          if (_loc3_.info == null) {
            if (($as(_loc3_, StoneCell)).types.indexOf(_loc2_.Property1) > -1 && _loc2_.CategoryID == 11) {
              if (this.isAdaptToStone(_loc2_)) {
                SocketManager.Instance.out.sendMoveGoods(_loc2_.BagType, _loc2_.Place, BagInfo.STOREBAG, _loc3_.index, 1);
                DragManager.acceptDrag(_loc3_, DragEffect.NONE);
                return;
              }
              MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.strength.typeUnpare"));
            }
          }
        }
        else if ($is(_loc3_, StreangthItemCell)) {
          if (_loc2_.getRemainDate() <= 0) {
            MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.fusion.AccessoryDragInArea.overdue"));
          }
          else {
            if (_loc2_.StrengthenLevel >= PathManager.solveStrengthMax()) {
              MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.StrengthItemCell.up"));
              return;
            }
            if (param1.info.CanStrengthen) {
              if (_loc2_.StrengthenLevel == 9 && !SharedManager.Instance.isAffirm) {
                SharedManager.Instance.isAffirm = true;
                SharedManager.Instance.save();
                _loc4_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("tank.game.GameViewBase.HintTitle"), LanguageMgr.GetTranslation("store.view.strength.clew"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, true, true, LayerManager.ALPHA_BLOCKGOUND);
                _loc4_.info.showCancel = false;
                _loc4_.addEventListener(FrameEvent.RESPONSE, $m(this, "_responseII"));
              }
              SocketManager.Instance.out.sendMoveGoods(_loc2_.BagType, _loc2_.Place, BagInfo.STOREBAG, _loc3_.index, 1);
              DragManager.acceptDrag(_loc3_, DragEffect.NONE);
              return;
            }
          }
        }
      }
    }
    if (EquipType.isStrengthStone(_loc2_) || _loc2_.CategoryID == 11 && _loc2_.Property1 == StoneType.SOULSYMBOL || _loc2_.CategoryID == 11 && _loc2_.Property1 == StoneType.LUCKY) {
      for (_loc3_ of $each(this._items)) {
        if ($is(_loc3_, StoneCell) && ($as(_loc3_, StoneCell)).types.indexOf(_loc2_.Property1) > -1 && _loc2_.CategoryID == 11) {
          if (this.isAdaptToStone(_loc2_)) {
            SocketManager.Instance.out.sendMoveGoods(_loc2_.BagType, _loc2_.Place, BagInfo.STOREBAG, _loc3_.index, 1);
            DragManager.acceptDrag(_loc3_, DragEffect.NONE);
            return;
          }
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.strength.typeUnpare"));
        }
      }
    }
  }

  _responseII(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    param1.currentTarget.removeEventListener(FrameEvent.RESPONSE, $m(this, "_responseII"));
    ObjectUtils.disposeObject(param1.currentTarget);
  }

  showArr(): void {
    this._startStrthTip.visible = true;
    this._strthShine.movie.play();
  }

  hideArr(): void {
    this._startStrthTip.visible = false;
    this._strthShine.movie.gotoAndStop(1);
  }

  refreshData(param1: Dictionary): void {
    var _loc2_: any = null;
    var _loc3_: number = 0;
    for (_loc2_ of $keys(param1)) {
      _loc3_ = int(_loc2_);
      if (this._items.hasOwnProperty(_loc3_)) {
        this._items[_loc3_].info = PlayerManager.Instance.Self.StoreBag.items.get(_loc3_);
      }
    }
  }

  updateData(): void {
    var _loc1_: number = 0;
    while (_loc1_ < 6) {
      this._items[_loc1_].info = PlayerManager.Instance.Self.StoreBag.items.get(_loc1_);
      _loc1_++;
    }
  }

  startShine(param1: number): void {
    param1 |= 0;
    this._items[param1].startShine();
  }

  stopShine(): void {
    var _loc1_: number = 0;
    while (_loc1_ < 6) {
      this._items[_loc1_].stopShine();
      _loc1_++;
    }
  }

  show(): void {
    this.visible = true;
    this._consortiaLoadComplete(null);
    this.consortiaRate();
    this.updateData();
    if (WeakGuildManager.Instance.switchUserGuide) {
      this.userGuide();
    }
  }

  hide(): void {
    this.visible = false;
    this.disposeUserGuide();
  }

  __strengthClick(param1: MouseEvent): void {
    var _loc2_: BaseAlerFrame = null;
    var _loc3_: BaseAlerFrame = null;
    param1.stopImmediatePropagation();
    SoundManager.instance.play("008");
    if (this._showDontClickTip()) {
      return;
    }
    if (this._items[5].info != null) {
      if (this._items[5].itemInfo.StrengthenLevel >= PathManager.solveStrengthMax()) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.StrengthItemCell.up"));
        return;
      }
      if (this._items[5].itemInfo.StrengthenLevel == 5) {
        _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("store.view.strength.FiveLevelTip"), LanguageMgr.GetTranslation("ok"), "", false, false, false, LayerManager.ALPHA_BLOCKGOUND);
        _loc2_.moveEnable = false;
        _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "__fiveLevelResponse"));
        return;
      }
      if (this._items[5].itemInfo.StrengthenLevel > 5 && this._items[3].info == null) {
        this._spellAlertFrame = ComponentFactory.Instance.creatComponentByStylename("store.view.strength.spellAlertFrame");
        this._spellAlertFrame.show();
        this._spellAlertFrame.addEventListener(SpellAlertFrame.CLOSE, $m(this, "__spellAlertClose"));
        this._spellAlertFrame.addEventListener(SpellAlertFrame.SUBMIT, $m(this, "__spellAlertSubmit"));
        return;
      }
    }
    if (this.checkTipBindType()) {
      _loc3_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("store.StoreIIStrengthBG.use"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
      _loc3_.moveEnable = false;
      _loc3_.info.enableHtml = true;
      _loc3_.info.mutiline = true;
      _loc3_.addEventListener(FrameEvent.RESPONSE, $m(this, "_bingResponse"));
    }
    else {
      this.sendSocket();
    }
  }

  __spellAlertSubmit(param1: Event): void {
    var _loc2_: BaseAlerFrame = null;
    this.hideSpellAlertFrame();
    if (this.checkTipBindType()) {
      _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("store.StoreIIStrengthBG.use"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
      _loc2_.moveEnable = false;
      _loc2_.info.enableHtml = true;
      _loc2_.info.mutiline = true;
      _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "_bingResponse"));
      return;
    }
    this.sendSocket();
  }

  __spellAlertClose(param1: Event): void {
    this.hideSpellAlertFrame();
  }

  hideSpellAlertFrame(): void {
    this._spellAlertFrame.removeEventListener(SpellAlertFrame.CLOSE, $m(this, "__spellAlertClose"));
    this._spellAlertFrame.removeEventListener(SpellAlertFrame.SUBMIT, $m(this, "__spellAlertSubmit"));
    this._spellAlertFrame.dispose();
    this._spellAlertFrame = null;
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

  __fiveLevelResponse(param1: FrameEvent): void {
    var _loc3_: BaseAlerFrame = null;
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = $as(param1.currentTarget, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__fiveLevelResponse"));
    ObjectUtils.disposeObject(param1.target);
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      if (this._items[5].itemInfo.StrengthenLevel >= 5 && this._items[3].info == null) {
        this._spellAlertFrame = ComponentFactory.Instance.creatComponentByStylename("store.view.strength.spellAlertFrame");
        this._spellAlertFrame.show();
        this._spellAlertFrame.addEventListener(SpellAlertFrame.CLOSE, $m(this, "__spellAlertClose"));
        this._spellAlertFrame.addEventListener(SpellAlertFrame.SUBMIT, $m(this, "__spellAlertSubmit"));
        return;
      }
      if (this.checkTipBindType()) {
        _loc3_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("store.StoreIIStrengthBG.use"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
        _loc3_.moveEnable = false;
        _loc3_.info.enableHtml = true;
        _loc3_.info.mutiline = true;
        _loc3_.addEventListener(FrameEvent.RESPONSE, $m(this, "_bingResponse"));
      }
      else {
        this.sendSocket();
      }
    }
  }

  __graceResponse(param1: FrameEvent): void {
    var _loc3_: BaseAlerFrame = null;
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = $as(param1.currentTarget, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__graceResponse"));
    ObjectUtils.disposeObject(param1.target);
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      if (this.checkTipBindType()) {
        _loc3_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("store.StoreIIStrengthBG.use"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
        _loc3_.moveEnable = false;
        _loc3_.info.enableHtml = true;
        _loc3_.info.mutiline = true;
        _loc3_.addEventListener(FrameEvent.RESPONSE, $m(this, "_bingResponse"));
        return;
      }
      this.sendSocket();
    }
  }

  _bingResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = $as(param1.currentTarget, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "_bingResponse"));
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      this.sendSocket();
    }
    ObjectUtils.disposeObject(param1.target);
  }

  sendSocket(): void {
    if (!this.checkLevel()) {
      return;
    }
    var _loc1_: boolean = false;
    if (PlayerManager.Instance.Self.ConsortiaID != 0 && ConsortiaRateManager.instance.rate > 0) {
      _loc1_ = true;
    }
    var _loc2_: number = getTimer();
    if (_loc2_ - this._lastStrengthTime > 500) {
      SocketManager.Instance.out.sendItemStrength(_loc1_);
      this._lastStrengthTime = _loc2_;
      if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.GUIDE_STRENGTH)) {
        SocketManager.Instance.out.syncWeakStep(Step.GUIDE_STRENGTH);
      }
    }
  }

  checkTipBindType(): boolean {
    if (this._items[5].itemInfo && this._items[5].itemInfo.IsBinds) {
      return false;
    }
    if (this._items[0].itemInfo && this._items[0].itemInfo.IsBinds) {
      return true;
    }
    if (this._items[3].itemInfo && this._items[3].itemInfo.IsBinds) {
      return true;
    }
    if (this._items[4].itemInfo && this._items[4].itemInfo.IsBinds) {
      return true;
    }
    if (this._items[1].itemInfo && this._items[1].itemInfo.IsBinds) {
      return true;
    }
    if (this._items[2].itemInfo && this._items[2].itemInfo.IsBinds) {
      return true;
    }
    return false;
  }

  checkLevel(): boolean {
    var _loc1_: StreangthItemCell = $as(this._items[5], StreangthItemCell);
    var _loc2_: InventoryItemInfo = $as(_loc1_.info, InventoryItemInfo);
    if (_loc2_ && _loc2_.StrengthenLevel >= PathManager.solveStrengthMax()) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.StrengthItemCell.up"));
      return false;
    }
    return true;
  }

  __itemInfoChange(param1: Event): void {
    if ($is(param1.currentTarget, StreangthItemCell)) {
      this.dispatchEvent(new Event(Event.CHANGE));
    }
    this.getCountRateI();
    var _loc2_: number = 0;
    if (this._items[0].info != null) {
      _loc2_++;
      this._items[1].stoneType = this._items[0].stoneType;
      this._items[2].stoneType = this._items[0].stoneType;
      this._items[5].stoneType = this._items[0].stoneType;
    }
    if (this._items[1].info != null) {
      _loc2_++;
      this._items[0].stoneType = this._items[1].stoneType;
      this._items[2].stoneType = this._items[1].stoneType;
      this._items[5].stoneType = this._items[1].stoneType;
    }
    if (this._items[2].info != null) {
      _loc2_++;
      this._items[0].stoneType = this._items[2].stoneType;
      this._items[1].stoneType = this._items[2].stoneType;
      this._items[5].stoneType = this._items[2].stoneType;
    }
    if (_loc2_ == 0) {
      this._items[0].stoneType = this._items[1].stoneType = this._items[2].stoneType = this._items[5].stoneType = "";
    }
    if (this._items[5].info == null) {
      this._items[0].itemType = this._items[1].itemType = this._items[2].itemType = -1;
    }
    else {
      this._items[0].itemType = this._items[1].itemType = this._items[2].itemType = this._items[5].info.RefineryLevel;
    }
    if (this._items[5].info == null || _loc2_ == 0 || this._items[5].itemInfo.StrengthenLevel >= 9 && this._items[3].info == null) {
      this.hideArr();
      return;
    }
    this.showArr();
    _loc2_ == 0;
  }

  _showDontClickTip(): boolean {
    if (this._items[5].info == null) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.showTips.strength.dontStrengthI"));
      return true;
    }
    if (this._items[0].info == null && this._items[1].info == null && this._items[2].info == null) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.showTips.strength.dontStrengthII"));
      return true;
    }
    if (this._items[5].itemInfo.StrengthenLevel >= 9 && this._items[3].info == null) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.showTips.strength.dontStrengthIII"));
      return true;
    }
    return false;
  }

  getCountRate(): number {
    var _loc1_: number = 0;
    if (this._items[5] == null || this._items[5].info == null || this._rateList1 == null) {
      return _loc1_;
    }
    if (this._items[0].info != null) {
      _loc1_ += this.rateItems[this._items[0].info.Level - 1];
    }
    if (this._items[1].info != null) {
      _loc1_ += this.rateItems[this._items[1].info.Level - 1];
    }
    if (this._items[2].info != null) {
      _loc1_ += this.rateItems[this._items[2].info.Level - 1];
    }
    if (this._items[4].info != null) {
      _loc1_ += _loc1_ * this._items[4].info.Property2 / 100;
    }
    _loc1_ = _loc1_ * 100 / this.getNeedRate();
    _loc1_ *= 1 + 0.1 * ConsortiaRateManager.instance.rate;
    _loc1_ = Math.floor(_loc1_ * 10) / 10;
    return Number(_loc1_ > 100 ? Number(Number(100)) : Number(Number(_loc1_)));
  }

  getCountRateI(): void {
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    if (this._items[5] == null || this._items[5].info == null || this._rateList1 == null) {
      this._showSuccessRate.showAllNum(_loc1_, _loc2_, _loc3_, _loc4_);
      this._showSuccessRate.showVIPNum(_loc5_);
      return;
    }
    if (this._items[0].info != null) {
      _loc1_ += this.rateItems[this._items[0].info.Level - 1];
    }
    if (this._items[1].info != null) {
      _loc1_ += this.rateItems[this._items[1].info.Level - 1];
    }
    if (this._items[2].info != null) {
      _loc1_ += this.rateItems[this._items[2].info.Level - 1];
    }
    if (this._items[4].info != null) {
      _loc2_ += _loc1_ * this._items[4].info.Property2 / 100;
    }
    _loc1_ = _loc1_ * 100 / this.getNeedRate();
    _loc2_ = _loc2_ * 100 / this.getNeedRate();
    _loc3_ = _loc1_ * (0.1 * ConsortiaRateManager.instance.rate);
    if (PlayerManager.Instance.Self.IsVIP) {
      _loc5_ = VipController.VIPStrengthenEx * _loc1_;
    }
    _loc4_ = _loc1_ + _loc2_ + _loc3_ + _loc5_;
    _loc1_ = Math.floor(_loc1_ * 10) / 10;
    _loc2_ = Math.floor(_loc2_ * 10) / 10;
    _loc3_ = Math.floor(_loc3_ * 10) / 10;
    _loc5_ = Math.floor(_loc5_ * 10) / 10;
    _loc4_ = Math.floor(_loc4_ * 10) / 10;
    _loc1_ = _loc1_ > 100 ? Number(Number(100)) : Number(Number(_loc1_));
    _loc2_ = _loc2_ > 100 ? Number(Number(100)) : Number(Number(_loc2_));
    _loc3_ = _loc3_ > 100 ? Number(Number(100)) : Number(Number(_loc3_));
    _loc5_ = _loc5_ > 100 ? Number(Number(100)) : Number(Number(_loc5_));
    _loc4_ = _loc4_ > 100 ? Number(Number(100)) : Number(Number(_loc4_));
    this._showSuccessRate.showAllNum(_loc1_, _loc2_, _loc3_, _loc4_);
    this._showSuccessRate.showVIPNum(_loc5_);
  }

  getNeedRate(): number {
    if (this._rateList1.get(this._items[5].info.StrengthenLevel + 1) == null) {
      return 0;
    }
    var _loc1_: number = int(($as(this._items[5].info, InventoryItemInfo)).CategoryID);
    switch (_loc1_) {
      case EquipType.ARM:
        return Number(this._rateList1.get(this._items[5].info.StrengthenLevel + 1));
      case EquipType.HEAD:
        return Number(this._rateList2.get(this._items[5].info.StrengthenLevel + 1));
      case EquipType.CLOTH:
        return Number(this._rateList3.get(this._items[5].info.StrengthenLevel + 1));
      case EquipType.OFFHAND:
        return Number(this._rateList4.get(this._items[5].info.StrengthenLevel + 1));
      default:
        return 0;
    }
  }

  consortiaRate(): void {
    ConsortiaRateManager.instance.reset();
  }

  _consortiaLoadComplete(param1: Event): void {
    this.getCountRateI();
  }

  getStrengthItemCellInfo(): InventoryItemInfo {
    return ($as(this._items[5], StreangthItemCell)).itemInfo;
  }

  __openHelp(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    param1.stopImmediatePropagation();
    var _loc2_: DisplayObject = ComponentFactory.Instance.creat("store.strengHelp");
    var _loc3_: HelpFrame = ComponentFactory.Instance.creat("store.helpFrame");
    _loc3_.setView(_loc2_);
    _loc3_.titleText = LanguageMgr.GetTranslation("store.StoreIIStrengthBG.say");
    LayerManager.Instance.addToLayer(_loc3_, LayerManager.STAGE_DYANMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  dispose(): void {
    this.removeEvents();
    this.disposeUserGuide();
    if (this._area) {
      ObjectUtils.disposeObject(this._area);
    }
    this._area = null;
    var _loc1_: number = 0;
    while (_loc1_ < this._items.length) {
      this._items[_loc1_].dispose();
      _loc1_++;
    }
    this._items = null;
    this._pointArray = null;
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._strength_btn) {
      ObjectUtils.disposeObject(this._strength_btn);
    }
    this._strength_btn = null;
    if (this._strthShine) {
      ObjectUtils.disposeObject(this._strthShine);
    }
    this._strthShine = null;
    if (this._startStrthTip) {
      ObjectUtils.disposeObject(this._startStrthTip);
    }
    this._startStrthTip = null;
    if (this._sBuyLucky) {
      ObjectUtils.disposeObject(this._sBuyLucky);
    }
    this._sBuyLucky = null;
    if (this._sBuyHierogram) {
      ObjectUtils.disposeObject(this._sBuyHierogram);
    }
    this._sBuyHierogram = null;
    if (this._sBuyStrengthStoneCell) {
      ObjectUtils.disposeObject(this._sBuyStrengthStoneCell);
    }
    this._sBuyStrengthStoneCell = null;
    if (this._sBuyGiftBag) {
      ObjectUtils.disposeObject(this._sBuyGiftBag);
    }
    this._sBuyGiftBag = null;
    if (this._strengHelp) {
      ObjectUtils.disposeObject(this._strengHelp);
    }
    this._strengHelp = null;
    if (this._showSuccessRate) {
      ObjectUtils.disposeObject(this._showSuccessRate);
    }
    this._showSuccessRate = null;
    if (this._consortiaSmith) {
      ObjectUtils.disposeObject(this._consortiaSmith);
    }
    this._consortiaSmith = null;
    if (this._gold_txt) {
      ObjectUtils.disposeObject(this._gold_txt);
    }
    this._gold_txt = null;
    if (this._spellAlertFrame) {
      this.hideSpellAlertFrame();
    }
    this._spellAlertFrame = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(StoreIIStrengthBG, "store.view.strength.StoreIIStrengthBG", {
  implements: [IStoreViewBG],
  fields(this: StoreIIStrengthBG) {
    this._area ??= null;
    this._items ??= null;
    this._rateList1 ??= null;
    this._rateList2 ??= null;
    this._rateList3 ??= null;
    this._rateList4 ??= null;
    this._strength_btn ??= null;
    this._strengHelp ??= null;
    this._bg ??= null;
    this._gold_txt ??= null;
    this._pointArray ??= null;
    this._strthShine ??= null;
    this._startStrthTip ??= null;
    this._consortiaSmith ??= null;
    this._sBuyLucky ??= null;
    this._sBuyHierogram ??= null;
    this._sBuyStrengthStoneCell ??= null;
    this._sBuyGiftBag ??= null;
    this._spellAlertFrame ??= null;
    this._lastStrengthTime = 0;
    this._showSuccessRate ??= null;
    this.rateItems ??= null;
    this.rateItems = [0.75, 3, 12, 48, 240, 768];
  },
  describe: "a:area:Array:readonly",
});
