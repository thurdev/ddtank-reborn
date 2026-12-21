// Gerado de `ddt/manager/FineSuitManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $init, int } from "@ddt/flash/as3";
import { FineSuitVo } from "../data/store/FineSuitVo";
import { LanguageMgr } from "./LanguageMgr";
import type { DictionaryData } from "../../road7th/data/DictionaryData";
import type { FineSuitAnalyze } from "../data/analyze/FineSuitAnalyze";

export class FineSuitManager {
  declare _model: DictionaryData;
  declare _materialIDList: any[];
  declare _data: DictionaryData;
  declare propertyList: any[];
  declare nameList: any[];

  static _instance: FineSuitManager = null;

  constructor() {
    $init(this);
  }

  static get Instance(): FineSuitManager {
    if (FineSuitManager._instance == null) {
      FineSuitManager._instance = new FineSuitManager();
    }
    return FineSuitManager._instance;
  }

  setup(param1: FineSuitAnalyze): void {
    this._model = param1.list;
    this._materialIDList = param1.materialIDList;
    this._data = param1.tipsData;
  }

  getSuitVoByExp(param1: number): FineSuitVo {
    param1 |= 0;
    var _loc2_: FineSuitVo = null;
    var _loc3_: number = 0;
    while (_loc3_ < this._model.length) {
      _loc2_ = $as(this._model.get(_loc3_.toString()), FineSuitVo);
      if (param1 < _loc2_.exp) {
        return $as(this._model.get((_loc3_ - 1).toString()), FineSuitVo);
      }
      _loc3_++;
    }
    return _loc2_;
  }

  getNextLevelSuiteVo(param1: number): FineSuitVo {
    param1 |= 0;
    var _loc2_: FineSuitVo = null;
    var _loc3_: number = 0;
    while (_loc3_ < this._model.length) {
      _loc2_ = $as(this._model.get(_loc3_.toString()), FineSuitVo);
      if (param1 < _loc2_.exp) {
        return $as(this._model.get(_loc3_.toString()), FineSuitVo);
      }
      _loc3_++;
    }
    return null;
  }

  getNextSuitVoByExp(param1: number): FineSuitVo {
    param1 |= 0;
    var _loc2_: FineSuitVo = null;
    var _loc3_: number = 0;
    while (_loc3_ < this._model.length) {
      _loc2_ = $as(this._model.get(_loc3_.toString()), FineSuitVo);
      if (param1 < _loc2_.exp) {
        return _loc2_;
      }
      _loc3_++;
    }
    return _loc2_;
  }

  updateFineSuitProperty(param1: number, param2: DictionaryData): void {
    param1 |= 0;
    var _loc3_: FineSuitVo = this.getFineSuitPropertyByExp(param1);
    $dset(param2.get("Defence"), "FineSuit", _loc3_.Defence);
    $dset(param2.get("Agility"), "FineSuit", _loc3_.Agility);
    $dset(param2.get("Luck"), "FineSuit", _loc3_.Luck);
    $dset(param2.get("HP"), "FineSuit", _loc3_.hp);
    $dset(param2.get("MagicDefence"), "FineSuit", _loc3_.MagicDefence);
    $dset(param2.get("Armor"), "FineSuit", _loc3_.Armor);
    $dset(param2.get("MagicAttack"), "FineSuit", 0);
    $dset(param2.get("Attack"), "FineSuit", 0);
  }

  getFineSuitPropertyByExp(param1: number): FineSuitVo {
    param1 |= 0;
    var _loc2_: FineSuitVo = null;
    var _loc3_: number = this.getSuitVoByExp(param1).level;
    var _loc4_: FineSuitVo = new FineSuitVo();
    var _loc5_: number = 1;
    while (_loc5_ <= _loc3_) {
      _loc2_ = $as(this._model.get(_loc5_.toString()), FineSuitVo);
      _loc4_.Defence += _loc2_.Defence;
      _loc4_.hp += _loc2_.hp;
      _loc4_.Luck += _loc2_.Luck;
      _loc4_.Agility += _loc2_.Agility;
      _loc4_.MagicDefence += _loc2_.MagicDefence;
      _loc4_.Armor += _loc2_.Armor;
      _loc5_++;
    }
    return _loc4_;
  }

  getTipsPropertyInfoList(param1: number, param2: string): any[] {
    param1 |= 0;
    var _loc3_: string = null;
    var _loc4_: number = 0;
    var _loc5_: FineSuitVo = $as(this._data.get(param1)[param2], FineSuitVo);
    var _loc6_: any[] = [];
    var _loc7_: number = 0;
    while (_loc7_ < this.propertyList.length) {
      _loc3_ = this.propertyList[_loc7_];
      if (_loc5_.hasOwnProperty(_loc3_)) {
        _loc4_ = int(_loc5_[_loc3_]);
        if (_loc4_ != 0) {
          _loc6_.push(this.nameList[_loc7_] + _loc4_);
        }
      }
      _loc7_++;
    }
    return _loc6_;
  }

  getTipsPropertyInfoListToString(param1: number, param2: string): string {
    param1 |= 0;
    var _loc3_: any[] = this.getTipsPropertyInfoList(param1, param2);
    return _loc3_.toString().replace(/,/g, " ");
  }

  get materialIDList(): any[] {
    return this._materialIDList;
  }

  get tipsData(): DictionaryData {
    return this._data;
  }

  getSuitVoByLevel(param1: number): FineSuitVo {
    param1 |= 0;
    return this._model.get(param1);
  }

}
$class(FineSuitManager, "ddt.manager.FineSuitManager", {
  fields(this: FineSuitManager) {
    this._model ??= null;
    this._materialIDList ??= null;
    this._data ??= null;
    this.propertyList ??= null;
    this.nameList ??= null;
    this.propertyList = ["hp", "Defence", "Luck", "Agility", "MagicDefence", "Armor"];
    this.nameList = LanguageMgr.GetTranslation("storeFine.effect.contentText").split(",");
  },
  describe: "a:materialIDList:Array:readonly;a:tipsData:road7th.data::DictionaryData:readonly",
});
