// Gerado de `baglocked/SetPassFrame2.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { Frame } from "../com/pickgliss/ui/controls/Frame";
import { ComboBox } from "../com/pickgliss/ui/controls/ComboBox";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../ddt/manager/SoundManager";
import { FrameEvent } from "../com/pickgliss/events/FrameEvent";
import { Event } from "@ddt/flash/events/Event";
import { TextFieldType } from "@ddt/flash/text/TextFieldType";
import { MessageTipManager } from "../ddt/manager/MessageTipManager";
import { StringUtils } from "../com/pickgliss/utils/StringUtils";
import { InteractiveEvent } from "../com/pickgliss/events/InteractiveEvent";
import type { TextButton } from "../com/pickgliss/ui/controls/TextButton";
import type { BagLockedController } from "./BagLockedController";
import type { Image } from "../com/pickgliss/ui/image/Image";
import type { FilterFrameText } from "../com/pickgliss/ui/text/FilterFrameText";
import type { TextInput } from "../com/pickgliss/ui/controls/TextInput";

export class SetPassFrame2 extends Frame {
  declare _backBtn1: TextButton;
  declare _bagLockedController: BagLockedController;
  declare _bag_Combox1: ComboBox;
  declare _bag_Combox2: ComboBox;
  declare _nextBtn2: TextButton;
  declare _subtitle: Image;
  declare _textInfo2_1: FilterFrameText;
  declare _textInfo2_2: FilterFrameText;
  declare _textInfo2_3: FilterFrameText;
  declare _textInfo2_4: FilterFrameText;
  declare _textInfo2_5: FilterFrameText;
  declare _textInfo2_6: FilterFrameText;
  declare _textinput2_1: TextInput;
  declare _textinput2_2: TextInput;
  declare _titText2_0: FilterFrameText;
  declare _textInfo2_7: FilterFrameText;
  declare _isSkip: boolean;

  constructor() {
    super();
  }

  __onTextEnter(param1: KeyboardEvent): void {
    if (param1.keyCode == 13) {
      if (this._nextBtn2.enable) {
        this.__nextBtn2Click(null);
      }
    }
  }

  set bagLockedController(param1: BagLockedController) {
    this._bagLockedController = param1;
  }

  dispose(): void {
    this.remvoeEvent();
    this._bagLockedController = null;
    ObjectUtils.disposeObject(this._subtitle);
    this._subtitle = null;
    ObjectUtils.disposeObject(this._titText2_0);
    this._titText2_0 = null;
    ObjectUtils.disposeObject(this._textInfo2_1);
    this._textInfo2_1 = null;
    ObjectUtils.disposeObject(this._textInfo2_2);
    this._textInfo2_2 = null;
    ObjectUtils.disposeObject(this._textInfo2_3);
    this._textInfo2_3 = null;
    ObjectUtils.disposeObject(this._textInfo2_4);
    this._textInfo2_4 = null;
    ObjectUtils.disposeObject(this._textInfo2_5);
    this._textInfo2_5 = null;
    ObjectUtils.disposeObject(this._textInfo2_6);
    this._textInfo2_6 = null;
    ObjectUtils.disposeObject(this._textInfo2_7);
    this._textInfo2_7 = null;
    ObjectUtils.disposeObject(this._textinput2_1);
    this._textinput2_1 = null;
    ObjectUtils.disposeObject(this._textinput2_2);
    this._textinput2_2 = null;
    ObjectUtils.disposeObject(this._bag_Combox1);
    this._bag_Combox1 = null;
    ObjectUtils.disposeObject(this._bag_Combox2);
    this._bag_Combox2 = null;
    ObjectUtils.disposeObject(this._backBtn1);
    this._backBtn1 = null;
    ObjectUtils.disposeObject(this._nextBtn2);
    this._nextBtn2 = null;
    super.dispose();
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    this._textinput2_1.setFocus();
    if (this._bagLockedController.bagLockedInfo.questionOne.length > 0 || this._bagLockedController.bagLockedInfo.isSelectCustomQuestion1 == true) {
      this._bag_Combox1.textField.text = this._bagLockedController.bagLockedInfo.questionOne;
    }
    if (this._bagLockedController.bagLockedInfo.questionTwo.length > 0 || this._bagLockedController.bagLockedInfo.isSelectCustomQuestion2 == true) {
      this._bag_Combox2.textField.text = this._bagLockedController.bagLockedInfo.questionTwo;
    }
    if (this._bagLockedController.bagLockedInfo.answerOne.length > 0) {
      this._textinput2_1.text = this._bagLockedController.bagLockedInfo.answerOne;
    }
    if (this._bagLockedController.bagLockedInfo.answerTwo.length > 0) {
      this._textinput2_2.text = this._bagLockedController.bagLockedInfo.answerTwo;
    }
    if (this._textinput2_1.text.length > 0 && this._textinput2_2.text.length > 0) {
      this._nextBtn2.enable = true;
      this._isSkip = true;
    }
  }

