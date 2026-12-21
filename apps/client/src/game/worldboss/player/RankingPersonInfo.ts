// Gerado de `worldboss/player/RankingPersonInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class RankingPersonInfo {
  declare _id: number;
  declare _name: string;
  declare _damage: number;

  constructor() {
    $init(this);
  }

  set id(param1: number) {
    param1 |= 0;
    this._id = param1;
  }

  get id(): number {
    return this._id;
  }

  set name(param1: string) {
    this._name = param1;
  }

  get name(): string {
    return this._name;
  }

  set damage(param1: number) {
    param1 |= 0;
    this._damage = param1;
  }

  get damage(): number {
    return this._damage;
  }

}
$class(RankingPersonInfo, "worldboss.player.RankingPersonInfo", {
  fields(this: RankingPersonInfo) {
    this._id ??= 0;
    this._name ??= null;
    this._damage ??= 0;
  },
  describe: "a:id:int:readwrite;a:name:String:readwrite;a:damage:int:readwrite",
});
