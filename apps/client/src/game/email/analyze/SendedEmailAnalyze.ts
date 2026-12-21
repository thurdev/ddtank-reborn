// Gerado de `email/analyze/SendedEmailAnalyze.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../com/pickgliss/loader/DataAnalyzer";
import { EmailInfoOfSended } from "../data/EmailInfoOfSended";
import { describeType } from "@ddt/flash/utils/functions";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";

export class SendedEmailAnalyze extends DataAnalyzer {
  declare _list: any[];

  constructor(onCompleteCall: Function) {
    super(onCompleteCall);
  }

  analyze(data: any): void {
    var xmllist: XMLList = null;
    var ecInfo: XML = null;
    var i: number = 0;
    var info: EmailInfoOfSended = null;
    this._list = new Array();
    var xml: XML = new XML(data);
    if (xml.attribute("value").toString() == "true") {
      xmllist = xml.child("Item");
      ecInfo = describeType(new EmailInfoOfSended());
      for (i = 0; i < xmllist.length(); i++) {
        info = new EmailInfoOfSended();
        ObjectUtils.copyPorpertiesByXML(info, xmllist[i]);
        this.list.push(info);
      }
      this.onAnalyzeComplete();
    }
    else {
      this.message = String(xml.attribute("message"));
      this.onAnalyzeError();
      this.onAnalyzeComplete();
    }
  }

  get list(): any[] {
    return this._list;
  }

}
$class(SendedEmailAnalyze, "email.analyze.SendedEmailAnalyze", {
  fields(this: SendedEmailAnalyze) {
    this._list ??= null;
  },
  describe: "a:list:Array:readonly",
});
