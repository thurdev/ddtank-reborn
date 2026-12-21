// Gerado de `road7th/game/model/Box.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class Box {
  declare _x: number;
  declare _y: number;
  declare _className: string;
  declare _name: string;

  constructor(id: number = 0) {
    id |= 0;
    $init(this);
  }

  get x(): number {
    return this._x;
  }

  set x(value: number) {
    value = +value;
    if (this._x == value) {
      return;
    }
    this._x = value;
  }

  get y(): number {
    return this._y;
  }

  set y(value: number) {
    value = +value;
    if (this._y == value) {
      return;
    }
    this._y = value;
  }

  get className(): string {
    return this._className;
  }

  set className(value: string) {
    if (this._className == value) {
      return;
    }
    this._className = value;
  }

  get name(): string {
    return this._name;
  }

  set name(value: string) {
    if (this._name == value) {
      return;
    }
    this._name = value;
  }

}
$class(Box, "road7th.game.model.Box", {
  fields(this: Box) {
    this._x ??= NaN;
    this._y ??= NaN;
    this._className ??= null;
    this._name ??= null;
  },
  describe: "a:x:Number:readwrite;a:y:Number:readwrite;a:className:String:readwrite;a:name:String:readwrite",
});
