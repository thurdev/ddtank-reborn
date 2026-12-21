// Gerado de `store/StrengthDataManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { BaseLoader } from "../com/pickgliss/loader/BaseLoader";
import { LoaderManager } from "../com/pickgliss/loader/LoaderManager";
import { PathManager } from "../ddt/manager/PathManager";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { StrengthenDataAnalyzer } from "./analyze/StrengthenDataAnalyzer";
import { LoaderEvent } from "../com/pickgliss/loader/LoaderEvent";
import { AlertManager } from "../com/pickgliss/ui/AlertManager";
import { FrameEvent } from "../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../ddt/manager/SoundManager";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { Event } from "@ddt/flash/events/Event";
import { StoreIIEvent } from "./events/StoreIIEvent";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";
import type { BaseAlerFrame } from "../com/pickgliss/ui/controls/alert/BaseAlerFrame";

export class StrengthDataManager extends EventDispatcher {
  declare _strengthData: Dictionary[];
  declare autoFusion: boolean;

  static _instance: StrengthDataManager = null;
  static readonly FUSIONFINISH: string = "fusionFinish";

  constructor(param1: IEventDispatcher = null) {
    super(param1);
    $init(this);
    this.loadStrengthenLevel();
  }

  static get instance(): StrengthDataManager {
    if (StrengthDataManager._instance == null) {
      StrengthDataManager._instance = new StrengthDataManager();
    }
    return StrengthDataManager._instance;
  }

  setup(): void {
  }

  loadStrengthenLevel(): void {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("ItemStrengthenData.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("store.view.fusion.LoadStrengthenListError");
    _loc1_.analyzer = new StrengthenDataAnalyzer($m(this, "__searchResult"));
    LoaderManager.Instance.startLoad(_loc1_);
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
  }

  __searchResult(param1: StrengthenDataAnalyzer): void {
    this._strengthData = param1._strengthData;
  }

  __onLoadError(param1: LoaderEvent): void {
    var _loc2_: string = param1.loader.loadErrorMessage;
    if (param1.loader.analyzer) {
      _loc2_ = param1.loader.loadErrorMessage + "\n" + param1.loader.analyzer.message;
    }
    var _loc3_: BaseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("alert"), param1.loader.loadErrorMessage, LanguageMgr.GetTranslation("tank.view.bagII.baglocked.sure"));
    _loc3_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponse"));
  }

  __onAlertResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    param1.currentTarget.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponse"));
    ObjectUtils.disposeObject(param1.currentTarget);
  }

  getRecoverDongAddition(param1: number, param2: number): number {
    param1 |= 0; param2 |= 0;
    return Number(this._strengthData[param2].get(param1));
  }

  fusionFinish(): void {
    this.dispatchEvent(new Event(StrengthDataManager.FUSIONFINISH));
  }

  exaltFinish(): void {
    this.dispatchEvent(new StoreIIEvent(StoreIIEvent.EXALT_FINISH));
  }

  exaltFail(param1: number = 0): void {
    param1 |= 0;
    this.dispatchEvent(new StoreIIEvent(StoreIIEvent.EXALT_FAIL, param1));
  }

}
$class(StrengthDataManager, "store.StrengthDataManager", {
  fields(this: StrengthDataManager) {
    this._strengthData ??= null;
    this.autoFusion ??= false;
  },
  describe: "v:_strengthData:__AS3__.vec::Vector.<flash.utils::Dictionary>;v:autoFusion:Boolean",
});
