// Gerado de `ddt/data/analyze/LanguageAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { StringUtils } from "../../../com/pickgliss/utils/StringUtils";

export class LanguageAnalyzer extends DataAnalyzer {
  declare languages: Dictionary;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc4_: string = null;
    var _loc5_: number = 0;
    var _loc6_: string = null;
    var _loc7_: string = null;
    var _loc2_: any[] = String(param1).split("\r\n");
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_.length) {
      _loc4_ = _loc2_[_loc3_];
      if (_loc4_.indexOf("#") != 0) {
        _loc4_ = _loc4_.replace("\\r", "\r");
        _loc4_ = _loc4_.replace("\\n", "\n");
        _loc5_ = _loc4_.indexOf(":");
        if (_loc5_ != -1) {
          _loc6_ = _loc4_.substring(0, _loc5_);
          _loc7_ = _loc4_.substr(_loc5_ + 1);
          _loc7_ = _loc7_.split("##")[0];
          this.languages.set(_loc6_, StringUtils.trimRight(_loc7_));
          this.onAnalyzeComplete();
        }
      }
      _loc3_++;
    }
  }

}
$class(LanguageAnalyzer, "ddt.data.analyze.LanguageAnalyzer", {
  fields(this: LanguageAnalyzer) {
    this.languages ??= null;
    this.languages = new Dictionary();
  },
  describe: "v:languages:flash.utils::Dictionary",
});
