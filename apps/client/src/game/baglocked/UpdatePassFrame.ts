// Gerado de `baglocked/UpdatePassFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../com/pickgliss/ui/controls/Frame";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { setTimeout } from "@ddt/flash/utils/functions";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../ddt/manager/SoundManager";
import { FrameEvent } from "../com/pickgliss/events/FrameEvent";
import { Event } from "@ddt/flash/events/Event";
import { MessageTipManager } from "../ddt/manager/MessageTipManager";
import { BagEvent } from "../ddt/events/BagEvent";
import type { BagLockedController } from "./BagLockedController";
import type { TextButton } from "../com/pickgliss/ui/controls/TextButton";
import type { FilterFrameText } from "../com/pickgliss/ui/text/FilterFrameText";
import type { TextInput } from "../com/pickgliss/ui/controls/TextInput";

export class UpdatePassFrame extends Frame {
  declare _bagLockedController: BagLockedController;
  declare _deselectBtn5: TextButton;
  declare _text5_1: FilterFrameText;
  declare _text5_2: FilterFrameText;
  declare _text5_3: FilterFrameText;
  declare _text5_4: FilterFrameText;
  declare _text5_5: FilterFrameText;
  declare _textInput5_1: TextInput;
  declare _textInput5_2: TextInput;
  declare _textInput5_3: TextInput;
  declare _updateBtn: TextButton;

  constructor() {
    super();
  }

  __onTextEnter(param1: KeyboardEvent): void {
    if (param1.keyCode == 13) {
      if (this._updateBtn.enable) {
        this.__updateBtnClick(null);
      }
    }
  }

  set bagLockedController(param1: BagLockedController) {
    this._bagLockedController = param1;
  }

  dispose(): void {
    this.remvoeEvent();
    this._bagLockedController = null;
    ObjectUtils.disposeObject(this._text5_1);
    this._text5_1 = null;
    ObjectUtils.disposeObject(this._text5_2);
    this._text5_2 = null;
    ObjectUtils.disposeObject(this._text5_3);
    this._text5_3 = null;
    ObjectUtils.disposeObject(this._text5_4);
    this._text5_4 = null;
    ObjectUtils.disposeObject(this._text5_5);
    this._text5_5 = null;
    ObjectUtils.disposeObject(this._textInput5_1);
    this._textInput5_1 = null;
    ObjectUtils.disposeObject(this._textInput5_2);
    this._textInput5_2 = null;
    ObjectUtils.disposeObject(this._textInput5_3);
    this._textInput5_3 = null;
    ObjectUtils.disposeObject(this._updateBtn);
    this._updateBtn = null;
    ObjectUtils.disposeObject(this._deselectBtn5);
    this._deselectBtn5 = null;
    super.dispose();
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    this._text5_5.text = LanguageMgr.GetTranslation("baglocked.DelPassFrame.operationAlertInfo", PlayerManager.Instance.Self.leftTimes);
    setTimeout($m(this._textInput5_1, "setFocus"), 100);
  }

  init(): void {
    super.init();
    this.titleText = LanguageMgr.GetTranslation("tank.view.bagII.baglocked.modifyTitle");
    this._text5_1 = ComponentFactory.Instance.creat("baglocked.text5_1");
    this._text5_1.text = LanguageMgr.GetTranslation("baglocked.UpdatePassFrame.Text5");
    this.addToContent(this._text5_1);
    this._text5_2 = ComponentFactory.Instance.creat("baglocked.text5_2");
    this._text5_2.text = LanguageMgr.GetTranslation("baglocked.UpdatePassFrame.Text6");
    this.addToContent(this._text5_2);
    this._text5_3 = ComponentFactory.Instance.creat("baglocked.text5_3");
    this._text5_3.text = LanguageMgr.GetTranslation("baglocked.SetPassFrame1.inputTextInfo2");
    this.addToContent(this._text5_3);
    this._text5_4 = ComponentFactory.Instance.creat("baglocked.text5_4");
    this._text5_4.text = LanguageMgr.GetTranslation("baglocked.SetPassFrame1.inputTextInfo3");
    this.addToContent(this._text5_4);
    this._text5_5 = ComponentFactory.Instance.creat("baglocked.text5_5");
    this.addToContent(this._text5_5);
    this._textInput5_1 = ComponentFactory.Instance.creat("baglocked.textInput5_1");
    this.addToContent(this._textInput5_1);
    this._textInput5_2 = ComponentFactory.Instance.creat("baglocked.textInput5_2");
    this.addToContent(this._textInput5_2);
    this._textInput5_3 = ComponentFactory.Instance.creat("baglocked.textInput5_3");
    this.addToContent(this._textInput5_3);
    this._updateBtn = ComponentFactory.Instance.creat("baglocked.updateBtn");
    this._updateBtn.text = LanguageMgr.GetTranslation("tank.view.bagII.baglocked.modifyBtn");
    this.addToContent(this._updateBtn);
    this._deselectBtn5 = ComponentFactory.Instance.creat("baglocked.deselectBtn5");
    this._deselectBtn5.text = LanguageMgr.GetTranslation("tank.view.DefyAfficheView.cancel");
    this.addToContent(this._deselectBtn5);
    this._textInput5_1.textField.tabIndex = 0;
    this._textInput5_2.textField.tabIndex = 1;
    this._textInput5_3.textField.tabIndex = 2;
    this._updateBtn.enable = false;
    this.addEvent();
  }

