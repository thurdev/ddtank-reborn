// Gerado de `store/view/exalt/StoreExaltBG.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $is, $keys, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { IStoreViewBG } from "../../IStoreViewBG";
import { StoreDragInArea } from "../../StoreDragInArea";
import { Timer } from "@ddt/flash/utils/Timer";
import { WishBeadBagListView } from "../../forge/wishBead/WishBeadBagListView";
import { BagInfo } from "../../../ddt/data/BagInfo";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { UICreatShortcut } from "../../../com/pickgliss/ui/UICreatShortcut";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { ExaltManager } from "./ExaltManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { StoneType } from "../../../ddt/data/StoneType";
import { StrengthStone } from "../strength/StrengthStone";
import { ExaltItemCell } from "./ExaltItemCell";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { StrengthDataManager } from "../../StrengthDataManager";
import { StoreIIEvent } from "../../events/StoreIIEvent";
import { CellEvent } from "../../../ddt/events/CellEvent";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { BagEvent } from "../../../ddt/events/BagEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { BagCell } from "../../../bagAndInfo/cell/BagCell";
import { BaglockedManager } from "../../../baglocked/BaglockedManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { TweenMax } from "../../../com/greensock/TweenMax";
import { setTimeout, getTimer } from "@ddt/flash/utils/functions";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";
import { StoreEquipExperience } from "../../data/StoreEquipExperience";
import { EquipType } from "../../../ddt/data/EquipType";
import { StoneCell } from "../../StoneCell";
import type { SimpleBitmapButton } from "../../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { StoreExaltProgressBar } from "./StoreExaltProgressBar";
import type { Image } from "../../../com/pickgliss/ui/image/Image";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { Point } from "@ddt/flash/geom/Point";
import type { QuickBuyFrame } from "../../../ddt/command/QuickBuyFrame";
import type { SelectedCheckButton } from "../../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { ExaltSelectNumAlertFrame } from "./ExaltSelectNumAlertFrame";
import type { StoreCell } from "../../StoreCell";
import type { HelpFrame } from "../../HelpFrame";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";

export class StoreExaltBG extends Sprite {
  declare _buyBtn: SimpleBitmapButton;
  declare _exaltBtn: BaseButton;
  declare _progressBar: StoreExaltProgressBar;
  declare _equipmentCellBg: Image;
  declare _goodCellBg: Bitmap;
  declare _equipmentCellText: FilterFrameText;
  declare _rockText: FilterFrameText;
  declare _pointArray: Point[];
  declare _area: StoreDragInArea;
  declare _items: any[];
  declare _quick: QuickBuyFrame;
  declare _continuous: SelectedCheckButton;
  declare _timer: Timer;
  declare _helpBtn: BaseButton;
  declare _movieI: MovieClip;
  declare _movieII: MovieClip;
  declare _luckyText: FilterFrameText;
  declare _bagList: WishBeadBagListView;
  declare _proBagList: WishBeadBagListView;
  declare _equipBagInfo: BagInfo;
  declare _bg: Bitmap;
  declare _lastExaltTime: number;
  declare _aler: ExaltSelectNumAlertFrame;

  static readonly INTERVAL: number = 1400;

  constructor() {
    super();
    $init(this);
    this.init();
    this.initEvent();
  }

