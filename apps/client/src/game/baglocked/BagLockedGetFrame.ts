// Gerado de `baglocked/BagLockedGetFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../com/pickgliss/ui/controls/Frame";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { SoundManager } from "../ddt/manager/SoundManager";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import { Event } from "@ddt/flash/events/Event";
import { setTimeout } from "@ddt/flash/utils/functions";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { BagEvent } from "../ddt/events/BagEvent";
import { FrameEvent } from "../com/pickgliss/events/FrameEvent";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import type { BagLockedController } from "./BagLockedController";
import type { TextButton } from "../com/pickgliss/ui/controls/TextButton";
import type { FilterFrameText } from "../com/pickgliss/ui/text/FilterFrameText";
import type { TextInput } from "../com/pickgliss/ui/controls/TextInput";

export class BagLockedGetFrame extends Frame {
  declare _bagLockedController: BagLockedController;
  declare _certainBtn: TextButton;
  declare _deselectBtn: TextButton;
  declare _text4_0: FilterFrameText;
  declare _text4_1: FilterFrameText;
  declare _textInput4: TextInput;

  constructor() {
    super();
  }

  __onTextEnter(param1: KeyboardEvent): void {
    param1.stopImmediatePropagation();
    if (param1.keyCode == 13) {
      if (this._certainBtn.enable) {
        this.__certainBtnClick(null);
      }
    }
    else if (param1.keyCode == Keyboard.ESCAPE) {
      SoundManager.instance.play("008");
      this._bagLockedController.closeBagLockedGetFrame();
    }
  }

  set bagLockedController(param1: BagLockedController) {
    this._bagLockedController = param1;
  }

  dispose(): void {
    this.remvoeEvent();
    this._bagLockedController = null;
    ObjectUtils.disposeObject(this._text4_0);
    this._text4_0 = null;
    ObjectUtils.disposeObject(this._text4_1);
    this._text4_1 = null;
    ObjectUtils.disposeObject(this._textInput4);
    this._textInput4 = null;
    ObjectUtils.disposeObject(this._certainBtn);
    this._certainBtn = null;
    ObjectUtils.disposeObject(this._deselectBtn);
    this._deselectBtn = null;
    super.dispose();
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.STAGE_DYANMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    this.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__getFocus"));
  }

  __onAddToStage(param1: Event): void {
    super.__onAddToStage(param1);
    this._textInput4.setFocus();
    setTimeout($m(this, "getFocus"), 100);
  }

  getFocus(): void {
    if (this._textInput4) {
      this._textInput4.setFocus();
    }
  }

  __getFocus(param1: KeyboardEvent): void {
    param1.stopImmediatePropagation();
    if (this.parent && this) {
      this._textInput4.setFocus();
    }
  }

  init(): void {
    super.init();
    this.titleText = LanguageMgr.GetTranslation("tank.view.bagII.baglocked.unlock");
    this._text4_0 = ComponentFactory.Instance.creat("baglocked.text4_0");
    this._text4_0.text = LanguageMgr.GetTranslation("baglocked.BagLockedGetFrame.Text4");
    this.addToContent(this._text4_0);
    this._text4_1 = ComponentFactory.Instance.creat("baglocked.text4_1");
    this._text4_1.text = LanguageMgr.GetTranslation("baglocked.SetPassFrame1.inputTextInfo1.baglocked");
    this.addToContent(this._text4_1);
    this._textInput4 = ComponentFactory.Instance.creat("baglocked.textInput4");
    this.addToContent(this._textInput4);
    this._certainBtn = ComponentFactory.Instance.creat("baglocked.certainBtn");
    this._certainBtn.text = LanguageMgr.GetTranslation("tank.room.RoomIIView2.affirm");
    this.addToContent(this._certainBtn);
    this._deselectBtn = ComponentFactory.Instance.creat("baglocked.deselectBtn");
    this._deselectBtn.text = LanguageMgr.GetTranslation("tank.view.DefyAfficheView.cancel");
    this.addToContent(this._deselectBtn);
    this._textInput4.textField.tabIndex = 0;
    this._certainBtn.enable = false;
    this.addEvent();
  }

  __certainBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__getFocus"));
    this._bagLockedController.bagLockedInfo.psw = this._textInput4.text;
    this._bagLockedController.BagLockedGetFrameController();
  }

  __deselectBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._bagLockedController.closeBagLockedGetFrame();
  }

  __clearSuccessHandler(param1: BagEvent): void {
    this._bagLockedController.closeBagLockedGetFrame();
  }

  __frameEventHandler(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
        SoundManager.instance.play("008");
        this._bagLockedController.closeBagLockedGetFrame();
    }
  }

  __textChange(param1: Event): void {
    if (this._textInput4.text != "") {
      this._certainBtn.enable = true;
    }
    else {
      this._certainBtn.enable = false;
    }
  }

  addEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    this._textInput4.textField.addEventListener(Event.CHANGE, $m(this, "__textChange"));
    this._textInput4.textField.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onTextEnter"), false, 1000);
    this._certainBtn.addEventListener(MouseEvent.CLICK, $m(this, "__certainBtnClick"));
    this._deselectBtn.addEventListener(MouseEvent.CLICK, $m(this, "__deselectBtnClick"));
    PlayerManager.Instance.Self.addEventListener(BagEvent.CLEAR, $m(this, "__clearSuccessHandler"));
  }

  remvoeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    this._textInput4.textField.removeEventListener(Event.CHANGE, $m(this, "__textChange"));
    this._textInput4.textField.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onTextEnter"));
    this._certainBtn.addEventListener(MouseEvent.CLICK, $m(this, "__certainBtnClick"));
    this._deselectBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__deselectBtnClick"));
    PlayerManager.Instance.Self.removeEventListener(BagEvent.CLEAR, $m(this, "__clearSuccessHandler"));
  }

}
$class(BagLockedGetFrame, "baglocked.BagLockedGetFrame", {
  fields(this: BagLockedGetFrame) {
    this._bagLockedController ??= null;
    this._certainBtn ??= null;
    this._deselectBtn ??= null;
    this._text4_0 ??= null;
    this._text4_1 ??= null;
    this._textInput4 ??= null;
  },
  describe: "a:bagLockedController:baglocked::BagLockedController:writeonly",
});
