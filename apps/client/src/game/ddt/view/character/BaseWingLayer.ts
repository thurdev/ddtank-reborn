// Gerado de `ddt/view/character/BaseWingLayer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, $pre, Class } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ILayer } from "./ILayer";
import { ClassUtils } from "../../../com/pickgliss/utils/ClassUtils";
import { LoaderManager } from "../../../com/pickgliss/loader/LoaderManager";
import { BaseLoader } from "../../../com/pickgliss/loader/BaseLoader";
import { LoaderEvent } from "../../../com/pickgliss/loader/LoaderEvent";
import { PathManager } from "../../manager/PathManager";
import type { ItemTemplateInfo } from "../../data/goods/ItemTemplateInfo";
import type { ModuleLoader } from "../../../com/pickgliss/loader/ModuleLoader";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class BaseWingLayer extends Sprite {
  declare _info: ItemTemplateInfo;
  declare _callBack: Function;
  declare _loader: ModuleLoader;
  declare _showType: number;
  declare _wing: MovieClip;
  declare _isComplete: boolean;

  static readonly SHOW_WING: number = 0;
  static readonly GAME_WING: number = 1;

  constructor(param1: ItemTemplateInfo, param2: number = 0) {
    param2 |= 0;
    var $pre__info: ItemTemplateInfo = null;
    $pre__info = param1;
    super(...$pre(new.target, { "_info": $pre__info }, []) as []);
    $init(this);
    this._showType = param2;
  }

  initLoader(): void {
    if (!ClassUtils.uiSourceDomain.hasDefinition("wing_" + this.getshowTypeString() + "_" + this.info.TemplateID)) {
      this._loader = LoaderManager.Instance.creatLoader(this.getUrl(), BaseLoader.MODULE_LOADER);
      this._loader.addEventListener(LoaderEvent.COMPLETE, $m(this, "__sourceComplete"));
      LoaderManager.Instance.startLoad(this._loader);
    }
    else {
      this.__sourceComplete();
    }
  }

  __sourceComplete(param1: LoaderEvent = null): void {
    var _loc2_: any = null;
    if (this.info == null) {
      return;
    }
    if (this._loader) {
      this._loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__sourceComplete"));
    }
    if (param1 != null && !param1.loader.isSuccess) {
      this._wing = null;
    }
    else {
      _loc2_ = $as(ClassUtils.uiSourceDomain.getDefinition("wing_" + this.getshowTypeString() + "_" + this.info.TemplateID), "Class");
      this._wing = new _loc2_();
    }
    this._isComplete = true;
    if (this._callBack != null) {
      this._callBack(this);
    }
  }

  setColor(param1: any): boolean {
    return false;
  }

  get info(): ItemTemplateInfo {
    return this._info;
  }

  set info(param1: ItemTemplateInfo) {
    this._info = param1;
  }

  getContent(): DisplayObject {
    return this._wing;
  }

  dispose(): void {
    if (this._loader) {
      this._loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__sourceComplete"));
      this._loader = null;
    }
    this._wing = null;
    this._callBack = null;
    this._info = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  load(param1: Function): void {
    this._callBack = param1;
    this.initLoader();
  }

  loadLayerComplete(): void {
  }

  set currentEdit(param1: number) {
    param1 |= 0;
  }

  get currentEdit(): number {
    return 0;
  }

  get width(): number {
    return 0;
  }

  get height(): number {
    return 0;
  }

  getUrl(): string {
    return PathManager.soloveWingPath(this.info.Pic);
  }

  getshowTypeString(): string {
    if (this._showType == 0) {
      return "show";
    }
    return "game";
  }

  get isComplete(): boolean {
    return this._isComplete;
  }

  set width(value: any) { super.width = value; }
  set height(value: any) { super.height = value; }
}
$class(BaseWingLayer, "ddt.view.character.BaseWingLayer", {
  implements: [ILayer],
  fields(this: BaseWingLayer) {
    this._info ??= null;
    this._callBack ??= null;
    this._loader ??= null;
    this._showType = 0;
    this._wing ??= null;
    this._isComplete ??= false;
  },
  describe: "a:info:ddt.data.goods::ItemTemplateInfo:readwrite;a:currentEdit:int:readwrite;a:width:Number:readonly;a:height:Number:readonly;a:isComplete:Boolean:readonly",
});
