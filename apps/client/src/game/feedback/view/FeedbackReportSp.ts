// Gerado de `feedback/view/FeedbackReportSp.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { FeedbackManager } from "../FeedbackManager";
import { FeedbackInfo } from "../data/FeedbackInfo";
import { Event } from "@ddt/flash/events/Event";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PathManager } from "../../ddt/manager/PathManager";
import { StringHelper } from "../../road7th/utils/StringHelper";
import type { TextButton } from "../../com/pickgliss/ui/controls/TextButton";
import type { TextArea } from "../../com/pickgliss/ui/text/TextArea";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { TextInput } from "../../com/pickgliss/ui/controls/TextInput";
import type { FeedbackSubmitFrame } from "./FeedbackSubmitFrame";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";

export class FeedbackReportSp extends Sprite {
  declare _closeBtn: TextButton;
  declare _detailTextArea: TextArea;
  declare _csTelText: FilterFrameText;
  declare _detailTextImg: Bitmap;
  declare _infoText: FilterFrameText;
  declare _reportTitleOrUrlAsterisk: Bitmap;
  declare _reportTitleOrUrlInput: TextInput;
  declare _reportTitleOrUrlTextImg: Bitmap;
  declare _reportUserNameAsterisk: Bitmap;
  declare _reportUserNameInput: TextInput;
  declare _reportUserNameTextImg: Bitmap;
  declare _submitBtn: TextButton;
  declare _submitFrame: FeedbackSubmitFrame;

  constructor() {
    super();
    $init(this);
    this._init();
  }

