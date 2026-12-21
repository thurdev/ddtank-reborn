// Gerado de `ddt/data/goods/ShopItemInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $statics } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { ItemPrice } from "./ItemPrice";
import { DateUtils } from "../../../road7th/utils/DateUtils";
import { TimeManager } from "../../manager/TimeManager";
import { ItemManager } from "../../manager/ItemManager";
import { Price } from "./Price";
import { Event } from "@ddt/flash/events/Event";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { LanguageMgr } from "../../manager/LanguageMgr";
import type { ItemTemplateInfo } from "./ItemTemplateInfo";

export class ShopItemInfo extends EventDispatcher {
  declare ShopID: number;
  declare GoodsID: number;
  declare TemplateID: number;
  declare BuyType: number;
  declare Sort: number;
  declare IsBind: number;
  declare Label: number;
  declare IsCheap: boolean;
  declare Beat: number;
  declare AUnit: number;
  declare APrice1: number;
  declare AValue1: number;
  declare APrice2: number;
  declare AValue2: number;
  declare APrice3: number;
  declare AValue3: number;
  declare BUnit: number;
  declare BPrice1: number;
  declare BValue1: number;
  declare BPrice2: number;
  declare BValue2: number;
  declare BPrice3: number;
  declare BValue3: number;
  declare IsContinue: boolean;
  declare CUnit: number;
  declare CPrice1: number;
  declare CValue1: number;
  declare CPrice2: number;
  declare CValue2: number;
  declare CPrice3: number;
  declare CValue3: number;
  declare StartDate: string;
  declare EndDate: string;
  declare _templateInfo: ItemTemplateInfo;
  declare _itemPrice: ItemPrice;
  declare _count: number;
  declare _limitGrade: number;
  declare isDiscount: number;

  declare static DAY: string;
  declare static AMOUNT: string;
  declare static FOREVER: string;

  constructor(param1: number, param2: number) {
    param1 |= 0; param2 |= 0;
    super();
    $init(this);
    this.GoodsID = param1;
    this.TemplateID = param2;
  }

  get isValid(): boolean {
    var _loc1_: Date = DateUtils.decodeDated(this.StartDate);
    var _loc2_: Date = DateUtils.decodeDated(this.EndDate);
    if (TimeManager.Instance.Now().time < _loc2_.time && TimeManager.Instance.Now().time >= _loc1_.time) {
      return true;
    }
    return false;
  }

  set TemplateInfo(param1: ItemTemplateInfo) {
    this._templateInfo = param1;
  }

  get TemplateInfo(): ItemTemplateInfo {
    if (this._templateInfo == null) {
      return ItemManager.Instance.getTemplateById(this.TemplateID);
    }
    return this._templateInfo;
  }

  getItemPrice(param1: number): ItemPrice {
    param1 |= 0;
    switch (param1) {
      case 1:
        return new ItemPrice(this.AUnit == -1 ? null : new Price(this.AValue1 * this.Beat, this.APrice1), this.AUnit == -1 ? null : new Price(this.AValue2 * this.Beat, this.APrice2), this.AUnit == -1 ? null : new Price(this.AValue3 * this.Beat, this.APrice3));
      case 2:
        return new ItemPrice(this.BUnit == -1 ? null : new Price(this.BValue1 * this.Beat, this.BPrice1), this.BUnit == -1 ? null : new Price(this.BValue2 * this.Beat, this.BPrice2), this.BUnit == -1 ? null : new Price(this.BValue3 * this.Beat, this.BPrice3));
      case 3:
        return new ItemPrice(this.CUnit == -1 ? null : new Price(this.CValue1 * this.Beat, this.CPrice1), this.CUnit == -1 ? null : new Price(this.CValue2 * this.Beat, this.CPrice2), this.CUnit == -1 ? null : new Price(this.CValue3 * this.Beat, this.CPrice3));
      default:
        return new ItemPrice(new Price(this.AValue1, this.APrice1), new Price(this.AValue2, this.APrice2), new Price(this.AValue3, this.APrice3));
    }
  }

  isFreeShopItem(): boolean {
    if (this.getItemPrice(1).toString() == "" && this.getItemPrice(2).toString() == "" && this.getItemPrice(3).toString() == "") {
      return true;
    }
    return false;
  }

  getTimeToString(param1: number): string {
    param1 |= 0;
    switch (param1) {
      case 1:
        return this.AUnit == 0 ? ShopItemInfo.FOREVER : this.AUnit.toString() + this.buyTypeToString;
      case 2:
        return this.BUnit == 0 ? ShopItemInfo.FOREVER : this.BUnit.toString() + this.buyTypeToString;
      case 3:
        return this.CUnit == 0 ? ShopItemInfo.FOREVER : this.CUnit.toString() + this.buyTypeToString;
      default:
        return "";
    }
  }