  init(): void {
    super.init();
    this.titleText = LanguageMgr.GetTranslation("tank.view.bagII.baglocked.guide");
    this._subtitle = ComponentFactory.Instance.creat("baglocked.subtitle");
    this.addToContent(this._subtitle);
    this._titText2_0 = ComponentFactory.Instance.creat("baglocked.text2_0");
    this._titText2_0.text = LanguageMgr.GetTranslation("baglocked.SetPassFrame2.titText2");
    this.addToContent(this._titText2_0);
    this._textInfo2_1 = ComponentFactory.Instance.creat("baglocked.text2_1");
    this._textInfo2_1.text = LanguageMgr.GetTranslation("baglocked.SetPassFrame2.question1");
    this.addToContent(this._textInfo2_1);
    this._textInfo2_2 = ComponentFactory.Instance.creat("baglocked.text2_2");
    this._textInfo2_2.text = LanguageMgr.GetTranslation("baglocked.SetPassFrame2.answer1");
    this.addToContent(this._textInfo2_2);
    this._textInfo2_3 = ComponentFactory.Instance.creat("baglocked.text2_3");
    this._textInfo2_3.text = LanguageMgr.GetTranslation("baglocked.SetPassFrame2.inputTextInfo1");
    this.addToContent(this._textInfo2_3);
    this._textInfo2_4 = ComponentFactory.Instance.creat("baglocked.text2_4");
    this._textInfo2_4.text = LanguageMgr.GetTranslation("baglocked.SetPassFrame2.question2");
    this.addToContent(this._textInfo2_4);
    this._textInfo2_5 = ComponentFactory.Instance.creat("baglocked.text2_5");
    this._textInfo2_5.text = LanguageMgr.GetTranslation("baglocked.SetPassFrame2.answer2");
    this.addToContent(this._textInfo2_5);
    this._textInfo2_6 = ComponentFactory.Instance.creat("baglocked.text2_6");
    this._textInfo2_6.text = LanguageMgr.GetTranslation("baglocked.SetPassFrame2.inputTextInfo1");
    this.addToContent(this._textInfo2_6);
    this._textInfo2_7 = ComponentFactory.Instance.creat("baglocked.text2_7");
    this._textInfo2_7.text = LanguageMgr.GetTranslation("baglocked.SetPassFrame2.textInfo2_7");
    this.addToContent(this._textInfo2_7);
    this._textinput2_1 = ComponentFactory.Instance.creat("baglocked.textInput2_1");
    this.addToContent(this._textinput2_1);
    this._textinput2_2 = ComponentFactory.Instance.creat("baglocked.textInput2_2");
    this.addToContent(this._textinput2_2);
    this._backBtn1 = ComponentFactory.Instance.creat("baglocked.backBtn1");
    this._backBtn1.text = LanguageMgr.GetTranslation("tank.view.bagII.baglocked.preview");
    this.addToContent(this._backBtn1);
    this._nextBtn2 = ComponentFactory.Instance.creat("baglocked.nextBtn2");
    this._nextBtn2.text = LanguageMgr.GetTranslation("tank.view.bagII.baglocked.next");
    this.addToContent(this._nextBtn2);
    this._bag_Combox1 = ComponentFactory.Instance.creat("baglocked.bag_Combox1");
    this._bag_Combox1.selctedPropName = "text";
    this._bag_Combox1.textField.text = LanguageMgr.GetTranslation("feedback.view.FeedbackSubmitSp.comBoxText");
    this._bag_Combox1.beginChanges();
    this._bag_Combox1.listPanel.vectorListModel.append(LanguageMgr.GetTranslation("tank.view.bagII.baglocked.question1"));
    this._bag_Combox1.listPanel.vectorListModel.append(LanguageMgr.GetTranslation("tank.view.bagII.baglocked.question2"));
    this._bag_Combox1.listPanel.vectorListModel.append(LanguageMgr.GetTranslation("tank.view.bagII.baglocked.question3"));
    this._bag_Combox1.listPanel.vectorListModel.append(LanguageMgr.GetTranslation("tank.view.bagII.baglocked.question4"));
    this._bag_Combox1.listPanel.vectorListModel.append(LanguageMgr.GetTranslation("tank.view.bagII.baglocked.question5"));
    this._bag_Combox1.listPanel.vectorListModel.append(LanguageMgr.GetTranslation("tank.view.bagII.baglocked.question6"));
    this._bag_Combox1.listPanel.vectorListModel.append(LanguageMgr.GetTranslation("tank.view.bagII.baglocked.customer"));
    this._bag_Combox1.listPanel.list.updateListView();
    this._bag_Combox1.commitChanges();
    this._bag_Combox2 = ComponentFactory.Instance.creat("baglocked.bag_Combox2");
    this._bag_Combox2.selctedPropName = "text";
    this._bag_Combox2.textField.text = LanguageMgr.GetTranslation("feedback.view.FeedbackSubmitSp.comBoxText");
    this._bag_Combox2.beginChanges();
    this._bag_Combox2.listPanel.vectorListModel.append(LanguageMgr.GetTranslation("tank.view.bagII.baglocked.question1"));
    this._bag_Combox2.listPanel.vectorListModel.append(LanguageMgr.GetTranslation("tank.view.bagII.baglocked.question2"));
    this._bag_Combox2.listPanel.vectorListModel.append(LanguageMgr.GetTranslation("tank.view.bagII.baglocked.question3"));
    this._bag_Combox2.listPanel.vectorListModel.append(LanguageMgr.GetTranslation("tank.view.bagII.baglocked.question4"));
    this._bag_Combox2.listPanel.vectorListModel.append(LanguageMgr.GetTranslation("tank.view.bagII.baglocked.question5"));
    this._bag_Combox2.listPanel.vectorListModel.append(LanguageMgr.GetTranslation("tank.view.bagII.baglocked.question6"));
    this._bag_Combox2.listPanel.vectorListModel.append(LanguageMgr.GetTranslation("tank.view.bagII.baglocked.customer"));
    this._bag_Combox2.listPanel.list.updateListView();
    this._bag_Combox2.commitChanges();
    this.addToContent(this._bag_Combox2);
    this.addToContent(this._bag_Combox1);
    this._textinput2_1.textField.tabIndex = 0;
    this._textinput2_2.textField.tabIndex = 1;
    this._textinput2_1.text = "";
    this._textinput2_2.text = "";
    this._nextBtn2.enable = false;
    this.addEvent();
  }

