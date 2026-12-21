// Gerado de `feedback/analyze/LoadFeedbackReplyAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $toXML, XML, XMLList, int } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../com/pickgliss/loader/DataAnalyzer";
import { DictionaryData } from "../../road7th/data/DictionaryData";
import { FeedbackReplyInfo } from "../data/FeedbackReplyInfo";

export class LoadFeedbackReplyAnalyzer extends DataAnalyzer {
  declare listData: DictionaryData;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc2_: XMLList = null;
    var _loc3_: number = 0;
    var _loc4_: FeedbackReplyInfo = null;
    if (String(param1) != "0" || !param1) {
      this.listData = new DictionaryData();
      _loc2_ = $toXML(param1).descendants("Question");
      if (_loc2_) {
        _loc3_ = 0;
        while (_loc3_ < _loc2_.length()) {
          _loc4_ = new FeedbackReplyInfo();
          _loc4_.questionId = String(_loc2_[_loc3_].attribute("QuestionID"));
          _loc4_.replyId = int(_loc2_[_loc3_].attribute("ReplyID"));
          _loc4_.occurrenceDate = String(_loc2_[_loc3_].attribute("OccurrenceDate"));
          _loc4_.questionTitle = String(_loc2_[_loc3_].attribute("Title"));
          _loc4_.questionContent = String(_loc2_[_loc3_].attribute("QuestionContent"));
          _loc4_.replyContent = String(_loc2_[_loc3_].attribute("ReplyContent"));
          _loc4_.stopReply = String(_loc2_[_loc3_].attribute("StopReply"));
          this.listData.add(_loc4_.questionId + "_" + _loc4_.replyId, _loc4_);
          _loc3_++;
        }
      }
    }
    this.onAnalyzeComplete();
  }

}
$class(LoadFeedbackReplyAnalyzer, "feedback.analyze.LoadFeedbackReplyAnalyzer", {
  fields(this: LoadFeedbackReplyAnalyzer) {
    this.listData ??= null;
  },
  describe: "v:listData:road7th.data::DictionaryData",
});
