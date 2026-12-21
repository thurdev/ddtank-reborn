// Gerado de `times/TimesManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $init, $m, int } from "@ddt/flash/as3";
import { TimesView } from "./view/TimesView";
import { TimesController } from "./TimesController";
import { TimesStatistics } from "./data/TimesStatistics";
import { PathManager } from "../ddt/manager/PathManager";
import { TimesEvent } from "./data/TimesEvent";
import { SocketManager } from "../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../ddt/events/CrazyTankSocketEvent";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Event } from "@ddt/flash/events/Event";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { setTimeout } from "@ddt/flash/utils/functions";
import { StateManager } from "../ddt/manager/StateManager";
import { StateType } from "../ddt/states/StateType";
import { SoundManager } from "../ddt/manager/SoundManager";
import { StageReferance } from "../com/pickgliss/toplevel/StageReferance";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { TimesPicInfo } from "./data/TimesPicInfo";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { ShopBuyManager } from "../shop/manager/ShopBuyManager";
import { ActiveController } from "../activeEvents/ActiveController";
import { DisplayUtils } from "../com/pickgliss/utils/DisplayUtils";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { RequestVairableCreater } from "../ddt/utils/RequestVairableCreater";
import { BaseLoader } from "../com/pickgliss/loader/BaseLoader";
import { LoaderManager } from "../com/pickgliss/loader/LoaderManager";
import { ComponentSetting } from "../com/pickgliss/ui/ComponentSetting";
import { UIModuleSmallLoading } from "../ddt/view/UIModuleSmallLoading";
import { UIModuleLoader } from "../com/pickgliss/loader/UIModuleLoader";
import { UIModuleEvent } from "../com/pickgliss/events/UIModuleEvent";
import { UIModuleTypes } from "../ddt/data/UIModuleTypes";
import { LoaderEvent } from "../com/pickgliss/loader/LoaderEvent";
import { TimesAnalyzer } from "./data/TimesAnalyzer";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { URLVariables } from "@ddt/flash/net/URLVariables";
import type { PackageIn } from "../road7th/comm/PackageIn";

export class TimesManager {
  declare isDefaultStarUpShow: boolean;
  declare _timesBtn: MovieClip;
  declare _timesView: TimesView;
  declare _isReturn: boolean;
  declare _isUIComplete: boolean;
  declare _isThumbnailComplete: boolean;
  declare _controller: TimesController;
  declare _statistics: TimesStatistics;
  declare _isQQshow: boolean;
  declare _page: number;

  static _instance: TimesManager = null;

