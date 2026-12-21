// Gerado de `ddt/data/BagInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, int, uint } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { DictionaryData } from "../../road7th/data/DictionaryData";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { InventoryItemInfo } from "./goods/InventoryItemInfo";
import { SocketManager } from "../manager/SocketManager";
import { ItemManager } from "../manager/ItemManager";
import { StateManager } from "../manager/StateManager";
import { StateType } from "../states/StateType";
import { ForgeMainView } from "../../store/forge/ForgeMainView";
import { BagEvent } from "../events/BagEvent";
import { ShopManager } from "../manager/ShopManager";
import { ByteArray } from "@ddt/flash/utils/ByteArray";
import { PlayerManager } from "../manager/PlayerManager";
import { CardControl } from "../../cardSystem/CardControl";
import { EquipType } from "./EquipType";
import type { CardInfo } from "../../cardSystem/data/CardInfo";
import type { SetsInfo } from "../../cardSystem/data/SetsInfo";

export class BagInfo extends EventDispatcher {
  declare _type: number;
  declare _capability: number;
  declare _items: DictionaryData;
  declare _changedCount: number;
  declare _changedSlots: Dictionary;
  declare NUMBER: number;

  static readonly EQUIPBAG: number = 0;
  static readonly PROPBAG: number = 1;
  static readonly TASKBAG: number = 2;
  static readonly FIGHTBAG: number = 3;
  static readonly TEMPBAG: number = 4;
  static readonly CADDYBAG: number = 5;
  static readonly BANKBAG: number = 51;
  static readonly CONSORTIA: number = 11;
  static readonly FARM: number = 13;
  static readonly VEGETABLE: number = 14;
  static readonly FOOD_OLD: number = 32;
  static readonly FOOD: number = 34;
  static readonly PETEGG: number = 35;
  static readonly MAXPROPCOUNT: number = 48;
  static readonly STOREBAG: number = 12;
  static readonly PERSONAL_EQUIP_COUNT: number = 30;

  constructor(param1: number, param2: number) {
    param1 |= 0; param2 |= 0;
    super();
    $init(this);
    this._type = param1;
    this._items = new DictionaryData();
    this._capability = param2;
  }

  get BagType(): number {
    return this._type;
  }

  getItemAt(param1: number): InventoryItemInfo {
    param1 |= 0;
    return this._items.get(param1);
  }

  get items(): DictionaryData {
    return this._items;
  }

  get itemNumber(): number {
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    while (_loc2_ < 49) {
      if (this._items.get(_loc2_) != null) {
        _loc1_++;
      }
      _loc2_++;
    }
    return _loc1_;
  }

  set items(param1: DictionaryData) {
    this._items = param1;
  }

  addItem(param1: InventoryItemInfo): void {
    param1.BagType = this._type;
    param1.fromBag = true;
    this._items.add(param1.Place, param1);
    if (this._type > 51) {
      SocketManager.Instance.out.sendErrorMsg("BagType BagInfo.addItem: " + this.BagType);
    }
    this.onItemChanged(param1.Place, param1);
  }

  addItemIntoFightBag(param1: number, param2: number = 1): void {
    param1 |= 0; param2 |= 0;
    var _loc3_: InventoryItemInfo = new InventoryItemInfo();
    _loc3_.BagType = BagInfo.FIGHTBAG;
    _loc3_.Place = this.findFirstPlace();
    _loc3_.Count = param2;
    _loc3_.TemplateID = param1;
    ItemManager.fill(_loc3_);
    this.addItem(_loc3_);
  }

  findFirstPlace(): number {
    var _loc1_: number = 0;
    while (_loc1_ < 3) {
      if (this.getItemAt(_loc1_) == null) {
        return _loc1_;
      }
      _loc1_++;
    }
    return -1;
  }

  removeItemAt(param1: number): void {
    param1 |= 0;
    var _loc2_: InventoryItemInfo = this._items.get(param1);
    if (_loc2_) {
      _loc2_.fromBag = false;
      this._items.remove(param1);
      if (this._type == BagInfo.TEMPBAG && StateManager.currentStateType == StateType.FIGHTING) {
        return;
      }
      this.onItemChanged(param1, _loc2_);
    }
  }

  updateItem(param1: InventoryItemInfo): void {
    if (param1.BagType == this._type) {
      this.onItemChanged(param1.Place, param1);
    }
  }

  beginChanges(): void {
    ++this._changedCount;
  }

  commiteChanges(): void {
    --this._changedCount;
    if (this._changedCount <= 0) {
      this._changedCount = 0;
      this.updateChanged();
    }
  }

