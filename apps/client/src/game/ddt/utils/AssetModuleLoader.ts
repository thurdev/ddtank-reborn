// Gerado de `ddt/utils/AssetModuleLoader.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, $statics } from "@ddt/flash/as3";
import { QueueLoaderUtil } from "./QueueLoaderUtil";
import { DictionaryData } from "../../road7th/data/DictionaryData";
import { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";
import { PathManager } from "../manager/PathManager";
import { LoaderManager } from "../../com/pickgliss/loader/LoaderManager";
import { XMLNativeAnalyzer } from "../../com/pickgliss/loader/XMLNativeAnalyzer";
import type { Event } from "@ddt/flash/events/Event";

export class AssetModuleLoader {
  static readonly UI_TYPE: number = 1;
  static readonly XML_TYPE: number = 2;
  static readonly SWF_TYPE: number = 4;
  static readonly XML_SWF_TYPE: number = 6;
  static readonly UI_SWF_TYPE: number = 5;
  static readonly UI_XML_TYPE: number = 3;
  static readonly UI_XML_SWF_TYPE: number = 7;
  declare static _loaderQueue: QueueLoaderUtil;
  declare static _loaderData: DictionaryData;
  declare static _loaderList: BaseLoader[];
  static _call: Function = null;
  static _params: any[] = null;

  constructor() {
    $init(this);
  }

  static addModelLoader(_arg_1: string, _arg_2: number): void {
    _arg_2 |= 0;
    var _local_3: BaseLoader[] = AssetModuleLoader.getLoaderResList(_arg_1, _arg_2);
    AssetModuleLoader._loaderList = AssetModuleLoader._loaderList.concat(_local_3);
  }

  static addRequestLoader(_arg_1: BaseLoader, _arg_2: boolean = false): void {
    if (_arg_2) {
      AssetModuleLoader._loaderData.remove(_arg_1.id);
    }
    AssetModuleLoader._loaderList.push(_arg_1);
  }

  static startLoader(_arg_1: Function = null, _arg_2: any[] = null, _arg_3: boolean = true): void {
    var _local_6: number = 0;
    var _local_4: any = null;
    AssetModuleLoader._loaderQueue.reset();
    AssetModuleLoader._call = _arg_1;
    AssetModuleLoader._params = _arg_2;
    var _local_5: number = AssetModuleLoader._loaderList.length;
    _local_6 = 0;
    while (_local_6 < _local_5) {
      _local_4 = $as(AssetModuleLoader._loaderList[_local_6], BaseLoader);
      if (_local_4 == null) {
        throw new Error("AssetModelLoader :: 加载项类型错误！请检查");
      }
      if (!AssetModuleLoader._loaderData.hasKey(_local_4.id)) {
        AssetModuleLoader._loaderQueue.addLoader(_local_4);
      }
      _local_6++;
    }
    AssetModuleLoader._loaderList.splice(0, AssetModuleLoader._loaderList.length);
    if (AssetModuleLoader._loaderQueue.length <= 0) {
      if (AssetModuleLoader._call()) {
        AssetModuleLoader._call.apply(null, AssetModuleLoader._params);
      }
    }
    else {
      AssetModuleLoader._loaderQueue.addEventListener("complete", $m(AssetModuleLoader, "__onLoadComplete"));
      AssetModuleLoader._loaderQueue.addEventListener("close", $m(AssetModuleLoader, "__onLoadClose"));
      AssetModuleLoader._loaderQueue.start(_arg_3);
    }
  }

  static getLoaderResList(_arg_1: string, _arg_2: number): BaseLoader[] {
    _arg_2 |= 0;
    var _local_4: any = null;
    var _local_3: BaseLoader[] = [];
    if (PathManager.FLASHSITE == null || PathManager.FLASHSITE == "") {
      if (_arg_2 >> 1 & 1) {
        _local_4 = LoaderManager.Instance.creatLoader(PathManager.getUIConfigPath(_arg_1), 2);
        _local_4.analyzer = new XMLNativeAnalyzer(null);
        _local_3.push(_local_4);
      }
    }
    if (_arg_2 >> 0 & 1) {
      _local_3.push(LoaderManager.Instance.creatLoader(PathManager.getMornUIPath(_arg_1), 8));
    }
    if (_arg_2 >> 2 & 1) {
      _local_3.push(LoaderManager.Instance.creatLoader(PathManager.getSwfPath(_arg_1), 4));
    }
    return _local_3;
  }

  static __onLoadComplete(_arg_1: Event): void {
    var _local_2: number = 0;
    _local_2 = 0;
    while (_local_2 < AssetModuleLoader._loaderQueue.loaders.length) {
      if (AssetModuleLoader._loaderQueue.loaders[_local_2].isComplete) {
        AssetModuleLoader._loaderData.add(AssetModuleLoader._loaderQueue.loaders[_local_2].id, true);
      }
      _local_2++;
    }
    AssetModuleLoader._loaderQueue.removeEventListener("complete", $m(AssetModuleLoader, "__onLoadComplete"));
    AssetModuleLoader._loaderQueue.removeEventListener("close", $m(AssetModuleLoader, "__onLoadClose"));
    if (AssetModuleLoader._call()) {
      AssetModuleLoader._call.apply(null, AssetModuleLoader._params);
    }
  }

  static __onLoadClose(_arg_1: Event): void {
    AssetModuleLoader._loaderQueue.removeEventListener("complete", $m(AssetModuleLoader, "__onLoadComplete"));
    AssetModuleLoader._loaderQueue.removeEventListener("close", $m(AssetModuleLoader, "__onLoadClose"));
  }

  static startCodeLoader(param1: Function = null, param2: any[] = null, param3: boolean = true, param4: string = "2.png", param5: string = "DDT_Core"): void {
    AssetModuleLoader.startLoader(param1, param2, param3);
  }

}
$class(AssetModuleLoader, "ddt.utils.AssetModuleLoader");
$statics(AssetModuleLoader, ["_loaderQueue","_loaderData","_loaderList"], () => {
  AssetModuleLoader._loaderQueue = new QueueLoaderUtil();
  AssetModuleLoader._loaderData = new DictionaryData();
  AssetModuleLoader._loaderList = [];
});
