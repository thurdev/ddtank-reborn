// Gerado de `ddt/manager/EdictumManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { SocketManager } from "./SocketManager";
import { CrazyTankSocketEvent } from "../events/CrazyTankSocketEvent";
import { SharedManager } from "./SharedManager";
import { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";
import { LoaderManager } from "../../com/pickgliss/loader/LoaderManager";
import { LanguageMgr } from "./LanguageMgr";
import { LoadEdictumAnalyze } from "../data/analyze/LoadEdictumAnalyze";
import { PathManager } from "./PathManager";
import { StateManager } from "./StateManager";
import { StateType } from "../states/StateType";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import type { DictionaryData } from "../../road7th/data/DictionaryData";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";
import type { PackageIn } from "../../road7th/comm/PackageIn";
import type { EdictumFrame } from "../view/edictum/EdictumFrame";

export class EdictumManager extends EventDispatcher {
  declare unShowArr: any[];
  declare edictumDataList: DictionaryData;

  static _instance: EdictumManager = null;

  constructor(param1: IEventDispatcher = null) {
    super();
    $init(this);
  }

  static get Instance(): EdictumManager {
    if (EdictumManager._instance == null) {
      EdictumManager._instance = new EdictumManager();
    }
    return EdictumManager._instance;
  }

  setup(): void {
    this.initEvents();
  }

  initEvents(): void {
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.EDICTUM_GET_VERSION, $m(this, "__getEdictumVersion"));
  }

  __getEdictumVersion(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: number = _loc2_.readInt();
    var _loc4_: any[] = new Array();
    var _loc5_: number = 0;
    while (_loc5_ < _loc3_) {
      _loc4_.push(_loc2_.readInt());
      _loc5_++;
    }
    this.__checkVersion(_loc4_);
  }

  __checkVersion(param1: any[]): void {
    var _loc2_: string = SharedManager.Instance.edictumVersion;
    var _loc3_: any[] = new Array();
    var _loc4_: number = 0;
    while (_loc4_ < param1.length) {
      if (_loc2_.indexOf(param1[_loc4_].toString()) != -1) {
        _loc3_.push(param1[_loc4_]);
      }
      else {
        this.unShowArr.push(param1[_loc4_]);
      }
      _loc4_++;
    }
    SharedManager.Instance.edictumVersion = _loc3_.join("|");
    if (this.unShowArr.length > 0) {
      this.__loadEdictumData();
    }
  }

  __loadEdictumData(): void {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoaderOriginal(this.__getURL(), BaseLoader.REQUEST_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.LoadingBuddyListFailure");
    _loc1_.analyzer = new LoadEdictumAnalyze($m(this, "__returnWebSiteInfoHandler"));
    LoaderManager.Instance.startLoad(_loc1_);
  }

  __returnWebSiteInfoHandler(param1: LoadEdictumAnalyze): void {
    this.edictumDataList = param1.edictumDataList;
    this.showEdictum();
  }

  __getURL(): string {
    return PathManager.solveRequestPath("GMTipAllByIDs.ashx?ids=" + this.unShowArr.join(","));
  }

  showEdictum(): void {
    if (this.unShowArr.length == 0 || this.edictumDataList == null || this.edictumDataList.get(this.unShowArr[0]) == null || StateManager.currentStateType != StateType.MAIN) {
      return;
    }
    var _loc1_: EdictumFrame = ComponentFactory.Instance.creatComponentByStylename("edictum.EdictumFrame");
    var _loc2_: number = int(this.unShowArr.shift());
    _loc1_.data = this.edictumDataList.get(_loc2_);
    SharedManager.Instance.edictumVersion = SharedManager.Instance.edictumVersion + "," + _loc2_;
    _loc1_.show();
  }

}
$class(EdictumManager, "ddt.manager.EdictumManager", {
  fields(this: EdictumManager) {
    this.unShowArr ??= null;
    this.edictumDataList ??= null;
    this.unShowArr = new Array();
  },
});
