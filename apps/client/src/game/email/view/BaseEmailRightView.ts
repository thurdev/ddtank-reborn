// Gerado de `email/view/BaseEmailRightView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { TextField } from "@ddt/flash/text/TextField";
import { TextFormat } from "@ddt/flash/text/TextFormat";
import { SoundManager } from "../../ddt/manager/SoundManager";

export class BaseEmailRightView extends Frame {
  declare _sender: TextField;
  declare _topic: TextField;
  declare _ta: TextField;

  constructor() {
    super();
    this.initView();
    this.addEvent();
  }

  initView(): void {
    this._sender = new TextField();
    this._sender.maxChars = 36;
    this._sender.defaultTextFormat = new TextFormat("Arial", 12, 0);
    this._topic = new TextField();
    this._topic.maxChars = 22;
    this._topic.defaultTextFormat = new TextFormat("Arial", 12, 0);
    this._ta = new TextField();
  }

  addEvent(): void {
  }

  removeEvent(): void {
  }

  btnSound(): void {
    SoundManager.instance.play("043");
  }

  dispose(): void {
    this.removeEvent();
    if (this._sender.parent) {
      this._sender.parent.removeChild(this._sender);
    }
    this._sender = null;
    if (this._topic.parent) {
      this._topic.parent.removeChild(this._topic);
    }
    this._topic = null;
    if (this._ta.parent) {
      this._ta.parent.removeChild(this._ta);
    }
    this._ta = null;
  }

}
$class(BaseEmailRightView, "email.view.BaseEmailRightView", {
  fields(this: BaseEmailRightView) {
    this._sender ??= null;
    this._topic ??= null;
    this._ta ??= null;
  },
});
