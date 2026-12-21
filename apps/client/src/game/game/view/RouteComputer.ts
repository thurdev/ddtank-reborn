// Gerado de `game/view/RouteComputer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { PhysicalObj } from "../../phy/object/PhysicalObj";
import { GameManager } from "../GameManager";
import { Point } from "@ddt/flash/geom/Point";
import type { Map } from "../../phy/maps/Map";

export class RouteComputer {
  declare _map: Map;

  static DELAY_TIME: number = 0.04;

  constructor(param1: Map) {
    $init(this);
    this._map = param1;
  }

  getPath(param1: number, param2: number): any[] {
    param1 |= 0; param2 |= 0;
    var _loc3_: PhysicalObj = null;
    _loc3_ = new PhysicalObj(0, 1, 10, 70, 240, 1);
    _loc3_.x = GameManager.Instance.Current.selfGamePlayer.pos.x;
    _loc3_.y = GameManager.Instance.Current.selfGamePlayer.pos.y;
    _loc3_.setSpeedXY(new Point(this.getVx(param1, param2), this.getVy(param1, param2)));
    _loc3_.setCollideRect(-3, -3, 6, 6);
    this._map.addPhysical(_loc3_);
    _loc3_.startMoving();
    var _loc4_: any[] = [];
    while (_loc3_.isMoving()) {
      _loc4_.push(new Point(_loc3_.x, _loc3_.y));
      _loc3_.update(RouteComputer.DELAY_TIME);
    }
    return _loc4_;
  }

  getVx(param1: number, param2: number): number {
    param1 |= 0; param2 |= 0;
    return Number(param2 * Math.cos(param1 / 180 * Math.PI));
  }

  getVy(param1: number, param2: number): number {
    param1 |= 0; param2 |= 0;
    return Number(param2 * Math.sin(param1 / 180 * Math.PI));
  }

}
$class(RouteComputer, "game.view.RouteComputer", {
  fields(this: RouteComputer) {
    this._map ??= null;
  },
});
