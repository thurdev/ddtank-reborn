// Gerado de `ddt/manager/LanguageMgr.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";
import type { LanguageAnalyzer } from "../data/analyze/LanguageAnalyzer";

export class LanguageMgr {
  static _dic: Dictionary = null;
  static _reg: RegExp = /\{(\d+)\}/;

  constructor() {
    $init(this);
  }

  static setup(param1: LanguageAnalyzer): void {
    LanguageMgr._dic = param1.languages;
  }

  static GetTranslation(param1: string, ...rest: any[]): string {
    var _loc5_: number = 0;
    var _loc6_: string = null;
    var _loc7_: number = 0;
    var _loc3_: string = !!Boolean(LanguageMgr._dic.get(param1)) ? LanguageMgr._dic.get(param1) : "";
    var _loc4_: any = LanguageMgr._reg.exec(_loc3_);
    while (_loc4_ && rest.length > 0) {
      _loc5_ = int(_loc4_[1]);
      _loc6_ = String(rest[_loc5_]);
      if (_loc5_ >= 0 && _loc5_ < rest.length) {
        _loc7_ = _loc6_.indexOf("$");
        if (_loc7_ > -1) {
          _loc6_ = _loc6_.slice(0, _loc7_) + "$" + _loc6_.slice(_loc7_);
        }
        _loc3_ = _loc3_.replace(LanguageMgr._reg, _loc6_);
      }
      else {
        _loc3_ = _loc3_.replace(LanguageMgr._reg, "{}");
      }
      _loc4_ = LanguageMgr._reg.exec(_loc3_);
    }
    return _loc3_;
  }

}
$class(LanguageMgr, "ddt.manager.LanguageMgr");
