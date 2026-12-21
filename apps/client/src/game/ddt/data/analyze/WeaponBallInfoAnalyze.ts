// Gerado de `ddt/data/analyze/WeaponBallInfoAnalyze.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, XML, XMLList, int } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { Dictionary } from "@ddt/flash/utils/Dictionary";

export class WeaponBallInfoAnalyze extends DataAnalyzer {
  declare bombs: Dictionary;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var xmllist: XMLList = null;
    var i: number = 0;
    var attr: XMLList = null;
    var bombIds: any[] = null;
    var TemplateID: number = 0;
    var item: XML = null;
    var propname: string = null;
    var value: number = 0;
    var data: any = param1;
    var xml: XML = new XML(data);
    this.bombs = new Dictionary();
    if (xml.attribute("value").toString() == "true") {
      xmllist = xml.descendants("Item");
      i = 0;
      while (i < xmllist.length()) {
        attr = xmllist[i].attributes();
        bombIds = [];
        for (item of $each(attr)) {
          propname = item.name().toString();
          try {
            if (propname == "TemplateID") {
              TemplateID = int(item);
            }
            else {
              value = int(item);
              bombIds.push(value);
            }
          } catch (e: any) {
            continue;
          }
        }
        this.bombs.set(TemplateID, bombIds);
        i++;
      }
      this.onAnalyzeComplete();
    }
    else {
      this.message = String(xml.attribute("message"));
      this.onAnalyzeError();
      this.onAnalyzeComplete();
    }
  }

}
$class(WeaponBallInfoAnalyze, "ddt.data.analyze.WeaponBallInfoAnalyze", {
  fields(this: WeaponBallInfoAnalyze) {
    this.bombs ??= null;
  },
  describe: "v:bombs:flash.utils::Dictionary",
});
