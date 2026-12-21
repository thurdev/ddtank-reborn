// Gerado de `ddt/data/analyze/LoadPlayerWebsiteInfoAnalyze.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { Dictionary } from "@ddt/flash/utils/Dictionary";

export class LoadPlayerWebsiteInfoAnalyze extends DataAnalyzer {
  declare info: Dictionary;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc2_: XML = new XML(param1);
    if (_loc2_) {
      this.info.set("uid", _loc2_.child("uid").toString());
      this.info.set("name", _loc2_.child("name").toString());
      this.info.set("gender", _loc2_.child("gender").toString());
      this.info.set("userName", _loc2_.child("userName").toString());
      this.info.set("university", _loc2_.child("university").toString());
      this.info.set("city", _loc2_.child("city").toString());
      this.info.set("tinyHeadUrl", _loc2_.child("tinyHeadUrl").toString());
      this.info.set("largeHeadUrl", _loc2_.child("largeHeadUrl").toString());
      this.info.set("personWeb", _loc2_.child("personWeb").toString());
      this.onAnalyzeComplete();
    }
    else {
      this.message = String(_loc2_.attribute("message"));
      this.onAnalyzeError();
      this.onAnalyzeComplete();
    }
  }

}
$class(LoadPlayerWebsiteInfoAnalyze, "ddt.data.analyze.LoadPlayerWebsiteInfoAnalyze", {
  fields(this: LoadPlayerWebsiteInfoAnalyze) {
    this.info ??= null;
    this.info = new Dictionary(true);
  },
  describe: "v:info:flash.utils::Dictionary",
});
