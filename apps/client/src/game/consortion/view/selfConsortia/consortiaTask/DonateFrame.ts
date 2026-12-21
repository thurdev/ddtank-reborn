// Gerado de `consortion/view/selfConsortia/consortiaTask/DonateFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, int } from "@ddt/flash/as3";
import { Frame } from "../../../../com/pickgliss/ui/controls/Frame";
import { LanguageMgr } from "../../../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { FrameEvent } from "../../../../com/pickgliss/events/FrameEvent";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { SoundManager } from "../../../../ddt/manager/SoundManager";
import { PlayerManager } from "../../../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../../../baglocked/BaglockedManager";
import { SocketManager } from "../../../../ddt/manager/SocketManager";
import { EquipType } from "../../../../ddt/data/EquipType";
import { MessageTipManager } from "../../../../ddt/manager/MessageTipManager";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { LayerManager } from "../../../../com/pickgliss/ui/LayerManager";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../../../com/pickgliss/ui/text/FilterFrameText";
import type { TextInput } from "../../../../com/pickgliss/ui/controls/TextInput";
import type { TextButton } from "../../../../com/pickgliss/ui/controls/TextButton";

export class DonateFrame extends Frame {
  declare _bg: Bitmap;
  declare _ownMoney: FilterFrameText;
  declare _taxMedal: TextInput;
  declare _confirm: TextButton;
  declare _cancel: TextButton;
  declare _targetValue: number;

  constructor() {
    super();
    this.initView();
    this.initEvents();
  }

  initView(): void {
    this.escEnable = true;
    this.enterEnable = true;
    this.disposeChildren = true;
    this.titleText = LanguageMgr.GetTranslation("consortia.donateMEDAL");
    this._bg = ComponentFactory.Instance.creatBitmap("asset.core.MyConsortiaTax.DonateBG");
    this._ownMoney = ComponentFactory.Instance.creatComponentByStylename("core.MyConsortiaTax.totalMEDALTxt");
    this._taxMedal = ComponentFactory.Instance.creatComponentByStylename("core.MyConsortiaMEDAL.input");
    this._confirm = ComponentFactory.Instance.creatComponentByStylename("core.MyConsortiaTax.okBtn");
    this._cancel = ComponentFactory.Instance.creatComponentByStylename("core.MyConsortiaTax.cancelBtn");
    this.addToContent(this._bg);
    this.addToContent(this._ownMoney);
    this.addToContent(this._taxMedal);
    this.addToContent(this._confirm);
    this.addToContent(this._cancel);
    this._taxMedal.textField.restrict = "0-9";
    this._taxMedal.textField.maxChars = 8;
    this._confirm.text = LanguageMgr.GetTranslation("ok");
    this._cancel.text = LanguageMgr.GetTranslation("cancel");
    this._confirm.enable = false;
  }

  initEvents(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__response"));
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStageHandler"));
    this._confirm.addEventListener(MouseEvent.CLICK, $m(this, "__confirmHanlder"));
    this._cancel.addEventListener(MouseEvent.CLICK, $m(this, "__cancelHandler"));
    this._taxMedal.addEventListener(Event.CHANGE, $m(this, "__taxChangeHandler"));
    this._taxMedal.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__enterHanlder"));
  }

  removeEvents(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__response"));
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStageHandler"));
    this._confirm.removeEventListener(MouseEvent.CLICK, $m(this, "__confirmHanlder"));
    this._cancel.removeEventListener(MouseEvent.CLICK, $m(this, "__cancelHandler"));
    this._taxMedal.removeEventListener(Event.CHANGE, $m(this, "__taxChangeHandler"));
    this._taxMedal.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__enterHanlder"));
  }

  __response(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    if (param1.responseCode == FrameEvent.ESC_CLICK || param1.responseCode == FrameEvent.CLOSE_CLICK) {
      this.dispose();
    }
  }

  __addToStageHandler(param1: Event): void {
    this._taxMedal.setFocus();
    this._ownMoney.text = PlayerManager.Instance.Self.medal.toString();
    this._taxMedal.text = "";
  }

  __confirmHanlder(param1: MouseEvent): void {
    var _loc2_: number = 0;
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    if (this._taxMedal != null) {
      _loc2_ = int(this._taxMedal.text);
      SocketManager.Instance.out.sendDonate(EquipType.MEDAL, _loc2_);
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("consortia.task.donateOK"));
      this.dispose();
    }
  }

  __cancelHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.dispose();
  }

  __taxChangeHandler(param1: Event): void {
    if (this._taxMedal.text == "") {
      this._confirm.enable = false;
      return;
    }
    if (this._taxMedal.text == String(0)) {
      this._taxMedal.text = "";
      return;
    }
    this._confirm.enable = true;
    var _loc2_: number = int(this._taxMedal.text);
    if (_loc2_ >= PlayerManager.Instance.Self.medal || _loc2_ >= this._targetValue) {
      this._taxMedal.text = PlayerManager.Instance.Self.medal <= this._targetValue ? PlayerManager.Instance.Self.medal.toString() : this._targetValue.toString();
    }
  }

  __enterHanlder(param1: KeyboardEvent): void {
    param1.stopImmediatePropagation();
    if (param1.keyCode == Keyboard.ENTER) {
      if (this._taxMedal.text == "") {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("consortia.task.plaese"));
      }
      else {
        this.__confirmHanlder(null);
      }
    }
    if (param1.keyCode == Keyboard.ESCAPE) {
      SoundManager.instance.play("008");
      this.dispose();
    }
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  set targetValue(param1: number) {
    param1 |= 0;
    this._targetValue = param1;
  }

  dispose(): void {
    this.removeEvents();
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._ownMoney) {
      ObjectUtils.disposeObject(this._ownMoney);
    }
    this._ownMoney = null;
    if (this._taxMedal) {
      ObjectUtils.disposeObject(this._taxMedal);
    }
    this._taxMedal = null;
    if (this._confirm) {
      ObjectUtils.disposeObject(this._confirm);
    }
    this._confirm = null;
    if (this._cancel) {
      ObjectUtils.disposeObject(this._cancel);
    }
    this._cancel = null;
    super.dispose();
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(DonateFrame, "consortion.view.selfConsortia.consortiaTask.DonateFrame", {
  fields(this: DonateFrame) {
    this._bg ??= null;
    this._ownMoney ??= null;
    this._taxMedal ??= null;
    this._confirm ??= null;
    this._cancel ??= null;
    this._targetValue ??= 0;
  },
  describe: "a:targetValue:int:writeonly",
});
