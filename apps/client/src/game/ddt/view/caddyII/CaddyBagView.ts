// Gerado de `ddt/view/caddyII/CaddyBagView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $keys, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { InventoryItemInfo } from "../../data/goods/InventoryItemInfo";
import { CaddyCell } from "./CaddyCell";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { CellEvent } from "../../events/CellEvent";
import { CaddyModel } from "./CaddyModel";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { BagEvent } from "../../events/BagEvent";
import { PlayerManager } from "../../manager/PlayerManager";
import { PlayerPropertyEvent } from "../../events/PlayerPropertyEvent";
import { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { SoundManager } from "../../manager/SoundManager";
import { AlertManager } from "../../../com/pickgliss/ui/AlertManager";
import { LanguageMgr } from "../../manager/LanguageMgr";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { SocketManager } from "../../manager/SocketManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { CaddyEvent } from "./CaddyEvent";
import { EquipType } from "../../data/EquipType";
import { ItemManager } from "../../manager/ItemManager";
import { BagInfo } from "../../data/BagInfo";
import { Point } from "@ddt/flash/geom/Point";
import type { Scale9CornerImage } from "../../../com/pickgliss/ui/image/Scale9CornerImage";
import type { ScaleBitmapImage } from "../../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { SimpleTileList } from "../../../com/pickgliss/ui/controls/container/SimpleTileList";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { SimpleBitmapButton } from "../../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";

export class CaddyBagView extends Sprite {
  declare _bg: Scale9CornerImage;
  declare _bagBG: ScaleBitmapImage;
  declare _list: SimpleTileList;
  declare _sellAllBtn: BaseButton;
  declare _openAll: SimpleBitmapButton;
  declare _node: Bitmap;
  declare _selectPlace: number;
  declare _selectedGoodsInfo: InventoryItemInfo;
  declare _items: CaddyCell[];

  static readonly NUMBER: number = 5;
  static readonly SUM_NUMBER: number = 30;
  static readonly NULL_CELL_POINT: string = "send_nullCell_poing";
  static readonly GET_GOODSINFO: string = "caddy_get_goodsinfo";

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvents();
  }

  initView(): void {
    var _loc2_: CaddyCell = null;
    this._bg = ComponentFactory.Instance.creatComponentByStylename("caddy.LeftBG");
    this.addChild(this._bg);
    this._bagBG = ComponentFactory.Instance.creatComponentByStylename("caddy.bagBG");
    this.addChild(this._bagBG);
    this._list = ComponentFactory.Instance.creatCustomObject("caddy.SimpleTileList", [CaddyBagView.NUMBER]);
    this.addChild(this._list);
    this._items = [];
    this._list.beginChanges();
    var _loc1_: number = 0;
    while (_loc1_ < CaddyBagView.SUM_NUMBER) {
      _loc2_ = new CaddyCell(_loc1_);
      this._items.push(_loc2_);
      _loc2_.addEventListener(CellEvent.ITEM_CLICK, $m(this, "__itemClick"));
      this._list.addChild(_loc2_);
      _loc1_++;
    }
    this._list.commitChanges();
    if (CaddyModel.instance.type == CaddyModel.MYSTICAL_CARDBOX || CaddyModel.instance.type == CaddyModel.MY_CARDBOX || CaddyModel.instance.type == CaddyModel.CARD_CARTON) {
      this._openAll = ComponentFactory.Instance.creatComponentByStylename("CaddyCardBoxBag.openAllBtn");
      this.addChild(this._openAll);
    }
    else {
      this._sellAllBtn = ComponentFactory.Instance.creatComponentByStylename("caddy.sellAllBtn");
      this.addChild(this._sellAllBtn);
    }
    this._node = ComponentFactory.Instance.creatBitmap("asset.caddy.NodeBagAsset");
    this.addChild(this._node);
  }

  initEvents(): void {
    if (this._sellAllBtn) {
      this._sellAllBtn.addEventListener(MouseEvent.CLICK, $m(this, "_sellAll"));
    }
    if (this._openAll) {
      this._openAll.addEventListener(MouseEvent.CLICK, $m(this, "__openAllHandler"));
    }
    CaddyModel.instance.bagInfo.addEventListener(BagEvent.UPDATE, $m(this, "_update"));
    PlayerManager.Instance.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__changeBadLuckNumber"));
  }

  __openAllHandler(param1: MouseEvent): void {
    var _loc2_: BaseAlerFrame = null;
    SoundManager.instance.play("008");
    if (CaddyModel.instance.bagInfo.itemNumber > 0) {
      _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.caddy.opennAll"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, true, true, LayerManager.ALPHA_BLOCKGOUND);
      _loc2_.moveEnable = false;
      _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "_responseIV"));
    }
  }

  _responseIV(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    ($as(param1.currentTarget, BaseAlerFrame)).removeEventListener(FrameEvent.RESPONSE, $m(this, "_responseI"));
    if (param1.responseCode == FrameEvent.ENTER_CLICK || param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      SocketManager.Instance.out.sendOpenAll();
    }
    ObjectUtils.disposeObject(param1.currentTarget);
  }

  removeEvents(): void {
    if (this._sellAllBtn) {
      this._sellAllBtn.removeEventListener(MouseEvent.CLICK, $m(this, "_sellAll"));
    }
    if (this._openAll) {
      this._openAll.removeEventListener(MouseEvent.CLICK, $m(this, "__openAllHandler"));
    }
    CaddyModel.instance.bagInfo.removeEventListener(BagEvent.UPDATE, $m(this, "_update"));
    PlayerManager.Instance.Self.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__changeBadLuckNumber"));
  }

  __changeBadLuckNumber(param1: PlayerPropertyEvent): void {
    var _loc2_: InventoryItemInfo = null;
    var _loc3_: CaddyEvent = null;
    if (param1.changedProperties.get("BadLuckNumber")) {
      if (PlayerManager.Instance.Self.badLuckNumber == 0) {
        return;
      }
      _loc2_ = new InventoryItemInfo();
      _loc2_.TemplateID = EquipType.BADLUCK_STONE;
      ItemManager.fill(_loc2_);
      _loc3_ = new CaddyEvent(CaddyBagView.GET_GOODSINFO);
      _loc3_.info = this._selectedGoodsInfo = _loc2_;
      this.dispatchEvent(_loc3_);
    }
  }

  _sellAll(param1: MouseEvent): void {
    var _loc2_: BaseAlerFrame = null;
    SoundManager.instance.play("008");
    if (CaddyModel.instance.bagInfo.itemNumber > 0) {
      _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.caddy.sellAllNode") + this.getSellAllPriceString(), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, true, true, LayerManager.ALPHA_BLOCKGOUND);
      _loc2_.moveEnable = false;
      _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "_responseI"));
    }
  }

  getSellAllPriceString(): string {
    var _loc3_: InventoryItemInfo = null;
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    for (_loc3_ of $each(CaddyModel.instance.bagInfo.items)) {
      if (_loc3_.ReclaimType == 1) {
        _loc1_ += _loc3_.ReclaimValue;
      }
      else if (_loc3_.ReclaimType == 2) {
        _loc2_ += _loc3_.ReclaimValue;
      }
    }
    return (_loc1_ > 0 ? _loc1_ + LanguageMgr.GetTranslation("tank.hotSpring.gold") : "") + (_loc1_ > 0 && _loc2_ > 0 ? "," : "") + (_loc2_ > 0 ? _loc2_ + LanguageMgr.GetTranslation("tank.gameover.takecard.gifttoken") : "");
  }

  _responseI(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    ($as(param1.currentTarget, BaseAlerFrame)).removeEventListener(FrameEvent.RESPONSE, $m(this, "_responseI"));
    if (param1.responseCode == FrameEvent.ENTER_CLICK || param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      SocketManager.Instance.out.sendSellAll();
    }
    ObjectUtils.disposeObject(param1.currentTarget);
  }

  _update(param1: BagEvent): void {
    var _loc3_: any = null;
    var _loc4_: InventoryItemInfo = null;
    var _loc5_: CaddyEvent = null;
    var _loc2_: Dictionary = param1.changedSlots;
    for (_loc3_ of $keys(_loc2_)) {
      _loc4_ = CaddyModel.instance.bagInfo.getItemAt(int(_loc3_));
      if (_loc4_) {
        this._selectedGoodsInfo = _loc4_;
        this._selectPlace = _loc4_.Place;
        _loc5_ = new CaddyEvent(CaddyBagView.GET_GOODSINFO);
        _loc5_.info = this._selectedGoodsInfo;
        this.dispatchEvent(_loc5_);
      }
      else {
        this._items[_loc3_].info = null;
      }
    }
  }

  __itemClick(param1: CellEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: CaddyCell = $as(param1.data, CaddyCell);
    var _loc3_: number = ($as(_loc2_.info, InventoryItemInfo)).Count;
    var _loc4_: number = this._getBagType($as(_loc2_.info, InventoryItemInfo));
    SocketManager.Instance.out.sendMoveGoods(BagInfo.CADDYBAG, _loc2_.place, _loc4_, -1, _loc3_);
  }

  _getBagType(param1: InventoryItemInfo): number {
    var _loc2_: number = 0;
    switch (param1.CategoryID) {
      case EquipType.FRIGHTPROP:
      case EquipType.UNFRIGHTPROP:
      case EquipType.TASK:
      case EquipType.PET_EGG:
      case EquipType.FOOD:
      case EquipType.VEGETABLE:
        _loc2_ = BagInfo.PROPBAG;
        break;
      case EquipType.SEED:
      case EquipType.MANURE:
        _loc2_ = BagInfo.FARM;
      default:
        _loc2_ = BagInfo.EQUIPBAG;
    }
    return _loc2_;
  }

  findCell(): void {
    var _loc1_: Point = null;
    if (this._selectedGoodsInfo.TemplateID == EquipType.BADLUCK_STONE) {
      _loc1_ = this.localToGlobal(new Point(685, 285));
    }
    else {
      _loc1_ = this.localToGlobal(new Point(this._items[this._selectPlace].x, this._items[this._selectPlace].y));
    }
    var _loc2_: CaddyEvent = new CaddyEvent(CaddyBagView.NULL_CELL_POINT);
    _loc2_.point = _loc1_;
    this.dispatchEvent(_loc2_);
  }

  addCell(): void {
    if (this._selectedGoodsInfo.TemplateID != EquipType.BADLUCK_STONE) {
      this._items[this._selectPlace].info = this._selectedGoodsInfo;
    }
  }

  checkCell(): boolean {
    var _loc1_: number = 0;
    while (_loc1_ < this._items.length) {
      if (this._items[_loc1_].info != null) {
        return true;
      }
      _loc1_++;
    }
    return false;
  }

  get sellBtn(): BaseButton {
    if (this._sellAllBtn) {
      return this._sellAllBtn;
    }
    if (this._openAll) {
      return this._openAll;
    }
    return null;
  }

  dispose(): void {
    this.removeEvents();
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._bagBG) {
      ObjectUtils.disposeObject(this._bagBG);
    }
    this._bagBG = null;
    if (this._list) {
      ObjectUtils.disposeObject(this._list);
    }
    this._list = null;
    if (this._sellAllBtn) {
      ObjectUtils.disposeObject(this._sellAllBtn);
    }
    this._sellAllBtn = null;
    if (this._node) {
      ObjectUtils.disposeObject(this._node);
    }
    this._node = null;
    if (this._openAll) {
      ObjectUtils.disposeObject(this._openAll);
    }
    this._openAll = null;
    var _loc1_: number = 0;
    while (_loc1_ < this._items.length) {
      ObjectUtils.disposeObject(this._items[_loc1_]);
      _loc1_++;
    }
    this._items = null;
    this._selectedGoodsInfo = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(CaddyBagView, "ddt.view.caddyII.CaddyBagView", {
  implements: [Disposeable],
  fields(this: CaddyBagView) {
    this._bg ??= null;
    this._bagBG ??= null;
    this._list ??= null;
    this._sellAllBtn ??= null;
    this._openAll ??= null;
    this._node ??= null;
    this._selectPlace = 0;
    this._selectedGoodsInfo ??= null;
    this._items ??= null;
  },
  describe: "a:sellBtn:com.pickgliss.ui.controls::BaseButton:readonly",
});