  init(): void {
    var _loc1_: number = 0;
    var _loc2_: StoreCell = null;
    _loc1_ = 0;
    _loc2_ = null;
    this._bg = ComponentFactory.Instance.creatBitmap("asset.wishBead.leftViewBg");
    this._buyBtn = UICreatShortcut.creatAndAdd("ddt.store.view.exalt.buyBtn", this);
    this._exaltBtn = UICreatShortcut.creatAndAdd("ddt.store.view.exalt.exaltBtn", this);
    this._progressBar = UICreatShortcut.creatAndAdd("store.view.exalt.storeExaltProgressBar", this);
    this._progressBar.progress(0, 0);
    this._helpBtn = UICreatShortcut.creatAndAdd("ddtstore.HelpButton", this);
    this._continuous = UICreatShortcut.creatAndAdd("ddt.store.view.exalt.SelectedCheckButton", this);
    this._continuous.selected = false;
    this._bagList = new WishBeadBagListView(BagInfo.EQUIPBAG, 7, 21);
    PositionUtils.setPos(this._bagList, "wishBeadMainView.bagListPos");
    this.refreshBagList();
    this._proBagList = new WishBeadBagListView(BagInfo.PROPBAG, 7, 21);
    PositionUtils.setPos(this._proBagList, "wishBeadMainView.proBagListPos");
    this._proBagList.setData(ExaltManager.instance.getWishBeadItemData());
    this._equipmentCellBg = UICreatShortcut.creatAndAdd("ddtstore.StoreIIStrengthBG.stoneCellBg", this);
    PositionUtils.setPos(this._equipmentCellBg, "ddtstore.StoreIIStrengthBG.EquipmentCellBgPos");
    this._equipmentCellText = UICreatShortcut.creatTextAndAdd("ddtstore.StoreIIStrengthBG.StrengthenEquipmentCellText", LanguageMgr.GetTranslation("store.Strength.StrengthenCurrentEquipmentCellText"), this);
    PositionUtils.setPos(this._equipmentCellText, "ddtstore.StoreIIStrengthBG.StrengthenEquipmentCellTextPos");
    this._goodCellBg = UICreatShortcut.creatAndAdd("asset.ddtstore.GoodPanel", this);
    PositionUtils.setPos(this._goodCellBg, "ddtstore.StoreIIStrengthBG.StrengthCellBg1Point");
    this._rockText = UICreatShortcut.creatTextAndAdd("ddtstore.StoreIIStrengthBG.GoodCellText", LanguageMgr.GetTranslation("store.Strength.GoodPanelText.StoreExaltRock"), this);
    PositionUtils.setPos(this._rockText, "ddtstore.StoreIIStrengthBG.StrengthStoneText1Point");
    this.getCellsPoint();
    this._items = new Array();
    this._area = new StoreDragInArea(this._items);
    this.addChildAt(this._area, 0);
    _loc1_ = 0;
    while (_loc1_ < this._pointArray.length) {
      switch (_loc1_) {
        case 0:
          _loc2_ = new StrengthStone([StoneType.EXALT, StoneType.EXALT_1], _loc1_);
          break;
        case 1:
          _loc2_ = new ExaltItemCell(_loc1_);
          break;
      }
      _loc2_.addEventListener(Event.CHANGE, $m(this, "__itemInfoChange"));
      this._items[_loc1_] = _loc2_;
      _loc2_.x = this._pointArray[_loc1_].x;
      _loc2_.y = this._pointArray[_loc1_].y;
      this.addChild(_loc2_);
      _loc1_++;
    }
  }

  refreshBagList(): void {
    this._equipBagInfo = ExaltManager.instance.getCanWishBeadData();
    this._bagList.setData(this._equipBagInfo);
  }

  initEvent(): void {
    this._exaltBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onExaltClick"));
    this._buyBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onBuyClick"));
    this._continuous.addEventListener(MouseEvent.CLICK, $m(this, "__continuousClick"));
    this._helpBtn.addEventListener(MouseEvent.CLICK, $m(this, "__helpClick"));
    StrengthDataManager.instance.addEventListener(StoreIIEvent.EXALT_FINISH, $m(this, "__exaltFinish"));
    StrengthDataManager.instance.addEventListener(StoreIIEvent.EXALT_FAIL, $m(this, "__exaltFail"));
    this._bagList.addEventListener(CellEvent.ITEM_CLICK, $m(this, "cellClickHandler"), false, 0, true);
    this._bagList.addEventListener(CellEvent.DOUBLE_CLICK, $m(this, "__cellDoubleClick"), false, 0, true);
    PlayerManager.Instance.Self.StoreBag.addEventListener(BagEvent.UPDATE_Exalt, $m(this, "__updateStoreBag"));
  }

