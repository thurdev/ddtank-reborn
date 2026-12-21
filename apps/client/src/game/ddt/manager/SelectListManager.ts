// Gerado de `ddt/manager/SelectListManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import type { Role } from "../data/Role";
import type { LoginSelectListAnalyzer } from "../data/analyze/LoginSelectListAnalyzer";

export class SelectListManager {
  declare _isNewBie: boolean;
  declare _list: Role[];
  declare _currentLoginRole: Role;

  static _instance: SelectListManager = null;

  constructor() {
    $init(this);
  }

  static get Instance(): SelectListManager {
    if (SelectListManager._instance == null) {
      SelectListManager._instance = new SelectListManager();
    }
    return SelectListManager._instance;
  }

  setup(param1: LoginSelectListAnalyzer): void {
    this._list = param1.list;
    if (this._list.length == 0) {
      this._isNewBie = true;
    }
    if (this._list.length == 1) {
      this.currentLoginRole = this._list[0];
    }
  }

  get list(): Role[] {
    return this._list;
  }

  set currentLoginRole(param1: Role) {
    this._currentLoginRole = param1;
  }

  get currentLoginRole(): Role {
    return this._currentLoginRole;
  }

  get mustShowSelectWindow(): boolean {
    if (this._list.length == 1 && this._list[0].Rename == false && this._list[0].ConsortiaRename == false) {
      return false;
    }
    return true;
  }

  get isNewbie(): boolean {
    return this._isNewBie;
  }

}
$class(SelectListManager, "ddt.manager.SelectListManager", {
  fields(this: SelectListManager) {
    this._isNewBie ??= false;
    this._list ??= null;
    this._currentLoginRole ??= null;
  },
  describe: "a:list:__AS3__.vec::Vector.<ddt.data::Role>:readonly;a:currentLoginRole:ddt.data::Role:readwrite;a:mustShowSelectWindow:Boolean:readonly;a:isNewbie:Boolean:readonly",
});
