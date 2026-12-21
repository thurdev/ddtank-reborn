// Gerado de `trainer/view/NewHandContainer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $init, $keys, $m, int } from "@ddt/flash/as3";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { WeakGuildManager } from "../controller/WeakGuildManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { Step } from "../data/Step";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ClassUtils } from "../../com/pickgliss/utils/ClassUtils";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { setTimeout } from "@ddt/flash/utils/functions";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { DisplayObjectContainer } from "@ddt/flash/display/DisplayObjectContainer";
import type { Point } from "@ddt/flash/geom/Point";
import type { MovieClip } from "@ddt/flash/display/MovieClip";

export class NewHandContainer {
  declare _arrows: Dictionary;
  declare _movies: Dictionary;

  static _instance: NewHandContainer = null;

  constructor(param1: NewHandContainerEnforcer) {
    $init(this);
    this._arrows = new Dictionary();
    this._movies = new Dictionary();
  }

  static get Instance(): NewHandContainer {
    if (!NewHandContainer._instance) {
      NewHandContainer._instance = new NewHandContainer(new NewHandContainerEnforcer());
    }
    return NewHandContainer._instance;
  }

  showArrow(param1: number, param2: number, param3: any, param4: string = "", param5: string = "", param6: DisplayObjectContainer = null, param7: number = 0, param8: boolean = false): void {
    param1 |= 0; param2 |= 0; param7 |= 0;
    var _loc10_: Point = null;
    var _loc11_: MovieClip = null;
    var _loc12_: MovieClip = null;
    var _loc13_: Point = null;
    _loc10_ = null;
    _loc11_ = null;
    _loc12_ = null;
    _loc13_ = null;
    if (this.hasArrow(param1)) {
      this.clearArrow(param1);
    }
    if (!WeakGuildManager.Instance.switchUserGuide || PlayerManager.Instance.Self.IsWeakGuildFinish(Step.OLD_PLAYER)) {
      return;
    }
    var _loc9_: any = {};
    _loc10_ = ComponentFactory.Instance.creatCustomObject(param3);
    _loc11_ = ClassUtils.CreatInstance("asset.trainer.TrainerArrowAsset");
    _loc11_.mouseChildren = false;
    _loc11_.mouseEnabled = false;
    _loc11_.rotation = param2;
    _loc11_.x = _loc10_.x;
    _loc11_.y = _loc10_.y;
    if (param6) {
      param6.addChild(_loc11_);
    }
    else {
      LayerManager.Instance.addToLayer(_loc11_, LayerManager.GAME_TOP_LAYER, false, LayerManager.NONE_BLOCKGOUND);
    }
    $dset(_loc9_, "arrow", _loc11_);
    if (param4 != "") {
      _loc12_ = ClassUtils.CreatInstance(param4);
      _loc12_.mouseChildren = false;
      _loc12_.mouseEnabled = false;
      if (param5 != "") {
        _loc13_ = ComponentFactory.Instance.creatCustomObject(param5);
        _loc12_.x = _loc13_.x;
        _loc12_.y = _loc13_.y;
      }
      if (param6) {
        param6.addChild(_loc12_);
      }
      else {
        LayerManager.Instance.addToLayer(_loc12_, LayerManager.GAME_TOP_LAYER, false, LayerManager.NONE_BLOCKGOUND);
      }
      $dset(_loc9_, "tip", _loc12_);
    }
    this._arrows.set(param1, _loc9_);
    if (param7 > 0) {
      setTimeout($m(this, "clearArrow"), param7, param1);
    }
  }

  clearArrowByID(param1: number): void {
    param1 |= 0;
    var _loc2_: any = null;
    if (param1 == -1) {
      for (_loc2_ of $keys(this._arrows)) {
        this.clearArrow(int(_loc2_));
      }
    }
    else {
      this.clearArrow(param1);
    }
  }

  hasArrow(param1: number): boolean {
    param1 |= 0;
    return this._arrows.get(param1) != null;
  }

  showMovie(param1: string, param2: string = ""): void {
    var _loc3_: MovieClip = null;
    _loc3_ = null;
    var _loc4_: Point = null;
    if (this._movies.get(param1)) {
      throw new Error("Already has a arrow with this id!");
    }
    _loc3_ = ClassUtils.CreatInstance(param1);
    _loc3_.mouseChildren = false;
    _loc3_.mouseEnabled = false;
    if (param2 != "") {
      _loc4_ = ComponentFactory.Instance.creatCustomObject(param2);
      _loc3_.x = _loc4_.x;
      _loc3_.y = _loc4_.y;
    }
    LayerManager.Instance.addToLayer(_loc3_, LayerManager.GAME_DYNAMIC_LAYER, false, LayerManager.NONE_BLOCKGOUND);
    this._movies.set(param1, _loc3_);
  }

  hideMovie(param1: string): void {
    var _loc2_: any = null;
    if (param1 == "-1") {
      for (_loc2_ of $keys(this._movies)) {
        this.clearMovie(_loc2_);
      }
    }
    else {
      this.clearMovie(param1);
    }
  }

  clearArrow(param1: number): void {
    param1 |= 0;
    var _loc2_: any = this._arrows.get(param1);
    if (_loc2_) {
      ObjectUtils.disposeObject(_loc2_["arrow"]);
      ObjectUtils.disposeObject(_loc2_["tip"]);
    }
    this._arrows.delete(param1);
  }

  clearMovie(param1: string): void {
    ObjectUtils.disposeObject(this._movies.get(param1));
    this._movies.delete(param1);
  }

  dispose(): void {
    NewHandContainer._instance = null;
    this._arrows = null;
    this._movies = null;
  }

}
$class(NewHandContainer, "trainer.view.NewHandContainer", {
  fields(this: NewHandContainer) {
    this._arrows ??= null;
    this._movies ??= null;
  },
});

class NewHandContainerEnforcer {
  constructor() {
    $init(this);
  }

}
$class(NewHandContainerEnforcer, "trainer.view.NewHandContainerEnforcer");
