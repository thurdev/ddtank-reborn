// Gerado de `ddt/data/analyze/ActiveEventsAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { ActiveEventsInfo } from "../../../activeEvents/data/ActiveEventsInfo";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";

export class ActiveEventsAnalyzer extends DataAnalyzer {
  declare _list: any[];
  declare _xml: XML;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc3_: number = 0;
    var _loc4_: ActiveEventsInfo = null;
    this._xml = new XML(param1);
    this._list = new Array();
    var _loc2_: XMLList = this._xml.descendants("Item");
    if (this._xml.attribute("value").toString() == "true") {
      _loc3_ = 0;
      while (_loc3_ < _loc2_.length()) {
        _loc4_ = new ActiveEventsInfo();
        ObjectUtils.copyPorpertiesByXML(_loc4_, _loc2_[_loc3_]);
        if (_loc4_.ActiveType == ActiveEventsInfo.GOODS_EXCHANGE) {
          _loc4_.analyzeGoodsExchangeInfo();
        }
        /*if(_loc4_.ActiveID == 1)
        {
        PathManager.solveinpleLights(_loc4_.limitValue);
        }*/
        this._list.push(_loc4_);
        _loc3_++;
      }
      this.onAnalyzeComplete();
    }
    else {
      this.message = String(this._xml.attribute("message"));
      this.onAnalyzeError();
      this.onAnalyzeComplete();
    }
  }

  get list(): any[] {
    return this._list.slice(0);
  }

}
$class(ActiveEventsAnalyzer, "ddt.data.analyze.ActiveEventsAnalyzer", {
  fields(this: ActiveEventsAnalyzer) {
    this._list ??= null;
    this._xml ??= null;
  },
  describe: "a:list:Array:readonly",
});
