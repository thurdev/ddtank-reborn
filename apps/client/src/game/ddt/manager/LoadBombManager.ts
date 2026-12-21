// Gerado de `ddt/manager/LoadBombManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init } from "@ddt/flash/as3";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { BallManager } from "./BallManager";
import type { RoomPlayer } from "../../room/model/RoomPlayer";
import type { WeaponInfo } from "../../room/model/WeaponInfo";
import type { BallInfo } from "../data/BallInfo";

export class LoadBombManager {
  declare _tempWeaponInfos: Dictionary;
  declare _tempCraterIDs: Dictionary;

  static readonly SpecialBomb: any[] = [1, 3, 4, 64, 59, 97, 98];
  static _instance: LoadBombManager = null;

  constructor() {
    $init(this);
  }

  static get Instance(): LoadBombManager {
    if (LoadBombManager._instance == null) {
      LoadBombManager._instance = new LoadBombManager();
    }
    return LoadBombManager._instance;
  }

  loadFullRoomPlayersBomb(param1: any[]): void {
    this.loadFullWeaponBombMovie(param1);
    this.loadFullWeaponBombBitMap(param1);
  }

  loadFullWeaponBombMovie(param1: any[]): void {
    var _loc2_: RoomPlayer = null;
    var _loc3_: WeaponInfo = null;
    this._tempWeaponInfos = null;
    this._tempWeaponInfos = new Dictionary();
    for (_loc2_ of $each(param1)) {
      if (!_loc2_.isViewer && !this._tempWeaponInfos.get(_loc2_.currentWeapInfo.TemplateID)) {
        this._tempWeaponInfos.set(_loc2_.currentWeapInfo.TemplateID, _loc2_.currentWeapInfo);
      }
    }
    for (_loc3_ of $each(this._tempWeaponInfos)) {
      this.loadBomb(_loc3_);
    }
  }

  loadFullWeaponBombBitMap(param1: any[]): void {
    var _loc2_: WeaponInfo = null;
    var _loc3_: BallInfo = null;
    var _loc4_: number = 0;
    this._tempCraterIDs = null;
    this._tempCraterIDs = new Dictionary();
    for (_loc2_ of $each(this._tempWeaponInfos)) {
      _loc4_ = 0;
      while (_loc4_ < _loc2_.bombs.length) {
        if (!this._tempCraterIDs.get(BallManager.findBall(_loc2_.bombs[_loc4_]).craterID)) {
          this._tempCraterIDs.set(BallManager.findBall(_loc2_.bombs[_loc4_]).craterID, BallManager.findBall(_loc2_.bombs[_loc4_]));
        }
        _loc4_++;
      }
    }
    for (_loc3_ of $each(this._tempCraterIDs)) {
      _loc3_.loadCraterBitmap();
    }
  }

  loadBomb(param1: WeaponInfo): void {
    var _loc2_: number = 0;
    while (_loc2_ < param1.bombs.length) {
      BallManager.findBall(param1.bombs[_loc2_]).loadBombAsset();
      _loc2_++;
    }
  }

  getLoadBombComplete(param1: WeaponInfo): boolean {
    var _loc2_: number = 0;
    while (_loc2_ < param1.bombs.length) {
      if (!BallManager.findBall(param1.bombs[_loc2_]).isComplete()) {
        return false;
      }
      _loc2_++;
    }
    return true;
  }

  getUnloadedBombString(param1: WeaponInfo): string {
    var _loc2_: string = "";
    var _loc3_: number = 0;
    while (_loc3_ < LoadBombManager.SpecialBomb.length) {
      if (!BallManager.findBall(param1.bombs[_loc3_]).isComplete()) {
        _loc2_ += LoadBombManager.SpecialBomb[_loc3_] + ",";
      }
      _loc3_++;
    }
    return _loc2_;
  }

  loadLivingBomb(param1: number): void {
    param1 |= 0;
    BallManager.findBall(param1).loadBombAsset();
    BallManager.findBall(param1).loadCraterBitmap();
  }

  getLivingBombComplete(param1: number): boolean {
    param1 |= 0;
    return BallManager.findBall(param1).isComplete();
  }

  loadSpecialBomb(): void {
    var _loc1_: number = 0;
    while (_loc1_ < LoadBombManager.SpecialBomb.length) {
      BallManager.findBall(LoadBombManager.SpecialBomb[_loc1_]).loadBombAsset();
      BallManager.findBall(LoadBombManager.SpecialBomb[_loc1_]).loadCraterBitmap();
      _loc1_++;
    }
  }

  getUnloadedSpecialBombString(): string {
    var _loc1_: string = "";
    var _loc2_: number = 0;
    while (_loc2_ < LoadBombManager.SpecialBomb.length) {
      if (!BallManager.findBall(LoadBombManager.SpecialBomb[_loc2_]).isComplete()) {
        _loc1_ += LoadBombManager.SpecialBomb[_loc2_] + ",";
      }
      _loc2_++;
    }
    return _loc1_;
  }

  getLoadSpecialBombComplete(): boolean {
    var _loc1_: number = 0;
    while (_loc1_ < LoadBombManager.SpecialBomb.length) {
      if (!BallManager.findBall(LoadBombManager.SpecialBomb[_loc1_]).isComplete()) {
        return false;
      }
      _loc1_++;
    }
    return true;
  }

}
$class(LoadBombManager, "ddt.manager.LoadBombManager", {
  fields(this: LoadBombManager) {
    this._tempWeaponInfos ??= null;
    this._tempCraterIDs ??= null;
  },
});
