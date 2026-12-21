// Gerado de `ddt/view/sceneCharacter/SceneCharacterLoaderHead.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { SceneCharacterLayer } from "./SceneCharacterLayer";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { ItemManager } from "../../manager/ItemManager";
import { BlendMode } from "@ddt/flash/display/BlendMode";
import type { PlayerInfo } from "../../data/player/PlayerInfo";
import type { ILayer } from "../character/ILayer";

export class SceneCharacterLoaderHead {
  declare _loaders: SceneCharacterLayer[];
  declare _recordStyle: any[];
  declare _recordColor: any[];
  declare _content: BitmapData;
  declare _completeCount: number;
  declare _playerInfo: PlayerInfo;
  declare _isAllLoadSucceed: boolean;
  declare _callBack: Function;

  constructor(param1: PlayerInfo) {
    $init(this);
    this._playerInfo = param1;
  }

  load(param1: Function = null): void {
    this._callBack = param1;
    if (this._playerInfo == null || this._playerInfo.Style == null) {
      return;
    }
    this.initLoaders();
    var _loc2_: number = this._loaders.length;
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_) {
      this._loaders[_loc3_].load($m(this, "layerComplete"));
      _loc3_++;
    }
  }

  initLoaders(): void {
    this._loaders = [];
    this._recordStyle = this._playerInfo.Style.split(",");
    this._recordColor = this._playerInfo.Colors.split(",");
    this._loaders.push(new SceneCharacterLayer(ItemManager.Instance.getTemplateById(int(this._recordStyle[5].split("|")[0])), this._recordColor[5]));
    this._loaders.push(new SceneCharacterLayer(ItemManager.Instance.getTemplateById(int(this._recordStyle[2].split("|")[0])), this._recordColor[2]));
    this._loaders.push(new SceneCharacterLayer(ItemManager.Instance.getTemplateById(int(this._recordStyle[3].split("|")[0])), this._recordColor[3]));
  }

  drawCharacter(): void {
    var _loc4_: SceneCharacterLayer = null;
    var _loc1_: number = this._loaders[0].width;
    var _loc2_: number = this._loaders[0].height;
    if (_loc1_ == 0 || _loc2_ == 0) {
      return;
    }
    this._content = new BitmapData(_loc1_, _loc2_, true, 0);
    var _loc3_: number = 0;
    while (_loc3_ < this._loaders.length) {
      _loc4_ = this._loaders[_loc3_];
      if (!_loc4_.isAllLoadSucceed) {
        this._isAllLoadSucceed = false;
      }
      this._content.draw(_loc4_.getContent(), null, null, BlendMode.NORMAL);
      _loc3_++;
    }
  }

  layerComplete(param1: ILayer): void {
    var _loc2_: boolean = true;
    var _loc3_: number = 0;
    while (_loc3_ < this._loaders.length) {
      if (!this._loaders[_loc3_].isComplete) {
        _loc2_ = false;
      }
      _loc3_++;
    }
    if (_loc2_) {
      this.drawCharacter();
      this.loadComplete();
    }
  }

  loadComplete(): void {
    if (this._callBack != null) {
      this._callBack(this, this._isAllLoadSucceed);
    }
  }

  getContent(): any[] {
    return [this._content];
  }

  dispose(): void {
    if (this._loaders == null) {
      return;
    }
    var _loc1_: number = 0;
    while (_loc1_ < this._loaders.length) {
      this._loaders[_loc1_].dispose();
      _loc1_++;
    }
    this._loaders = null;
    this._recordStyle = null;
    this._recordColor = null;
    this._playerInfo = null;
    this._callBack = null;
  }

}
$class(SceneCharacterLoaderHead, "ddt.view.sceneCharacter.SceneCharacterLoaderHead", {
  fields(this: SceneCharacterLoaderHead) {
    this._loaders ??= null;
    this._recordStyle ??= null;
    this._recordColor ??= null;
    this._content ??= null;
    this._completeCount ??= 0;
    this._playerInfo ??= null;
    this._isAllLoadSucceed = true;
    this._callBack ??= null;
  },
});
