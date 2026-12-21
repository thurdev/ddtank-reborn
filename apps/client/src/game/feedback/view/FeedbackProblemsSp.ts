// Gerado de `feedback/view/FeedbackProblemsSp.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { SelectedButtonGroup } from "../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { FeedbackManager } from "../FeedbackManager";
import { FeedbackInfo } from "../data/FeedbackInfo";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PathManager } from "../../ddt/manager/PathManager";
import { StringHelper } from "../../road7th/utils/StringHelper";
import { Event } from "@ddt/flash/events/Event";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { TextButton } from "../../com/pickgliss/ui/controls/TextButton";
import type { TextArea } from "../../com/pickgliss/ui/text/TextArea";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { SelectedCheckButton } from "../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { TextInput } from "../../com/pickgliss/ui/controls/TextInput";
import type { FeedbackSubmitFrame } from "./FeedbackSubmitFrame";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";

export class FeedbackProblemsSp extends Sprite {
  declare _activityTitleTextImg: Bitmap;
  declare _closeBtn: TextButton;
  declare _detailTextArea: TextArea;
  declare _csTelText: FilterFrameText;
  declare _detailTextImg: Bitmap;
  declare _infoText: FilterFrameText;
  declare _noSelectedCheckButton: SelectedCheckButton;
  declare _problemsActivityTitleAsterisk: Bitmap;
  declare _problemsActivityTitleInput: TextInput;
  declare _selectedButtonGroup: SelectedButtonGroup;
  declare _submitBtn: TextButton;
  declare _submitFrame: FeedbackSubmitFrame;
  declare _whetherTheActivitiesTextImg: Bitmap;
  declare _yesSelectedCheckButton: SelectedCheckButton;

  constructor() {
    super();
    $init(this);
    this._init();
  }

