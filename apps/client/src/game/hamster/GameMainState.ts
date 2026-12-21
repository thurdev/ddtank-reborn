// Gerado de `hamster/GameMainState.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { MapView } from "./view/MapView";
import { GameController } from "./GameController";
import { Event } from "@ddt/flash/events/Event";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";

export class GameMainState extends Sprite {
  declare _map: MapView;
  declare _gameCtrl: GameController;

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  initView(): void {
    this._gameCtrl = new GameController();
    this._map = new MapView(this._gameCtrl);
    this.addChildAt(this._map, 0);
    this._map.addEventListener(Event.CLOSE, $m(this, "__close"));
  }

  __close(evt: Event): void {
    this.dispose();
  }

  dispose(): void {
    if (Boolean(this._map)) {
      ObjectUtils.disposeObject(this._map);
    }
    this._map = null;
    if (Boolean(this.parent)) {
      this.parent.removeChild(this);
    }
  }

}
$class(GameMainState, "hamster.GameMainState", {
  implements: [Disposeable],
  fields(this: GameMainState) {
    this._map ??= null;
    this._gameCtrl ??= null;
  },
});
