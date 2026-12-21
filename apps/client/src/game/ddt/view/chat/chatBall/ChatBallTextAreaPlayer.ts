// Gerado de `ddt/view/chat/chatBall/ChatBallTextAreaPlayer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, int } from "@ddt/flash/as3";
import { ChatBallTextAreaBase } from "./ChatBallTextAreaBase";
import { TextField } from "@ddt/flash/text/TextField";
import { GlowFilter } from "@ddt/flash/filters/GlowFilter";
import { TextFieldAutoSize } from "@ddt/flash/text/TextFieldAutoSize";
import { TextFormatAlign } from "@ddt/flash/text/TextFormatAlign";
import type { TextFormat } from "@ddt/flash/text/TextFormat";

export class ChatBallTextAreaPlayer extends ChatBallTextAreaBase {
  declare _SMALL_W: number;
  declare _MIDDLE_W: number;
  declare _BIG_H: number;
  declare _BIG_W: number;
  declare hiddenTF: TextField;
  declare _textWidth: number;
  declare _indexOfEnd: number;

  constructor() {
    super();
  }

  initView(): void {
    this.tf.filters = [new GlowFilter(16777215, 1, 2, 2, 10)];
    this.tf.autoSize = TextFieldAutoSize.LEFT;
    this.tf.multiline = true;
    this.tf.wordWrap = true;
    this.addChild(this.tf);
    this.tf.x = 0;
    this.tf.y = 0;
  }

  set text(param1: string) {
    this.tf.htmlText = param1;
    param1 = this.tf.text;
    this.chooseSize(param1);
    this.tf.text = param1;
    this.tf.width = this._textWidth;
    if (this.tf.height >= this._BIG_H) {
      this.tf.height = this._BIG_H;
    }
    this._indexOfEnd = 0;
    if (this.tf.numLines > 4) {
      this._indexOfEnd = this.tf.getLineOffset(4) - 3;
      param1 = param1.substring(0, this._indexOfEnd) + "...";
    }
    this.tf.text = param1;
  }

  chooseSize(param1: string): void {
    this._indexOfEnd = -1;
    var _loc2_: TextFormat = this.tf.defaultTextFormat;
    this.hiddenTF = new TextField();
    this.setTextField(this.hiddenTF);
    _loc2_.letterSpacing = 1;
    this.hiddenTF.defaultTextFormat = _loc2_;
    _loc2_.align = TextFormatAlign.CENTER;
    this.tf.defaultTextFormat = _loc2_;
    this.hiddenTF.text = param1;
    var _loc3_: number = int(this.hiddenTF.textWidth);
    if (_loc3_ < this._SMALL_W) {
      this._textWidth = this._SMALL_W;
      return;
    }
    if (_loc3_ < this._SMALL_W * 2 + 10) {
      this._textWidth = this._MIDDLE_W;
      return;
    }
    this._textWidth = this._BIG_W;
  }

  get width(): number {
    return this.tf.width;
  }

  get height(): number {
    return this.tf.height;
  }

  setTextField(param1: TextField): void {
    param1.autoSize = TextFieldAutoSize.LEFT;
  }

  dispose(): void {
    this.hiddenTF = null;
  }

  set width(value: any) { super.width = value; }
  set height(value: any) { super.height = value; }
}
$class(ChatBallTextAreaPlayer, "ddt.view.chat.chatBall.ChatBallTextAreaPlayer", {
  fields(this: ChatBallTextAreaPlayer) {
    this._SMALL_W = 80;
    this._MIDDLE_W = 100;
    this._BIG_H = 70;
    this._BIG_W = 120;
    this.hiddenTF ??= null;
    this._textWidth ??= 0;
    this._indexOfEnd ??= 0;
  },
  describe: "a:text:String:writeonly;a:width:Number:readonly;a:height:Number:readonly",
});
