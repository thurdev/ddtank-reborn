// Gerado de `shop/ShopModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $is, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { DictionaryData } from "../road7th/data/DictionaryData";
import { PlayerInfo } from "../ddt/data/player/PlayerInfo";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { PlayerPropertyEvent } from "../ddt/events/PlayerPropertyEvent";
import { BagEvent } from "../ddt/events/BagEvent";
import { ShopCarItemInfo } from "../ddt/data/goods/ShopCarItemInfo";
import { ShopEvent } from "./ShopEvent";
import { Event } from "@ddt/flash/events/Event";
import { ShopManager } from "../ddt/manager/ShopManager";
import { ShopType } from "../ddt/data/ShopType";
import { MessageTipManager } from "../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { ItemPrice } from "../ddt/data/goods/ItemPrice";
import { EquipType } from "../ddt/data/EquipType";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import type { SelfInfo } from "../ddt/data/player/SelfInfo";
import type { ShopItemInfo } from "../ddt/data/goods/ShopItemInfo";
import type { InventoryItemInfo } from "../ddt/data/goods/InventoryItemInfo";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";

export class ShopModel extends EventDispatcher {
  declare leftCarList: any[];
  declare leftManList: any[];
  declare leftWomanList: any[];
  declare _bodyThings: DictionaryData;
  declare _carList: any[];
  declare _currentGift: number;
  declare _currentGold: number;
  declare _currentMedal: number;
  declare _currentMoney: number;
  declare _totalGold: number;
  declare _totalMedal: number;
  declare _totalMoney: number;
  declare _defaultModel: number;
  declare _manMemoryList: any[];
  declare _manModel: PlayerInfo;
  declare _manTempList: any[];
  declare _womanMemoryList: any[];
  declare _womanModel: PlayerInfo;
  declare _womanTempList: any[];
  declare _manHistoryList: any[];
  declare _womanHistoryList: any[];
  declare _self: SelfInfo;
  declare _sex: boolean;
  declare _totalGift: number;
  declare maleCollocation: any[];
  declare femaleCollocation: any[];

  static DEFAULT_MAN_STYLE: string = "1101,2101,3101,4101,5101,6101,7001,13101,15001";
  static DEFAULT_WOMAN_STYLE: string = "1201,2201,3201,4201,5201,6201,7002,13201,15001";
  static readonly SHOP_CART_MAX_LENGTH: number = 20;

  constructor() {
    super();
    $init(this);
    this._self = PlayerManager.Instance.Self;
    this._womanModel = new PlayerInfo();
    this._manModel = new PlayerInfo();
    this._womanTempList = [];
    this._manTempList = [];
    this._carList = [];
    this._manMemoryList = [];
    this._womanMemoryList = [];
    this._manHistoryList = [];
    this._womanHistoryList = [];
    this._totalGold = 0;
    this._totalMoney = 0;
    this._totalGift = 0;
    this._totalMedal = 0;
    this._defaultModel = 1;
    this.init();
    this.fittingSex = this._self.Sex;
    this._self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__styleChange"));
    this._self.Bag.addEventListener(BagEvent.UPDATE, $m(this, "__bagChange"));
    this.initRandom();
  }

  removeLatestItem(): void {
    var _loc4_: any[] = null;
    var _loc5_: ShopCarItemInfo = null;
    var _loc6_: any[] = null;
    var _loc7_: ShopCarItemInfo = null;
    var _loc8_: number = 0;
    var _loc1_: any[] = !!this._sex ? this._manTempList : this._womanTempList;
    if (this.currentHistoryList.length > 0) {
      _loc4_ = this.currentHistoryList.pop();
      for (_loc5_ of $each(_loc4_)) {
        this.removeTempEquip(_loc5_);
      }
    }
    var _loc3_: number = this.currentHistoryList.length - 1;
    while (_loc3_ > -1) {
      _loc6_ = this.currentHistoryList[_loc3_];
      for (_loc7_ of $each(_loc6_)) {
        _loc8_ = this.currentTempListHasItem(_loc7_.TemplateInfo.CategoryID);
        if (_loc8_ <= -1) {
          this.currentTempList.push(_loc7_);
          this.dispatchEvent(new ShopEvent(ShopEvent.ADD_TEMP_EQUIP, _loc7_));
          _loc7_.addEventListener(Event.CHANGE, $m(this, "__onItemChange"));
        }
      }
      _loc3_--;
    }
    this.updateCost();
  }

