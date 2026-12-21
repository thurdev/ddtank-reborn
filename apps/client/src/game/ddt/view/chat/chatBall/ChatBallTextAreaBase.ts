// Gerado de `ddt/view/chat/chatBall/ChatBallTextAreaBase.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { TextField } from "@ddt/flash/text/TextField";
import type { TextFormat } from "@ddt/flash/text/TextFormat";

export class ChatBallTextAreaBase extends MovieClip {
  declare _text: string;
  declare tf: TextField;

  constructor() {
    super();
    $init(this);
    this.tf = new TextField();
    this.tf.multiline = true;
    this.tf.mouseEnabled = false;
    this.tf.wordWrap = true;
    this.initView();
  }

  initView(): void {
    this.addChild(this.tf);
  }

  set text(param1: string) {
    this.clear();
    this._text = param1;
    this.tf.text = this._text;
  }

  set format(param1: TextFormat) {
    this.tf.defaultTextFormat = param1;
  }

  clear(): void {
    this._text = "";
    this.tf.text = "";
  }

  drawEdge(): void {
    this.graphics.clear();
    this.graphics.moveTo(this.tf.x, this.tf.y);
    this.graphics.lineStyle(1, 16763921);
    this.graphics.lineTo(this.tf.x + this.tf.width, this.tf.y);
    this.graphics.lineTo(this.tf.x + this.tf.width, this.tf.y + this.tf.height);
    this.graphics.lineTo(this.tf.x, this.tf.y + this.tf.height);
    this.graphics.lineTo(this.tf.x, this.tf.y);
  }

  dispose(): void {
    this.tf = null;
  }

}
$class(ChatBallTextAreaBase, "ddt.view.chat.chatBall.ChatBallTextAreaBase", {
  fields(this: ChatBallTextAreaBase) {
    this._text ??= null;
    this.tf ??= null;
  },
  describe: "a:text:String:writeonly;a:format:flash.text::TextFormat:writeonly",
});
