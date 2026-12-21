// Gerado de `ddt/data/analyze/InventoryItemAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, XML, XMLList } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { InventoryItemInfo } from "../goods/InventoryItemInfo";
import { Timer } from "@ddt/flash/utils/Timer";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { ItemManager } from "../../manager/ItemManager";

export class InventoryItemAnalyzer extends DataAnalyzer {
  declare list: InventoryItemInfo[];
  declare _xml: XML;
  declare _timer: Timer;
  declare _xmllist: XMLList;
  declare _index: number;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    this._xml = new XML(param1);
    this.list = [];
    this.parseTemplate();
  }

  parseTemplate(): void {
    if (this._xml.attribute("value").toString() == "true") {
      this._xmllist = this._xml.descendants("Item");
      this._index = -1;
      this._timer = new Timer(30);
      this._timer.addEventListener(TimerEvent.TIMER, $m(this, "__partexceute"));
      this._timer.start();
    }
    else {
      this.message = String(this._xml.attribute("message"));
      this.onAnalyzeError();
    }
  }

  __partexceute(param1: TimerEvent): void {
    var _loc3_: InventoryItemInfo = null;
    var _loc2_: number = 0;
    while (_loc2_ < 40) {
      this._index++;
      if (this._index < this._xmllist.length()) {
        _loc3_ = new InventoryItemInfo();
        ObjectUtils.copyPorpertiesByXML(_loc3_, this._xmllist[this._index]);
        ItemManager.fill(_loc3_);
        this.list.push(_loc3_);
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
$class(InventoryItemAnalyzer, "ddt.data.analyze.InventoryItemAnalyzer", {
  fields(this: InventoryItemAnalyzer) {
    this.list ??= null;
    this._xml ??= null;
    this._timer ??= null;
    this._xmllist ??= null;
    this._index ??= 0;
    this.list = [];
  },
  describe: "v:list:__AS3__.vec::Vector.<ddt.data.goods::InventoryItemInfo>",
});
