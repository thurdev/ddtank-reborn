// Gerado de `ddt/view/chat/chatBall/ChatBallTextAreaBuff.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { ChatBallTextAreaBase } from "./ChatBallTextAreaBase";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { TextFieldAutoSize } from "@ddt/flash/text/TextFieldAutoSize";
import type { MovieClip } from "@ddt/flash/display/MovieClip";

export class ChatBallTextAreaBuff extends ChatBallTextAreaBase {
  declare _movie: MovieClip;

  constructor() {
    super();
  }

  initView(): void {
    this._movie = ComponentFactory.Instance.creat("tank.view.ChatTextfieldAsset");
    this.tf = null;
    this.tf = this._movie["tf"];
    this.tf.wordWrap = false;
    this.tf.autoSize = TextFieldAutoSize.LEFT;
    this.tf.multiline = false;
    this.tf.x = 0;
    this.tf.y = 0;
    this.addChild(this.tf);
  }

  set text(param1: string) {
    this.clear();
    this._text = param1;
    this.tf.text = this._text;
    this.tf.width = this.tf.textWidth;
    this.tf.height = this.tf.textHeight;
  }

  dispose(): void {
    this._movie = null;
    super.dispose();
  }

}
$class(ChatBallTextAreaBuff, "ddt.view.chat.chatBall.ChatBallTextAreaBuff", {
  fields(this: ChatBallTextAreaBuff) {
    this._movie ??= null;
  },
  describe: "a:text:String:writeonly",
});
