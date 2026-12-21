// Gerado de `baglocked/SetPassFrame3.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../com/pickgliss/ui/controls/Frame";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../ddt/manager/SoundManager";
import { MessageTipManager } from "../ddt/manager/MessageTipManager";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { FrameEvent } from "../com/pickgliss/events/FrameEvent";
import { Event } from "@ddt/flash/events/Event";
import type { TextButton } from "../com/pickgliss/ui/controls/TextButton";
import type { BagLockedController } from "./BagLockedController";
import type { Image } from "../com/pickgliss/ui/image/Image";
import type { FilterFrameText } from "../com/pickgliss/ui/text/FilterFrameText";
import type { TextInput } from "../com/pickgliss/ui/controls/TextInput";

export class SetPassFrame3 extends Frame {
  declare _backBtn1: TextButton;
  declare _bagLockedController: BagLockedController;
  declare _completeBtn: TextButton;
  declare _subtitle: Image;
  declare _textInfo3_1: FilterFrameText;
  declare _textInfo3_2: FilterFrameText;
  declare _textInfo3_3: FilterFrameText;
  declare _textInfo3_4: FilterFrameText;
  declare _textInfo3_5: FilterFrameText;
  declare _textInfo3_6: FilterFrameText;
  declare _textInfo3_7: FilterFrameText;
  declare _textinput3_1: TextInput;
  declare _textinput3_2: TextInput;
  declare _titText3_0: FilterFrameText;

  constructor() {
    super();
  }

