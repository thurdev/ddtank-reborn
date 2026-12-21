// Gerado de `ddt/view/character/SinpleLightLayer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, Class, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ILayer } from "./ILayer";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { ClassUtils } from "../../../com/pickgliss/utils/ClassUtils";
import { LoaderManager } from "../../../com/pickgliss/loader/LoaderManager";
import { BaseLoader } from "../../../com/pickgliss/loader/BaseLoader";
import { LoaderEvent } from "../../../com/pickgliss/loader/LoaderEvent";
import { PathManager } from "../../manager/PathManager";
import type { ModuleLoader } from "../../../com/pickgliss/loader/ModuleLoader";
import type { ItemTemplateInfo } from "../../data/goods/ItemTemplateInfo";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class SinpleLightLayer extends Sprite {
  declare _light: MovieClip;
  declare _type: number;
  declare _callBack: Function;
  declare _loader: ModuleLoader;
  declare _nimbus: number;
  declare _isComplete: boolean;

  constructor(param1: number, param2: number = 0) {
    param1 |= 0; param2 |= 0;
    super();
    $init(this);
    this._nimbus = param1;
    this._type = param2;
  }

  load(param1: Function): void {
    this._callBack = param1;
    this.initLoader();
  }

  initLoader(): void {
    if (this._nimbus < 100) {
      return;
    }
    if (!ClassUtils.uiSourceDomain.hasDefinition("game.crazyTank.view.light.SinpleLightAsset_" + this.getId())) {
      this._loader = LoaderManager.Instance.creatLoader(this.getUrl(), BaseLoader.MODULE_LOADER);
      this._loader.addEventListener(LoaderEvent.COMPLETE, $m(this, "__sourceComplete"));
      LoaderManager.Instance.startLoad(this._loader);
    }
    else {
      this.__sourceComplete();
    }
  }

  getId(): string {
    var _loc1_: number = int(this._nimbus / 100);
    return _loc1_.toString();
  }

  __sourceComplete(param1: LoaderEvent = null): void {
    var _loc2_: any = null;
    if (this._loader) {
      this._loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__sourceComplete"));
    }
    if (param1 != null && !param1.loader.isSuccess) {
      this._light = null;
    }
    else {
      _loc2_ = $as(ClassUtils.uiSourceDomain.getDefinition("game.crazyTank.view.light.SinpleLightAsset_" + this.getId()), "Class");
      this._light = $as(new _loc2_(), MovieClip);
    }
    this._isComplete = true;
    if (this._callBack != null) {
      this._callBack(this);
    }
  }

  getUrl(): string {
    return PathManager.soloveSinpleLightPath(this.getId());
  }

  getshowTypeString(): string {
    if (this._type == 0) {
      return "show";
    }
    return "game";
  }

  get info(): ItemTemplateInfo {
    return null;
  }

  set info(param1: ItemTemplateInfo) {
  }

  getContent(): DisplayObject {
    return this._light;
  }

  dispose(): void {
    if (this._light && this._light.parent) {
      this._light.parent.removeChild(this._light);
    }
    this._light = null;
    this._callBack = null;
    if (this._loader) {
      this._loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__sourceComplete"));
    }
    this._loader = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  set currentEdit(param1: number) {
    param1 |= 0;
  }

  get currentEdit(): number {
    return 0;
  }

  setColor(param1: any): boolean {
    return false;
  }

  get isComplete(): boolean {
    return this._isComplete;
  }

}
$class(SinpleLightLayer, "ddt.view.character.SinpleLightLayer", {
  implements: [ILayer],
  fields(this: SinpleLightLayer) {
    this._light ??= null;
    this._type ??= 0;
    this._callBack ??= null;
    this._loader ??= null;
    this._nimbus ??= 0;
    this._isComplete ??= false;
  },
  describe: "a:info:ddt.data.goods::ItemTemplateInfo:readwrite;a:currentEdit:int:readwrite;a:isComplete:Boolean:readonly",
});
