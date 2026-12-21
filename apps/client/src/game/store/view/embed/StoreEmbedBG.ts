// Gerado de `store/view/embed/StoreEmbedBG.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $is, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { IStoreViewBG } from "../../IStoreViewBG";
import { StoreDragInArea } from "../../StoreDragInArea";
import { EmbedStoneCell } from "./EmbedStoneCell";
import { EmbedItemCell } from "./EmbedItemCell";
import { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { EmbedEvent } from "../../events/EmbedEvent";
import { EmbedBackoutEvent } from "../../events/EmbedBackoutEvent";
import { Event } from "@ddt/flash/events/Event";
import { StoreEmbedEvent } from "../../../ddt/events/StoreEmbedEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { BagInfo } from "../../../ddt/data/BagInfo";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { DragManager } from "../../../ddt/manager/DragManager";
import { DragEffect } from "../../../bagAndInfo/cell/DragEffect";
import { StoreIIEvent } from "../../events/StoreIIEvent";
import { ItemManager } from "../../../ddt/manager/ItemManager";
import { StoreModel } from "../../data/StoreModel";
import { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertManager } from "../../../com/pickgliss/ui/AlertManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { EquipType } from "../../../ddt/data/EquipType";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { StoneCell } from "../../StoneCell";
import { EmbedAlertFrame } from "./EmbedAlertFrame";
import { ShortcutBuyEvent } from "../../../ddt/events/ShortcutBuyEvent";
import { BagStore } from "../../../ddt/bagStore/BagStore";
import { LeavePageManager } from "../../../ddt/manager/LeavePageManager";
import type { QuickBuyFrame } from "../../../ddt/command/QuickBuyFrame";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { MultipleButton } from "./MultipleButton";
import type { ScaleFrameImage } from "../../../com/pickgliss/ui/image/ScaleFrameImage";
import type { EmbedBackoutButton } from "./EmbedBackoutButton";
import type { MutipleImage } from "../../../com/pickgliss/ui/image/MutipleImage";
import type { Point } from "@ddt/flash/geom/Point";
import type { HoleExpBar } from "./HoleExpBar";
import type { DictionaryData } from "../../../road7th/data/DictionaryData";
import type { BagCell } from "../../../bagAndInfo/cell/BagCell";
import type { StoreCell } from "../../StoreCell";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";
import type { HelpPrompt } from "../../HelpPrompt";
import type { HelpFrame } from "../../HelpFrame";

export class StoreEmbedBG extends Sprite {
  declare _items: any[];
  declare _area: StoreDragInArea;
  declare _stoneCells: EmbedStoneCell[];
  declare _embedItemCell: EmbedItemCell;
  declare _quick: QuickBuyFrame;
  declare _embedBackoutDownItem: BaseButton;
  declare _openFiveHoleBtn: MultipleButton;
  declare _openSixHoleBtn: MultipleButton;
  declare _embedStoneCell: EmbedStoneCell;
  declare _embedBackoutMouseIcon: ScaleFrameImage;
  declare _help: BaseButton;
  declare _embedBackoutBtn: EmbedBackoutButton;
  declare _bg: MutipleImage;
  declare _currentHolePlace: number;
  declare _templateID: number;
  declare _pointArray: Point[];
  declare _drill: InventoryItemInfo;
  declare _hole5ExpBar: HoleExpBar;
  declare _hole6ExpBar: HoleExpBar;
  declare _stoneInfo: InventoryItemInfo;
  declare _openHoleNumber: number;
  declare _drillPlace: number;
  declare _itemPlace: number;
  declare _drillID: number;
  declare _isEmbedBreak: boolean;

  static readonly EMBED_MONEY: number = 2000;
  static readonly EMBED_BACKOUT_MONEY: number = 500;
  static readonly FIVE: number = 5;
  static readonly SIX: number = 6;
  static readonly NEED_GOLD: number = 2000;

  constructor() {
    super();
    $init(this);
    this.init();
    this.initEvents();
  }

  holeLvUp(param1: number): void {
    param1 |= 0;
    this._stoneCells[param1].holeLvUp();
  }

  init(): void {
    var _loc1_: number = 0;
    var _loc2_: EmbedStoneCell = null;
    _loc1_ = 0;
    _loc2_ = null;
    this._bg = ComponentFactory.Instance.creatComponentByStylename("store.EmbedBG");
    this.addChild(this._bg);
    this._help = ComponentFactory.Instance.creatComponentByStylename("store.StrengthNodeBtn");
    this.addChild(this._help);
    this._embedBackoutBtn = ComponentFactory.Instance.creatCustomObject("store.EmbedBackoutButton");
    this.addChild(this._embedBackoutBtn);
    this._embedBackoutDownItem = ComponentFactory.Instance.creatComponentByStylename("store.EmbedBackoutDownBtn");
    this._openFiveHoleBtn = ComponentFactory.Instance.creatComponentByStylename("store.EmbedOpenHoleFive");
    this._openSixHoleBtn = ComponentFactory.Instance.creatComponentByStylename("store.EmbedOpenHoleSix");
    this._openFiveHoleBtn.transparentEnable = this._openSixHoleBtn.transparentEnable = true;
    this._openFiveHoleBtn.visible = this._openSixHoleBtn.visible = false;
    this.addChild(this._openFiveHoleBtn);
    this.addChild(this._openSixHoleBtn);
    this._hole5ExpBar = ComponentFactory.Instance.creatCustomObject("store.embed.Hole5ExpBar");
    this.addChild(this._hole5ExpBar);
    this._hole6ExpBar = ComponentFactory.Instance.creatCustomObject("store.embed.Hole6ExpBar");
    this.addChild(this._hole6ExpBar);
    this._items = [];
    this._stoneCells = [];
    this.getCellsPoint();
    this._embedItemCell = new EmbedItemCell(0);
    this._embedItemCell.x = this._pointArray[0].x;
    this._embedItemCell.y = this._pointArray[0].y;
    this.addChild(this._embedItemCell);
    this._items.push(this._embedItemCell);
    this._area = new StoreDragInArea(this._items);
    this.addChildAt(this._area, 0);
    _loc1_ = 1;
    while (_loc1_ < 7) {
      _loc2_ = ComponentFactory.Instance.creatCustomObject("store.EmbedStoneCell", [_loc1_, -1]);
      _loc2_.x = this._pointArray[_loc1_].x;
      _loc2_.y = this._pointArray[_loc1_].y;
      this.addChild(_loc2_);
      _loc2_.mouseChildren = false;
      _loc2_.addEventListener(EmbedEvent.EMBED, $m(this, "__embed"));
      _loc2_.addEventListener(EmbedBackoutEvent.EMBED_BACKOUT, $m(this, "__EmbedBackout"));
      _loc2_.addEventListener(EmbedBackoutEvent.EMBED_BACKOUT_DOWNITEM_OVER, $m(this, "__EmbedBackoutDownItemOver"));
      _loc2_.addEventListener(EmbedBackoutEvent.EMBED_BACKOUT_DOWNITEM_OUT, $m(this, "__EmbedBackoutDownItemOut"));
      _loc2_.addEventListener(EmbedBackoutEvent.EMBED_BACKOUT_DOWNITEM_DOWN, $m(this, "__EmbedBackoutDownItemDown"));
      this._stoneCells.push(_loc2_);
      _loc1_++;
    }
    this.hide();
  }

  initEvents(): void {
    this._embedItemCell.addEventListener(Event.CHANGE, $m(this, "__itemInfoChange"));
    this._embedItemCell.addEventListener(StoreEmbedEvent.ItemChang, $m(this, "__itemChange"));
    this._help.addEventListener(MouseEvent.CLICK, $m(this, "__openHelp"));
    this._embedBackoutBtn.addEventListener(MouseEvent.CLICK, $m(this, "__embedBackoutBtnClick"));
    this._openFiveHoleBtn.addEventListener(MouseEvent.CLICK, $m(this, "_openFiveHoleClick"));
    this._openSixHoleBtn.addEventListener(MouseEvent.CLICK, $m(this, "_openSixHoleClick"));
  }

  __itemChange(param1: StoreEmbedEvent): void {
    if (this._stoneCells[StoreEmbedBG.FIVE - 1].hasDrill()) {
      SocketManager.Instance.out.sendMoveGoods(BagInfo.STOREBAG, EmbedStoneCell.FivePlaceInStoreBag, BagInfo.PROPBAG, -1, this._stoneCells[StoreEmbedBG.FIVE - 1].itemInfo.Count, true);
    }
    if (this._stoneCells[StoreEmbedBG.SIX - 1].hasDrill()) {
      SocketManager.Instance.out.sendMoveGoods(BagInfo.STOREBAG, EmbedStoneCell.SixPlaceInStoreBag, BagInfo.PROPBAG, -1, this._stoneCells[StoreEmbedBG.SIX - 1].itemInfo.Count, true);
    }
  }

  getCellsPoint(): void {
    var _loc2_: Point = null;
    this._pointArray = [];
    var _loc1_: number = 0;
    while (_loc1_ < 7) {
      _loc2_ = ComponentFactory.Instance.creatCustomObject("store.Embedpoint" + _loc1_);
      this._pointArray.push(_loc2_);
      _loc1_++;
    }
  }

  __embedBackoutBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    param1.stopImmediatePropagation();
    this._embedBackoutBtn.mouseEnabled = false;
    this._embedBackoutBtn.isAction = true;
    this._embedBackoutMouseIcon = ComponentFactory.Instance.creatComponentByStylename("store.embedBackoutMouseIcon");
    this._embedBackoutMouseIcon.setFrame(1);
    DragManager.startDrag(this._embedBackoutBtn, this._embedBackoutBtn, this._embedBackoutMouseIcon, param1.stageX, param1.stageY, DragEffect.MOVE, false, true);
  }

  __itemInfoChange(param1: Event): void {
    var _loc2_: number = 0;
    while (_loc2_ < this._stoneCells.length) {
      this._stoneCells[_loc2_].close();
      this._openSixHoleBtn.visible = false;
      this._openFiveHoleBtn.visible = false;
      _loc2_++;
    }
    if (this._embedItemCell.info != null) {
      this.initHoleType();
      this.updateHoles();
      this.dispatchEvent(new StoreIIEvent(StoreIIEvent.EMBED_INFORCHANGE));
    }
  }

  initHoleType(): void {
    var _loc1_: InventoryItemInfo = this._embedItemCell.itemInfo;
    var _loc2_: any[] = _loc1_.Hole.split("|");
    var _loc3_: number = 0;
    while (_loc3_ < this._stoneCells.length) {
      this._stoneCells[_loc3_].StoneType = int(_loc2_[_loc3_].split(",")[1]);
      _loc3_++;
    }
  }

  updateHoles(): void {
    var _loc1_: InventoryItemInfo = this._embedItemCell.itemInfo;
    var _loc2_: any[] = _loc1_.Hole.split("|");
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_.length) {
      if ((_loc1_.StrengthenLevel >= int(String(_loc2_[_loc3_]).split(",")[0]) || _loc1_["Hole" + (_loc3_ + 1)] >= 0) && _loc3_ < 4) {
        this._stoneCells[_loc3_].open();
        this._stoneCells[_loc3_].tipDerial = true;
        if (_loc1_["Hole" + (_loc3_ + 1)] != 0) {
          this._stoneCells[_loc3_].info = ItemManager.Instance.getTemplateById(_loc1_["Hole" + (_loc3_ + 1)]);
          this._stoneCells[_loc3_].tipDerial = false;
        }
      }
      else {
        this._stoneCells[_loc3_].close();
        this._stoneCells[_loc3_].tipDerial = false;
      }
      _loc3_++;
    }
    this.updateOpenFiveSixHole(_loc1_);
  }

  updateOpenFiveSixHole(param1: InventoryItemInfo): void {
    param1 = this._embedItemCell.itemInfo;
    var _loc2_: any[] = param1.Hole.split("|");
    if (param1.Hole5Level > 0 || param1.Hole5 > 0) {
      this._stoneCells[StoreEmbedBG.FIVE - 1].open();
      this._stoneCells[StoreEmbedBG.FIVE - 1].info = ItemManager.Instance.getTemplateById(param1.Hole5);
    }
    if (param1.Hole6Level > 0 || param1.Hole6 > 0) {
      this._stoneCells[StoreEmbedBG.SIX - 1].open();
      this._stoneCells[StoreEmbedBG.SIX - 1].info = ItemManager.Instance.getTemplateById(param1.Hole6);
    }
    this._hole5ExpBar.visible = this._openFiveHoleBtn.visible = param1.Hole5Level < StoreModel.getHoleMaxOpLv() && this._embedItemCell.info != null;
    this._hole6ExpBar.visible = this._openSixHoleBtn.visible = param1.Hole6Level < StoreModel.getHoleMaxOpLv() && this._embedItemCell.info != null;
  }

  confirmIsBindWhenOpenHole(): void {
    var _loc1_: BaseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.bagII.BagIIView.BindsInfo"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, true, true, LayerManager.ALPHA_BLOCKGOUND);
    _loc1_.addEventListener(FrameEvent.RESPONSE, $m(this, "__confireIsBindWhenOpenHoleResponse"));
  }

  __confireIsBindWhenOpenHoleResponse(param1: FrameEvent): void {
    var _loc2_: BaseAlerFrame = $as(param1.currentTarget, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__confireIsBindWhenOpenHoleResponse"));
    _loc2_.dispose();
    switch (param1.responseCode) {
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        break;
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        this.sendOpenHole(this._itemPlace, this._openHoleNumber, this._drill.TemplateID);
    }
  }

  getDrillByLevel(param1: number): InventoryItemInfo {
    param1 |= 0;
    var _loc3_: InventoryItemInfo = null;
    var _loc2_: DictionaryData = PlayerManager.Instance.Self.PropBag.items;
    for (_loc3_ of $each(_loc2_)) {
      if (EquipType.isDrill(_loc3_) && _loc3_.Level == param1 + 1) {
        return _loc3_;
      }
    }
    return null;
  }

  _openFiveHoleClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: InventoryItemInfo = (this._embedItemCell.info as InventoryItemInfo);
    if (_loc2_.Hole5Level >= StoreModel.getHoleMaxOpLv()) {
      return;
    }
    this._drill = this.getDrillByLevel((PlayerManager.Instance.Self.StoreBag.items.get(0) as InventoryItemInfo).Hole5Level);
    if (this._drill == null) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.Embed.OpenHole.NoDrill", (PlayerManager.Instance.Self.StoreBag.items.get(0) as InventoryItemInfo).Hole5Level + 1));
    }
    else {
      this._openHoleNumber = StoreEmbedBG.FIVE;
      if (!_loc2_.IsBinds && this._drill.IsBinds) {
        this.confirmIsBindWhenOpenHole();
      }
      else {
        this.sendOpenHole(this._itemPlace, this._openHoleNumber, this._drill.TemplateID);
      }
    }
  }

  _openSixHoleClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: InventoryItemInfo = (this._embedItemCell.info as InventoryItemInfo);
    if (_loc2_.Hole6Level >= StoreModel.getHoleMaxOpLv()) {
      return;
    }
    this._drill = this.getDrillByLevel((PlayerManager.Instance.Self.StoreBag.items.get(0) as InventoryItemInfo).Hole6Level);
    if (this._drill == null) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.Embed.OpenHole.NoDrill", (PlayerManager.Instance.Self.StoreBag.items.get(0) as InventoryItemInfo).Hole6Level + 1));
    }
    else {
      this._openHoleNumber = StoreEmbedBG.SIX;
      if (!_loc2_.IsBinds && this._drill.IsBinds) {
        this.confirmIsBindWhenOpenHole();
      }
      else {
        this.sendOpenHole(this._itemPlace, this._openHoleNumber, this._drill.TemplateID);
      }
    }
  }

  openHoleSucces(param1: number, param2: number, param3: number): void {
    param1 |= 0; param2 |= 0; param3 |= 0;
    SocketManager.Instance.out.sendMoveGoods(BagInfo.STOREBAG, param1, param2, -1, param3, true);
  }

  _showAlert(): void {
    var _loc1_: BaseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("store.StoreIIComposeBG.use"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, true, true, LayerManager.ALPHA_BLOCKGOUND);
    _loc1_.addEventListener(FrameEvent.RESPONSE, $m(this, "_responseVI"));
  }

  sendOpenHole(param1: number, param2: number, param3: number): void {
    param1 |= 0; param2 |= 0; param3 |= 0;
    SocketManager.Instance.out.sendItemOpenFiveSixHole(param1, param2, param3);
    this._drill = null;
  }

  getOpenHoleStone(): InventoryItemInfo {
    var _loc1_: InventoryItemInfo = PlayerManager.Instance.Self.PropBag.findFistItemByTemplateId(EquipType.SKY_OPENHOLE_STONE);
    var _loc2_: InventoryItemInfo = PlayerManager.Instance.Self.PropBag.findFistItemByTemplateId(EquipType.GND_OPENHOLE_STONE);
    return _loc1_ != null ? _loc1_ : _loc2_;
  }

  _responseVI(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    ($as(param1.currentTarget, BaseAlerFrame)).removeEventListener(FrameEvent.RESPONSE, $m(this, "_responseVI"));
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {}
    ObjectUtils.disposeObject(param1.currentTarget);
  }

  dragDrop(param1: BagCell): void {
    var _loc3_: StoreCell = null;
    var _loc4_: number = 0;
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
              SocketManager.Instance.out.sendMoveGoods(_loc2_.BagType, _loc2_.Place, BagInfo.STOREBAG, _loc3_.index, 1);
              DragManager.acceptDrag(_loc3_, DragEffect.NONE);
              return;
            }
          }
        }
        else if ($is(_loc3_, EmbedItemCell)) {
          _loc4_ = 1;
          while (_loc4_ < 7) {
            if (_loc2_.CategoryID == EquipType.HEAD || _loc2_.CategoryID == EquipType.CLOTH || _loc2_.CategoryID == EquipType.ARM) {
              this.__itemChange(null);
              SocketManager.Instance.out.sendMoveGoods(_loc2_.BagType, _loc2_.Place, BagInfo.STOREBAG, _loc3_.index, 1);
              DragManager.acceptDrag(_loc3_, DragEffect.NONE);
              return;
            }
            _loc4_++;
          }
          continue;
        }
      }
    }
  }

  __embed(param1: EmbedEvent): void {
    var _loc2_: BaseAlerFrame = null;
    param1.stopImmediatePropagation();
    this._currentHolePlace = param1.CellID;
    if (!this._embedItemCell.itemInfo.IsBinds && this._stoneCells[this._currentHolePlace - 1].itemInfo.IsBinds) {
      _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("store.StoreIIComposeBG.use"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, true, true, LayerManager.ALPHA_BLOCKGOUND);
      _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "_responseIII"));
    }
    else {
      this.__embed2();
    }
  }

  _responseIII(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = $as(param1.currentTarget, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "_responseIII"));
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      this.sendEmbed();
    }
    else {
      this.cancelEmbed1();
    }
    ObjectUtils.disposeObject(param1.target);
  }

  cancelEmbed1(): void {
    this._stoneCells[this._currentHolePlace - 1].bagCell = null;
    this.updateHoles();
  }

  __embed2(): void {
    if (this._embedItemCell.itemInfo["Hole" + this._currentHolePlace] == 0) {}
    var _loc1_: EmbedAlertFrame = ComponentFactory.Instance.creatCustomObject("store.EmbedAlertFrame");
    _loc1_.show(ComponentFactory.Instance.creatBitmap("asset.store.embedAlert2"));
    _loc1_.addEventListener(FrameEvent.RESPONSE, $m(this, "_responseII"));
  }

  _responseII(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: EmbedAlertFrame = $as(param1.currentTarget, EmbedAlertFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "_responseII"));
    ObjectUtils.disposeObject(param1.currentTarget);
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      this.sendEmbed();
    }
    else {
      this._stoneCells[this._currentHolePlace - 1].bagCell = null;
      this.updateHoles();
    }
  }

  __EmbedBackout(param1: EmbedBackoutEvent): void {
    this._currentHolePlace = param1.CellID;
    this._templateID = param1.TemplateID;
    this.__EmbedBackoutFrame(param1);
  }

  __EmbedBackoutFrame(param1: Event): void {
    SoundManager.instance.play("008");
    param1.stopImmediatePropagation();
    if (this._embedStoneCell && param1.type == MouseEvent.CLICK) {
      this._embedStoneCell.closeTip($as(param1, MouseEvent));
    }
    var _loc2_: EmbedAlertFrame = ComponentFactory.Instance.creatCustomObject("store.EmbedAlertFrame");
    _loc2_.show(ComponentFactory.Instance.creatBitmap("asset.store.embedBackoutAlert"));
    _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
    if (this._embedBackoutMouseIcon) {
      ObjectUtils.disposeObject(this._embedBackoutMouseIcon);
      this._embedBackoutMouseIcon = null;
    }
  }

  _response(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: EmbedAlertFrame = $as(param1.currentTarget, EmbedAlertFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
    ObjectUtils.disposeObject(param1.target);
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      this.sendEmbedBackout();
    }
    else {
      this._stoneCells[this._currentHolePlace - 1].bagCell = null;
      this.updateHoles();
      this.stage.focus = this;
    }
  }

  __EmbedBackoutDownItemOver(param1: EmbedBackoutEvent): void {
    param1.stopImmediatePropagation();
    this._currentHolePlace = param1.CellID;
    this._templateID = param1.TemplateID;
    if (!this._embedBackoutBtn.isAction && !this.contains(this._embedBackoutDownItem)) {
      this._embedStoneCell = $as(param1.target, EmbedStoneCell);
      this._embedBackoutDownItem.x = Number(param1.target.x);
      this._embedBackoutDownItem.y = Number(param1.target.y + param1.target.height + 8);
      this.addChild(this._embedBackoutDownItem);
      this._embedBackoutDownItem.addEventListener(MouseEvent.CLICK, $m(this, "__EmbedBackoutFrame"));
      this._embedBackoutDownItem.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__EmbedShowTip"));
      this._embedBackoutDownItem.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__EmbedBackoutDownItemOutGo"));
    }
  }

  __EmbedShowTip(param1: MouseEvent): void {
    if (this._embedStoneCell) {
      this._embedStoneCell.showTip(param1);
    }
  }

  __EmbedBackoutDownItemDown(param1: EmbedBackoutEvent): void {
    if (this._embedBackoutMouseIcon) {
      this._embedBackoutMouseIcon.setFrame(2);
    }
  }

  __EmbedBackoutDownItemOut(param1: EmbedBackoutEvent): void {
    if (this._embedBackoutDownItem && (this.mouseY >= this._embedBackoutDownItem.y && this.mouseY <= this._embedBackoutDownItem.y + this._embedBackoutDownItem.height && (this.mouseX >= this._embedBackoutDownItem.x && this.mouseX <= this._embedBackoutDownItem.x + this._embedBackoutDownItem.width))) {
      return;
    }
    this.__EmbedBackoutDownItemOutGo(param1);
  }

  __EmbedBackoutDownItemOutGo(param1: Event): void {
    if (this._embedBackoutBtn != null && !this._embedBackoutBtn.isAction && this._embedBackoutDownItem && this.contains(this._embedBackoutDownItem)) {
      if (this._embedStoneCell && param1 != null && param1.type == MouseEvent.MOUSE_OUT) {
        this._embedStoneCell.closeTip($as(param1, MouseEvent));
      }
      this._embedBackoutDownItem.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__EmbedShowTip"));
      this._embedBackoutDownItem.removeEventListener(MouseEvent.CLICK, $m(this, "__EmbedBackoutFrame"));
      this._embedBackoutDownItem.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__EmbedBackoutDownItemOutGo"));
      this.removeChild(this._embedBackoutDownItem);
    }
  }

  refreshData(param1: Dictionary): void {
    this._stoneCells[StoreEmbedBG.FIVE - 1].close();
    this._stoneCells[StoreEmbedBG.SIX - 1].close();
    this._embedItemCell.info = PlayerManager.Instance.Self.StoreBag.items.get(0);
    if (this._embedItemCell.info == null) {
      this._hole6ExpBar.visible = false;
      this._hole5ExpBar.visible = false;
    }
    if (this._embedItemCell.itemInfo && this._embedItemCell.itemInfo.Hole5Level >= 0) {
      this._hole5ExpBar.setProgress(this._embedItemCell.itemInfo.Hole5Exp, StoreModel.getHoleExpByLv(this._embedItemCell.itemInfo.Hole5Level));
      this._stoneCells[StoreEmbedBG.FIVE - 1].setHoleLv(this._embedItemCell.itemInfo.Hole5Level);
      this._stoneCells[StoreEmbedBG.FIVE - 1].setHoleExp(this._embedItemCell.itemInfo.Hole5Exp);
      this._openFiveHoleBtn.tipData = LanguageMgr.GetTranslation("store.openHole.OpenTipData", this._embedItemCell.itemInfo.Hole5Level, this._embedItemCell.itemInfo.Hole5Exp, StoreModel.getHoleExpByLv(this._embedItemCell.itemInfo.Hole5Level), this._embedItemCell.itemInfo.Hole5Level + 1);
      this._hole5ExpBar.tipData = this._embedItemCell.itemInfo.Hole5Level + LanguageMgr.GetTranslation("store.embem.HoleTip.Level") + this._embedItemCell.itemInfo.Hole5Exp + "/" + StoreModel.getHoleExpByLv(this._embedItemCell.itemInfo.Hole5Level);
    }
    else {
      this._stoneCells[StoreEmbedBG.FIVE - 1].setHoleLv(-1);
      this._stoneCells[StoreEmbedBG.FIVE - 1].setHoleExp(-1);
    }
    if (this._embedItemCell.itemInfo && this._embedItemCell.itemInfo.Hole6Level >= 0) {
      this._hole6ExpBar.setProgress(this._embedItemCell.itemInfo.Hole6Exp, StoreModel.getHoleExpByLv(this._embedItemCell.itemInfo.Hole6Level));
      this._stoneCells[StoreEmbedBG.SIX - 1].setHoleLv(this._embedItemCell.itemInfo.Hole6Level);
      this._stoneCells[StoreEmbedBG.SIX - 1].setHoleExp(this._embedItemCell.itemInfo.Hole6Exp);
      this._openSixHoleBtn.tipData = LanguageMgr.GetTranslation("store.openHole.OpenTipData", this._embedItemCell.itemInfo.Hole6Level, this._embedItemCell.itemInfo.Hole6Exp, StoreModel.getHoleExpByLv(this._embedItemCell.itemInfo.Hole6Level), this._embedItemCell.itemInfo.Hole6Level + 1);
      this._hole6ExpBar.tipData = this._embedItemCell.itemInfo.Hole6Level + LanguageMgr.GetTranslation("store.embem.HoleTip.Level") + this._embedItemCell.itemInfo.Hole6Exp + "/" + StoreModel.getHoleExpByLv(this._embedItemCell.itemInfo.Hole6Level);
    }
    else {
      this._stoneCells[StoreEmbedBG.SIX - 1].setHoleLv(-1);
      this._stoneCells[StoreEmbedBG.SIX - 1].setHoleExp(-1);
    }
  }

  sendEmbed(): void {
    var _loc1_: BaseAlerFrame = null;
    if (PlayerManager.Instance.Self.Gold < StoreEmbedBG.NEED_GOLD) {
      _loc1_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("tank.room.RoomIIView2.notenoughmoney.title"), LanguageMgr.GetTranslation("tank.view.GoldInadequate"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
      _loc1_.moveEnable = false;
      _loc1_.addEventListener(FrameEvent.RESPONSE, $m(this, "_responseV"));
      return;
    }
    SocketManager.Instance.out.sendItemEmbed(this._embedItemCell.itemInfo.BagType, this._embedItemCell.itemInfo.Place, this._currentHolePlace, this._stoneCells[this._currentHolePlace - 1].itemInfo.BagType, this._stoneCells[this._currentHolePlace - 1].itemInfo.Place);
  }

  _responseV(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    ($as(param1.currentTarget, BaseAlerFrame)).removeEventListener(FrameEvent.RESPONSE, $m(this, "_responseV"));
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      this.okFastPurchaseGold();
    }
    else {
      this.cancelFastPurchaseGold();
    }
    ObjectUtils.disposeObject(param1.currentTarget);
  }

  okFastPurchaseGold(): void {
    this._quick = ComponentFactory.Instance.creatCustomObject("core.QuickFrame");
    this._quick.setTitleText(LanguageMgr.GetTranslation("tank.view.store.matte.goldQuickBuy"));
    this._quick.itemID = EquipType.GOLD_BOX;
    this._quick.addEventListener(ShortcutBuyEvent.SHORTCUT_BUY, $m(this, "__shortCutBuyHandler"));
    this._quick.addEventListener(ShortcutBuyEvent.SHORTCUT_BUY_MONEY_OK, $m(this, "__shortCutBuyMoneyOkHandler"));
    this._quick.addEventListener(ShortcutBuyEvent.SHORTCUT_BUY_MONEY_CANCEL, $m(this, "__shortCutBuyMoneyCancelHandler"));
    this._quick.addEventListener(Event.REMOVED_FROM_STAGE, $m(this, "removeFromStageHandler"));
    LayerManager.Instance.addToLayer(this._quick, LayerManager.GAME_TOP_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  cancelQuickBuy(): void {
    this._stoneCells[this._currentHolePlace - 1].bagCell = null;
    this.updateHoles();
  }

  removeFromStageHandler(param1: Event): void {
    BagStore.instance.reduceTipPanelNumber();
  }

  __shortCutBuyHandler(param1: ShortcutBuyEvent): void {
    param1.stopImmediatePropagation();
    this.__embed2();
  }

  __shortCutBuyMoneyOkHandler(param1: ShortcutBuyEvent): void {
    param1.stopImmediatePropagation();
    this._stoneCells[this._currentHolePlace - 1].bagCell = null;
    this.updateHoles();
  }

  __shortCutBuyMoneyCancelHandler(param1: ShortcutBuyEvent): void {
    param1.stopImmediatePropagation();
    this._stoneCells[this._currentHolePlace - 1].bagCell = null;
    this.updateHoles();
  }

  cancelFastPurchaseGold(): void {
    this._stoneCells[this._currentHolePlace - 1].bagCell = null;
    this.updateHoles();
  }

  sendEmbedBackout(): void {
    var _loc1_: BaseAlerFrame = null;
    if (PlayerManager.Instance.Self.Money < StoreEmbedBG.EMBED_BACKOUT_MONEY) {
      _loc1_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.comon.lack"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"));
      _loc1_.addEventListener(FrameEvent.RESPONSE, $m(this, "_responseIV"));
      return;
    }
    this.__EmbedBackoutDownItemOutGo(null);
    SocketManager.Instance.out.sendItemEmbedBackout(this._currentHolePlace, this._templateID);
  }

  _responseIV(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    ($as(param1.currentTarget, BaseAlerFrame)).removeEventListener(FrameEvent.RESPONSE, $m(this, "_responseIV"));
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      LeavePageManager.leaveToFillPath();
    }
    this.cancelEmbed1();
    ObjectUtils.disposeObject(param1.currentTarget);
  }

  cancelEmbedBackout(): void {
  }

  removeEvents(): void {
    var _loc1_: number = 1;
    while (_loc1_ < 7) {
      this._stoneCells[_loc1_ - 1].removeEventListener(EmbedEvent.EMBED, $m(this, "__embed"));
      this._stoneCells[_loc1_ - 1].removeEventListener(EmbedBackoutEvent.EMBED_BACKOUT, $m(this, "__EmbedBackout"));
      this._stoneCells[_loc1_ - 1].removeEventListener(EmbedBackoutEvent.EMBED_BACKOUT_DOWNITEM_OVER, $m(this, "__EmbedBackoutDownItemOver"));
      this._stoneCells[_loc1_ - 1].removeEventListener(EmbedBackoutEvent.EMBED_BACKOUT_DOWNITEM_OUT, $m(this, "__EmbedBackoutDownItemOut"));
      this._stoneCells[_loc1_ - 1].removeEventListener(EmbedBackoutEvent.EMBED_BACKOUT_DOWNITEM_DOWN, $m(this, "__EmbedBackoutDownItemDown"));
      _loc1_++;
    }
    this._embedItemCell.removeEventListener(Event.CHANGE, $m(this, "__itemInfoChange"));
    this._embedItemCell.removeEventListener(StoreEmbedEvent.ItemChang, $m(this, "__itemChange"));
    this._help.removeEventListener(MouseEvent.CLICK, $m(this, "__openHelp"));
    this._embedBackoutBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__embedBackoutBtnClick"));
    this._openFiveHoleBtn.removeEventListener(MouseEvent.CLICK, $m(this, "_openFiveHoleClick"));
    this._openSixHoleBtn.removeEventListener(MouseEvent.CLICK, $m(this, "_openSixHoleClick"));
  }

  updateData(): void {
  }

  get area(): any[] {
    return this._items;
  }

  startShine(): void {
    this._embedItemCell.startShine();
  }

  stoneStartShine(param1: number, param2: InventoryItemInfo): void {
    param1 |= 0;
    var _loc6_: number = 0;
    var _loc7_: string = null;
    var _loc8_: any[] = null;
    if (PlayerManager.Instance.Self.StoreBag.items.get(0) == null) {
      return;
    }
    var _loc3_: InventoryItemInfo = this._embedItemCell.itemInfo;
    var _loc4_: any[] = _loc3_.Hole.split("|");
    var _loc5_: number = 0;
    while (_loc5_ < this._stoneCells.length) {
      _loc6_ = int(_loc3_["Hole" + (_loc5_ + 1)]);
      if (_loc5_ < 4) {
        _loc7_ = String(_loc4_[_loc5_]);
        _loc8_ = _loc7_.split(",");
        if (_loc3_["Hole" + (_loc5_ + 1)] >= 0 && ($as(this._stoneCells[_loc5_], EmbedStoneCell)).StoneType == param1) {
          this._stoneCells[_loc5_].startShine();
        }
      }
      else if (($as(this._stoneCells[_loc5_], EmbedStoneCell)).StoneType == param1 && _loc3_["Hole" + (_loc5_ + 1) + "Level"] > 0) {
        this._stoneCells[_loc5_].startShine();
      }
      _loc5_++;
    }
  }

  stopShine(): void {
    var _loc1_: EmbedStoneCell = null;
    this._embedItemCell.stopShine();
    for (_loc1_ of $each(this._stoneCells)) {
      _loc1_.stopShine();
    }
  }

  show(): void {
    this.visible = true;
    this.refreshData(null);
  }

  hide(): void {
    this.visible = false;
    var _loc1_: number = 1;
    while (_loc1_ < 7) {
      this._stoneCells[_loc1_ - 1].close();
      _loc1_++;
    }
  }

  __openHelp(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    param1.stopImmediatePropagation();
    var _loc2_: HelpPrompt = ComponentFactory.Instance.creat("store.embedHelp");
    var _loc3_: HelpFrame = ComponentFactory.Instance.creat("store.helpFrame");
    _loc3_.setView(_loc2_);
    _loc3_.titleText = LanguageMgr.GetTranslation("tank.view.store.matteHelp.title");
    LayerManager.Instance.addToLayer(_loc3_, LayerManager.STAGE_DYANMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  dispose(): void {
    this.removeEvents();
    this._items = null;
    this._embedStoneCell = null;
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._area) {
      ObjectUtils.disposeObject(this._area);
    }
    this._area = null;
    if (this._embedItemCell) {
      ObjectUtils.disposeObject(this._embedItemCell);
    }
    this._embedItemCell = null;
    if (this._embedBackoutBtn) {
      ObjectUtils.disposeObject(this._embedBackoutBtn);
    }
    this._embedBackoutBtn = null;
    if (this._help) {
      ObjectUtils.disposeObject(this._help);
    }
    this._help = null;
    if (this._openFiveHoleBtn) {
      ObjectUtils.disposeObject(this._openFiveHoleBtn);
    }
    this._openFiveHoleBtn = null;
    if (this._openSixHoleBtn) {
      ObjectUtils.disposeObject(this._openSixHoleBtn);
    }
    this._openSixHoleBtn = null;
    if (this._hole5ExpBar) {
      ObjectUtils.disposeObject(this._hole5ExpBar);
    }
    this._hole5ExpBar = null;
    if (this._hole6ExpBar) {
      ObjectUtils.disposeObject(this._hole6ExpBar);
    }
    this._hole6ExpBar = null;
    if (this._embedBackoutDownItem) {
      this._embedBackoutDownItem.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__EmbedShowTip"));
      this._embedBackoutDownItem.removeEventListener(MouseEvent.CLICK, $m(this, "__EmbedBackoutFrame"));
      this._embedBackoutDownItem.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__EmbedBackoutDownItemOutGo"));
      ObjectUtils.disposeObject(this._embedBackoutDownItem);
    }
    this._embedBackoutDownItem = null;
    if (this._embedBackoutMouseIcon) {
      ObjectUtils.disposeObject(this._embedBackoutMouseIcon);
    }
    this._embedBackoutMouseIcon = null;
    var _loc1_: number = 1;
    while (_loc1_ < 7) {
      ObjectUtils.disposeObject(this._stoneCells[_loc1_ - 1]);
      this._stoneCells[_loc1_ - 1] = null;
      _loc1_++;
    }
    this._stoneCells = null;
    this._pointArray = null;
    if (this._quick) {
      this._quick.removeEventListener(ShortcutBuyEvent.SHORTCUT_BUY, $m(this, "__shortCutBuyHandler"));
      this._quick.removeEventListener(ShortcutBuyEvent.SHORTCUT_BUY_MONEY_OK, $m(this, "__shortCutBuyMoneyOkHandler"));
      this._quick.removeEventListener(ShortcutBuyEvent.SHORTCUT_BUY_MONEY_CANCEL, $m(this, "__shortCutBuyMoneyCancelHandler"));
      this._quick.removeEventListener(Event.REMOVED_FROM_STAGE, $m(this, "removeFromStageHandler"));
      if (this._quick.parent) {
        this._quick.parent.removeChild(this._quick);
      }
    }
    this._quick = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(StoreEmbedBG, "store.view.embed.StoreEmbedBG", {
  implements: [IStoreViewBG],
  fields(this: StoreEmbedBG) {
    this._items ??= null;
    this._area ??= null;
    this._stoneCells ??= null;
    this._embedItemCell ??= null;
    this._quick ??= null;
    this._embedBackoutDownItem ??= null;
    this._openFiveHoleBtn ??= null;
    this._openSixHoleBtn ??= null;
    this._embedStoneCell ??= null;
    this._embedBackoutMouseIcon ??= null;
    this._help ??= null;
    this._embedBackoutBtn ??= null;
    this._bg ??= null;
    this._currentHolePlace ??= 0;
    this._templateID ??= 0;
    this._pointArray ??= null;
    this._drill ??= null;
    this._hole5ExpBar ??= null;
    this._hole6ExpBar ??= null;
    this._stoneInfo ??= null;
    this._openHoleNumber = 0;
    this._drillPlace = 0;
    this._itemPlace = 0;
    this._drillID ??= 0;
    this._isEmbedBreak = false;
  },
  describe: "a:area:Array:readonly",
});
