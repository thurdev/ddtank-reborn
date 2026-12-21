// Gerado de `ddt/data/analyze/PetMoePropertyAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { PetMoePropertyInfo } from "../../../petsBag/data/PetMoePropertyInfo";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";

export class PetMoePropertyAnalyzer extends DataAnalyzer {
  declare _list: PetMoePropertyInfo[];

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc2_: XMLList = null;
    var _loc3_: number = 0;
    var _loc4_: PetMoePropertyInfo = null;
    this._list = [];
    var _loc5_: XML = new XML(param1);
    if (_loc5_.attribute("value").toString() == "true") {
      _loc2_ = _loc5_.descendants("Item");
      _loc3_ = 0;
      while (_loc3_ < _loc2_.length()) {
        _loc4_ = new PetMoePropertyInfo();
        ObjectUtils.copyPorpertiesByXML(_loc4_, _loc2_[_loc3_]);
        this._list.push(_loc4_);
        _loc3_++;
      }
      this.onAnalyzeComplete();
    }
    else {
      this.message = String(_loc5_.attribute("message"));
      this.onAnalyzeError();
    }
  }

  get list(): PetMoePropertyInfo[] {
    return this._list;
  }

}
$class(PetMoePropertyAnalyzer, "ddt.data.analyze.PetMoePropertyAnalyzer", {
  fields(this: PetMoePropertyAnalyzer) {
    this._list ??= null;
  },
  describe: "a:list:__AS3__.vec::Vector.<petsBag.data::PetMoePropertyInfo>:readonly",
});
