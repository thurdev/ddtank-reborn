// Gerado de `store/view/fusion/StoreIIFusionBG.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $is, $keys, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { IStoreViewBG } from "../../IStoreViewBG";
import { StoreDragInArea } from "../../StoreDragInArea";
import { AccessoryFrameII } from "./AccessoryFrameII";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { BagInfo } from "../../../ddt/data/BagInfo";
import { FusionItemCellII } from "./FusionItemCellII";
import { FusionItemCell } from "./FusionItemCell";
import { Event } from "@ddt/flash/events/Event";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { StoreIIEvent } from "../../events/StoreIIEvent";
import { CrazyTankSocketEvent } from "../../../ddt/events/CrazyTankSocketEvent";
import { StrengthDataManager } from "../../StrengthDataManager";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { Step } from "../../../trainer/data/Step";
import { TaskManager } from "../../../ddt/manager/TaskManager";
import { NewHandQueue } from "../../../trainer/controller/NewHandQueue";
import { NewHandContainer } from "../../../trainer/view/NewHandContainer";
import { ArrowType } from "../../../trainer/data/ArrowType";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { BaglockedManager } from "../../../baglocked/BaglockedManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { DragManager } from "../../../ddt/manager/DragManager";
import { FusionSelectNumAlertFrame } from "./FusionSelectNumAlertFrame";
import { FusionSelectEvent } from "./FusionSelectEvent";
import { setTimeout, clearTimeout } from "@ddt/flash/utils/functions";
import { WeakGuildManager } from "../../../trainer/controller/WeakGuildManager";
import { PreviewInfoII } from "../../data/PreviewInfoII";
import { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertManager } from "../../../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { EquipType } from "../../../ddt/data/EquipType";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { MovieImage } from "../../../com/pickgliss/ui/image/MovieImage";
import type { MutipleImage } from "../../../com/pickgliss/ui/image/MutipleImage";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { SelectedCheckButton } from "../../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { Point } from "@ddt/flash/geom/Point";
import type { StoreCell } from "../../StoreCell";
import type { ShortcutBuyFrame } from "../shortcutBuy/ShortcutBuyFrame";
import type { BagCell } from "../../../bagAndInfo/cell/BagCell";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";
import type { QuickBuyFrame } from "../../../ddt/command/QuickBuyFrame";
import type { HelpPrompt } from "../../HelpPrompt";
import type { HelpFrame } from "../../HelpFrame";

export class StoreIIFusionBG extends Sprite {
  declare _area: StoreDragInArea;
  declare _items: any[];
  declare _accessoryFrameII: AccessoryFrameII;
  declare _fusion_btn: BaseButton;
  declare _fusionHelp: BaseButton;
  declare fusionShine: MovieImage;
  declare fusionArr: MutipleImage;
  declare gold_txt: FilterFrameText;
  declare _goodName: FilterFrameText;
  declare _goodRate: FilterFrameText;
  declare _autoFusion: boolean;
  declare _autoSelect: boolean;
  declare _autoCheck: SelectedCheckButton;
  declare _pointArray: Point[];
  declare _gold: number;
  declare _maxCell: number;
  declare _resulteFusion: boolean;
  declare _ckAutoSplit: SelectedCheckButton;
  declare _isAutoSplit: boolean;
  declare _windowTime: number;
  declare _itemsPreview: any[];

  static readonly ITEMS: any[] = [11301, 11302, 11303, 11304, 11201, 11202, 11203, 11204];
  static readonly ZOMM: number = 0.75;
  static lastIndexFusion: number = -1;

  constructor() {
    super();
    $init(this);
    this.init();
    this.initEvent();
  }