  constructor() {
    $init(this);
    this.createTimesInfo();
    this._controller = TimesController.Instance;
    this._controller.model.webPath = PathManager.SITE_WEEKLY + "weekly/";
    this._controller.addEventListener(TimesEvent.THUMBNAIL_LOAD_COMPLETE, $m(this, "__onThumbnailComplete"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.WEEKLY_CLICK_CNT, $m(this, "__canGenerateEgg"));
    this._statistics = new TimesStatistics();
  }

  static get Instance(): TimesManager {
    if (!TimesManager._instance) {
      TimesManager._instance = new TimesManager();
    }
    return TimesManager._instance;
  }

  showButton(): void {
    if (this._isThumbnailComplete) {
      if (this._timesBtn && this._timesBtn.parent) {
        return;
      }
      this._timesBtn = ComponentFactory.Instance.creat("asset.weekly.WeeklyBtnMc");
      this._timesBtn.buttonMode = true;
      this._timesBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onBtnClick"));
      this._timesBtn.addEventListener(Event.ADDED_TO_STAGE, $m(this, "onWeeklyAdded"));
      LayerManager.Instance.addToLayer(this._timesBtn, LayerManager.GAME_DYNAMIC_LAYER, false, 0, false);
      this._timesBtn.parent.setChildIndex(this._timesBtn, 0);
    }
  }

  onWeeklyAdded(param1: Event): void {
    var event: Event = param1;
    if (PlayerManager.Instance.Self.IsFirst > 1) {
      setTimeout((): void => {
        if (TimesManager.Instance.isDefaultStarUpShow) {
          TimesManager.Instance.isDefaultStarUpShow = false;
          this.__onBtnClick(null);
        }
      }, 1000);
    }
  }

  __onThumbnailComplete(param1: TimesEvent): void {
    this._isThumbnailComplete = true;
    if (StateManager.currentStateType == StateType.MAIN) {
      this.showButton();
    }
  }

  hideButton(): void {
    if (this._timesBtn) {
      if (this._timesBtn.parent) {
        this._timesBtn.parent.removeChild(this._timesBtn);
      }
      this._timesBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onBtnClick"));
      this._timesBtn = null;
    }
  }

  show(): void {
    if (!this._isReturn || !this._isUIComplete) {
      return;
    }
    SoundManager.instance.playMusic("140");
    this._timesView = new TimesView();
    this._controller.addEventListener(TimesEvent.CLOSE_VIEW, $m(this, "__timesEventHandler"));
    this._controller.addEventListener(TimesEvent.PLAY_SOUND, $m(this, "__timesEventHandler"));
    this._controller.addEventListener(TimesEvent.GOT_EGG, $m(this, "__timesEventHandler"));
    this._controller.addEventListener(TimesEvent.PURCHASE, $m(this, "__timesEventHandler"));
    this._controller.initEvent();
    StageReferance.stage.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyBoardEventHandler"));
    LayerManager.Instance.addToLayer(this._timesView, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    if (this._isQQshow) {
      this._isQQshow = false;
      this._QQshowComplete();
    }
  }

  showByQQtips(param1: number): void {
    param1 |= 0;
    this._isQQshow = true;
    this._page = param1;
    this.__onBtnClick(null);
  }

  _QQshowComplete(): void {
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc1_: number = 0;
    var _loc2_: any[] = this._controller.model.contentInfos;
    var _loc3_: TimesPicInfo = new TimesPicInfo();
    while (_loc4_ < _loc2_.length) {
      _loc5_ = 0;
      while (_loc5_ < _loc2_[_loc4_].length) {
        _loc1_++;
        if (_loc1_ == this._page) {
          _loc3_.targetCategory = _loc4_;
          _loc3_.targetPage = _loc5_;
        }
        _loc5_++;
      }
      _loc4_++;
    }
    this._controller.dispatchEvent(new TimesEvent(TimesEvent.GOTO_CONTENT, _loc3_));
  }

  __keyBoardEventHandler(param1: KeyboardEvent): void {
    if (param1.keyCode == Keyboard.ESCAPE) {
      SoundManager.instance.play("008");
      this.hide();
    }
  }

  hide(): void {
    if (ShopBuyManager.Instance.isShow) {
      ShopBuyManager.Instance.dispose();
      return;
    }
    if (ActiveController.instance.isShowing) {
      return;
    }
    StageReferance.stage.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyBoardEventHandler"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.WEEKLY_CLICK_CNT, $m(this, "__canGenerateEgg"));
    SoundManager.instance.playMusic("062");
    this.sendStatistics();
    DisplayUtils.removeDisplay(this._timesView);
    this._controller.clearExtraObjects();
    this._controller.removeEvent();
    ObjectUtils.disposeObject(this._timesView);
    this._timesView = null;
  }

  get statistics(): TimesStatistics {
    return this._statistics;
  }

  sendStatistics(): void {
    var _loc2_: number = 0;
    var _loc1_: number[] = this._statistics.stayTime;
    var _loc3_: number = 0;
    while (_loc3_ < _loc1_.length) {
      _loc2_ += _loc1_[_loc3_];
      _loc3_++;
    }
    if (_loc2_ == 0) {
      this._statistics.stopTick();
      return;
    }
    var _loc4_: URLVariables = RequestVairableCreater.creatWidthKey(true);
    $dset(_loc4_, "Versions", this._controller.model.edition);
    $dset(_loc4_, "Forum1", _loc1_[0]);
    $dset(_loc4_, "Forum2", _loc1_[1]);
    $dset(_loc4_, "Forum3", _loc1_[2]);
    $dset(_loc4_, "Forum4", _loc1_[3]);
    $dset(_loc4_, "Forum5", _loc1_[4]);
    var _loc5_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("CommitWeeklyUserRecord.ashx"), BaseLoader.REQUEST_LOADER, _loc4_);
    LoaderManager.Instance.startLoad(_loc5_);
    this._statistics.stopTick();
  }

  __timesEventHandler(param1: TimesEvent): void {
    switch (param1.type) {
      case TimesEvent.CLOSE_VIEW:
        SoundManager.instance.play("008");
        this.hide();
        break;
      case TimesEvent.PLAY_SOUND:
        SoundManager.instance.play("008");
        break;
      case TimesEvent.GOT_EGG:
        SoundManager.instance.play("008");
        SocketManager.Instance.out.sendDailyAward(2);
        this._controller.model.isShowEgg = !this._controller.model.isShowEgg;
        break;
      case TimesEvent.PURCHASE:
        SoundManager.instance.play("008");
        ShopBuyManager.Instance.buy(int(param1.info.templateID));
    }
  }

  __onBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    ComponentSetting.SEND_USELOG_ID(24);
    this.show();
    if (!this._isReturn) {
      SocketManager.Instance.out.sendWeeklyClick();
    }
    if (!this._isUIComplete) {
      UIModuleSmallLoading.Instance.progress = 0;
      UIModuleSmallLoading.Instance.show();
      UIModuleSmallLoading.Instance.addEventListener(Event.CLOSE, $m(this, "__onSmallLoadingClose"));
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onUIComplete"));
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__onUIProgress"));
      UIModuleLoader.Instance.addUIModuleImp(UIModuleTypes.TIMES);
    }
  }

