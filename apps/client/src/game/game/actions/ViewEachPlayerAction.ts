// Gerado de `game/actions/ViewEachPlayerAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, int } from "@ddt/flash/as3";
import { BaseAction } from "./BaseAction";
import { GameManager } from "../GameManager";
import type { MapView } from "../view/map/MapView";

export class ViewEachPlayerAction extends BaseAction {
  declare _map: MapView;
  declare _players: any[];
  declare _interval: number;
  declare _index: number;
  declare _count: number;

  constructor(param1: MapView, param2: any[], param3: number = 1500) {
    param3 = +param3;
    super();
    this._players = param2.sortOn("x", Array.NUMERIC);
    this._map = param1;
    this._interval = param3 / 40;
    this._index = 0;
    this._count = 0;
  }

  execute(): void {
    if (GameManager.Instance.Current == null) {
      return;
    }
    if (this._count <= 0) {
      if (this._index < this._players.length) {
        this._map.setCenter(this._players[this._index].x, this._players[this._index].y - 150, true);
        this._count = int(this._interval);
        ++this._index;
      }
      else {
        this._isFinished = true;
      }
    }
    --this._count;
  }

}
$class(ViewEachPlayerAction, "game.actions.ViewEachPlayerAction", {
  fields(this: ViewEachPlayerAction) {
    this._map ??= null;
    this._players ??= null;
    this._interval ??= NaN;
    this._index ??= 0;
    this._count ??= 0;
  },
});
