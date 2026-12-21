// Gerado de `fightLib/command/BaseFightLibCommand.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init } from "@ddt/flash/as3";
import { IFightLibCommand } from "../IFightLibCommand";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { FightLibCommandEvent } from "../FightLibCommandEvent";
import type { Event } from "@ddt/flash/events/Event";

export class BaseFightLibCommand {
  declare _dispather: EventDispatcher;
  declare _excuteFunArr: any[];
  declare _completeFunArr: any[];
  declare _prepareFun: Function;
  declare _undoFunArr: any[];

  constructor() {
    $init(this);
    this._dispather = new EventDispatcher();
    this._excuteFunArr = new Array();
    this._completeFunArr = new Array();
    this._undoFunArr = new Array();
  }

  set completeFunArr(param1: any[]) {
    this._completeFunArr = param1;
  }

  get completeFunArr(): any[] {
    return this._completeFunArr;
  }

  get prepareFun(): Function {
    return this._prepareFun;
  }

  set prepareFun(param1: Function) {
    this._prepareFun = param1;
  }

  excute(): void {
    var _loc1_: Function = null;
    for (_loc1_ of $each(this._excuteFunArr)) {
      _loc1_();
    }
  }

  finish(): void {
    var _loc1_: Function = null;
    if (this._completeFunArr == null) {
      return;
    }
    for (_loc1_ of $each(this._completeFunArr)) {
      _loc1_();
    }
    this.dispatchEvent(new FightLibCommandEvent(FightLibCommandEvent.FINISH));
  }

  undo(): void {
    var _loc1_: Function = null;
    for (_loc1_ of $each(this._undoFunArr)) {
      _loc1_();
    }
  }

  addEventListener(param1: string, param2: Function, param3: boolean = false, param4: number = 0, param5: boolean = false): void {
    param4 |= 0;
    this._dispather.addEventListener(param1, param2, param3, param4, param5);
  }

  removeEventListener(param1: string, param2: Function, param3: boolean = false): void {
    this._dispather.removeEventListener(param1, param2, param3);
  }

  dispatchEvent(param1: Event): boolean {
    return this._dispather.dispatchEvent(param1);
  }

  hasEventListener(param1: string): boolean {
    return this._dispather.hasEventListener(param1);
  }

  willTrigger(param1: string): boolean {
    return this._dispather.willTrigger(param1);
  }

  get undoFunArr(): any[] {
    return this._undoFunArr;
  }

  set undoFunArr(param1: any[]) {
    this._undoFunArr = param1;
  }

  dispose(): void {
    this._dispather = null;
    this._excuteFunArr = null;
    this._completeFunArr = null;
    this._prepareFun = null;
    this._undoFunArr = null;
  }

  get excuteFunArr(): any[] {
    return this._excuteFunArr;
  }

  set excuteFunArr(param1: any[]) {
    this._excuteFunArr = param1;
  }

}
$class(BaseFightLibCommand, "fightLib.command.BaseFightLibCommand", {
  implements: [IFightLibCommand],
  fields(this: BaseFightLibCommand) {
    this._dispather ??= null;
    this._excuteFunArr ??= null;
    this._completeFunArr ??= null;
    this._prepareFun ??= null;
    this._undoFunArr ??= null;
  },
  describe: "a:completeFunArr:Array:readwrite;a:prepareFun:Function:readwrite;a:undoFunArr:Array:readwrite;a:excuteFunArr:Array:readwrite",
});
