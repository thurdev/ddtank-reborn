// Gerado de `feedback/view/FeedbackReplyFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { Sprite } from "@ddt/flash/display/Sprite";
import { SelectedButtonGroup } from "../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { FeedbackManager } from "../FeedbackManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { StringHelper } from "../../road7th/utils/StringHelper";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { TextFieldType } from "@ddt/flash/text/TextFieldType";
import { FeedbackEvent } from "../FeedbackEvent";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { TextInput } from "../../com/pickgliss/ui/controls/TextInput";
import type { TextButton } from "../../com/pickgliss/ui/controls/TextButton";
import type { TextArea } from "../../com/pickgliss/ui/text/TextArea";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { FeedbackReplyInfo } from "../data/FeedbackReplyInfo";
import type { SelectedCheckButton } from "../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";

export class FeedbackReplyFrame extends Frame {
  declare _box: Sprite;
  declare _continueSubmitBox: Sprite;
  declare _delPostsBox: Sprite;
  declare _customerTextImg: Bitmap;
  declare _dateInput: TextInput;
  declare _continueSubmitBtn: TextButton;
  declare _backBtn: TextButton;
  declare _delPostsBtn: TextButton;
  declare _detailTextArea: TextArea;
  declare _detailTextArea2: TextArea;
  declare _detailTextArea3: TextArea;
  declare _detailTextArea4: TextArea;
  declare _detailTextImg: Bitmap;
  declare _detailTextImg3: Bitmap;
  declare _detailTextImg4: Bitmap;
  declare _infoText: FilterFrameText;
  declare _feedbackReplyInfo: FeedbackReplyInfo;
  declare _generalCheckButton: SelectedCheckButton;
  declare _occurrenceTimeTextImg: Bitmap;
  declare _playerEvaluationTextImg: Bitmap;
  declare _poorCheckButton: SelectedCheckButton;
  declare _problemTitleInput: TextInput;
  declare _problemTitleInput4: TextInput;
  declare _problemTitleTextImg: Bitmap;
  declare _problemTitleTextImg4: Bitmap;
  declare _replyEvaluationTextImg: Bitmap;
  declare _satisfactoryCheckButton: SelectedCheckButton;
  declare _selectedButtonGroup: SelectedButtonGroup;
  declare _submitAssessmentBtn: TextButton;
  declare _submitBtn: TextButton;
  declare _titleTextBgImg: Bitmap;
  declare _verySatisfiedCheckButton: SelectedCheckButton;

  constructor() {
    super();
    this._init();
  }

  dispose(): void {
    this.remvoeEvent();
    ObjectUtils.disposeAllChildren(this._box);
    this._box = null;
    ObjectUtils.disposeAllChildren(this._delPostsBox);
    this._delPostsBox = null;
    ObjectUtils.disposeAllChildren(this._continueSubmitBox);
    this._continueSubmitBox = null;
    ObjectUtils.disposeAllChildren(this);
    this._customerTextImg = null;
    this._dateInput = null;
    this._continueSubmitBtn = null;
    this._backBtn = null;
    this._delPostsBtn = null;
    this._detailTextArea = null;
    this._detailTextArea2 = null;
    this._detailTextArea3 = null;
    this._detailTextArea4 = null;
    this._detailTextImg = null;
    this._detailTextImg3 = null;
    this._detailTextImg4 = null;
    this._infoText = null;
    this._feedbackReplyInfo = null;
    this._generalCheckButton = null;
    this._occurrenceTimeTextImg = null;
    this._playerEvaluationTextImg = null;
    this._poorCheckButton = null;
    this._problemTitleInput = null;
    this._problemTitleInput4 = null;
    this._problemTitleTextImg = null;
    this._problemTitleTextImg4 = null;
    this._replyEvaluationTextImg = null;
    this._satisfactoryCheckButton = null;
    this._selectedButtonGroup = null;
    this._submitAssessmentBtn = null;
    this._submitBtn = null;
    this._titleTextBgImg = null;
    this._verySatisfiedCheckButton = null;
    super.dispose();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  setup(param1: FeedbackReplyInfo): void {
    this._feedbackReplyInfo = param1;
    this._problemTitleInput.text = param1.questionTitle;
    var _loc2_: any[] = param1.occurrenceDate.split("-");
    this._dateInput.text = LanguageMgr.GetTranslation("tank.data.MovementInfo.date", _loc2_[0], _loc2_[1], _loc2_[2]);
    this._detailTextArea.text = param1.questionContent;
    this._detailTextArea2.text = param1.replyContent;
    this._problemTitleInput4.text = param1.questionTitle;
    this.changereplyEvaluationTex(param1.stopReply);
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  ___submitAssessmentBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    FeedbackManager.instance.delPosts(this._feedbackReplyInfo.questionId, this._feedbackReplyInfo.replyId, this._selectedButtonGroup.selectIndex + 1, this._detailTextArea3.text);
  }

  __backBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._continueSubmitBox.visible = false;
    this._box.visible = true;
  }

