// Gerado de `baglocked/DelPassFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../com/pickgliss/ui/controls/Frame";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { setTimeout } from "@ddt/flash/utils/functions";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../ddt/manager/SoundManager";
import { MessageTipManager } from "../ddt/manager/MessageTipManager";
import { BagEvent } from "../ddt/events/BagEvent";
import { FrameEvent } from "../com/pickgliss/events/FrameEvent";
import { Event } from "@ddt/flash/events/Event";
import type { BagLockedController } from "./BagLockedController";
import type { TextButton } from "../com/pickgliss/ui/controls/TextButton";
import type { FilterFrameText } from "../com/pickgliss/ui/text/FilterFrameText";
import type { TextInput } from "../com/pickgliss/ui/controls/TextInput";

export class DelPassFrame extends Frame {
  declare _bagLockedController: BagLockedController;
  declare _delBtn: TextButton;
  declare _deselectBtn6: TextButton;
  declare _text6_1: FilterFrameText;
  declare _text6_2: FilterFrameText;
  declare _text6_3: FilterFrameText;
  declare _text6_4: FilterFrameText;
  declare _text6_5: FilterFrameText;
  declare _text6_6: FilterFrameText;
  declare _text6_7: FilterFrameText;
  declare _textInput6_1: TextInput;
  declare _textInput6_2: TextInput;

  constructor() {
    super();
  }

  __onTextEnter(param1: KeyboardEvent): void {
    if (param1.keyCode == 13) {
      if (this._delBtn.enable) {
        this.__delBtnClick(null);
      }
    }
  }

  set bagLockedController(param1: BagLockedController) {
    this._bagLockedController = param1;
  }

  dispose(): void {
    this.remvoeEvent();
    this._bagLockedController = null;
    ObjectUtils.disposeObject(this._text6_1);
    this._text6_1 = null;
    ObjectUtils.disposeObject(this._text6_2);
    this._text6_2 = null;
    ObjectUtils.disposeObject(this._text6_3);
    this._text6_3 = null;
    ObjectUtils.disposeObject(this._text6_4);
    this._text6_4 = null;
    ObjectUtils.disposeObject(this._text6_5);
    this._text6_5 = null;
    ObjectUtils.disposeObject(this._text6_6);
    this._text6_6 = null;
    ObjectUtils.disposeObject(this._text6_7);
    this._text6_7 = null;
    ObjectUtils.disposeObject(this._textInput6_1);
    this._textInput6_1 = null;
    ObjectUtils.disposeObject(this._textInput6_2);
    this._textInput6_2 = null;
    ObjectUtils.disposeObject(this._delBtn);
    this._delBtn = null;
    ObjectUtils.disposeObject(this._deselectBtn6);
    this._deselectBtn6 = null;
    super.dispose();
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    this._text6_3.text = PlayerManager.Instance.Self.questionOne;
    this._text6_6.text = PlayerManager.Instance.Self.questionTwo;
    this._text6_7.text = LanguageMgr.GetTranslation("baglocked.DelPassFrame.operationAlertInfo", PlayerManager.Instance.Self.leftTimes);
    setTimeout($m(this._textInput6_1, "setFocus"), 100);
  }

  init(): void {
    super.init();
    this.titleText = LanguageMgr.GetTranslation("tank.view.bagII.baglocked.deletePassword");
    this._text6_1 = ComponentFactory.Instance.creat("baglocked.text6_1");
    this._text6_1.text = LanguageMgr.GetTranslation("baglocked.SetPassFrame2.question1");
    this.addToContent(this._text6_1);
    this._text6_2 = ComponentFactory.Instance.creat("baglocked.text6_2");
    this._text6_2.text = LanguageMgr.GetTranslation("baglocked.SetPassFrame2.answer1");
    this.addToContent(this._text6_2);
    this._text6_3 = ComponentFactory.Instance.creat("baglocked.text6_3");
    this.addToContent(this._text6_3);
    this._text6_4 = ComponentFactory.Instance.creat("baglocked.text6_4");
    this._text6_4.text = LanguageMgr.GetTranslation("baglocked.SetPassFrame2.question2");
    this.addToContent(this._text6_4);
    this._text6_5 = ComponentFactory.Instance.creat("baglocked.text6_5");
    this._text6_5.text = LanguageMgr.GetTranslation("baglocked.SetPassFrame2.answer2");
    this.addToContent(this._text6_5);
    this._text6_6 = ComponentFactory.Instance.creat("baglocked.text6_6");
    this.addToContent(this._text6_6);
    this._text6_7 = ComponentFactory.Instance.creat("baglocked.text6_7");
    this.addToContent(this._text6_7);
    this._textInput6_1 = ComponentFactory.Instance.creat("baglocked.textInput6_1");
    this.addToContent(this._textInput6_1);
    this._textInput6_2 = ComponentFactory.Instance.creat("baglocked.textInput6_2");
    this.addToContent(this._textInput6_2);
    this._delBtn = ComponentFactory.Instance.creat("baglocked.delBtn");
    this._delBtn.text = LanguageMgr.GetTranslation("tank.view.im.IMFriendItem.delete");
    this.addToContent(this._delBtn);
    this._deselectBtn6 = ComponentFactory.Instance.creat("baglocked.deselectBtn6");
    this._deselectBtn6.text = LanguageMgr.GetTranslation("tank.view.DefyAfficheView.cancel");
    this.addToContent(this._deselectBtn6);
    this._textInput6_1.textField.tabIndex = 0;
    this._textInput6_2.textField.tabIndex = 1;
    this._textInput6_1.text = "";
    this._textInput6_2.text = "";
    this._delBtn.enable = false;
    this.addEvent();
  }

