// Gerado de `activeEvents/ActiveEventsModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $statics } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import type { ActiveEventsInfo } from "./data/ActiveEventsInfo";

export class ActiveEventsModel extends EventDispatcher {
  declare _list: any[];
  declare _activesList: any[];

  declare static newMovement: Dictionary;

  constructor() {
    super();
    $init(this);
  }

  get actives(): any[] {
    return this._activesList;
  }

  get list(): any[] {
    return this._list;
  }

  set actives(param1: any[]) {
    this._list = param1;
    this._activesList = this._list.concat();
    this.filtTime();
    this._activesList = this.sortActives();
  }

  filtTime(): void {
    var _loc2_: ActiveEventsInfo = null;
    var _loc1_: number = this.actives.length - 1;
    while (_loc1_ >= 0) {
      _loc2_ = this.actives[_loc1_];
      if (_loc2_.overdue()) {
        this.actives.splice(_loc1_, 1);
      }
      _loc1_--;
    }
  }

  sortActives(): any[] {
    var _loc5_: ActiveEventsInfo = null;
    var _loc1_: any[] = new Array();
    var _loc2_: any[] = new Array();
    var _loc3_: any[] = new Array();
    var _loc4_: number = 0;
    while (_loc4_ < this.actives.length) {
      _loc5_ = this.actives[_loc4_];
      if (_loc5_.Type == 0) {
        _loc3_.push(_loc5_);
      }
      else if (_loc5_.Type == 1) {
        _loc2_.push(_loc5_);
        if (ActiveEventsModel.newMovement.get(_loc5_.ActiveID) == null) {
          ActiveEventsModel.newMovement.set(_loc5_.ActiveID, false);
        }
      }
      else if (_loc5_.Type == 2) {
        _loc1_.push(_loc5_);
      }
      _loc4_++;
    }
    return _loc1_.concat(_loc2_, _loc3_);
  }

}
$class(ActiveEventsModel, "activeEvents.ActiveEventsModel", {
  fields(this: ActiveEventsModel) {
    this._list ??= null;
    this._activesList ??= null;
  },
  describe: "a:actives:Array:readwrite;a:list:Array:readonly",
});
$statics(ActiveEventsModel, ["newMovement"], () => {
  ActiveEventsModel.newMovement = new Dictionary();
});