  get check(): boolean {
    if (this._submitFrame.feedbackInfo.question_type <= 0) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("feedback.view.question_type"));
      return false;
    }
    if (!this._submitFrame.feedbackInfo.question_title) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("feedback.view.question_title"));
      return false;
    }
    if (!this._submitFrame.feedbackInfo.activity_name) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("feedback.view.activity_name"));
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
    this._selectedButtonGroup = null;
    this._whetherTheActivitiesTextImg = null;
    this._yesSelectedCheckButton = null;
    this._noSelectedCheckButton = null;
    this._problemsActivityTitleInput = null;
    this._problemsActivityTitleAsterisk = null;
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
    this._submitFrame.feedbackInfo.activity_is_error = this._selectedButtonGroup.selectIndex == 0 ? Boolean(Boolean(true)) : Boolean(Boolean(false));
    this._submitFrame.feedbackInfo.activity_name = this._problemsActivityTitleInput.text;
  }

  set submitFrame(param1: FeedbackSubmitFrame) {
    this._submitFrame = param1;
    if (this._submitFrame.feedbackInfo.question_content) {
      this._detailTextArea.text = this._submitFrame.feedbackInfo.question_content;
    }
    if (this._submitFrame.feedbackInfo.activity_is_error) {
      this._selectedButtonGroup.selectIndex = 0;
    }
    else {
      this._selectedButtonGroup.selectIndex = 1;
    }
    if (this._submitFrame.feedbackInfo.activity_name) {
      this._problemsActivityTitleInput.text = this._submitFrame.feedbackInfo.activity_name;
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
      _loc2_.activity_is_error = this._submitFrame.feedbackInfo.activity_is_error;
      _loc2_.activity_name = this._submitFrame.feedbackInfo.activity_name;
      FeedbackManager.instance.submitFeedbackInfo(_loc2_);
    }
  }

  _init(): void {
    var _loc1_: Rectangle = null;
    this._whetherTheActivitiesTextImg = ComponentFactory.Instance.creatBitmap("asset.feedback.whetherTheActivitiesTextImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.problemsWhetherTheActivitiesTextImgRec");
    ObjectUtils.copyPropertyByRectangle(this._whetherTheActivitiesTextImg, _loc1_);
    this.addChildAt(this._whetherTheActivitiesTextImg, 0);
    this._yesSelectedCheckButton = ComponentFactory.Instance.creatComponentByStylename("feedback.yesSelectedCheckButton");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.yesSelectedCheckButtonRec");
    ObjectUtils.copyPropertyByRectangle(this._yesSelectedCheckButton, _loc1_);
    this.addChildAt(this._yesSelectedCheckButton, 0);
    this._noSelectedCheckButton = ComponentFactory.Instance.creatComponentByStylename("feedback.noSelectedCheckButton");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.noSelectedCheckButtonRec");
    ObjectUtils.copyPropertyByRectangle(this._noSelectedCheckButton, _loc1_);
    this.addChildAt(this._noSelectedCheckButton, 0);
    this._selectedButtonGroup = new SelectedButtonGroup(false, 1);
    this._selectedButtonGroup.addSelectItem(this._yesSelectedCheckButton);
    this._selectedButtonGroup.addSelectItem(this._noSelectedCheckButton);
    this._selectedButtonGroup.selectIndex = 0;
    this._activityTitleTextImg = ComponentFactory.Instance.creatBitmap("asset.feedback.activityTitleTextImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.problemsActivityTitleTextImgRec");
    ObjectUtils.copyPropertyByRectangle(this._activityTitleTextImg, _loc1_);
    this.addChildAt(this._activityTitleTextImg, 0);
    this._problemsActivityTitleInput = ComponentFactory.Instance.creatComponentByStylename("feedback.textInput");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.problemsActivityTitleInputRec");
    ObjectUtils.copyPropertyByRectangle(this._problemsActivityTitleInput, _loc1_);
    this.addChildAt(this._problemsActivityTitleInput, 0);
    this._problemsActivityTitleAsterisk = ComponentFactory.Instance.creatBitmap("asset.feedback.asteriskImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.problemsActivityTitleAsteriskRec");
    ObjectUtils.copyPropertyByRectangle(this._problemsActivityTitleAsterisk, _loc1_);
    this.addChildAt(this._problemsActivityTitleAsterisk, 0);
    this._detailTextImg = ComponentFactory.Instance.creatBitmap("asset.feedback.detailTextImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.problemsDetailTextImgRec");
    ObjectUtils.copyPropertyByRectangle(this._detailTextImg, _loc1_);
    this.addChildAt(this._detailTextImg, 0);
    this._csTelText = ComponentFactory.Instance.creatComponentByStylename("feedback.csTelText");
    this._csTelText.text = LanguageMgr.GetTranslation("feedback.view.csTelNumber", PathManager.solveFeedbackTelNumber());
    if (!StringHelper.isNullOrEmpty(PathManager.solveFeedbackTelNumber())) {
      this.addChild(this._csTelText);
    }
    this._infoText = ComponentFactory.Instance.creatComponentByStylename("feedback.infoText");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.problemsInfoTextRec");
    ObjectUtils.copyPropertyByRectangle(this._infoText, _loc1_);
    this._csTelText.y = this._infoText.y;
    this.addChildAt(this._infoText, 0);
    this._detailTextArea = ComponentFactory.Instance.creatComponentByStylename("feedback.simpleTextArea");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.problemsDetailTextAreaRec");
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
    this._yesSelectedCheckButton.addEventListener(MouseEvent.CLICK, $m(this, "__selectedCheckBtnClick"));
    this._noSelectedCheckButton.addEventListener(MouseEvent.CLICK, $m(this, "__selectedCheckBtnClick"));
  }

  __texeInput(param1: Event): void {
    this._infoText.text = LanguageMgr.GetTranslation("feedback.view.infoText", this._detailTextArea.maxChars - this._detailTextArea.textField.length);
  }

  __selectedCheckBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
  }

  remvoeEvent(): void {
    this._submitBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__submitBtnClick"));
    this._closeBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__closeBtnClick"));
    this._detailTextArea.textField.removeEventListener(Event.CHANGE, $m(this, "__texeInput"));
    this._yesSelectedCheckButton.removeEventListener(MouseEvent.CLICK, $m(this, "__selectedCheckBtnClick"));
    this._noSelectedCheckButton.removeEventListener(MouseEvent.CLICK, $m(this, "__selectedCheckBtnClick"));
  }

}
$class(FeedbackProblemsSp, "feedback.view.FeedbackProblemsSp", {
  implements: [Disposeable],
  fields(this: FeedbackProblemsSp) {
    this._activityTitleTextImg ??= null;
    this._closeBtn ??= null;
    this._detailTextArea ??= null;
    this._csTelText ??= null;
    this._detailTextImg ??= null;
    this._infoText ??= null;
    this._noSelectedCheckButton ??= null;
    this._problemsActivityTitleAsterisk ??= null;
    this._problemsActivityTitleInput ??= null;
    this._selectedButtonGroup ??= null;
    this._submitBtn ??= null;
    this._submitFrame ??= null;
    this._whetherTheActivitiesTextImg ??= null;
    this._yesSelectedCheckButton ??= null;
  },
  describe: "a:check:Boolean:readonly;a:submitFrame:feedback.view::FeedbackSubmitFrame:writeonly",
});
