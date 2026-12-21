// Gerado de `ddt/data/analyze/VipSettingAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList, int } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { VipSetting } from "../../../vip/data/VipSetting";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";

export class VipSettingAnalyzer extends DataAnalyzer {
  declare VipSettings: Dictionary;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc3_: XMLList = null;
    var _loc4_: number = 0;
    var _loc5_: VipSetting = null;
    var _loc6_: number = 0;
    var _loc2_: XML = new XML(param1);
    this.VipSettings = new Dictionary();
    if (_loc2_.attribute("value").toString() == "true") {
      _loc3_ = _loc2_.descendants("Item");
      _loc4_ = 0;
      while (_loc4_ < _loc3_.length()) {
        _loc5_ = new VipSetting();
        ObjectUtils.copyPorpertiesByXML(_loc5_, _loc3_[_loc4_]);
        _loc6_ = int(_loc3_[_loc4_].attribute("VIPLevel"));
        this.VipSettings.set(_loc6_, _loc5_);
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
$class(VipSettingAnalyzer, "ddt.data.analyze.VipSettingAnalyzer", {
  fields(this: VipSettingAnalyzer) {
    this.VipSettings ??= null;
  },
  describe: "v:VipSettings:flash.utils::Dictionary",
});