  get check(): boolean {
    if (this._submitFrame.feedbackInfo.question_type < 0) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("feedback.view.question_type"));
      return false;
    }
    if (!this._submitFrame.feedbackInfo.question_title) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("feedback.view.question_title"));
      return false;
    }
    if (!this._submitFrame.feedbackInfo.report_url) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("feedback.view.report_url"));
      return false;
    }
    if (!this._submitFrame.feedbackInfo.report_user_name) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("feedback.view.report_user_name"));
      return false;
    }
    if (!this._submitFrame.feedbackInfo.question_content) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("feedback.view.question_content"));
      return false;
    }
    if (this._submitFrame.feedbackInfo.question_content.length < 8) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("feedback.view.question_LessThanEight"));
      return false;
    }
    return true;
  }

  dispose(): void {
    this.remvoeEvent();
    ObjectUtils.disposeAllChildren(this);
    this._reportTitleOrUrlTextImg = null;
    this._reportTitleOrUrlInput = null;
    this._reportTitleOrUrlAsterisk = null;
    this._reportUserNameTextImg = null;
    this._reportUserNameInput = null;
    this._reportUserNameAsterisk = null;
    this._detailTextImg = null;
    this._csTelText = null;
    this._infoText = null;
    this._detailTextArea = null;
    this._submitBtn = null;
    this._closeBtn = null;
    this._submitFrame = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  setFeedbackInfo(): void {
    this._submitFrame.feedbackInfo.question_content = this._detailTextArea.text;
    this._submitFrame.feedbackInfo.report_url = this._reportTitleOrUrlInput.text;
    this._submitFrame.feedbackInfo.report_user_name = this._reportUserNameInput.text;
  }

  set submitFrame(param1: FeedbackSubmitFrame) {
    this._submitFrame = param1;
    if (this._submitFrame.feedbackInfo.question_content) {
      this._detailTextArea.text = this._submitFrame.feedbackInfo.question_content;
    }
    if (this._submitFrame.feedbackInfo.report_url) {
      this._reportTitleOrUrlInput.text = this._submitFrame.feedbackInfo.report_url;
    }
    if (this._submitFrame.feedbackInfo.report_user_name) {
      this._reportUserNameInput.text = this._submitFrame.feedbackInfo.report_user_name;
    }
    this.__texeInput(null);
  }

  __closeBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    FeedbackManager.instance.closeFrame();
  }

  __submitBtnClick(param1: MouseEvent): void {
    var _loc2_: FeedbackInfo = null;
    SoundManager.instance.play("008");
    this.setFeedbackInfo();
    if (this.check) {
      _loc2_ = new FeedbackInfo();
      _loc2_.question_type = this._submitFrame.feedbackInfo.question_type;
      _loc2_.question_title = this._submitFrame.feedbackInfo.question_title;
      _loc2_.occurrence_date = this._submitFrame.feedbackInfo.occurrence_date;
      _loc2_.question_content = this._submitFrame.feedbackInfo.question_content;
      _loc2_.report_url = this._submitFrame.feedbackInfo.report_url;
      _loc2_.report_user_name = this._submitFrame.feedbackInfo.report_user_name;
      FeedbackManager.instance.submitFeedbackInfo(_loc2_);
    }
  }

  __texeInput(param1: Event): void {
    this._infoText.text = LanguageMgr.GetTranslation("feedback.view.infoText", this._detailTextArea.maxChars - this._detailTextArea.textField.length);
  }

  _init(): void {
    var _loc1_: Rectangle = null;
    this._reportTitleOrUrlTextImg = ComponentFactory.Instance.creatBitmap("asset.feedback.reportTitleOrUrlTextImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.reportTitleOrUrlTextImgRec");
    ObjectUtils.copyPropertyByRectangle(this._reportTitleOrUrlTextImg, _loc1_);
    this.addChildAt(this._reportTitleOrUrlTextImg, 0);
    this._reportTitleOrUrlInput = ComponentFactory.Instance.creatComponentByStylename("feedback.textInput");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.reportTitleOrUrlInputRec");
    ObjectUtils.copyPropertyByRectangle(this._reportTitleOrUrlInput, _loc1_);
    this.addChildAt(this._reportTitleOrUrlInput, 0);
    this._reportTitleOrUrlAsterisk = ComponentFactory.Instance.creatBitmap("asset.feedback.asteriskImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.reportTitleOrUrlAsteriskRec");
    ObjectUtils.copyPropertyByRectangle(this._reportTitleOrUrlAsterisk, _loc1_);
    this.addChildAt(this._reportTitleOrUrlAsterisk, 0);
    this._reportUserNameTextImg = ComponentFactory.Instance.creatBitmap("asset.feedback.reportUserNameTextImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.reportUserNameTextImgRec");
    ObjectUtils.copyPropertyByRectangle(this._reportUserNameTextImg, _loc1_);
    this.addChildAt(this._reportUserNameTextImg, 0);
    this._reportUserNameInput = ComponentFactory.Instance.creatComponentByStylename("feedback.textInput");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.reportUserNameInputRec");
    ObjectUtils.copyPropertyByRectangle(this._reportUserNameInput, _loc1_);
    this.addChildAt(this._reportUserNameInput, 0);
    this._reportUserNameAsterisk = ComponentFactory.Instance.creatBitmap("asset.feedback.asteriskImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.reportUserNameAsteriskRec");
    ObjectUtils.copyPropertyByRectangle(this._reportUserNameAsterisk, _loc1_);
    this.addChildAt(this._reportUserNameAsterisk, 0);
    this._detailTextImg = ComponentFactory.Instance.creatBitmap("asset.feedback.detailTextImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.reportDetailTextImgRec");
    ObjectUtils.copyPropertyByRectangle(this._detailTextImg, _loc1_);
    this.addChildAt(this._detailTextImg, 0);
    this._infoText = ComponentFactory.Instance.creatComponentByStylename("feedback.infoText");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.reportDisappearInfoTextRec");
    ObjectUtils.copyPropertyByRectangle(this._infoText, _loc1_);
    this.addChildAt(this._infoText, 0);
    this._csTelText = ComponentFactory.Instance.creatComponentByStylename("feedback.csTelText");
    this._csTelText.text = LanguageMgr.GetTranslation("feedback.view.csTelNumber", PathManager.solveFeedbackTelNumber());
    if (!StringHelper.isNullOrEmpty(PathManager.solveFeedbackTelNumber())) {
      this.addChild(this._csTelText);
    }
    this._csTelText.y = this._infoText.y;
    this._detailTextArea = ComponentFactory.Instance.creatComponentByStylename("feedback.simpleTextArea");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.reportDetailTextAreaRec");
    ObjectUtils.copyPropertyByRectangle(this._detailTextArea, _loc1_);
    this.addChildAt(this._detailTextArea, 0);
    this._detailTextArea.text = "";
    this._infoText.text = LanguageMgr.GetTranslation("feedback.view.infoText", this._detailTextArea.maxChars);
    this._submitBtn = ComponentFactory.Instance.creatComponentByStylename("feedback.btn");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.submitBtnRec");
    ObjectUtils.copyPropertyByRectangle(this._submitBtn, _loc1_);
    this._submitBtn.text = LanguageMgr.GetTranslation("feedback.view.FeedbackSubmitSp.submitBtnText");
    this.addChildAt(this._submitBtn, 0);
    this._closeBtn = ComponentFactory.Instance.creatComponentByStylename("feedback.btn");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.closeBtnRec");
    ObjectUtils.copyPropertyByRectangle(this._closeBtn, _loc1_);
    this._closeBtn.text = LanguageMgr.GetTranslation("tank.invite.InviteView.close");
    this.addChildAt(this._closeBtn, 0);
    this.addEvent();
  }

  addEvent(): void {
    this._submitBtn.addEventListener(MouseEvent.CLICK, $m(this, "__submitBtnClick"));
    this._closeBtn.addEventListener(MouseEvent.CLICK, $m(this, "__closeBtnClick"));
    this._detailTextArea.textField.addEventListener(Event.CHANGE, $m(this, "__texeInput"));
  }

  remvoeEvent(): void {
    this._submitBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__submitBtnClick"));
    this._closeBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__closeBtnClick"));
    this._detailTextArea.textField.removeEventListener(Event.CHANGE, $m(this, "__texeInput"));
  }

}
$class(FeedbackReportSp, "feedback.view.FeedbackReportSp", {
  implements: [Disposeable],
  fields(this: FeedbackReportSp) {
    this._closeBtn ??= null;
    this._detailTextArea ??= null;
    this._csTelText ??= null;
    this._detailTextImg ??= null;
    this._infoText ??= null;
    this._reportTitleOrUrlAsterisk ??= null;
    this._reportTitleOrUrlInput ??= null;
    this._reportTitleOrUrlTextImg ??= null;
    this._reportUserNameAsterisk ??= null;
    this._reportUserNameInput ??= null;
    this._reportUserNameTextImg ??= null;
    this._submitBtn ??= null;
    this._submitFrame ??= null;
  },
  describe: "a:check:Boolean:readonly;a:submitFrame:feedback.view::FeedbackSubmitFrame:writeonly",
});