  static autoSplitSend(param1: number, param2: number, param3: number, param4: string, param5: number, param6: boolean = false, param7: IStoreViewBG = null): void {
    param1 |= 0; param2 |= 0; param3 |= 0; param5 |= 0;
    var _loc8_: any[] = StoreIIFusionBG.getAutoSplitSendParam(param4, param5);
    var _loc9_: number = 0;
    var _loc10_: any[] = param4.split(",");
    if (_loc10_.length == 4) {
      if (_loc8_) {
        StoreIIFusionBG.clearFusion(param7);
        _loc9_ = 0;
        while (_loc9_ < _loc8_.length) {
          if (_loc8_[_loc9_] > 0) {
            SocketManager.Instance.out.sendMoveGoods(param1, param2, param3, _loc9_ + 1, _loc8_[_loc9_], param6);
          }
          _loc9_++;
        }
      }
    }
    else if (_loc8_) {
      StoreIIFusionBG.clearFusion(param7, _loc10_);
      _loc9_ = 0;
      while (_loc9_ < _loc8_.length) {
        if (_loc8_[_loc9_] > 0) {
          SocketManager.Instance.out.sendMoveGoods(param1, param2, param3, _loc10_[_loc9_], _loc8_[_loc9_], param6);
        }
        _loc9_++;
      }
    }
    StoreIIFusionBG.lastIndexFusion = -1;
  }

  static getRemainIndexByEmpty(param1: number, param2: IStoreViewBG): string {
    param1 |= 0;
    var _loc5_: StoreCell = null;
    var _loc6_: number = 0;
    if (param1 >= 4) {
      return "1,2,3,4";
    }
    var _loc3_: string = "";
    var _loc4_: any[] = [];
    if ($is(param2, StoreIIFusionBG)) {
      _loc6_ = 1;
      while (_loc6_ < 5) {
        _loc5_ = ($as(param2, StoreIIFusionBG)).area[_loc6_];
        if (!_loc5_.info) {
          _loc4_.push(_loc5_.index);
        }
        _loc6_++;
      }
      switch (param1) {
        case 2:
          _loc3_ = _loc4_.concat(StoreIIFusionBG.findDiff(_loc4_)).slice(0, param1).join(",");
          break;
        case 3:
          _loc3_ = _loc4_.concat(StoreIIFusionBG.findDiff(_loc4_)).slice(0, param1).join(",");
      }
    }
    return _loc3_;
  }

  static findDiff(param1: any[]): any[] {
    var _loc4_: boolean = false;
    var _loc5_: number = 0;
    var _loc2_: any[] = [];
    var _loc3_: number = 1;
    while (_loc3_ < 5) {
      _loc4_ = false;
      _loc5_ = 0;
      while (_loc5_ < param1.length) {
        if (_loc3_ == int(param1[_loc5_])) {
          _loc4_ = true;
        }
        _loc5_++;
      }
      if (!_loc4_) {
        _loc2_.push(_loc3_);
      }
      _loc3_++;
    }
    return _loc2_;
  }

  static getAutoSplitSendParam(param1: string, param2: number): any[] {
    param2 |= 0;
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    var _loc7_: number = 0;
    var _loc3_: any[] = [];
    var _loc4_: any[] = param1.split(",");
    if (_loc4_ && param2 >= 1) {
      _loc5_ = param2 % _loc4_.length;
      _loc6_ = int(param2 / _loc4_.length);
      _loc7_ = 0;
      while (_loc7_ < _loc4_.length) {
        _loc3_.push(_loc6_ + StoreIIFusionBG.getRemainCellNumber(_loc5_--));
        _loc7_++;
      }
    }
    return _loc3_;
  }

  static getRemainCellNumber(param1: number): number {
    param1 |= 0;
    return param1 > 0 ? int(int(1)) : int(int(0));
  }

  static clearFusion(param1: IStoreViewBG, param2: any[] = null): void {
    var _loc3_: StoreCell = null;
    var _loc4_: number = 0;
    if (!param2) {
      _loc4_ = 1;
      while (_loc4_ < 5) {
        _loc3_ = ($as(param1, StoreIIFusionBG)).area[_loc4_];
        if (_loc3_.info) {
          SocketManager.Instance.out.sendMoveGoods(BagInfo.STOREBAG, _loc3_.index, _loc3_.itemBagType, -1);
        }
        _loc4_++;
      }
      return;
    }
    var _loc5_: number = 0;
    while (_loc5_ < param2.length) {
      _loc4_ = 1;
      while (_loc4_ < 5) {
        _loc3_ = ($as(param1, StoreIIFusionBG)).area[_loc4_];
        if (_loc3_.info && _loc3_.index == int(param2[_loc5_])) {
          SocketManager.Instance.out.sendMoveGoods(BagInfo.STOREBAG, _loc3_.index, _loc3_.itemBagType, -1);
          break;
        }
        _loc4_++;
      }
      _loc5_++;
    }
  }

  get isAutoSplit(): boolean {
    return this._isAutoSplit;
  }

