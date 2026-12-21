// Gerado de `ddt/manager/PVEMapPermissionManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { Dictionary } from "@ddt/flash/utils/Dictionary";

export class PVEMapPermissionManager {
  declare allPermission: Dictionary;

  static _instance: PVEMapPermissionManager = null;

  constructor() {
    $init(this);
  }

  static get Instance(): PVEMapPermissionManager {
    if (PVEMapPermissionManager._instance == null) {
      PVEMapPermissionManager._instance = new PVEMapPermissionManager();
    }
    return PVEMapPermissionManager._instance;
  }

  getPermisitonKey(param1: number, param2: number): number {
    param1 |= 0; param2 |= 0;
    var _loc3_: any[] = [String(param1), String(param2)];
    var _loc4_: string = _loc3_.join("|");
    return int(this.allPermission.get(_loc4_));
  }

  getPermission(param1: number, param2: number, param3: string): boolean {
    param1 |= 0; param2 |= 0;
    var _loc4_: string = param3.substr(param1 - 1, 1).toUpperCase();
    if (_loc4_ == "") {
      return false;
    }
    if (param2 == 0) {
      return true;
    }
    if (param2 == 1) {
      return _loc4_ != "1" ? Boolean(Boolean(true)) : Boolean(Boolean(false));
    }
    if (param2 == 2) {
      if (_loc4_ == "F" || _loc4_ == "7") {
        return true;
      }
      return false;
    }
    if (param2 == 3) {
      return _loc4_ == "F" ? Boolean(Boolean(true)) : Boolean(Boolean(false));
    }
    return false;
  }

}
$class(PVEMapPermissionManager, "ddt.manager.PVEMapPermissionManager", {
  fields(this: PVEMapPermissionManager) {
    this.allPermission ??= null;
    this.allPermission = new Dictionary();
  },
});
