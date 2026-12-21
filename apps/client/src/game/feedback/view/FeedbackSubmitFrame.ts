// Gerado de `feedback/view/FeedbackSubmitFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $m, int, uint } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { FeedbackManager } from "../FeedbackManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { DateUtils } from "../../road7th/utils/DateUtils";
import { InteractiveEvent } from "../../com/pickgliss/events/InteractiveEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { FeedbackConsultingSp } from "./FeedbackConsultingSp";
import { FeedbackProblemsSp } from "./FeedbackProblemsSp";
import { FeedbackPropsDisappearSp } from "./FeedbackPropsDisappearSp";
import { FeedbackStealHandSp } from "./FeedbackStealHandSp";
import { FeedbackPrepaidCardSp } from "./FeedbackPrepaidCardSp";
import { FeedbackReportSp } from "./FeedbackReportSp";
import { FeedbackComplaintSp } from "./FeedbackComplaintSp";
import type { ComboBox } from "../../com/pickgliss/ui/controls/ComboBox";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import type { TextInput } from "../../com/pickgliss/ui/controls/TextInput";
import type { FeedbackInfo } from "../data/FeedbackInfo";
import type { Event } from "@ddt/flash/events/Event";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";

export class FeedbackSubmitFrame extends Frame {
  declare _box: Sprite;
  declare _dayCombox: ComboBox;
  declare _dayTextImg: Bitmap;
  declare _feedbackSp: Disposeable;
  declare _monthCombox: ComboBox;
  declare _monthTextImg: Bitmap;
  declare _occurrenceTimeTextImg: Bitmap;
  declare _problemCombox: ComboBox;
  declare _problemTitleAsterisk: Bitmap;
  declare _problemTitleInput: TextInput;
  declare _problemTitleTextImg: Bitmap;
  declare _problemTypesAsterisk: Bitmap;
  declare _problemTypesTextImg: Bitmap;
  declare _yearCombox: ComboBox;
  declare _yearTextImg: Bitmap;

  constructor() {
    super();
    this._init();
  }

  get problemCombox(): ComboBox {
    return this._problemCombox;
  }

  get problemTitleInput(): TextInput {
    return this._problemTitleInput;
  }