  onItemChanged(param1: number, param2: InventoryItemInfo): void {
    param1 |= 0;
    this._changedSlots.set(param1, param2);
    if (this._changedCount <= 0) {
      this._changedCount = 0;
      this.updateChanged();
    }
  }

  updateChanged(): void {
    if (ForgeMainView.IsExalt == true) {
      this.dispatchEvent(new BagEvent(BagEvent.UPDATE_Exalt, this._changedSlots));
    }
    else {
      this.dispatchEvent(new BagEvent(BagEvent.UPDATE, this._changedSlots));
    }
    this._changedSlots = new Dictionary();
  }

  findItems(param1: number, param2: boolean = true): any[] {
    param1 |= 0;
    var _loc4_: InventoryItemInfo = null;
    var _loc3_: any[] = new Array();
    for (_loc4_ of $each(this._items)) {
      if (_loc4_.CategoryID == param1) {
        if (!param2 || _loc4_.getRemainDate() > 0) {
          _loc3_.push(_loc4_);
        }
      }
    }
    return _loc3_;
  }

  findFirstItem(param1: number, param2: boolean = true): InventoryItemInfo {
    param1 |= 0;
    var _loc3_: InventoryItemInfo = null;
    for (_loc3_ of $each(this._items)) {
      if (_loc3_.CategoryID == param1) {
        if (!param2 || _loc3_.getRemainDate() > 0) {
          return _loc3_;
        }
      }
    }
    return null;
  }

  findEquipedItemByTemplateId(param1: number, param2: boolean = true): InventoryItemInfo {
    param1 |= 0;
    var _loc3_: InventoryItemInfo = null;
    for (_loc3_ of $each(this._items)) {
      if (_loc3_.TemplateID == param1) {
        if (_loc3_.Place <= 30) {
          if (!param2 || _loc3_.getRemainDate() > 0) {
            return _loc3_;
          }
        }
      }
    }
    return null;
  }

  findOvertimeItems(param1: number = 0): any[] {
    param1 = +param1;
    var _loc3_: InventoryItemInfo = null;
    var _loc4_: number = NaN;
    var _loc2_: any[] = new Array();
    for (_loc3_ of $each(this._items)) {
      _loc4_ = _loc3_.getRemainDate();
      if (_loc4_ > param1 && _loc4_ < this.NUMBER) {
        _loc2_.push(_loc3_);
      }
    }
    return _loc2_;
  }

  getItemByTemplateId(param1: number): InventoryItemInfo {
    param1 |= 0;
    var _loc2_: InventoryItemInfo = null;
    for (_loc2_ of $each(this._items)) {
      if (_loc2_.TemplateID == param1) {
        return _loc2_;
      }
    }
    return null;
  }

  findOvertimeItemsByBody(): any[] {
    var _loc3_: number = NaN;
    var _loc1_: any[] = [];
    var _loc2_: number = 0;
    while (_loc2_ < 30) {
      if ($as(this._items.get(_loc2_), InventoryItemInfo)) {
        _loc3_ = ($as(this._items.get(_loc2_), InventoryItemInfo)).getRemainDate();
        if (_loc3_ <= 0 && ShopManager.Instance.canAddPrice(($as(this._items.get(_loc2_), InventoryItemInfo)).TemplateID)) {
          _loc1_.push(this._items.get(_loc2_));
        }
      }
      _loc2_++;
    }
    return _loc1_;
  }

  findOvertimeItemsByBodyII(): any[] {
    var _loc3_: number = NaN;
    var _loc1_: any[] = [];
    var _loc2_: number = 0;
    while (_loc2_ < 80) {
      if ($as(this._items.get(_loc2_), InventoryItemInfo)) {
        if (_loc2_ < 30) {
          _loc3_ = ($as(this._items.get(_loc2_), InventoryItemInfo)).getRemainDate();
        }
        if (($as(this._items.get(_loc2_), InventoryItemInfo)).isGold) {
          _loc3_ = ($as(this._items.get(_loc2_), InventoryItemInfo)).getGoldRemainDate();
        }
        if (_loc3_ <= 0) {
          _loc1_.push(this._items.get(_loc2_));
        }
      }
      _loc2_++;
    }
    return _loc1_;
  }

  findItemsForEach(param1: number, param2: boolean = true): any[] {
    param1 |= 0;
    var _loc4_: InventoryItemInfo = null;
    var _loc3_: DictionaryData = new DictionaryData();
    for (_loc4_ of $each(this._items)) {
      if (_loc4_.CategoryID == param1 && _loc3_.get(_loc4_.TemplateID) == null) {
        if (!param2 || _loc4_.getRemainDate() > 0) {
          _loc3_.add(_loc4_.TemplateID, _loc4_);
        }
      }
    }
    return _loc3_.list;
  }

