// Gerado de `petsBag/petsAdvanced/PetsRisingStarDataAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../com/pickgliss/loader/DataAnalyzer";
import { PetStarExpData } from "../data/PetStarExpData";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";

export class PetsRisingStarDataAnalyzer extends DataAnalyzer {
  declare _list: PetStarExpData[];

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc3_: XMLList = null;
    var _loc4_: number = 0;
    var _loc5_: PetStarExpData = null;
    this._list = [];
    var _loc2_: XML = new XML(param1);
    if (_loc2_.attribute("value").toString() == "true") {
      _loc3_ = _loc2_.descendants("Item");
      _loc4_ = 0;
      while (_loc4_ < _loc3_.length()) {
        _loc5_ = new PetStarExpData();
        ObjectUtils.copyPorpertiesByXML(_loc5_, _loc3_[_loc4_]);
        this._list.push(_loc5_);
        _loc4_++;
      }
      this.onAnalyzeComplete();
    }
    else {
      this.message = String(_loc2_.attribute("message"));
      this.onAnalyzeError();
      this.onAnalyzeError();
    }
  }

  get list(): PetStarExpData[] {
    return this._list;
  }

}
$class(PetsRisingStarDataAnalyzer, "petsBag.petsAdvanced.PetsRisingStarDataAnalyzer", {
  fields(this: PetsRisingStarDataAnalyzer) {
    this._list ??= null;
  },
  describe: "a:list:__AS3__.vec::Vector.<petsBag.data::PetStarExpData>:readonly",
});
