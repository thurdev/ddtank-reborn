// Gerado de `road7th/game/view/prompt/NotEnoghMana.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ClassUtils } from "../../../utils/ClassUtils";
import { setTimeout } from "@ddt/flash/utils/functions";
import { Event } from "@ddt/flash/events/Event";
import type { MovieClip } from "@ddt/flash/display/MovieClip";

export class NotEnoghMana extends Sprite {
  declare _bg: MovieClip;

  constructor() {
    super();
    $init(this);
    this._bg = ClassUtils.CreatInstance("asset.trainer.txtPowerStrip");
    this.addChild(this._bg);
    setTimeout($m(this, "func"), 5000);
  }

  func(): void {
    this.dispatchEvent(new Event(Event.COMPLETE));
  }

  dispose(): void {
    if (Boolean(this._bg.parent)) {
      this._bg.parent.removeChild(this._bg);
    }
    this._bg = null;
  }

}
$class(NotEnoghMana, "road7th.game.view.prompt.NotEnoghMana", {
  fields(this: NotEnoghMana) {
    this._bg ??= null;
  },
});
