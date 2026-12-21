// Gerado de `road7th/game/left/LeftPlayerCartoonView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, $pre } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { LivingView } from "./LivingView";
import { GameEvent } from "../../events/GameEvent";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { GameInfo } from "../model/GameInfo";

export class LeftPlayerCartoonView extends Sprite {
  declare _game: GameInfo;
  declare _current: LivingView;

  static readonly CartoonWidth: number = 130;
  static readonly CartoonHeight: number = 160;

  constructor(game: GameInfo) {
    var $pre__game: GameInfo = null;
    $pre__game = game;
    super(...$pre(new.target, { "_game": $pre__game }, []) as []);
    $init(this);
    this.addEvent();
  }

  addEvent(): void {
    this._game.addEventListener(GameEvent.CurrentChanged, $m(this, "__currentChanged"));
  }

  removeEvent(): void {
    this._game.removeEventListener(GameEvent.CurrentChanged, $m(this, "__currentChanged"));
  }

  __currentChanged(event: GameEvent): void {
    if (Boolean(this._current)) {
      this._current.leaving();
    }
    this._current = new LivingView(this._game.currentLiving);
    this.addChild(this._current);
    this._current.enter();
  }

  dispose(): void {
    this.removeEvent();
    this._game = null;
    ObjectUtils.disposeObject(this._current);
    this._current = null;
    if (Boolean(this.parent)) {
      this.parent.removeChild(this);
    }
  }

}
$class(LeftPlayerCartoonView, "road7th.game.left.LeftPlayerCartoonView", {
  implements: [Disposeable],
  fields(this: LeftPlayerCartoonView) {
    this._game ??= null;
    this._current ??= null;
  },
});
