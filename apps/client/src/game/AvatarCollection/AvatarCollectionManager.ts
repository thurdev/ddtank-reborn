// Gerado de `AvatarCollection/AvatarCollectionManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { AvatarCollectionItemVo } from "./data/AvatarCollectionItemVo";
import { ShopType } from "../ddt/data/ShopType";
import { ShopManager } from "../ddt/manager/ShopManager";
import { SocketManager } from "../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../ddt/events/CrazyTankSocketEvent";
import { AvatarCollectionPackageType } from "./AvatarCollectionPackageType";
import { AvatarCollectionUnitVo } from "./data/AvatarCollectionUnitVo";
import { Event } from "@ddt/flash/events/Event";
import { UIModuleSmallLoading } from "../ddt/view/UIModuleSmallLoading";
import { UIModuleLoader } from "../com/pickgliss/loader/UIModuleLoader";
import { UIModuleEvent } from "../com/pickgliss/events/UIModuleEvent";
import { UIModuleTypes } from "../ddt/data/UIModuleTypes";
import type { DictionaryData } from "../road7th/data/DictionaryData";
import type { ShopItemInfo } from "../ddt/data/goods/ShopItemInfo";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";
import type { AvatarCollectionUnitDataAnalyzer } from "./data/AvatarCollectionUnitDataAnalyzer";
import type { AvatarCollectionItemDataAnalyzer } from "./data/AvatarCollectionItemDataAnalyzer";
import type { PackageIn } from "../road7th/comm/PackageIn";

export class AvatarCollectionManager extends EventDispatcher {
  declare _func: Function;
  declare _funcParams: any[];
  declare _maleItemDic: DictionaryData;
  declare _femaleItemDic: DictionaryData;
  declare _maleItemList: AvatarCollectionItemVo[];
  declare _femaleItemList: AvatarCollectionItemVo[];
  declare _maleUnitList: any[];
  declare _femaleUnitList: any[];
  declare _maleUnitDic: DictionaryData;
  declare _femaleUnitDic: DictionaryData;
  declare _maleShopItemInfoList: ShopItemInfo[];
  declare _femaleShopItemInfoList: ShopItemInfo[];
  declare _isHasCheckedBuy: boolean;

  static readonly REFRESH_VIEW: string = "avatar_collection_refresh_view";
  static _instance: AvatarCollectionManager = null;

  constructor(param1: IEventDispatcher = null) {
    super(param1);
    $init(this);
  }

  static get instance(): AvatarCollectionManager {
    if (AvatarCollectionManager._instance == null) {
      AvatarCollectionManager._instance = new AvatarCollectionManager();
    }
    return AvatarCollectionManager._instance;
  }

  get maleUnitList(): any[] {
    return this._maleUnitList;
  }

  get femaleUnitList(): any[] {
    return this._femaleUnitList;
  }

  getItemListById(param1: number, param2: number): any[] {
    param1 |= 0; param2 |= 0;
    if (param1 == 1) {
      return this._maleItemDic.get(param2).list;
    }
    return this._femaleItemDic.get(param2).list;
  }

  unitListDataSetup(param1: AvatarCollectionUnitDataAnalyzer): void {
    this._maleUnitDic = param1.maleUnitDic;
    this._femaleUnitDic = param1.femaleUnitDic;
    this._maleUnitList = this._maleUnitDic.list;
    this._femaleUnitList = this._femaleUnitDic.list;
  }

  itemListDataSetup(param1: AvatarCollectionItemDataAnalyzer): void {
    this._maleItemDic = param1.maleItemDic;
    this._femaleItemDic = param1.femaleItemDic;
    this._maleItemList = param1.maleItemList;
    this._femaleItemList = param1.femaleItemList;
  }

