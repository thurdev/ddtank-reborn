// Gerado de `ddt/manager/QQtipsManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { QQTipsInfo } from "../view/qqTips/QQTipsInfo";
import { SocketManager } from "./SocketManager";
import { CrazyTankSocketEvent } from "../events/CrazyTankSocketEvent";
import { PlayerManager } from "./PlayerManager";
import { StateManager } from "./StateManager";
import { Event } from "@ddt/flash/events/Event";
import { StateType } from "../states/StateType";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";
import type { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import type { PackageIn } from "../../road7th/comm/PackageIn";
import type { QQTipsView } from "../view/qqTips/QQTipsView";

export class QQtipsManager extends EventDispatcher {
  declare _qqInfoList: QQTipsInfo[];
  declare _isShowTipNow: boolean;
  declare isGotoShop: boolean;
  declare indexCurrentShop: number;

  static _instance: QQtipsManager = null;
  static readonly COLSE_QQ_TIPSVIEW: string = "Close_QQ_tipsView";

  constructor(param1: IEventDispatcher = null) {
    super(param1);
    $init(this);
  }

  static get instance(): QQtipsManager {
    if (QQtipsManager._instance == null) {
      QQtipsManager._instance = new QQtipsManager();
    }
    return QQtipsManager._instance;
  }

  setup(): void {
    this._qqInfoList = [];
    this.initEvents();
  }

  initEvents(): void {
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.QQTIPS_GET_INFO, $m(this, "__getInfo"));
  }

  __keyDown(param1: KeyboardEvent): void {
  }

  __getInfo(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: QQTipsInfo = new QQTipsInfo();
    _loc3_.title = _loc2_.readUTF();
    _loc3_.content = _loc2_.readUTF();
    _loc3_.maxLevel = _loc2_.readInt();
    _loc3_.minLevel = _loc2_.readInt();
    _loc3_.outInType = _loc2_.readInt();
    if (_loc3_.outInType == 0) {
      _loc3_.moduleType = _loc2_.readInt();
      _loc3_.inItemID = _loc2_.readInt();
    }
    else {
      _loc3_.url = _loc2_.readUTF();
    }
    if (_loc3_.minLevel <= PlayerManager.Instance.Self.Grade && PlayerManager.Instance.Self.Grade <= _loc3_.maxLevel) {
      if (this._qqInfoList.length > 0) {
        this._qqInfoList.splice(0, this._qqInfoList.length);
      }
      this._qqInfoList.push(_loc3_);
    }
    this.checkState();
  }

  checkState(): void {
    if (this._qqInfoList.length > 0 && this.getStateAble(StateManager.currentStateType)) {
      if (this.isShowTipNow) {
        this.dispatchEvent(new Event(QQtipsManager.COLSE_QQ_TIPSVIEW));
      }
      this.__showQQTips();
    }
  }

  checkStateView(param1: string): void {
    if (this._qqInfoList.length > 0 && this.getStateAble(param1)) {
      this.__showQQTips();
    }
  }

  getStateAble(param1: string): boolean {
    if (param1 == StateType.CHURCH_ROOM_LIST || param1 == StateType.ROOM_LIST || param1 == StateType.CONSORTIA || param1 == StateType.DUNGEON_LIST || param1 == StateType.HOT_SPRING_ROOM_LIST || param1 == StateType.FIGHT_LIB || param1 == StateType.ACADEMY_REGISTRATION || param1 == StateType.CIVIL || param1 == StateType.TOFFLIST) {
      return true;
    }
    return false;
  }

  __showQQTips(): void {
    var _loc1_: QQTipsView = ComponentFactory.Instance.creatCustomObject("coreIconQQ.QQTipsView");
    _loc1_.qqInfo = this._qqInfoList.shift();
    _loc1_.show();
    this.isShowTipNow = true;
  }

  set isShowTipNow(param1: boolean) {
    this._isShowTipNow = param1;
  }

  get isShowTipNow(): boolean {
    return this._isShowTipNow;
  }

  gotoShop(param1: number): void {
    param1 |= 0;
    if (param1 > 3) {
      return;
    }
    this.isGotoShop = true;
    this.indexCurrentShop = param1;
    StateManager.setState(StateType.SHOP);
  }

}
$class(QQtipsManager, "ddt.manager.QQtipsManager", {
  fields(this: QQtipsManager) {
    this._qqInfoList ??= null;
    this._isShowTipNow ??= false;
    this.isGotoShop = false;
    this.indexCurrentShop ??= 0;
  },
  describe: "v:isGotoShop:Boolean;v:indexCurrentShop:int;a:isShowTipNow:Boolean:readwrite",
});
