// Gerado de `ddt/view/chat/chatBall/ChatBallPlayer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, int } from "@ddt/flash/as3";
import { ChatBallBase } from "./ChatBallBase";
import { ChatBallTextAreaBuff } from "./ChatBallTextAreaBuff";
import { ChatBallTextAreaPlayer } from "./ChatBallTextAreaPlayer";
import { Timer } from "@ddt/flash/utils/Timer";
import { Point } from "@ddt/flash/geom/Point";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { ChatBallBackground } from "./ChatBallBackground";
import type { ChatBallTextAreaBase } from "./ChatBallTextAreaBase";

export class ChatBallPlayer extends ChatBallBase {
  declare _currentPaopaoType: number;
  declare _field2: ChatBallTextAreaBuff;

  constructor() {
    super();
    this.init();
  }

  init(): void {
    this._field = new ChatBallTextAreaPlayer();
    this._field2 = new ChatBallTextAreaBuff();
  }

  get field(): ChatBallTextAreaBase {
    if (this._currentPaopaoType != 9) {
      return this._field;
    }
    return this._field2;
  }

  setText(param1: string, param2: number = 0): void {
    param2 |= 0;
    this.clear();
    if (param2 == 9) {
      this._popupTimer = new Timer(2700, 1);
    }
    else {
      this._popupTimer = new Timer(4000, 1);
    }
    if (this._currentPaopaoType != param2 || this.paopaoMC == null) {
      this._currentPaopaoType = param2;
      this.newPaopao();
    }
    var _loc3_: number = int(this.globalToLocal(new Point(500, 10)).x);
    this.field.x = _loc3_ < 0 ? Number(Number(0)) : Number(Number(_loc3_));
    this.field.text = param1;
    this.fitSize(this.field);
    this.show();
  }

  show(): void {
    super.show();
    this.beginPopDelay();
  }

  hide(): void {
    super.hide();
    if (this.field && this.field.parent) {
      this.field.parent.removeChild(this.field);
    }
  }

  set width(param1: number) {
    param1 = +param1;
    super.width = param1;
  }

  newPaopao(): void {
    if (this.paopao) {
      this.removeChild(this.paopao);
    }
    if (this._currentPaopaoType != 9) {
      this.paopaoMC = ComponentFactory.Instance.creat("ChatBall1600" + String(this._currentPaopaoType));
    }
    else {
      this.paopaoMC = ComponentFactory.Instance.creat("SpecificBall001");
    }
    this._chatballBackground = new ChatBallBackground(this.paopaoMC);
    this.addChild(this.paopao);
  }

  dispose(): void {
    this._field2.dispose();
    super.dispose();
  }

  get width(): any { return super.width; }
}
$class(ChatBallPlayer, "ddt.view.chat.chatBall.ChatBallPlayer", {
  fields(this: ChatBallPlayer) {
    this._currentPaopaoType = 0;
    this._field2 ??= null;
  },
  describe: "a:width:Number:writeonly",
});
