// Gerado de `ddt/data/analyze/ShopItemDisCountAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $m, XML, XMLList, int } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { Timer } from "@ddt/flash/utils/Timer";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { ShopItemInfo } from "../goods/ShopItemInfo";
import { ShopManager } from "../../manager/ShopManager";

export class ShopItemDisCountAnalyzer extends DataAnalyzer {
  declare _xml: XML;
  declare _shoplist: XMLList;
  declare shopDisCountGoods: Dictionary;
  declare index: number;
  declare _timer: Timer;

  static shopDisCountGoods_Backup: Dictionary = null;
  static isLoginRqest: boolean = true;

  constructor(param1: Function, param2: boolean = true) {
    super(param1);
    ShopItemDisCountAnalyzer.isLoginRqest = param2;
    this.shopDisCountGoods = new Dictionary();
    if (!ShopItemDisCountAnalyzer.shopDisCountGoods_Backup) {
      ShopItemDisCountAnalyzer.shopDisCountGoods_Backup = new Dictionary();
    }
  }

  analyze(param1: any): void {
    this._xml = new XML(param1);
    if (this._xml.attribute("value").toString() == "true") {
      this._shoplist = this._xml.descendants("Item");
      this.parseShop();
    }
    else {
      this.message = String(this._xml.attribute("message"));
      this.onAnalyzeError();
    }
  }

  parseShop(): void {
    this._timer = new Timer(30);
    this._timer.addEventListener(TimerEvent.TIMER, $m(this, "__partexceute"));
    this._timer.start();
  }

  __partexceute(param1: TimerEvent): void {
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: number = NaN;
    var _loc6_: string = null;
    var _loc7_: string = null;
    var _loc8_: ShopItemInfo = null;
    if (!ShopManager.Instance.initialized) {
      return;
    }
    var _loc2_: number = 0;
    while (_loc2_ < 40) {
      this.index++;
      if (this.index < this._shoplist.length()) {
        _loc3_ = int(this._shoplist[this.index].attribute("LableType"));
        _loc4_ = int(this._shoplist[this.index].attribute("ID"));
        _loc5_ = Number(this._shoplist[this.index].attribute("PriceMultiple"));
        _loc6_ = String(this._shoplist[this.index].attribute("StartDate"));
        _loc7_ = String(this._shoplist[this.index].attribute("EndDate"));
        _loc8_ = ShopManager.Instance.getCloneShopItemByGoodsID(_loc4_);
        if (_loc8_ != null) {
          if (this.isInDiscountGoods(_loc8_.GoodsID)) {
            _loc8_ = ($as(ShopItemDisCountAnalyzer.shopDisCountGoods_Backup.get(_loc8_.GoodsID), ShopItemInfo)).CloneShopItem();
          }
          else if (!this.isInDiscountGoods(_loc8_.GoodsID) && !ShopItemDisCountAnalyzer.isLoginRqest) {
            ShopItemDisCountAnalyzer.shopDisCountGoods_Backup.set(_loc4_, ShopManager.Instance.getCloneShopItemByGoodsID(_loc4_));
          }
          if (ShopItemDisCountAnalyzer.isLoginRqest) {
            ShopItemDisCountAnalyzer.shopDisCountGoods_Backup.set(_loc4_, ShopManager.Instance.getCloneShopItemByGoodsID(_loc4_));
          }
          _loc8_.AValue1 = int(_loc8_.AValue1 * _loc5_);
          _loc8_.BValue1 = int(_loc8_.BValue1 * _loc5_);
          _loc8_.CValue1 = int(_loc8_.CValue1 * _loc5_);
          _loc8_.StartDate = _loc6_;
          _loc8_.EndDate = _loc7_;
          _loc8_.Label = _loc3_;
          this.shopDisCountGoods.set(_loc4_, _loc8_);
        }
        _loc2_++;
        continue;
      }
      this._timer.removeEventListener(TimerEvent.TIMER, $m(this, "__partexceute"));
      this._timer.stop();
      this._timer = null;
      this.onAnalyzeComplete();
      return;
    }
  }

  isInDiscountGoods(param1: number): boolean {
    param1 |= 0;
    var _loc3_: ShopItemInfo = null;
    var _loc2_: boolean = false;
    for (_loc3_ of $each(ShopItemDisCountAnalyzer.shopDisCountGoods_Backup)) {
      if (_loc3_ && _loc3_.GoodsID == param1) {
        _loc2_ = true;
        break;
      }
    }
    return _loc2_;
  }

}
$class(ShopItemDisCountAnalyzer, "ddt.data.analyze.ShopItemDisCountAnalyzer", {
  fields(this: ShopItemDisCountAnalyzer) {
    this._xml ??= null;
    this._shoplist ??= null;
    this.shopDisCountGoods ??= null;
    this.index = -1;
    this._timer ??= null;
  },
  describe: "v:shopDisCountGoods:flash.utils::Dictionary",
});
