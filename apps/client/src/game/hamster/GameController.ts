// Gerado de `hamster/GameController.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { GameEvent } from "./events/GameEvent";

export class GameController extends EventDispatcher {
  declare _lastPopupIndex: number;
  declare _score: number;

  static readonly BOGU_LIMIT: number = 8;
  static POPUP_INDEX: any[] = [0, 1, 2, 3, 4, 5, 6, 7];

  constructor() {
    super();
    $init(this);
  }

  getPopupIndex(): number {
    var rand: number = int(Math.random() * GameController.POPUP_INDEX.length - 1);
    var popupIdx: number = int(GameController.POPUP_INDEX[rand]);
    GameController.POPUP_INDEX.splice(rand, 1);
    GameController.POPUP_INDEX.push(popupIdx);
    return popupIdx;
  }

  startPlay(): void {
    this._score = 0;
    this.dispatchEvent(new GameEvent(GameEvent.GAME_PLAY));
  }

  get score(): number {
    return this._score;
  }

  attackAddScore(): void {
    ++this._score;
    this.dispatchEvent(new GameEvent(GameEvent.HIT_ADDSCORE, this._score));
    if (this._score > 2 && this._score % 8 == 1) {
      this.dispatchEvent(new GameEvent(GameEvent.QUICKEN, this._score % 10));
    }
  }

}
$class(GameController, "hamster.GameController", {
  fields(this: GameController) {
    this._lastPopupIndex ??= 0;
    this._score ??= 0;
  },
  describe: "a:score:int:readonly",
});
