// Gerado de `newTitle/analyzer/NewTitleDataAnalyz.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../com/pickgliss/loader/DataAnalyzer";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { NewTitleModel } from "../model/NewTitleModel";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";

export class NewTitleDataAnalyz extends DataAnalyzer {
  declare _newTitleList: Dictionary;

  constructor(onCompleteCall: Function) {
    super(onCompleteCall);
  }

  analyze(data: any): void {
    var _loc3_: any = null;
    var _loc5_: number = 0;
    var _loc4_: any = null;
    this._newTitleList = new Dictionary();
    var _loc2_: XML = new XML(data);
    if (_loc2_.attribute("value").toString() == "true") {
      _loc3_ = _loc2_.descendants("Item");
      _loc5_ = 0;
      while (_loc5_ < _loc3_.length()) {
        _loc4_ = new NewTitleModel();
        ObjectUtils.copyPorpertiesByXML(_loc4_, _loc3_[_loc5_]);
        this._newTitleList.set(_loc4_.id, _loc4_);
        _loc5_++;
      }
      this.onAnalyzeComplete();
    }
    else {
      this.message = String(_loc2_.attribute("message"));
      this.onAnalyzeError();
      this.onAnalyzeError();
    }
  }

  get list(): Dictionary {
    return this._newTitleList;
  }

}
$class(NewTitleDataAnalyz, "newTitle.analyzer.NewTitleDataAnalyz", {
  fields(this: NewTitleDataAnalyz) {
    this._newTitleList ??= null;
  },
  describe: "v:_newTitleList:flash.utils::Dictionary;a:list:flash.utils::Dictionary:readonly",
});
