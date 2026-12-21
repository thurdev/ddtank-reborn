// Gerado de `im/AutoReplyInput.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { TextFieldType } from "@ddt/flash/text/TextFieldType";
import { TextFieldAutoSize } from "@ddt/flash/text/TextFieldAutoSize";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { FocusEvent } from "@ddt/flash/events/FocusEvent";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { PlayerPropertyEvent } from "../ddt/events/PlayerPropertyEvent";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { StageReferance } from "../com/pickgliss/toplevel/StageReferance";
import { setTimeout } from "@ddt/flash/utils/functions";
import { TextField } from "@ddt/flash/text/TextField";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class AutoReplyInput extends Sprite {
  declare WIDTH: number;
  declare _input: FilterFrameText;
  declare _overBg: Bitmap;

  constructor() {
    super();
    $init(this);
    this._input = ComponentFactory.Instance.creatComponentByStylename("IM.stateItem.AutoReplyInputTxt");
    this.addChild(this._input);
    this._input.text = PlayerManager.Instance.Self.playerState.AutoReply;
    this._input.type = TextFieldType.INPUT;
    this._input.autoSize = TextFieldAutoSize.NONE;
    this._input.width = 160;
    this._input.height = 20;
    this._input.maxChars = 20;
    this._overBg = ComponentFactory.Instance.creatBitmap("asset.IM.replyInputBgAsset");
    this.addChild(this._overBg);
    this._overBg.visible = false;
    this.initEvents();
  }

  initEvents(): void {
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overHandler"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__outHandler"));
    this._input.addEventListener(FocusEvent.FOCUS_IN, $m(this, "__focusIn"));
    this._input.addEventListener(FocusEvent.FOCUS_OUT, $m(this, "__focusOut"));
    this._input.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onKeyDown"));
    PlayerManager.Instance.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__onChange"));
  }

  removeEvents(): void {
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overHandler"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__outHandler"));
    this._input.removeEventListener(FocusEvent.FOCUS_IN, $m(this, "__focusIn"));
    this._input.removeEventListener(FocusEvent.FOCUS_OUT, $m(this, "__focusOut"));
    this._input.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onKeyDown"));
    PlayerManager.Instance.Self.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__onChange"));
  }

  __onKeyDown(param1: KeyboardEvent): void {
    param1.stopImmediatePropagation();
    param1.stopPropagation();
    if (param1.keyCode == Keyboard.ENTER) {
      PlayerManager.Instance.Self.playerState.AutoReply = this._input.text;
      this._input.text = this.getShortStr(PlayerManager.Instance.Self.playerState.AutoReply);
      StageReferance.stage.focus = null;
    }
  }

  __focusOut(param1: FocusEvent): void {
    this._input.background = false;
    this._input.text = this.getShortStr(PlayerManager.Instance.Self.playerState.AutoReply);
    this._input.scrollH = 0;
  }

  __onChange(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get("State")) {
      this._input.text = this.getShortStr(PlayerManager.Instance.Self.playerState.AutoReply);
    }
  }

  __focusIn(param1: FocusEvent): void {
    this._overBg.visible = false;
    this._input.background = true;
    this._input.text = PlayerManager.Instance.Self.playerState.AutoReply;
    setTimeout($m(this._input, "setSelection"), 30, 0, this._input.text.length);
  }

  __outHandler(param1: MouseEvent): void {
    this._overBg.visible = false;
  }

  getShortStr(param1: string): string {
    var _loc2_: TextField = new TextField();
    _loc2_.wordWrap = true;
    _loc2_.autoSize = TextFieldAutoSize.LEFT;
    _loc2_.width = this._input.width;
    _loc2_.text = param1;
    if (_loc2_.textWidth > this._input.width - 15) {
      param1 = _loc2_.getLineText(0);
      param1 = param1.substr(0, param1.length - 3) + "...";
    }
    return param1;
  }

  __overHandler(param1: MouseEvent): void {
    if (this._input.background == false) {
      this._overBg.visible = true;
    }
  }

  dispose(): void {
    this.removeEvents();
    ObjectUtils.disposeObject(this._overBg);
    this._overBg = null;
    ObjectUtils.disposeObject(this._input);
    this._input = null;
  }

}
$class(AutoReplyInput, "im.AutoReplyInput", {
  implements: [Disposeable],
  fields(this: AutoReplyInput) {
    this.WIDTH = 150;
    this._input ??= null;
    this._overBg ??= null;
  },
});
