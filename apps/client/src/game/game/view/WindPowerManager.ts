// Gerado de `game/view/WindPowerManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { WindPowerImgData } from "../model/WindPowerImgData";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import type { PackageIn } from "../../road7th/comm/PackageIn";
import type { ByteArray } from "@ddt/flash/utils/ByteArray";
import type { BitmapData } from "@ddt/flash/display/BitmapData";

export class WindPowerManager {
  declare _windPicMode: WindPowerImgData;

  static _instance: WindPowerManager = null;

  constructor() {
    $init(this);
  }

  static get Instance(): WindPowerManager {
    if (WindPowerManager._instance == null) {
      WindPowerManager._instance = new WindPowerManager();
    }
    return WindPowerManager._instance;
  }

  init(): void {
    this._windPicMode = new WindPowerImgData();
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.WINDPIC, $m(this, "_windPicCome"));
  }

  _windPicCome(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: number = _loc2_.readByte();
    var _loc4_: ByteArray = _loc2_.readByteArray();
    this._windPicMode.refeshData(_loc4_, _loc3_);
  }

  getWindPic(param1: any[]): BitmapData {
    return this._windPicMode.getImgBmp(param1);
  }

  getWindPicById(param1: number): BitmapData {
    param1 |= 0;
    return this._windPicMode.getImgBmpById(param1);
  }

}
$class(WindPowerManager, "game.view.WindPowerManager", {
  fields(this: WindPowerManager) {
    this._windPicMode ??= null;
  },
});
