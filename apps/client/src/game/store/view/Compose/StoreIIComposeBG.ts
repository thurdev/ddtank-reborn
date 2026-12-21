// Gerado de `store/view/Compose/StoreIIComposeBG.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $is, $keys, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { IStoreViewBG } from "../../IStoreViewBG";
import { StoreDragInArea } from "../../StoreDragInArea";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { EquipType } from "../../../ddt/data/EquipType";
import { StoneType } from "../../../ddt/data/StoneType";
import { ComposeStoneCell } from "./ComposeStoneCell";
import { ComposeItemCell } from "./ComposeItemCell";
import { Event } from "@ddt/flash/events/Event";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";
import { StoneCell } from "../../StoneCell";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { BagInfo } from "../../../ddt/data/BagInfo";
import { DragManager } from "../../../ddt/manager/DragManager";
import { DragEffect } from "../../../bagAndInfo/cell/DragEffect";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ConsortiaRateManager } from "../ConsortiaRateManager";
import { Step } from "../../../trainer/data/Step";
import { TaskManager } from "../../../ddt/manager/TaskManager";
import { NewHandQueue } from "../../../trainer/controller/NewHandQueue";
import { NewHandContainer } from "../../../trainer/view/NewHandContainer";
import { ArrowType } from "../../../trainer/data/ArrowType";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { BaglockedManager } from "../../../baglocked/BaglockedManager";
import { ShopManager } from "../../../ddt/manager/ShopManager";
import { LeavePageManager } from "../../../ddt/manager/LeavePageManager";
import { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertManager } from "../../../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { WeakGuildManager } from "../../../trainer/controller/WeakGuildManager";
import type { MutipleImage } from "../../../com/pickgliss/ui/image/MutipleImage";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { MovieImage } from "../../../com/pickgliss/ui/image/MovieImage";
import type { BuyItemButton } from "../../../ddt/view/common/BuyItemButton";
import type { Point } from "@ddt/flash/geom/Point";
import type { ShowSuccessRate } from "../../ShowSuccessRate";
import type { MySmithLevel } from "../strength/MySmithLevel";
import type { StoreCell } from "../../StoreCell";
import type { BagCell } from "../../../bagAndInfo/cell/BagCell";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";
import type { ShortcutBuyFrame } from "../shortcutBuy/ShortcutBuyFrame";
import type { QuickBuyFrame } from "../../../ddt/command/QuickBuyFrame";
import type { HelpPrompt } from "../../HelpPrompt";
import type { HelpFrame } from "../../HelpFrame";

export class StoreIIComposeBG extends Sprite {
  declare _area: StoreDragInArea;
  declare _items: any[];
  declare _bg: MutipleImage;
  declare _compose_btn: BaseButton;
  declare _composeHelp: BaseButton;
  declare _cpsShine: MovieImage;
  declare cpsArr: MutipleImage;
  declare _cBuyluckyBtn: BuyItemButton;
  declare _buyStoneBtn: BaseButton;
  declare _pointArray: Point[];
  declare _showSuccessRate: ShowSuccessRate;
  declare _consortiaSmith: MySmithLevel;
  declare composeRate: any[];

  static readonly ITEMS: any[] = [11004, 11008, 11012, 11016];
  static readonly COMPOSE_TOP: number = 50;

  constructor() {
    super();
    $init(this);
    this.init();
    this.initEvent();
  }

