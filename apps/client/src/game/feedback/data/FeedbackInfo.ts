// Gerado de `feedback/data/FeedbackInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class FeedbackInfo {
  declare _userID: number;
  declare _userName: string;
  declare _userNickName: string;
  declare _questionTitle: string;
  declare _questionContent: string;
  declare _occurrenceDate: string;
  declare _questionType: number;
  declare _goodsGetMethod: string;
  declare _goodsGetDate: string;
  declare _chargeOrderId: string;
  declare _chargeMethod: string;
  declare _chargeMoneys: number;
  declare _activityIsError: boolean;
  declare _activityName: string;
  declare _reportUserName: string;
  declare _reportUrl: string;
  declare _userFullName: string;
  declare _userPhone: string;
  declare _complaintsTitle: string;
  declare _complaintsSource: string;
  declare _appraisalGrade: string;
  declare _appraisalContent: string;

  constructor() {
    $init(this);
  }

  get question_title(): string {
    return this._questionTitle;
  }

  set question_title(param1: string) {
    this._questionTitle = param1;
  }

  get question_content(): string {
    return this._questionContent;
  }

  set question_content(param1: string) {
    this._questionContent = param1;
  }

  get occurrence_date(): string {
    return this._occurrenceDate;
  }

  set occurrence_date(param1: string) {
    this._occurrenceDate = param1;
  }

  get question_type(): number {
    return this._questionType;
  }

  set question_type(param1: number) {
    param1 |= 0;
    this._questionType = param1;
  }

  get goods_get_method(): string {
    return this._goodsGetMethod;
  }

  set goods_get_method(param1: string) {
    this._goodsGetMethod = param1;
  }

  get goods_get_date(): string {
    return this._goodsGetDate;
  }

  set goods_get_date(param1: string) {
    this._goodsGetDate = param1;
  }

  get charge_order_id(): string {
    return this._chargeOrderId;
  }

  set charge_order_id(param1: string) {
    this._chargeOrderId = param1;
  }

  get charge_method(): string {
    return this._chargeMethod;
  }

  set charge_method(param1: string) {
    this._chargeMethod = param1;
  }

  get charge_moneys(): number {
    return this._chargeMoneys;
  }

  set charge_moneys(param1: number) {
    param1 = +param1;
    this._chargeMoneys = param1;
  }

  get activity_is_error(): boolean {
    return this._activityIsError;
  }

  set activity_is_error(param1: boolean) {
    this._activityIsError = param1;
  }

  get activity_name(): string {
    return this._activityName;
  }

  set activity_name(param1: string) {
    this._activityName = param1;
  }

  get report_user_name(): string {
    return this._reportUserName;
  }

  set report_user_name(param1: string) {
    this._reportUserName = param1;
  }

  get report_url(): string {
    return this._reportUrl;
  }

  set report_url(param1: string) {
    this._reportUrl = param1;
  }

  get user_full_name(): string {
    return this._userFullName;
  }

  set user_full_name(param1: string) {
    this._userFullName = param1;
  }

  get user_phone(): string {
    return this._userPhone;
  }

  set user_phone(param1: string) {
    this._userPhone = param1;
  }

  get complaints_title(): string {
    return this._complaintsTitle;
  }

  set complaints_title(param1: string) {
    this._complaintsTitle = param1;
  }

  get complaints_source(): string {
    return this._complaintsSource;
  }

  set complaints_source(param1: string) {
    this._complaintsSource = param1;
  }

  get appraisal_grade(): string {
    return this._appraisalGrade;
  }

  set appraisal_grade(param1: string) {
    this._appraisalGrade = param1;
  }

  get appraisal_content(): string {
    return this._appraisalContent;
  }

  set appraisal_content(param1: string) {
    this._appraisalContent = param1;
  }

  get user_id(): number {
    return this._userID;
  }

  set user_id(param1: number) {
    param1 |= 0;
    this._userID = param1;
  }

  get user_name(): string {
    return this._userName;
  }

  set user_name(param1: string) {
    this._userName = param1;
  }

  get user_nick_name(): string {
    return this._userNickName;
  }

  set user_nick_name(param1: string) {
    this._userNickName = param1;
  }

}
$class(FeedbackInfo, "feedback.data.FeedbackInfo", {
  fields(this: FeedbackInfo) {
    this._userID ??= 0;
    this._userName ??= null;
    this._userNickName ??= null;
    this._questionTitle ??= null;
    this._questionContent ??= null;
    this._occurrenceDate ??= null;
    this._questionType ??= 0;
    this._goodsGetMethod ??= null;
    this._goodsGetDate ??= null;
    this._chargeOrderId ??= null;
    this._chargeMethod ??= null;
    this._chargeMoneys ??= NaN;
    this._activityIsError = true;
    this._activityName ??= null;
    this._reportUserName ??= null;
    this._reportUrl ??= null;
    this._userFullName ??= null;
    this._userPhone ??= null;
    this._complaintsTitle ??= null;
    this._complaintsSource ??= null;
    this._appraisalGrade ??= null;
    this._appraisalContent ??= null;
  },
  describe: "a:question_title:String:readwrite;a:question_content:String:readwrite;a:occurrence_date:String:readwrite;a:question_type:int:readwrite;a:goods_get_method:String:readwrite;a:goods_get_date:String:readwrite;a:charge_order_id:String:readwrite;a:charge_method:String:readwrite;a:charge_moneys:Number:readwrite;a:activity_is_error:Boolean:readwrite;a:activity_name:String:readwrite;a:report_user_name:String:readwrite;a:report_url:String:readwrite;a:user_full_name:String:readwrite;a:user_phone:String:readwrite;a:complaints_title:String:readwrite;a:complaints_source:String:readwrite;a:appraisal_grade:String:readwrite;a:appraisal_content:String:readwrite;a:user_id:int:readwrite;a:user_name:String:readwrite;a:user_nick_name:String:readwrite",
});
