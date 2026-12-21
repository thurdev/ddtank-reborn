// Gerado de `feedback/view/FeedbackStealHandSp.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { Point } from "@ddt/flash/geom/Point";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { Event } from "@ddt/flash/events/Event";
import { FeedbackManager } from "../FeedbackManager";
import { FeedbackInfo } from "../data/FeedbackInfo";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { TextFieldType } from "@ddt/flash/text/TextFieldType";
import { PathManager } from "../../ddt/manager/PathManager";
import { StringHelper } from "../../road7th/utils/StringHelper";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { TextInput } from "../../com/pickgliss/ui/controls/TextInput";
import type { TextButton } from "../../com/pickgliss/ui/controls/TextButton";
import type { TextArea } from "../../com/pickgliss/ui/text/TextArea";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { FeedbackSubmitFrame } from "./FeedbackSubmitFrame";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";

export class FeedbackStealHandSp extends Sprite {
  declare _acquirementAsterisk: Bitmap;
  declare _acquirementTextImg: Bitmap;
  declare _acquirementTextInput: TextInput;
  declare _backBtn: TextButton;
  declare _closeBtn: TextButton;
  declare _detailTextArea: TextArea;
  declare _csTelPos: Point;
  declare _csTelText: FilterFrameText;
  declare _detailTextImg: Bitmap;
  declare _infoText: FilterFrameText;
  declare _explainTextArea: TextArea;
  declare _getTimeAsterisk: Bitmap;
  declare _infoDateText: FilterFrameText;
  declare _getTimeTextImg: Bitmap;
  declare _getTimeTextInput: TextInput;
  declare _nextBtn: TextButton;
  declare _submitBtn: TextButton;
  declare _submitFrame: FeedbackSubmitFrame;

  constructor() {
    super();
    $init(this);
    this._init();
  }

