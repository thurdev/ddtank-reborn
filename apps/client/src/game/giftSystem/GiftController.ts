// Gerado de `giftSystem/GiftController.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $init, $m } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { SocketManager } from "../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../ddt/events/CrazyTankSocketEvent";
import { BagAndInfoManager } from "../bagAndInfo/BagAndInfoManager";
import { Event } from "@ddt/flash/events/Event";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { GiftEvent } from "./GiftEvent";
import { RequestVairableCreater } from "../ddt/utils/RequestVairableCreater";
import { BaseLoader } from "../com/pickgliss/loader/BaseLoader";
import { LoaderManager } from "../com/pickgliss/loader/LoaderManager";
import { PathManager } from "../ddt/manager/PathManager";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { RecordAnalyzer } from "./analyze/RecordAnalyzer";
import { LoaderEvent } from "../com/pickgliss/loader/LoaderEvent";
import { AlertManager } from "../com/pickgliss/ui/AlertManager";
import { FrameEvent } from "../com/pickgliss/events/FrameEvent";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { LeavePageManager } from "../ddt/manager/LeavePageManager";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import type { RecordInfo } from "./data/RecordInfo";
import type { BaseAlerFrame } from "../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import type { ClearingInterface } from "./view/ClearingInterface";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";
import type { URLVariables } from "@ddt/flash/net/URLVariables";
import type { ShopItemInfo } from "../ddt/data/goods/ShopItemInfo";

export class GiftController extends EventDispatcher {
  declare _recordInfo: RecordInfo;
  declare _rebackName: string;
  declare _alertFrame: BaseAlerFrame;
  declare _canActive: boolean;
  declare _path: string;
  declare _inChurch: boolean;
  declare _CI: ClearingInterface;

  static readonly RECEIVEDPATH: string = "GiftRecieveLog.ashx";
  static readonly SENDEDPATH: string = "GiftSendLog.ashx";
  static _instance: GiftController = null;

  constructor(param1: IEventDispatcher = null) {
    super(param1);
    $init(this);
    this.initEvent();
  }

  static get Instance(): GiftController {
    if (GiftController._instance == null) {
      GiftController._instance = new GiftController();
    }
    return GiftController._instance;
  }

  get canActive(): boolean {
    return this._canActive;
  }

  set canActive(param1: boolean) {
    this._canActive = param1;
  }

  get inChurch(): boolean {
    return this._inChurch;
  }

  set inChurch(param1: boolean) {
    this._inChurch = param1;
  }

  initEvent(): void {
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.USER_SEND_GIFTS, $m(this, "__sendStatus"));
    BagAndInfoManager.Instance.addEventListener(Event.CLOSE, $m(this, "__bagCloseHandler"));
  }

  __sendStatus(param1: CrazyTankSocketEvent): void {
    var _loc2_: boolean = param1.pkg.readBoolean();
    if (_loc2_) {
      this.loadRecord(GiftController.SENDEDPATH, PlayerManager.Instance.Self.ID);
    }
    this.dispatchEvent(new GiftEvent(GiftEvent.SEND_GIFT_RETURN, _loc2_.toString()));
  }

  loadRecord(param1: string, param2: number): void {
    param2 |= 0;
    this._path = param1;
    var _loc3_: URLVariables = RequestVairableCreater.creatWidthKey(true);
    $dset(_loc3_, "userID", param2);
    var _loc4_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath(param1), BaseLoader.COMPRESS_REQUEST_LOADER, _loc3_);
    _loc4_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.giftSystem.loadRecord.error");
    _loc4_.analyzer = new RecordAnalyzer($m(this, "__setupRecord"));
    _loc4_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    LoaderManager.Instance.startLoad(_loc4_);
  }

  get recordInfo(): RecordInfo {
    return this._recordInfo;
  }

  __setupRecord(param1: RecordAnalyzer): void {
    this._recordInfo = param1.info;
    this.dispatchEvent(new GiftEvent(GiftEvent.LOAD_RECORD_COMPLETE, this._path));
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
    param1.currentTarget.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponse"));
    ObjectUtils.disposeObject(param1.currentTarget);
    LeavePageManager.leaveToLoginPath();
  }

  get rebackName(): string {
    return this._rebackName;
  }

  set rebackName(param1: string) {
    if (this._rebackName == param1) {
      return;
    }
    this._rebackName = param1;
  }

  RebackClick(param1: string): void {
    this.rebackName = param1;
    this._alertFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("ddt.giftSystem.RebackMenu.alert", this.rebackName), LanguageMgr.GetTranslation("ok"), "", false, true, false, LayerManager.ALPHA_BLOCKGOUND);
    this._alertFrame.addEventListener(FrameEvent.RESPONSE, $m(this, "__responsehandler"));
  }

  __responsehandler(param1: FrameEvent): void {
    if (this._alertFrame) {
      this._alertFrame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responsehandler"));
      this._alertFrame.dispose();
      this._alertFrame = null;
      this.dispatchEvent(new GiftEvent(GiftEvent.REBACK_GIFT));
    }
  }

  openClearingInterface(param1: ShopItemInfo): void {
    this._CI = null;
    this._CI = ComponentFactory.Instance.creatComponentByStylename("ClearingInterface");
    this._CI.setName(this._rebackName);
    this._CI.info = param1;
    LayerManager.Instance.addToLayer(this._CI, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  __bagCloseHandler(param1: Event): void {
    if (this._alertFrame) {
      this._alertFrame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responsehandler"));
      this._alertFrame.dispose();
      this._alertFrame = null;
    }
  }

}
$class(GiftController, "giftSystem.GiftController", {
  fields(this: GiftController) {
    this._recordInfo ??= null;
    this._rebackName = "";
    this._alertFrame ??= null;
    this._canActive ??= false;
    this._path ??= null;
    this._inChurch ??= false;
    this._CI ??= null;
  },
  describe: "a:canActive:Boolean:readwrite;a:inChurch:Boolean:readwrite;a:recordInfo:giftSystem.data::RecordInfo:readonly;a:rebackName:String:readwrite",
});
