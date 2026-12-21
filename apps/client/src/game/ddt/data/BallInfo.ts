// Gerado de `ddt/data/BallInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Point } from "@ddt/flash/geom/Point";
import { ModuleLoader } from "../../com/pickgliss/loader/ModuleLoader";
import { BallManager } from "../manager/BallManager";
import { LoaderManager } from "../../com/pickgliss/loader/LoaderManager";
import { PathManager } from "../manager/PathManager";
import { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";
import { LoaderEvent } from "../../com/pickgliss/loader/LoaderEvent";

export class BallInfo {
  declare ID: number;
  declare Name: string;
  declare Mass: number;
  declare Power: number;
  declare Radii: number;
  declare SpinV: number;
  declare SpinVA: number;
  declare Amount: number;
  declare Wind: number;
  declare Weight: number;
  declare DragIndex: number;
  declare Shake: boolean;
  declare ShootSound: string;
  declare BombSound: string;
  declare ActionType: number;
  declare blastOutID: number;
  declare craterID: number;
  declare FlyingPartical: number;

  constructor() {
    $init(this);
  }

  getCarrayBall(): Point {
    return new Point(0, 90);
  }

  loadBombAsset(): void {
    if (!ModuleLoader.hasDefinition(BallManager.solveBulletMovieName(this.ID)) && !ModuleLoader.hasDefinition(BallManager.solveShootMovieMovieName(this.ID))) {
      LoaderManager.Instance.creatAndStartLoad(PathManager.solveBlastOut(this.ID), BaseLoader.MODULE_LOADER);
    }
    if (!ModuleLoader.hasDefinition(BallManager.solveBlastOutMovieName(this.blastOutID))) {
      LoaderManager.Instance.creatAndStartLoad(PathManager.solveBullet(this.blastOutID), BaseLoader.MODULE_LOADER);
    }
  }

  loadCraterBitmap(): void {
    var _loc1_: BaseLoader = null;
    var _loc2_: BaseLoader = null;
    if (!BallManager.hasBombAsset(this.craterID)) {
      if (this.craterID != 0) {
        _loc1_ = LoaderManager.Instance.creatLoader(PathManager.solveCrater(this.craterID), BaseLoader.BITMAP_LOADER);
        _loc1_.addEventListener(LoaderEvent.COMPLETE, $m(this, "__craterComplete"));
        LoaderManager.Instance.startLoad(_loc1_);
        _loc2_ = LoaderManager.Instance.creatLoader(PathManager.solveCraterBrink(this.craterID), BaseLoader.BITMAP_LOADER);
        _loc2_.addEventListener(LoaderEvent.COMPLETE, $m(this, "__craterBrinkComplete"));
        LoaderManager.Instance.startLoad(_loc2_);
      }
    }
  }

  __craterComplete(param1: LoaderEvent): void {
    ($as(param1.currentTarget, BaseLoader)).removeEventListener(LoaderEvent.COMPLETE, $m(this, "__craterComplete"));
    BallManager.addBombAsset(this.craterID, param1.loader.content, BallManager.CRATER);
  }

  __craterBrinkComplete(param1: LoaderEvent): void {
    ($as(param1.currentTarget, BaseLoader)).removeEventListener(LoaderEvent.COMPLETE, $m(this, "__craterBrinkComplete"));
    BallManager.addBombAsset(this.craterID, param1.loader.content, BallManager.CREATER_BRINK);
  }

  isComplete(): boolean {
    if (BallManager.hasBombAsset(this.craterID) && this.getHasDefinition(this)) {
      return true;
    }
    if (this.craterID == 0 && this.getHasDefinition(this)) {
      return true;
    }
    return false;
  }

  getHasDefinition(param1: BallInfo): boolean {
    if (!ModuleLoader.hasDefinition(BallManager.solveBlastOutMovieName(param1.blastOutID))) {}
    if (!ModuleLoader.hasDefinition(BallManager.solveBulletMovieName(param1.ID))) {}
    if (!ModuleLoader.hasDefinition(BallManager.solveShootMovieMovieName(param1.ID))) {}
    return ModuleLoader.hasDefinition(BallManager.solveBlastOutMovieName(param1.blastOutID)) && ModuleLoader.hasDefinition(BallManager.solveBulletMovieName(param1.ID));
  }

}
$class(BallInfo, "ddt.data.BallInfo", {
  fields(this: BallInfo) {
    this.ID = 2;
    this.Name ??= null;
    this.Mass = 1;
    this.Power ??= NaN;
    this.Radii ??= NaN;
    this.SpinV = 1000;
    this.SpinVA = 1;
    this.Amount = 1;
    this.Wind ??= 0;
    this.Weight ??= 0;
    this.DragIndex ??= 0;
    this.Shake ??= false;
    this.ShootSound ??= null;
    this.BombSound ??= null;
    this.ActionType ??= 0;
    this.blastOutID ??= 0;
    this.craterID ??= 0;
    this.FlyingPartical ??= 0;
  },
  describe: "v:ID:int;v:Name:String;v:Mass:Number;v:Power:Number;v:Radii:Number;v:SpinV:Number;v:SpinVA:Number;v:Amount:Number;v:Wind:int;v:Weight:int;v:DragIndex:int;v:Shake:Boolean;v:ShootSound:String;v:BombSound:String;v:ActionType:int;v:blastOutID:int;v:craterID:int;v:FlyingPartical:int",
});
