// Gerado de `baglocked/SetPassFrameNew.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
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
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../ddt/manager/SoundManager";
import { MessageTipManager } from "../ddt/manager/MessageTipManager";
import { FrameEvent } from "../com/pickgliss/events/FrameEvent";
import { Event } from "@ddt/flash/events/Event";
import type { BagLockedController } from "./BagLockedController";
import type { TextButton } from "../com/pickgliss/ui/controls/TextButton";
import type { Image } from "../com/pickgliss/ui/image/Image";
import type { FilterFrameText } from "../com/pickgliss/ui/text/FilterFrameText";
import type { TextInput } from "../com/pickgliss/ui/controls/TextInput";

export class SetPassFrameNew extends Frame {
  declare _bagLockedController: BagLockedController;
  declare _completeBtn7: TextButton;
  declare _subtitle: Image;
  declare _text7_0: FilterFrameText;
  declare _text7_1: FilterFrameText;
  declare _text7_2: FilterFrameText;
  declare _text7_3: FilterFrameText;
  declare _text7_4: FilterFrameText;
  declare _text7_5: FilterFrameText;
  declare _textInput7_1: TextInput;
  declare _textInput7_2: TextInput;

  constructor() {
    super();
  }

  __onTextEnter(param1: KeyboardEvent): void {
    if (param1.keyCode == 13) {
      if (this._completeBtn7.enable) {
        this.__completeBtn7Click(null);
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
    ObjectUtils.disposeObject(this._text7_0);
    this._text7_0 = null;
    ObjectUtils.disposeObject(this._text7_1);
    this._text7_1 = null;
    ObjectUtils.disposeObject(this._text7_2);
    this._text7_2 = null;
    ObjectUtils.disposeObject(this._text7_3);
    this._text7_3 = null;
    ObjectUtils.disposeObject(this._text7_4);
    this._text7_4 = null;
    ObjectUtils.disposeObject(this._text7_5);
    this._text7_5 = null;
    ObjectUtils.disposeObject(this._textInput7_1);
    this._textInput7_1 = null;
    ObjectUtils.disposeObject(this._textInput7_2);
    this._textInput7_2 = null;
    ObjectUtils.disposeObject(this._completeBtn7);
    this._completeBtn7 = null;
    super.dispose();
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    setTimeout($m(this._textInput7_1, "setFocus"), 100);
  }

  init(): void {
    super.init();
    this.titleText = LanguageMgr.GetTranslation("tank.view.bagII.BagIIView.bagLockedBtn");
    this._subtitle = ComponentFactory.Instance.creat("baglocked.subtitle");
    this.addToContent(this._subtitle);
    this._text7_0 = ComponentFactory.Instance.creat("baglocked.text7_0");
    this._text7_0.text = LanguageMgr.GetTranslation("tank.view.bagII.baglocked.setted");
    this.addToContent(this._text7_0);
    this._text7_1 = ComponentFactory.Instance.creat("baglocked.text7_1");
    this._text7_1.text = LanguageMgr.GetTranslation("baglocked.SetPassFrame1.inputTextInfo1");
    this.addToContent(this._text7_1);
    this._text7_2 = ComponentFactory.Instance.creat("baglocked.text7_2");
    this._text7_2.text = LanguageMgr.GetTranslation("baglocked.SetPassFrame1.inputTextInfo2");
    this.addToContent(this._text7_2);
    this._text7_3 = ComponentFactory.Instance.creat("baglocked.text7_3");
    this._text7_3.text = LanguageMgr.GetTranslation("baglocked.SetPassFrame1.inputTextInfo3");
    this.addToContent(this._text7_3);
    this._text7_4 = ComponentFactory.Instance.creat("baglocked.text7_4");
    this._text7_4.text = LanguageMgr.GetTranslation("baglocked.SetPassFrame1.inputTextInfo2");
    this.addToContent(this._text7_4);
    this._text7_5 = ComponentFactory.Instance.creat("baglocked.text7_5");
    this._text7_5.text = LanguageMgr.GetTranslation("baglocked.SetPassFrame1.inputTextInfo4");
    this.addToContent(this._text7_5);
    this._textInput7_1 = ComponentFactory.Instance.creat("baglocked.textInput7_1");
    this.addToContent(this._textInput7_1);
    this._textInput7_2 = ComponentFactory.Instance.creat("baglocked.textInput7_2");
    this.addToContent(this._textInput7_2);
    this._completeBtn7 = ComponentFactory.Instance.creat("baglocked.completeBtn7");
    this._completeBtn7.text = LanguageMgr.GetTranslation("tank.view.bagII.baglocked.complete");
    this.addToContent(this._completeBtn7);
    this._textInput7_1.textField.tabIndex = 0;
    this._textInput7_2.textField.tabIndex = 1;
    this._completeBtn7.enable = false;
    this.addEvent();
  }

  __completeBtn7Click(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._textInput7_1.text == this._textInput7_2.text) {
      this._bagLockedController.bagLockedInfo.psw = this._textInput7_1.text;
      this._bagLockedController.setPassFrameNewController();
      this._bagLockedController.closeSetPassFrameNew();
    }
    else {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.bagII.baglocked.diffrent"));
    }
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
    if (this._textInput7_1.textField.length >= 6 && this._textInput7_2.textField.length >= 6) {
      this._completeBtn7.enable = true;
    }
    else {
      this._completeBtn7.enable = false;
    }
  }

  addEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    this._textInput7_1.textField.addEventListener(Event.CHANGE, $m(this, "__textChange"));
    this._textInput7_1.textField.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onTextEnter"));
    this._textInput7_2.textField.addEventListener(Event.CHANGE, $m(this, "__textChange"));
    this._textInput7_2.textField.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onTextEnter"));
    this._completeBtn7.addEventListener(MouseEvent.CLICK, $m(this, "__completeBtn7Click"));
  }

  remvoeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    this._textInput7_1.textField.removeEventListener(Event.CHANGE, $m(this, "__textChange"));
    this._textInput7_1.textField.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onTextEnter"));
    this._textInput7_2.textField.removeEventListener(Event.CHANGE, $m(this, "__textChange"));
    this._textInput7_2.textField.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onTextEnter"));
    this._completeBtn7.removeEventListener(MouseEvent.CLICK, $m(this, "__completeBtn7Click"));
  }

}
$class(SetPassFrameNew, "baglocked.SetPassFrameNew", {
  fields(this: SetPassFrameNew) {
    this._bagLockedController ??= null;
    this._completeBtn7 ??= null;
    this._subtitle ??= null;
    this._text7_0 ??= null;
    this._text7_1 ??= null;
    this._text7_2 ??= null;
    this._text7_3 ??= null;
    this._text7_4 ??= null;
    this._text7_5 ??= null;
    this._textInput7_1 ??= null;
    this._textInput7_2 ??= null;
  },
  describe: "a:bagLockedController:baglocked::BagLockedController:writeonly",
});
