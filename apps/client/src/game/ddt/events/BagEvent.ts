// Gerado de `ddt/events/BagEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";

export class BagEvent extends Event {
  declare _flag: boolean;
  declare _needSecond: boolean;
  declare _changedSlot: Dictionary;
  declare _passwordArray: any[];

  static readonly UPDATE: string = "update";
  static readonly PSDPRO: string = "password protection";
  static readonly BACK_STEP: string = "backStep";
  static readonly CHANGEPSW: string = "changePassword";
  static readonly DELPSW: string = "deletePassword";
  static readonly AFTERDEL: string = "afterDel";
  static readonly NEEDPRO: string = "needprotection";
  static readonly UPDATE_SUCCESS: string = "updateSuccess";
  static readonly CLEAR = "clearSuccess";
  static readonly PSW_CLOSE: string = "passwordClose";
  static readonly UPDATE_Exalt: string = "update_exalt";
  static readonly GEMSTONE_BUG_COUNT: string = "gemstone_buy_count";

  constructor(param1: string, param2: Dictionary) {
    var $pre__changedSlot: Dictionary = null;
    $pre__changedSlot = param2;
    super(...$pre(new.target, { "_changedSlot": $pre__changedSlot }, [param1]) as [any]);
    $init(this);
  }

  get changedSlots(): Dictionary {
    return this._changedSlot;
  }

  get passwordArray(): any[] {
    return this._passwordArray;
  }

  set passwordArray(param1: any[]) {
    this._passwordArray = param1;
  }

  get flag(): boolean {
    return this._flag;
  }

  set flag(param1: boolean) {
    this._flag = param1;
  }

  get needSecond(): boolean {
    return this._needSecond;
  }

  set needSecond(param1: boolean) {
    this._needSecond = param1;
  }

}
$class(BagEvent, "ddt.events.BagEvent", {
  fields(this: BagEvent) {
    this._flag ??= false;
    this._needSecond ??= false;
    this._changedSlot ??= null;
    this._passwordArray ??= null;
  },
  describe: "a:changedSlots:flash.utils::Dictionary:readonly;a:passwordArray:Array:readwrite;a:flag:Boolean:readwrite;a:needSecond:Boolean:readwrite",
});
