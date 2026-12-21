// Gerado de `feedback/data/FeedbackReplyInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class FeedbackReplyInfo {
  declare _questionId: string;
  declare _questionTitle: string;
  declare _occurrenceDate: string;
  declare _questionContent: string;
  declare _replyId: number;
  declare _nickName: string;
  declare _replyDate: Date;
  declare _replyContent: string;
  declare _stopReply: string;

  constructor() {
    $init(this);
  }

  get questionId(): string {
    return this._questionId;
  }

  set questionId(param1: string) {
    this._questionId = param1;
  }

  get replyId(): number {
    return this._replyId;
  }

  set replyId(param1: number) {
    param1 |= 0;
    this._replyId = param1;
  }

  get nickName(): string {
    return this._nickName;
  }

  set nickName(param1: string) {
    this._nickName = param1;
  }

  get replyDate(): Date {
    return this._replyDate;
  }

  set replyDate(param1: Date) {
    this._replyDate = param1;
  }

  get replyContent(): string {
    return this._replyContent;
  }

  set replyContent(param1: string) {
    this._replyContent = param1;
  }

  get stopReply(): string {
    return this._stopReply;
  }

  set stopReply(param1: string) {
    this._stopReply = param1;
  }

  get questionTitle(): string {
    return this._questionTitle;
  }

  set questionTitle(param1: string) {
    this._questionTitle = param1;
  }

  get occurrenceDate(): string {
    return this._occurrenceDate;
  }

  set occurrenceDate(param1: string) {
    this._occurrenceDate = param1;
  }

  get questionContent(): string {
    return this._questionContent;
  }

  set questionContent(param1: string) {
    this._questionContent = param1;
  }

}
$class(FeedbackReplyInfo, "feedback.data.FeedbackReplyInfo", {
  fields(this: FeedbackReplyInfo) {
    this._questionId ??= null;
    this._questionTitle ??= null;
    this._occurrenceDate ??= null;
    this._questionContent ??= null;
    this._replyId ??= 0;
    this._nickName ??= null;
    this._replyDate ??= null;
    this._replyContent ??= null;
    this._stopReply ??= null;
  },
  describe: "a:questionId:String:readwrite;a:replyId:int:readwrite;a:nickName:String:readwrite;a:replyDate:Date:readwrite;a:replyContent:String:readwrite;a:stopReply:String:readwrite;a:questionTitle:String:readwrite;a:occurrenceDate:String:readwrite;a:questionContent:String:readwrite",
});
