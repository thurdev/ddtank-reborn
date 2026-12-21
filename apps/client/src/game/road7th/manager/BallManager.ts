// Gerado de `road7th/manager/BallManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $statics } from "@ddt/flash/as3";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { BombAsset } from "../game/model/BombAsset";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { ClassUtils } from "../utils/ClassUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class BallManager {
  static readonly CRATER: number = 0;
  static readonly CREATER_BRINK: number = 1;
  declare static _gameInBombAssets: Dictionary;

  constructor() {
    $init(this);
  }

  static addBombAsset(id: number, asset: Bitmap, type: number): void {
    id |= 0; type |= 0;
    if (BallManager._gameInBombAssets.get(id) == null) {
      BallManager._gameInBombAssets.set(id, new BombAsset());
    }
    if (type == BallManager.CRATER) {
      if (BallManager._gameInBombAssets.get(id).crater == null) {
        BallManager._gameInBombAssets.get(id).crater = asset;
      }
    }
    else if (type == BallManager.CREATER_BRINK) {
      if (BallManager._gameInBombAssets.get(id).craterBrink == null) {
        BallManager._gameInBombAssets.get(id).craterBrink = asset;
      }
    }
  }

  static hasBombAsset(id: number): boolean {
    id |= 0;
    return BallManager._gameInBombAssets.get(id) != null;
  }

  static getBombAsset(id: number): BombAsset {
    id |= 0;
    return BallManager._gameInBombAssets.get(id);
  }

  static solveBallWeaponMovieName(bombid: number): string {
    bombid |= 0;
    return "tank.resource.bombs.BombMovie" + bombid;
  }

  static createBallWeaponMovie(bombid: number): MovieClip {
    bombid |= 0;
    return $as(ClassUtils.CreatInstance(BallManager.solveBallWeaponMovieName(bombid)), MovieClip);
  }

  static createShootMovieMovie(id: number): MovieClip {
    id |= 0;
    return $as(ClassUtils.CreatInstance(BallManager.solveShootMovieMovieName(id)), MovieClip);
  }

  static solveShootMovieMovieName(id: number): string {
    id |= 0;
    return "shootMovie" + id;
  }

  static createBulletMovie(id: number): MovieClip {
    id |= 0;
    return $as(ClassUtils.CreatInstance(BallManager.solveBulletMovieName(id)), MovieClip);
  }

  static solveBulletMovieName(id: number): string {
    id |= 0;
    return "bullet" + id;
  }

  static createBlastOutMovie(id: number): MovieClip {
    id |= 0;
    return $as(ClassUtils.CreatInstance(BallManager.solveBlastOutMovieName(id)), MovieClip);
  }

  static solveBlastOutMovieName(id: number): string {
    id |= 0;
    return "blastOutMovie" + id;
  }

}
$class(BallManager, "road7th.manager.BallManager");
$statics(BallManager, ["_gameInBombAssets"], () => {
  BallManager._gameInBombAssets = new Dictionary();
});