  get buyTypeToString(): string {
    if (this.BuyType == 0) {
      return ShopItemInfo.DAY;
    }
    return ShopItemInfo.AMOUNT;
  }

  get LimitCount(): number {
    return this._count;
  }

  get isFree(): boolean {
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    while (_loc2_ < 3) {
      _loc1_ += this.getItemPrice(_loc2_).moneyValue;
      _loc1_ += this.getItemPrice(_loc2_).goldValue;
      _loc1_ += this.getItemPrice(_loc2_).medalValue;
      _loc1_ += this.getItemPrice(_loc2_).giftValue;
      _loc2_++;
    }
    return _loc1_ <= 0;
  }

  set LimitCount(param1: number) {
    param1 |= 0;
    if (this._count == param1) {
      return;
    }
    this._count = param1;
    this.dispatchEvent(new Event(Event.CHANGE));
  }

  CloneShopItem(): ShopItemInfo {
    var _loc1_: ShopItemInfo = null;
    _loc1_ = new ShopItemInfo(this.GoodsID, this.GoodsID);
    ObjectUtils.copyProperties(_loc1_, this);
    return _loc1_;
  }

  get LimitGrade(): number {
    return this._limitGrade;
  }

  set LimitGrade(param1: number) {
    param1 |= 0;
    this._limitGrade = param1;
  }

}
$class(ShopItemInfo, "ddt.data.goods.ShopItemInfo", {
  fields(this: ShopItemInfo) {
    this.ShopID ??= 0;
    this.GoodsID ??= 0;
    this.TemplateID ??= 0;
    this.BuyType ??= 0;
    this.Sort ??= 0;
    this.IsBind ??= 0;
    this.Label ??= 0;
    this.IsCheap ??= false;
    this.Beat ??= NaN;
    this.AUnit ??= 0;
    this.APrice1 ??= 0;
    this.AValue1 ??= 0;
    this.APrice2 ??= 0;
    this.AValue2 ??= 0;
    this.APrice3 ??= 0;
    this.AValue3 ??= 0;
    this.BUnit ??= 0;
    this.BPrice1 ??= 0;
    this.BValue1 ??= 0;
    this.BPrice2 ??= 0;
    this.BValue2 ??= 0;
    this.BPrice3 ??= 0;
    this.BValue3 ??= 0;
    this.IsContinue ??= false;
    this.CUnit ??= 0;
    this.CPrice1 ??= 0;
    this.CValue1 ??= 0;
    this.CPrice2 ??= 0;
    this.CValue2 ??= 0;
    this.CPrice3 ??= 0;
    this.CValue3 ??= 0;
    this.StartDate ??= null;
    this.EndDate ??= null;
    this._templateInfo ??= null;
    this._itemPrice ??= null;
    this._count = -1;
    this._limitGrade ??= 0;
    this.isDiscount = 1;
  },
  describe: "v:ShopID:int;v:GoodsID:int;v:TemplateID:int;v:BuyType:int;v:Sort:int;v:IsBind:int;v:Label:int;v:IsCheap:Boolean;v:Beat:Number;v:AUnit:int;v:APrice1:int;v:AValue1:int;v:APrice2:int;v:AValue2:int;v:APrice3:int;v:AValue3:int;v:BUnit:int;v:BPrice1:int;v:BValue1:int;v:BPrice2:int;v:BValue2:int;v:BPrice3:int;v:BValue3:int;v:IsContinue:Boolean;v:CUnit:int;v:CPrice1:int;v:CValue1:int;v:CPrice2:int;v:CValue2:int;v:CPrice3:int;v:CValue3:int;v:StartDate:String;v:EndDate:String;v:isDiscount:int;a:isValid:Boolean:readonly;a:TemplateInfo:ddt.data.goods::ItemTemplateInfo:readwrite;a:buyTypeToString:String:readonly;a:LimitCount:int:readwrite;a:isFree:Boolean:readonly;a:LimitGrade:int:readwrite",
});
$statics(ShopItemInfo, ["DAY","AMOUNT","FOREVER"], () => {
  ShopItemInfo.DAY = LanguageMgr.GetTranslation("shop.ShopIIShoppingCarItem.day");
  ShopItemInfo.AMOUNT = LanguageMgr.GetTranslation("ge");
  ShopItemInfo.FOREVER = LanguageMgr.GetTranslation("shop.ShopIIShoppingCarItem.forever");
});
