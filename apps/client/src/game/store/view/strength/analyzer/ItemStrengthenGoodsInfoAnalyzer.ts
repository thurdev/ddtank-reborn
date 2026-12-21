// Gerado de `store/view/strength/analyzer/ItemStrengthenGoodsInfoAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../../com/pickgliss/loader/DataAnalyzer";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { ItemStrengthenGoodsInfo } from "../vo/ItemStrengthenGoodsInfo";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";

export class ItemStrengthenGoodsInfoAnalyzer extends DataAnalyzer {
  declare list: Dictionary;
  declare _xml: XML;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc3_: number = 0;
    var _loc4_: ItemStrengthenGoodsInfo = null;
    this._xml = new XML(param1);
    this.list = new Dictionary();
    var _loc2_: XMLList = this._xml.descendants("Item");
    if (this._xml.attribute("value").toString() == "true") {
      _loc3_ = 0;
      while (_loc3_ < _loc2_.length()) {
        _loc4_ = new ItemStrengthenGoodsInfo();
        ObjectUtils.copyPorpertiesByXML(_loc4_, _loc2_[_loc3_]);
        this.list.set(_loc4_.CurrentEquip + "," + _loc4_.Level, _loc4_);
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

}
$class(ItemStrengthenGoodsInfoAnalyzer, "store.view.strength.analyzer.ItemStrengthenGoodsInfoAnalyzer", {
  fields(this: ItemStrengthenGoodsInfoAnalyzer) {
    this.list ??= null;
    this._xml ??= null;
    this.list = new Dictionary();
  },
  describe: "v:list:flash.utils::Dictionary",
});
