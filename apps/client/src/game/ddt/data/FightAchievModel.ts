// Gerado de `ddt/data/FightAchievModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";

export class FightAchievModel {
  declare _colors: any[];

  static readonly Achiev1: number = 1;
  static readonly Achiev2: number = 2;
  static readonly Achiev3: number = 3;
  static readonly Achiev4: number = 4;
  static readonly Achiev5: number = 5;
  static readonly Achiev6: number = 6;
  static readonly Achiev7: number = 7;
  static _ins: FightAchievModel = null;

  constructor() {
    $init(this);
  }

  static getInstance(): FightAchievModel {
    if (FightAchievModel._ins == null) {
      FightAchievModel._ins = ComponentFactory.Instance.creatCustomObject("FightAchievModel");
    }
    return FightAchievModel._ins;
  }

  isNumAchiev(param1: number): boolean {
    param1 |= 0;
    switch (param1) {
      case FightAchievModel.Achiev1:
      case FightAchievModel.Achiev5:
        return true;
      default:
        return false;
    }
  }

  getAchievColor(param1: number): number {
    param1 |= 0;
    if (this._colors && param1 <= this._colors.length) {
      return int(this._colors[param1 - 1]);
    }
    return 16711680;
  }

  set colors(param1: string) {
    this._colors = param1.split(",");
  }

}
$class(FightAchievModel, "ddt.data.FightAchievModel", {
  fields(this: FightAchievModel) {
    this._colors ??= null;
  },
  describe: "a:colors:String:writeonly",
});