  get check(): boolean {
    if (!this._submitFrame.feedbackInfo.goods_get_method) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("feedback.view.goods_get_method"));
      return false;
    }
    if (!this._submitFrame.feedbackInfo.goods_get_date) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("feedback.view.goods_get_date"));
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
    this._explainTextArea = null;
    this._acquirementTextImg = null;
    this._acquirementTextInput = null;
    this._acquirementAsterisk = null;
    this._getTimeTextImg = null;
    this._getTimeTextInput = null;
    this._getTimeAsterisk = null;
    this._infoDateText = null;
    this._detailTextImg = null;
    this._csTelText = null;
    this._infoText = null;
    this._detailTextArea = null;
    this._nextBtn = null;
    this._closeBtn = null;
    this._backBtn = null;
    this._submitBtn = null;
    this._submitFrame = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  setFeedbackInfo(): void {
    this._submitFrame.feedbackInfo.question_content = this._detailTextArea.text;
    this._submitFrame.feedbackInfo.goods_get_method = this._acquirementTextInput.text;
    this._submitFrame.feedbackInfo.goods_get_date = this._getTimeTextInput.text;
  }

  set submitFrame(param1: FeedbackSubmitFrame) {
    this._submitFrame = param1;
    if (this._submitFrame.feedbackInfo.question_content) {
      this._detailTextArea.text = this._submitFrame.feedbackInfo.question_content;
    }
    if (this._submitFrame.feedbackInfo.goods_get_method) {
      this._acquirementTextInput.text = this._submitFrame.feedbackInfo.goods_get_method;
    }
    if (this._submitFrame.feedbackInfo.goods_get_date) {
      this._getTimeTextInput.text = this._submitFrame.feedbackInfo.goods_get_date;
    }
    this.__texeInput(null);
  }

  __backBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._submitFrame.problemCombox.mouseEnabled = true;
    this._submitFrame.problemCombox.mouseChildren = true;
    this._submitFrame.problemTitleInput.mouseEnabled = true;
    this._submitFrame.problemTitleInput.mouseChildren = true;
    this._explainTextArea.visible = true;
    this._nextBtn.visible = true;
    this._closeBtn.visible = true;
    this._backBtn.visible = false;
    this._submitBtn.visible = false;
    this._detailTextImg.visible = false;
    this._detailTextArea.visible = false;
    this._csTelText.y = this._csTelPos.y;
    this._acquirementTextImg.visible = false;
    this._acquirementTextInput.visible = false;
    this._acquirementAsterisk.visible = false;
    this._getTimeTextImg.visible = false;
    this._getTimeTextInput.visible = false;
    this._getTimeAsterisk.visible = false;
  }

  __texeInput(param1: Event): void {
    this._infoText.text = LanguageMgr.GetTranslation("feedback.view.infoText", this._detailTextArea.maxChars - this._detailTextArea.textField.length);
  }

  __closeBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    FeedbackManager.instance.closeFrame();
  }

  __nextBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._submitFrame.feedbackInfo.question_type < 0) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("feedback.view.question_type"));
      return;
    }
    if (!this._submitFrame.feedbackInfo.question_title) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("feedback.view.question_title"));
      return;
    }
    this._submitFrame.problemCombox.mouseEnabled = false;
    this._submitFrame.problemCombox.mouseChildren = false;
    this._submitFrame.problemTitleInput.mouseEnabled = false;
    this._submitFrame.problemTitleInput.mouseChildren = false;
    this._explainTextArea.visible = false;
    this._nextBtn.visible = false;
    this._closeBtn.visible = false;
    this._backBtn.visible = true;
    this._submitBtn.visible = true;
    this._detailTextImg.visible = true;
    this._detailTextArea.visible = true;
    this._csTelText.y = this._infoText.y;
    this._acquirementTextImg.visible = true;
    this._acquirementTextInput.visible = true;
    this._acquirementAsterisk.visible = true;
    this._getTimeTextImg.visible = true;
    this._getTimeTextInput.visible = true;
    this._getTimeAsterisk.visible = true;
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
      _loc2_.goods_get_method = this._submitFrame.feedbackInfo.goods_get_method;
      _loc2_.goods_get_date = this._submitFrame.feedbackInfo.goods_get_date;
      FeedbackManager.instance.submitFeedbackInfo(_loc2_);
    }
  }

  _init(): void {
    var _loc1_: Rectangle = null;
    this._explainTextArea = ComponentFactory.Instance.creatComponentByStylename("feedback.simpleTextArea");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.stealHandExplainTextAreaRec");
    ObjectUtils.copyPropertyByRectangle(this._explainTextArea, _loc1_);
    this._explainTextArea.textField.htmlText = LanguageMgr.GetTranslation("feedback.view.explainTextAreaText");
    this._explainTextArea.textField.type = TextFieldType.DYNAMIC;
    this._explainTextArea.invalidateViewport();
    this.addChildAt(this._explainTextArea, 0);
    this._acquirementTextImg = ComponentFactory.Instance.creatBitmap("asset.feedback.acquirementTextImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.stealHandAcquirementTextImgRec");
    ObjectUtils.copyPropertyByRectangle(this._acquirementTextImg, _loc1_);
    this._acquirementTextImg.visible = false;
    this.addChildAt(this._acquirementTextImg, 0);
    this._acquirementTextInput = ComponentFactory.Instance.creatComponentByStylename("feedback.textInput");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.stealHandAcquirementInputRec");
    ObjectUtils.copyPropertyByRectangle(this._acquirementTextInput, _loc1_);
    this._acquirementTextInput.visible = false;
    this.addChildAt(this._acquirementTextInput, 0);
    this._acquirementAsterisk = ComponentFactory.Instance.creatBitmap("asset.feedback.asteriskImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.stealHandAcquirementAsteriskRec");
    ObjectUtils.copyPropertyByRectangle(this._acquirementAsterisk, _loc1_);
    this._acquirementAsterisk.visible = false;
    this.addChildAt(this._acquirementAsterisk, 0);
    this._getTimeTextImg = ComponentFactory.Instance.creatBitmap("asset.feedback.getTimeTextImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.stealHandGetTimeTextImgRec");
    ObjectUtils.copyPropertyByRectangle(this._getTimeTextImg, _loc1_);
    this._getTimeTextImg.visible = false;
    this.addChildAt(this._getTimeTextImg, 0);
    this._getTimeTextInput = ComponentFactory.Instance.creatComponentByStylename("feedback.textInput");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.stealHandGetTimeInputRec");
    ObjectUtils.copyPropertyByRectangle(this._getTimeTextInput, _loc1_);
    this._getTimeTextInput.visible = false;
    this._getTimeTextInput.textField.restrict = "0-9\\-";
    this.addChildAt(this._getTimeTextInput, 0);
    this._getTimeAsterisk = ComponentFactory.Instance.creatBitmap("asset.feedback.asteriskImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.stealHandGetTimeAsteriskRec");
    ObjectUtils.copyPropertyByRectangle(this._getTimeAsterisk, _loc1_);
    this._getTimeAsterisk.visible = false;
    this.addChildAt(this._getTimeAsterisk, 0);
    this._infoDateText = ComponentFactory.Instance.creatComponentByStylename("feedback.infoText");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.stealHandInfoDateTextRec");
    ObjectUtils.copyPropertyByRectangle(this._infoDateText, _loc1_);
    this._infoDateText.text = LanguageMgr.GetTranslation("feedback.view.infoDateText");
    this.addChildAt(this._infoDateText, 0);
    this._detailTextImg = ComponentFactory.Instance.creatBitmap("asset.feedback.detailTextImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.stealHandDetailTextImgRec");
    ObjectUtils.copyPropertyByRectangle(this._detailTextImg, _loc1_);
    this._detailTextImg.visible = false;
    this.addChildAt(this._detailTextImg, 0);
    this._infoText = ComponentFactory.Instance.creatComponentByStylename("feedback.infoText");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.stealHandDisappearInfoTextRec");
    ObjectUtils.copyPropertyByRectangle(this._infoText, _loc1_);
    this.addChildAt(this._infoText, 0);
    this._csTelText = ComponentFactory.Instance.creatComponentByStylename("feedback.csTelText");
    this._csTelText.text = LanguageMgr.GetTranslation("feedback.view.csTelNumber", PathManager.solveFeedbackTelNumber());
    if (!StringHelper.isNullOrEmpty(PathManager.solveFeedbackTelNumber())) {
      this.addChild(this._csTelText);
    }
    this._csTelPos = new Point();
    PositionUtils.setPos(this._csTelPos, this._csTelText);
    this._detailTextArea = ComponentFactory.Instance.creatComponentByStylename("feedback.simpleTextArea");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.stealHandDetailTextAreaRec");
    ObjectUtils.copyPropertyByRectangle(this._detailTextArea, _loc1_);
    this._detailTextArea.text = "";
    this._detailTextArea.visible = false;
    this.addChildAt(this._detailTextArea, 0);
    this._infoText.text = LanguageMgr.GetTranslation("feedback.view.infoText", this._detailTextArea.maxChars);
    this._nextBtn = ComponentFactory.Instance.creatComponentByStylename("feedback.btn");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.stealHandNextBtnRec");
    ObjectUtils.copyPropertyByRectangle(this._nextBtn, _loc1_);
    this._nextBtn.text = LanguageMgr.GetTranslation("tank.view.bagII.baglocked.next");
    this.addChildAt(this._nextBtn, 0);
    this._closeBtn = ComponentFactory.Instance.creatComponentByStylename("feedback.btn");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.closeBtnRec");
    ObjectUtils.copyPropertyByRectangle(this._closeBtn, _loc1_);
    this._closeBtn.text = LanguageMgr.GetTranslation("tank.invite.InviteView.close");
    this.addChildAt(this._closeBtn, 0);
    this._backBtn = ComponentFactory.Instance.creatComponentByStylename("feedback.btn");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.stealHandBackBtnRec");
    ObjectUtils.copyPropertyByRectangle(this._backBtn, _loc1_);
    this._backBtn.text = LanguageMgr.GetTranslation("tank.view.bagII.baglocked.preview");
    this._backBtn.visible = false;
    this.addChildAt(this._backBtn, 0);
    this._submitBtn = ComponentFactory.Instance.creatComponentByStylename("feedback.btn");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.stealHandSubmitBtnRec");
    ObjectUtils.copyPropertyByRectangle(this._submitBtn, _loc1_);
    this._submitBtn.text = LanguageMgr.GetTranslation("feedback.view.FeedbackSubmitSp.submitBtnText");
    this._submitBtn.visible = false;
    this.addChildAt(this._submitBtn, 0);
    this.addEvent();
  }

  addEvent(): void {
    this._nextBtn.addEventListener(MouseEvent.CLICK, $m(this, "__nextBtnClick"));
    this._backBtn.addEventListener(MouseEvent.CLICK, $m(this, "__backBtnClick"));
    this._submitBtn.addEventListener(MouseEvent.CLICK, $m(this, "__submitBtnClick"));
    this._closeBtn.addEventListener(MouseEvent.CLICK, $m(this, "__closeBtnClick"));
    this._detailTextArea.textField.addEventListener(Event.CHANGE, $m(this, "__texeInput"));
  }

  remvoeEvent(): void {
    this._nextBtn.addEventListener(MouseEvent.CLICK, $m(this, "__nextBtnClick"));
    this._backBtn.addEventListener(MouseEvent.CLICK, $m(this, "__backBtnClick"));
    this._submitBtn.addEventListener(MouseEvent.CLICK, $m(this, "__submitBtnClick"));
    this._closeBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__closeBtnClick"));
    this._detailTextArea.textField.removeEventListener(Event.CHANGE, $m(this, "__texeInput"));
  }

}
$class(FeedbackStealHandSp, "feedback.view.FeedbackStealHandSp", {
  implements: [Disposeable],
  fields(this: FeedbackStealHandSp) {
    this._acquirementAsterisk ??= null;
    this._acquirementTextImg ??= null;
    this._acquirementTextInput ??= null;
    this._backBtn ??= null;
    this._closeBtn ??= null;
    this._detailTextArea ??= null;
    this._csTelPos ??= null;
    this._csTelText ??= null;
    this._detailTextImg ??= null;
    this._infoText ??= null;
    this._explainTextArea ??= null;
    this._getTimeAsterisk ??= null;
    this._infoDateText ??= null;
    this._getTimeTextImg ??= null;
    this._getTimeTextInput ??= null;
    this._nextBtn ??= null;
    this._submitBtn ??= null;
    this._submitFrame ??= null;
  },
  describe: "a:check:Boolean:readonly;a:submitFrame:feedback.view::FeedbackSubmitFrame:writeonly",
});
