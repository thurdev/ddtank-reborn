// Gerado de `ddt/data/goods/ItemPrice.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, $keys, int } from "@ddt/flash/as3";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { Price } from "./Price";
import { EquipType } from "../EquipType";
import { ItemManager } from "../../manager/ItemManager";

export class ItemPrice {
  declare _prices: Dictionary;
  declare _pricesArr: any[];

  constructor(param1: Price, param2: Price, param3: Price) {
    $init(this);
    this._pricesArr = [];
    this._prices = new Dictionary();
    this.addPrice(param1);
    this.addPrice(param2);
    this.addPrice(param3);
  }

  addPrice(param1: Price): void {
    if (param1 == null) {
      return;
    }
    this._pricesArr.push(param1);
    if (this._prices.get(param1.UnitToString) == null) {
      this._prices.set(param1.UnitToString, param1.Value);
    }
    else {
      this._prices.set(param1.UnitToString, this._prices.get(param1.UnitToString) + param1.Value);
    }
  }

  addItemPrice(param1: ItemPrice): void {
    var _loc2_: Price = null;
    for (_loc2_ of $each(param1.pricesArr)) {
      this.addPrice(_loc2_);
    }
  }

  multiply(param1: number): ItemPrice {
    param1 |= 0;
    if (param1 <= 0) {
      throw new Error("Multiply Invalide value!");
    }
    var _loc2_: ItemPrice = this.clone();
    var _loc3_: number = 0;
    while (_loc3_ < param1 - 1) {
      _loc2_.addItemPrice(_loc2_.clone());
      _loc3_++;
    }
    return _loc2_;
  }

  clone(): ItemPrice {
    return new ItemPrice(this._pricesArr[0], this._pricesArr[1], this._pricesArr[2]);
  }

  get pricesArr(): any[] {
    return this._pricesArr;
  }

  get moneyValue(): number {
    if (this._prices.get(Price.MONEYTOSTRING) == null) {
      return 0;
    }
    return int(this._prices.get(Price.MONEYTOSTRING));
  }

  get ddtPetScoreValue(): number {
    if (this._prices.get(Price.PETSCORETOSTRING) == null) {
      return 0;
    }
    return int(this._prices.get(Price.PETSCORETOSTRING));
  }

  get goldValue(): number {
    if (this._prices.get(Price.GOLDTOSTRING) == null) {
      return 0;
    }
    return int(this._prices.get(Price.GOLDTOSTRING));
  }

  get gesteValue(): number {
    if (this._prices.get(Price.GESTETOSTRING) == null) {
      return 0;
    }
    return int(this._prices.get(Price.GESTETOSTRING));
  }

  get giftValue(): number {
    if (this._prices.get(Price.GIFTTOSTRING) == null) {
      return 0;
    }
    return int(this._prices.get(Price.GIFTTOSTRING));
  }

  get scoreValue(): number {
    if (this._prices.get(Price.SCORETOSTRING) == null) {
      return 0;
    }
    return int(this._prices.get(Price.SCORETOSTRING));
  }

  get hardCurrencyValue(): number {
    if (this._prices.get(Price.HARD_CURRENCY_TO_STRING) == null) {
      return 0;
    }
    return int(this._prices.get(Price.HARD_CURRENCY_TO_STRING));
  }

  get medalValue(): number {
    return this.getOtherValue(EquipType.MEDAL);
  }

  getOtherValue(param1: number): number {
    param1 |= 0;
    var _loc2_: string = ItemManager.Instance.getTemplateById(param1).Name;
    if (this._prices.get(_loc2_) == null) {
      return 0;
    }
    return int(this._prices.get(_loc2_));
  }

  get IsValid(): boolean {
    return this._pricesArr.length > 0;
  }

  get IsMixed(): boolean {
    var _loc2_: any = null;
    var _loc1_: number = 0;
    for (_loc2_ of $keys(this._prices)) {
      if (this._prices.get(_loc2_) > 0) {
        _loc1_++;
      }
    }
    return _loc1_ > 1;
  }

  get PriceType(): number {
    if (!this.IsMixed) {
      if (this.moneyValue > 0) {
        return Price.MONEY;
      }
      if (this.goldValue > 0) {
        return Price.GOLD;
      }
      if (this.gesteValue > 0) {
        return Price.GESTE;
      }
      if (this.giftValue > 0) {
        return Price.GIFT;
      }
      if (this.scoreValue > 0) {
        return Price.SCORE;
      }
      if (this.hardCurrencyValue > 0) {
        return Price.HARD_CURRENCY;
      }
      return -5;
    }
    return 0;
  }

  get IsMoneyType(): boolean {
    return !this.IsMixed && this.moneyValue > 0;
  }

  get IsGoldType(): boolean {
    return !this.IsMixed && this.goldValue > 0;
  }

  get IsGesteType(): boolean {
    return !this.IsMixed && this.gesteValue > 0;
  }

  get IsGiftType(): boolean {
    return !this.IsMixed && this.giftValue > 0;
  }

  get IsMedalType(): boolean {
    return !this.IsMixed && !this.IsMoneyType && !this.IsGoldType && !this.IsGesteType && !this.IsGiftType;
  }

  toString(): string {
    var _loc2_: any = null;
    var _loc1_: string = "";
    if (this.moneyValue > 0) {
      _loc1_ += this.moneyValue.toString() + Price.MONEYTOSTRING;
    }
    if (this.goldValue > 0) {
      _loc1_ += this.goldValue.toString() + Price.GOLDTOSTRING;
    }
    if (this.gesteValue > 0) {
      _loc1_ += this.gesteValue.toString() + Price.GESTETOSTRING;
    }
    if (this.giftValue > 0) {
      _loc1_ += this.giftValue.toString() + Price.GIFTTOSTRING;
    }
    if (this.ddtPetScoreValue > 0) {
      _loc1_ += this.ddtPetScoreValue.toString() + Price.PETSCORETOSTRING;
    }
    for (_loc2_ of $keys(this._prices)) {
      if (_loc2_ != Price.MONEYTOSTRING && _loc2_ != Price.GOLDTOSTRING && _loc2_ != Price.GESTETOSTRING && _loc2_ != Price.GIFTTOSTRING && _loc2_ != Price.PETSCORETOSTRING) {
        _loc1_ += this._prices.get(_loc2_).toString() + _loc2_;
      }
    }
    return _loc1_;
  }

}
$class(ItemPrice, "ddt.data.goods.ItemPrice", {
  fields(this: ItemPrice) {
    this._prices ??= null;
    this._pricesArr ??= null;
  },
  describe: "a:pricesArr:Array:readonly;a:moneyValue:int:readonly;a:ddtPetScoreValue:int:readonly;a:goldValue:int:readonly;a:gesteValue:int:readonly;a:giftValue:int:readonly;a:scoreValue:int:readonly;a:hardCurrencyValue:int:readonly;a:medalValue:int:readonly;a:IsValid:Boolean:readonly;a:IsMixed:Boolean:readonly;a:PriceType:int:readonly;a:IsMoneyType:Boolean:readonly;a:IsGoldType:Boolean:readonly;a:IsGesteType:Boolean:readonly;a:IsGiftType:Boolean:readonly;a:IsMedalType:Boolean:readonly",
});