  init(): void {
    var _loc1_: number = 0;
    var _loc6_: StoreCell = null;
    _loc1_ = 0;
    _loc6_ = null;
    this._items = new Array();
    this._bg = ComponentFactory.Instance.creatComponentByStylename("store.ComposeBG");
    this.addChild(this._bg);
    this._compose_btn = ComponentFactory.Instance.creatComponentByStylename("store.ComposeBtn");
    this.addChild(this._compose_btn);
    this._composeHelp = ComponentFactory.Instance.creatComponentByStylename("store.StrengthNodeBtn");
    this.addChild(this._composeHelp);
    this.cpsArr = ComponentFactory.Instance.creatComponentByStylename("store.ArrowHeadComposeTip");
    this.addChild(this.cpsArr);
    this._cpsShine = ComponentFactory.Instance.creatComponentByStylename("store.StrengthButtonShine");
    this._cpsShine.mouseEnabled = false;
    this._cpsShine.mouseChildren = false;
    this.addChild(this._cpsShine);
    this._cBuyluckyBtn = ComponentFactory.Instance.creatComponentByStylename("store.BuyLuckyComposeBtn");
    this._cBuyluckyBtn.setup(EquipType.LUCKY, 2, true);
    this.addChild(this._cBuyluckyBtn);
    this._buyStoneBtn = ComponentFactory.Instance.creatComponentByStylename("store.BuyComposeStoneBtn");
    this.addChild(this._buyStoneBtn);
    this._consortiaSmith = ComponentFactory.Instance.creatCustomObject("store.MySmithLevel");
    this.addChild(this._consortiaSmith);
    this.getCellsPoint();
    _loc1_ = 0;
    while (_loc1_ < 3) {
      if (_loc1_ == 0) {
        _loc6_ = new ComposeStoneCell([StoneType.LUCKY], _loc1_);
      }
      else if (_loc1_ == 1) {
        _loc6_ = new ComposeItemCell(_loc1_);
      }
      else if (_loc1_ == 2) {
        _loc6_ = new ComposeStoneCell([StoneType.COMPOSE], _loc1_);
      }
      _loc6_.x = this._pointArray[_loc1_].x;
      _loc6_.y = this._pointArray[_loc1_].y;
      _loc6_.addEventListener(Event.CHANGE, $m(this, "__itemInfoChange"));
      this.addChild(_loc6_);
      this._items.push(_loc6_);
      _loc1_++;
    }
    this._area = new StoreDragInArea(this._items);
    this.addChildAt(this._area, 0);
    this.hide();
    this.hideArr();
    this._showSuccessRate = ComponentFactory.Instance.creatCustomObject("store.ShowSuccessRate");
    var _loc2_: string = LanguageMgr.GetTranslation("store.StoreIIComposeBG.ComposeStonStrip");
    var _loc3_: string = LanguageMgr.GetTranslation("store.StoreIIComposeBG.LuckSignStrip");
    var _loc4_: string = LanguageMgr.GetTranslation("store.StoreIIComposeBG.ConsortiaAddStrip");
    var _loc5_: string = LanguageMgr.GetTranslation("store.StoreIIComposeBG.noVIPAllNumStrip");
    if (PlayerManager.Instance.Self.ConsortiaID == 0) {
      _loc4_ = LanguageMgr.GetTranslation("tank.view.store.consortiaRateI");
    }
    this._showSuccessRate.showAllTips(_loc2_, _loc3_, _loc4_, _loc5_);
    this.addChild(this._showSuccessRate);
  }

