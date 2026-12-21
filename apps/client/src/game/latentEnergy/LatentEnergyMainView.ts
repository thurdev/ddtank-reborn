// Gerado de `latentEnergy/LatentEnergyMainView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m, $vector, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { LatentEnergyBagListView } from "./LatentEnergyBagListView";
import { LatentEnergyLeftDragSprite } from "./LatentEnergyLeftDragSprite";
import { LatentEnergyRightDragSprite } from "./LatentEnergyRightDragSprite";
import { LatentEnergyItemCell } from "./LatentEnergyItemCell";
import { LatentEnergyEquipCell } from "./LatentEnergyEquipCell";
import { BagInfo } from "../ddt/data/BagInfo";
import { UIModuleSmallLoading } from "../ddt/view/UIModuleSmallLoading";
import { UIModuleLoader } from "../com/pickgliss/loader/UIModuleLoader";
import { UIModuleEvent } from "../com/pickgliss/events/UIModuleEvent";
import { UIModuleTypes } from "../ddt/data/UIModuleTypes";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../ddt/utils/PositionUtils";
import { LatentEnergyManager } from "./LatentEnergyManager";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { InventoryItemInfo } from "../ddt/data/goods/InventoryItemInfo";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { FrameEvent } from "../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { CellEvent } from "../ddt/events/CellEvent";
import { Event } from "@ddt/flash/events/Event";
import { BagEvent } from "../ddt/events/BagEvent";
import { BaseAlerFrame } from "../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { SoundManager } from "../ddt/manager/SoundManager";
import { BaglockedManager } from "../baglocked/BaglockedManager";
import { MessageTipManager } from "../ddt/manager/MessageTipManager";
import { AlertManager } from "../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import { SocketManager } from "../ddt/manager/SocketManager";
import { setTimeout, clearTimeout } from "@ddt/flash/utils/functions";
import { LatentEnergyEvent } from "./LatentEnergyEvent";
import { BagCell } from "../bagAndInfo/cell/BagCell";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import type { SimpleBitmapButton } from "../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { ScrollPanel } from "../com/pickgliss/ui/controls/ScrollPanel";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { FilterFrameText } from "../com/pickgliss/ui/text/FilterFrameText";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { HelpFrame } from "../store/HelpFrame";

export class LatentEnergyMainView extends Sprite {
  declare _bg: Bitmap;
  declare _openBtn: SimpleBitmapButton;
  declare _replaceBtn: SimpleBitmapButton;
  declare _helpBtn: SimpleBitmapButton;
  declare _bagPanel: ScrollPanel;
  declare _bagList: LatentEnergyBagListView;
  declare _proBagList: LatentEnergyBagListView;
  declare _leftDrapSprite: LatentEnergyLeftDragSprite;
  declare _rightDrapSprite: LatentEnergyRightDragSprite;
  declare _itemPlace: number;
  declare _itemCell: LatentEnergyItemCell;
  declare _equipCell: LatentEnergyEquipCell;
  declare _moreLessIconMcList: MovieClip[];
  declare _leftProTxtList: FilterFrameText[];
  declare _rightProTxtList: FilterFrameText[];
  declare _noProTxt: string;
  declare _delayIndex: number;
  declare _equipBagInfo: BagInfo;
  declare _isDispose: boolean;

