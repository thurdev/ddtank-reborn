// Gerado de `ddt/manager/EnthrallManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Timer } from "@ddt/flash/utils/Timer";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { TimeManager } from "./TimeManager";
import { LanguageMgr } from "./LanguageMgr";
import { ChatManager } from "./ChatManager";
import { StateManager } from "./StateManager";
import { StateType } from "../states/StateType";
import { SocketManager } from "./SocketManager";
import { CrazyTankSocketEvent } from "../events/CrazyTankSocketEvent";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { Validate17173 } from "../view/enthrall/Validate17173";
import type { EnthrallView } from "../view/enthrall/EnthrallView";
import type { ValidateFrame } from "../view/enthrall/ValidateFrame";
import type { PackageIn } from "../../road7th/comm/PackageIn";

export class EnthrallManager {
  declare _view: EnthrallView;
  declare _timer: Timer;
  declare _timer1: Timer;
  declare _loadedTime: number;
  declare _showEnthrallLight: boolean;
  declare _popCIDChecker: boolean;
  declare _enthrallSwicth: boolean;
  declare _hasApproved: boolean;
  declare _isMinor: boolean;
  declare _interfaceID: number;
  declare validateFrame: ValidateFrame;
  declare inited: boolean;

  static _instance: EnthrallManager = null;
  static STATE_1: number = 1 * 60;
  static STATE_2: number = 2 * 60;
  static STATE_3: number = 3 * 60;
  static STATE_4: number = 5 * 60;

  constructor(param1: SingletonEnfocer) {
    $init(this);
    this.inited = false;
    this._timer = new Timer(60000);
    this._timer1 = new Timer(1000);
  }

  static getInstance(): EnthrallManager {
    if (EnthrallManager._instance == null) {
      EnthrallManager._instance = new EnthrallManager(new SingletonEnfocer());
    }
    return EnthrallManager._instance;
  }

  init(): void {
    this.inited = true;
    this._view = ComponentFactory.Instance.creat("EnthrallViewSprite");
    this._view.manager = this;
    this._timer.addEventListener(TimerEvent.TIMER, $m(this, "__timerHandler"));
    this._timer1.addEventListener(TimerEvent.TIMER, $m(this, "__timer1Handler"));
    this._timer.start();
  }

  __timerHandler(param1: TimerEvent): void {
    ++this._loadedTime;
    TimeManager.Instance.totalGameTime += 1;
    this.checkState();
  }

  checkState(): void {
    if (this._enthrallSwicth == false) {
      return;
    }
    if (TimeManager.Instance.totalGameTime == EnthrallManager.STATE_1) {
      if (this._view.parent) {
        this.remind(LanguageMgr.GetTranslation("tank.manager.enthrallRemind1"));
      }
    }
    if (TimeManager.Instance.totalGameTime == EnthrallManager.STATE_2) {
      this.remind(LanguageMgr.GetTranslation("tank.manager.enthrallRemind2"));
    }
    if (TimeManager.Instance.totalGameTime == EnthrallManager.STATE_3) {
      if (this._view.parent) {
        this.remind(LanguageMgr.GetTranslation("tank.manager.enthrallRemind3"));
      }
    }
    if (TimeManager.Instance.totalGameTime == EnthrallManager.STATE_4) {
      if (this._view.parent) {
        this.remind(LanguageMgr.GetTranslation("tank.manager.enthrallRemind4"));
      }
      else {
        this.remind(LanguageMgr.GetTranslation("tank.manager.enthrallRemind5"));
      }
    }
  }

  remind(param1: string): void {
    ChatManager.Instance.sysChatYellow(param1);
  }

  updateLight(): void {
    this._view.update();
  }

  __timer1Handler(param1: TimerEvent): void {
    if (!this._popCIDChecker) {
      return;
    }
    if (StateManager.currentStateType == StateType.MAIN) {
      this.showCIDCheckerFrame();
      this._timer1.stop();
    }
  }

  setup(): void {
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.CID_CHECK, $m(this, "changeCIDChecker"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.ENTHRALL_LIGHT, $m(this, "readStates"));
  }