  currentTempListHasItem(param1: number): number {
    param1 |= 0;
    var _loc3_: ShopCarItemInfo = null;
    var _loc2_: any[] = this.currentTempList;
    for (_loc3_ of $each(_loc2_)) {
      if (_loc3_.TemplateInfo.CategoryID == param1) {
        return _loc2_.indexOf(_loc3_);
      }
    }
    return -1;
  }

  get currentHistoryList(): any[] {
    return !!this._sex ? this._manHistoryList : this._womanHistoryList;
  }

  initRandom(): void {
    this.maleCollocation = [];
    this.femaleCollocation = [];
    this.maleCollocation.push(ShopManager.Instance.getValidGoodByType(ShopType.MONEY_M_CLOTH));
    this.maleCollocation.push(ShopManager.Instance.getValidGoodByType(ShopType.MONEY_M_HAT));
    this.maleCollocation.push(ShopManager.Instance.getValidGoodByType(ShopType.MONEY_M_GLASS));
    this.maleCollocation.push(ShopManager.Instance.getValidGoodByType(ShopType.MONEY_M_HAIR));
    this.maleCollocation.push(ShopManager.Instance.getValidGoodByType(ShopType.MONEY_M_EYES));
    this.maleCollocation.push(ShopManager.Instance.getValidGoodByType(ShopType.MONEY_M_WING));
    this.maleCollocation.push(ShopManager.Instance.getValidGoodByType(ShopType.MONEY_M_LIANSHI));
    this.femaleCollocation.push(ShopManager.Instance.getValidGoodByType(ShopType.MONEY_F_CLOTH));
    this.femaleCollocation.push(ShopManager.Instance.getValidGoodByType(ShopType.MONEY_F_HAT));
    this.femaleCollocation.push(ShopManager.Instance.getValidGoodByType(ShopType.MONEY_F_GLASS));
    this.femaleCollocation.push(ShopManager.Instance.getValidGoodByType(ShopType.MONEY_F_HAIR));
    this.femaleCollocation.push(ShopManager.Instance.getValidGoodByType(ShopType.MONEY_F_EYES));
    this.femaleCollocation.push(ShopManager.Instance.getValidGoodByType(ShopType.MONEY_F_WING));
    this.femaleCollocation.push(ShopManager.Instance.getValidGoodByType(ShopType.MONEY_F_LIANSHI));
  }

  random(): void {
    var _loc3_: ShopItemInfo[] = null;
    var _loc4_: number = 0;
    var _loc1_: any[] = !!this._sex ? this.maleCollocation : this.femaleCollocation;
    var _loc2_: any[] = [];
    for (_loc3_ of $each(_loc1_)) {
      _loc4_ = int(Math.floor(Math.random() * _loc3_.length));
      _loc2_.push(this.fillToShopCarInfo(_loc3_[_loc4_]));
    }
    this.addTempEquip(_loc2_);
    this.updateCost();
  }

  get Self(): SelfInfo {
    return this._self;
  }

  isCarListMax(): boolean {
    return this._carList.length + this._manTempList.length + this._womanTempList.length >= ShopModel.SHOP_CART_MAX_LENGTH;
  }