  init(): void {
    var _loc1_: number = 0;
    _loc1_ = 0;
    var _loc2_: StoreCell = null;
    this._items = [];
    this.getCellsPoint();
    _loc1_ = 0;
    while (_loc1_ < 6) {
      if (_loc1_ == 0) {
        _loc2_ = new FusionItemCellII(_loc1_);
      }
      else if (_loc1_ == 5) {
        _loc2_ = new FusionItemCell(_loc1_);
        _loc2_.scaleX = _loc2_.scaleY = StoreIIFusionBG.ZOMM;
        (_loc2_ as FusionItemCell).mouseEvt = false;
        (_loc2_ as FusionItemCell).bgVisible = false;
      }
      else {
        _loc2_ = new FusionItemCell(_loc1_);
      }
      _loc2_.x = this._pointArray[_loc1_].x;
      _loc2_.y = this._pointArray[_loc1_].y;
      this.addChild(_loc2_);
      if (_loc1_ != 5) {
        _loc2_.addEventListener(Event.CHANGE, $m(this, "__itemInfoChange"));
      }
      this._items.push(_loc2_);
      _loc1_++;
    }
    this._accessoryFrameII = new AccessoryFrameII();
    this._area = new StoreDragInArea(this._items);
    this.addChildAt(this._area, 0);
    this._fusion_btn = ComponentFactory.Instance.creatComponentByStylename("store.FusionBtn");
    this.addChild(this._fusion_btn);
    this._fusionHelp = ComponentFactory.Instance.creatComponentByStylename("store.StrengthNodeBtn");
    this.addChild(this._fusionHelp);
    this.fusionShine = ComponentFactory.Instance.creatComponentByStylename("store.StrengthButtonShine");
    this.fusionShine.mouseChildren = this.fusionShine.mouseEnabled = false;
    this.addChild(this.fusionShine);
    this.fusionArr = ComponentFactory.Instance.creatComponentByStylename("store.ArrowHeadFusionTip");
    this.addChild(this.fusionArr);
    this.gold_txt = ComponentFactory.Instance.creatComponentByStylename("store.FusionneedMoneyTxt");
    this.addChild(this.gold_txt);
    this._goodName = ComponentFactory.Instance.creatComponentByStylename("store.PreviewNameTxt");
    this.addChild(this._goodName);
    this._goodRate = ComponentFactory.Instance.creatComponentByStylename("store.PreviewSuccessRateTxt");
    this.addChild(this._goodRate);
    this._autoCheck = ComponentFactory.Instance.creatComponentByStylename("store.AutoOpenButton");
    this.addChild(this._autoCheck);
    this._ckAutoSplit = ComponentFactory.Instance.creat("store.SellLeftAlerAutoSplitCk");
    this.addChild(this._ckAutoSplit);
    this._ckAutoSplit.selected = this._isAutoSplit;
    this.hideArr();
    this.hide();
  }

