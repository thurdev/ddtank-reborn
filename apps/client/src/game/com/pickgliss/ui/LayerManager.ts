// Gerado de `com/pickgliss/ui/LayerManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $is } from "@ddt/flash/as3";
import { SpriteLayer } from "./core/SpriteLayer";
import { Component } from "./core/Component";
import { StageReferance } from "../toplevel/StageReferance";
import { DisplayUtils } from "../utils/DisplayUtils";
import { ObjectUtils } from "../utils/ObjectUtils";
import type { Stage } from "@ddt/flash/display/Stage";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";
import type { Sprite } from "@ddt/flash/display/Sprite";

export class LayerManager {
  declare _stageTopLayer: SpriteLayer;
  declare _stageDynamicLayer: SpriteLayer;
  declare _stageBottomLayer: SpriteLayer;
  declare _gameTopLayer: SpriteLayer;
  declare _gameDynamicLayer: SpriteLayer;
  declare _gameUILayer: SpriteLayer;
  declare _gameBaseLayer: SpriteLayer;
  declare _gameBottomLayer: SpriteLayer;

  static readonly STAGE_TOP_LAYER: number = 0;
  static readonly STAGE_DYANMIC_LAYER: number = 1;
  static readonly GAME_TOP_LAYER: number = 2;
  static readonly GAME_DYNAMIC_LAYER: number = 3;
  static readonly GAME_UI_LAYER: number = 4;
  static readonly GAME_BASE_LAYER: number = 5;
  static readonly GAME_BOTTOM_LAYER: number = 6;
  static readonly STAGE_BOTTOM_LAYER: number = 7;
  static readonly NONE_BLOCKGOUND: number = 0;
  static readonly BLCAK_BLOCKGOUND: number = 1;
  static readonly ALPHA_BLOCKGOUND: number = 2;
  static _instance: LayerManager = null;

  constructor() {
    $init(this);
  }

  static get Instance(): LayerManager {
    if (LayerManager._instance == null) {
      LayerManager._instance = new LayerManager();
    }
    return LayerManager._instance;
  }

  setup(param1: Stage): void {
    this._stageTopLayer = new SpriteLayer();
    this._stageDynamicLayer = new SpriteLayer();
    this._stageBottomLayer = new SpriteLayer(true);
    this._gameTopLayer = new SpriteLayer();
    this._gameDynamicLayer = new SpriteLayer();
    this._gameUILayer = new SpriteLayer();
    this._gameBaseLayer = new SpriteLayer();
    this._gameBottomLayer = new SpriteLayer();
    param1.addChild(this._stageBottomLayer);
    param1.addChild(this._stageDynamicLayer);
    param1.addChild(this._stageTopLayer);
    this._gameDynamicLayer.autoClickTotop = true;
    this._stageBottomLayer.addChild(this._gameBottomLayer);
    this._stageBottomLayer.addChild(this._gameBaseLayer);
    this._stageBottomLayer.addChild(this._gameUILayer);
    this._stageBottomLayer.addChild(this._gameDynamicLayer);
    this._stageBottomLayer.addChild(this._gameTopLayer);
  }

  getLayerByType(param1: number): SpriteLayer {
    param1 |= 0;
    switch (param1) {
      case LayerManager.STAGE_TOP_LAYER:
        return this._stageTopLayer;
      case LayerManager.STAGE_DYANMIC_LAYER:
        return this._stageDynamicLayer;
      case LayerManager.GAME_TOP_LAYER:
        return this._gameTopLayer;
      case LayerManager.GAME_DYNAMIC_LAYER:
        return this._gameDynamicLayer;
      case LayerManager.GAME_BASE_LAYER:
        return this._gameBaseLayer;
      case LayerManager.GAME_BOTTOM_LAYER:
        return this._gameBottomLayer;
      case LayerManager.GAME_UI_LAYER:
        return this._gameUILayer;
      case LayerManager.STAGE_BOTTOM_LAYER:
        return this._stageBottomLayer;
      default:
        return null;
    }
  }

  addToLayer(param1: DisplayObject, param2: number, param3: boolean = false, param4: number = 0, param5: boolean = true): void {
    param2 |= 0; param4 |= 0;
    var _loc7_: Rectangle = null;
    _loc7_ = null;
    var _loc6_: SpriteLayer = this.getLayerByType(param2);
    if (param3) {
      if ($is(param1, Component)) {
        param1.x = (StageReferance.stageWidth - param1.width) / 2;
        param1.y = (StageReferance.stageHeight - param1.height) / 2;
      }
      else {
        _loc7_ = DisplayUtils.getVisibleSize(param1);
        param1.x = (StageReferance.stageWidth - _loc7_.width) / 2;
        param1.y = (StageReferance.stageHeight - _loc7_.height) / 2;
      }
    }
    _loc6_.addTolayer(param1, param4, param5);
  }

  clearnStageDynamic(): void {
    this.cleanSprite(this._stageDynamicLayer);
  }

  clearnGameDynamic(): void {
    this.cleanSprite(this._gameDynamicLayer);
  }

  cleanSprite(param1: Sprite): void {
    var _loc2_: DisplayObject = null;
    while (param1.numChildren > 0) {
      _loc2_ = param1.getChildAt(0);
      ObjectUtils.disposeObject(_loc2_);
    }
  }

  get backGroundInParent(): boolean {
    if (!this._stageTopLayer.backGroundInParent && !this._stageDynamicLayer.backGroundInParent && !this._stageBottomLayer.backGroundInParent && !this._gameTopLayer.backGroundInParent && !this._gameDynamicLayer.backGroundInParent && !this._gameUILayer.backGroundInParent && !this._gameBaseLayer.backGroundInParent && !this._gameBottomLayer.backGroundInParent) {
      return false;
    }
    return true;
  }

}
$class(LayerManager, "com.pickgliss.ui.LayerManager", {
  fields(this: LayerManager) {
    this._stageTopLayer ??= null;
    this._stageDynamicLayer ??= null;
    this._stageBottomLayer ??= null;
    this._gameTopLayer ??= null;
    this._gameDynamicLayer ??= null;
    this._gameUILayer ??= null;
    this._gameBaseLayer ??= null;
    this._gameBottomLayer ??= null;
  },
  describe: "a:backGroundInParent:Boolean:readonly",
});