  __onTextEnter(param1: KeyboardEvent): void {
    if (param1.keyCode == 13) {
      if (this._completeBtn.enable) {
        this.__completeBtnClick(null);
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
    ObjectUtils.disposeObject(this._titText3_0);
    this._titText3_0 = null;
    ObjectUtils.disposeObject(this._textInfo3_1);
    this._textInfo3_1 = null;
    ObjectUtils.disposeObject(this._textInfo3_2);
    this._textInfo3_2 = null;
    ObjectUtils.disposeObject(this._textInfo3_3);
    this._textInfo3_3 = null;
    ObjectUtils.disposeObject(this._textInfo3_4);
    this._textInfo3_4 = null;
    ObjectUtils.disposeObject(this._textInfo3_5);
    this._textInfo3_5 = null;
    ObjectUtils.disposeObject(this._textInfo3_6);
    this._textInfo3_6 = null;
    ObjectUtils.disposeObject(this._textInfo3_7);
    this._textInfo3_7 = null;
    ObjectUtils.disposeObject(this._textinput3_1);
    this._textinput3_1 = null;
    ObjectUtils.disposeObject(this._textinput3_2);
    this._textinput3_2 = null;
    ObjectUtils.disposeObject(this._backBtn1);
    this._backBtn1 = null;
    ObjectUtils.disposeObject(this._completeBtn);
    this._completeBtn = null;
    super.dispose();
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    this._textInfo3_3.text = this._bagLockedController.bagLockedInfo.questionOne;
    this._textInfo3_6.text = this._bagLockedController.bagLockedInfo.questionTwo;
    this._textinput3_1.setFocus();
  }

  init(): void {
    super.init();
    this.titleText = LanguageMgr.GetTranslation("tank.view.bagII.baglocked.guide");
    this._subtitle = ComponentFactory.Instance.creat("baglocked.subtitle");
    this.addToContent(this._subtitle);
    this._titText3_0 = ComponentFactory.Instance.creat("baglocked.text3_0");
    this._titText3_0.text = LanguageMgr.GetTranslation("baglocked.SetPassFrame3.titText3");
    this.addToContent(this._titText3_0);
    this._textInfo3_1 = ComponentFactory.Instance.creat("baglocked.text3_1");
    this._textInfo3_1.text = LanguageMgr.GetTranslation("baglocked.SetPassFrame2.question1");
    this.addToContent(this._textInfo3_1);
    this._textInfo3_2 = ComponentFactory.Instance.creat("baglocked.text3_2");
    this._textInfo3_2.text = LanguageMgr.GetTranslation("baglocked.SetPassFrame2.answer1");
    this.addToContent(this._textInfo3_2);
    this._textInfo3_3 = ComponentFactory.Instance.creat("baglocked.text3_3");
    this.addToContent(this._textInfo3_3);
    this._textInfo3_4 = ComponentFactory.Instance.creat("baglocked.text3_4");
    this._textInfo3_4.text = LanguageMgr.GetTranslation("baglocked.SetPassFrame2.question2");
    this.addToContent(this._textInfo3_4);
    this._textInfo3_5 = ComponentFactory.Instance.creat("baglocked.text3_5");
    this._textInfo3_5.text = LanguageMgr.GetTranslation("baglocked.SetPassFrame2.answer2");
    this.addToContent(this._textInfo3_5);
    this._textInfo3_6 = ComponentFactory.Instance.creat("baglocked.text3_6");
    this.addToContent(this._textInfo3_6);
    this._textInfo3_7 = ComponentFactory.Instance.creat("baglocked.text3_7");
    this._textInfo3_7.text = LanguageMgr.GetTranslation("baglocked.SetPassFrame3.textInfo3_7");
    this.addToContent(this._textInfo3_7);
    this._textinput3_1 = ComponentFactory.Instance.creat("baglocked.textInput3_1");
    this.addToContent(this._textinput3_1);
    this._textinput3_2 = ComponentFactory.Instance.creat("baglocked.textInput3_2");
    this.addToContent(this._textinput3_2);
    this._backBtn1 = ComponentFactory.Instance.creat("baglocked.backBtn1");
    this._backBtn1.text = LanguageMgr.GetTranslation("tank.view.bagII.baglocked.preview");
    this.addToContent(this._backBtn1);
    this._completeBtn = ComponentFactory.Instance.creat("baglocked.completeBtn");
    this._completeBtn.text = LanguageMgr.GetTranslation("tank.view.bagII.baglocked.complete");
    this.addToContent(this._completeBtn);
    this._completeBtn.enable = false;
    this._textinput3_1.textField.tabIndex = 0;
    this._textinput3_2.textField.tabIndex = 1;
    this._textinput3_1.text = "";
    this._textinput3_2.text = "";
    this.addEvent();
  }

  __backBtn1Click(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._bagLockedController.openSetPassFrame2();
    this._bagLockedController.closeSetPassFrame3();
  }

  __completeBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._textinput3_1.text != this._bagLockedController.bagLockedInfo.answerOne) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.bagII.baglocked.answerDiffer"));
      return;
    }
    if (this._textinput3_2.text != this._bagLockedController.bagLockedInfo.answerTwo) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.bagII.baglocked.answerDiffer"));
      return;
    }
    PlayerManager.Instance.Self.questionOne = this._bagLockedController.bagLockedInfo.questionOne;
    PlayerManager.Instance.Self.questionTwo = this._bagLockedController.bagLockedInfo.questionTwo;
    this._bagLockedController.setPassComplete();
    this._bagLockedController.close();
  }

  __frameEventHandler(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
        SoundManager.instance.play("008");
        this._bagLockedController.close();
    }
  }

  __textChange(param1: Event): void {
    if (this._textinput3_1.text != "" && this._textinput3_2.text != "") {
      this._completeBtn.enable = true;
    }
    else {
      this._completeBtn.enable = false;
    }
  }

  addEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    this._textinput3_1.textField.addEventListener(Event.CHANGE, $m(this, "__textChange"));
    this._textinput3_2.textField.addEventListener(Event.CHANGE, $m(this, "__textChange"));
    this._textinput3_1.textField.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onTextEnter"));
    this._textinput3_2.textField.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onTextEnter"));
    this._backBtn1.addEventListener(MouseEvent.CLICK, $m(this, "__backBtn1Click"));
    this._completeBtn.addEventListener(MouseEvent.CLICK, $m(this, "__completeBtnClick"));
  }

  remvoeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    this._textinput3_1.textField.removeEventListener(Event.CHANGE, $m(this, "__textChange"));
    this._textinput3_2.textField.removeEventListener(Event.CHANGE, $m(this, "__textChange"));
    this._textinput3_1.textField.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onTextEnter"));
    this._textinput3_2.textField.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onTextEnter"));
    this._backBtn1.removeEventListener(MouseEvent.CLICK, $m(this, "__backBtn1Click"));
    this._completeBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__completeBtnClick"));
  }

}
$class(SetPassFrame3, "baglocked.SetPassFrame3", {
  fields(this: SetPassFrame3) {
    this._backBtn1 ??= null;
    this._bagLockedController ??= null;
    this._completeBtn ??= null;
    this._subtitle ??= null;
    this._textInfo3_1 ??= null;
    this._textInfo3_2 ??= null;
    this._textInfo3_3 ??= null;
    this._textInfo3_4 ??= null;
    this._textInfo3_5 ??= null;
    this._textInfo3_6 ??= null;
    this._textInfo3_7 ??= null;
    this._textinput3_1 ??= null;
    this._textinput3_2 ??= null;
    this._titText3_0 ??= null;
  },
  describe: "a:bagLockedController:baglocked::BagLockedController:writeonly",
});