  initShopItemInfoList(): void {
    var _loc1_: any[] = null;
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc4_: any[] = null;
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    if (!this._maleShopItemInfoList) {
      this._maleShopItemInfoList = [];
      _loc1_ = [ShopType.MONEY_M_CLOTH, ShopType.MONEY_M_HAT, ShopType.MONEY_M_GLASS, ShopType.MONEY_M_HAIR, ShopType.MONEY_M_EYES, ShopType.MONEY_M_LIANSHI];
      _loc2_ = _loc1_.length;
      _loc3_ = 0;
      while (_loc3_ < _loc2_) {
        this._maleShopItemInfoList = this._maleShopItemInfoList.concat(ShopManager.Instance.getValidGoodByType(_loc1_[_loc3_]));
        _loc3_++;
      }
      this._maleShopItemInfoList = this._maleShopItemInfoList.concat(ShopManager.Instance.getDisCountValidGoodByType(1));
    }
    if (!this._femaleShopItemInfoList) {
      this._femaleShopItemInfoList = [];
      _loc4_ = [ShopType.MONEY_F_CLOTH, ShopType.MONEY_F_HAT, ShopType.MONEY_F_GLASS, ShopType.MONEY_F_HAIR, ShopType.MONEY_F_EYES, ShopType.MONEY_F_LIANSHI];
      _loc5_ = _loc4_.length;
      _loc6_ = 0;
      while (_loc6_ < _loc5_) {
        this._femaleShopItemInfoList = this._femaleShopItemInfoList.concat(ShopManager.Instance.getValidGoodByType(_loc4_[_loc6_]));
        _loc6_++;
      }
      this._femaleShopItemInfoList = this._femaleShopItemInfoList.concat(ShopManager.Instance.getDisCountValidGoodByType(1));
    }
  }

  checkItemCanBuy(): void {
    var _loc1_: AvatarCollectionItemVo = null;
    var _loc2_: AvatarCollectionItemVo = null;
    var _loc3_: ShopItemInfo = null;
    var _loc4_: ShopItemInfo = null;
    if (this._isHasCheckedBuy) {
      return;
    }
    for (_loc1_ of $each(this._maleItemList)) {
      _loc1_.canBuyStatus = 0;
      for (_loc3_ of $each(this._maleShopItemInfoList)) {
        if (_loc1_.itemId == _loc3_.TemplateID) {
          _loc1_.canBuyStatus = 1;
          _loc1_.buyPrice = _loc3_.getItemPrice(1).moneyValue;
          _loc1_.isDiscount = _loc3_.isDiscount;
          _loc1_.goodsId = _loc3_.GoodsID;
          break;
        }
      }
    }
    for (_loc2_ of $each(this._femaleItemList)) {
      _loc2_.canBuyStatus = 0;
      for (_loc4_ of $each(this._femaleShopItemInfoList)) {
        if (_loc2_.itemId == _loc4_.TemplateID) {
          _loc2_.canBuyStatus = 1;
          _loc2_.buyPrice = _loc4_.getItemPrice(1).moneyValue;
          _loc2_.isDiscount = _loc4_.isDiscount;
          _loc2_.goodsId = _loc4_.GoodsID;
          break;
        }
      }
    }
    this._isHasCheckedBuy = true;
  }

  getShopItemInfoByItemId(param1: number, param2: number): ShopItemInfo {
    param1 |= 0; param2 |= 0;
    var _loc3_: ShopItemInfo[] = null;
    var _loc4_: ShopItemInfo = null;
    if (param2 == 1) {
      _loc3_ = this._maleShopItemInfoList;
    }
    else {
      _loc3_ = this._femaleShopItemInfoList;
    }
    for (_loc4_ of $each(_loc3_)) {
      if (param1 == _loc4_.TemplateID) {
        return _loc4_;
      }
    }
    return null;
  }