  __continueSubmitBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._box.visible = false;
    this._continueSubmitBox.visible = true;
  }

  __delPostsBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._box.visible = false;
    this._delPostsBox.visible = true;
  }

  __frameEventHandler(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
        FeedbackManager.instance.closeFrame();
    }
  }

  __submitBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (StringHelper.isNullOrEmpty(this._detailTextArea4.text)) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("feedback.view.question_content"));
      return;
    }
    if (this._detailTextArea4.text.length < 8) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("feedback.view.question_LessThanEight"));
      return;
    }
    FeedbackManager.instance.continueSubmit(this._feedbackReplyInfo.questionId, this._feedbackReplyInfo.replyId, this._detailTextArea4.text);
  }

  _init(): void {
    var _loc1_: Rectangle = null;
    this.titleText = LanguageMgr.GetTranslation("feedback.view.FeedbackSubmitFrame.title");
    this._box = new Sprite();
    this.addToContent(this._box);
    this._problemTitleTextImg = ComponentFactory.Instance.creatBitmap("asset.feedback.problemTitleTextImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.problemTitleTextImg1Rec");
    ObjectUtils.copyPropertyByRectangle(this._problemTitleTextImg, _loc1_);
    this._box.addChildAt(this._problemTitleTextImg, 0);
    this._problemTitleInput = ComponentFactory.Instance.creatComponentByStylename("feedback.textInput");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.problemTitleInput1Rec");
    ObjectUtils.copyPropertyByRectangle(this._problemTitleInput, _loc1_);
    this._problemTitleInput.enable = false;
    this._box.addChildAt(this._problemTitleInput, 0);
    this._occurrenceTimeTextImg = ComponentFactory.Instance.creatBitmap("asset.feedback.occurrenceTimeTextImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.occurrenceTimeTextImgRec");
    ObjectUtils.copyPropertyByRectangle(this._occurrenceTimeTextImg, _loc1_);
    this._box.addChildAt(this._occurrenceTimeTextImg, 0);
    this._dateInput = ComponentFactory.Instance.creatComponentByStylename("feedback.textInput");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.dateInputRec");
    ObjectUtils.copyPropertyByRectangle(this._dateInput, _loc1_);
    this._dateInput.enable = false;
    this._box.addChildAt(this._dateInput, 0);
    this._detailTextImg = ComponentFactory.Instance.creatBitmap("asset.feedback.detailTextImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.detailTextImg1Rec");
    ObjectUtils.copyPropertyByRectangle(this._detailTextImg, _loc1_);
    this._box.addChildAt(this._detailTextImg, 0);
    this._detailTextArea = ComponentFactory.Instance.creatComponentByStylename("feedback.simpleTextArea");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.detailSimpleTextArea1Rec");
    ObjectUtils.copyPropertyByRectangle(this._detailTextArea, _loc1_);
    this._detailTextArea.textField.type = TextFieldType.DYNAMIC;
    this._box.addChildAt(this._detailTextArea, 0);
    this._customerTextImg = ComponentFactory.Instance.creatBitmap("asset.feedback.customerTextImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.customerTextImgRec");
    ObjectUtils.copyPropertyByRectangle(this._customerTextImg, _loc1_);
    this._box.addChildAt(this._customerTextImg, 0);
    this._detailTextArea2 = ComponentFactory.Instance.creatComponentByStylename("feedback.simpleTextArea");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.detailSimpleTextArea2Rec");
    ObjectUtils.copyPropertyByRectangle(this._detailTextArea2, _loc1_);
    this._detailTextArea2.textField.type = TextFieldType.DYNAMIC;
    this._box.addChildAt(this._detailTextArea2, 0);
    this._delPostsBtn = ComponentFactory.Instance.creatComponentByStylename("feedback.btn");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.submitBtnRec");
    ObjectUtils.copyPropertyByRectangle(this._delPostsBtn, _loc1_);
    this._delPostsBtn.text = LanguageMgr.GetTranslation("feedback.view.delPostsBtnText");
    this._box.addChildAt(this._delPostsBtn, 0);
    this._continueSubmitBtn = ComponentFactory.Instance.creatComponentByStylename("feedback.btn");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.continueSubmitBtnRec");
    ObjectUtils.copyPropertyByRectangle(this._continueSubmitBtn, _loc1_);
    this._continueSubmitBtn.text = LanguageMgr.GetTranslation("feedback.view.continueSubmitBtnText");
    this._box.addChildAt(this._continueSubmitBtn, 0);
    this._delPostsBox = new Sprite();
    this.addToContent(this._delPostsBox);
    this._delPostsBox.visible = false;
    this._titleTextBgImg = ComponentFactory.Instance.creatBitmap("asset.feedback.titleTextBgImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.titleTextBgImgRec");
    ObjectUtils.copyPropertyByRectangle(this._titleTextBgImg, _loc1_);
    this._delPostsBox.addChildAt(this._titleTextBgImg, 0);
    this._playerEvaluationTextImg = ComponentFactory.Instance.creatBitmap("asset.feedback.playerEvaluationTextImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.playerEvaluationTextImgRec");
    ObjectUtils.copyPropertyByRectangle(this._playerEvaluationTextImg, _loc1_);
    this._delPostsBox.addChildAt(this._playerEvaluationTextImg, 0);
    this._replyEvaluationTextImg = ComponentFactory.Instance.creatBitmap("asset.feedback.replyEvaluationTextImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.replyEvaluationTextImgRec");
    ObjectUtils.copyPropertyByRectangle(this._replyEvaluationTextImg, _loc1_);
    this._delPostsBox.addChildAt(this._replyEvaluationTextImg, 0);
    this._poorCheckButton = ComponentFactory.Instance.creatComponentByStylename("feedback.poorCheckButton");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.poorCheckButtonRec");
    ObjectUtils.copyPropertyByRectangle(this._poorCheckButton, _loc1_);
    this._delPostsBox.addChildAt(this._poorCheckButton, 0);
    this._generalCheckButton = ComponentFactory.Instance.creatComponentByStylename("feedback.generalCheckButton");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.generalCheckButtonRec");
    ObjectUtils.copyPropertyByRectangle(this._generalCheckButton, _loc1_);
    this._delPostsBox.addChildAt(this._generalCheckButton, 0);
    this._satisfactoryCheckButton = ComponentFactory.Instance.creatComponentByStylename("feedback.satisfactoryCheckButton");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.satisfactoryCheckButtonRec");
    ObjectUtils.copyPropertyByRectangle(this._satisfactoryCheckButton, _loc1_);
    this._delPostsBox.addChildAt(this._satisfactoryCheckButton, 0);
    this._verySatisfiedCheckButton = ComponentFactory.Instance.creatComponentByStylename("feedback.verySatisfiedCheckButton");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.verySatisfiedCheckButtonRec");
    ObjectUtils.copyPropertyByRectangle(this._verySatisfiedCheckButton, _loc1_);
    this._delPostsBox.addChildAt(this._verySatisfiedCheckButton, 0);
    this._selectedButtonGroup = new SelectedButtonGroup(false, 1);
    this._selectedButtonGroup.addSelectItem(this._poorCheckButton);
    this._selectedButtonGroup.addSelectItem(this._generalCheckButton);
    this._selectedButtonGroup.addSelectItem(this._satisfactoryCheckButton);
    this._selectedButtonGroup.addSelectItem(this._verySatisfiedCheckButton);
    this._selectedButtonGroup.selectIndex = 3;
    this._detailTextImg3 = ComponentFactory.Instance.creatBitmap("asset.feedback.detailTextImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.detailTextImg3Rec");
    ObjectUtils.copyPropertyByRectangle(this._detailTextImg3, _loc1_);
    this._delPostsBox.addChildAt(this._detailTextImg3, 0);
    this._detailTextArea3 = ComponentFactory.Instance.creatComponentByStylename("feedback.simpleTextArea");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.detailSimpleTextArea3Rec");
    ObjectUtils.copyPropertyByRectangle(this._detailTextArea3, _loc1_);
    this._delPostsBox.addChildAt(this._detailTextArea3, 0);
    this._submitAssessmentBtn = ComponentFactory.Instance.creatComponentByStylename("feedback.btn");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.submitAssessmentBtnRec");
    ObjectUtils.copyPropertyByRectangle(this._submitAssessmentBtn, _loc1_);
    this._submitAssessmentBtn.text = LanguageMgr.GetTranslation("feedback.view.submitAssessmentBtnText");
    this._delPostsBox.addChildAt(this._submitAssessmentBtn, 0);
    this._continueSubmitBox = new Sprite();
    this.addToContent(this._continueSubmitBox);
    this._continueSubmitBox.visible = false;
    this._problemTitleTextImg4 = ComponentFactory.Instance.creatBitmap("asset.feedback.problemTitleTextImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.problemTitleTextImg1Rec");
    ObjectUtils.copyPropertyByRectangle(this._problemTitleTextImg4, _loc1_);
    this._continueSubmitBox.addChildAt(this._problemTitleTextImg4, 0);
    this._problemTitleInput4 = ComponentFactory.Instance.creatComponentByStylename("feedback.textInput");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.problemTitleInput1Rec");
    ObjectUtils.copyPropertyByRectangle(this._problemTitleInput4, _loc1_);
    this._problemTitleInput4.enable = false;
    this._continueSubmitBox.addChildAt(this._problemTitleInput4, 0);
    this._detailTextImg4 = ComponentFactory.Instance.creatBitmap("asset.feedback.detailTextImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.detailTextImg4Rec");
    ObjectUtils.copyPropertyByRectangle(this._detailTextImg4, _loc1_);
    this._continueSubmitBox.addChildAt(this._detailTextImg4, 0);
    this._infoText = ComponentFactory.Instance.creatComponentByStylename("feedback.infoText");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.detailTextInfoText4Rec");
    ObjectUtils.copyPropertyByRectangle(this._infoText, _loc1_);
    this._infoText.text = LanguageMgr.GetTranslation("feedback.view.infoText");
    this._continueSubmitBox.addChildAt(this._infoText, 0);
    this._detailTextArea4 = ComponentFactory.Instance.creatComponentByStylename("feedback.simpleTextArea");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.detailSimpleTextArea4Rec");
    ObjectUtils.copyPropertyByRectangle(this._detailTextArea4, _loc1_);
    this._continueSubmitBox.addChildAt(this._detailTextArea4, 0);
    this._backBtn = ComponentFactory.Instance.creatComponentByStylename("feedback.btn");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.stealHandBackBtnRec");
    ObjectUtils.copyPropertyByRectangle(this._backBtn, _loc1_);
    this._backBtn.text = LanguageMgr.GetTranslation("tank.view.bagII.baglocked.preview");
    this._continueSubmitBox.addChildAt(this._backBtn, 0);
    this._submitBtn = ComponentFactory.Instance.creatComponentByStylename("feedback.btn");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.stealHandSubmitBtnRec");
    ObjectUtils.copyPropertyByRectangle(this._submitBtn, _loc1_);
    this._submitBtn.text = LanguageMgr.GetTranslation("feedback.view.FeedbackSubmitSp.submitBtnText");
    this._continueSubmitBox.addChildAt(this._submitBtn, 0);
    this.addEvent();
  }

  changereplyEvaluationTex(param1: string): void {
    switch (param1) {
      case "0":
        if (this._continueSubmitBtn) {
          this._continueSubmitBtn.visible = true;
        }
        break;
      case "1":
        if (this._continueSubmitBtn) {
          this._continueSubmitBtn.visible = false;
        }
    }
  }

  feedbackStopReplyEvt(param1: FeedbackEvent): void {
    this.changereplyEvaluationTex(param1.data.stopReply);
  }

  addEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    this._delPostsBtn.addEventListener(MouseEvent.CLICK, $m(this, "__delPostsBtnClick"));
    this._continueSubmitBtn.addEventListener(MouseEvent.CLICK, $m(this, "__continueSubmitBtnClick"));
    this._backBtn.addEventListener(MouseEvent.CLICK, $m(this, "__backBtnClick"));
    this._submitBtn.addEventListener(MouseEvent.CLICK, $m(this, "__submitBtnClick"));
    this._submitAssessmentBtn.addEventListener(MouseEvent.CLICK, $m(this, "___submitAssessmentBtnClick"));
    FeedbackManager.instance.addEventListener(FeedbackEvent.FEEDBACK_StopReply, $m(this, "feedbackStopReplyEvt"));
  }

  remvoeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    this._delPostsBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__delPostsBtnClick"));
    this._continueSubmitBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__continueSubmitBtnClick"));
    this._backBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__backBtnClick"));
    this._submitBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__submitBtnClick"));
    this._submitAssessmentBtn.removeEventListener(MouseEvent.CLICK, $m(this, "___submitAssessmentBtnClick"));
  }

}
$class(FeedbackReplyFrame, "feedback.view.FeedbackReplyFrame", {
  fields(this: FeedbackReplyFrame) {
    this._box ??= null;
    this._continueSubmitBox ??= null;
    this._delPostsBox ??= null;
    this._customerTextImg ??= null;
    this._dateInput ??= null;
    this._continueSubmitBtn ??= null;
    this._backBtn ??= null;
    this._delPostsBtn ??= null;
    this._detailTextArea ??= null;
    this._detailTextArea2 ??= null;
    this._detailTextArea3 ??= null;
    this._detailTextArea4 ??= null;
    this._detailTextImg ??= null;
    this._detailTextImg3 ??= null;
    this._detailTextImg4 ??= null;
    this._infoText ??= null;
    this._feedbackReplyInfo ??= null;
    this._generalCheckButton ??= null;
    this._occurrenceTimeTextImg ??= null;
    this._playerEvaluationTextImg ??= null;
    this._poorCheckButton ??= null;
    this._problemTitleInput ??= null;
    this._problemTitleInput4 ??= null;
    this._problemTitleTextImg ??= null;
    this._problemTitleTextImg4 ??= null;
    this._replyEvaluationTextImg ??= null;
    this._satisfactoryCheckButton ??= null;
    this._selectedButtonGroup ??= null;
    this._submitAssessmentBtn ??= null;
    this._submitBtn ??= null;
    this._titleTextBgImg ??= null;
    this._verySatisfiedCheckButton ??= null;
  },
});
