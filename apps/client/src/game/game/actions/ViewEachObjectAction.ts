// Gerado de `game/actions/ViewEachObjectAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, int } from "@ddt/flash/as3";
import { BaseAction } from "./BaseAction";
import type { MapView } from "../view/map/MapView";

export class ViewEachObjectAction extends BaseAction {
  declare _map: MapView;
  declare _objects: any[];
  declare _interval: number;
  declare _index: number;
  declare _count: number;
  declare _type: number;

  constructor(param1: MapView, param2: any[], param3: number = 0, param4: number = 1500) {
    param3 |= 0; param4 = +param4;
    super();
    this._objects = param2;
    this._map = param1;
    this._interval = param4 / 40;
    this._index = 0;
    this._count = 0;
    this._type = param3;
  }

  execute(): void {
    if (this._count <= 0) {
      if (this._index < this._objects.length) {
        this._map.scenarioSetCenter(this._objects[this._index].x, this._objects[this._index].y, this._type);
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
$class(ViewEachObjectAction, "game.actions.ViewEachObjectAction", {
  fields(this: ViewEachObjectAction) {
    this._map ??= null;
    this._objects ??= null;
    this._interval ??= NaN;
    this._index ??= 0;
    this._count ??= 0;
    this._type ??= 0;
  },
});
