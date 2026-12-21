// Gerado de `league/manager/LeagueManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { UIModuleSmallLoading } from "../../ddt/view/UIModuleSmallLoading";
import { UIModuleLoader } from "../../com/pickgliss/loader/UIModuleLoader";
import { UIModuleEvent } from "../../com/pickgliss/events/UIModuleEvent";
import { UIModuleTypes } from "../../ddt/data/UIModuleTypes";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import { StateManager } from "../../ddt/manager/StateManager";
import { StateType } from "../../ddt/states/StateType";
import { BagStore } from "../../ddt/bagStore/BagStore";
import { setTimeout, clearTimeout } from "@ddt/flash/utils/functions";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import type { LeagueStartNoticeView } from "../view/LeagueStartNoticeView";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";
import type { PackageIn } from "../../road7th/comm/PackageIn";

export class LeagueManager extends EventDispatcher {
  declare maxCount: number;
  declare restCount: number;
  declare militaryRank: number;
  declare _func: Function;
  declare _funcParams: any[];
  declare timeOutNumber: number;
  declare isOpen: boolean;
  declare _lsnView: LeagueStartNoticeView;
  declare addLeaIcon: Function;
  declare deleteLeaIcon: Function;

  static _instance: LeagueManager = null;

  constructor(param1: IEventDispatcher = null) {
    super(param1);
    $init(this);
  }

  static get instance(): LeagueManager {
    if (LeagueManager._instance == null) {
      LeagueManager._instance = new LeagueManager();
    }
    return LeagueManager._instance;
  }

  loadLeagueModule(param1: Function = null, param2: any[] = null): void {
    this._func = param1;
    this._funcParams = param2;
    UIModuleSmallLoading.Instance.progress = 0;
    UIModuleSmallLoading.Instance.show();
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "loadCompleteHandler"));
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "onUimoduleLoadProgress"));
    UIModuleLoader.Instance.addUIModuleImp(UIModuleTypes.LEAGUE);
  }

  onUimoduleLoadProgress(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.LEAGUE) {
      UIModuleSmallLoading.Instance.progress = int(param1.loader.progress * 100);
    }
  }

  loadCompleteHandler(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.LEAGUE) {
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

  initLeagueStartNoticeEvent(): void {
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.POPUP_LEAGUESTART_NOTICE, $m(this, "onLeagueNotice"));
  }

  onLeagueNotice(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: number = _loc2_.readByte();
    if (_loc3_ == 1) {
      this.restCount = _loc2_.readInt();
      this.maxCount = _loc2_.readInt();
      this.isOpen = true;
      if (StateManager.currentStateType == StateType.MAIN || StateManager.currentStateType == StateType.ROOM_LIST || StateManager.currentStateType == StateType.DUNGEON_LIST || StateManager.currentStateType == StateType.DUNGEON_ROOM || StateManager.currentStateType == StateType.MATCH_ROOM || StateManager.currentStateType == StateType.CHALLENGE_ROOM || StateManager.currentStateType == StateType.LOGIN) {
        if (BagStore.instance.storeOpenAble) {
          return;
        }
        this.timeOutNumber = setTimeout($m(this, "showLeagueStartNoticeView"), 1000);
      }
      if (this.addLeaIcon != null) {
        this.addLeaIcon();
      }
    }
    else if (_loc3_ == 2) {
      this.restCount = -1;
      this.maxCount = -1;
      this.isOpen = false;
      if (this.deleteLeaIcon != null) {
        this.deleteLeaIcon();
      }
    }
    else if (_loc3_ == 3) {
      this.restCount = _loc2_.readInt();
    }
  }

  showLeagueStartNoticeView(): void {
    this._lsnView = ComponentFactory.Instance.creat("league.leagueStartNoticeView");
    this._lsnView.show();
    clearTimeout(this.timeOutNumber);
  }

}
$class(LeagueManager, "league.manager.LeagueManager", {
  fields(this: LeagueManager) {
    this.maxCount = 30;
    this.restCount = 10;
    this.militaryRank = -1;
    this._func ??= null;
    this._funcParams ??= null;
    this.timeOutNumber ??= 0;
    this.isOpen = false;
    this._lsnView ??= null;
    this.addLeaIcon ??= null;
    this.deleteLeaIcon ??= null;
  },
  describe: "v:maxCount:int;v:restCount:int;v:militaryRank:int;v:isOpen:Boolean;v:addLeaIcon:Function;v:deleteLeaIcon:Function",
});
