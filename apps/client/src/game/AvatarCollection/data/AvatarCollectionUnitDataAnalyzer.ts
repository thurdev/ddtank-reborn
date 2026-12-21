// Gerado de `AvatarCollection/data/AvatarCollectionUnitDataAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList, int } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../com/pickgliss/loader/DataAnalyzer";
import { DictionaryData } from "../../road7th/data/DictionaryData";
import { AvatarCollectionUnitVo } from "./AvatarCollectionUnitVo";

export class AvatarCollectionUnitDataAnalyzer extends DataAnalyzer {
  declare _maleUnitDic: DictionaryData;
  declare _femaleUnitDic: DictionaryData;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc3_: XMLList = null;
    var _loc4_: number = 0;
    var _loc5_: AvatarCollectionUnitVo = null;
    var _loc2_: XML = new XML(param1);
    this._maleUnitDic = new DictionaryData();
    this._femaleUnitDic = new DictionaryData();
    if (_loc2_.attribute("value").toString() == "true") {
      _loc3_ = _loc2_.descendants("Item");
      _loc4_ = 0;
      while (_loc4_ < _loc3_.length()) {
        _loc5_ = new AvatarCollectionUnitVo();
        _loc5_.id = int(_loc3_[_loc4_].attribute("ID"));
        _loc5_.sex = int(_loc3_[_loc4_].attribute("Sex"));
        _loc5_.name = String(_loc3_[_loc4_].attribute("Name"));
        _loc5_.Attack = int(_loc3_[_loc4_].attribute("Attack"));
        _loc5_.Defence = int(_loc3_[_loc4_].attribute("Defend"));
        _loc5_.Agility = int(_loc3_[_loc4_].attribute("Agility"));
        _loc5_.Luck = int(_loc3_[_loc4_].attribute("Luck"));
        _loc5_.Damage = int(_loc3_[_loc4_].attribute("Damage"));
        _loc5_.Guard = int(_loc3_[_loc4_].attribute("Guard"));
        _loc5_.Blood = int(_loc3_[_loc4_].attribute("Blood"));
        _loc5_.needHonor = int(_loc3_[_loc4_].attribute("Cost"));
        if (_loc5_.sex == 1) {
          this._maleUnitDic.add(_loc5_.id, _loc5_);
        }
        else {
          this._femaleUnitDic.add(_loc5_.id, _loc5_);
        }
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

  get maleUnitDic(): DictionaryData {
    return this._maleUnitDic;
  }

  get femaleUnitDic(): DictionaryData {
    return this._femaleUnitDic;
  }

}
$class(AvatarCollectionUnitDataAnalyzer, "AvatarCollection.data.AvatarCollectionUnitDataAnalyzer", {
  fields(this: AvatarCollectionUnitDataAnalyzer) {
    this._maleUnitDic ??= null;
    this._femaleUnitDic ??= null;
  },
  describe: "a:maleUnitDic:road7th.data::DictionaryData:readonly;a:femaleUnitDic:road7th.data::DictionaryData:readonly",
});
