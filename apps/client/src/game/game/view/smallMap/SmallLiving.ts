// Gerado de `game/view/smallMap/SmallLiving.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { SmallObject } from "../../../phy/object/SmallObject";
import type { Living } from "../../model/Living";
import type { Graphics } from "@ddt/flash/display/Graphics";

export class SmallLiving extends SmallObject {
  declare _info: Living;

  constructor() {
    super();
  }

  set info(param1: Living) {
    this._info = param1;
    this.fitInfo();
  }

  get info(): Living {
    return this._info;
  }

  draw(): void {
    var _loc1_: Graphics = this.graphics;
    _loc1_.clear();
    _loc1_.beginFill(this._color);
    _loc1_.drawCircle(0, 0, this._radius);
    _loc1_.endFill();
  }

  fitInfo(): void {
    switch (this._info.team) {
      case 1:
        this.color = 13260;
        break;
      case 2:
        this.color = 16711680;
        break;
      case 3:
        this.color = 16763904;
        break;
      case 4:
        this.color = 10079232;
        break;
      case 5:
        this.color = 6697932;
        break;
      case 6:
        this.color = 10053171;
        break;
      case 7:
        this.color = 16751052;
        break;
      case 8:
      default:
        this.color = 3381606;
    }
  }

}
$class(SmallLiving, "game.view.smallMap.SmallLiving", {
  fields(this: SmallLiving) {
    this._info ??= null;
  },
  describe: "a:info:game.model::Living:readwrite",
});
