// Gerado de `ddt/view/chat/chatBall/ChatBallTextAreaNPC.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { ChatBallTextAreaBase } from "./ChatBallTextAreaBase";
import { StringHelper } from "../../../../road7th/utils/StringHelper";
import { TextFieldAutoSize } from "@ddt/flash/text/TextFieldAutoSize";
import { StyleSheet } from "@ddt/flash/text/StyleSheet";

export class ChatBallTextAreaNPC extends ChatBallTextAreaBase {
  declare _plainString: string;
  declare maxTxtWidth: number;

  constructor() {
    super();
  }

  initView(): void {
    super.initView();
  }

  set text(param1: string) {
    this.clear();
    this._text = param1;
    this._text = "<p>" + this._text + "</p>";
    this._plainString = StringHelper.rePlaceHtmlTextField(this._text);
    this.setFormat();
    this.tf.autoSize = TextFieldAutoSize.LEFT;
    this.tf.width = this.maxTxtWidth;
    this.tf.htmlText = this._text;
    this.fitScale();
  }

  setFormat(): void {
    var _loc1_: StyleSheet = new StyleSheet();
    _loc1_.parseCSS("p{font-size:12px;text-align:center;font-weight:normal;}" + ".red{color:#FF0000}" + ".blue{color:#0000FF}" + ".green{color:#00FF00}");
    this.tf.styleSheet = _loc1_;
  }

  fitScale(): void {
    var _loc4_: number = 0;
    var _loc1_: number = 0;
    var _loc2_: number = this.tf.numLines;
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_) {
      _loc4_ = this.tf.getLineLength(_loc3_);
      if (_loc1_ < _loc4_) {
        _loc1_ = _loc4_;
      }
      _loc3_++;
    }
    if (_loc1_ < 8) {
      this.tf.width = _loc1_ * 17;
    }
    else {
      this.tf.width = this.maxTxtWidth;
    }
  }

}
$class(ChatBallTextAreaNPC, "ddt.view.chat.chatBall.ChatBallTextAreaNPC", {
  fields(this: ChatBallTextAreaNPC) {
    this._plainString ??= null;
    this.maxTxtWidth = 140;
  },
  describe: "a:text:String:writeonly",
});
