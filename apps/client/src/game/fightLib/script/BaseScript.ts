// Gerado de `fightLib/script/BaseScript.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, $m } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { FightLibCommandEvent } from "../FightLibCommandEvent";
import { Event } from "@ddt/flash/events/Event";
import type { IFightLibCommand } from "../IFightLibCommand";
import type { BaseFightLibCommand } from "../command/BaseFightLibCommand";

export class BaseScript extends EventDispatcher {
  declare _type: number;
  declare _commonds: any[];
  declare _index: number;
  declare _initialized: boolean;
  declare _isPaused: boolean;
  declare _currentCommand: IFightLibCommand;
  declare _host: any;
  declare _hasRestarted: boolean;

  constructor(param1: any) {
    super();
    $init(this);
    this._host = param1;
    this._initialized = false;
    this._commonds = new Array();
    this.initializeScript();
  }

  initializeScript(): void {
    this._initialized = true;
  }

  start(): void {
    if (this._initialized) {
      this.initEvents();
      this._index = 0;
      this.next();
      return;
    }
    throw new Error("在脚本初始化前调用脚本");
  }

  restart(): void {
    var _loc1_: IFightLibCommand = null;
    for (_loc1_ of $each(this._commonds)) {
      _loc1_.undo();
    }
    this.removeEvents();
    this._isPaused = false;
    this._currentCommand = null;
    this.start();
    this._hasRestarted = true;
  }

  next(): void {
    if (this._index < this._commonds.length) {
      this._commonds[this._index++].excute();
    }
    else {
      this.finish();
    }
  }

  initEvents(): void {
    var _loc1_: IFightLibCommand = null;
    for (_loc1_ of $each(this._commonds)) {
      _loc1_.addEventListener(FightLibCommandEvent.FINISH, $m(this, "__finishHandler"));
      _loc1_.addEventListener(FightLibCommandEvent.WAIT, $m(this, "__waitHandler"));
    }
  }

  removeEvents(): void {
    var _loc1_: IFightLibCommand = null;
    for (_loc1_ of $each(this._commonds)) {
      _loc1_.removeEventListener(Event.COMPLETE, $m(this, "__finishHandler"));
      _loc1_.removeEventListener(Event.DEACTIVATE, $m(this, "__waitHandler"));
    }
  }

  __finishHandler(param1: Event): void {
    if (!this._isPaused) {
      this.next();
    }
  }

  __waitHandler(param1: Event): void {
    this.pause();
  }

  finish(): void {
    this._index = 0;
    this.removeEvents();
    this.dispatchEvent(new Event(Event.COMPLETE));
  }

  pause(): void {
    this._isPaused = true;
    this._currentCommand = this._commonds[this._index - 1];
  }

  continueScript(): void {
    this._isPaused = false;
    if (this._currentCommand) {
      this._currentCommand.finish();
    }
  }

  get hasRestarted(): boolean {
    return this._hasRestarted;
  }

  dispose(): void {
    var _loc1_: BaseFightLibCommand = null;
    this._host = null;
    for (_loc1_ of $each(this._commonds)) {
      _loc1_.dispose();
    }
    this._commonds = null;
    this._currentCommand = null;
  }

}
$class(BaseScript, "fightLib.script.BaseScript", {
  fields(this: BaseScript) {
    this._type ??= 0;
    this._commonds ??= null;
    this._index ??= 0;
    this._initialized ??= false;
    this._isPaused ??= false;
    this._currentCommand ??= null;
    this._host ??= null;
    this._hasRestarted ??= false;
  },
  describe: "a:hasRestarted:Boolean:readonly",
});