  addTempEquip(param1: any): boolean {
    var _loc3_: any[] = null;
    var _loc4_: any[] = null;
    var _loc5_: ShopItemInfo = null;
    var _loc6_: number = 0;
    var _loc7_: ShopCarItemInfo = null;
    var _loc8_: number = 0;
    var _loc9_: ShopCarItemInfo = null;
    var _loc2_: boolean = this.isCarListMax();
    if (_loc2_) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("shop.ShopIIModel.car"));
      return _loc2_;
    }
    if ($is(param1, "Array")) {
      _loc3_ = $as(param1, "Array");
      _loc4_ = [];
      for (_loc5_ of $each(_loc3_)) {
        _loc6_ = this.currentTempListHasItem(_loc5_.TemplateInfo.CategoryID);
        if (_loc6_ > -1) {
          this.currentTempList.splice(_loc6_, 1);
        }
        _loc7_ = this.fillToShopCarInfo(_loc5_);
        _loc7_.dressing = true;
        _loc7_.ModelSex = this.currentModel.Sex;
        this.currentTempList.push(_loc7_);
        this.dispatchEvent(new ShopEvent(ShopEvent.ADD_TEMP_EQUIP, _loc7_));
        this.updateCost();
        _loc7_.addEventListener(Event.CHANGE, $m(this, "__onItemChange"));
        _loc4_.push(_loc7_);
      }
      this.currentHistoryList.push(_loc4_);
    }
    else {
      _loc8_ = this.currentTempListHasItem(param1.TemplateInfo.CategoryID);
      if (_loc8_ > -1) {
        this.currentTempList.splice(_loc8_, 1);
      }
      _loc9_ = this.fillToShopCarInfo(param1);
      _loc9_.dressing = true;
      _loc9_.ModelSex = this.currentModel.Sex;
      this.currentTempList.push(_loc9_);
      this.dispatchEvent(new ShopEvent(ShopEvent.ADD_TEMP_EQUIP, _loc9_));
      this.updateCost();
      _loc9_.addEventListener(Event.CHANGE, $m(this, "__onItemChange"));
      this.currentHistoryList.push([_loc9_]);
    }
    return !_loc2_;
  }

  addToShoppingCar(param1: ShopCarItemInfo): void {
    if (this.isCarListMax()) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("shop.ShopIIModel.car"));
      return;
    }
    if (this.isOverCount(param1)) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("shop.ShopIIModel.GoodsNumberLimit"));
      return;
    }
    this._carList.push(param1);
    this.updateCost();
    param1.addEventListener(Event.CHANGE, $m(this, "__onItemChange"));
    this.dispatchEvent(new ShopEvent(ShopEvent.ADD_CAR_EQUIP, param1));
  }

  __onItemChange(param1: Event): void {
    this.updateCost();
  }

  isOverCount(param1: ShopItemInfo): boolean {
    var _loc5_: ShopCarItemInfo = null;
    var _loc2_: number = 0;
    var _loc3_: any[] = this.allItems;
    var _loc4_: number = 0;
    while (_loc4_ < _loc3_.length) {
      _loc5_ = $as(_loc3_[_loc4_], ShopCarItemInfo);
      if (param1.TemplateID == _loc5_.TemplateID) {
        _loc2_++;
      }
      _loc4_++;
    }
    return _loc2_ >= param1.LimitCount && param1.LimitCount != -1 ? Boolean(Boolean(true)) : Boolean(Boolean(false));
  }

  get allItems(): any[] {
    return this._carList.concat(this._manTempList).concat(this._womanTempList);
  }

  get allItemsCount(): number {
    return this._carList.length + this._manTempList.length + this._womanTempList.length;
  }

  calcPrices(param1: any[]): any[] {
    var _loc2_: ItemPrice = new ItemPrice(null, null, null);
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    var _loc7_: number = 0;
    while (_loc7_ < param1.length) {
      _loc2_.addItemPrice(param1[_loc7_].getCurrentPrice());
      _loc7_++;
    }
    _loc3_ = _loc2_.goldValue;
    _loc4_ = _loc2_.moneyValue;
    _loc5_ = _loc2_.giftValue;
    _loc6_ = _loc2_.getOtherValue(EquipType.MEDAL);
    return [_loc3_, _loc4_, _loc5_, _loc6_];
  }

  canBuyLeastOneGood(param1: any[]): boolean {
    return ShopManager.Instance.buyLeastGood(param1, this._self);
  }

  canChangSkin(): boolean {
    var _loc1_: any[] = this.currentTempList;
    var _loc2_: number = 0;
    while (_loc2_ < _loc1_.length) {
      if (_loc1_[_loc2_].CategoryID == EquipType.FACE) {
        return true;
      }
      _loc2_++;
    }
    return false;
  }

  checkMoney(param1: number, param2: number, param3: number, param4: number): boolean {
    param1 |= 0; param2 |= 0; param3 |= 0; param4 |= 0;
    if (param1 > 0 && param1 > this._self.Money) {
      return false;
    }
    if (param2 > 0 && param2 > this._self.Gold) {
      return false;
    }
    if (param3 > 0 && param3 > this._self.Gift) {
      return false;
    }
    if (param4 > 0 && param4 > this._self.medal) {
      return false;
    }
    return true;
  }

  clearAllitems(): void {
    this._carList = [];
    this._defaultModel = 1;
    this._manTempList = [];
    this._womanTempList = [];
    this.updateCost();
    this.dispatchEvent(new ShopEvent(ShopEvent.UPDATE_CAR));
    this.init();
  }

  clearCurrentTempList(param1: number = 0): void {
    param1 |= 0;
    var _loc2_: any[] = null;
    if (param1 == 0) {
      _loc2_ = !!this._sex ? this._manTempList : this._womanTempList;
      _loc2_.splice(0, _loc2_.length);
    }
    else if (param1 == 1) {
      this._manTempList.splice(0, this._manTempList.length);
    }
    else if (param1 == 2) {
      this._womanTempList.splice(0, this._womanTempList.length);
    }
    this.updateCost();
    this.dispatchEvent(new ShopEvent(ShopEvent.UPDATE_CAR));
    this.init();
  }

  clearLeftList(): void {
    this.leftCarList = [];
    this.leftManList = [];
    this.leftWomanList = [];
  }

  get currentGift(): number {
    var _loc1_: any[] = this.calcPrices(this.currentTempList);
    this._currentGift = int(_loc1_[2]);
    return this._currentGift;
  }

  get currentGold(): number {
    var _loc1_: any[] = this.calcPrices(this.currentTempList);
    this._currentGold = int(_loc1_[0]);
    return this._currentGold;
  }

  get currentLeftList(): any[] {
    return !!this._sex ? this.leftManList : this.leftWomanList;
  }

  get currentMedal(): number {
    var _loc1_: any[] = this.calcPrices(this.currentTempList);
    this._currentMedal = int(_loc1_[3]);
    return this._currentMedal;
  }

  get currentMemoryList(): any[] {
    return !!this.currentModel.Sex ? this._manMemoryList : this._womanMemoryList;
  }

  get currentModel(): PlayerInfo {
    return !!this._sex ? this._manModel : this._womanModel;
  }

  get currentMoney(): number {
    var _loc1_: any[] = this.calcPrices(this.currentTempList);
    this._currentMoney = int(_loc1_[1]);
    return this._currentMoney;
  }

  get currentSkin(): string {
    var _loc1_: any[] = this.currentTempList;
    var _loc2_: number = 0;
    while (_loc2_ < _loc1_.length) {
      if (_loc1_[_loc2_].CategoryID == EquipType.FACE) {
        return _loc1_[_loc2_].skin;
      }
      _loc2_++;
    }
    return "";
  }

  get currentTempList(): any[] {
    return !!this._sex ? this._manTempList : this._womanTempList;
  }

  dispose(): void {
    this._self.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__styleChange"));
    this._self.Bag.removeEventListener(BagEvent.UPDATE, $m(this, "__bagChange"));
    this._womanModel = null;
    this._manModel = null;
    this._carList = null;
    this.leftCarList = null;
    this.leftManList = null;
    this.leftWomanList = null;
    this.maleCollocation = null;
    this.femaleCollocation = null;
  }

  get fittingSex(): boolean {
    return this._sex;
  }

  set fittingSex(param1: boolean) {
    var _loc2_: ShopEvent = null;
    if (this._sex != param1) {
      this._sex = param1;
      _loc2_ = new ShopEvent(ShopEvent.FITTINGMODEL_CHANGE, "sexChange");
      this.dispatchEvent(_loc2_);
    }
  }

  hasFreeItems(): boolean {
    var _loc1_: number = 0;
    while (_loc1_ < this.allItems.length) {
      if ((this.allItems[_loc1_] as ShopCarItemInfo).isFreeShopItem()) {
        return true;
      }
      _loc1_++;
    }
    return false;
  }

  get isSelfModel(): boolean {
    return this._sex == this._self.Sex;
  }

  get manModelInfo(): PlayerInfo {
    return this._manModel;
  }

  pickOutLeftItems(param1: any[]): void {
  }

  removeFromShoppingCar(param1: ShopCarItemInfo): void {
    this.removeTempEquip(param1);
    var _loc2_: number = this._carList.indexOf(param1);
    if (_loc2_ != -1) {
      this._carList.splice(_loc2_, 1);
      this.updateCost();
      param1.removeEventListener(Event.CHANGE, $m(this, "__onItemChange"));
      this.dispatchEvent(new ShopEvent(ShopEvent.REMOVE_CAR_EQUIP, param1));
    }
  }

  removeItem(param1: ShopCarItemInfo): void {
    var _loc2_: any[] = null;
    var _loc3_: any[] = null;
    if (this._carList.indexOf(param1) != -1) {
      this._carList.splice(this._carList.indexOf(param1), 1);
      return;
    }
    for (_loc2_ of $each(this._manTempList)) {
      if (_loc2_.indexOf(param1) > -1) {
        if (_loc2_.length > 1) {
          _loc2_.splice(_loc2_.indexOf(param1), 1);
        }
        else {
          this._manTempList.splice(this._manTempList.indexOf(_loc2_), 1);
        }
      }
    }
    for (_loc3_ of $each(this._womanTempList)) {
      if (_loc3_.indexOf(param1) > -1) {
        if (_loc3_.length > 1) {
          _loc3_.splice(_loc3_.indexOf(param1), 1);
        }
        else {
          this._womanTempList.splice(this._womanTempList.indexOf(_loc3_), 1);
        }
      }
    }
  }

  removeTempEquip(param1: ShopCarItemInfo): void {
    var _loc3_: PlayerInfo = null;
    var _loc4_: InventoryItemInfo = null;
    var _loc2_: number = this._manTempList.indexOf(param1);
    if (_loc2_ != -1) {
      this._manTempList.splice(_loc2_, 1);
      _loc3_ = this._manModel;
    }
    else {
      _loc2_ = this._womanTempList.indexOf(param1);
      if (_loc2_ != -1) {
        this._womanTempList.splice(_loc2_, 1);
        _loc3_ = this._womanModel;
      }
    }
    if (_loc3_) {
      _loc4_ = _loc3_.Bag.items.get(param1.place);
      if (_loc4_) {
        if (_loc4_.CategoryID >= 1 && _loc4_.CategoryID <= 6 || param1.CategoryID == EquipType.SUITS || param1.CategoryID == EquipType.WING) {
          _loc3_.setPartStyle(param1.CategoryID, param1.TemplateInfo.NeedSex, _loc4_.TemplateID, _loc4_.Color);
        }
        if (param1.CategoryID == EquipType.FACE) {
          _loc3_.Skin = this._self.Skin;
        }
      }
      else if (EquipType.dressAble(param1.TemplateInfo)) {
        _loc3_.setPartStyle(param1.CategoryID, param1.TemplateInfo.NeedSex);
        if (param1.CategoryID == EquipType.FACE) {
          _loc3_.Skin = "";
        }
      }
      this.dispatchEvent(new ShopEvent(ShopEvent.REMOVE_TEMP_EQUIP, param1, _loc3_));
    }
    this.updateCost();
    param1.removeEventListener(Event.CHANGE, $m(this, "__onItemChange"));
    if (this.currentTempList.length > 0) {
      this.setSelectedEquip(this.currentTempList[this.currentTempList.length - 1]);
    }
  }

  restoreAllItemsOnBody(): void {
    var _loc1_: any[] = null;
    if (this.currentModel.Sex == this._self.Sex && this.currentTempList.length > 0 || this.currentModel.Bag.items != this._bodyThings) {
      _loc1_ = !!this._sex ? this._manTempList : this._womanTempList;
      _loc1_.splice(0, _loc1_.length);
      this.init();
      this.dispatchEvent(new ShopEvent(ShopEvent.FITTINGMODEL_CHANGE));
      this.updateCost();
      this.dispatchEvent(new ShopEvent(ShopEvent.UPDATE_CAR));
    }
  }

  revertToDefalt(): void {
    this.clearAllItemsOnBody();
    this.dispatchEvent(new ShopEvent(ShopEvent.FITTINGMODEL_CHANGE));
    this.updateCost();
    this.dispatchEvent(new ShopEvent(ShopEvent.UPDATE_CAR));
  }

  setSelectedEquip(param1: ShopCarItemInfo): void {
    var _loc2_: any[] = null;
    if ($is(param1, ShopCarItemInfo)) {
      _loc2_ = this.currentTempList;
      if (_loc2_.indexOf(param1) > -1) {
        _loc2_.splice(_loc2_.indexOf(param1), 1);
        _loc2_.push(param1);
      }
      this.dispatchEvent(new ShopEvent(ShopEvent.SELECTEDEQUIP_CHANGE, param1));
    }
  }

  get totalGift(): number {
    return this._totalGift;
  }

  get totalGold(): number {
    return this._totalGold;
  }

  get totalMedal(): number {
    return this._totalMedal;
  }

  get totalMoney(): number {
    return this._totalMoney;
  }

  updateCost(): void {
    this._totalGold = 0;
    this._totalMoney = 0;
    this._totalGift = 0;
    this._totalMedal = 0;
    var _loc1_: any[] = this.calcPrices(this._carList);
    this._totalGold = int(this._totalGold + _loc1_[0]);
    this._totalMoney = int(this._totalMoney + _loc1_[1]);
    this._totalGift = int(this._totalGift + _loc1_[2]);
    this._totalMedal = int(this._totalMedal + _loc1_[3]);
    _loc1_ = this.calcPrices(this._womanTempList);
    this._totalGold = int(this._totalGold + _loc1_[0]);
    this._totalMoney = int(this._totalMoney + _loc1_[1]);
    this._totalGift = int(this._totalGift + _loc1_[2]);
    this._totalMedal = int(this._totalMedal + _loc1_[3]);
    _loc1_ = this.calcPrices(this._manTempList);
    this._totalGold = int(this._totalGold + _loc1_[0]);
    this._totalMoney = int(this._totalMoney + _loc1_[1]);
    this._totalGift = int(this._totalGift + _loc1_[2]);
    this._totalMedal = int(this._totalMedal + _loc1_[3]);
    this.dispatchEvent(new ShopEvent(ShopEvent.COST_UPDATE));
  }

  get womanModelInfo(): PlayerInfo {
    return this._womanModel;
  }

  __bagChange(param1: BagEvent): void {
    var _loc4_: InventoryItemInfo = null;
    var _loc2_: boolean = false;
    var _loc3_: Dictionary = param1.changedSlots;
    for (_loc4_ of $each(_loc3_)) {
      if (_loc4_.Place <= 30) {
        _loc2_ = true;
        break;
      }
    }
    if (!_loc2_) {
      return;
    }
    var _loc5_: PlayerInfo = !!this._self.Sex ? this._manModel : this._womanModel;
    if (this._self.Sex) {
      this._manModel.Bag.items = this._self.Bag.items;
    }
    else {
      this._womanModel.Bag.items = this._self.Bag.items;
    }
    this.dispatchEvent(new ShopEvent(ShopEvent.FITTINGMODEL_CHANGE));
  }

  __styleChange(param1: PlayerPropertyEvent): void {
    var _loc2_: PlayerInfo = null;
    if (this.currentModel && param1.changedProperties.get(PlayerInfo.STYLE)) {
      this._defaultModel = 1;
      _loc2_ = !!this._self.Sex ? this._manModel : this._womanModel;
      if (this._self.Sex) {
        this._manModel.updateStyle(this._self.Sex, this._self.Hide, this._self.getPrivateStyle(), this._self.Colors, this._self.getSkinColor());
        this._womanModel.updateStyle(false, 2222222222, ShopModel.DEFAULT_WOMAN_STYLE, ",,,,,,", "");
        this._manModel.Bag.items = this._self.Bag.items;
      }
      else {
        this._manModel.updateStyle(true, 2222222222, ShopModel.DEFAULT_MAN_STYLE, ",,,,,,", "");
        this._womanModel.updateStyle(this._self.Sex, this._self.Hide, this._self.getPrivateStyle(), this._self.Colors, this._self.getSkinColor());
        this._womanModel.Bag.items = this._self.Bag.items;
      }
      this.dispatchEvent(new ShopEvent(ShopEvent.FITTINGMODEL_CHANGE));
    }
  }

  clearAllItemsOnBody(): void {
    this.saveTriedList();
    this.currentModel.Bag.items = new DictionaryData();
    var _loc1_: any[] = !!this._sex ? this._manTempList : this._womanTempList;
    _loc1_.splice(0, _loc1_.length);
    if (this.currentModel.Sex) {
      this.currentModel.updateStyle(true, 2222222222, ShopModel.DEFAULT_MAN_STYLE, ",,,,,,", "");
    }
    else {
      this.currentModel.updateStyle(false, 2222222222, ShopModel.DEFAULT_WOMAN_STYLE, ",,,,,,", "");
    }
  }

  fillToShopCarInfo(param1: ShopItemInfo): ShopCarItemInfo {
    var _loc2_: ShopCarItemInfo = new ShopCarItemInfo(param1.GoodsID, param1.TemplateID);
    ObjectUtils.copyProperties(_loc2_, param1);
    return _loc2_;
  }

  findEquip(param1: number, param2: any[]): number {
    param1 = +param1;
    var _loc3_: number = 0;
    while (_loc3_ < param2.length) {
      if (param2[_loc3_].TemplateID == param1) {
        return _loc3_;
      }
      _loc3_++;
    }
    return -1;
  }

  init(): void {
    this.initBodyThing();
    if (this._self.Sex) {
      if (this._defaultModel == 1) {
        this._manModel.updateStyle(this._self.Sex, this._self.Hide, this._self.getPrivateStyle(), this._self.Colors, this._self.getSkinColor());
        this._manModel.Bag.items = this._bodyThings;
      }
      else {
        this._manModel.updateStyle(true, 2222222222, ShopModel.DEFAULT_MAN_STYLE, ",,,,,,", "");
        this._manModel.Bag.items = new DictionaryData();
      }
      this._womanModel.updateStyle(false, 2222222222, ShopModel.DEFAULT_WOMAN_STYLE, ",,,,,,", "");
    }
    else {
      this._manModel.updateStyle(true, 2222222222, ShopModel.DEFAULT_MAN_STYLE, ",,,,,,", "");
      if (this._defaultModel == 1) {
        this._womanModel.updateStyle(this._self.Sex, this._self.Hide, this._self.getPrivateStyle(), this._self.Colors, this._self.getSkinColor());
        this._womanModel.Bag.items = this._bodyThings;
      }
      else {
        this._womanModel.updateStyle(false, 2222222222, ShopModel.DEFAULT_WOMAN_STYLE, ",,,,,,", "");
        this._womanModel.Bag.items = new DictionaryData();
      }
    }
    this.dispatchEvent(new ShopEvent(ShopEvent.FITTINGMODEL_CHANGE));
  }

  initBodyThing(): void {
    var _loc1_: InventoryItemInfo = null;
    this._bodyThings = new DictionaryData();
    for (_loc1_ of $each(this._self.Bag.items)) {
      if (_loc1_.Place <= 30) {
        this._bodyThings.add(_loc1_.Place, _loc1_);
      }
    }
  }

  saveTriedList(): void {
    if (this.currentModel.Sex) {
      this._manMemoryList = this.currentTempList.concat();
    }
    else {
      this._womanMemoryList = this.currentTempList.concat();
    }
  }

  getBagItems(param1: number, param2: boolean = false): number {
    param1 |= 0;
    var _loc3_: any[] = [0, 2, 4, 11, 1, 3, 5, 13];
    if (!param2) {
      return _loc3_[param1] != null ? int(int(_loc3_[param1])) : int(int(-1));
    }
    return _loc3_.indexOf(param1);
  }

}
$class(ShopModel, "shop.ShopModel", {
  fields(this: ShopModel) {
    this.leftCarList ??= null;
    this.leftManList ??= null;
    this.leftWomanList ??= null;
    this._bodyThings ??= null;
    this._carList ??= null;
    this._currentGift ??= 0;
    this._currentGold ??= 0;
    this._currentMedal ??= 0;
    this._currentMoney ??= 0;
    this._totalGold ??= 0;
    this._totalMedal ??= 0;
    this._totalMoney ??= 0;
    this._defaultModel ??= 0;
    this._manMemoryList ??= null;
    this._manModel ??= null;
    this._manTempList ??= null;
    this._womanMemoryList ??= null;
    this._womanModel ??= null;
    this._womanTempList ??= null;
    this._manHistoryList ??= null;
    this._womanHistoryList ??= null;
    this._self ??= null;
    this._sex ??= false;
    this._totalGift ??= 0;
    this.maleCollocation ??= null;
    this.femaleCollocation ??= null;
    this.leftCarList = [];
    this.leftManList = [];
    this.leftWomanList = [];
  },
  describe: "v:leftCarList:Array;v:leftManList:Array;v:leftWomanList:Array;a:currentHistoryList:Array:readonly;a:Self:ddt.data.player::SelfInfo:readonly;a:allItems:Array:readonly;a:allItemsCount:int:readonly;a:currentGift:int:readonly;a:currentGold:int:readonly;a:currentLeftList:Array:readonly;a:currentMedal:int:readonly;a:currentMemoryList:Array:readonly;a:currentModel:ddt.data.player::PlayerInfo:readonly;a:currentMoney:int:readonly;a:currentSkin:String:readonly;a:currentTempList:Array:readonly;a:fittingSex:Boolean:readwrite;a:isSelfModel:Boolean:readonly;a:manModelInfo:ddt.data.player::PlayerInfo:readonly;a:totalGift:int:readonly;a:totalGold:int:readonly;a:totalMedal:int:readonly;a:totalMoney:int:readonly;a:womanModelInfo:ddt.data.player::PlayerInfo:readonly",
});
