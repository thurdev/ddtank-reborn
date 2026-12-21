// Gerado de `com/pickgliss/toplevel/StageReferance.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";
import type { Stage } from "@ddt/flash/display/Stage";

export class StageReferance {
  static stageHeight: number = 0;
  static stageWidth: number = 0;
  static _stage: Stage = null;

  constructor() {
    $init(this);
  }

  static setup(param1: Stage): void {
    if (StageReferance._stage != null) {
      return;
    }
    StageReferance._stage = param1;
    StageReferance._stage.addEventListener(Event.EXIT_FRAME, $m(StageReferance, "__onNextFrame"));
    StageReferance._stage.addEventListener(Event.RESIZE, $m(StageReferance, "__onResize"));
    StageReferance._stage.stageFocusRect = false;
  }

  static __onNextFrame(param1: Event): void {
    if (StageReferance._stage.stageWidth > 0) {
      StageReferance._stage.removeEventListener(Event.EXIT_FRAME, $m(StageReferance, "__onNextFrame"));
      StageReferance.stageWidth = StageReferance._stage.stageWidth;
      StageReferance.stageHeight = StageReferance._stage.stageHeight;
    }
  }

  static __onResize(param1: Event): void {
    StageReferance.stageWidth = StageReferance._stage.stageWidth;
    StageReferance.stageHeight = StageReferance._stage.stageHeight;
  }

  static get stage(): Stage {
    return StageReferance._stage;
  }

}
$class(StageReferance, "com.pickgliss.toplevel.StageReferance");
