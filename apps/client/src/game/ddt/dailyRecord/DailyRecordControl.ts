// Gerado de `ddt/dailyRecord/DailyRecordControl.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { DailiyRecordInfo } from "./DailiyRecordInfo";
import { SocketManager } from "../manager/SocketManager";
import { CrazyTankSocketEvent } from "../events/CrazyTankSocketEvent";
import { ServerManager } from "../manager/ServerManager";
import { Event } from "@ddt/flash/events/Event";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import type { DailyRecordFrame } from "./DailyRecordFrame";

export class DailyRecordControl extends EventDispatcher {
  declare recordList: DailiyRecordInfo[];

  static readonly RECORDLIST_IS_READY: string = "recordListIsReady";
  static _instance: DailyRecordControl = null;

  constructor() {
    super();
    $init(this);
    this.recordList = [];
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.DAILYRECORD, $m(this, "daily"));
    ServerManager.Instance.addEventListener(ServerManager.CHANGE_SERVER, $m(this, "__changeServerHandler"));
  }

  static get Instance(): DailyRecordControl {
    if (DailyRecordControl._instance == null) {
      DailyRecordControl._instance = new DailyRecordControl();
    }
    return DailyRecordControl._instance;
  }

  __changeServerHandler(param1: Event): void {
    this.recordList = [];
  }

  daily(param1: CrazyTankSocketEvent): void {
    var _loc4_: DailiyRecordInfo = null;
    var _loc5_: number = 0;
    var _loc2_: number = param1.pkg.readInt();
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_) {
      _loc4_ = new DailiyRecordInfo();
      _loc4_.type = param1.pkg.readInt();
      _loc4_.value = param1.pkg.readUTF();
      if (this.recordList.length == 0) {
        this.recordList.push(_loc4_);
      }
      else if (this.isUpdate(_loc4_.type)) {
        _loc5_ = 0;
        while (_loc5_ < this.recordList.length) {
          if (this.recordList[_loc5_].type == _loc4_.type) {
            this.recordList[_loc5_].value = _loc4_.value;
            break;
          }
          if (_loc5_ == this.recordList.length - 1) {
            this.sortPos(_loc4_);
            break;
          }
          _loc5_++;
        }
      }
      else {
        this.sortPos(_loc4_);
      }
      _loc3_++;
    }
    this.dispatchEvent(new Event(DailyRecordControl.RECORDLIST_IS_READY));
  }

  sortPos(param1: DailiyRecordInfo): void {
    var _loc2_: number = 0;
    while (_loc2_ < this.recordList.length) {
      if (_loc2_ == this.recordList.length - 1) {
        if (param1.type < this.recordList[_loc2_].type) {
          this.recordList.unshift(param1);
        }
        else {
          this.recordList.push(param1);
        }
      }
      if (param1.type >= this.recordList[_loc2_].type && param1.type < this.recordList[_loc2_ + 1].type) {
        this.recordList.splice(_loc2_ + 1, 0, param1);
        break;
      }
      _loc2_++;
    }
  }

  isUpdate(param1: number): boolean {
    param1 |= 0;
    switch (param1) {
      case 10:
      case 16:
      case 17:
      case 18:
      case 19:
      case 11:
      case 12:
      case 13:
      case 15:
      case 14:
      case 20:
        return true;
      default:
        return false;
    }
  }

  alertDailyFrame(): void {
    SocketManager.Instance.out.sendDailyRecord();
    var _loc1_: DailyRecordFrame = ComponentFactory.Instance.creatComponentByStylename("dailyRecordFrame");
    LayerManager.Instance.addToLayer(_loc1_, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.ALPHA_BLOCKGOUND);
  }

}
$class(DailyRecordControl, "ddt.dailyRecord.DailyRecordControl", {
  fields(this: DailyRecordControl) {
    this.recordList ??= null;
  },
  describe: "v:recordList:__AS3__.vec::Vector.<ddt.dailyRecord::DailiyRecordInfo>",
});