  findFistItemByTemplateId(param1: number, param2: boolean = true, param3: boolean = false): InventoryItemInfo {
    param1 |= 0;
    var _loc6_: InventoryItemInfo = null;
    var _loc4_: InventoryItemInfo = null;
    var _loc5_: InventoryItemInfo = null;
    for (_loc6_ of $each(this._items)) {
      if (_loc6_.TemplateID == param1 && (!param2 || _loc6_.getRemainDate() > 0)) {
        if (!param3) {
          return _loc6_;
        }
        if (_loc6_.IsUsed) {
          if (_loc4_ == null) {
            _loc4_ = _loc6_;
          }
        }
        else if (_loc5_ == null) {
          _loc5_ = _loc6_;
        }
      }
    }
    return !!Boolean(_loc4_) ? _loc4_ : _loc5_;
  }

  findBodyThingByCategory(param1: number): any[] {
    param1 |= 0;
    var _loc4_: InventoryItemInfo = null;
    var _loc2_: any[] = new Array();
    var _loc3_: number = 0;
    while (_loc3_ < 30) {
      _loc4_ = $as(this._items.get(_loc3_), InventoryItemInfo);
      if (_loc4_ != null) {
        if (_loc4_.CategoryID == param1) {
          _loc2_.push(_loc4_);
        }
      }
      _loc3_++;
    }
    return _loc2_;
  }

  getItemCountByTemplateId(param1: number, param2: boolean = true): number {
    param1 |= 0;
    var _loc4_: InventoryItemInfo = null;
    var _loc3_: number = 0;
    for (_loc4_ of $each(this._items)) {
      if (_loc4_.TemplateID == param1 && (!param2 || _loc4_.getRemainDate() > 0)) {
        _loc3_ += _loc4_.Count;
      }
    }
    return _loc3_;
  }

  findItemsByTempleteID(param1: number, param2: boolean = true): any[] {
    param1 |= 0;
    var _loc4_: InventoryItemInfo = null;
    var _loc3_: DictionaryData = new DictionaryData();
    for (_loc4_ of $each(this._items)) {
      if (_loc4_.TemplateID == param1 && _loc3_.get(_loc4_.TemplateID) == null) {
        if (!param2 || _loc4_.getRemainDate() > 0) {
          _loc3_.add(_loc4_.TemplateID, _loc4_);
        }
      }
    }
    return _loc3_.list;
  }

  findCellsByTempleteID(param1: number, param2: boolean = true): any[] {
    param1 |= 0;
    var _loc4_: InventoryItemInfo = null;
    var _loc3_: any[] = new Array();
    for (_loc4_ of $each(this._items)) {
      if (_loc4_.TemplateID == param1 && (!param2 || _loc4_.getRemainDate() > 0)) {
        _loc3_.push(_loc4_);
      }
    }
    return _loc3_;
  }

  clearnAll(): void {
    var _loc1_: number = 0;
    while (_loc1_ < 49) {
      this.removeItemAt(_loc1_);
      _loc1_++;
    }
  }

  unlockItem(param1: InventoryItemInfo): void {
    param1.lock = false;
    this.onItemChanged(param1.Place, param1);
  }

  unLockAll(): void {
    var _loc1_: InventoryItemInfo = null;
    this.beginChanges();
    for (_loc1_ of $each(this._items)) {
      if (_loc1_.lock) {
        this.onItemChanged(_loc1_.Place, _loc1_);
      }
      _loc1_.lock = false;
    }
    this.commiteChanges();
  }

