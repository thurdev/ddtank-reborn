// Gerado de `ddt/view/chat/chatBall/ChatBallBoss.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m, int } from "@ddt/flash/as3";
import { ChatBallBase } from "./ChatBallBase";
import { ChatBallTextAreaBoss } from "./ChatBallTextAreaBoss";
import { Event } from "@ddt/flash/events/Event";
import { Point } from "@ddt/flash/geom/Point";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { ChatBallBackground } from "./ChatBallBackground";

export class ChatBallBoss extends ChatBallBase {
  constructor() {
    super();
    this.POP_DELAY = 2000;
    this.init();
  }

  init(): void {
    this._field = new ChatBallTextAreaBoss();
    this._field.addEventListener(Event.COMPLETE, $m(this, "__onTextDisplayCompleted"));
  }

  setText(param1: string, param2: number = 0): void {
    param2 |= 0;
    this.clear();
    if (this.paopaoMC == null) {
      this.newPaopao();
    }
    if (param2 == 1) {
      ($as(this._field, ChatBallTextAreaBoss)).animation = false;
    }
    else {
      ($as(this._field, ChatBallTextAreaBoss)).animation = true;
    }
    var _loc3_: number = int(this.globalToLocal(new Point(500, 10)).x);
    this._field.x = _loc3_ < 0 ? Number(Number(0)) : Number(Number(_loc3_));
    this._field.text = param1;
    this.fitSize(this._field);
    this.show();
  }

  show(): void {
    super.show();
  }

  newPaopao(): void {
    this.paopaoMC = ComponentFactory.Instance.creat("ChatBall16000");
    this._chatballBackground = new ChatBallBackground(this.paopaoMC);
    this.addChild(this.paopao);
  }

  __onTextDisplayCompleted(param1: Event): void {
    this.beginPopDelay();
  }

  dispose(): void {
    super.dispose();
  }

}
$class(ChatBallBoss, "ddt.view.chat.chatBall.ChatBallBoss");
