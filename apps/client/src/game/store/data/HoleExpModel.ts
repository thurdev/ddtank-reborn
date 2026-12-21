// Gerado de `store/data/HoleExpModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";

export class HoleExpModel {
  declare _expList: any[];
  declare _maxLv: number;
  declare _maxOpLv: number;

  constructor() {
    $init(this);
  }

  set explist(param1: string) {
    this._expList = param1.split("|");
  }

  set maxLv(param1: string) {
    this._maxLv = int(param1);
  }

  set oprationLv(param1: string) {
    this._maxOpLv = int(param1);
  }

  getMaxLv(): number {
    return this._maxLv;
  }

  getMaxOpLv(): number {
    return this._maxOpLv;
  }

  getExpByLevel(param1: number): number {
    param1 |= 0;
    var _loc2_: number = int(this._expList[param1]);
    if (_loc2_ >= 0) {
      return _loc2_;
    }
    return -1;
  }

}
$class(HoleExpModel, "store.data.HoleExpModel", {
  fields(this: HoleExpModel) {
    this._expList ??= null;
    this._maxLv ??= 0;
    this._maxOpLv ??= 0;
  },
  describe: "a:explist:String:writeonly;a:maxLv:String:writeonly;a:oprationLv:String:writeonly",
});