  __deselectBtn5Click(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._bagLockedController.closeUpdatePassFrame();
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
    if (this._textInput5_1.textField.length >= 6 && this._textInput5_2.textField.length >= 6 && this._textInput5_3.textField.length >= 6 && PlayerManager.Instance.Self.leftTimes > 0) {
      this._updateBtn.enable = true;
    }
    else {
      this._updateBtn.enable = false;
    }
  }

  __updateBtnClick(param1: MouseEvent): void {
    var _loc2_: string = null;
    SoundManager.instance.play("008");
    if (this._textInput5_2.text == this._textInput5_3.text) {
      if (PlayerManager.Instance.Self.leftTimes <= 0) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.bagII.baglocked.operationTimesOut"));
        this._updateBtn.enable = false;
        return;
      }
      --PlayerManager.Instance.Self.leftTimes;
      _loc2_ = PlayerManager.Instance.Self.leftTimes <= 0 ? "0" : String(PlayerManager.Instance.Self.leftTimes);
      this._text5_5.text = LanguageMgr.GetTranslation("baglocked.DelPassFrame.operationAlertInfo", _loc2_);
      this._bagLockedController.bagLockedInfo.psw = this._textInput5_1.text;
      this._bagLockedController.bagLockedInfo.newPwd = this._textInput5_2.text;
      this._bagLockedController.updatePassFrameController();
      this.refreshBtnsState();
    }
    else {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.bagII.baglocked.diffrent"));
    }
  }

  __updateSuccessHandler(param1: BagEvent): void {
    this._bagLockedController.closeUpdatePassFrame();
  }

  refreshBtnsState(): void {
    if (PlayerManager.Instance.Self.leftTimes <= 0) {
      this._updateBtn.enable = false;
    }
  }

  addEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    this._textInput5_1.textField.addEventListener(Event.CHANGE, $m(this, "__textChange"));
    this._textInput5_1.textField.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onTextEnter"));
    this._textInput5_2.textField.addEventListener(Event.CHANGE, $m(this, "__textChange"));
    this._textInput5_2.textField.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onTextEnter"));
    this._textInput5_3.textField.addEventListener(Event.CHANGE, $m(this, "__textChange"));
    this._textInput5_3.textField.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onTextEnter"));
    this._updateBtn.addEventListener(MouseEvent.CLICK, $m(this, "__updateBtnClick"));
    this._deselectBtn5.addEventListener(MouseEvent.CLICK, $m(this, "__deselectBtn5Click"));
    PlayerManager.Instance.Self.addEventListener(BagEvent.UPDATE_SUCCESS, $m(this, "__updateSuccessHandler"));
  }

  remvoeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    this._textInput5_1.textField.removeEventListener(Event.CHANGE, $m(this, "__textChange"));
    this._textInput5_1.textField.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onTextEnter"));
    this._textInput5_2.textField.removeEventListener(Event.CHANGE, $m(this, "__textChange"));
    this._textInput5_2.textField.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onTextEnter"));
    this._textInput5_3.textField.removeEventListener(Event.CHANGE, $m(this, "__textChange"));
    this._textInput5_3.textField.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onTextEnter"));
    this._updateBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__updateBtnClick"));
    this._deselectBtn5.removeEventListener(MouseEvent.CLICK, $m(this, "__deselectBtn5Click"));
    PlayerManager.Instance.Self.removeEventListener(BagEvent.UPDATE_SUCCESS, $m(this, "__updateSuccessHandler"));
  }

}
$class(UpdatePassFrame, "baglocked.UpdatePassFrame", {
  fields(this: UpdatePassFrame) {
    this._bagLockedController ??= null;
    this._deselectBtn5 ??= null;
    this._text5_1 ??= null;
    this._text5_2 ??= null;
    this._text5_3 ??= null;
    this._text5_4 ??= null;
    this._text5_5 ??= null;
    this._textInput5_1 ??= null;
    this._textInput5_2 ??= null;
    this._textInput5_3 ??= null;
    this._updateBtn ??= null;
  },
  describe: "a:bagLockedController:baglocked::BagLockedController:writeonly",
});
