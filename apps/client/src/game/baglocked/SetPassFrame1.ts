// Gerado de `baglocked/SetPassFrame1.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../com/pickgliss/ui/controls/Frame";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import { setTimeout } from "@ddt/flash/utils/functions";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { FrameEvent } from "../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../ddt/manager/SoundManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { BagLockedInfo } from "./data/BagLockedInfo";
import { MessageTipManager } from "../ddt/manager/MessageTipManager";
import { Event } from "@ddt/flash/events/Event";
import type { BagLockedController } from "./BagLockedController";
import type { FilterFrameText } from "../com/pickgliss/ui/text/FilterFrameText";
import type { TextButton } from "../com/pickgliss/ui/controls/TextButton";
import type { Image } from "../com/pickgliss/ui/image/Image";
import type { TextInput } from "../com/pickgliss/ui/controls/TextInput";

export class SetPassFrame1 extends Frame {
  declare _bagLockedController: BagLockedController;
  declare _inputTextInfo1_1: FilterFrameText;
  declare _inputTextInfo1_2: FilterFrameText;
  declare _inputTextInfo1_3: FilterFrameText;
  declare _inputTextInfo1_4: FilterFrameText;
  declare _inputTextInfo1_5: FilterFrameText;
  declare _nextBtn1: TextButton;
  declare _subtitle: Image;
  declare _textinput1: TextInput;
  declare _textinput2: TextInput;
  declare _titText1_0: FilterFrameText;

  constructor() {
    super();
  }

