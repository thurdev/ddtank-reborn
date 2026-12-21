// Gerado de `AvatarCollection/data/AvatarCollectionItemDataAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList, int } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../com/pickgliss/loader/DataAnalyzer";
import { DictionaryData } from "../../road7th/data/DictionaryData";
import { AvatarCollectionItemVo } from "./AvatarCollectionItemVo";

export class AvatarCollectionItemDataAnalyzer extends DataAnalyzer {
  declare _maleItemDic: DictionaryData;
  declare _femaleItemDic: DictionaryData;
  declare _maleItemList: AvatarCollectionItemVo[];
  declare _femaleItemList: AvatarCollectionItemVo[];

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc3_: XMLList = null;
    var _loc4_: number = 0;
    var _loc5_: AvatarCollectionItemVo = null;
    var _loc6_: number = 0;
    var _loc2_: XML = new XML(param1);
    this._maleItemDic = new DictionaryData();
    this._femaleItemDic = new DictionaryData();
    this._maleItemList = [];
    this._femaleItemList = [];
    if (_loc2_.attribute("value").toString() == "true") {
      _loc3_ = _loc2_.descendants("Item");
      _loc4_ = 0;
      while (_loc4_ < _loc3_.length()) {
        _loc5_ = new AvatarCollectionItemVo();
        _loc5_.id = int(_loc3_[_loc4_].attribute("ID"));
        _loc5_.itemId = int(_loc3_[_loc4_].attribute("TemplateID"));
        _loc5_.proArea = String(_loc3_[_loc4_].attribute("Description"));
        _loc5_.needGold = int(_loc3_[_loc4_].attribute("Cost"));
        _loc5_.sex = int(_loc3_[_loc4_].attribute("Sex"));
        _loc6_ = _loc5_.id;
        if (_loc5_.sex == 1) {
          if (!this._maleItemDic.get(_loc6_)) {
            this._maleItemDic.set(_loc6_, new DictionaryData());
          }
          this._maleItemDic.get(_loc6_).add(_loc5_.itemId, _loc5_);
          this._maleItemList.push(_loc5_);
        }
        else {
          if (!this._femaleItemDic.get(_loc6_)) {
            this._femaleItemDic.set(_loc6_, new DictionaryData());
          }
          this._femaleItemDic.get(_loc6_).add(_loc5_.itemId, _loc5_);
          this._femaleItemList.push(_loc5_);
        }
        _loc4_++;
      }
      this.onAnalyzeComplete();
    }
    else {
      this.message = String(_loc2_.attribute("message"));
      this.onAnalyzeError();
    }
  }

  get maleItemDic(): DictionaryData {
    return this._maleItemDic;
  }

  get femaleItemDic(): DictionaryData {
    return this._femaleItemDic;
  }

  get maleItemList(): AvatarCollectionItemVo[] {
    return this._maleItemList;
  }

  get femaleItemList(): AvatarCollectionItemVo[] {
    return this._femaleItemList;
  }

}
$class(AvatarCollectionItemDataAnalyzer, "AvatarCollection.data.AvatarCollectionItemDataAnalyzer", {
  fields(this: AvatarCollectionItemDataAnalyzer) {
    this._maleItemDic ??= null;
    this._femaleItemDic ??= null;
    this._maleItemList ??= null;
    this._femaleItemList ??= null;
  },
  describe: "a:maleItemDic:road7th.data::DictionaryData:readonly;a:femaleItemDic:road7th.data::DictionaryData:readonly;a:maleItemList:__AS3__.vec::Vector.<AvatarCollection.data::AvatarCollectionItemVo>:readonly;a:femaleItemList:__AS3__.vec::Vector.<AvatarCollection.data::AvatarCollectionItemVo>:readonly",
});
