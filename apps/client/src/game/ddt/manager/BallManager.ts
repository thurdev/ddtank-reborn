// Gerado de `ddt/manager/BallManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $keys } from "@ddt/flash/as3";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { BombAsset } from "../../game/objects/BombAsset";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { ClassUtils } from "../../com/pickgliss/utils/ClassUtils";
import { Sprite } from "@ddt/flash/display/Sprite";
import type { BallInfo } from "../data/BallInfo";
import type { BallInfoAnalyzer } from "../data/analyze/BallInfoAnalyzer";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class BallManager {
  static _list: BallInfo[] = null;
  static _gameInBombAssets: Dictionary = null;
  static readonly CRATER: number = 0;
  static readonly CREATER_BRINK: number = 1;

  constructor() {
    $init(this);
  }

  static setup(param1: BallInfoAnalyzer): void {
    BallManager._list = param1.list;
    BallManager._gameInBombAssets = new Dictionary();
  }

  static addBombAsset(param1: number, param2: Bitmap, param3: number): void {
    param1 |= 0; param3 |= 0;
    if (BallManager._gameInBombAssets.get(param1) == null) {
      BallManager._gameInBombAssets.set(param1, new BombAsset());
    }
    if (param3 == BallManager.CRATER) {
      if (BallManager._gameInBombAssets.get(param1).crater == null) {
        BallManager._gameInBombAssets.get(param1).crater = param2;
      }
    }
    else if (param3 == BallManager.CREATER_BRINK) {
      if (BallManager._gameInBombAssets.get(param1).craterBrink == null) {
        BallManager._gameInBombAssets.get(param1).craterBrink = param2;
      }
    }
  }

  static hasBombAsset(param1: number): boolean {
    param1 |= 0;
    return BallManager._gameInBombAssets.get(param1) != null;
  }

  static getBombAsset(param1: number): BombAsset {
    param1 |= 0;
    return BallManager._gameInBombAssets.get(param1);
  }

  static get ready(): boolean {
    return BallManager._list != null;
  }

  static findBall(param1: number): BallInfo {
    param1 |= 0;
    var _loc2_: BallInfo = null;
    var _loc3_: BallInfo = null;
    for (_loc3_ of $each(BallManager._list)) {
      if (_loc3_.ID == param1) {
        _loc2_ = _loc3_;
        break;
      }
    }
    return _loc2_;
  }

  static solveBallAssetName(param1: number): string {
    param1 |= 0;
    return "tank.resource.bombs.Bomb" + param1;
  }

  static solveBallWeaponMovieName(param1: number): string {
    param1 |= 0;
    return "tank.resource.bombs.BombMovie" + param1;
  }

  static createBallWeaponMovie(param1: number): MovieClip {
    param1 |= 0;
    return $as(ClassUtils.CreatInstance(BallManager.solveBallWeaponMovieName(param1)), MovieClip);
  }

  static createBallAsset(param1: number): Sprite {
    param1 |= 0;
    return $as(ClassUtils.CreatInstance(BallManager.solveBallAssetName(param1)), Sprite);
  }

  static solveBlastOutMovieName(param1: number): string {
    param1 |= 0;
    return "blastOutMovie" + param1;
  }

  static solveBulletMovieName(param1: number): string {
    param1 |= 0;
    return "bullet" + param1;
  }

  static solveShootMovieMovieName(param1: number): string {
    param1 |= 0;
    return "shootMovie" + param1;
  }

  static createBlastOutMovie(param1: number): MovieClip {
    param1 |= 0;
    return $as(ClassUtils.CreatInstance(BallManager.solveBlastOutMovieName(param1)), MovieClip);
  }

  static createBulletMovie(param1: number): MovieClip {
    param1 |= 0;
    return $as(ClassUtils.CreatInstance(BallManager.solveBulletMovieName(param1)), MovieClip);
  }

  static createShootMovieMovie(param1: number): MovieClip {
    param1 |= 0;
    return $as(ClassUtils.CreatInstance(BallManager.solveShootMovieMovieName(param1)), MovieClip);
  }

  static clearAsset(): void {
    var _loc1_: any = null;
    for (_loc1_ of $keys(BallManager._gameInBombAssets)) {
      BallManager._gameInBombAssets.get(_loc1_).dispose();
      BallManager._gameInBombAssets.delete(_loc1_);
    }
  }

}
$class(BallManager, "ddt.manager.BallManager");
