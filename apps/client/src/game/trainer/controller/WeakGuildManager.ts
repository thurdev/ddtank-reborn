// Gerado de `trainer/controller/WeakGuildManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { PathManager } from "../../ddt/manager/PathManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { Step } from "../data/Step";
import { PlayerPropertyEvent } from "../../ddt/events/PlayerPropertyEvent";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { URLVariables } from "@ddt/flash/net/URLVariables";
import { URLRequest } from "@ddt/flash/net/URLRequest";
import { URLRequestMethod } from "@ddt/flash/net/URLRequestMethod";
import { URLLoader } from "@ddt/flash/net/URLLoader";
import { MovieClipWrapper } from "../../road7th/utils/MovieClipWrapper";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ClassUtils } from "../../com/pickgliss/utils/ClassUtils";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { UIModuleSmallLoading } from "../../ddt/view/UIModuleSmallLoading";
import { Event } from "@ddt/flash/events/Event";
import { LoaderManager } from "../../com/pickgliss/loader/LoaderManager";
import { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";
import { LoaderEvent } from "../../com/pickgliss/loader/LoaderEvent";
import { PreviewFrameManager } from "../../ddt/manager/PreviewFrameManager";
import type { BitmapLoader } from "../../com/pickgliss/loader/BitmapLoader";
import type { ByteArray } from "@ddt/flash/utils/ByteArray";
import type { Point } from "@ddt/flash/geom/Point";

export class WeakGuildManager {
  declare LV: number;
  declare _type: string;
  declare _title: string;
  declare _newTask: boolean;
  declare _bmpLoader: BitmapLoader;

  static _instance: WeakGuildManager = null;

  constructor() {
    $init(this);
  }

  static get Instance(): WeakGuildManager {
    if (WeakGuildManager._instance == null) {
      WeakGuildManager._instance = new WeakGuildManager();
    }
    return WeakGuildManager._instance;
  }

  get switchUserGuide(): boolean {
    return (PlayerManager.Instance.Self.Grade <= this.LV ? Boolean(Boolean(true)) : Boolean(Boolean(false))) && PathManager.solveUserGuildEnable();
  }

  get newTask(): boolean {
    return this._newTask;
  }

  set newTask(param1: boolean) {
    this._newTask = param1;
  }

  setup(): void {
    if (this.switchUserGuide && !PlayerManager.Instance.Self.IsWeakGuildFinish(Step.OLD_PLAYER)) {
      PlayerManager.Instance.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__onChange"));
    }
  }

  __onChange(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get("Grade") && PlayerManager.Instance.Self.IsUpGrade) {
      switch (PlayerManager.Instance.Self.Grade) {
        case 2:
          SocketManager.Instance.out.syncWeakStep(Step.GAME_ROOM_OPEN);
          break;
        case 3:
          SocketManager.Instance.out.syncWeakStep(Step.BAG_OPEN);
          break;
        case 4:
          SocketManager.Instance.out.syncWeakStep(Step.HP_PROP_OPEN);
          break;
        case 5:
          SocketManager.Instance.out.syncWeakStep(Step.CIVIL_OPEN);
          SocketManager.Instance.out.syncWeakStep(Step.IM_OPEN);
          SocketManager.Instance.out.syncWeakStep(Step.GUILD_PROP_OPEN);
          break;
        case 6:
          SocketManager.Instance.out.syncWeakStep(Step.MASTER_ROOM_OPEN);
          SocketManager.Instance.out.syncWeakStep(Step.POWER_PROP_OPEN);
          SocketManager.Instance.out.syncWeakStep(Step.CAN_OPEN_MUTI);
          break;
        case 7:
          SocketManager.Instance.out.syncWeakStep(Step.CONSORTIA_OPEN);
          SocketManager.Instance.out.syncWeakStep(Step.HIDE_PROP_OPEN);
          SocketManager.Instance.out.syncWeakStep(Step.PLANE_PROP_OPEN);
          break;
        case 8:
          SocketManager.Instance.out.syncWeakStep(Step.DUNGEON_OPEN);
          SocketManager.Instance.out.syncWeakStep(Step.FROZE_PROP_OPEN);
          break;
        case 9:
          SocketManager.Instance.out.syncWeakStep(Step.SHOP_OPEN);
          SocketManager.Instance.out.syncWeakStep(Step.VANE_OPEN);
          break;
        case 12:
          SocketManager.Instance.out.syncWeakStep(Step.TOFF_LIST_OPEN);
          break;
        case 13:
          SocketManager.Instance.out.syncWeakStep(Step.HOT_WELL_OPEN);
          break;
        case 14:
          SocketManager.Instance.out.syncWeakStep(Step.AUCTION_OPEN);
          break;
        case 15:
          SocketManager.Instance.out.syncWeakStep(Step.CAMPAIGN_LAB_OPEN);
      }
    }
  }

  timeStatistics(param1: number, param2: number): void {
    param1 |= 0; param2 = +param2;
    var _loc3_: number = new Date().getTime() - param2;
    if (param1 == 0) {
      if (_loc3_ <= 60 * 1000) {
        return;
      }
    }
    else if (param1 == 1) {
      if (_loc3_ <= 30 * 1000) {
        return;
      }
    }
    var _loc4_: URLVariables = new URLVariables();
    _loc4_.id = PlayerManager.Instance.Self.ID;
    _loc4_.type = param1;
    _loc4_.time = _loc3_;
    _loc4_.grade = PlayerManager.Instance.Self.Grade;
    _loc4_.serverID = PlayerManager.Instance.Self.ZoneID;
    var _loc5_: URLRequest = new URLRequest(PathManager.solveRequestPath("LogTime.ashx"));
    _loc5_.method = URLRequestMethod.POST;
    _loc5_.data = _loc4_;
    var _loc6_: URLLoader = new URLLoader();
    _loc6_.load(_loc5_);
  }

  statistics(param1: number, param2: number): void {
    param1 |= 0; param2 = +param2;
    var _loc3_: number = new Date().getTime() - param2;
    var _loc4_: URLVariables = new URLVariables();
    _loc4_.id = PlayerManager.Instance.Self.ID;
    _loc4_.type = param1;
    _loc4_.time = _loc3_;
    _loc4_.grade = PlayerManager.Instance.Self.Grade;
    _loc4_.serverID = PlayerManager.Instance.Self.ZoneID;
    var _loc5_: URLRequest = new URLRequest(PathManager.solveRequestPath("LogTime.ashx"));
    _loc5_.method = URLRequestMethod.POST;
    _loc5_.data = _loc4_;
    var _loc6_: URLLoader = new URLLoader();
    _loc6_.load(_loc5_);
  }

  setStepFinish(param1: number): void {
    param1 |= 0;
    param1--;
    var _loc2_: number = int(param1 / 8);
    var _loc3_: number = param1 % 8;
    var _loc4_: ByteArray = PlayerManager.Instance.Self.weaklessGuildProgress;
    if (_loc4_) {
      _loc4_.$setAt(_loc2_, _loc4_.$get(_loc2_) | (1 << _loc3_));
      PlayerManager.Instance.Self.weaklessGuildProgress = _loc4_;
    }
  }

  showMainToolBarBtnOpen(param1: number, param2: string): void {
    param1 |= 0;
    var _loc4_: MovieClipWrapper = null;
    var _loc3_: Point = null;
    _loc4_ = null;
    _loc3_ = ComponentFactory.Instance.creatCustomObject(param2);
    _loc4_ = new MovieClipWrapper(ClassUtils.CreatInstance("asset.trainer.openMainToolBtn"), true, true);
    _loc4_.movie.x = _loc3_.x;
    _loc4_.movie.y = _loc3_.y;
    LayerManager.Instance.addToLayer(_loc4_.movie, LayerManager.GAME_DYNAMIC_LAYER, false);
    SocketManager.Instance.out.syncWeakStep(param1);
  }

  checkFunction(): void {
    this.checkLevelFunction();
  }

  checkOpen(param1: number, param2: number): boolean {
    param1 |= 0; param2 |= 0;
    if (!WeakGuildManager.Instance.switchUserGuide || PlayerManager.Instance.Self.IsWeakGuildFinish(Step.OLD_PLAYER)) {
      return true;
    }
    if (!PlayerManager.Instance.Self.IsWeakGuildFinish(param1)) {
      return false;
    }
    return true;
  }

  openBuildTip(param1: string): void {
    MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.hall.ChooseHallView.openBuildTip", LanguageMgr.GetTranslation(param1)));
  }

  showBuildPreview(param1: string, param2: string): void {
    this._type = param1;
    this._title = param2;
    UIModuleSmallLoading.Instance.progress = 0;
    UIModuleSmallLoading.Instance.show();
    UIModuleSmallLoading.Instance.addEventListener(Event.CLOSE, $m(this, "__onClose"));
    this._bmpLoader = LoaderManager.Instance.creatLoader(PathManager.solveNewHandBuild(this._type), BaseLoader.BITMAP_LOADER);
    this._bmpLoader.addEventListener(LoaderEvent.PROGRESS, $m(this, "__loadProgress"));
    this._bmpLoader.addEventListener(LoaderEvent.COMPLETE, $m(this, "__loadComplete"));
    LoaderManager.Instance.startLoad(this._bmpLoader);
  }

  __loadProgress(param1: LoaderEvent): void {
    UIModuleSmallLoading.Instance.progress = int(param1.loader.progress * 100);
  }

  __loadComplete(param1: LoaderEvent): void {
    this.disposeBmpLoader();
    if (param1.loader.isSuccess) {
      PreviewFrameManager.Instance.createBuildPreviewFrame(this._title, param1.loader.content);
    }
  }

  __onClose(param1: Event): void {
    this.disposeBmpLoader();
  }

  disposeBmpLoader(): void {
    UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__onClose"));
    UIModuleSmallLoading.Instance.hide();
    if (this._bmpLoader) {
      this._bmpLoader.removeEventListener(LoaderEvent.PROGRESS, $m(this, "__loadProgress"));
      this._bmpLoader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__loadComplete"));
      this._bmpLoader = null;
    }
  }

  checkLevelFunction(): void {
    var _loc1_: number = PlayerManager.Instance.Self.Grade;
    if (_loc1_ > 1) {
      this.openFunction(Step.GAME_ROOM_OPEN);
      this.openFunction(Step.CHANNEL_OPEN);
    }
    if (_loc1_ > 2) {
      this.openFunction(Step.SHOP_OPEN);
      this.openFunction(Step.STORE_OPEN);
      this.openFunction(Step.BAG_OPEN);
      this.openFunction(Step.MAIL_OPEN);
    }
    if (_loc1_ > 3) {
      this.openFunction(Step.HP_PROP_OPEN);
    }
    if (_loc1_ > 4) {
      this.openFunction(Step.GAME_ROOM_SHOW_OPEN);
      this.openFunction(Step.CIVIL_OPEN);
      this.openFunction(Step.IM_OPEN);
      this.openFunction(Step.GUILD_PROP_OPEN);
    }
    if (_loc1_ > 5) {
      this.openFunction(Step.CIVIL_SHOW);
      this.openFunction(Step.MASTER_ROOM_OPEN);
      this.openFunction(Step.POWER_PROP_OPEN);
    }
    if (_loc1_ > 6) {
      this.openFunction(Step.MASTER_ROOM_SHOW);
      this.openFunction(Step.CONSORTIA_OPEN);
      this.openFunction(Step.HIDE_PROP_OPEN);
      this.openFunction(Step.PLANE_PROP_OPEN);
    }
    if (_loc1_ > 7) {
      this.openFunction(Step.CONSORTIA_SHOW);
      this.openFunction(Step.DUNGEON_OPEN);
      this.openFunction(Step.SIGN_OPEN);
      this.openFunction(Step.FROZE_PROP_OPEN);
    }
    if (_loc1_ > 8) {
      this.openFunction(Step.DUNGEON_SHOW);
      this.openFunction(Step.VANE_OPEN);
    }
    if (_loc1_ > 9) {
      this.openFunction(Step.CHURCH_OPEN);
    }
    if (_loc1_ > 11) {
      this.openFunction(Step.CHURCH_SHOW);
      this.openFunction(Step.TOFF_LIST_OPEN);
    }
    if (_loc1_ > 12) {
      this.openFunction(Step.TOFF_LIST_SHOW);
      this.openFunction(Step.HOT_WELL_OPEN);
    }
    if (_loc1_ > 13) {
      this.openFunction(Step.HOT_WELL_SHOW);
      this.openFunction(Step.AUCTION_OPEN);
    }
    if (_loc1_ > 14) {
      this.openFunction(Step.AUCTION_SHOW);
      this.openFunction(Step.CAMPAIGN_LAB_OPEN);
    }
  }

  openFunction(param1: number): void {
    param1 |= 0;
    if (!PlayerManager.Instance.Self.IsWeakGuildFinish(param1)) {
      SocketManager.Instance.out.syncWeakStep(param1);
    }
  }

}
$class(WeakGuildManager, "trainer.controller.WeakGuildManager", {
  fields(this: WeakGuildManager) {
    this.LV = 15;
    this._type ??= null;
    this._title ??= null;
    this._newTask ??= false;
    this._bmpLoader ??= null;
  },
  describe: "a:switchUserGuide:Boolean:readonly;a:newTask:Boolean:readwrite",
});