  initEvent(): void {
    this._fusion_btn.addEventListener(MouseEvent.CLICK, $m(this, "__fusionClick"));
    this._accessoryFrameII.addEventListener(StoreIIEvent.ITEM_CLICK, $m(this, "__accessoryItemClick"));
    this._fusionHelp.addEventListener(MouseEvent.CLICK, $m(this, "__openHelp"));
    this._autoCheck.addEventListener(Event.SELECT, $m(this, "__selectedChanged"));
    this._ckAutoSplit.addEventListener(Event.SELECT, $m(this, "__autoSplit"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.ITEM_FUSION_PREVIEW, $m(this, "__upPreview"));
    StrengthDataManager.instance.addEventListener(StrengthDataManager.FUSIONFINISH, $m(this, "__fusionFinish"));
  }

  removeEvents(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._items.length) {
      this._items[_loc1_].removeEventListener(Event.CHANGE, $m(this, "__itemInfoChange"));
      this._items[_loc1_].dispose();
      _loc1_++;
    }
    this._fusion_btn.removeEventListener(MouseEvent.CLICK, $m(this, "__fusionClick"));
    this._accessoryFrameII.removeEventListener(StoreIIEvent.ITEM_CLICK, $m(this, "__accessoryItemClick"));
    this._fusionHelp.removeEventListener(MouseEvent.CLICK, $m(this, "__openHelp"));
    this._autoCheck.removeEventListener(Event.SELECT, $m(this, "__selectedChanged"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.ITEM_FUSION_PREVIEW, $m(this, "__upPreview"));
    StrengthDataManager.instance.removeEventListener(StrengthDataManager.FUSIONFINISH, $m(this, "__fusionFinish"));
    if (this._ckAutoSplit) {
      this._ckAutoSplit.removeEventListener(Event.SELECT, $m(this, "__autoSplit"));
    }
  }

  userGuide(): void {
    if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.GUIDE_FUSION) && TaskManager.isAchieved(TaskManager.getQuestByID(350))) {
      NewHandQueue.Instance.push(new Step(Step.FUSION_ITEM_TIP, $m(this, "exeItemTip"), $m(this, "preItemTip"), $m(this, "finItemTip")));
    }
  }

  preItemTip(): void {
    NewHandContainer.Instance.showArrow(ArrowType.FUS_ITEM, 0, "trainer.fusItemArrowPos", "asset.trainer.txtFusItemTip", "trainer.fusItemTipPos");
  }

  exeItemTip(): boolean {
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    if (this.checkItemEmpty() >= 4) {
      _loc1_ = int(PlayerManager.Instance.Self.StoreBag.items.get(1).FusionType);
      _loc2_ = 2;
      while (_loc2_ <= 4) {
        if (_loc1_ != PlayerManager.Instance.Self.StoreBag.items.get(_loc2_).FusionType) {
          return false;
        }
        _loc2_++;
      }
      return true;
    }
    return false;
  }

  finItemTip(): void {
    this.disposeUserGuide();
  }

  disposeUserGuide(): void {
    NewHandContainer.Instance.clearArrowByID(ArrowType.FUS_ITEM);
    NewHandQueue.Instance.dispose();
  }

  getCellsPoint(): void {
    var _loc2_: Point = null;
    this._pointArray = [];
    var _loc1_: number = 0;
    while (_loc1_ < 6) {
      _loc2_ = ComponentFactory.Instance.creatCustomObject("store.Fusionpoint" + _loc1_);
      this._pointArray.push(_loc2_);
      _loc1_++;
    }
  }

  __buyBtnClickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    param1.stopImmediatePropagation();
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    var _loc2_: ShortcutBuyFrame = ComponentFactory.Instance.creatCustomObject("store.ShortcutBuyFrame");
    _loc2_.show(StoreIIFusionBG.ITEMS, true, LanguageMgr.GetTranslation("store.view.fusion.buyFormula"), 4);
  }

  /*public function dragDrop(param1:BagCell) : void
  {
  var _loc3_:StoreCell = null;
  var _loc4_:int = 0;
  if(param1 == null)
  {
  return;
  }
  if(this._accessoryFrameII.containsItem(param1.itemInfo))
  {
  return;
  }
  var _loc2_:InventoryItemInfo = param1.info as InventoryItemInfo;
  for each(_loc3_ in this._items)
  {
  if(_loc3_.info == _loc2_)
  {
  _loc3_.info = null;
  param1.locked = false;
  return;
  }
  }
  _loc4_ = 1;
  for(; _loc4_ < 5; _loc4_++)
  {
  _loc3_ = this._items[_loc4_];
  if(_loc3_ is FusionItemCell)
  {
  if(_loc2_.getRemainDate() > 0)
  {
  if(!(_loc2_.FusionType != 0 && _loc2_.FusionRate != 0))
  {
  MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.fusion.AccessoryItemCell.fusion"));
  }
  if(this._items[1].info != null && this._items[2].info != null && this._items[3].info != null && this._items[4].info != null)
  {
  this.__moveGoods(_loc2_,1);
  DragManager.acceptDrag(_loc3_,DragEffect.NONE);
  return;
  }
  if(_loc3_.info == null)
  {
  this.__moveGoods(_loc2_,_loc3_.index);
  DragManager.acceptDrag(_loc3_,DragEffect.NONE);
  return;
  }
  }
  MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.fusion.AccessoryDragInArea.overdue"));
  continue;
  continue;
  return;
  }
  }
  }*/
  dragDrop(param1: BagCell): void {
    var _loc2_: any = null;
    var _loc3_: number = 0;
    if (param1 == null) {
      return;
    }
    if (this._accessoryFrameII.containsItem(param1.itemInfo)) {
      return;
    }
    var _loc4_: InventoryItemInfo = $as(param1.info, InventoryItemInfo);
    for (_loc2_ of $each(this._items)) {
      if (_loc2_.info == _loc4_) {
        _loc2_.info = null;
        param1.locked = false;
        return;
      }
    }
    _loc3_ = 1;
    while (_loc3_ < 5) {
      _loc2_ = this._items[_loc3_];
      if ($is(_loc2_, FusionItemCell)) {
        if (_loc4_.getRemainDate() <= 0) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.fusion.AccessoryDragInArea.overdue"));
        }
        else {
          if (!(_loc4_.FusionType != 0 && _loc4_.FusionRate != 0)) {
            MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.fusion.AccessoryItemCell.fusion"));
            return;
          }
          if (this._items[1].info != null && this._items[2].info != null && this._items[3].info != null && this._items[4].info != null) {
            this.__moveGoods(_loc4_, 1);
            DragManager.acceptDrag(_loc2_, "none");
            return;
          }
          if (_loc2_.info == null) {
            this.__moveGoods(_loc4_, _loc2_.index);
            DragManager.acceptDrag(_loc2_, "none");
            return;
          }
        }
      }
      _loc3_++;
    }
  }

  __moveGoods(param1: InventoryItemInfo, param2: number): void {
    param2 |= 0;
    var _loc3_: FusionSelectNumAlertFrame = null;
    if (StrengthDataManager.instance.autoFusion) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.fusion.donMoveGoods"));
      return;
    }
    if (param1.Count > 1 && !this._isAutoSplit) {
      _loc3_ = ComponentFactory.Instance.creat("store.FusionSelectNumAlertFrame");
      _loc3_.goodsinfo = param1;
      _loc3_.index = param2;
      _loc3_.show(param1.Count);
      _loc3_.addEventListener(FusionSelectEvent.SELL, $m(this, "_alerSell"));
      _loc3_.addEventListener(FusionSelectEvent.NOTSELL, $m(this, "_alerNotSell"));
    }
    else if (param1.Count > 1 && this._isAutoSplit) {
      StoreIIFusionBG.autoSplitSend(param1.BagType, param1.Place, BagInfo.STOREBAG, StoreIIFusionBG.getRemainIndexByEmpty(param1.Count, this), param1.Count, true, this);
    }
    else {
      SocketManager.Instance.out.sendMoveGoods(param1.BagType, param1.Place, BagInfo.STOREBAG, param2, param1.Count, true);
    }
  }

  _alerSell(param1: FusionSelectEvent): void {
    var _loc2_: FusionSelectNumAlertFrame = $as(param1.currentTarget, FusionSelectNumAlertFrame);
    SocketManager.Instance.out.sendMoveGoods(param1.info.BagType, param1.info.Place, BagInfo.STOREBAG, param1.index, param1.sellCount, true);
    _loc2_.removeEventListener(FusionSelectEvent.SELL, $m(this, "_alerSell"));
    _loc2_.removeEventListener(FusionSelectEvent.NOTSELL, $m(this, "_alerNotSell"));
    _loc2_.dispose();
    if (_loc2_ && _loc2_.parent) {
      this.removeChild(_loc2_);
    }
    _loc2_ = null;
  }

  _alerNotSell(param1: FusionSelectEvent): void {
    var _loc2_: FusionSelectNumAlertFrame = $as(param1.currentTarget, FusionSelectNumAlertFrame);
    _loc2_.removeEventListener(FusionSelectEvent.SELL, $m(this, "_alerSell"));
    _loc2_.removeEventListener(FusionSelectEvent.NOTSELL, $m(this, "_alerNotSell"));
    _loc2_.dispose();
    if (_loc2_ && _loc2_.parent) {
      this.removeChild(_loc2_);
    }
    _loc2_ = null;
  }

  _showDontClickTip(): boolean {
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc1_: number = this.checkItemEmpty();
    if (_loc1_ == 0) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.showTips.fusion.noEquip"));
      return true;
    }
    if (_loc1_ < 4) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.showTips.fusion.notEnoughStone"));
      return true;
    }
    if (_loc1_ == 4) {
      _loc2_ = int(PlayerManager.Instance.Self.StoreBag.items.get(1).FusionType);
      _loc3_ = 5;
      _loc4_ = 2;
      while (_loc4_ < _loc3_) {
        if (_loc2_ != PlayerManager.Instance.Self.StoreBag.items.get(_loc4_).FusionType) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.showTips.fusion.notSameStone"));
          return true;
        }
        _loc4_++;
      }
    }
    return false;
  }

  showIt(): void {
    this.showArr();
  }

  get area(): any[] {
    return this._items;
  }

  refreshData(param1: Dictionary): void {
    var _loc2_: any = null;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    for (_loc2_ of $keys(param1)) {
      _loc3_ = int(_loc2_);
      if (_loc3_ < 5) {
        this._items[_loc3_].info = PlayerManager.Instance.Self.StoreBag.items.get(_loc3_);
      }
      else {
        this._accessoryFrameII.setItemInfo(_loc3_, PlayerManager.Instance.Self.StoreBag.items.get(_loc3_));
      }
    }
    if (this._items[1].info != null && this._items[2].info != null && this._items[3].info != null && this._items[4].info != null) {
      if (this._items[0].info != null) {
        SocketManager.Instance.out.sendMoveGoods(BagInfo.STOREBAG, (this._items[0] as FusionItemCellII).index, (this._items[0] as FusionItemCellII).itemBagType, -1);
      }
      this.__previewRequest();
      _loc4_ = int(PlayerManager.Instance.Self.StoreBag.items.get(1).FusionType);
      _loc5_ = 5;
      _loc6_ = 2;
      while (_loc6_ < _loc5_) {
        if (_loc4_ != PlayerManager.Instance.Self.StoreBag.items.get(_loc6_).FusionType) {
          this._clearPreview();
        }
        _loc6_++;
      }
    }
    else {
      this._clearPreview();
      this.autoFusion = false;
    }
  }

  __fusionFinish(param1: Event): void {
    if (this._items[1].info != null && this._items[2].info != null && this._items[3].info != null && this._items[4].info != null) {
      this.__checkAuto();
    }
    else {
      this._clearPreview();
      this.autoFusion = false;
    }
  }

  __checkAuto(): void {
    var auto: Function = null;
    if (this.autoFusion) {
      auto = (): void => {
        this.__fusionClick(null);
      };
      this._windowTime = setTimeout(auto, 1000);
    }
  }

  updateData(): void {
    var _loc1_: number = 0;
    while (_loc1_ < 5) {
      this._items[_loc1_].info = PlayerManager.Instance.Self.StoreBag.items.get(_loc1_);
      _loc1_++;
    }
    var _loc2_: number = 5;
    while (_loc2_ < 11) {
      this._accessoryFrameII.setItemInfo(_loc2_, PlayerManager.Instance.Self.StoreBag.items.get(_loc2_ + 5));
      _loc2_++;
    }
  }

  startShine(param1: number): void {
    param1 |= 0;
    this._items[param1].startShine();
  }

  stopShine(): void {
    var _loc1_: number = 0;
    while (_loc1_ < 5) {
      this._items[_loc1_].stopShine();
      _loc1_++;
    }
  }

  showArr(): void {
    if (this.autoFusion) {
      return;
    }
    this.fusionArr.visible = true;
    this.fusionShine.movie.play();
  }

  hideArr(): void {
    this.fusionArr.visible = false;
    this.fusionShine.movie.gotoAndStop(1);
  }

  show(): void {
    this.visible = true;
    this.updateData();
    if (WeakGuildManager.Instance.switchUserGuide) {
      this.userGuide();
    }
  }

  hide(): void {
    this.autoFusion = false;
    this.visible = false;
    this._accessoryFrameII.hide();
    this.disposeUserGuide();
  }

  __upPreview(evt: CrazyTankSocketEvent): void {
    var isBin: boolean = false;
    var info: PreviewInfoII = null;
    var info1: PreviewInfoII = null;
    this.hideArr();
    var count: number = evt.pkg.readInt();
    this._itemsPreview = new Array();
    for (var i: number = 0; i < count; i++) {
      info = new PreviewInfoII();
      info.data(evt.pkg.readInt(), evt.pkg.readInt());
      info.rate = evt.pkg.readInt();
      this._itemsPreview.push(info);
    }
    isBin = evt.pkg.readBoolean();
    for (var j: number = 0; j < this._itemsPreview.length; j++) {
      info1 = $as(this._itemsPreview[j], PreviewInfoII);
      info1.info.IsBinds = isBin;
    }
    this._showPreview();
    this.showArr();
  }

  _showPreview(): void {
    this._items[5].info = this._itemsPreview[0].info;
    this._goodName.text = String(this._itemsPreview[0].info.Name);
    this._goodRate.text = this._itemsPreview[0].rate <= 5 ? LanguageMgr.GetTranslation("store.fusion.preview.LowRate") : String(this._itemsPreview[0].rate) + "%";
  }

  _clearPreview(): void {
    this._items[5].info = null;
    this._goodName.text = "";
    this._goodRate.text = "0%";
  }

  __accessoryItemClick(param1: StoreIIEvent): void {
    this.gold_txt.text = String((this.checkItemEmpty() + this._accessoryFrameII.getCount()) * this._gold);
  }

  __itemInfoChange(param1: Event): void {
    var _loc2_: number = 0;
    _loc2_ = this.checkItemEmpty();
    this.gold_txt.text = String((_loc2_ + this._accessoryFrameII.getCount()) * this._gold);
    this._clearPreview();
    this.hideArr();
  }

  checkItemEmpty(): number {
    var _loc1_: number = 0;
    if (PlayerManager.Instance.Self.StoreBag.items.get(1) != null) {
      _loc1_++;
    }
    if (PlayerManager.Instance.Self.StoreBag.items.get(2) != null) {
      _loc1_++;
    }
    if (PlayerManager.Instance.Self.StoreBag.items.get(3) != null) {
      _loc1_++;
    }
    if (PlayerManager.Instance.Self.StoreBag.items.get(4) != null) {
      _loc1_++;
    }
    return _loc1_;
  }

  isAllBinds(): number {
    var _loc1_: number = 0;
    if (this._items[1].info != null && this._items[1].info.IsBinds) {
      _loc1_++;
    }
    if (this._items[2].info != null && this._items[2].info.IsBinds) {
      _loc1_++;
    }
    if (this._items[3].info != null && this._items[3].info.IsBinds) {
      _loc1_++;
    }
    if (this._items[4].info != null && this._items[4].info.IsBinds) {
      _loc1_++;
    }
    return _loc1_;
  }

  __fusionClick(param1: MouseEvent): void {
    var _loc2_: BaseAlerFrame = null;
    var _loc3_: BaseAlerFrame = null;
    var _loc4_: BaseAlerFrame = null;
    if (param1 != null) {
      param1.stopImmediatePropagation();
    }
    SoundManager.instance.play("008");
    if (this._showDontClickTip()) {
      return;
    }
    if (PlayerManager.Instance.Self.Gold < (this._accessoryFrameII.getCount() + 4) * this._gold) {
      this.autoFusion = false;
      _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("tank.room.RoomIIView2.notenoughmoney.title"), LanguageMgr.GetTranslation("tank.view.GoldInadequate"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
      _loc2_.moveEnable = false;
      _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "_responseV"));
      return;
    }
    if (this.isAllBinds() != 0 && this.isAllBinds() != 4) {
      _loc3_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("store.view.fusion.StoreIIFusionBG.use"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, true, true, LayerManager.ALPHA_BLOCKGOUND);
      _loc3_.addEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
      return;
    }
    if (this._accessoryFrameII.isBinds && this.isAllBinds() != 4) {
      _loc4_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("store.view.fusion.StoreIIFusionBG.use"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, true, true, LayerManager.ALPHA_BLOCKGOUND);
      _loc4_.addEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
      return;
    }
    this.sendFusionRequest();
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
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = (param1.currentTarget as BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      this.sendFusionRequest();
    }
    ObjectUtils.disposeObject(param1.target);
  }

  testingSXJ(): boolean {
    var _loc1_: boolean = false;
    var _loc2_: number = 0;
    while (_loc2_ < this._items.length) {
      if (EquipType.isRongLing(this._items[_loc2_].info)) {
        _loc1_ = true;
        break;
      }
      _loc2_++;
    }
    return _loc1_;
  }

  sendFusionRequest(): void {
    SocketManager.Instance.out.sendItemFusion(1);
    if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.GUIDE_FUSION)) {
      SocketManager.Instance.out.syncWeakStep(Step.GUIDE_FUSION);
    }
    if (this.autoSelect) {
      this.autoFusion = true;
      this._fusion_btn.enable = false;
      this.hideArr();
    }
  }

  __previewRequest(): void {
    SocketManager.Instance.out.sendItemFusion(0);
  }

  __selectedChanged(param1: Event): void {
    SoundManager.instance.play("008");
    this.autoSelect = this._autoCheck.selected;
    if (this.autoSelect == false) {
      this.autoFusion = false;
    }
  }

  __autoSplit(param1: Event): void {
    SoundManager.instance.play("008");
    this._isAutoSplit = this._ckAutoSplit.selected;
    StoreIIFusionBG.lastIndexFusion = -1;
  }

  set autoSelect(param1: boolean) {
    this._autoSelect = param1;
  }

  get autoSelect(): boolean {
    return this._autoSelect;
  }

  set autoFusion(param1: boolean) {
    this._autoFusion = param1;
    StrengthDataManager.instance.autoFusion = this._autoFusion;
    if (!this._autoFusion) {
      this._fusion_btn.enable = true;
      clearTimeout(this._windowTime);
      if (this._items[5].info != null) {
        this.showArr();
      }
    }
  }

  get autoFusion(): boolean {
    return this._autoFusion;
  }

  __openHelp(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    param1.stopImmediatePropagation();
    var _loc2_: HelpPrompt = ComponentFactory.Instance.creat("store.fushionHelp");
    var _loc3_: HelpFrame = ComponentFactory.Instance.creat("store.helpFrame");
    _loc3_.setView(_loc2_);
    _loc3_.titleText = LanguageMgr.GetTranslation("store.view.fusion.StoreIIFusionBG.say");
    LayerManager.Instance.addToLayer(_loc3_, LayerManager.STAGE_DYANMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  dispose(): void {
    StoreIIFusionBG.lastIndexFusion = -1;
    this.removeEvents();
    this.disposeUserGuide();
    clearTimeout(this._windowTime);
    if (this._area) {
      ObjectUtils.disposeObject(this._area);
    }
    this._area = null;
    if (this._accessoryFrameII) {
      ObjectUtils.disposeObject(this._accessoryFrameII);
    }
    this._accessoryFrameII = null;
    if (this._fusion_btn) {
      ObjectUtils.disposeObject(this._fusion_btn);
    }
    this._fusion_btn = null;
    if (this._fusionHelp) {
      ObjectUtils.disposeObject(this._fusionHelp);
    }
    this._fusionHelp = null;
    if (this.fusionShine) {
      ObjectUtils.disposeObject(this.fusionShine);
    }
    this.fusionShine = null;
    if (this.fusionArr) {
      ObjectUtils.disposeObject(this.fusionArr);
    }
    this.fusionArr = null;
    if (this.gold_txt) {
      ObjectUtils.disposeObject(this.gold_txt);
    }
    this.gold_txt = null;
    if (this._goodName) {
      ObjectUtils.disposeObject(this._goodName);
    }
    this._goodName = null;
    if (this._goodRate) {
      ObjectUtils.disposeObject(this._goodRate);
    }
    this._goodRate = null;
    if (this._autoCheck) {
      ObjectUtils.disposeObject(this._autoCheck);
    }
    this._autoCheck = null;
    if (this._ckAutoSplit) {
      ObjectUtils.disposeObject(this._ckAutoSplit);
      this._ckAutoSplit = null;
    }
    this._pointArray = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(StoreIIFusionBG, "store.view.fusion.StoreIIFusionBG", {
  implements: [IStoreViewBG],
  fields(this: StoreIIFusionBG) {
    this._area ??= null;
    this._items ??= null;
    this._accessoryFrameII ??= null;
    this._fusion_btn ??= null;
    this._fusionHelp ??= null;
    this.fusionShine ??= null;
    this.fusionArr ??= null;
    this.gold_txt ??= null;
    this._goodName ??= null;
    this._goodRate ??= null;
    this._autoFusion ??= false;
    this._autoSelect ??= false;
    this._autoCheck ??= null;
    this._pointArray ??= null;
    this._gold = 400;
    this._maxCell = 0;
    this._resulteFusion = false;
    this._ckAutoSplit ??= null;
    this._isAutoSplit = false;
    this._windowTime ??= 0;
    this._itemsPreview ??= null;
  },
  describe: "a:isAutoSplit:Boolean:readonly;a:area:Array:readonly;a:autoSelect:Boolean:readwrite;a:autoFusion:Boolean:readwrite",
});
