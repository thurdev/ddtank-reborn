// Gerado de `ddt/manager/DataRecordManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class DataRecordManager {
  static instance: DataRecordManager = null;

  constructor() {
    $init(this);
  }

  static getInstance(): DataRecordManager {
    if (DataRecordManager.instance == null) {
      DataRecordManager.instance = new DataRecordManager();
    }
    return DataRecordManager.instance;
  }

  recordClick(param1: number): void {
    param1 |= 0;
  }

}
$class(DataRecordManager, "ddt.manager.DataRecordManager");
