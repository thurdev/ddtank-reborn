// Gerado de `store/analyze/StrengthenLevelIIAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../com/pickgliss/loader/DataAnalyzer";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { StrengthenLevelII } from "../../ddt/data/store/StrengthenLevelII";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";

export class StrengthenLevelIIAnalyzer extends DataAnalyzer {
  declare LevelItems1: Dictionary;
  declare LevelItems2: Dictionary;
  declare LevelItems3: Dictionary;
  declare LevelItems4: Dictionary;
  declare SucceedRate: number;
  declare _xml: XML;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc3_: number = 0;
    var _loc4_: StrengthenLevelII = null;
    this._xml = new XML(param1);
    this.LevelItems1 = new Dictionary(true);
    this.LevelItems2 = new Dictionary(true);
    this.LevelItems3 = new Dictionary(true);
    this.LevelItems4 = new Dictionary(true);
    var _loc2_: XMLList = this._xml.child("Item");
    if (this._xml.attribute("value").toString() == "true") {
      _loc3_ = 0;
      while (_loc3_ < _loc2_.length()) {
        _loc4_ = new StrengthenLevelII();
        ObjectUtils.copyPorpertiesByXML(_loc4_, _loc2_[_loc3_]);
        this.SucceedRate = _loc4_.DamagePlusRate;
        this.LevelItems1.set(_loc4_.StrengthenLevel, _loc4_.Rock);
        this.LevelItems2.set(_loc4_.StrengthenLevel, _loc4_.Rock1);
        this.LevelItems3.set(_loc4_.StrengthenLevel, _loc4_.Rock2);
        this.LevelItems4.set(_loc4_.StrengthenLevel, _loc4_.Rock3);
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
$class(StrengthenLevelIIAnalyzer, "store.analyze.StrengthenLevelIIAnalyzer", {
  fields(this: StrengthenLevelIIAnalyzer) {
    this.LevelItems1 ??= null;
    this.LevelItems2 ??= null;
    this.LevelItems3 ??= null;
    this.LevelItems4 ??= null;
    this.SucceedRate ??= 0;
    this._xml ??= null;
  },
  describe: "v:LevelItems1:flash.utils::Dictionary;v:LevelItems2:flash.utils::Dictionary;v:LevelItems3:flash.utils::Dictionary;v:LevelItems4:flash.utils::Dictionary;v:SucceedRate:int",
});
