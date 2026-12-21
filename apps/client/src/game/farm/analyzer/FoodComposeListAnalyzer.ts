// Gerado de `farm/analyzer/FoodComposeListAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $toXML, XML, XMLList } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../com/pickgliss/loader/DataAnalyzer";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { FoodComposeListTemplateInfo } from "../view/compose/vo/FoodComposeListTemplateInfo";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";

export class FoodComposeListAnalyzer extends DataAnalyzer {
  declare list: Dictionary;
  declare _listDetail: FoodComposeListTemplateInfo[];

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc4_: number = 0;
    var _loc5_: XML = null;
    var _loc6_: FoodComposeListTemplateInfo = null;
    var _loc2_: XML = $toXML(param1);
    var _loc3_: XMLList = _loc2_.descendants("Item");
    for (_loc5_ of $each(_loc3_)) {
      _loc6_ = new FoodComposeListTemplateInfo();
      ObjectUtils.copyPorpertiesByXML(_loc6_, _loc5_);
      if (_loc4_ != _loc6_.FoodID) {
        _loc4_ = _loc6_.FoodID;
        this._listDetail = [];
        this._listDetail.push(_loc6_);
      }
      else if (_loc4_ == _loc6_.FoodID) {
        this._listDetail.push(_loc6_);
      }
      this.list.set(_loc4_, this._listDetail);
    }
    this.onAnalyzeComplete();
  }

}
$class(FoodComposeListAnalyzer, "farm.analyzer.FoodComposeListAnalyzer", {
  fields(this: FoodComposeListAnalyzer) {
    this.list ??= null;
    this._listDetail ??= null;
    this.list = new Dictionary();
  },
  describe: "v:list:flash.utils::Dictionary",
});