  __delBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.leftTimes <= 0) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.bagII.baglocked.operationTimesOut"));
      this._delBtn.enable = false;
      return;
    }
    --PlayerManager.Instance.Self.leftTimes;
    var _loc2_: string = PlayerManager.Instance.Self.leftTimes <= 0 ? "0" : String(PlayerManager.Instance.Self.leftTimes);
    this._text6_7.text = LanguageMgr.GetTranslation("baglocked.DelPassFrame.operationAlertInfo", _loc2_);
    this._bagLockedController.bagLockedInfo.questionOne = this._text6_3.text;
    this._bagLockedController.bagLockedInfo.questionTwo = this._text6_6.text;
    this._bagLockedController.bagLockedInfo.answerOne = this._textInput6_1.text;
    this._bagLockedController.bagLockedInfo.answerTwo = this._textInput6_2.text;
    this._bagLockedController.delPassFrameController();
    this.refreshBtnsState();
  }

  refreshBtnsState(): void {
    if (PlayerManager.Instance.Self.leftTimes <= 0) {
      this._delBtn.enable = false;
    }
  }

  __deselectBtn6Click(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._bagLockedController.close();
  }

  __delPasswordHandler(param1: BagEvent): void {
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
    if (this._textInput6_1.text != "" && this._textInput6_2.text != "" && PlayerManager.Instance.Self.leftTimes > 0) {
      this._delBtn.enable = true;
    }
    else {
      this._delBtn.enable = false;
    }
  }

  addEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    this._textInput6_1.textField.addEventListener(Event.CHANGE, $m(this, "__textChange"));
    this._textInput6_1.textField.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onTextEnter"));
    this._textInput6_2.textField.addEventListener(Event.CHANGE, $m(this, "__textChange"));
    this._textInput6_2.textField.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onTextEnter"));
    this._delBtn.addEventListener(MouseEvent.CLICK, $m(this, "__delBtnClick"));
    this._deselectBtn6.addEventListener(MouseEvent.CLICK, $m(this, "__deselectBtn6Click"));
    PlayerManager.Instance.Self.addEventListener(BagEvent.AFTERDEL, $m(this, "__delPasswordHandler"));
  }

  remvoeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    this._textInput6_1.textField.removeEventListener(Event.CHANGE, $m(this, "__textChange"));
    this._textInput6_1.textField.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onTextEnter"));
    this._textInput6_2.textField.removeEventListener(Event.CHANGE, $m(this, "__textChange"));
    this._textInput6_2.textField.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onTextEnter"));
    this._delBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__delBtnClick"));
    this._deselectBtn6.removeEventListener(MouseEvent.CLICK, $m(this, "__deselectBtn6Click"));
    PlayerManager.Instance.Self.removeEventListener(BagEvent.AFTERDEL, $m(this, "__delPasswordHandler"));
  }

}
$class(DelPassFrame, "baglocked.DelPassFrame", {
  fields(this: DelPassFrame) {
    this._bagLockedController ??= null;
    this._delBtn ??= null;
    this._deselectBtn6 ??= null;
    this._text6_1 ??= null;
    this._text6_2 ??= null;
    this._text6_3 ??= null;
    this._text6_4 ??= null;
    this._text6_5 ??= null;
    this._text6_6 ??= null;
    this._text6_7 ??= null;
    this._textInput6_1 ??= null;
    this._textInput6_2 ??= null;
  },
  describe: "a:bagLockedController:baglocked::BagLockedController:writeonly",
});