  __backBtn1Click(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._bagLockedController.bagLockedInfo.questionOne = this._bag_Combox1.textField.text;
    this._bagLockedController.bagLockedInfo.questionTwo = this._bag_Combox2.textField.text;
    this._bagLockedController.bagLockedInfo.answerOne = this._textinput2_1.text;
    this._bagLockedController.bagLockedInfo.answerTwo = this._textinput2_2.text;
    this._bagLockedController.openSetPassFrame1();
    this._bagLockedController.closeSetPassFrame2();
  }

  __frameEventHandler(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
        SoundManager.instance.play("008");
        this._bagLockedController.bagLockedInfo = null;
        this._bagLockedController.close();
    }
  }

  __listItemClick(param1: Event): void {
    var _loc3_: boolean = false;
    var _loc4_: boolean = false;
    SoundManager.instance.play("008");
    var _loc2_: ComboBox = $as(param1.currentTarget, ComboBox);
    if (_loc2_.currentSelectedIndex == _loc2_.listPanel.vectorListModel.elements.length - 1) {
      this.stage.focus = _loc2_.textField;
      _loc2_.textField.type = TextFieldType.INPUT;
      _loc2_.textField.autoSize = "none";
      _loc2_.textField.maxChars = 14;
      _loc2_.textField.width = 200;
      _loc2_.textField.text = "";
      _loc2_.textField.selectable = true;
      _loc2_.textField.wordWrap = false;
      _loc2_.textField.multiline = false;
      _loc3_ = true;
    }
    else {
      _loc2_.textField.type = TextFieldType.DYNAMIC;
      _loc2_.textField.selectable = false;
      _loc2_.textField.mouseEnabled = false;
    }
    _loc4_ = true;
    if (_loc2_ == this._bag_Combox1) {
      this._bagLockedController.bagLockedInfo.isSelectCustomQuestion1 = _loc3_;
      this._bagLockedController.bagLockedInfo.isSelectQuestion1 = _loc4_;
    }
    else {
      this._bagLockedController.bagLockedInfo.isSelectCustomQuestion2 = _loc3_;
      this._bagLockedController.bagLockedInfo.isSelectQuestion2 = _loc4_;
    }
  }

  __nextBtn2Click(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (!this._bagLockedController.bagLockedInfo.isSelectQuestion1) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.bagII.baglocked.selectQustion"));
      return;
    }
    if (!this._bagLockedController.bagLockedInfo.isSelectQuestion2) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.bagII.baglocked.selectQustion"));
      return;
    }
    if (StringUtils.trim(this._bag_Combox1.textField.text) == "") {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.bagII.baglocked.inputCompletely"));
      return;
    }
    if (StringUtils.trim(this._bag_Combox2.textField.text) == "") {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.bagII.baglocked.inputCompletely"));
      return;
    }
    if (this._bag_Combox1.textField.text == this._bag_Combox2.textField.text) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.bagII.baglocked.cantRepeat"));
      return;
    }
    this._bagLockedController.bagLockedInfo.questionOne = this._bag_Combox1.textField.text;
    this._bagLockedController.bagLockedInfo.questionTwo = this._bag_Combox2.textField.text;
    this._bagLockedController.bagLockedInfo.answerOne = this._textinput2_1.text;
    this._bagLockedController.bagLockedInfo.answerTwo = this._textinput2_2.text;
    this._bagLockedController.openSetPassFrame3();
    this._bagLockedController.closeSetPassFrame2();
  }

  __textChange(param1: Event): void {
    var _loc2_: string = this._textinput2_1.text;
    var _loc3_: string = this._textinput2_2.text;
    if (StringUtils.trim(_loc2_) != "" && StringUtils.trim(_loc3_) != "") {
      this._nextBtn2.enable = true;
    }
    else {
      this._nextBtn2.enable = false;
    }
  }

  addEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    this._textinput2_1.textField.addEventListener(Event.CHANGE, $m(this, "__textChange"));
    this._textinput2_2.textField.addEventListener(Event.CHANGE, $m(this, "__textChange"));
    this._textinput2_1.textField.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onTextEnter"));
    this._textinput2_2.textField.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onTextEnter"));
    this._backBtn1.addEventListener(MouseEvent.CLICK, $m(this, "__backBtn1Click"));
    this._nextBtn2.addEventListener(MouseEvent.CLICK, $m(this, "__nextBtn2Click"));
    this._bag_Combox1.addEventListener(InteractiveEvent.STATE_CHANGED, $m(this, "__listItemClick"));
    this._bag_Combox2.addEventListener(InteractiveEvent.STATE_CHANGED, $m(this, "__listItemClick"));
    this._bag_Combox1.addEventListener(MouseEvent.CLICK, $m(this, "__ComboxClick"));
    this._bag_Combox2.addEventListener(MouseEvent.CLICK, $m(this, "__ComboxClick"));
  }

  __ComboxClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
  }

  remvoeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    this._textinput2_1.textField.removeEventListener(Event.CHANGE, $m(this, "__textChange"));
    this._textinput2_2.textField.removeEventListener(Event.CHANGE, $m(this, "__textChange"));
    this._textinput2_1.textField.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onTextEnter"));
    this._textinput2_2.textField.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onTextEnter"));
    this._backBtn1.removeEventListener(MouseEvent.CLICK, $m(this, "__backBtn1Click"));
    this._nextBtn2.removeEventListener(MouseEvent.CLICK, $m(this, "__nextBtn2Click"));
    this._bag_Combox1.removeEventListener(Event.CHANGE, $m(this, "__listItemClick"));
    this._bag_Combox2.removeEventListener(Event.CHANGE, $m(this, "__listItemClick"));
    this._bag_Combox1.removeEventListener(MouseEvent.CLICK, $m(this, "__ComboxClick"));
    this._bag_Combox2.removeEventListener(MouseEvent.CLICK, $m(this, "__ComboxClick"));
  }

}
$class(SetPassFrame2, "baglocked.SetPassFrame2", {
  fields(this: SetPassFrame2) {
    this._backBtn1 ??= null;
    this._bagLockedController ??= null;
    this._bag_Combox1 ??= null;
    this._bag_Combox2 ??= null;
    this._nextBtn2 ??= null;
    this._subtitle ??= null;
    this._textInfo2_1 ??= null;
    this._textInfo2_2 ??= null;
    this._textInfo2_3 ??= null;
    this._textInfo2_4 ??= null;
    this._textInfo2_5 ??= null;
    this._textInfo2_6 ??= null;
    this._textinput2_1 ??= null;
    this._textinput2_2 ??= null;
    this._titText2_0 ??= null;
    this._textInfo2_7 ??= null;
    this._isSkip ??= false;
  },
  describe: "a:bagLockedController:baglocked::BagLockedController:writeonly",
});
