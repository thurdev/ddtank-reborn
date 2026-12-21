// Gerado de `ddt/data/fightLib/FightLibAwardInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class FightLibAwardInfo {
  declare _id: number;
  declare _easyAward: any[];
  declare _normalAward: any[];
  declare _difficultAward: any[];

  constructor() {
    $init(this);
    this._easyAward = [];
    this._normalAward = [];
    this._difficultAward = [];
  }

  get easyAward(): any[] {
    return this._easyAward;
  }

  set easyAward(param1: any[]) {
    this._easyAward = param1;
  }

  get normalAward(): any[] {
    return this._normalAward;
  }

  set normalAward(param1: any[]) {
    this._normalAward = param1;
  }

  get difficultAward(): any[] {
    return this._difficultAward;
  }

  set difficultAward(param1: any[]) {
    this._difficultAward = param1;
  }

  get id(): number {
    return this._id;
  }

  set id(param1: number) {
    param1 |= 0;
    this._id = param1;
  }

}
$class(FightLibAwardInfo, "ddt.data.fightLib.FightLibAwardInfo", {
  fields(this: FightLibAwardInfo) {
    this._id ??= 0;
    this._easyAward ??= null;
    this._normalAward ??= null;
    this._difficultAward ??= null;
  },
  describe: "a:easyAward:Array:readwrite;a:normalAward:Array:readwrite;a:difficultAward:Array:readwrite;a:id:int:readwrite",
});
