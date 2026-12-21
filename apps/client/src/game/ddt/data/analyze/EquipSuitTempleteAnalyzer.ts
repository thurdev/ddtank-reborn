// Gerado de `ddt/data/analyze/EquipSuitTempleteAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { EquipSuitTemplateInfo } from "../goods/EquipSuitTemplateInfo";
import { describeType } from "@ddt/flash/utils/functions";
import { SuitTemplateInfo } from "../goods/SuitTemplateInfo";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";

export class EquipSuitTempleteAnalyzer extends DataAnalyzer {
  declare _dic: Dictionary;
  declare _data: Dictionary;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc2_: XMLList = null;
    var _loc3_: XML = null;
    var _loc4_: number = 0;
    var _loc5_: EquipSuitTemplateInfo = null;
    var _loc6_: any[] = null;
    this._dic = new Dictionary();
    this._data = new Dictionary();
    var _loc7_: XML = new XML(param1);
    if (_loc7_.attribute("value").toString() == "true") {
      _loc2_ = _loc7_.descendants("item");
      _loc3_ = describeType(new SuitTemplateInfo());
      _loc4_ = 0;
      while (_loc4_ < _loc2_.length()) {
        _loc5_ = new EquipSuitTemplateInfo();
        ObjectUtils.copyPorpertiesByXML(_loc5_, _loc2_[_loc4_]);
        if (this._dic.get(_loc5_.ID)) {
          _loc6_ = this._dic.get(_loc5_.ID);
        }
        else {
          _loc6_ = [];
          this._dic.set(_loc5_.ID, _loc6_);
        }
        _loc6_.push(_loc5_);
        this._data.set(_loc5_.PartName, _loc5_);
        _loc4_++;
      }
      this.onAnalyzeComplete();
    }
    else {
      this.message = String(_loc7_.attribute("message"));
      this.onAnalyzeError();
      this.onAnalyzeComplete();
    }
  }

  get dic(): Dictionary {
    return this._dic;
  }

  get data(): Dictionary {
    return this._data;
  }

}
$class(EquipSuitTempleteAnalyzer, "ddt.data.analyze.EquipSuitTempleteAnalyzer", {
  fields(this: EquipSuitTempleteAnalyzer) {
    this._dic ??= null;
    this._data ??= null;
  },
  describe: "a:dic:flash.utils::Dictionary:readonly;a:data:flash.utils::Dictionary:readonly",
});
