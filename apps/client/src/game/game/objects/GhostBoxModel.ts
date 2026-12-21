// Gerado de `game/objects/GhostBoxModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";

export class GhostBoxModel {
  declare _psychicArr: any[];

  static _ins: GhostBoxModel = null;

  constructor() {
    $init(this);
  }

  static getInstance(): GhostBoxModel {
    if (GhostBoxModel._ins == null) {
      GhostBoxModel._ins = ComponentFactory.Instance.creatCustomObject("GhostBoxModel");
    }
    return GhostBoxModel._ins;
  }

  set psychics(param1: string) {
    this._psychicArr = param1.split(",");
  }

  getPsychicByType(param1: number): number {
    param1 |= 0;
    if (this._psychicArr == null || param1 - 2 > this._psychicArr.length || param1 - 2 < 0) {
      return 0;
    }
    return int(this._psychicArr[param1 - 2]);
  }

}
$class(GhostBoxModel, "game.objects.GhostBoxModel", {
  fields(this: GhostBoxModel) {
    this._psychicArr ??= null;
  },
  describe: "a:psychics:String:writeonly",
});