  __updateStoreBag(param1: BagEvent): void {
    this.refreshData(param1.changedSlots);
  }

  cellClickHandler(param1: CellEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: BagCell = $as(param1.data, BagCell);
    _loc2_.dragStart();
  }

  __cellDoubleClick(param1: CellEvent): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    var _loc2_: string = "";
    if (param1.target == this._proBagList) {
      _loc2_ = ExaltManager.ITEM_MOVE;
    }
    else {
      _loc2_ = ExaltManager.EQUIP_MOVE;
    }
  }

  removeEvent(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._items.length) {
      this._items[_loc1_].removeEventListener(Event.CHANGE, $m(this, "__itemInfoChange"));
      this._items[_loc1_].dispose();
      _loc1_++;
    }
    this._exaltBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onExaltClick"));
    this._buyBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onBuyClick"));
    this._continuous.removeEventListener(MouseEvent.CLICK, $m(this, "__continuousClick"));
    this._helpBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__helpClick"));
    StrengthDataManager.instance.removeEventListener(StoreIIEvent.EXALT_FINISH, $m(this, "__exaltFinish"));
    StrengthDataManager.instance.removeEventListener(StoreIIEvent.EXALT_FAIL, $m(this, "__exaltFail"));
    PlayerManager.Instance.Self.StoreBag.removeEventListener(BagEvent.UPDATE_Exalt, $m(this, "__updateStoreBag"));
  }

  __exaltFinish(param1: StoreIIEvent): void {
    this.showSuccessMovie();
  }

  __exaltFail(param1: StoreIIEvent): void {
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    ObjectUtils.disposeObject(this._luckyText);
    this._luckyText = null;
    this._luckyText = ComponentFactory.Instance.creatComponentByStylename("ddt.store.view.exalt.luckyText");
    this._luckyText.text = LanguageMgr.GetTranslation("store.view.exalt.luckyTips", int(param1.data));
    var _loc2_: number = int(this._luckyText.width);
    _loc3_ = int(this._luckyText.height);
    _loc4_ = int(this._luckyText.y);
    this._luckyText.width /= 2;
    this._luckyText.height /= 2;
    this._luckyText.alpha = 0.5;
    TweenMax.fromTo(this._luckyText, 2, { "y": _loc4_ - 30, "alpha": 1, "width": _loc2_, "height": _loc3_ }, { "y": _loc4_ - 60, "alpha": 0, "width": 0, "height": 0, "onComplete": $m(this, "onComplete") });
    this.addChild(this._luckyText);
    SoundManager.instance.play("171");
    if (this._continuous.selected) {
      setTimeout($m(this, "sendExalt"), 1000);
    }
  }

  onComplete(): void {
    ObjectUtils.disposeObject(this._luckyText);
    this._luckyText = null;
  }

  __helpClick(param1: MouseEvent): void {
    SoundManager.instance.playButtonSound();
    var _loc2_: MovieClip = ComponentFactory.Instance.creatCustomObject("store.view.exalt.HelpBG");
    var _loc3_: HelpFrame = ComponentFactory.Instance.creat("ddtstore.HelpFrame");
    _loc3_.height = 482;
    _loc3_.setView(_loc2_);
    _loc3_.titleText = LanguageMgr.GetTranslation("store.StoreExaltBG.say");
    _loc3_.setButtonPos(165, 439);
    _loc3_.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEvent"));
    LayerManager.Instance.addToLayer(_loc3_, LayerManager.GAME_TOP_LAYER, true, LayerManager.BLCAK_BLOCKGOUND, true);
  }

  __frameEvent(param1: FrameEvent): void {
    SoundManager.instance.playButtonSound();
    var _loc2_: Disposeable = $as(param1.target, Disposeable);
    _loc2_.dispose();
    _loc2_ = null;
  }

  __continuousClick(param1: MouseEvent): void {
    SoundManager.instance.playButtonSound();
    if (!this._continuous.selected) {
      this.disposeTimer();
    }
  }

  disposeTimer(): void {
    if (this._timer) {
      this._timer.stop();
      this._timer.removeEventListener(TimerEvent.TIMER, $m(this, "__onRepeatCount"));
      this._timer = null;
      this._exaltBtn.enable = true;
    }
  }

  __onRepeatCount(param1: TimerEvent): void {
    if (this._items) {
      if (this.isExalt() && this.equipisAdapt(this._items[1].info)) {
        this.sendExalt();
      }
      else {
        this.disposeTimer();
      }
    }
  }

  __onBuyClick(param1: MouseEvent): void {
    SoundManager.instance.playButtonSound();
    this.buyRock();
  }

  __onExaltClick(param1: MouseEvent): void {
    SoundManager.instance.playButtonSound();
    var _loc2_: number = getTimer();
    if (_loc2_ - this._lastExaltTime > StoreExaltBG.INTERVAL) {
      this._lastExaltTime = _loc2_;
      this.sendExalt();
    }
    else {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.storeIIStrength.startStrengthClickTimerMsg"));
    }
  }

  sendContinuousExalt(): void {
    if (this.isExalt()) {
      if (this._continuous.selected) {
        this._timer = new Timer(StoreExaltBG.INTERVAL);
        this._timer.addEventListener(TimerEvent.TIMER, $m(this, "__onRepeatCount"));
        this._timer.start();
        this._exaltBtn.enable = false;
      }
      else {
        this.disposeTimer();
      }
    }
  }

  sendExalt(): void {
    if (this.isExalt()) {
      SocketManager.Instance.out.sendItemExalt();
      this.showExaltMovie();
    }
  }

  isExalt(): boolean {
    if (this._items == null) {
      return false;
    }
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return false;
    }
    if (this._items == null) {
      return false;
    }
    if ((this._items[0] as StrengthStone).itemInfo == null || (this._items[1] as ExaltItemCell).itemInfo == null) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.exalt.warning"));
      return false;
    }
    if (this._items[1].info && this._items[1].info.StrengthenLevel >= 15) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.exalt.warningI"));
      return false;
    }
    if (int(this._items[0].info.Property3) != 0) {
      if (this._items[1].info.StrengthenLevel - 11 == int(this._items[0].info.Property3)) {
        return true;
      }
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.exalt.warningII"));
      return false;
    }
    return true;
  }

  getCellsPoint(): void {
    this._pointArray = [];
    var _loc1_: Point = ComponentFactory.Instance.creatCustomObject("store.view.exalt.StoreExaltBG.point0");
    this._pointArray.push(_loc1_);
    var _loc2_: Point = ComponentFactory.Instance.creatCustomObject("store.view.exalt.StoreExaltBG.point1");
    this._pointArray.push(_loc2_);
  }

  __itemInfoChange(param1: Event): void {
    var _loc3_: ExaltItemCell = null;
    var _loc4_: InventoryItemInfo = null;
    var _loc2_: number = 0;
    if ($is(param1.currentTarget, ExaltItemCell)) {
      _loc3_ = $as(param1.currentTarget, ExaltItemCell);
      _loc4_ = $as(_loc3_.info, InventoryItemInfo);
      if (_loc4_) {
        if ((this._items[1] as ExaltItemCell).actionState) {
          (this._items[1] as ExaltItemCell).actionState = false;
        }
        _loc2_ = int(StoreEquipExperience.expericence[_loc4_.StrengthenLevel + 1]);
        if (_loc2_ == 0) {
          this._progressBar.progress(0, 0);
        }
        else {
          this._progressBar.progress(_loc4_.StrengthenExp, _loc2_);
        }
      }
      else {
        this._progressBar.progress(0, 0);
      }
      this.dispatchEvent(new Event(Event.CHANGE));
    }
  }

  showSuccessMovie(): void {
    if (this._movieI) {
      this._movieI.stop();
    }
    ObjectUtils.disposeObject(this._movieI);
    this._movieI = null;
    this._movieI = UICreatShortcut.creatAndAdd("asset.ddtstore.exalt.movieI", this);
    this._movieI.gotoAndPlay(1);
    this._movieI.addFrameScript(this._movieI.totalFrames - 1, $m(this, "disposeSuccessMovie"));
  }

  showExaltMovie(): void {
    if (this._movieII) {
      this._movieII.stop();
    }
    else {
      this._movieII = UICreatShortcut.creatAndAdd("asset.ddtstore.exalt.movieII", this);
    }
    this._movieII.gotoAndPlay(1);
    this._movieII.addFrameScript(this._movieII.totalFrames - 1, $m(this, "disposeExaltMovie"));
  }

  disposeExaltMovie(): void {
    if (this._movieII) {
      this._movieII.stop();
    }
    ObjectUtils.disposeObject(this._movieII);
    this._movieII = null;
  }

  disposeSuccessMovie(): void {
    if (this._movieI) {
      this._movieI.stop();
    }
    ObjectUtils.disposeObject(this._movieI);
    this._movieI = null;
  }

  buyRock(): void {
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    this._quick = ComponentFactory.Instance.creatCustomObject("core.QuickFrame");
    this._quick.setTitleText(LanguageMgr.GetTranslation("tank.view.store.matte.goldQuickBuy"));
    this._quick.itemID = EquipType.EXALT_ROCK;
    LayerManager.Instance.addToLayer(this._quick, LayerManager.GAME_TOP_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  dragDrop(param1: BagCell): void {
    var _loc3_: StoreCell = null;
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
          if (($as(_loc3_, StoneCell)).types.indexOf(_loc2_.Property1) > -1 && _loc2_.CategoryID == 11) {
            if (this.isAdaptToStone(_loc2_)) {
              if (_loc2_.Count == 1) {
                SocketManager.Instance.out.sendMoveGoods(_loc2_.BagType, _loc2_.Place, BagInfo.STOREBAG, _loc3_.index, 1, true);
              }
              else {
                this.showNumAlert(_loc2_, _loc3_.index);
              }
              return;
            }
            MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.strength.typeUnpare"));
          }
        }
        else if ($is(_loc3_, ExaltItemCell)) {
          if (_loc2_.getRemainDate() <= 0) {
            MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.fusion.AccessoryDragInArea.overdue"));
          }
          else if (param1.info.CanStrengthen && this.equipisAdapt(_loc2_)) {
            SocketManager.Instance.out.sendMoveGoods(_loc2_.BagType, _loc2_.Place, BagInfo.STOREBAG, _loc3_.index, 1);
            (this._items[1] as ExaltItemCell).actionState = true;
            return;
          }
        }
      }
    }
    if (EquipType.isExaltStone(_loc2_)) {
      for (_loc3_ of $each(this._items)) {
        if ($is(_loc3_, StoneCell) && ($as(_loc3_, StoneCell)).types.indexOf(_loc2_.Property1) > -1 && _loc2_.CategoryID == 11) {
          if (this.isAdaptToStone(_loc2_)) {
            if (_loc2_.Count == 1) {
              SocketManager.Instance.out.sendMoveGoods(_loc2_.BagType, _loc2_.Place, BagInfo.STOREBAG, _loc3_.index, 1, true);
            }
            else {
              this.showNumAlert(_loc2_, _loc3_.index);
            }
            return;
          }
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.strength.typeUnpare"));
        }
      }
    }
  }

  showNumAlert(param1: InventoryItemInfo, param2: number): void {
    param2 |= 0;
    this._aler = ComponentFactory.Instance.creat("store.view.exalt.exaltSelectNumAlertFrame");
    this._aler.addExeFunction($m(this, "sellFunction"), $m(this, "notSellFunction"));
    this._aler.goodsinfo = param1;
    this._aler.index = param2;
    this._aler.show(param1.Count);
  }

  sellFunction(param1: number, param2: InventoryItemInfo, param3: number): void {
    param1 |= 0; param3 |= 0;
    SocketManager.Instance.out.sendMoveGoods(param2.BagType, param2.Place, BagInfo.STOREBAG, param3, param1, true);
    if (this._aler) {
      this._aler.dispose();
    }
    if (this._aler && this._aler.parent) {
      this.removeChild(this._aler);
    }
    this._aler = null;
  }

  notSellFunction(): void {
    if (this._aler) {
      this._aler.dispose();
    }
    if (this._aler && this._aler.parent) {
      this.removeChild(this._aler);
    }
    this._aler = null;
  }

  isAdaptToStone(param1: InventoryItemInfo): boolean {
    if (this._items[0].info != null && this._items[0].info.Property1 != param1.Property1) {
      return false;
    }
    return true;
  }

  equipisAdapt(param1: InventoryItemInfo): boolean {
    if (param1.StrengthenLevel >= 15) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.exalt.warningI"));
      return false;
    }
    return true;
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
    if (PlayerManager.Instance.Self.StoreBag.items.get(0) && this.isAdaptToStone(PlayerManager.Instance.Self.StoreBag.items.get(0))) {
      this._items[0].info = PlayerManager.Instance.Self.StoreBag.items.get(0);
    }
    else {
      this._items[0].info = null;
    }
    if (PlayerManager.Instance.Self.StoreBag.items.get(1) && EquipType.isStrengthStone(PlayerManager.Instance.Self.StoreBag.items.get(1))) {
      this._items[1].info = PlayerManager.Instance.Self.StoreBag.items.get(1);
    }
    else {
      this._items[1].info = null;
    }
  }

  hide(): void {
    this.visible = false;
    this._items[0].info = null;
    this._items[1].info = null;
    this.disposeTimer();
  }

  show(): void {
    this.visible = true;
  }

  dispose(): void {
    this.disposeTimer();
    this.removeEvent();
    ObjectUtils.disposeObject(this._buyBtn);
    this._buyBtn = null;
    ObjectUtils.disposeObject(this._exaltBtn);
    this._exaltBtn = null;
    ObjectUtils.disposeObject(this._progressBar);
    this._progressBar = null;
    ObjectUtils.disposeObject(this._equipmentCellBg);
    this._equipmentCellBg = null;
    ObjectUtils.disposeObject(this._goodCellBg);
    this._goodCellBg = null;
    ObjectUtils.disposeObject(this._equipmentCellText);
    this._equipmentCellText = null;
    ObjectUtils.disposeObject(this._rockText);
    this._rockText = null;
    ObjectUtils.disposeObject(this._area);
    this._area = null;
    ObjectUtils.disposeObject(this._quick);
    this._quick = null;
    ObjectUtils.disposeObject(this._continuous);
    this._continuous = null;
    this._items = null;
  }

}
$class(StoreExaltBG, "store.view.exalt.StoreExaltBG", {
  implements: [IStoreViewBG],
  fields(this: StoreExaltBG) {
    this._buyBtn ??= null;
    this._exaltBtn ??= null;
    this._progressBar ??= null;
    this._equipmentCellBg ??= null;
    this._goodCellBg ??= null;
    this._equipmentCellText ??= null;
    this._rockText ??= null;
    this._pointArray ??= null;
    this._area ??= null;
    this._items ??= null;
    this._quick ??= null;
    this._continuous ??= null;
    this._timer ??= null;
    this._helpBtn ??= null;
    this._movieI ??= null;
    this._movieII ??= null;
    this._luckyText ??= null;
    this._bagList ??= null;
    this._proBagList ??= null;
    this._equipBagInfo ??= null;
    this._bg ??= null;
    this._lastExaltTime = 0;
    this._aler ??= null;
  },
});
