// Gerado de `character/action/BaseAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, XML } from "@ddt/flash/as3";
import { IAction } from "./IAction";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { PropertyChangeEvent } from "../../mx/events/PropertyChangeEvent";
import { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { Event } from "@ddt/flash/events/Event";

export class BaseAction {
  declare _asset: DisplayObject;
  declare _nextAction: string;
  declare _name: string;
  declare _priority: number;
  declare _len: number;
  declare _endStop: boolean;
  declare _sound: string;
  declare _type: number;
  declare _bindingEventDispatcher: EventDispatcher;

  static readonly BASE: number = -1;
  static readonly SIMPLE_ACTION: number = 0;
  static readonly COMPLEX_ACTION: number = 1;
  static readonly MOVIE_ACTION: number = 2;

  constructor(name: string = "", nextAction: string = "", priority: number = 0, endStop: boolean = false) {
    priority >>>= 0;
    $init(this);
    this._type = BaseAction.BASE;
    this._name = name;
    this._nextAction = nextAction;
    this._priority = priority;
    this._endStop = endStop;
  }

  get len(): number {
    return this._len;
  }

  get isEnd(): boolean {
    return true;
  }

  set _3373707name(value: string) {
    this._name = value;
  }

  get name(): string {
    return this._name;
  }

  set _1794985207nextAction(value: string) {
    this._nextAction = value;
  }

  get nextAction(): string {
    return this._nextAction;
  }

  set _1165461084priority(value: number) {
    value >>>= 0;
    this._priority = value;
  }

  get priority(): number {
    return this._priority;
  }

  get asset(): DisplayObject {
    return this._asset;
  }

  reset(): void {
  }

  dispose(): void {
    this._asset = null;
  }

  toXml(): XML {
    var result: XML = new XML("<action/>");
    result.setAttribute("type", this._type);
    result.setAttribute("name", this._name);
    result.setAttribute("next", this._nextAction);
    result.setAttribute("priority", this._priority);
    result.setAttribute("endStop", this._endStop);
    result.setAttribute("sound", this._sound);
    return result;
  }

  get endStop(): boolean {
    return this._endStop;
  }

  set _1607262339endStop(value: boolean) {
    this._endStop = value;
  }

  get sound(): string {
    return this._sound;
  }

  set _109627663sound(value: string) {
    this._sound = value;
  }

  set nextAction(param1: string) {
    var _loc2_: any = this.nextAction;
    if (_loc2_ !== param1) {
      this._1794985207nextAction = param1;
      if (this.hasEventListener("propertyChange")) {
        this.dispatchEvent(PropertyChangeEvent.createUpdateEvent(this, "nextAction", _loc2_, param1));
      }
    }
  }

  set sound(param1: string) {
    var _loc2_: any = this.sound;
    if (_loc2_ !== param1) {
      this._109627663sound = param1;
      if (this.hasEventListener("propertyChange")) {
        this.dispatchEvent(PropertyChangeEvent.createUpdateEvent(this, "sound", _loc2_, param1));
      }
    }
  }

  set priority(param1: number) {
    param1 >>>= 0;
    var _loc2_: any = this.priority;
    if (_loc2_ !== param1) {
      this._1165461084priority = param1;
      if (this.hasEventListener("propertyChange")) {
        this.dispatchEvent(PropertyChangeEvent.createUpdateEvent(this, "priority", _loc2_, param1));
      }
    }
  }

  set endStop(param1: boolean) {
    var _loc2_: any = this.endStop;
    if (_loc2_ !== param1) {
      this._1607262339endStop = param1;
      if (this.hasEventListener("propertyChange")) {
        this.dispatchEvent(PropertyChangeEvent.createUpdateEvent(this, "endStop", _loc2_, param1));
      }
    }
  }

  set name(param1: string) {
    var _loc2_: any = this.name;
    if (_loc2_ !== param1) {
      this._3373707name = param1;
      if (this.hasEventListener("propertyChange")) {
        this.dispatchEvent(PropertyChangeEvent.createUpdateEvent(this, "name", _loc2_, param1));
      }
    }
  }

  addEventListener(param1: string, param2: Function, param3: boolean = false, param4: number = 0, param5: boolean = false): void {
    param4 |= 0;
    this._bindingEventDispatcher.addEventListener(param1, param2, param3, param4, param5);
  }

  dispatchEvent(param1: Event): boolean {
    return this._bindingEventDispatcher.dispatchEvent(param1);
  }

  hasEventListener(param1: string): boolean {
    return this._bindingEventDispatcher.hasEventListener(param1);
  }

  removeEventListener(param1: string, param2: Function, param3: boolean = false): void {
    this._bindingEventDispatcher.removeEventListener(param1, param2, param3);
  }

  willTrigger(param1: string): boolean {
    return this._bindingEventDispatcher.willTrigger(param1);
  }

}
$class(BaseAction, "character.action.BaseAction", {
  implements: [IAction],
  fields(this: BaseAction) {
    this._asset ??= null;
    this._nextAction ??= null;
    this._name ??= null;
    this._priority ??= 0;
    this._len ??= 0;
    this._endStop ??= false;
    this._sound = "";
    this._type ??= 0;
    this._bindingEventDispatcher ??= null;
    this._bindingEventDispatcher = new EventDispatcher((this as IEventDispatcher));
  },
  describe: "a:len:int:readonly;a:isEnd:Boolean:readonly;a:name:String:readwrite;a:nextAction:String:readwrite;a:priority:uint:readwrite;a:asset:flash.display::DisplayObject:readonly;a:endStop:Boolean:readwrite;a:sound:String:readwrite",
});