  __canGenerateEgg(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    this._controller.model.isShowEgg = _loc2_.readBoolean();
    this._isReturn = true;
    this.show();
  }

  __onUIProgress(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.TIMES) {
      UIModuleSmallLoading.Instance.progress = int(param1.loader.progress * 100);
    }
  }

  __onSmallLoadingClose(param1: Event): void {
    UIModuleSmallLoading.Instance.hide();
    UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__onSmallLoadingClose"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onUIComplete"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__onUIProgress"));
  }

  __onUIComplete(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.TIMES) {
      UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__onSmallLoadingClose"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onUIComplete"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__onUIProgress"));
      UIModuleSmallLoading.Instance.hide();
      this._isUIComplete = true;
      this.show();
    }
  }

  createTimesInfo(): void {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.SITE_WEEKLY + "weekly/weeklyInfo.xml", BaseLoader.TEXT_LOADER);
    _loc1_.loadErrorMessage = "Error occur when loading times pic! Please refer to webmaster!";
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    _loc1_.analyzer = new TimesAnalyzer($m(TimesController.Instance, "setup"));
    LoaderManager.Instance.startLoad(_loc1_, true);
  }

  __onLoadError(param1: LoaderEvent): void {
  }

}
$class(TimesManager, "times.TimesManager", {
  fields(this: TimesManager) {
    this.isDefaultStarUpShow = true;
    this._timesBtn ??= null;
    this._timesView ??= null;
    this._isReturn ??= false;
    this._isUIComplete ??= false;
    this._isThumbnailComplete ??= false;
    this._controller ??= null;
    this._statistics ??= null;
    this._isQQshow = false;
    this._page = 0;
  },
  describe: "v:isDefaultStarUpShow:Boolean;a:statistics:times.data::TimesStatistics:readonly",
});
