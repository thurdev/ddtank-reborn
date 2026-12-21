// Gerado de `ddt/view/NameInputDropListTarget.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { IDropListTarget } from "../../com/pickgliss/ui/controls/list/IDropListTarget";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Event } from "@ddt/flash/events/Event";
import { FocusEvent } from "@ddt/flash/events/FocusEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { SoundManager } from "../manager/SoundManager";
import { StringHelper } from "../../road7th/utils/StringHelper";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { TextInput } from "../../com/pickgliss/ui/controls/TextInput";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class NameInputDropListTarget extends Sprite {
  declare _background: Bitmap;
  declare _nameInput: TextInput;
  declare _clearBtn: BaseButton;
  declare _closeBtn: BaseButton;
  declare _lookBtn: Bitmap;
  declare _isListening: boolean;

  static readonly LOOK: number = 1;
  static readonly CLOSE: number = 2;
  static readonly CLOSE_CLICK: string = "closeClick";
  static readonly CLEAR_CLICK: string = "clearClick";
  static readonly LOOK_CLICK: string = "lookClick";

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this._background = ComponentFactory.Instance.creatBitmap("asset.core.nameInputDropListTarget.BG");
    this._nameInput = ComponentFactory.Instance.creatComponentByStylename("NameInputDropListTarget.nameInput");
    this._clearBtn = ComponentFactory.Instance.creatComponentByStylename("NameInputDropListTarget.clear");
    this._closeBtn = ComponentFactory.Instance.creatComponentByStylename("NameInputDropListTarget.close");
    this._lookBtn = ComponentFactory.Instance.creatBitmap("asset.core.nameInputDropListTarget.looK");
    this.addChild(this._background);
    this.addChild(this._nameInput);
    this.addChild(this._clearBtn);
    this.addChild(this._closeBtn);
    this.addChild(this._lookBtn);
    this.switchView(NameInputDropListTarget.LOOK);
  }

  set text(param1: string) {
    this._nameInput.text = param1;
  }

  get text(): string {
    return this._nameInput.text;
  }

  switchView(param1: number): void {
    param1 |= 0;
    switch (param1) {
      case NameInputDropListTarget.LOOK:
        this._lookBtn.visible = true;
        this._closeBtn.visible = false;
        this._clearBtn.visible = false;
        break;
      case NameInputDropListTarget.CLOSE:
        this._lookBtn.visible = false;
        this._closeBtn.visible = true;
        this._clearBtn.visible = true;
    }
  }

  initEvent(): void {
    this._clearBtn.addEventListener(MouseEvent.CLICK, $m(this, "__clearhandler"));
    this._closeBtn.addEventListener(MouseEvent.CLICK, $m(this, "__closeHandler"));
    this._nameInput.addEventListener(Event.CHANGE, $m(this, "__changeDropList"));
    this._nameInput.addEventListener(FocusEvent.FOCUS_IN, $m(this, "_focusHandler"));
  }

  removeEvent(): void {
    this._clearBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__clearhandler"));
    this._closeBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__closeHandler"));
    this._nameInput.removeEventListener(Event.CHANGE, $m(this, "__changeDropList"));
    this._nameInput.removeEventListener(FocusEvent.FOCUS_IN, $m(this, "_focusHandler"));
  }

  setCursor(param1: number): void {
    param1 |= 0;
    this._nameInput.textField.setSelection(param1, param1);
  }

  get caretIndex(): number {
    return this._nameInput.textField.caretIndex;
  }

  setValue(param1: any): void {
    if (param1) {
      this._nameInput.text = param1.NickName;
    }
  }

  getValueLength(): number {
    if (this._nameInput) {
      return this._nameInput.text.length;
    }
    return 0;
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeObject(this._background);
    this._background = null;
    if (this._nameInput) {
      ObjectUtils.disposeObject(this._nameInput);
    }
    this._nameInput = null;
    if (this._clearBtn) {
      ObjectUtils.disposeObject(this._clearBtn);
    }
    this._clearBtn = null;
    if (this._closeBtn) {
      ObjectUtils.disposeObject(this._closeBtn);
    }
    this._closeBtn = null;
    if (this._lookBtn) {
      ObjectUtils.disposeObject(this._lookBtn);
    }
    this._lookBtn = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  __clearhandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.dispatchEvent(new Event(NameInputDropListTarget.CLEAR_CLICK));
  }

  __closeHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._nameInput.text = "";
    this.switchView(NameInputDropListTarget.LOOK);
    this.dispatchEvent(new Event(NameInputDropListTarget.CLOSE_CLICK));
  }

  __changeDropList(param1: Event): void {
    StringHelper.checkTextFieldLength(this._nameInput.textField, 14);
    if (this._nameInput.text == "") {
      this.switchView(NameInputDropListTarget.LOOK);
    }
    else {
      this.switchView(NameInputDropListTarget.CLOSE);
    }
    this.dispatchEvent(new Event(Event.CHANGE));
  }

  _focusHandler(param1: FocusEvent): void {
    this.__changeDropList(null);
  }

}
$class(NameInputDropListTarget, "ddt.view.NameInputDropListTarget", {
  implements: [IDropListTarget, Disposeable],
  fields(this: NameInputDropListTarget) {
    this._background ??= null;
    this._nameInput ??= null;
    this._clearBtn ??= null;
    this._closeBtn ??= null;
    this._lookBtn ??= null;
    this._isListening ??= false;
  },
  describe: "a:text:String:readwrite;a:caretIndex:int:readonly",
});
