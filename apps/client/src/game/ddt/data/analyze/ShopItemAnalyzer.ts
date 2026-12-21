// Gerado de `ddt/data/analyze/ShopItemAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, XML, XMLList, int } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { DictionaryData } from "../../../road7th/data/DictionaryData";
import { Timer } from "@ddt/flash/utils/Timer";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { ShopItemInfo } from "../goods/ShopItemInfo";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Event } from "@ddt/flash/events/Event";

export class ShopItemAnalyzer extends DataAnalyzer {
  declare shopinfolist: DictionaryData;
  declare _xml: XML;
  declare _shoplist: XMLList;
  declare index: number;
  declare _timer: Timer;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    this._xml = new XML(param1);
    if (this._xml.attribute("value").toString() == "true") {
      this.shopinfolist = new DictionaryData();
      this._shoplist = this._xml.child("Store").descendants("Item");
      this.parseShop(null);
    }
    else {
      this.message = String(this._xml.attribute("message"));
      this.onAnalyzeError();
    }
  }

  parseShop(param1: Event): void {
    this._timer = new Timer(30);
    this._timer.addEventListener(TimerEvent.TIMER, $m(this, "__partexceute"));
    this._timer.start();
  }

  __partexceute(param1: TimerEvent): void {
    var _loc3_: ShopItemInfo = null;
    var _loc2_: number = 0;
    while (_loc2_ < 40) {
      this.index++;
      if (this.index < this._shoplist.length()) {
        _loc3_ = new ShopItemInfo(int(this._shoplist[this.index].attribute("ID")), int(this._shoplist[this.index].attribute("TemplateID")));
        ObjectUtils.copyPorpertiesByXML(_loc3_, this._shoplist[this.index]);
        this.shopinfolist.add(_loc3_.GoodsID, _loc3_);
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

}
$class(ShopItemAnalyzer, "ddt.data.analyze.ShopItemAnalyzer", {
  fields(this: ShopItemAnalyzer) {
    this.shopinfolist ??= null;
    this._xml ??= null;
    this._shoplist ??= null;
    this.index = -1;
    this._timer ??= null;
  },
  describe: "v:shopinfolist:road7th.data::DictionaryData",
});
