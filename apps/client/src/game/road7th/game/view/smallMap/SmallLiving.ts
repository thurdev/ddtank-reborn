// Gerado de `road7th/game/view/smallMap/SmallLiving.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { SmallObject } from "../../../../phy/object/SmallObject";
import { TeamUtils } from "../../../utils/TeamUtils";
import type { Living } from "../../model/Living";
import type { Graphics } from "@ddt/flash/display/Graphics";

export class SmallLiving extends SmallObject {
  declare _info: Living;

  constructor() {
    super();
  }

  set info(value: Living) {
    this._info = value;
    this.fitInfo();
  }

  get info(): Living {
    return this._info;
  }

  draw(): void {
    var pen: Graphics = this.graphics;
    pen.clear();
    pen.beginFill(this._color);
    pen.drawCircle(0, 0, this._radius);
    pen.endFill();
  }

  fitInfo(): void {
    this.color = TeamUtils.getTeamColor(this._info.team);
  }

}
$class(SmallLiving, "road7th.game.view.smallMap.SmallLiving", {
  fields(this: SmallLiving) {
    this._info ??= null;
  },
  describe: "a:info:road7th.game.model::Living:readwrite",
});
