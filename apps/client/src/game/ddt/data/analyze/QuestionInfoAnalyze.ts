// Gerado de `ddt/data/analyze/QuestionInfoAnalyze.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { DictionaryData } from "../../../road7th/data/DictionaryData";
import { QuestionInfo } from "../QuestionInfo";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";

export class QuestionInfoAnalyze extends DataAnalyzer {
  declare questionList: DictionaryData;
  declare allQuestion: any[];

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc3_: XMLList = null;
    var _loc4_: number = 0;
    var _loc5_: QuestionInfo = null;
    var _loc2_: XML = new XML(param1);
    this.allQuestion = [];
    this.questionList = new DictionaryData();
    if (_loc2_.attribute("value").toString() == "true") {
      _loc3_ = _loc2_.descendants("Item");
      _loc4_ = 0;
      while (_loc4_ < _loc3_.length()) {
        _loc5_ = new QuestionInfo();
        ObjectUtils.copyPorpertiesByXML(_loc5_, _loc3_[_loc4_]);
        if (this.allQuestion[_loc5_.QuestionCatalogID] == null) {
          this.allQuestion[_loc5_.QuestionCatalogID] = new DictionaryData();
        }
        this.allQuestion[_loc5_.QuestionCatalogID].add(_loc5_.QuestionID, _loc5_);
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
$class(QuestionInfoAnalyze, "ddt.data.analyze.QuestionInfoAnalyze", {
  fields(this: QuestionInfoAnalyze) {
    this.questionList ??= null;
    this.allQuestion ??= null;
  },
  describe: "v:questionList:road7th.data::DictionaryData;v:allQuestion:Array",
});
