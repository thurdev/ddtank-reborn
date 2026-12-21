// Gerado de `ddt/data/analyze/BallInfoAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList, int } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { BallInfo } from "../BallInfo";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";

export class BallInfoAnalyzer extends DataAnalyzer {
  declare list: BallInfo[];

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc3_: XMLList = null;
    var _loc4_: number = 0;
    var _loc5_: BallInfo = null;
    var _loc2_: XML = new XML(param1);
    this.list = [];
    if (_loc2_.attribute("value").toString() == "true") {
      _loc3_ = _loc2_.descendants("Item");
      _loc4_ = 0;
      while (_loc4_ < _loc3_.length()) {
        _loc5_ = new BallInfo();
        ObjectUtils.copyPorpertiesByXML(_loc5_, _loc3_[_loc4_]);
        _loc5_.blastOutID = int(_loc3_[_loc4_].attribute("BombPartical"));
        _loc5_.craterID = int(_loc3_[_loc4_].attribute("Crater"));
        _loc5_.FlyingPartical = int(_loc3_[_loc4_].attribute("FlyingPartical"));
        this.list.push(_loc5_);
        _loc4_++;
      }
      this.onAnalyzeComplete();
    }
    else {
      this.message = String(_loc2_.attribute("message"));
      this.onAnalyzeError();
      this.onAnalyzeComplete();
    }
  }

}
$class(BallInfoAnalyzer, "ddt.data.analyze.BallInfoAnalyzer", {
  fields(this: BallInfoAnalyzer) {
    this.list ??= null;
  },
  describe: "v:list:__AS3__.vec::Vector.<ddt.data::BallInfo>",
});
