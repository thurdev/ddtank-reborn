// Gerado de `store/equipGhost/data/GhostPropertyData.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class GhostPropertyData {
  declare _mainProperty: number;
  declare _attack: number;
  declare _lucky: number;
  declare _defend: number;
  declare _agility: number;

  constructor(param1: number, param2: number = 0, param3: number = 0, param4: number = 0, param5: number = 0) {
    param1 >>>= 0; param2 >>>= 0; param3 >>>= 0; param4 >>>= 0; param5 >>>= 0;
    $init(this);
    this._mainProperty = param1;
    this._attack = param2;
    this._lucky = param3;
    this._defend = param4;
    this._agility = param5;
  }

  get mainProperty(): number {
    return this._mainProperty;
  }

  get attack(): number {
    return this._attack;
  }

  get lucky(): number {
    return this._lucky;
  }

  get defend(): number {
    return this._defend;
  }

  get agility(): number {
    return this._agility;
  }

}
$class(GhostPropertyData, "store.equipGhost.data.GhostPropertyData", {
  fields(this: GhostPropertyData) {
    this._mainProperty ??= 0;
    this._attack ??= 0;
    this._lucky ??= 0;
    this._defend ??= 0;
    this._agility ??= 0;
  },
  describe: "a:mainProperty:uint:readonly;a:attack:uint:readonly;a:lucky:uint:readonly;a:defend:uint:readonly;a:agility:uint:readonly",
});
