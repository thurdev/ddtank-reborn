// Gerado de `ddt/manager/BadgeInfoManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init } from "@ddt/flash/as3";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import type { BadgeInfoAnalyzer } from "../data/analyze/BadgeInfoAnalyzer";
import type { BadgeInfo } from "../../consortion/data/BadgeInfo";

export class BadgeInfoManager {
  declare _badgeList: Dictionary;

  static _instance: BadgeInfoManager = null;

  constructor() {
    $init(this);
    this._badgeList = new Dictionary();
  }

  static get instance(): BadgeInfoManager {
    if (BadgeInfoManager._instance == null) {
      BadgeInfoManager._instance = new BadgeInfoManager();
    }
    return BadgeInfoManager._instance;
  }

  setup(param1: BadgeInfoAnalyzer): void {
    this._badgeList = param1.list;
  }

  getBadgeInfoByID(param1: number): BadgeInfo {
    param1 |= 0;
    return this._badgeList.get(param1);
  }

  getBadgeInfoByLevel(param1: number, param2: number): any[] {
    param1 |= 0; param2 |= 0;
    var _loc4_: BadgeInfo = null;
    var _loc3_: any[] = [];
    for (_loc4_ of $each(this._badgeList)) {
      if (_loc4_.LimitLevel >= param1 && _loc4_.LimitLevel <= param2) {
        _loc3_.push(_loc4_);
      }
    }
    return _loc3_;
  }

}
$class(BadgeInfoManager, "ddt.manager.BadgeInfoManager", {
  fields(this: BadgeInfoManager) {
    this._badgeList ??= null;
  },
});
