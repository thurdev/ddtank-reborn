// Gerado de `ddt/manager/QueueManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, $statics } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";
import { SocketManager } from "./SocketManager";
import { OverSeasCommunController } from "../../overSeasCommunity/OverSeasCommunController";
import type { Stage } from "@ddt/flash/display/Stage";
import type { CrazyTankSocketEvent } from "../events/CrazyTankSocketEvent";

export class QueueManager {
  declare static _executable: any[];
  declare static _waitlist: any[];
  static _lifeTime: number = 0;
  static _running: boolean = true;
  static _diffTimeValue: number = 0;
  static _speedUp: number = 2;
  static _fbSendID: number = -1;
  static _fbAction: string = null;
  static _fbObject: string = null;
  static _fbParam: string = null;
  static _fbMessage: string = null;
  static facebookRunning: boolean = false;
  static facebookTime: number = 0;
  static facebookResumeEnable: boolean = false;

  constructor() {
    $init(this);
  }

  static get lifeTime(): number {
    return QueueManager._lifeTime;
  }

  static setup(param1: Stage): void {
    param1.addEventListener(Event.ENTER_FRAME, $m(QueueManager, "frameHandler"));
  }

  static pause(): void {
    QueueManager._running = false;
  }

  static resume(): void {
    QueueManager._running = true;
  }

  static setLifeTime(param1: number): void {
    param1 |= 0;
    QueueManager._lifeTime = param1;
    QueueManager._executable.concat(QueueManager._waitlist);
  }

  static addQueue(param1: CrazyTankSocketEvent): void {
    QueueManager._waitlist.push(param1);
  }

  static frameHandler(param1: Event): void {
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: CrazyTankSocketEvent = null;
    ++QueueManager._lifeTime;
    if (QueueManager._running) {
      _loc2_ = 0;
      _loc3_ = 0;
      while (_loc3_ < QueueManager._waitlist.length) {
        _loc5_ = QueueManager._waitlist[_loc3_];
        if (_loc5_.pkg.extend2 > QueueManager._lifeTime) {
          break;
        }
        QueueManager._executable.push(_loc5_);
        _loc2_++;
        _loc3_++;
      }
      QueueManager._waitlist.splice(0, _loc2_);
      _loc2_ = 0;
      _loc4_ = 0;
      while (_loc4_ < QueueManager._executable.length) {
        if (QueueManager._running) {
          QueueManager.dispatchEvent(QueueManager._executable[_loc4_]);
          _loc2_++;
        }
        _loc4_++;
      }
      QueueManager._executable.splice(0, _loc2_);
    }
    if (QueueManager.facebookRunning) {
      if (++QueueManager.facebookTime >= 700) {
        QueueManager.feedFaceBookQuest();
      }
    }
  }

  static dispatchEvent(param1: Event): void {
    var event: Event = null;
    event = param1;
    try {
      SocketManager.Instance.dispatchEvent(event);
      return;
    } catch (err: any) {
      console.error(`[QueueManager] erro tratando ${event.type}:`, err);
      SocketManager.Instance.out.sendErrorMsg("type:" + event.type + "msg:" + err.message + "\r\n" + err.getStackTrace());
      return;
    }
  }

  static addFeedQueue(param1: number, param2: string, param3: string, param4: string, param5: string): void {
    param1 |= 0;
    QueueManager._fbSendID = param1;
    QueueManager._fbAction = param2;
    QueueManager._fbObject = param3;
    QueueManager._fbParam = param4;
    QueueManager._fbMessage = param5;
    QueueManager.facebookResumeEnable = true;
  }

  static pauseFaceBookFeed(): void {
    QueueManager.facebookRunning = false;
  }

  static resumeFaceBookFeed(): void {
    QueueManager.facebookRunning = true;
  }

  static feedFaceBookQuest(): void {
    QueueManager.facebookResumeEnable = false;
    QueueManager.facebookRunning = false;
    QueueManager.facebookTime = 0;
    OverSeasCommunController.instance().setFacebookParam(QueueManager._fbSendID, QueueManager._fbAction, QueueManager._fbObject, QueueManager._fbParam, QueueManager._fbMessage);
    QueueManager._fbSendID = -1;
    QueueManager._fbAction = "";
    QueueManager._fbObject = "";
    QueueManager._fbParam = "";
    QueueManager._fbMessage = "";
  }

}
$class(QueueManager, "ddt.manager.QueueManager");
$statics(QueueManager, ["_executable","_waitlist"], () => {
  QueueManager._executable = new Array();
  QueueManager._waitlist = new Array();
});
