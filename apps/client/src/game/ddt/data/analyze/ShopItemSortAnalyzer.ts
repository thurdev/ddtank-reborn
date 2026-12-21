// Gerado de `ddt/data/analyze/ShopItemSortAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, XML, XMLList, int } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { Timer } from "@ddt/flash/utils/Timer";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { ShopManager } from "../../manager/ShopManager";
import { AlertManager } from "../../../com/pickgliss/ui/AlertManager";
import { LanguageMgr } from "../../manager/LanguageMgr";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import type { ShopItemInfo } from "../goods/ShopItemInfo";

export class ShopItemSortAnalyzer extends DataAnalyzer {
  declare _xml: XML;
  declare _shoplist: XMLList;
  declare shopSortedGoods: Dictionary;
  declare index: number;
  declare _timer: Timer;

  constructor(param1: Function) {
    super(param1);
    this.shopSortedGoods = new Dictionary();
  }

  analyze(param1: any): void {
    this._xml = new XML(param1);
    if (this._xml.attribute("value").toString() == "true") {
      this._shoplist = this._xml.child("Store").descendants("Item");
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
    var _loc5_: ShopItemInfo = null;
    var _loc6_: BaseAlerFrame = null;
    if (!ShopManager.Instance.initialized) {
      return;
    }
    var _loc2_: number = 0;
    while (_loc2_ < 40) {
      this.index++;
      if (this.index < this._shoplist.length()) {
        _loc3_ = int(this._shoplist[this.index].attribute("Type"));
        _loc4_ = int(this._shoplist[this.index].attribute("ShopId"));
        _loc5_ = ShopManager.Instance.getShopItemByGoodsID(_loc4_);
        if (_loc5_ != null) {
          this.addToList(_loc3_, _loc5_);
        }
        else {
          _loc6_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("shop.DataError.NoGood") + _loc4_);
          _loc6_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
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

  __onResponse(param1: FrameEvent): void {
    var _loc2_: BaseAlerFrame = (param1.target as BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
    _loc2_.dispose();
  }

  addToList(param1: number, param2: ShopItemInfo): void {
    param1 |= 0;
    var _loc3_: ShopItemInfo[] = this.shopSortedGoods.get(param1);
    if (_loc3_ == null) {
      _loc3_ = [];
      this.shopSortedGoods.set(param1, _loc3_);
    }
    _loc3_.push(param2);
  }

}
$class(ShopItemSortAnalyzer, "ddt.data.analyze.ShopItemSortAnalyzer", {
  fields(this: ShopItemSortAnalyzer) {
    this._xml ??= null;
    this._shoplist ??= null;
    this.shopSortedGoods ??= null;
    this.index = -1;
    this._timer ??= null;
  },
  describe: "v:shopSortedGoods:flash.utils::Dictionary",
});