  setup(): void {
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.AVATAR_COLLECTION, $m(this, "pkgHandler"));
  }

  pkgHandler(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: number = _loc2_.readByte();
    switch (_loc3_) {
      case AvatarCollectionPackageType.GET_ALL_INFO:
        this.getAllInfoHandler(_loc2_);
        break;
      case AvatarCollectionPackageType.ACTIVE:
        this.activeHandler(_loc2_);
        break;
      case AvatarCollectionPackageType.DELAY_TIME:
        this.delayTimeHandler(_loc2_);
    }
  }

  getAllInfoHandler(param1: PackageIn): void {
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc6_: AvatarCollectionUnitVo = null;
    var _loc7_: DictionaryData = null;
    var _loc8_: number = 0;
    var _loc9_: number = 0;
    var _loc10_: number = 0;
    var _loc2_: number = param1.readInt();
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_) {
      _loc4_ = param1.readInt();
      _loc5_ = param1.readInt();
      if (_loc5_ == 1) {
        _loc6_ = this._maleUnitDic.get(_loc4_);
        _loc7_ = this._maleItemDic.get(_loc4_);
      }
      else {
        _loc6_ = this._femaleUnitDic.get(_loc4_);
        _loc7_ = this._femaleItemDic.get(_loc4_);
      }
      _loc8_ = param1.readInt();
      _loc9_ = 0;
      while (_loc9_ < _loc8_) {
        _loc10_ = param1.readInt();
        if (_loc7_.get(_loc10_)) {
          ($as(_loc7_.get(_loc10_), AvatarCollectionItemVo)).isActivity = true;
        }
        _loc9_++;
      }
      _loc6_.endTime = param1.readDate();
      _loc3_++;
    }
  }

  activeHandler(param1: PackageIn): void {
    var _loc2_: number = param1.readInt();
    var _loc3_: number = param1.readInt();
    var _loc4_: number = param1.readInt();
    if (_loc4_ == 1) {
      ($as(this._maleItemDic.get(_loc2_)[_loc3_], AvatarCollectionItemVo)).isActivity = true;
    }
    else {
      ($as(this._femaleItemDic.get(_loc2_)[_loc3_], AvatarCollectionItemVo)).isActivity = true;
    }
    this.dispatchEvent(new Event(AvatarCollectionManager.REFRESH_VIEW));
  }

  delayTimeHandler(param1: PackageIn): void {
    var _loc2_: number = param1.readInt();
    var _loc3_: number = param1.readInt();
    if (_loc3_ == 1) {
      ($as(this._maleUnitDic.get(_loc2_), AvatarCollectionUnitVo)).endTime = param1.readDate();
    }
    else {
      ($as(this._femaleUnitDic.get(_loc2_), AvatarCollectionUnitVo)).endTime = param1.readDate();
    }
    this.dispatchEvent(new Event(AvatarCollectionManager.REFRESH_VIEW));
  }

  loadResModule(param1: Function = null, param2: any[] = null): void {
    this._func = param1;
    this._funcParams = param2;
    UIModuleSmallLoading.Instance.progress = 0;
    UIModuleSmallLoading.Instance.show();
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "loadCompleteHandler"));
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "onUimoduleLoadProgress"));
    UIModuleLoader.Instance.addUIModuleImp(UIModuleTypes.AVATAR_COLLECTION);
  }

  onUimoduleLoadProgress(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.AVATAR_COLLECTION) {
      UIModuleSmallLoading.Instance.progress = int(param1.loader.progress * 100);
    }
  }

  loadCompleteHandler(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.AVATAR_COLLECTION) {
      UIModuleSmallLoading.Instance.hide();
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "loadCompleteHandler"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "onUimoduleLoadProgress"));
      if (null != this._func) {
        this._func.apply(null, this._funcParams);
      }
      this._func = null;
      this._funcParams = null;
    }
  }

}
$class(AvatarCollectionManager, "AvatarCollection.AvatarCollectionManager", {
  fields(this: AvatarCollectionManager) {
    this._func ??= null;
    this._funcParams ??= null;
    this._maleItemDic ??= null;
    this._femaleItemDic ??= null;
    this._maleItemList ??= null;
    this._femaleItemList ??= null;
    this._maleUnitList ??= null;
    this._femaleUnitList ??= null;
    this._maleUnitDic ??= null;
    this._femaleUnitDic ??= null;
    this._maleShopItemInfoList ??= null;
    this._femaleShopItemInfoList ??= null;
    this._isHasCheckedBuy = false;
  },
  describe: "a:maleUnitList:Array:readonly;a:femaleUnitList:Array:readonly",
});