  dispose(): void {
    this.remvoeEvent();
    if (this._feedbackSp) {
      this._feedbackSp.dispose();
    }
    ObjectUtils.disposeAllChildren(this._box);
    ObjectUtils.disposeObject(this._box);
    this._box = null;
    ObjectUtils.disposeAllChildren($as(this._feedbackSp, Sprite));
    this._feedbackSp = null;
    ObjectUtils.disposeAllChildren(this);
    this._problemTypesTextImg = null;
    this._problemCombox = null;
    this._problemTitleTextImg = null;
    this._problemTypesAsterisk = null;
    this._problemTitleInput = null;
    this._problemTitleAsterisk = null;
    this._occurrenceTimeTextImg = null;
    this._yearCombox = null;
    this._yearTextImg = null;
    this._monthCombox = null;
    this._monthTextImg = null;
    this._dayCombox = null;
    this._dayTextImg = null;
    super.dispose();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get feedbackInfo(): FeedbackInfo {
    FeedbackManager.instance.feedbackInfo.user_id = int(PlayerManager.Instance.Self.ID);
    FeedbackManager.instance.feedbackInfo.user_name = PlayerManager.Instance.Self.LoginName;
    FeedbackManager.instance.feedbackInfo.user_nick_name = PlayerManager.Instance.Self.NickName;
    if (this._problemCombox) {
      FeedbackManager.instance.feedbackInfo.question_type = this._problemCombox.currentSelectedIndex + 1;
      FeedbackManager.instance.feedbackInfo.question_title = this._problemTitleInput.text;
      FeedbackManager.instance.feedbackInfo.occurrence_date = this._yearCombox.textField.text + "-" + this._monthCombox.textField.text + "-" + this._dayCombox.textField.text;
    }
    return FeedbackManager.instance.feedbackInfo;
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  __frameEventHandler(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
        SoundManager.instance.play("008");
        FeedbackManager.instance.closeFrame();
    }
  }

  __problemComboxChanged(param1: Event): void {
    SoundManager.instance.play("008");
    if (this._feedbackSp) {
      this._feedbackSp["setFeedbackInfo"]();
      this._feedbackSp.dispose();
    }
    this._feedbackSp = this.getFeedbackSp(this._problemCombox.currentSelectedIndex);
    if (this._feedbackSp) {
      this.addToContent($as(this._feedbackSp, Sprite));
      this.addToContent(this._box);
    }
  }

  _init(): void {
    var _loc1_: Rectangle = null;
    var _loc3_: number = 0;
    this.titleText = LanguageMgr.GetTranslation("feedback.view.FeedbackSubmitFrame.title");
    this._feedbackSp = this.getFeedbackSp(0);
    this.addToContent($as(this._feedbackSp, Sprite));
    this._box = new Sprite();
    this.addToContent(this._box);
    this._problemTypesTextImg = ComponentFactory.Instance.creatBitmap("asset.feedback.problemTypesTextImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.problemTypesTextImgRec");
    ObjectUtils.copyPropertyByRectangle(this._problemTypesTextImg, _loc1_);
    this._box.addChildAt(this._problemTypesTextImg, 0);
    this._problemCombox = ComponentFactory.Instance.creatComponentByStylename("feedback.combox");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.comboxRec");
    ObjectUtils.copyPropertyByRectangle(this._problemCombox, _loc1_);
    this._problemCombox.beginChanges();
    this._problemCombox.selctedPropName = "text";
    this._problemCombox.listPanel.vectorListModel.append(LanguageMgr.GetTranslation("feedback.view.problemCombox_text0"));
    this._problemCombox.listPanel.vectorListModel.append(LanguageMgr.GetTranslation("feedback.view.problemCombox_text1"));
    this._problemCombox.listPanel.vectorListModel.append(LanguageMgr.GetTranslation("feedback.view.problemCombox_text2"));
    this._problemCombox.listPanel.vectorListModel.append(LanguageMgr.GetTranslation("feedback.view.problemCombox_text3"));
    this._problemCombox.listPanel.vectorListModel.append(LanguageMgr.GetTranslation("feedback.view.problemCombox_text4"));
    this._problemCombox.listPanel.vectorListModel.append(LanguageMgr.GetTranslation("feedback.view.problemCombox_text5"));
    this._problemCombox.listPanel.vectorListModel.append(LanguageMgr.GetTranslation("feedback.view.problemCombox_text6"));
    this._problemCombox.listPanel.vectorListModel.append(LanguageMgr.GetTranslation("feedback.view.problemCombox_text7"));
    this._problemCombox.listPanel.vectorListModel.append(LanguageMgr.GetTranslation("feedback.view.problemCombox_text8"));
    this._problemCombox.listPanel.vectorListModel.append(LanguageMgr.GetTranslation("feedback.view.problemCombox_text9"));
    this._problemCombox.commitChanges();
    this._problemCombox.textField.text = LanguageMgr.GetTranslation("feedback.view.FeedbackSubmitSp.comBoxText");
    this._box.addChildAt(this._problemCombox, 0);
    this._problemTypesAsterisk = ComponentFactory.Instance.creatBitmap("asset.feedback.asteriskImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.problemTypesAsteriskTextRec");
    ObjectUtils.copyPropertyByRectangle(this._problemTypesAsterisk, _loc1_);
    this._box.addChildAt(this._problemTypesAsterisk, 0);
    this._problemTitleTextImg = ComponentFactory.Instance.creatBitmap("asset.feedback.problemTitleTextImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.problemTitleTextImgRec");
    ObjectUtils.copyPropertyByRectangle(this._problemTitleTextImg, _loc1_);
    this._box.addChildAt(this._problemTitleTextImg, 0);
    this._problemTitleInput = ComponentFactory.Instance.creatComponentByStylename("feedback.textInput");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.problemTitleInputRec");
    ObjectUtils.copyPropertyByRectangle(this._problemTitleInput, _loc1_);
    this._box.addChildAt(this._problemTitleInput, 0);
    this._problemTitleAsterisk = ComponentFactory.Instance.creatBitmap("asset.feedback.asteriskImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.problemTitleAsteriskTextRec");
    ObjectUtils.copyPropertyByRectangle(this._problemTitleAsterisk, _loc1_);
    this._box.addChildAt(this._problemTitleAsterisk, 0);
    this._occurrenceTimeTextImg = ComponentFactory.Instance.creatBitmap("asset.feedback.occurrenceTimeTextImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.occurrenceTimeTextImgRec");
    ObjectUtils.copyPropertyByRectangle(this._occurrenceTimeTextImg, _loc1_);
    this._box.addChildAt(this._occurrenceTimeTextImg, 0);
    this._yearCombox = ComponentFactory.Instance.creatComponentByStylename("feedback.combox");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.yearComboxRec");
    ObjectUtils.copyPropertyByRectangle(this._yearCombox, _loc1_);
    this._yearCombox.beginChanges();
    var _loc2_: number = new Date().getFullYear();
    this._yearCombox.textField.text = String(_loc2_);
    this._yearCombox.snapItemHeight = true;
    this._yearCombox.selctedPropName = "text";
    _loc3_ = uint(_loc2_);
    while (_loc3_ >= _loc2_ - 2) {
      this._yearCombox.listPanel.vectorListModel.append(_loc3_);
      _loc3_--;
    }
    this._yearCombox.commitChanges();
    this._box.addChildAt(this._yearCombox, 0);
    this._yearTextImg = ComponentFactory.Instance.creatBitmap("asset.feedback.yearTextImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.yearTextImgRec");
    ObjectUtils.copyPropertyByRectangle(this._yearTextImg, _loc1_);
    this._box.addChildAt(this._yearTextImg, 0);
    this._monthCombox = ComponentFactory.Instance.creatComponentByStylename("feedback.combox");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.monthComboxRec");
    ObjectUtils.copyPropertyByRectangle(this._monthCombox, _loc1_);
    this._monthCombox.beginChanges();
    var _loc4_: number = new Date().getMonth() + 1;
    this._monthCombox.textField.text = String(_loc4_);
    this._monthCombox.selctedPropName = "text";
    _loc3_ = 1;
    while (_loc3_ <= 12) {
      this._monthCombox.listPanel.vectorListModel.append(_loc3_);
      _loc3_++;
    }
    this._monthCombox.commitChanges();
    this._box.addChildAt(this._monthCombox, 0);
    this._monthTextImg = ComponentFactory.Instance.creatBitmap("asset.feedback.monthTextImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.monthTextImgRec");
    ObjectUtils.copyPropertyByRectangle(this._monthTextImg, _loc1_);
    this._box.addChildAt(this._monthTextImg, 0);
    this._dayCombox = ComponentFactory.Instance.creatComponentByStylename("feedback.combox");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.dayComboxRec");
    ObjectUtils.copyPropertyByRectangle(this._dayCombox, _loc1_);
    this._dayCombox.beginChanges();
    var _loc5_: number = new Date().getDate();
    this._dayCombox.textField.text = String(_loc5_);
    this._dayCombox.selctedPropName = "text";
    var _loc6_: number = DateUtils.getDays(_loc2_, _loc4_);
    _loc3_ = 1;
    while (_loc3_ <= _loc6_) {
      this._dayCombox.listPanel.vectorListModel.append(_loc3_);
      _loc3_++;
    }
    this._dayCombox.commitChanges();
    this._box.addChildAt(this._dayCombox, 0);
    this._dayTextImg = ComponentFactory.Instance.creatBitmap("asset.feedback.dayTextImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("feedback.dayTextImgRec");
    ObjectUtils.copyPropertyByRectangle(this._dayTextImg, _loc1_);
    this._box.addChildAt(this._dayTextImg, 0);
    this.addEvent();
  }

  addEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    this._problemCombox.addEventListener(InteractiveEvent.STATE_CHANGED, $m(this, "__problemComboxChanged"));
    this._yearCombox.addEventListener(InteractiveEvent.STATE_CHANGED, $m(this, "_dateChanged"));
    this._monthCombox.addEventListener(InteractiveEvent.STATE_CHANGED, $m(this, "_dateChanged"));
    this._dayCombox.addEventListener(InteractiveEvent.STATE_CHANGED, $m(this, "__comboxClick"));
    this._problemCombox.addEventListener(MouseEvent.CLICK, $m(this, "__comboxClick"));
    this._yearCombox.addEventListener(MouseEvent.CLICK, $m(this, "__comboxClick"));
    this._monthCombox.addEventListener(MouseEvent.CLICK, $m(this, "__comboxClick"));
    this._dayCombox.addEventListener(MouseEvent.CLICK, $m(this, "__comboxClick"));
  }

  __comboxClick(param1: Event): void {
    SoundManager.instance.play("008");
  }

  _dateChanged(param1: InteractiveEvent): void {
    SoundManager.instance.play("008");
    this._dayCombox.textField.text = "1";
    var _loc2_: number = DateUtils.getDays(Number(this._yearCombox.textField.text), Number(this._monthCombox.textField.text));
    this._dayCombox.listPanel.vectorListModel.clear();
    this._dayCombox.beginChanges();
    var _loc3_: number = 1;
    while (_loc3_ <= _loc2_) {
      this._dayCombox.listPanel.vectorListModel.append(_loc3_);
      _loc3_++;
    }
    this._dayCombox.commitChanges();
  }

  getFeedbackSp(param1: number): Disposeable {
    param1 |= 0;
    var _loc2_: Disposeable = null;
    switch (param1) {
      case 0:
      case 5:
      case 6:
      case 9:
        _loc2_ = new FeedbackConsultingSp();
        break;
      case 1:
        _loc2_ = new FeedbackProblemsSp();
        break;
      case 2:
        _loc2_ = new FeedbackPropsDisappearSp();
        break;
      case 3:
        _loc2_ = new FeedbackStealHandSp();
        break;
      case 4:
        _loc2_ = new FeedbackPrepaidCardSp();
        break;
      case 7:
        _loc2_ = new FeedbackReportSp();
        break;
      case 8:
        _loc2_ = new FeedbackComplaintSp();
    }
    $dset(_loc2_, "submitFrame", this);
    return _loc2_;
  }

  remvoeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    this._problemCombox.removeEventListener(InteractiveEvent.STATE_CHANGED, $m(this, "__problemComboxChanged"));
    this._yearCombox.removeEventListener(InteractiveEvent.STATE_CHANGED, $m(this, "_dateChanged"));
    this._monthCombox.removeEventListener(InteractiveEvent.STATE_CHANGED, $m(this, "_dateChanged"));
    this._dayCombox.removeEventListener(InteractiveEvent.STATE_CHANGED, $m(this, "__comboxClick"));
    this._problemCombox.removeEventListener(MouseEvent.CLICK, $m(this, "__comboxClick"));
    this._yearCombox.removeEventListener(MouseEvent.CLICK, $m(this, "__comboxClick"));
    this._monthCombox.removeEventListener(MouseEvent.CLICK, $m(this, "__comboxClick"));
    this._dayCombox.removeEventListener(MouseEvent.CLICK, $m(this, "__comboxClick"));
  }

}
$class(FeedbackSubmitFrame, "feedback.view.FeedbackSubmitFrame", {
  fields(this: FeedbackSubmitFrame) {
    this._box ??= null;
    this._dayCombox ??= null;
    this._dayTextImg ??= null;
    this._feedbackSp ??= null;
    this._monthCombox ??= null;
    this._monthTextImg ??= null;
    this._occurrenceTimeTextImg ??= null;
    this._problemCombox ??= null;
    this._problemTitleAsterisk ??= null;
    this._problemTitleInput ??= null;
    this._problemTitleTextImg ??= null;
    this._problemTypesAsterisk ??= null;
    this._problemTypesTextImg ??= null;
    this._yearCombox ??= null;
    this._yearTextImg ??= null;
  },
  describe: "a:problemCombox:com.pickgliss.ui.controls::ComboBox:readonly;a:problemTitleInput:com.pickgliss.ui.controls::TextInput:readonly;a:feedbackInfo:feedback.data::FeedbackInfo:readonly",
});
