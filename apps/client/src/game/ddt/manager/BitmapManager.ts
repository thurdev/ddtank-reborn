// Gerado de `ddt/manager/BitmapManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $init, $is, $keys, $statics } from "@ddt/flash/as3";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { Point } from "@ddt/flash/geom/Point";
import { BitmapObject } from "../display/BitmapObject";
import { BitmapShape } from "../display/BitmapShape";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { IBitmapDrawable } from "@ddt/flash/display/IBitmapDrawable";
import type { Matrix } from "@ddt/flash/geom/Matrix";

export class BitmapManager {
  declare _bitmapPool: any;
  declare _len: number;
  declare name: string;
  declare linkCount: number;

  static readonly GameView: string = "GameView";
  declare static destPoint: Point;
  declare static _mgrPool: any;

  constructor() {
    $init(this);
    this._bitmapPool = new Object();
  }

  static hasMgr(param1: string): boolean {
    return BitmapManager._mgrPool.hasOwnProperty(param1);
  }

  static registerMgr(param1: string, param2: BitmapManager): void {
    $dset(BitmapManager._mgrPool, param1, param2);
  }

  static removeMgr(param1: string): void {
    if (BitmapManager.hasMgr(param1)) {
      delete BitmapManager._mgrPool[param1];
    }
  }

  static getBitmapMgr(param1: string): BitmapManager {
    var _loc2_: BitmapManager = null;
    if (BitmapManager.hasMgr(param1)) {
      _loc2_ = BitmapManager._mgrPool[param1];
      ++_loc2_.linkCount;
      return _loc2_;
    }
    _loc2_ = new BitmapManager();
    _loc2_.name = param1;
    ++_loc2_.linkCount;
    BitmapManager.registerMgr(param1, _loc2_);
    return _loc2_;
  }

  dispose(): void {
    --this.linkCount;
    if (this.linkCount <= 0) {
      this.destory();
    }
  }

  destory(): void {
    var _loc1_: any = null;
    var _loc2_: BitmapObject = null;
    BitmapManager.removeMgr(this.name);
    for (_loc1_ of $keys(this._bitmapPool)) {
      _loc2_ = this._bitmapPool[_loc1_];
      _loc2_.destory();
      delete this._bitmapPool[_loc1_];
    }
    this._bitmapPool = null;
  }

  creatBitmapShape(param1: string, param2: Matrix = null, param3: boolean = true, param4: boolean = false): BitmapShape {
    return new BitmapShape(this.getBitmap(param1), param2, param3, param4);
  }

  hasBitmap(param1: string): boolean {
    return this._bitmapPool.hasOwnProperty(param1);
  }

  getBitmap(param1: string): BitmapObject {
    var _loc2_: BitmapObject = null;
    if (this.hasBitmap(param1)) {
      _loc2_ = this._bitmapPool[param1];
      ++_loc2_.linkCount;
      return _loc2_;
    }
    _loc2_ = this.createBitmap(param1);
    _loc2_.manager = this;
    ++_loc2_.linkCount;
    return _loc2_;
  }

  createBitmap(param1: string): BitmapObject {
    var _loc3_: BitmapObject = null;
    var _loc2_: any = ComponentFactory.Instance.creat(param1);
    if ($is(_loc2_, BitmapData)) {
      _loc3_ = new BitmapObject(_loc2_.width, _loc2_.height, true, 0);
      _loc3_.copyPixels(_loc2_, _loc2_.rect, BitmapManager.destPoint);
      _loc3_.linkName = param1;
      this.addBitmap(_loc3_);
      return _loc3_;
    }
    if ($is(_loc2_, Bitmap)) {
      _loc3_ = new BitmapObject(_loc2_.bitmapData.width, _loc2_.bitmapData.height, true, 0);
      _loc3_.copyPixels(_loc2_.bitmapData, _loc2_.bitmapData.rect, BitmapManager.destPoint);
      _loc3_.linkName = param1;
      this.addBitmap(_loc3_);
      return _loc3_;
    }
    if ($is(_loc2_, DisplayObject)) {
      _loc3_ = new BitmapObject(_loc2_.width, _loc2_.height, true, 0);
      _loc3_.draw($as(_loc2_, IBitmapDrawable));
      _loc3_.linkName = param1;
      this.addBitmap(_loc3_);
      return _loc3_;
    }
    return null;
  }

  addBitmap(param1: BitmapObject): void {
    if (!this.hasBitmap(param1.linkName)) {
      ++this._len;
    }
    param1.linkCount = 0;
    param1.manager = this;
    $dset(this._bitmapPool, param1.linkName, param1);
  }

  removeBitmap(param1: BitmapObject): void {
    if (this.hasBitmap(param1.linkName)) {
      --this._len;
    }
    delete this._bitmapPool[param1.linkName];
  }

}
$class(BitmapManager, "ddt.manager.BitmapManager", {
  implements: [Disposeable],
  fields(this: BitmapManager) {
    this._bitmapPool ??= null;
    this._len ??= 0;
    this.name = "BitmapManager";
    this.linkCount = 0;
  },
  describe: "v:name:String;v:linkCount:int",
});
$statics(BitmapManager, ["destPoint","_mgrPool"], () => {
  BitmapManager.destPoint = new Point();
  BitmapManager._mgrPool = new Object();
});