  sortBag(param1: number, param2: BagInfo, param3: number, param4: number, param5: boolean = false): void {
    param1 |= 0; param3 |= 0; param4 |= 0;
    var _loc6_: DictionaryData = null;
    var _loc7_: any[] = null;
    var _loc8_: any[] = null;
    var _loc9_: number = 0;
    var _loc10_: number = 0;
    var _loc11_: number = 0;
    var _loc12_: number = 0;
    var _loc13_: ByteArray = null;
    if (param1 != 2) {
      _loc6_ = param2.items;
      _loc7_ = [];
      _loc8_ = [];
      _loc9_ = 0;
      _loc10_ = _loc6_.list.length;
      _loc11_ = 0;
      if (param2 == PlayerManager.Instance.Self.Bag) {
        _loc11_ = 31;
      }
      while (_loc12_ < _loc10_) {
        if (int(_loc6_.list[_loc12_].Place) >= _loc11_) {
          _loc7_.push({ "TemplateID": _loc6_.list[_loc12_].TemplateID, "ItemID": _loc6_.list[_loc12_].ItemID, "CategoryIDSort": this.getBagGoodsCategoryIDSort(uint(_loc6_.list[_loc12_].CategoryID)), "Place": _loc6_.list[_loc12_].Place, "RemainDate": _loc6_.list[_loc12_].getRemainDate() > 0, "CanStrengthen": _loc6_.list[_loc12_].CanStrengthen, "StrengthenLevel": _loc6_.list[_loc12_].StrengthenLevel, "IsBinds": _loc6_.list[_loc12_].IsBinds });
        }
        _loc12_++;
      }
      _loc13_ = new ByteArray();
      _loc13_.writeObject(_loc7_);
      _loc13_.position = 0;
      _loc8_ = $as(_loc13_.readObject(), "Array");
      _loc7_.sortOn(["RemainDate", "CategoryIDSort", "TemplateID", "CanStrengthen", "IsBinds", "StrengthenLevel", "Place"], [Array.DESCENDING, Array.NUMERIC, Array.NUMERIC | Array.DESCENDING, Array.DESCENDING, Array.DESCENDING, Array.NUMERIC | Array.DESCENDING, Array.NUMERIC]);
      if (this.bagComparison(_loc7_, _loc8_, _loc11_) && !param5) {
        return;
      }
      SocketManager.Instance.out.sendMoveGoodsAll(param2.BagType, _loc7_, _loc11_, param5);
    }
    else if (param1 == 2 && param5) {
      this.sortCard();
    }
  }

  sortCard(): void {
    var _loc4_: number[] = null;
    var _loc5_: number = 0;
    var _loc6_: DictionaryData = null;
    var _loc7_: CardInfo = null;
    var _loc1_: number[] = [];
    var _loc2_: SetsInfo[] = CardControl.Instance.model.setsSortRuleVector;
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_.length) {
      _loc4_ = _loc2_[_loc3_].cardIdVec;
      _loc5_ = 0;
      while (_loc5_ < _loc4_.length) {
        _loc6_ = PlayerManager.Instance.Self.cardBagDic;
        for (_loc7_ of $each(_loc6_)) {
          if (_loc7_.TemplateID == _loc4_[_loc5_]) {
            _loc1_.push(_loc7_.Place);
            break;
          }
        }
        _loc5_++;
      }
      _loc3_++;
    }
    SocketManager.Instance.out.sendSortCards(_loc1_);
  }

  getBagGoodsCategoryIDSort(param1: number): number {
    param1 >>>= 0;
    var _loc2_: any[] = [EquipType.ARM, EquipType.OFFHAND, EquipType.HEAD, EquipType.CLOTH, EquipType.ARMLET, EquipType.RING, EquipType.GLASS, EquipType.NECKLACE, EquipType.SUITS, EquipType.WING, EquipType.HAIR, EquipType.FACE, EquipType.EFF, EquipType.CHATBALL];
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_.length) {
      if (param1 == _loc2_[_loc3_]) {
        return _loc3_;
      }
      _loc3_++;
    }
    return 9999;
  }

  bagComparison(param1: any[], param2: any[], param3: number): boolean {
    param3 |= 0;
    if (param1.length < param2.length) {
      return false;
    }
    var _loc4_: number = param1.length;
    var _loc5_: number = 0;
    while (_loc5_ < _loc4_) {
      if (_loc5_ + param3 != param2[_loc5_].Place || param1[_loc5_].ItemID != param2[_loc5_].ItemID || param1[_loc5_].TemplateID != param2[_loc5_].TemplateID) {
        return false;
      }
      _loc5_++;
    }
    return true;
  }

  itemBgNumber(param1: number, param2: number): number {
    param1 |= 0; param2 |= 0;
    var _loc3_: number = 0;
    var _loc4_: number = param1;
    while (_loc4_ <= param2) {
      if (this._items.get(_loc4_) != null) {
        _loc3_++;
      }
      _loc4_++;
    }
    return _loc3_;
  }

  static parseCategoryID(param1: number, param2: number): number {
    param1 |= 0; param2 |= 0;
    var _loc3_: number = -1;
    if (param1 != 0 || param2 > 30) {
      return _loc3_;
    }
    switch (int(param2)) {
      case 0:
        _loc3_ = 1;
        break;
      case 4:
        _loc3_ = 5;
        break;
      case 6:
        _loc3_ = 7;
    }
    return _loc3_;
  }

}
$class(BagInfo, "ddt.data.BagInfo", {
  fields(this: BagInfo) {
    this._type ??= 0;
    this._capability ??= 0;
    this._items ??= null;
    this._changedCount = 0;
    this._changedSlots ??= null;
    this.NUMBER = 1.0;
    this._changedSlots = new Dictionary();
  },
  describe: "c:NUMBER:Number;a:BagType:int:readonly;a:items:road7th.data::DictionaryData:readwrite;a:itemNumber:int:readonly",
});
