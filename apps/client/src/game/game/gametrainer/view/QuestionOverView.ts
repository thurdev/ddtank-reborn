// Gerado de `game/gametrainer/view/QuestionOverView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { Frame } from "../../../com/pickgliss/ui/controls/Frame";
import { TrainerEvent } from "../TrainerEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { KeyboardManager } from "../../../org/aswing/KeyboardManager";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import type { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";

export class QuestionOverView extends Frame {
  constructor() {
    super();
    this.initView();
  }

  initView(): void {
    this.moveEnable = false;
    this.dispatchEvent(new TrainerEvent(TrainerEvent.CLOSE_FRAME));
  }

  set gotoAndStopTip(param1: number) {
    param1 |= 0;
  }

  __okFunction(): void {
    SoundManager.instance.play("008");
    this.dispatchEvent(new TrainerEvent(TrainerEvent.CLOSE_FRAME));
  }

  __onKeyDownd(param1: KeyboardEvent): void {
    KeyboardManager.getInstance().reset();
    if (param1.keyCode != Keyboard.ESCAPE) {
      return;
    }
    param1.stopImmediatePropagation();
    this.dispatchEvent(new TrainerEvent(TrainerEvent.CLOSE_FRAME));
  }

  dispose(): void {
    super.dispose();
  }

}
$class(QuestionOverView, "game.gametrainer.view.QuestionOverView", {
  describe: "a:gotoAndStopTip:int:writeonly",
});
