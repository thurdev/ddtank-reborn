// Gerado de `ddt/view/chat/ChatFastReplyItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { TextField } from "@ddt/flash/text/TextField";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { TextFormat } from "@ddt/flash/text/TextFormat";
import { ChatEvent } from "./ChatEvent";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { SimpleBitmapButton } from "../../../com/pickgliss/ui/controls/SimpleBitmapButton";

export class ChatFastReplyItem extends Sprite {
  declare _bg: Bitmap;
  declare _contentTxt: TextField;
  declare _itemText: string;
  declare _isCustom: boolean;
  declare _deleteBtn: SimpleBitmapButton;

  constructor(param1: string, param2: boolean = false) {
    super();
    $init(this);
    this._itemText = param1;
    this._isCustom = param2;
    this.init();
    this.initEvent();
  }

  dispose(): void {
    this.removeEvent();
    this._bg = null;
    this._contentTxt = null;
    this._deleteBtn.dispose();
    this._deleteBtn = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get word(): string {
    return this._itemText;
  }

  __mouseOut(param1: MouseEvent): void {
    this._deleteBtn.alpha = 0;
    this._bg.alpha = 0;
  }

  __mouseOver(param1: MouseEvent): void {
    this._deleteBtn.alpha = 1;
    this._bg.alpha = 1;
  }

  init(): void {
    this._bg = ComponentFactory.Instance.creatBitmap("asset.chat.FastReplyItemBg");
    this._deleteBtn = ComponentFactory.Instance.creatComponentByStylename("chat.FastReplyDeleteBtn");
    this._deleteBtn.alpha = 0;
    this._bg.alpha = 0;
    this._contentTxt = new TextField();
    this._contentTxt.text = String(this._itemText);
    this._contentTxt.height = this._bg.height;
    this._contentTxt.width = this._bg.width;
    this._contentTxt.mouseEnabled = false;
    var _loc1_: TextFormat = new TextFormat("Arial", 12, 16777215);
    this._contentTxt.setTextFormat(_loc1_);
    this.addChild(this._bg);
    this.addChild(this._contentTxt);
    if (this._isCustom) {
      this.addChild(this._deleteBtn);
      this._contentTxt.width = this._bg.width - this._deleteBtn.width - 5;
    }
  }

  get deleteBtn(): SimpleBitmapButton {
    return this._deleteBtn;
  }

  initEvent(): void {
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__mouseOver"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__mouseOut"));
    this._deleteBtn.addEventListener(MouseEvent.CLICK, $m(this, "__delete"));
  }

  removeEvent(): void {
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__mouseOver"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__mouseOut"));
    this._deleteBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__delete"));
  }

  __delete(param1: MouseEvent): void {
    this.dispatchEvent(new ChatEvent(ChatEvent.DELETE, this));
  }

}
$class(ChatFastReplyItem, "ddt.view.chat.ChatFastReplyItem", {
  fields(this: ChatFastReplyItem) {
    this._bg ??= null;
    this._contentTxt ??= null;
    this._itemText ??= null;
    this._isCustom ??= false;
    this._deleteBtn ??= null;
  },
  describe: "a:word:String:readonly;a:deleteBtn:com.pickgliss.ui.controls::SimpleBitmapButton:readonly",
});
