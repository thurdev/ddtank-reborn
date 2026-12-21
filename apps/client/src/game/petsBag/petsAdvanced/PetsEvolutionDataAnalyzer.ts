// Gerado de `petsBag/petsAdvanced/PetsEvolutionDataAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../com/pickgliss/loader/DataAnalyzer";
import { PetFightPropertyData } from "../data/PetFightPropertyData";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";

export class PetsEvolutionDataAnalyzer extends DataAnalyzer {
  declare _list: PetFightPropertyData[];

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc3_: XMLList = null;
    var _loc4_: number = 0;
    var _loc5_: PetFightPropertyData = null;
    this._list = [];
    var _loc2_: XML = new XML(param1);
    if (_loc2_.attribute("value").toString() == "true") {
      _loc3_ = _loc2_.descendants("Item");
      _loc4_ = 0;
      while (_loc4_ < _loc3_.length()) {
        _loc5_ = new PetFightPropertyData();
        ObjectUtils.copyPorpertiesByXML(_loc5_, _loc3_[_loc4_]);
        this._list.push(_loc5_);
        _loc4_++;
      }
      this.onAnalyzeComplete();
    }
    else {
      this.message = String(_loc2_.attribute("message"));
      this.onAnalyzeError();
    }
  }

  get list(): PetFightPropertyData[] {
    return this._list;
  }

}
$class(PetsEvolutionDataAnalyzer, "petsBag.petsAdvanced.PetsEvolutionDataAnalyzer", {
  fields(this: PetsEvolutionDataAnalyzer) {
    this._list ??= null;
  },
  describe: "a:list:__AS3__.vec::Vector.<petsBag.data::PetFightPropertyData>:readonly",
});
