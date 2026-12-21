// Gerado de `ddt/data/analyze/QuestListAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { QuestInfo } from "../quest/QuestInfo";

export class QuestListAnalyzer extends DataAnalyzer {
  declare _xml: XML;
  declare _list: Dictionary;

  constructor(param1: Function) {
    super(param1);
  }

  get list(): Dictionary {
    return this._list;
  }

  analyze(param1: any): void {
    var _loc4_: XML = null;
    var _loc5_: QuestInfo = null;
    this._xml = new XML(param1);
    var _loc2_: XMLList = this._xml.descendants("Item");
    this._list = new Dictionary();
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_.length()) {
      _loc4_ = _loc2_[_loc3_];
      _loc5_ = QuestInfo.createFromXML(_loc4_);
      this._list.set(_loc5_.Id, _loc5_);
      _loc3_++;
    }
    this.onAnalyzeComplete();
  }

}
$class(QuestListAnalyzer, "ddt.data.analyze.QuestListAnalyzer", {
  fields(this: QuestListAnalyzer) {
    this._xml ??= null;
    this._list ??= null;
  },
  describe: "a:list:flash.utils::Dictionary:readonly",
});
