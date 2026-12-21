// Gerado de `feedback/view/FeedbackPrepaidCardSp.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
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

export class FeedbackPrepaidCardSp extends Sprite {
  declare _closeBtn: TextButton;
  declare _detailTextArea: TextArea;
  declare _csTelText: FilterFrameText;
  declare _detailTextImg: Bitmap;
  declare _infoText: FilterFrameText;
  declare _orderNumberValueAsterisk: Bitmap;
  declare _orderNumberValueTextImg: Bitmap;
  declare _orderNumberValueTextInput: TextInput;
  declare _prepaidAmountAsterisk: Bitmap;
  declare _prepaidAmountTextImg: Bitmap;
  declare _prepaidAmountTextInput: TextInput;
  declare _prepaidModeAsterisk: Bitmap;
  declare _prepaidModeTextImg: Bitmap;
  declare _prepaidModeTextInput: TextInput;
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
    if (!this._submitFrame.feedbackInfo.charge_order_id) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("feedback.view.charge_order_id"));
      return false;
    }
    if (!this._submitFrame.feedbackInfo.charge_method) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("feedback.view.charge_method"));
      return false;
    }
    if (!this._submitFrame.feedbackInfo.charge_moneys) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("feedback.view.charge_moneys"));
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
    this._orderNumberValueTextImg = null;
    this._orderNumberValueTextInput = null;
    this._orderNumberValueAsterisk = null;
    this._prepaidModeTextImg = null;
    this._prepaidModeTextInput = null;
    this._prepaidModeAsterisk = null;
    this._prepaidAmountTextImg = null;
    this._prepaidAmountTextInput = null;
    this._prepaidAmountAsterisk = null;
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
    this._submitFrame.feedbackInfo.charge_order_id = this._orderNumberValueTextInput.text;
    this._submitFrame.feedbackInfo.charge_method = this._prepaidModeTextInput.text;
    this._submitFrame.feedbackInfo.charge_moneys = Number(this._prepaidAmountTextInput.text);
  }

  set submitFrame(param1: FeedbackSubmitFrame) {
    this._submitFrame = param1;
    if (this._submitFrame.feedbackInfo.question_content) {
      this._detailTextArea.text = this._submitFrame.feedbackInfo.question_content;
    }
    if (this._submitFrame.feedbackInfo.charge_order_id) {
      this._orderNumberValueTextInput.text = this._submitFrame.feedbackInfo.charge_order_id;
    }
    if (this._submitFrame.feedbackInfo.charge_method) {
      this._prepaidModeTextInput.text = this._submitFrame.feedbackInfo.charge_method;
    }
    if (this._submitFrame.feedbackInfo.charge_moneys) {
      this._prepaidAmountTextInput.text = String(this._submitFrame.feedbackInfo.charge_moneys);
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
      _loc2_.charge_order_id = this._submitFrame.feedbackInfo.charge_order_id;
      _loc2_.charge_method = this._submitFrame.feedbackInfo.charge_method;
      _loc2_.charge_moneys = this._submitFrame.feedbackInfo.charge_moneys;
      FeedbackManager.instance.submitFeedbackInfo(_loc2_);
    }
  }

  __texeInput(param1: Event): void {
    this._infoText.text = LanguageMgr.GetTranslation("feedback.view.infoText", this._detailTextArea.maxChars - this._detailTextArea.textField.length);
  }

  _init(): void {
    var _loc1_: Rectangle = null;
    this._orderNumberValueTextImg = ComponentFactory.Instance.creatBitmap("asset.feedback.orderNumberValueTextImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.prepaidCardOrderNumberValueTextImgRec");
    ObjectUtils.copyPropertyByRectangle(this._orderNumberValueTextImg, _loc1_);
    this.addChildAt(this._orderNumberValueTextImg, 0);
    this._orderNumberValueTextInput = ComponentFactory.Instance.creatComponentByStylename("feedback.textInput");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.prepaidCardOrderNumberValueInputRec");
    ObjectUtils.copyPropertyByRectangle(this._orderNumberValueTextInput, _loc1_);
    this._orderNumberValueTextInput.textField.restrict = "a-zA-Z0-9";
    this.addChildAt(this._orderNumberValueTextInput, 0);
    this._orderNumberValueAsterisk = ComponentFactory.Instance.creatBitmap("asset.feedback.asteriskImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.prepaidCardOrderNumberValueAsteriskRec");
    ObjectUtils.copyPropertyByRectangle(this._orderNumberValueAsterisk, _loc1_);
    this.addChildAt(this._orderNumberValueAsterisk, 0);
    this._prepaidModeTextImg = ComponentFactory.Instance.creatBitmap("asset.feedback.prepaidModeTextImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.prepaidCardPrepaidModeTextImgRec");
    ObjectUtils.copyPropertyByRectangle(this._prepaidModeTextImg, _loc1_);
    this.addChildAt(this._prepaidModeTextImg, 0);
    this._prepaidModeTextInput = ComponentFactory.Instance.creatComponentByStylename("feedback.textInput");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.prepaidCardPrepaidModeInputRec");
    ObjectUtils.copyPropertyByRectangle(this._prepaidModeTextInput, _loc1_);
    this.addChildAt(this._prepaidModeTextInput, 0);
    this._prepaidModeAsterisk = ComponentFactory.Instance.creatBitmap("asset.feedback.asteriskImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.prepaidCardPrepaidModeAsteriskRec");
    ObjectUtils.copyPropertyByRectangle(this._prepaidModeAsterisk, _loc1_);
    this.addChildAt(this._prepaidModeAsterisk, 0);
    this._prepaidAmountTextImg = ComponentFactory.Instance.creatBitmap("asset.feedback.prepaidAmountTextImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.prepaidCardPrepaidAmountTextImgRec");
    ObjectUtils.copyPropertyByRectangle(this._prepaidAmountTextImg, _loc1_);
    this.addChildAt(this._prepaidAmountTextImg, 0);
    this._prepaidAmountTextInput = ComponentFactory.Instance.creatComponentByStylename("feedback.textInput");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.prepaidCardPrepaidAmountInputRec");
    ObjectUtils.copyPropertyByRectangle(this._prepaidAmountTextInput, _loc1_);
    this.addChildAt(this._prepaidAmountTextInput, 0);
    this._prepaidAmountAsterisk = ComponentFactory.Instance.creatBitmap("asset.feedback.asteriskImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.prepaidCardPrepaidAmountAsteriskRec");
    ObjectUtils.copyPropertyByRectangle(this._prepaidAmountAsterisk, _loc1_);
    this.addChildAt(this._prepaidAmountAsterisk, 0);
    this._detailTextImg = ComponentFactory.Instance.creatBitmap("asset.feedback.detailTextImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.prepaidCardDetailTextImgRec");
    ObjectUtils.copyPropertyByRectangle(this._detailTextImg, _loc1_);
    this.addChildAt(this._detailTextImg, 0);
    this._csTelText = ComponentFactory.Instance.creatComponentByStylename("feedback.csTelText");
    this._csTelText.text = LanguageMgr.GetTranslation("feedback.view.csTelNumber", PathManager.solveFeedbackTelNumber());
    if (!StringHelper.isNullOrEmpty(PathManager.solveFeedbackTelNumber())) {
      this.addChild(this._csTelText);
    }
    this._infoText = ComponentFactory.Instance.creatComponentByStylename("feedback.infoText");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.prepaidCardDisappearInfoTextRec");
    ObjectUtils.copyPropertyByRectangle(this._infoText, _loc1_);
    this._csTelText.y = this._infoText.y;
    this.addChildAt(this._infoText, 0);
    this._detailTextArea = ComponentFactory.Instance.creatComponentByStylename("feedback.simpleTextArea");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.prepaidCardDetailTextAreaRec");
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
$class(FeedbackPrepaidCardSp, "feedback.view.FeedbackPrepaidCardSp", {
  implements: [Disposeable],
  fields(this: FeedbackPrepaidCardSp) {
    this._closeBtn ??= null;
    this._detailTextArea ??= null;
    this._csTelText ??= null;
    this._detailTextImg ??= null;
    this._infoText ??= null;
    this._orderNumberValueAsterisk ??= null;
    this._orderNumberValueTextImg ??= null;
    this._orderNumberValueTextInput ??= null;
    this._prepaidAmountAsterisk ??= null;
    this._prepaidAmountTextImg ??= null;
    this._prepaidAmountTextInput ??= null;
    this._prepaidModeAsterisk ??= null;
    this._prepaidModeTextImg ??= null;
    this._prepaidModeTextInput ??= null;
    this._submitBtn ??= null;
    this._submitFrame ??= null;
  },
  describe: "a:check:Boolean:readonly;a:submitFrame:feedback.view::FeedbackSubmitFrame:writeonly",
});
