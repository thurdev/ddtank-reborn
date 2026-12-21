// Gerado de `road7th/utils/TeamUtils.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class TeamUtils {
  constructor() {
    $init(this);
  }

  static getTeamColor(team: number): number {
    team |= 0;
    switch (team) {
      case 1:
        return 13260;
      case 2:
        return 16711680;
      case 3:
        return 16763904;
      case 4:
        return 10079232;
      case 5:
        return 6697932;
      case 6:
        return 10053171;
      case 7:
        return 16751052;
      case 8:
    }
    return 3381606;
  }

}
$class(TeamUtils, "road7th.utils.TeamUtils");
