// Gerado de `labyrinth/data/LabyrinthPackageType.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class LabyrinthPackageType {
  static readonly DOUBLE_REWARD: number = 1;
  static readonly DOUBLE_REWARD_EVENT: string = "doubleRrward";
  static readonly REQUEST_UPDATE: number = 2;
  static readonly REQUEST_UPDATE_EVENT: string = "requestUpdate";
  static readonly CLEAN_OUT: number = 3;
  static readonly CLEAN_OUT_EVENT: string = "cleanOut";
  static readonly SPEEDED_UP_CLEAN_OUT: number = 4;
  static readonly SPEEDED_UP_CLEAN_OUT_EVENT: string = "speededUpCleanOut";
  static readonly STOP_CLEAN_OUT: number = 5;
  static readonly STOP_CLEAN_OUT_EVENT: string = "stopCleanOut";
  static readonly RESET_LABYRINTH: number = 6;
  static readonly RESET_LABYRINTH_EVENT: string = "resrtLabyrinth";
  static readonly PUSH_CLEAN_OUT_INFO: number = 7;
  static readonly PUSH_CLEAN_OUT_INFO_EVENT: string = "pushCleanOutInfo";
  static readonly CLEAN_OUT_COMPLETE: number = 8;
  static readonly CLEAN_OUT_COMPLETE_EVENT: string = "CleanOutComplete";
  static readonly TRY_AGAIN: number = 9;
  static readonly TRY_AGAIN_EVENT: string = "tryAgain";

  constructor() {
    $init(this);
  }

}
$class(LabyrinthPackageType, "labyrinth.data.LabyrinthPackageType");
