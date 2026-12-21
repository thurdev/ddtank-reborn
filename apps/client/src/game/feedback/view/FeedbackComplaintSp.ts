// Gerado de `feedback/view/FeedbackComplaintSp.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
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
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { TextInput } from "../../com/pickgliss/ui/controls/TextInput";
import type { TextArea } from "../../com/pickgliss/ui/text/TextArea";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { FeedbackSubmitFrame } from "./FeedbackSubmitFrame";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";

export class FeedbackComplaintSp extends Sprite {
  declare _closeBtn: TextButton;
  declare _complaintSourceAsterisk: Bitmap;
  declare _complaintSourceInput: TextInput;
  declare _complaintSourceTextImg: Bitmap;
  declare _complaintTitleAsterisk: Bitmap;
  declare _complaintTitleInput: TextInput;
  declare _complaintTitleTextImg: Bitmap;
  declare _detailTextArea: TextArea;
  declare _csTelText: FilterFrameText;
  declare _detailTextImg: Bitmap;
  declare _infoText: FilterFrameText;
  declare _playersMobileAsterisk: Bitmap;
  declare _playersMobileInput: TextInput;
  declare _playersMobileTextImg: Bitmap;
  declare _playersNameAsterisk: Bitmap;
  declare _playersNameInput: TextInput;
  declare _playersNameTextImg: Bitmap;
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
    if (!this._submitFrame.feedbackInfo.user_full_name) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("feedback.view.user_full_name"));
      return false;
    }
    if (!this._submitFrame.feedbackInfo.user_phone) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("feedback.view.user_phone"));
      return false;
    }
    if (!this._submitFrame.feedbackInfo.complaints_title) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("feedback.view.complaints_title"));
      return false;
    }
    if (!this._submitFrame.feedbackInfo.complaints_source) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("feedback.view.complaints_source"));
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
    this._playersNameTextImg = null;
    this._playersNameInput = null;
    this._playersNameAsterisk = null;
    this._playersMobileTextImg = null;
    this._playersMobileInput = null;
    this._playersMobileAsterisk = null;
    this._complaintTitleTextImg = null;
    this._complaintTitleInput = null;
    this._complaintTitleAsterisk = null;
    this._complaintSourceTextImg = null;
    this._complaintSourceInput = null;
    this._complaintSourceAsterisk = null;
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
    this._submitFrame.feedbackInfo.user_full_name = this._playersNameInput.text;
    this._submitFrame.feedbackInfo.user_phone = this._playersMobileInput.text;
    this._submitFrame.feedbackInfo.complaints_title = this._complaintTitleInput.text;
    this._submitFrame.feedbackInfo.complaints_source = this._complaintSourceInput.text;
  }

  set submitFrame(param1: FeedbackSubmitFrame) {
    this._submitFrame = param1;
    if (this._submitFrame.feedbackInfo.question_content) {
      this._detailTextArea.text = this._submitFrame.feedbackInfo.question_content;
    }
    if (this._submitFrame.feedbackInfo.user_full_name) {
      this._playersNameInput.text = this._submitFrame.feedbackInfo.user_full_name;
    }
    if (this._submitFrame.feedbackInfo.user_phone) {
      this._playersMobileInput.text = this._submitFrame.feedbackInfo.user_phone;
    }
    if (this._submitFrame.feedbackInfo.complaints_title) {
      this._complaintTitleInput.text = this._submitFrame.feedbackInfo.complaints_title;
    }
    if (this._submitFrame.feedbackInfo.complaints_source) {
      this._complaintSourceInput.text = this._submitFrame.feedbackInfo.complaints_source;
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
      _loc2_.user_full_name = this._submitFrame.feedbackInfo.user_full_name;
      _loc2_.user_phone = this._submitFrame.feedbackInfo.user_phone;
      _loc2_.complaints_title = this._submitFrame.feedbackInfo.complaints_title;
      _loc2_.complaints_source = this._submitFrame.feedbackInfo.complaints_source;
      FeedbackManager.instance.submitFeedbackInfo(_loc2_);
    }
  }

  __texeInput(param1: Event): void {
    this._infoText.text = LanguageMgr.GetTranslation("feedback.view.infoText", this._detailTextArea.maxChars - this._detailTextArea.textField.length);
  }

  _init(): void {
    var _loc1_: Rectangle = null;
    this._playersNameTextImg = ComponentFactory.Instance.creatBitmap("asset.feedback.playersNameTextImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.playersNameTextImgRec");
    ObjectUtils.copyPropertyByRectangle(this._playersNameTextImg, _loc1_);
    this.addChildAt(this._playersNameTextImg, 0);
    this._playersNameInput = ComponentFactory.Instance.creatComponentByStylename("feedback.textInput");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.playersNamelInputRec");
    ObjectUtils.copyPropertyByRectangle(this._playersNameInput, _loc1_);
    this.addChildAt(this._playersNameInput, 0);
    this._playersNameAsterisk = ComponentFactory.Instance.creatBitmap("asset.feedback.asteriskImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.playersNameAsteriskRec");
    ObjectUtils.copyPropertyByRectangle(this._playersNameAsterisk, _loc1_);
    this.addChildAt(this._playersNameAsterisk, 0);
    this._playersMobileTextImg = ComponentFactory.Instance.creatBitmap("asset.feedback.playersMobileTextImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.playersMobileTextImgRec");
    ObjectUtils.copyPropertyByRectangle(this._playersMobileTextImg, _loc1_);
    this.addChildAt(this._playersMobileTextImg, 0);
    this._playersMobileInput = ComponentFactory.Instance.creatComponentByStylename("feedback.textInput");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.playersMobileInputRec");
    ObjectUtils.copyPropertyByRectangle(this._playersMobileInput, _loc1_);
    this._playersMobileInput.textField.restrict = "0-9";
    this.addChildAt(this._playersMobileInput, 0);
    this._playersMobileAsterisk = ComponentFactory.Instance.creatBitmap("asset.feedback.asteriskImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.playersMobileAsteriskRec");
    ObjectUtils.copyPropertyByRectangle(this._playersMobileAsterisk, _loc1_);
    this.addChildAt(this._playersMobileAsterisk, 0);
    this._complaintTitleTextImg = ComponentFactory.Instance.creatBitmap("asset.feedback.complaintTitleTextImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.complaintTitleTextImgRec");
    ObjectUtils.copyPropertyByRectangle(this._complaintTitleTextImg, _loc1_);
    this.addChildAt(this._complaintTitleTextImg, 0);
    this._complaintTitleInput = ComponentFactory.Instance.creatComponentByStylename("feedback.textInput");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.complaintTitleInputRec");
    ObjectUtils.copyPropertyByRectangle(this._complaintTitleInput, _loc1_);
    this.addChildAt(this._complaintTitleInput, 0);
    this._complaintTitleAsterisk = ComponentFactory.Instance.creatBitmap("asset.feedback.asteriskImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.complaintTitleAsteriskRec");
    ObjectUtils.copyPropertyByRectangle(this._complaintTitleAsterisk, _loc1_);
    this.addChildAt(this._complaintTitleAsterisk, 0);
    this._complaintSourceTextImg = ComponentFactory.Instance.creatBitmap("asset.feedback.complaintSourceTextImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.complaintSourceTextImgRec");
    ObjectUtils.copyPropertyByRectangle(this._complaintSourceTextImg, _loc1_);
    this.addChildAt(this._complaintSourceTextImg, 0);
    this._complaintSourceInput = ComponentFactory.Instance.creatComponentByStylename("feedback.textInput");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.complaintSourceInputRec");
    ObjectUtils.copyPropertyByRectangle(this._complaintSourceInput, _loc1_);
    this.addChildAt(this._complaintSourceInput, 0);
    this._complaintSourceAsterisk = ComponentFactory.Instance.creatBitmap("asset.feedback.asteriskImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.complaintSourceAsteriskRec");
    ObjectUtils.copyPropertyByRectangle(this._complaintSourceAsterisk, _loc1_);
    this.addChildAt(this._complaintSourceAsterisk, 0);
    this._detailTextImg = ComponentFactory.Instance.creatBitmap("asset.feedback.detailTextImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.complaintDetailTextImgRec");
    ObjectUtils.copyPropertyByRectangle(this._detailTextImg, _loc1_);
    this.addChildAt(this._detailTextImg, 0);
    this._csTelText = ComponentFactory.Instance.creatComponentByStylename("feedback.csTelText");
    this._csTelText.text = LanguageMgr.GetTranslation("feedback.view.csTelNumber", PathManager.solveFeedbackTelNumber());
    if (!StringHelper.isNullOrEmpty(PathManager.solveFeedbackTelNumber())) {
      this.addChild(this._csTelText);
    }
    this._infoText = ComponentFactory.Instance.creatComponentByStylename("feedback.infoText");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.complaintDisappearInfoTextRec");
    ObjectUtils.copyPropertyByRectangle(this._infoText, _loc1_);
    this._csTelText.y = this._infoText.y;
    this.addChildAt(this._infoText, 0);
    this._detailTextArea = ComponentFactory.Instance.creatComponentByStylename("feedback.simpleTextArea");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.complaintDetailTextAreaRec");
    ObjectUtils.copyPropertyByRectangle(this._detailTextArea, _loc1_);
    this.addChildAt(this._detailTextArea, 0);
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
$class(FeedbackComplaintSp, "feedback.view.FeedbackComplaintSp", {
  implements: [Disposeable],
  fields(this: FeedbackComplaintSp) {
    this._closeBtn ??= null;
    this._complaintSourceAsterisk ??= null;
    this._complaintSourceInput ??= null;
    this._complaintSourceTextImg ??= null;
    this._complaintTitleAsterisk ??= null;
    this._complaintTitleInput ??= null;
    this._complaintTitleTextImg ??= null;
    this._detailTextArea ??= null;
    this._csTelText ??= null;
    this._detailTextImg ??= null;
    this._infoText ??= null;
    this._playersMobileAsterisk ??= null;
    this._playersMobileInput ??= null;
    this._playersMobileTextImg ??= null;
    this._playersNameAsterisk ??= null;
    this._playersNameInput ??= null;
    this._playersNameTextImg ??= null;
    this._submitBtn ??= null;
    this._submitFrame ??= null;
  },
  describe: "a:check:Boolean:readonly;a:submitFrame:feedback.view::FeedbackSubmitFrame:writeonly",
});
