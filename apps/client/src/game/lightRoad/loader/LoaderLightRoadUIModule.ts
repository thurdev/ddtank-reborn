// Gerado de `lightRoad/loader/LoaderLightRoadUIModule.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { UIModuleSmallLoading } from "../../ddt/view/UIModuleSmallLoading";
import { UIModuleLoader } from "../../com/pickgliss/loader/UIModuleLoader";
import { UIModuleEvent } from "../../com/pickgliss/events/UIModuleEvent";
import { UIModuleTypes } from "../../ddt/data/UIModuleTypes";

export class LoaderLightRoadUIModule extends Frame {
  declare _func: Function;
  declare _funcParams: any[];
  declare _LoadResourseOK: boolean;

  static _instance: LoaderLightRoadUIModule = null;

  constructor(param1: PrivateClass) {
    super();
    if (param1 == null) {
      throw new Error("错误：LoaderLightRoadUIModule类属于单例，请使用本类的istance获取实例");
    }
  }

  static get Instance(): LoaderLightRoadUIModule {
    if (LoaderLightRoadUIModule._instance == null) {
      LoaderLightRoadUIModule._instance = new LoaderLightRoadUIModule(new PrivateClass());
    }
    return LoaderLightRoadUIModule._instance;
  }

  loadUIModule(param1: Function = null, param2: any[] = null): void {
    this._func = param1;
    this._funcParams = param2;
    if (!this._LoadResourseOK) {
      UIModuleSmallLoading.Instance.progress = 0;
      UIModuleSmallLoading.Instance.show();
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "loadCompleteHandler"));
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "onUimoduleLoadProgress"));
      UIModuleLoader.Instance.addUIModuleImp(UIModuleTypes.LIGHTROAD);
    }
    else {
      if (null != this._func) {
        this._func.apply(null, this._funcParams);
      }
      this._func = null;
      this._funcParams = null;
    }
  }

  loadCompleteHandler(param1: UIModuleEvent): void {
    this._LoadResourseOK = true;
    if (param1.module == UIModuleTypes.LIGHTROAD) {
      UIModuleSmallLoading.Instance.hide();
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "loadCompleteHandler"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "onUimoduleLoadProgress"));
      if (null != this._func) {
        this._func.apply(null, this._funcParams);
      }
      this._func = null;
      this._funcParams = null;
    }
  }

  onUimoduleLoadProgress(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.CHRISTMAS) {
      UIModuleSmallLoading.Instance.progress = int(param1.loader.progress * 100);
    }
  }

}
$class(LoaderLightRoadUIModule, "lightRoad.loader.LoaderLightRoadUIModule", {
  fields(this: LoaderLightRoadUIModule) {
    this._func ??= null;
    this._funcParams ??= null;
    this._LoadResourseOK = false;
  },
});

class PrivateClass {
  constructor() {
    $init(this);
  }

}
$class(PrivateClass, "lightRoad.loader.PrivateClass");
