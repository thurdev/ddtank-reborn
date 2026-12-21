// Gerado de `com/pickgliss/manager/CacheSysManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $statics } from "@ddt/flash/as3";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { IAction } from "../action/IAction";
import { TickOrderQueueAction } from "../action/TickOrderQueueAction";

export class CacheSysManager {
  declare _cacheDic: Dictionary;

  static instance: CacheSysManager = null;
  declare static _lockDic: Dictionary;

  constructor() {
    $init(this);
    this._cacheDic = new Dictionary();
    CacheSysManager._lockDic = new Dictionary();
  }

  static getInstance(): CacheSysManager {
    if (CacheSysManager.instance == null) {
      CacheSysManager.instance = new CacheSysManager();
    }
    return CacheSysManager.instance;
  }

  static getReleaseAction(param1: any[], param2: number = 0): IAction {
    param2 >>>= 0;
    return new TickOrderQueueAction(param1, 100, param2);
  }

  static lock(param1: string): void {
    CacheSysManager._lockDic.set(param1, true);
  }

  static unlock(param1: string): void {
    CacheSysManager._lockDic.delete(param1);
  }

  static isLock(param1: string): boolean {
    return !!Boolean(CacheSysManager._lockDic.get(param1)) ? Boolean(Boolean(true)) : Boolean(Boolean(false));
  }

  cache(param1: string, param2: IAction): void {
    if (!this._cacheDic.get(param1)) {
      this._cacheDic.set(param1, new Array());
    }
    this._cacheDic.get(param1).push(param2);
  }

  release(param1: string, param2: number = 0): void {
    param2 >>>= 0;
    var _loc3_: IAction = null;
    if (this._cacheDic.get(param1)) {
      _loc3_ = CacheSysManager.getReleaseAction($as(this._cacheDic.get(param1), "Array"), param2);
      _loc3_.act();
      this._cacheDic.delete(param1);
    }
  }

  singleRelease(param1: string): void {
    var _loc3_: any[] = null;
    if (this._cacheDic.get(param1)) {
      _loc3_ = this._cacheDic.get(param1);
      if (_loc3_[0]) {
        ($as(_loc3_[0], IAction)).act();
      }
      _loc3_.shift();
    }
  }

  cacheFunction(param1: string, param2: IAction): void {
    if (!this._cacheDic.get(param1)) {
      this._cacheDic.set(param1, new Array());
    }
    this._cacheDic.get(param1).push(param2);
  }

}
$class(CacheSysManager, "com.pickgliss.manager.CacheSysManager", {
  fields(this: CacheSysManager) {
    this._cacheDic ??= null;
  },
});
$statics(CacheSysManager, ["_lockDic"], () => {
  CacheSysManager._lockDic = new Dictionary();
});
