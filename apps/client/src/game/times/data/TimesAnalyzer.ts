// Gerado de `times/data/TimesAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList, int } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../com/pickgliss/loader/DataAnalyzer";
import { TimesPicInfo } from "./TimesPicInfo";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";

export class TimesAnalyzer extends DataAnalyzer {
  declare webPath: string;
  declare edition: number;
  declare editor: string;
  declare nextDate: string;
  declare smallPicInfos: TimesPicInfo[];
  declare bigPicInfos: TimesPicInfo[];
  declare contentInfos: any[];

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var xmllist: XMLList = null;
    var i: number = 0;
    var k: number = 0;
    var info: TimesPicInfo = null;
    var info1: TimesPicInfo = null;
    var info2: TimesPicInfo = null;
    var data: any = param1;
    this.smallPicInfos = [];
    this.bigPicInfos = [];
    var xml: XML = new XML(data);
    if (xml.attribute("value").toString() == "true") {
      this.webPath = String(xml.attribute("webPath"));
      this.edition = int(xml.attribute("edition"));
      this.editor = String(xml.attribute("editor"));
      this.nextDate = String(xml.attribute("nextDate"));
      xmllist = xml.descendants("item").filter(($filterItem: any) => $filterItem.attribute("type").toString() == "small");
      i = 0;
      while (i < xmllist.length()) {
        info = new TimesPicInfo();
        ObjectUtils.copyPorpertiesByXML(info, xmllist[i]);
        this.smallPicInfos.push(info);
        i++;
      }
      xmllist = xml.descendants("item").filter(($filterItem: any) => $filterItem.attribute("type").toString() == "big");
      i = 0;
      while (i < xmllist.length()) {
        info1 = new TimesPicInfo();
        ObjectUtils.copyPorpertiesByXML(info1, xmllist[i]);
        this.bigPicInfos.push(info1);
        i++;
      }
      this.contentInfos = new Array();
      k = 0;
      while (k < 4) {
        xmllist = xml.descendants("item").filter(($filterItem: any) => $filterItem.attribute("type").toString() == "category" + String(k));
        this.contentInfos.push([]);
        i = 0;
        while (i < xmllist.length()) {
          info2 = new TimesPicInfo();
          ObjectUtils.copyPorpertiesByXML(info2, xmllist[i]);
          info2.category = k;
          info2.page = i;
          this.contentInfos[k].push(info2);
          i++;
        }
        k++;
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
$class(TimesAnalyzer, "times.data.TimesAnalyzer", {
  fields(this: TimesAnalyzer) {
    this.webPath ??= null;
    this.edition ??= 0;
    this.editor ??= null;
    this.nextDate ??= null;
    this.smallPicInfos ??= null;
    this.bigPicInfos ??= null;
    this.contentInfos ??= null;
  },
  describe: "v:webPath:String;v:edition:int;v:editor:String;v:nextDate:String;v:smallPicInfos:__AS3__.vec::Vector.<times.data::TimesPicInfo>;v:bigPicInfos:__AS3__.vec::Vector.<times.data::TimesPicInfo>;v:contentInfos:Array",
});
