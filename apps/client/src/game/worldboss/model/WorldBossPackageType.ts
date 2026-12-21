// Gerado de `worldboss/model/WorldBossPackageType.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class WorldBossPackageType {
  static readonly OPEN: number = 0;
  static readonly OVER: number = 1;
  static readonly CANENTER: number = 2;
  static readonly MOVE: number = 6;
  static readonly ENTER: number = 3;
  static readonly WORLDBOSS_EXIT: number = 4;
  static readonly WORLDBOSS_PLAYERSTAUTSUPDATE: number = 7;
  static readonly WORLDBOSS_FIGHTOVER: number = 8;
  static readonly WORLDBOSS_ROOM_CLOSE: number = 9;
  static readonly WORLDBOSS_BLOOD_UPDATE: number = 5;
  static readonly WORLDBOSS_RANKING: number = 10;
  static readonly WORLDBOSS_PLAYER_REVIVE: number = 11;
  static readonly WORLDBOSS_BUYBUFF: number = 12;

  constructor() {
    $init(this);
  }

}
$class(WorldBossPackageType, "worldboss.model.WorldBossPackageType");