  constructor() {
    super();
    $init(this);
    this.mouseEnabled = false;
    UIModuleSmallLoading.Instance.progress = 0;
    UIModuleSmallLoading.Instance.show();
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "loadCompleteHandler"));
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "onUimoduleLoadProgress"));
    UIModuleLoader.Instance.addUIModuleImp(UIModuleTypes.LATENT_ENERGY);
  }

  onUimoduleLoadProgress(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.LATENT_ENERGY) {
      UIModuleSmallLoading.Instance.progress = int(param1.loader.progress * 100);
    }
  }

  loadCompleteHandler(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.LATENT_ENERGY) {
      UIModuleSmallLoading.Instance.hide();
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "loadCompleteHandler"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "onUimoduleLoadProgress"));
      this.initThis();
    }
  }

  initThis(): void {
    this.initView();
    this.initEvent();
    this.createAcceptDragSprite();
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creatBitmap("asset.latentEnergyFrame.bg");
    this._openBtn = ComponentFactory.Instance.creatComponentByStylename("latentEnergyFrame.openBtn");
    this._openBtn.enable = false;
    this._replaceBtn = ComponentFactory.Instance.creatComponentByStylename("latentEnergyFrame.replaceBtn");
    this._replaceBtn.enable = false;
    this._helpBtn = ComponentFactory.Instance.creatComponentByStylename("latentEnergyFrame.helpBtn");
    this._bagList = new LatentEnergyBagListView(BagInfo.EQUIPBAG, 7, 21, true);
    this._bagPanel = ComponentFactory.Instance.creat("ddtstore.LatentEnergyBagListView.BagScrollPanel");
    this.addChild(this._bagPanel);
    this._bagPanel.setView(this._bagList);
    this._bagPanel.invalidateViewport();
    this.refreshBagList();
    this._proBagList = new LatentEnergyBagListView(BagInfo.PROPBAG, 7, 21);
    PositionUtils.setPos(this._proBagList, "latentEnergyFrame.proBagListPos");
    this._proBagList.setData(LatentEnergyManager.instance.getLatentEnergyItemData());
    this._equipCell = new LatentEnergyEquipCell(0, null, true, new Bitmap(new BitmapData(60, 60, true, 0)), false);
    this._equipCell.BGVisible = false;
    PositionUtils.setPos(this._equipCell, "latentEnergyFrame.equipCellPos");
    this._itemCell = new LatentEnergyItemCell(this._itemPlace, null, true, new Bitmap(new BitmapData(60, 60, true, 0)), false);
    PositionUtils.setPos(this._itemCell, "latentEnergyFrame.itemCellPos");
    this._itemCell.BGVisible = false;
    this.addChild(this._bg);
    this.addChild(this._openBtn);
    this.addChild(this._replaceBtn);
    this.addChild(this._helpBtn);
    this.addChild(this._proBagList);
    this.addChild(this._equipCell);
    this.addChild(this._itemCell);
    this.createTxtView();
  }

  refreshBagList(): void {
    this._equipBagInfo = LatentEnergyManager.instance.getCanLatentEnergyData();
    this._bagList.setData(this._equipBagInfo);
  }

  createTxtView(): void {
    var _loc2_: FilterFrameText = null;
    var _loc3_: FilterFrameText = null;
    var _loc4_: MovieClip = null;
    this._noProTxt = LanguageMgr.GetTranslation("ddt.latentEnergy.oldProNoTxt");
    this._leftProTxtList = $vector(4, null);
    this._rightProTxtList = $vector(4, null);
    this._moreLessIconMcList = $vector(4, null);
    var _loc1_: number = 1;
    while (_loc1_ <= 4) {
      _loc2_ = ComponentFactory.Instance.creatComponentByStylename("latentEnergyFrame.leftProTxt");
      PositionUtils.setPos(_loc2_, "latentEnergyFrame.leftProTxtPos" + _loc1_);
      _loc2_.visible = false;
      this.addChild(_loc2_);
      this._leftProTxtList[_loc1_ - 1] = _loc2_;
      _loc3_ = ComponentFactory.Instance.creatComponentByStylename("latentEnergyFrame.rightProTxt");
      PositionUtils.setPos(_loc3_, "latentEnergyFrame.rightProTxtPos" + _loc1_);
      _loc3_.visible = false;
      this.addChild(_loc3_);
      this._rightProTxtList[_loc1_ - 1] = _loc3_;
      _loc4_ = ComponentFactory.Instance.creat("asset.latentEnergyFrame.moreLessIcon");
      PositionUtils.setPos(_loc4_, "latentEnergyFrame.moreLessIconPos" + _loc1_);
      _loc4_.gotoAndStop(3);
      this.addChild(_loc4_);
      this._moreLessIconMcList[_loc1_ - 1] = _loc4_;
      _loc1_++;
    }
  }

  set itemPlace(param1: number) {
    param1 |= 0;
    this._itemPlace = param1;
    var _loc2_: InventoryItemInfo = $as(PlayerManager.Instance.Self.PropBag.items.get(this._itemPlace), InventoryItemInfo);
    this._itemCell = new LatentEnergyItemCell(this._itemPlace, _loc2_, true, new Bitmap(new BitmapData(60, 60, true, 0)), false);
    PositionUtils.setPos(this._itemCell, "latentEnergyFrame.itemCellPos");
    this._itemCell.BGVisible = false;
    this.addChild(this._itemCell);
    this._equipCell.latentEnergyItemId = _loc2_.TemplateID;
  }

  createAcceptDragSprite(): void {
    this._leftDrapSprite = new LatentEnergyLeftDragSprite();
    this._leftDrapSprite.mouseEnabled = false;
    this._leftDrapSprite.mouseChildren = false;
    this._leftDrapSprite.graphics.beginFill(0, 0);
    this._leftDrapSprite.graphics.drawRect(0, 0, 347, 404);
    this._leftDrapSprite.graphics.endFill();
    PositionUtils.setPos(this._leftDrapSprite, "latentEnergyFrame.leftDrapSpritePos");
    this.addChild(this._leftDrapSprite);
    this._rightDrapSprite = new LatentEnergyRightDragSprite();
    this._rightDrapSprite.mouseEnabled = false;
    this._rightDrapSprite.mouseChildren = false;
    this._rightDrapSprite.graphics.beginFill(0, 0);
    this._rightDrapSprite.graphics.drawRect(0, 0, 374, 407);
    this._rightDrapSprite.graphics.endFill();
    PositionUtils.setPos(this._rightDrapSprite, "latentEnergyFrame.rightDrapSpritePos");
    this.addChild(this._rightDrapSprite);
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._helpBtn.addEventListener(MouseEvent.CLICK, $m(this, "showHelpFrame"), false, 0, true);
    this._openBtn.addEventListener(MouseEvent.CLICK, $m(this, "openHandler"), false, 0, true);
    this._replaceBtn.addEventListener(MouseEvent.CLICK, $m(this, "replaceHandler"), false, 0, true);
    this._bagList.addEventListener(CellEvent.ITEM_CLICK, $m(this, "cellClickHandler"), false, 0, true);
    this._bagList.addEventListener(CellEvent.DOUBLE_CLICK, $m(this, "__cellDoubleClick"), false, 0, true);
    this._equipCell.addEventListener(Event.CHANGE, $m(this, "equipChangeHandler"), false, 0, true);
    this._proBagList.addEventListener(CellEvent.ITEM_CLICK, $m(this, "cellClickHandler"), false, 0, true);
    this._proBagList.addEventListener(CellEvent.DOUBLE_CLICK, $m(this, "__cellDoubleClick"), false, 0, true);
    this._itemCell.addEventListener(Event.CHANGE, $m(this, "itemChangeHandler"), false, 0, true);
    PlayerManager.Instance.Self.PropBag.addEventListener(BagEvent.UPDATE, $m(this, "propInfoChangeHandler"));
    PlayerManager.Instance.Self.Bag.addEventListener(BagEvent.UPDATE, $m(this, "bagInfoChangeHandler"));
    LatentEnergyManager.instance.addEventListener(LatentEnergyManager.EQUIP_CHANGE, $m(this, "equipInfoChangeHandler"));
  }

  bagInfoChangeHandler(param1: BagEvent): void {
    var _loc3_: InventoryItemInfo = null;
    var _loc4_: InventoryItemInfo = null;
    var _loc5_: BagInfo = null;
    var _loc2_: Dictionary = param1.changedSlots;
    for (_loc4_ of $each(_loc2_)) {
      _loc3_ = _loc4_;
    }
    if (_loc3_ && !PlayerManager.Instance.Self.Bag.items.get(_loc3_.Place)) {
      if (this._equipCell.info && ($as(this._equipCell.info, InventoryItemInfo)).Place == _loc3_.Place) {
        this._equipCell.info = null;
      }
      else {
        this.refreshBagList();
      }
    }
    else {
      _loc5_ = LatentEnergyManager.instance.getCanLatentEnergyData();
      if (_loc5_.items.length != this._equipBagInfo.items.length) {
        this._equipBagInfo = _loc5_;
        this._bagList.setData(this._equipBagInfo);
      }
    }
  }

  equipInfoChangeHandler(param1: Event): void {
    this.refreshCurProView();
    this.refreshNewProView();
  }

  propInfoChangeHandler(param1: BagEvent): void {
    var _loc3_: InventoryItemInfo = null;
    var _loc4_: InventoryItemInfo = null;
    var _loc5_: InventoryItemInfo = null;
    var _loc2_: Dictionary = param1.changedSlots;
    for (_loc4_ of $each(_loc2_)) {
      _loc3_ = _loc4_;
    }
    if (_loc3_ && !PlayerManager.Instance.Self.PropBag.items.get(_loc3_.Place)) {
      if (this._itemCell.info && ($as(this._itemCell.info, InventoryItemInfo)).Place == _loc3_.Place) {
        this._itemCell.info = null;
      }
      else {
        this._proBagList.setData(LatentEnergyManager.instance.getLatentEnergyItemData());
      }
    }
    else {
      if (!this._itemCell || !this._itemCell.info) {
        return;
      }
      _loc5_ = $as(this._itemCell.info, InventoryItemInfo);
      if (!PlayerManager.Instance.Self.PropBag.items.get(_loc5_.Place)) {
        this._itemCell.info = null;
      }
      else {
        this._itemCell.setCount(_loc5_.Count);
      }
    }
  }

  openHandler(param1: MouseEvent): void {
    var _loc2_: BaseAlerFrame = null;
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    if (!this._equipCell.info) {
      return;
    }
    if (!this._itemCell.info) {
      return;
    }
    if (($as(this._itemCell.info, InventoryItemInfo)).Count <= 0) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.latentEnergy.noEnoughItem"));
      return;
    }
    if (!($as(this._equipCell.info, InventoryItemInfo)).IsBinds) {
      _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("ddt.latentEnergy.bindTipTxt"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, true, true, LayerManager.BLCAK_BLOCKGOUND);
      _loc2_.moveEnable = false;
      _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "__confirm"), false, 0, true);
    }
    else {
      this.doOpenHandler();
    }
  }

  doOpenHandler(): void {
    var _loc1_: InventoryItemInfo = $as(this._equipCell.info, InventoryItemInfo);
    var _loc2_: InventoryItemInfo = $as(this._itemCell.info, InventoryItemInfo);
    SocketManager.Instance.out.sendLatentEnergy(1, _loc1_.BagType, _loc1_.Place, _loc2_.BagType, _loc2_.Place);
    this._openBtn.enable = false;
    this._delayIndex = setTimeout($m(this, "openBtnEnableHandler"), 1000);
  }

  __confirm(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = $as(param1.currentTarget, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__confirm"));
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      this.doOpenHandler();
    }
  }

  openBtnEnableHandler(): void {
    if (this._equipCell && this._openBtn && this._itemCell) {
      if (this._equipCell.info && this._itemCell.info) {
        this._openBtn.enable = true;
      }
      else {
        this._openBtn.enable = false;
      }
    }
  }

  replaceHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (!this._equipCell.info) {
      return;
    }
    if (!($as(this._equipCell.info, InventoryItemInfo)).isHasLatenetEnergyNew) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.latentEnergy.noNewProperty"));
      this._replaceBtn.enable = false;
      return;
    }
    var _loc2_: InventoryItemInfo = $as(this._equipCell.info, InventoryItemInfo);
    SocketManager.Instance.out.sendLatentEnergy(2, _loc2_.BagType, _loc2_.Place);
  }

  itemChangeHandler(param1: Event): void {
    if (this._itemCell.info) {
      this._equipCell.latentEnergyItemId = this._itemCell.info.TemplateID;
    }
    else {
      this._equipCell.latentEnergyItemId = 0;
    }
    this.equipChangeHandler(null);
  }

  equipChangeHandler(param1: Event): void {
    var _loc2_: number = 0;
    if (this._equipCell.info) {
      this.refreshCurProView();
      this.refreshNewProView();
    }
    else {
      this._replaceBtn.enable = false;
      _loc2_ = 0;
      while (_loc2_ < 4) {
        this._leftProTxtList[_loc2_].visible = false;
        this._rightProTxtList[_loc2_].visible = false;
        this._moreLessIconMcList[_loc2_].gotoAndStop(3);
        _loc2_++;
      }
    }
    if (this._equipCell.info && this._itemCell.info) {
      this._openBtn.enable = true;
    }
    else {
      this._openBtn.enable = false;
    }
  }

  refreshCurProView(): void {
    var _loc2_: any[] = null;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    if (!this._equipCell.info) {
      return;
    }
    var _loc1_: InventoryItemInfo = $as(this._equipCell.info, InventoryItemInfo);
    if (_loc1_.isHasLatentEnergy) {
      _loc2_ = _loc1_.latentEnergyCurList;
      _loc3_ = 0;
      while (_loc3_ < 4) {
        this._leftProTxtList[_loc3_].text = _loc2_[_loc3_];
        this._leftProTxtList[_loc3_].visible = true;
        _loc3_++;
      }
    }
    else {
      _loc4_ = 0;
      while (_loc4_ < 4) {
        this._leftProTxtList[_loc4_].text = this._noProTxt;
        this._leftProTxtList[_loc4_].visible = true;
        _loc4_++;
      }
    }
  }

  refreshNewProView(): void {
    var _loc2_: any[] = null;
    var _loc3_: any[] = null;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    if (!this._equipCell.info) {
      return;
    }
    var _loc1_: InventoryItemInfo = $as(this._equipCell.info, InventoryItemInfo);
    if (_loc1_.isHasLatenetEnergyNew) {
      this._replaceBtn.enable = true;
      _loc2_ = _loc1_.latentEnergyNewList;
      _loc3_ = _loc1_.latentEnergyCurList;
      _loc4_ = 0;
      while (_loc4_ < 4) {
        this._rightProTxtList[_loc4_].text = _loc2_[_loc4_];
        this._rightProTxtList[_loc4_].visible = true;
        if (int(_loc2_[_loc4_]) > int(_loc3_[_loc4_])) {
          this._moreLessIconMcList[_loc4_].gotoAndStop(1);
        }
        else if (int(_loc2_[_loc4_]) == int(_loc3_[_loc4_])) {
          this._moreLessIconMcList[_loc4_].gotoAndStop(3);
        }
        else if (int(_loc2_[_loc4_]) < int(_loc3_[_loc4_])) {
          this._moreLessIconMcList[_loc4_].gotoAndStop(2);
        }
        _loc4_++;
      }
    }
    else {
      this._replaceBtn.enable = false;
      _loc5_ = 0;
      while (_loc5_ < 4) {
        this._rightProTxtList[_loc5_].visible = false;
        this._moreLessIconMcList[_loc5_].gotoAndStop(3);
        _loc5_++;
      }
    }
  }

  __cellDoubleClick(param1: CellEvent): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    var _loc2_: string = "";
    if (param1.target == this._proBagList) {
      _loc2_ = LatentEnergyManager.ITEM_MOVE;
    }
    else {
      _loc2_ = LatentEnergyManager.EQUIP_MOVE;
    }
    var _loc3_: LatentEnergyEvent = new LatentEnergyEvent(_loc2_);
    var _loc4_: BagCell = $as(param1.data, BagCell);
    _loc3_.info = $as(_loc4_.info, InventoryItemInfo);
    _loc3_.moveType = 1;
    LatentEnergyManager.instance.dispatchEvent(_loc3_);
  }

  cellClickHandler(param1: CellEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: BagCell = $as(param1.data, BagCell);
    _loc2_.dragStart();
  }

  showHelpFrame(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: DisplayObject = ComponentFactory.Instance.creat("latentEnergy.HelpPrompt");
    var _loc3_: HelpFrame = ComponentFactory.Instance.creat("latentEnergy.HelpFrame");
    _loc3_.setView(_loc2_);
    _loc3_.titleText = LanguageMgr.GetTranslation("ddt.latentEnergy.helpTitle");
    LayerManager.Instance.addToLayer(_loc3_, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  set visible(param1: boolean) {
    super.visible = param1;
    if (param1) {
      if (!this._isDispose) {
        this.refreshListData();
        PlayerManager.Instance.Self.PropBag.addEventListener(BagEvent.UPDATE, $m(this, "propInfoChangeHandler"));
        PlayerManager.Instance.Self.Bag.addEventListener(BagEvent.UPDATE, $m(this, "bagInfoChangeHandler"));
      }
    }
    else {
      this.clearCellInfo();
      PlayerManager.Instance.Self.PropBag.removeEventListener(BagEvent.UPDATE, $m(this, "propInfoChangeHandler"));
      PlayerManager.Instance.Self.Bag.removeEventListener(BagEvent.UPDATE, $m(this, "bagInfoChangeHandler"));
    }
  }

  clearCellInfo(): void {
    if (this._equipCell) {
      this._equipCell.clearInfo();
    }
    if (this._itemCell) {
      this._itemCell.clearInfo();
    }
  }

  refreshListData(): void {
    if (this._bagList) {
      this.refreshBagList();
    }
    if (this._proBagList) {
      this._proBagList.setData(LatentEnergyManager.instance.getLatentEnergyItemData());
    }
  }

  __responseHandler(param1: FrameEvent): void {
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      this.dispose();
    }
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._helpBtn.removeEventListener(MouseEvent.CLICK, $m(this, "showHelpFrame"));
    this._openBtn.removeEventListener(MouseEvent.CLICK, $m(this, "openHandler"));
    this._replaceBtn.removeEventListener(MouseEvent.CLICK, $m(this, "replaceHandler"));
    this._bagList.removeEventListener(CellEvent.ITEM_CLICK, $m(this, "cellClickHandler"));
    this._bagList.removeEventListener(CellEvent.DOUBLE_CLICK, $m(this, "__cellDoubleClick"));
    this._equipCell.removeEventListener(Event.CHANGE, $m(this, "equipChangeHandler"));
    this._proBagList.removeEventListener(CellEvent.ITEM_CLICK, $m(this, "cellClickHandler"));
    this._proBagList.removeEventListener(CellEvent.DOUBLE_CLICK, $m(this, "__cellDoubleClick"));
    this._itemCell.removeEventListener(Event.CHANGE, $m(this, "itemChangeHandler"));
    PlayerManager.Instance.Self.PropBag.removeEventListener(BagEvent.UPDATE, $m(this, "propInfoChangeHandler"));
    PlayerManager.Instance.Self.Bag.removeEventListener(BagEvent.UPDATE, $m(this, "bagInfoChangeHandler"));
    LatentEnergyManager.instance.removeEventListener(LatentEnergyManager.EQUIP_CHANGE, $m(this, "equipInfoChangeHandler"));
  }

  dispose(): void {
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "loadCompleteHandler"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "onUimoduleLoadProgress"));
    this.removeEvent();
    clearTimeout(this._delayIndex);
    ObjectUtils.disposeAllChildren(this);
    this._bg = null;
    this._openBtn = null;
    this._replaceBtn = null;
    this._helpBtn = null;
    this._bagList = null;
    this._proBagList = null;
    this._leftDrapSprite = null;
    this._rightDrapSprite = null;
    this._itemCell = null;
    this._equipCell = null;
    this._moreLessIconMcList = null;
    this._leftProTxtList = null;
    this._rightProTxtList = null;
    this._noProTxt = null;
    this._equipBagInfo = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    this._isDispose = true;
  }

  get visible(): any { return super.visible; }
}
$class(LatentEnergyMainView, "latentEnergy.LatentEnergyMainView", {
  implements: [Disposeable],
  fields(this: LatentEnergyMainView) {
    this._bg ??= null;
    this._openBtn ??= null;
    this._replaceBtn ??= null;
    this._helpBtn ??= null;
    this._bagPanel ??= null;
    this._bagList ??= null;
    this._proBagList ??= null;
    this._leftDrapSprite ??= null;
    this._rightDrapSprite ??= null;
    this._itemPlace ??= 0;
    this._itemCell ??= null;
    this._equipCell ??= null;
    this._moreLessIconMcList ??= null;
    this._leftProTxtList ??= null;
    this._rightProTxtList ??= null;
    this._noProTxt ??= null;
    this._delayIndex ??= 0;
    this._equipBagInfo ??= null;
    this._isDispose = false;
  },
  describe: "a:itemPlace:int:writeonly;a:visible:Boolean:writeonly",
});
