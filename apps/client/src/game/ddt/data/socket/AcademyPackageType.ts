// Gerado de `ddt/data/socket/AcademyPackageType.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class AcademyPackageType {
  static readonly ACADEMY_FATHER: number = 141;
  static readonly ACADEMY_REGISTER: number = 1;
  static readonly ACADEMY_REMOVE: number = 3;
  static readonly ACADEMY_FOR_APPRENTICE: number = 4;
  static readonly ACADEMY_FOR_MASTER: number = 5;
  static readonly MASTER_CONFIRM: number = 6;
  static readonly APPRENTICE_CONFIRM: number = 7;
  static readonly MASTER_REFUSE: number = 8;
  static readonly APPRENTICE_REFUSE: number = 9;
  static readonly UPDATE_APP_STATES: number = 10;
  static readonly FIRE_MASTER: number = 12;
  static readonly FIRE_APPRENTICE: number = 13;
  static readonly APPRENTICE_GRADUTE: number = 11;
  static readonly UPDATE_FRIENDS_APP_STATE: number = 16;
  static readonly APPRENTICESHIPSYSTEM_ALERT: number = 17;

  constructor() {
    $init(this);
  }

}
$class(AcademyPackageType, "ddt.data.socket.AcademyPackageType");