  __onTextEnter(param1: KeyboardEvent): void {
    if (param1.keyCode == 13) {
      if (this._nextBtn1.enable) {
        this.__nextBtn1Click(null);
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
    ObjectUtils.disposeObject(this._titText1_0);
    this._titText1_0 = null;
    ObjectUtils.disposeObject(this._inputTextInfo1_1);
    this._inputTextInfo1_1 = null;
    ObjectUtils.disposeObject(this._inputTextInfo1_2);
    this._inputTextInfo1_2 = null;
    ObjectUtils.disposeObject(this._textinput1);
    this._textinput1 = null;
    ObjectUtils.disposeObject(this._inputTextInfo1_3);
    this._inputTextInfo1_3 = null;
    ObjectUtils.disposeObject(this._inputTextInfo1_4);
    this._inputTextInfo1_4 = null;
    ObjectUtils.disposeObject(this._textinput2);
    this._textinput2 = null;
    ObjectUtils.disposeObject(this._inputTextInfo1_5);
    this._inputTextInfo1_5 = null;
    ObjectUtils.disposeObject(this._nextBtn1);
    this._nextBtn1 = null;
    super.dispose();
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    if (this._bagLockedController.bagLockedInfo.psw.length > 0) {
      this._textinput1.text = this._textinput2.text = this._bagLockedController.bagLockedInfo.psw;
      this._nextBtn1.enable = true;
    }
    setTimeout($m(this._textinput1, "setFocus"), 100);
  }

  init(): void {
    super.init();
    this.titleText = LanguageMgr.GetTranslation("tank.view.bagII.baglocked.guide");
    this._subtitle = ComponentFactory.Instance.creat("baglocked.subtitle");
    this.addToContent(this._subtitle);
    this._titText1_0 = ComponentFactory.Instance.creat("baglocked.text1_0");
    this._titText1_0.text = LanguageMgr.GetTranslation("baglocked.SetPassFrame1.titText1");
    this.addToContent(this._titText1_0);
    this._inputTextInfo1_1 = ComponentFactory.Instance.creat("baglocked.text1_1");
    this._inputTextInfo1_1.text = LanguageMgr.GetTranslation("baglocked.SetPassFrame1.inputTextInfo1");
    this.addToContent(this._inputTextInfo1_1);
    this._inputTextInfo1_2 = ComponentFactory.Instance.creat("baglocked.text1_2");
    this._inputTextInfo1_2.text = LanguageMgr.GetTranslation("baglocked.SetPassFrame1.inputTextInfo2");
    this.addToContent(this._inputTextInfo1_2);
    this._inputTextInfo1_3 = ComponentFactory.Instance.creat("baglocked.text1_3");
    this._inputTextInfo1_3.text = LanguageMgr.GetTranslation("baglocked.SetPassFrame1.inputTextInfo3");
    this.addToContent(this._inputTextInfo1_3);
    this._inputTextInfo1_4 = ComponentFactory.Instance.creat("baglocked.text1_4");
    this._inputTextInfo1_4.text = LanguageMgr.GetTranslation("baglocked.SetPassFrame1.inputTextInfo2");
    this.addToContent(this._inputTextInfo1_4);
    this._inputTextInfo1_5 = ComponentFactory.Instance.creat("baglocked.text1_5");
    this._inputTextInfo1_5.text = LanguageMgr.GetTranslation("baglocked.SetPassFrame1.inputTextInfo4");
    this.addToContent(this._inputTextInfo1_5);
    this._textinput1 = ComponentFactory.Instance.creat("baglocked.textInput1");
    this._textinput1.textField.tabIndex = 0;
    this.addToContent(this._textinput1);
    this._textinput2 = ComponentFactory.Instance.creat("baglocked.textInput2");
    this._textinput2.textField.tabIndex = 1;
    this.addToContent(this._textinput2);
    this._nextBtn1 = ComponentFactory.Instance.creat("baglocked.nextBtn1");
    this._nextBtn1.text = LanguageMgr.GetTranslation("tank.view.bagII.baglocked.next");
    this._nextBtn1.enable = false;
    this.addToContent(this._nextBtn1);
    this.addEvent();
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

  __nextBtn1Click(param1: MouseEvent): void {
    var _loc2_: BagLockedInfo = null;
    SoundManager.instance.play("008");
    if (this._textinput1.text == this._textinput2.text) {
      _loc2_ = new BagLockedInfo();
      this._bagLockedController.bagLockedInfo.psw = this._textinput1.text;
      this._bagLockedController.openSetPassFrame2();
      this._bagLockedController.closeSetPassFrame1();
    }
    else {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.bagII.baglocked.diffrent"));
    }
  }

  __textChange(param1: Event): void {
    if (this._textinput1.textField.length >= 6 && this._textinput2.textField.length >= 6) {
      this._nextBtn1.enable = true;
    }
    else {
      this._nextBtn1.enable = false;
    }
  }

  addEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    this._textinput1.textField.addEventListener(Event.CHANGE, $m(this, "__textChange"));
    this._textinput2.textField.addEventListener(Event.CHANGE, $m(this, "__textChange"));
    this._textinput1.textField.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onTextEnter"));
    this._textinput2.textField.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onTextEnter"));
    this._nextBtn1.addEventListener(MouseEvent.CLICK, $m(this, "__nextBtn1Click"));
  }

  remvoeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    this._textinput1.textField.removeEventListener(Event.CHANGE, $m(this, "__textChange"));
    this._textinput2.textField.removeEventListener(Event.CHANGE, $m(this, "__textChange"));
    this._textinput1.textField.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onTextEnter"));
    this._textinput2.textField.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onTextEnter"));
    this._nextBtn1.removeEventListener(MouseEvent.CLICK, $m(this, "__nextBtn1Click"));
  }

}
$class(SetPassFrame1, "baglocked.SetPassFrame1", {
  fields(this: SetPassFrame1) {
    this._bagLockedController ??= null;
    this._inputTextInfo1_1 ??= null;
    this._inputTextInfo1_2 ??= null;
    this._inputTextInfo1_3 ??= null;
    this._inputTextInfo1_4 ??= null;
    this._inputTextInfo1_5 ??= null;
    this._nextBtn1 ??= null;
    this._subtitle ??= null;
    this._textinput1 ??= null;
    this._textinput2 ??= null;
    this._titText1_0 ??= null;
  },
  describe: "a:bagLockedController:baglocked::BagLockedController:writeonly",
});