  getCellsPoint(): void {
    var _loc2_: Point = null;
    this._pointArray = [];
    var _loc1_: number = 0;
    while (_loc1_ < 3) {
      _loc2_ = ComponentFactory.Instance.creatCustomObject("store.Composepoint" + _loc1_);
      this._pointArray.push(_loc2_);
      _loc1_++;
    }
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
          if (_loc3_.info == null) {
            if (($as(_loc3_, StoneCell)).types.indexOf(_loc2_.Property1) > -1 && _loc2_.CategoryID == 11) {
              SocketManager.Instance.out.sendMoveGoods(_loc2_.BagType, _loc2_.Place, BagInfo.STOREBAG, _loc3_.index, _loc2_.Count, true);
              DragManager.acceptDrag(_loc3_, DragEffect.NONE);
              return;
            }
          }
        }
        else if ($is(_loc3_, ComposeItemCell)) {
          if (_loc2_.getRemainDate() <= 0) {
            MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.fusion.AccessoryDragInArea.overdue"));
          }
          else {
            if (_loc2_.AgilityCompose == StoreIIComposeBG.COMPOSE_TOP && _loc2_.DefendCompose == StoreIIComposeBG.COMPOSE_TOP && _loc2_.AttackCompose == StoreIIComposeBG.COMPOSE_TOP && _loc2_.LuckCompose == StoreIIComposeBG.COMPOSE_TOP) {
              MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.ComposeItemCell.up"));
              return;
            }
            if (param1.info.CanCompose) {
              SocketManager.Instance.out.sendMoveGoods(_loc2_.BagType, _loc2_.Place, BagInfo.STOREBAG, _loc3_.index, _loc2_.Count, true);
              DragManager.acceptDrag(_loc3_, DragEffect.NONE);
              return;
            }
          }
        }
      }
    }
    if (EquipType.isComposeStone(_loc2_) || _loc2_.CategoryID == 11 && _loc2_.Property1 == StoneType.SOULSYMBOL || _loc2_.CategoryID == 11 && _loc2_.Property1 == StoneType.LUCKY) {
      for (_loc3_ of $each(this._items)) {
        if ($is(_loc3_, StoneCell) && ($as(_loc3_, StoneCell)).types.indexOf(_loc2_.Property1) > -1 && _loc2_.CategoryID == 11) {
          SocketManager.Instance.out.sendMoveGoods(_loc2_.BagType, _loc2_.Place, BagInfo.STOREBAG, _loc3_.index, _loc2_.Count, true);
          DragManager.acceptDrag(_loc3_, DragEffect.NONE);
          return;
        }
      }
    }
  }

  startShine(param1: number): void {
    param1 |= 0;
    if (param1 != 3) {
      this._items[param1].startShine();
    }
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
    while (_loc1_ < 3) {
      this._items[_loc1_].info = PlayerManager.Instance.Self.StoreBag.items.get(_loc1_);
      _loc1_++;
    }
  }

  stopShine(): void {
    var _loc1_: number = 0;
    while (_loc1_ < 3) {
      this._items[_loc1_].stopShine();
      _loc1_++;
    }
  }

  initEvent(): void {
    this._compose_btn.addEventListener(MouseEvent.CLICK, $m(this, "__composeClick"));
    this._composeHelp.addEventListener(MouseEvent.CLICK, $m(this, "__openHelp"));
    this._buyStoneBtn.addEventListener(MouseEvent.CLICK, $m(this, "__buyStone"));
    ConsortiaRateManager.instance.addEventListener(ConsortiaRateManager.CHANGE_CONSORTIA, $m(this, "_consortiaLoadComplete"));
  }

  userGuide(): void {
    if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.GUIDE_COMPOSE) && TaskManager.isAchieved(TaskManager.getQuestByID(346))) {
      NewHandQueue.Instance.push(new Step(Step.COMPOSE_WEAPON_TIP, $m(this, "exeWeaponTip"), $m(this, "preWeaponTip"), $m(this, "finWeaponTip")));
      NewHandQueue.Instance.push(new Step(Step.COMPOSE_STONE_TIP, $m(this, "exeStoneTip"), $m(this, "preStoneTip"), $m(this, "finStoneTip")));
    }
  }

  preWeaponTip(): void {
    NewHandContainer.Instance.showArrow(ArrowType.COM_WEAPON, 0, "trainer.comWeaponArrowPos", "asset.trainer.txtWeaponTip", "trainer.comWeaponTipPos");
  }

  exeWeaponTip(): boolean {
    return this._items[1].info;
  }

  finWeaponTip(): void {
    NewHandContainer.Instance.clearArrowByID(ArrowType.COM_WEAPON);
  }

  preStoneTip(): void {
    NewHandContainer.Instance.showArrow(ArrowType.COM_WEAPON, 45, "trainer.comStoneArrowPos", "asset.trainer.txtComStoneTip", "trainer.comStoneTipPos");
  }

  exeStoneTip(): boolean {
    return this._items[2].info;
  }

  finStoneTip(): void {
    this.disposeUserGuide();
  }

  disposeUserGuide(): void {
    NewHandContainer.Instance.clearArrowByID(ArrowType.COM_WEAPON);
    NewHandQueue.Instance.dispose();
  }

  __buyStone(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    param1.stopImmediatePropagation();
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    if (ShopManager.Instance.getMoneyShopItemByTemplateID(StoreIIComposeBG.ITEMS[0]).getItemPrice(1).moneyValue > PlayerManager.Instance.Self.Money) {
      LeavePageManager.showFillFrame();
      return;
    }
    var _loc2_: ShortcutBuyFrame = ComponentFactory.Instance.creatCustomObject("store.ShortcutBuyFrame");
    _loc2_.show(StoreIIComposeBG.ITEMS, false, LanguageMgr.GetTranslation("store.view.Compose.buyCompose"), 2);
  }

  showArr(): void {
    this.cpsArr.visible = true;
    this._cpsShine.movie.play();
  }

  hideArr(): void {
    this.cpsArr.visible = false;
    this._cpsShine.movie.gotoAndStop(1);
  }

  get area(): any[] {
    return this._items;
  }

  __composeClick(param1: MouseEvent): void {
    var _loc2_: BaseAlerFrame = null;
    param1.stopImmediatePropagation();
    SoundManager.instance.play("008");
    if (this._showDontClickTip()) {
      return;
    }
    if (this.checkTipBindType()) {
      _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("store.StoreIIComposeBG.use"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, true, true, LayerManager.ALPHA_BLOCKGOUND);
      _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "_responseI"));
    }
    else {
      this.hideArr();
      this.sendSocket();
    }
  }

  _responseV(param1: FrameEvent): void {
    var _loc2_: QuickBuyFrame = null;
    SoundManager.instance.play("008");
    ($as(param1.currentTarget, BaseAlerFrame)).removeEventListener(FrameEvent.RESPONSE, $m(this, "_responseV"));
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      _loc2_ = ComponentFactory.Instance.creatCustomObject("core.QuickFrame");
      _loc2_.setTitleText(LanguageMgr.GetTranslation("tank.view.store.matte.goldQuickBuy"));
      _loc2_.itemID = EquipType.GOLD_BOX;
      LayerManager.Instance.addToLayer(_loc2_, LayerManager.GAME_TOP_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    }
    ObjectUtils.disposeObject(param1.currentTarget);
  }

  _responseI(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = (param1.currentTarget as BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "_responseI"));
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      this.sendSocket();
    }
    ObjectUtils.disposeObject(param1.target);
  }

  sendSocket(): void {
    var _loc1_: boolean = false;
    if (PlayerManager.Instance.Self.ConsortiaID != 0 && ConsortiaRateManager.instance.rate > 0) {
      _loc1_ = true;
    }
    SocketManager.Instance.out.sendItemCompose(_loc1_);
    if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.GUIDE_COMPOSE)) {
      SocketManager.Instance.out.syncWeakStep(Step.GUIDE_COMPOSE);
    }
  }

  checkTipBindType(): boolean {
    if (this._items[1].itemInfo && this._items[1].itemInfo.IsBinds) {
      return false;
    }
    if (this._items[0].itemInfo && this._items[0].itemInfo.IsBinds) {
      return true;
    }
    if (this._items[2].itemInfo && this._items[2].itemInfo.IsBinds) {
      return true;
    }
    return false;
  }

  __itemInfoChange(param1: Event): void {
    if (this.getCountRate() > 0) {}
    this.getCountRateI();
    if (this._items[1].info == null || this._items[2].info == null) {
      this.hideArr();
    }
    else {
      this.showArr();
    }
  }

  _showDontClickTip(): boolean {
    if (this._items[1].info == null && this._items[2].info == null) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.showTips.compose.dontCompose"));
      return true;
    }
    if (this._items[1].info == null) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.showTips.compose.dontComposeI"));
      return true;
    }
    if (this._items[2].info == null) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.showTips.compose.dontComposeII"));
      return true;
    }
    return false;
  }

  getCountRate(): number {
    var _loc1_: number = 0;
    if (this._items[1] == null || this._items[1].info == null) {
      return _loc1_;
    }
    if (this._items[2] != null && this._items[2].info != null) {
      _loc1_ = this.composeRate[this._items[2].info.Quality - 1] * 100;
    }
    if (_loc1_ > 0 && this._items[0] != null && this._items[0].info != null) {
      _loc1_ = (1 + this._items[0].info.Property2 / 100) * _loc1_;
    }
    _loc1_ *= 1 + 0.1 * ConsortiaRateManager.instance.rate;
    _loc1_ = Math.floor(_loc1_ * 10) / 10;
    return Number(_loc1_ > 100 ? Number(Number(100)) : Number(Number(_loc1_)));
  }

  getCountRateI(): void {
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    if (this._items[1] == null || this._items[1].info == null) {
      this._showSuccessRate.showAllNum(_loc1_, _loc2_, _loc3_, _loc4_);
      return;
    }
    if (this._items[2] != null && this._items[2].info != null) {
      _loc1_ = this.composeRate[this._items[2].info.Quality - 1] * 100;
    }
    if (_loc1_ > 0 && this._items[0] != null && this._items[0].info != null) {
      _loc2_ = this._items[0].info.Property2 / 100 * _loc1_;
    }
    _loc3_ = _loc1_ * (0.1 * ConsortiaRateManager.instance.rate);
    _loc4_ = _loc1_ + _loc2_ + _loc3_;
    _loc1_ = Math.floor(_loc1_ * 10) / 10;
    _loc2_ = Math.floor(_loc2_ * 10) / 10;
    _loc3_ = Math.floor(_loc3_ * 10) / 10;
    _loc4_ = Math.floor(_loc4_ * 10) / 10;
    _loc1_ = _loc1_ > 100 ? Number(Number(100)) : Number(Number(_loc1_));
    _loc2_ = _loc2_ > 100 ? Number(Number(100)) : Number(Number(_loc2_));
    _loc3_ = _loc3_ > 100 ? Number(Number(100)) : Number(Number(_loc3_));
    _loc4_ = _loc4_ > 100 ? Number(Number(100)) : Number(Number(_loc4_));
    this._showSuccessRate.showAllNum(_loc1_, _loc2_, _loc3_, _loc4_);
  }

  consortiaRate(): void {
    ConsortiaRateManager.instance.reset();
  }

  _consortiaLoadComplete(param1: Event): void {
    this.__itemInfoChange(null);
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

  __openHelp(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    param1.stopImmediatePropagation();
    var _loc2_: HelpPrompt = ComponentFactory.Instance.creat("store.composeHelp");
    var _loc3_: HelpFrame = ComponentFactory.Instance.creat("store.helpFrame");
    _loc3_.setView(_loc2_);
    _loc3_.titleText = LanguageMgr.GetTranslation("store.StoreIIComposeBG.say");
    LayerManager.Instance.addToLayer(_loc3_, LayerManager.STAGE_DYANMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  dispose(): void {
    this.disposeUserGuide();
    var _loc1_: number = 0;
    while (_loc1_ < this._items.length) {
      this._items[_loc1_].removeEventListener(Event.CHANGE, $m(this, "__itemInfoChange"));
      this._items[_loc1_].dispose();
      this._items[_loc1_] = null;
      _loc1_++;
    }
    this._items = null;
    this._compose_btn.removeEventListener(MouseEvent.CLICK, $m(this, "__composeClick"));
    this._composeHelp.removeEventListener(MouseEvent.CLICK, $m(this, "__openHelp"));
    ConsortiaRateManager.instance.removeEventListener(ConsortiaRateManager.CHANGE_CONSORTIA, $m(this, "_consortiaLoadComplete"));
    if (this._area) {
      this._area.dispose();
    }
    this._area = null;
    this._pointArray = null;
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._compose_btn) {
      ObjectUtils.disposeObject(this._compose_btn);
    }
    this._compose_btn = null;
    if (this._composeHelp) {
      ObjectUtils.disposeObject(this._composeHelp);
    }
    this._composeHelp = null;
    if (this._cpsShine) {
      ObjectUtils.disposeObject(this._cpsShine);
    }
    this._cpsShine = null;
    if (this.cpsArr) {
      ObjectUtils.disposeObject(this.cpsArr);
    }
    this.cpsArr = null;
    if (this._cBuyluckyBtn) {
      ObjectUtils.disposeObject(this._cBuyluckyBtn);
    }
    this._cBuyluckyBtn = null;
    if (this._buyStoneBtn) {
      ObjectUtils.disposeObject(this._buyStoneBtn);
    }
    this._buyStoneBtn = null;
    if (this._consortiaSmith) {
      ObjectUtils.disposeObject(this._consortiaSmith);
    }
    this._consortiaSmith = null;
    if (this._consortiaSmith) {
      ObjectUtils.disposeObject(this._consortiaSmith);
    }
    this._consortiaSmith = null;
    if (this._showSuccessRate) {
      ObjectUtils.disposeObject(this._showSuccessRate);
    }
    this._showSuccessRate = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(StoreIIComposeBG, "store.view.Compose.StoreIIComposeBG", {
  implements: [IStoreViewBG],
  fields(this: StoreIIComposeBG) {
    this._area ??= null;
    this._items ??= null;
    this._bg ??= null;
    this._compose_btn ??= null;
    this._composeHelp ??= null;
    this._cpsShine ??= null;
    this.cpsArr ??= null;
    this._cBuyluckyBtn ??= null;
    this._buyStoneBtn ??= null;
    this._pointArray ??= null;
    this._showSuccessRate ??= null;
    this._consortiaSmith ??= null;
    this.composeRate ??= null;
    this.composeRate = [0.8, 0.5, 0.3, 0.1, 0.05];
  },
  describe: "v:composeRate:Array;a:area:Array:readonly",
});
