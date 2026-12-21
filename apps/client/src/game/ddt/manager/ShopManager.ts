// Gerado de `ddt/manager/ShopManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $each, $init, $is, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { SocketManager } from "./SocketManager";
import { CrazyTankSocketEvent } from "../events/CrazyTankSocketEvent";
import { ShopItemInfo } from "../data/goods/ShopItemInfo";
import { PlayerManager } from "./PlayerManager";
import { EquipType } from "../data/EquipType";
import { StateManager } from "./StateManager";
import { StateType } from "../states/StateType";
import { GemstoneManager } from "../../gemstone/GemstoneManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { ShopType } from "../data/ShopType";
import { URLVariables } from "@ddt/flash/net/URLVariables";
import { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";
import { LoaderManager } from "../../com/pickgliss/loader/LoaderManager";
import { PathManager } from "./PathManager";
import { LanguageMgr } from "./LanguageMgr";
import { ShopItemDisCountAnalyzer } from "../data/analyze/ShopItemDisCountAnalyzer";
import type { DictionaryData } from "../../road7th/data/DictionaryData";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";
import type { ShopItemAnalyzer } from "../data/analyze/ShopItemAnalyzer";
import type { ShopItemSortAnalyzer } from "../data/analyze/ShopItemSortAnalyzer";
import type { ShopCarItemInfo } from "../data/goods/ShopCarItemInfo";
import type { SelfInfo } from "../data/player/SelfInfo";
import type { ItemPrice } from "../data/goods/ItemPrice";
import type { PackageIn } from "../../road7th/comm/PackageIn";

export class ShopManager extends EventDispatcher {
  declare initialized: boolean;
  declare _shopGoods: DictionaryData;
  declare _shopSortList: Dictionary;
  declare _shopRealTimesDisCountGoods: Dictionary;

  static _instance: ShopManager = null;

  constructor(param1: SingletonEnfocer) {
    super();
    $init(this);
  }

  static get Instance(): ShopManager {
    if (ShopManager._instance == null) {
      ShopManager._instance = new ShopManager(new SingletonEnfocer());
    }
    return ShopManager._instance;
  }

  setup(param1: ShopItemAnalyzer): void {
    this._shopGoods = param1.shopinfolist;
    this.initialized = true;
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.GOODS_COUNT, $m(this, "__updateGoodsCount"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.REALlTIMES_ITEMS_BY_DISCOUNT, $m(this, "__updateGoodsDisCount"));
  }

  updateShopGoods(param1: ShopItemAnalyzer): void {
    this._shopGoods = param1.shopinfolist;
  }

  sortShopItems(param1: ShopItemSortAnalyzer): void {
    this._shopSortList = param1.shopSortedGoods;
  }

  getResultPages(param1: number, param2: number = 8): number {
    param1 |= 0; param2 |= 0;
    var _loc3_: ShopItemInfo[] = this.getValidGoodByType(param1);
    return int(Math.ceil(_loc3_.length / param2));
  }

  buyIt(param1: any[]): any[] {
    var _loc8_: ShopCarItemInfo = null;
    var _loc2_: SelfInfo = PlayerManager.Instance.Self;
    var _loc3_: any[] = [];
    var _loc4_: number = int(_loc2_.Gold);
    var _loc5_: number = int(_loc2_.Money);
    var _loc6_: number = int(_loc2_.Gift);
    var _loc7_: number = int(_loc2_.medal);
    for (_loc8_ of $each(param1)) {
      if (_loc4_ >= _loc8_.getItemPrice(_loc8_.currentBuyType).goldValue && _loc5_ >= _loc8_.getItemPrice(_loc8_.currentBuyType).moneyValue && _loc6_ >= _loc8_.getItemPrice(_loc8_.currentBuyType).giftValue && _loc7_ >= _loc8_.getItemPrice(_loc8_.currentBuyType).medalValue) {
        _loc4_ -= _loc8_.getItemPrice(_loc8_.currentBuyType).goldValue;
        _loc5_ -= _loc8_.getItemPrice(_loc8_.currentBuyType).moneyValue;
        _loc6_ -= _loc8_.getItemPrice(_loc8_.currentBuyType).giftValue;
        _loc7_ -= _loc8_.getItemPrice(_loc8_.currentBuyType).medalValue;
        _loc3_.push(_loc8_);
      }
    }
    return _loc3_;
  }

  giveGift(param1: any[], param2: SelfInfo): any[] {
    var _loc5_: ItemPrice = null;
    var _loc6_: ShopCarItemInfo = null;
    var _loc3_: any[] = [];
    var _loc4_: number = int(param2.Money);
    for (_loc6_ of $each(param1)) {
      _loc5_ = _loc6_.getItemPrice(_loc6_.currentBuyType);
      if (_loc4_ >= _loc5_.moneyValue && _loc5_.giftValue == 0 && _loc5_.goldValue == 0 && _loc5_.getOtherValue(EquipType.MEDAL) == 0) {
        _loc4_ -= _loc5_.moneyValue;
        _loc3_.push(_loc6_);
      }
    }
    return _loc3_;
  }

  __updateGoodsCount(param1: CrazyTankSocketEvent): void {
    var _loc10_: number = 0;
    var _loc11_: number = 0;
    var _loc12_: ShopItemInfo = null;
    var _loc13_: number = 0;
    var _loc14_: number = 0;
    var _loc15_: ShopItemInfo = null;
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: number = StateManager.currentStateType == StateType.CONSORTIA ? int(int(2)) : int(int(1));
    var _loc4_: number = _loc2_.readInt();
    var _loc5_: number = 0;
    while (_loc5_ < _loc4_) {
      _loc10_ = _loc2_.readInt();
      _loc11_ = _loc2_.readInt();
      _loc12_ = this.getShopItemByGoodsID(_loc10_);
      if (_loc12_ && _loc3_ == 1) {
        _loc12_.LimitCount = _loc11_;
      }
      _loc5_++;
    }
    var _loc6_: number = _loc2_.readInt();
    var _loc7_: number = _loc2_.readInt();
    var _loc8_: number = 0;
    while (_loc8_ < _loc7_) {
      _loc13_ = _loc2_.readInt();
      _loc14_ = _loc2_.readInt();
      _loc15_ = this.getShopItemByGoodsID(_loc13_);
      if (_loc15_ && _loc3_ == 2 && _loc6_ == PlayerManager.Instance.Self.ConsortiaID) {
        _loc15_.LimitCount = _loc14_;
      }
      _loc8_++;
    }
    var _loc9_: number = _loc2_.readInt();
    GemstoneManager.Instance.upDataFitCount();
  }

  getShopItemByGoodsID(param1: number): ShopItemInfo {
    param1 |= 0;
    var _loc2_: ShopItemInfo = null;
    for (_loc2_ of $each(this._shopGoods)) {
      if (_loc2_.GoodsID == param1) {
        return this.usediscountGoodsByID(_loc2_);
      }
    }
    return null;
  }

  getCloneShopItemByGoodsID(param1: number): ShopItemInfo {
    param1 |= 0;
    var _loc3_: ShopItemInfo = null;
    var _loc2_: ShopItemInfo = null;
    for (_loc3_ of $each(this._shopGoods)) {
      if (_loc3_.GoodsID == param1) {
        _loc2_ = new ShopItemInfo(_loc3_.GoodsID, _loc3_.GoodsID);
        ObjectUtils.copyProperties(_loc2_, _loc3_);
        break;
      }
    }
    return _loc2_;
  }

  getValidSortedGoodsByType(param1: number, param2: number, param3: number = 8): ShopItemInfo[] {
    param1 |= 0; param2 |= 0; param3 |= 0;
    var _loc7_: number = 0;
    var _loc8_: number = 0;
    var _loc9_: number = 0;
    var _loc4_: ShopItemInfo[] = [];
    var _loc5_: ShopItemInfo[] = this.getValidGoodByType(param1);
    var _loc6_: number = int(Math.ceil(_loc5_.length / param3));
    if (param2 > 0 && param2 <= _loc6_) {
      _loc7_ = 0 + param3 * (param2 - 1);
      _loc8_ = int(Math.min(_loc5_.length - _loc7_, 8));
      _loc9_ = 0;
      while (_loc9_ < _loc8_) {
        _loc4_.push(_loc5_[_loc7_ + _loc9_]);
        _loc9_++;
      }
    }
    return this.usediscountgoods(_loc4_);
  }

  getGoodsByType(param1: number): ShopItemInfo[] {
    param1 |= 0;
    return this.usediscountgoods($as(this._shopSortList.get(param1), "Vector"));
  }

  getValidGoodByType(param1: number): ShopItemInfo[] {
    param1 |= 0;
    var _loc4_: ShopItemInfo = null;
    var _loc2_: ShopItemInfo[] = [];
    var _loc3_: ShopItemInfo[] = this._shopSortList.get(param1);
    for (_loc4_ of $each(_loc3_)) {
      if (_loc4_.isValid) {
        _loc2_.push(_loc4_);
      }
    }
    return this.usediscountgoods(_loc2_);
  }

  consortiaShopLevelTemplates(param1: number): ShopItemInfo[] {
    param1 |= 0;
    return this.usediscountgoods($as(this._shopSortList.get(ShopType.GUILD_SHOP_1 + param1 - 1), "Vector"));
  }

  canAddPrice(param1: number): boolean {
    param1 |= 0;
    if (!this.getGoodsByTemplateID(param1) || !this.getGoodsByTemplateID(param1).IsContinue) {
      return false;
    }
    if (this.getShopRechargeItemByTemplateId(param1).length <= 0) {
      return false;
    }
    return true;
  }

  getShopRechargeItemByTemplateId(param1: number): any[] {
    param1 |= 0;
    var _loc4_: ShopItemInfo = null;
    var _loc5_: ShopItemInfo = null;
    var _loc6_: ShopItemInfo = null;
    var _loc2_: ShopItemInfo[] = this._shopSortList.get(ShopType.RECHARGE);
    var _loc3_: any[] = [];
    for (_loc4_ of $each(this._shopSortList.get(ShopType.RECHARGE))) {
      if (_loc4_.TemplateID == param1 && _loc4_.IsContinue) {
        _loc3_.push(_loc4_);
      }
    }
    if (_loc3_.length > 0) {
      return _loc3_;
    }
    for (_loc5_ of $each(this._shopGoods)) {
      if (_loc5_.TemplateID == param1 && _loc5_.getItemPrice(1).moneyValue > 0 && _loc5_.IsContinue) {
        _loc3_.push(_loc5_);
      }
    }
    for (_loc6_ of $each(this._shopGoods)) {
      if (_loc6_.TemplateID == param1 && _loc6_.getItemPrice(1).giftValue > 0 && _loc6_.IsContinue) {
        _loc3_.push(_loc6_);
      }
    }
    for (var item7 of $each(this._shopGoods)) {
      if (item7.TemplateID == param1 && item7.getItemPrice(1).medalValue > 0 && item7.IsContinue) {
        _loc3_.push(item7);
      }
    }
    return this.usediscountgoodsByArr(_loc3_);
  }

  getMoneyShopItemByTemplateID(param1: number, param2: boolean = false): ShopItemInfo {
    param1 |= 0;
    var _loc3_: any[] = null;
    var _loc4_: number = 0;
    var _loc5_: ShopItemInfo[] = null;
    var _loc6_: ShopItemInfo = null;
    var _loc7_: ShopItemInfo = null;
    if (param2) {
      _loc3_ = this.getType(ShopType.MALE_TYPE).concat(this.getType(ShopType.FEMALE_TYPE));
      for (_loc4_ of $each(_loc3_)) {
        _loc5_ = this.getValidGoodByType(_loc4_);
        for (_loc6_ of $each(_loc5_)) {
          if (_loc6_.TemplateID == param1 && _loc6_.getItemPrice(1).moneyValue > 0) {
            return this.usediscountGoodsByID(_loc6_);
          }
        }
      }
    }
    else {
      for (_loc7_ of $each(this._shopGoods)) {
        if (_loc7_.TemplateID == param1 && _loc7_.getItemPrice(1).moneyValue > 0) {
          if (_loc7_.isValid) {
            return this.usediscountGoodsByID(_loc7_);
          }
        }
      }
    }
    return null;
  }

  getMoneyShopItemByTemplateIDForGiftSystem(param1: number): ShopItemInfo {
    param1 |= 0;
    var _loc2_: ShopItemInfo = null;
    for (_loc2_ of $each(this._shopGoods)) {
      if (_loc2_.TemplateID == param1) {
        return this.usediscountGoodsByID(_loc2_);
      }
    }
    return null;
  }

  getGoodsByTemplateID(param1: number): ShopItemInfo {
    param1 |= 0;
    var _loc2_: ShopItemInfo = null;
    for (_loc2_ of $each(this._shopGoods)) {
      if (_loc2_.TemplateID == param1) {
        return this.usediscountGoodsByID(_loc2_);
      }
    }
    return null;
  }

  getGiftShopItemByTemplateID(param1: number, param2: boolean = false): ShopItemInfo {
    param1 |= 0;
    var _loc3_: any[] = null;
    var _loc4_: number = 0;
    var _loc5_: ShopItemInfo[] = null;
    var _loc6_: ShopItemInfo = null;
    var _loc7_: ShopItemInfo = null;
    if (param2) {
      _loc3_ = this.getType(ShopType.MALE_TYPE).concat(this.getType(ShopType.FEMALE_TYPE));
      for (_loc4_ of $each(_loc3_)) {
        _loc5_ = this.getValidGoodByType(_loc4_);
        for (_loc6_ of $each(_loc5_)) {
          if (_loc6_.TemplateID == param1) {
            if (_loc6_.getItemPrice(1).giftValue > 0) {
              return this.usediscountGoodsByID(_loc6_);
            }
          }
        }
      }
    }
    else {
      for (_loc7_ of $each(this._shopGoods)) {
        if (_loc7_.TemplateID == param1 && _loc7_.getItemPrice(1).giftValue > 0) {
          if (_loc7_.isValid) {
            return this.usediscountGoodsByID(_loc7_);
          }
        }
      }
    }
    return null;
  }

  getType(param1: any): any[] {
    var _loc3_: any = undefined;
    var _loc2_: any[] = [];
    if ($is(param1, "Array")) {
      for (_loc3_ of $each(param1)) {
        _loc2_ = _loc2_.concat(this.getType(_loc3_));
      }
    }
    else {
      _loc2_.push(param1);
    }
    return _loc2_;
  }

  getMedalShopItemByTemplateID(param1: number, param2: boolean = false): ShopItemInfo {
    param1 |= 0;
    var _loc3_: any[] = null;
    var _loc4_: number = 0;
    var _loc5_: ShopItemInfo[] = null;
    var _loc6_: ShopItemInfo = null;
    var _loc7_: ShopItemInfo = null;
    if (param2) {
      _loc3_ = this.getType(ShopType.MALE_TYPE).concat(this.getType(ShopType.FEMALE_TYPE));
      for (_loc4_ of $each(_loc3_)) {
        _loc5_ = this.getValidGoodByType(_loc4_);
        for (_loc6_ of $each(_loc5_)) {
          if (_loc6_.TemplateID == param1 && _loc6_.getItemPrice(1).medalValue > 0) {
            return this.usediscountGoodsByID(_loc6_);
          }
        }
      }
    }
    else {
      for (_loc7_ of $each(this._shopGoods)) {
        if (_loc7_.TemplateID == param1 && _loc7_.getItemPrice(1).medalValue > 0) {
          if (_loc7_.isValid) {
            return $as(this.usediscountGoodsByID(_loc7_), ShopItemInfo);
          }
        }
      }
    }
    return null;
  }

  getGoldShopItemByTemplateID(param1: number): ShopItemInfo {
    param1 |= 0;
    var _loc2_: ShopItemInfo = null;
    for (_loc2_ of $each(this._shopSortList.get(ShopType.ROOM_PROP))) {
      if (_loc2_.TemplateID == param1) {
        if (_loc2_.isValid) {
          return $as(this.usediscountGoodsByID(_loc2_), ShopItemInfo);
        }
      }
    }
    return null;
  }

  moneyGoods(param1: any[], param2: SelfInfo): any[] {
    var _loc4_: ItemPrice = null;
    var _loc5_: ShopCarItemInfo = null;
    var _loc3_: any[] = [];
    for (_loc5_ of $each(param1)) {
      _loc4_ = _loc5_.getItemPrice(_loc5_.currentBuyType);
      if (_loc4_.moneyValue > 0) {
        _loc3_.push(_loc5_);
      }
    }
    return _loc3_;
  }

  buyLeastGood(param1: any[], param2: SelfInfo): boolean {
    var _loc3_: ShopCarItemInfo = null;
    for (_loc3_ of $each(param1)) {
      if (param2.Gold >= _loc3_.getItemPrice(_loc3_.currentBuyType).goldValue && param2.Money >= _loc3_.getItemPrice(_loc3_.currentBuyType).moneyValue && param2.Gift >= _loc3_.getItemPrice(_loc3_.currentBuyType).giftValue && param2.medal >= _loc3_.getItemPrice(_loc3_.currentBuyType).getOtherValue(EquipType.MEDAL)) {
        return true;
      }
    }
    return false;
  }

  getDesignatedAllShopItem(param1: any[]): ShopItemInfo[] {
    var _loc4_: number = 0;
    var _loc2_: ShopItemInfo[] = [];
    var _loc3_: number = 0;
    while (_loc3_ < param1.length) {
      _loc4_ = int(param1[_loc3_]);
      _loc2_ = _loc2_.concat(this.getGoodsByType(_loc4_));
      _loc3_++;
    }
    return this.usediscountgoods(_loc2_);
  }

  fuzzySearch(param1: ShopItemInfo[], param2: string): ShopItemInfo[] {
    var _loc4_: ShopItemInfo = null;
    var _loc5_: number = 0;
    var _loc6_: boolean = false;
    var _loc7_: ShopItemInfo = null;
    var _loc3_: ShopItemInfo[] = [];
    for (_loc4_ of $each(param1)) {
      if (_loc4_.isValid && _loc4_.TemplateInfo) {
        _loc5_ = _loc4_.TemplateInfo.Name.indexOf(param2);
        if (_loc5_ > -1) {
          _loc6_ = true;
          for (_loc7_ of $each(_loc3_)) {
            if (_loc7_.GoodsID == _loc4_.GoodsID) {
              _loc6_ = false;
            }
          }
          if (_loc6_) {
            _loc3_.push(_loc4_);
          }
        }
      }
    }
    return this.usediscountgoods(_loc3_);
  }

  usediscountgoods(param1: ShopItemInfo[]): ShopItemInfo[] {
    var _loc4_: ShopItemInfo = null;
    var _loc5_: ShopItemInfo = null;
    var _loc2_: ShopItemInfo[] = param1.concat();
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_.length) {
      _loc4_ = _loc2_[_loc3_];
      for (_loc5_ of $each(this._shopRealTimesDisCountGoods)) {
        if (_loc5_.isValid && _loc4_.GoodsID == _loc5_.GoodsID) {
          _loc2_[_loc3_] = _loc5_;
          break;
        }
      }
      _loc3_++;
    }
    return _loc2_;
  }

  usediscountgoodsByArr(param1: any[]): any[] {
    var _loc4_: ShopItemInfo = null;
    var _loc5_: ShopItemInfo = null;
    var _loc2_: any[] = param1.concat();
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_.length) {
      _loc4_ = _loc2_[_loc3_];
      for (_loc5_ of $each(this._shopRealTimesDisCountGoods)) {
        if (_loc5_.isValid && _loc4_.GoodsID == _loc5_.GoodsID) {
          _loc2_[_loc3_] = _loc5_;
          break;
        }
      }
      _loc3_++;
    }
    return _loc2_;
  }

  usediscountGoodsByID(param1: ShopItemInfo): ShopItemInfo {
    var _loc2_: ShopItemInfo = null;
    for (_loc2_ of $each(this._shopRealTimesDisCountGoods)) {
      if (_loc2_.isValid && param1.GoodsID == _loc2_.GoodsID) {
        return _loc2_;
      }
    }
    return param1;
  }

  __updateGoodsDisCount(param1: CrazyTankSocketEvent): void {
    var _loc2_: URLVariables = new URLVariables();
    $dset(_loc2_, "rnd", Math.random());
    var _loc3_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("ShopCheapItemList.ashx"), BaseLoader.REQUEST_LOADER, _loc2_);
    _loc3_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.ShopDisCountRealTimesFailure");
    _loc3_.analyzer = new ShopItemDisCountAnalyzer($m(ShopManager.Instance, "updateRealTimesItemsByDisCount"), false);
    LoaderManager.Instance.startLoad(_loc3_);
  }

  updateRealTimesItemsByDisCount(param1: ShopItemDisCountAnalyzer): void {
    this._shopRealTimesDisCountGoods = param1.shopDisCountGoods;
  }

  getShopItemByTemplateID(param1: number, param2: number): ShopItemInfo {
    param1 |= 0; param2 |= 0;
    var _loc3_: ShopItemInfo = null;
    var _loc4_: ShopItemInfo = null;
    var _loc5_: ShopItemInfo = null;
    switch (param2) {
      case 1:
        for (_loc3_ of $each(this._shopGoods)) {
          if (_loc3_.TemplateID == param1 && _loc3_.getItemPrice(1).hardCurrencyValue > 0) {
            if (_loc3_.isValid) {
              return _loc3_;
            }
          }
        }
        break;
      case 2:
        for (_loc4_ of $each(this._shopGoods)) {
          if (_loc4_.TemplateID == param1 && _loc4_.getItemPrice(1).gesteValue > 0) {
            if (_loc4_.isValid) {
              return _loc4_;
            }
          }
        }
        break;
      case 3:
        return this.getMoneyShopItemByTemplateID(param1);
      case 5:
        for (_loc5_ of $each(this._shopGoods)) {
          if (_loc5_.TemplateID == param1 && _loc5_.getItemPrice(1).scoreValue > 0) {
            if (_loc5_.isValid) {
              return _loc5_;
            }
          }
        }
    }
    return null;
  }

  getDisCountValidGoodByType(param1: number): ShopItemInfo[] {
    param1 |= 0;
    var loc3: DictionaryData = null;
    var loc4: ShopItemInfo = null;
    var loc5: ShopItemInfo = null;
    var loc6: ShopItemInfo = null;
    var loc7: ShopItemInfo = null;
    var loc2: ShopItemInfo[] = [];
    if (param1 != 1) {
      loc3 = this._shopRealTimesDisCountGoods.get(param1);
      if (loc3) {
        for (loc4 of $each(loc3.list)) {
          if (loc4.isValid && loc4.TemplateInfo.CategoryID != EquipType.GIFTGOODS) {
            loc2.push(loc4);
          }
        }
      }
      return loc2;
    }
    if (param1 == 1) {
      loc3 = this._shopRealTimesDisCountGoods.get(param1);
      if (loc3) {
        for (loc5 of $each(loc3.list)) {
          if (loc5.isValid && loc5.TemplateInfo.CategoryID != EquipType.GIFTGOODS) {
            loc2.push(loc5);
          }
        }
      }
      loc3 = this._shopRealTimesDisCountGoods.get(8);
      if (loc3) {
        for (loc6 of $each(loc3.list)) {
          if (loc6.isValid && loc6.TemplateInfo.CategoryID != EquipType.GIFTGOODS) {
            loc2.push(loc6);
          }
        }
      }
      loc3 = this._shopRealTimesDisCountGoods.get(9);
      if (loc3) {
        for (loc7 of $each(loc3.list)) {
          if (loc7.isValid && loc7.TemplateInfo.CategoryID != EquipType.GIFTGOODS) {
            loc2.push(loc7);
          }
        }
      }
      return loc2;
    }
    return loc2;
  }

}
$class(ShopManager, "ddt.manager.ShopManager", {
  fields(this: ShopManager) {
    this.initialized = false;
    this._shopGoods ??= null;
    this._shopSortList ??= null;
    this._shopRealTimesDisCountGoods ??= null;
  },
  describe: "v:initialized:Boolean",
});

class SingletonEnfocer {
  constructor() {
    $init(this);
  }

}
$class(SingletonEnfocer, "ddt.manager.SingletonEnfocer");
