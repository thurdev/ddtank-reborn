// Gerado de `ddt/data/analyze/FineSuitAnalyze.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, XML, XMLList, int } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { DictionaryData } from "../../../road7th/data/DictionaryData";
import { FineSuitVo } from "../store/FineSuitVo";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";

export class FineSuitAnalyze extends DataAnalyzer {
  declare _list: DictionaryData;
  declare _data: DictionaryData;
  declare _materialIDList: any[];

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc2_: XMLList = null;
    var _loc3_: number = 0;
    var _loc4_: FineSuitVo = null;
    var _loc5_: FineSuitVo = null;
    var _loc6_: XML = new XML(param1);
    this._list = new DictionaryData();
    this._data = new DictionaryData();
    this._materialIDList = [];
    if (_loc6_.attribute("value").toString() == "true") {
      _loc2_ = _loc6_.descendants("SetsBuildTemp");
      if (_loc2_.length() > 0) {
        _loc3_ = 0;
        while (_loc3_ < _loc2_.length()) {
          _loc5_ = new FineSuitVo();
          _loc5_.level = int(_loc2_[_loc3_].attribute("Level"));
          _loc5_.type = int(_loc2_[_loc3_].attribute("SetsType"));
          _loc5_.materialID = int(_loc2_[_loc3_].attribute("UseItemTemplate"));
          _loc5_.exp = int(_loc2_[_loc3_].attribute("Exp"));
          _loc5_.Defence = int(_loc2_[_loc3_].attribute("DefenceGrow"));
          _loc5_.hp = int(_loc2_[_loc3_].attribute("BloodGrow"));
          _loc5_.Luck = int(_loc2_[_loc3_].attribute("LuckGrow"));
          _loc5_.Agility = int(_loc2_[_loc3_].attribute("AgilityGrow"));
          _loc5_.MagicDefence = int(_loc2_[_loc3_].attribute("MagicDefenceGrow"));
          _loc5_.Armor = int(_loc2_[_loc3_].attribute("GuardGrow"));
          this._list.add(_loc5_.level, _loc5_);
          if (_loc3_ % 14 == 0) {
            this._materialIDList.push(_loc5_.materialID);
          }
          this.addData(_loc5_);
          _loc3_++;
        }
        _loc4_ = new FineSuitVo();
        _loc4_.materialID = int(this._list.get("1").materialID);
        this._list.add("0", _loc4_);
        this.onAnalyzeComplete();
      }
      this.onAnalyzeComplete();
    }
    else {
      this.message = String(_loc6_.attribute("message"));
      this.onAnalyzeError();
      this.onAnalyzeComplete();
    }
  }

  addData(param1: FineSuitVo): void {
    var _loc2_: DictionaryData = null;
    var _loc3_: number = param1.level % 14 == 0 ? int(int(14)) : int(int(param1.level % 14));
    var _loc4_: FineSuitVo = new FineSuitVo();
    if (!this._data.hasKey(param1.type)) {
      _loc2_ = new DictionaryData();
      this._data.add(param1.type, _loc2_);
      ObjectUtils.copyProperties(_loc4_, param1);
      _loc2_.add("all", _loc4_);
    }
    else {
      _loc2_ = this._data.get(param1.type);
      _loc4_ = $as(_loc2_.get("all"), FineSuitVo);
      _loc4_.Defence += param1.Defence;
      _loc4_.hp += param1.hp;
      _loc4_.Luck += param1.Luck;
      _loc4_.Agility += param1.Agility;
      _loc4_.MagicDefence += param1.MagicDefence;
      _loc4_.Armor += param1.Armor;
    }
    _loc2_.add(_loc3_, param1);
  }

  get list(): DictionaryData {
    return this._list;
  }

  get materialIDList(): any[] {
    return this._materialIDList;
  }

  get tipsData(): DictionaryData {
    return this._data;
  }

}
$class(FineSuitAnalyze, "ddt.data.analyze.FineSuitAnalyze", {
  fields(this: FineSuitAnalyze) {
    this._list ??= null;
    this._data ??= null;
    this._materialIDList ??= null;
  },
  describe: "a:list:road7th.data::DictionaryData:readonly;a:materialIDList:Array:readonly;a:tipsData:road7th.data::DictionaryData:readonly",
});