  changeCIDChecker(param1: CrazyTankSocketEvent): void {
    if (!this.inited) {
      this.init();
    }
    var _loc2_: PackageIn = param1.pkg;
    this._popCIDChecker = _loc2_.readBoolean();
    if (this._popCIDChecker) {
      this._timer1.start();
    }
    else {
      this.closeCIDCheckerFrame();
    }
  }

  readStates(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    this._enthrallSwicth = _loc2_.readBoolean();
    this._interfaceID = _loc2_.readInt();
    this._hasApproved = _loc2_.readBoolean();
    this._isMinor = _loc2_.readBoolean();
    this.updateEnthrallView();
  }

  updateEnthrallView(): void {
    if (!this._enthrallSwicth) {
      this.hideEnthrallLight();
      return;
    }
    if (this._hasApproved && !this._isMinor) {
      this.hideEnthrallLight();
      return;
    }
    if (!this.inited) {
      this.init();
    }
    if (this._enthrallSwicth) {
      if (this._hasApproved && !this._isMinor) {
        this.hideEnthrallLight();
      }
      else {
        this.showEnthrallLight();
      }
    }
    else {
      this.hideEnthrallLight();
    }
    this._view.changeBtn(false);
    this._view.changeToGameState(false);
    this._view.changeBtn(false);
    switch (StateManager.currentStateType) {
      case StateType.MAIN:
        this._view.changeBtn(!this._hasApproved);
        return;
      case StateType.TRAINER:
        this._view.changeToGameState(true);
        return;
      default:
        return;
    }
  }

  closeCIDCheckerFrame(): void {
    this.validateFrame.hide();
  }

  showCIDCheckerFrame(): void {
    if (this.interfaceID != 0) {
      LayerManager.Instance.addToLayer($as(ComponentFactory.Instance.creat("EnthrallValidateFrame17173"), Validate17173), LayerManager.GAME_DYNAMIC_LAYER, true, 0, false);
      return;
    }
    if (!this.validateFrame || !this.validateFrame.parent) {
      this.validateFrame = ComponentFactory.Instance.creat("EnthrallValidateFrame");
    }
    LayerManager.Instance.addToLayer(this.validateFrame, LayerManager.GAME_DYNAMIC_LAYER, true, 0, false);
  }

  showEnthrallLight(): void {
    LayerManager.Instance.addToLayer(this._view, LayerManager.GAME_TOP_LAYER, false, 0, false);
    this.updateLight();
  }

  hideEnthrallLight(): void {
    if (this._view && this._view.parent) {
      this._view.parent.removeChild(this._view);
    }
  }

  gameState(param1: number): void {
    param1 = +param1;
    this._view.x = param1 - 100;
    this._view.y = 15;
  }

  outGame(): void {
    this._view.x = 110;
    this._view.y = 5;
  }

  get enthrallSwicth(): boolean {
    return this._enthrallSwicth;
  }

  get isEnthrall(): boolean {
    return this.enthrallSwicth && (!this._hasApproved || this._isMinor);
  }

  get interfaceID(): number {
    if (!this._interfaceID) {
      return 0;
    }
    return this._interfaceID;
  }

}
$class(EnthrallManager, "ddt.manager.EnthrallManager", {
  fields(this: EnthrallManager) {
    this._view ??= null;
    this._timer ??= null;
    this._timer1 ??= null;
    this._loadedTime = 0;
    this._showEnthrallLight = false;
    this._popCIDChecker = false;
    this._enthrallSwicth ??= false;
    this._hasApproved ??= false;
    this._isMinor ??= false;
    this._interfaceID ??= 0;
    this.validateFrame ??= null;
    this.inited ??= false;
  },
  describe: "a:enthrallSwicth:Boolean:readonly;a:isEnthrall:Boolean:readonly;a:interfaceID:int:readonly",
});

class SingletonEnfocer {
  constructor() {
    $init(this);
  }

}
$class(SingletonEnfocer, "ddt.manager.SingletonEnfocer");
