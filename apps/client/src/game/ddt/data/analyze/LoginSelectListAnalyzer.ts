// Gerado de `ddt/data/analyze/LoginSelectListAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, $sort, $toXML, XML, XMLList, int } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { Role } from "../Role";
import { DateUtils } from "../../../road7th/utils/DateUtils";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";

export class LoginSelectListAnalyzer extends DataAnalyzer {
  declare list: Role[];
  declare totalCount: number;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc3_: XMLList = null;
    var _loc4_: number = 0;
    var _loc5_: Role = null;
    var _loc2_: XML = new XML(param1);
    if (_loc2_.attribute("value").toString() == "true") {
      this.list = [];
      this.totalCount = int(_loc2_.attribute("total"));
      _loc3_ = $toXML(_loc2_).descendants("Item");
      _loc4_ = 0;
      while (_loc4_ < _loc3_.length()) {
        _loc5_ = new Role();
        _loc5_.LastDate = DateUtils.decodeDated(String(_loc3_[_loc4_].attribute("LastDate")));
        ObjectUtils.copyPorpertiesByXML(_loc5_, _loc3_[_loc4_]);
        this.list.push(_loc5_);
        _loc4_++;
      }
      $sort(this.list, $m(this, "sortLastDate"));
      this.onAnalyzeComplete();
    }
    else {
      this.message = String(_loc2_.attribute("message"));
      this.onAnalyzeError();
    }
  }

  sortLastDate(param1: Role, param2: Role): number {
    var _loc3_: number = 0;
    if (param1.LastDate.time < param2.LastDate.time) {
      _loc3_ = 1;
    }
    else {
      _loc3_ = -1;
    }
    return _loc3_;
  }

}
$class(LoginSelectListAnalyzer, "ddt.data.analyze.LoginSelectListAnalyzer", {
  fields(this: LoginSelectListAnalyzer) {
    this.list ??= null;
    this.totalCount ??= 0;
  },
  describe: "v:list:__AS3__.vec::Vector.<ddt.data::Role>;v:totalCount:int",
});
