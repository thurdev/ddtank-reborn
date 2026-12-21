// Gerado de `hallIcon/model/HallIconModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { HallIconEvent } from "../event/HallIconEvent";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";

export class HallIconModel extends EventDispatcher {
  declare expblessedIsOpen: boolean;
  declare expblessedValue: number;
  declare vipLvlIsOpen: boolean;
  declare kingBlessIsOpen: boolean;
  declare wonderFulPlayIsOpen: boolean;
  declare everyDayActivityIsOpen: boolean;
  declare activityIsOpen: boolean;
  declare firstRechargeIsOpen: boolean;
  declare cacheRightIconDic: Dictionary;
  declare cacheRightIconTask: any;
  declare cacheRightIconLevelLimit: Dictionary;

  constructor(target: IEventDispatcher = null) {
    super(target);
    $init(this);
    this.cacheRightIconDic = new Dictionary();
    this.cacheRightIconLevelLimit = new Dictionary();
  }

  dataChange(_eventType: string, _resultData: any = null): void {
    this.dispatchEvent(new HallIconEvent(_eventType, _resultData));
  }

}
$class(HallIconModel, "hallIcon.model.HallIconModel", {
  fields(this: HallIconModel) {
    this.expblessedIsOpen ??= false;
    this.expblessedValue ??= 0;
    this.vipLvlIsOpen ??= false;
    this.kingBlessIsOpen ??= false;
    this.wonderFulPlayIsOpen ??= false;
    this.everyDayActivityIsOpen ??= false;
    this.activityIsOpen ??= false;
    this.firstRechargeIsOpen ??= false;
    this.cacheRightIconDic ??= null;
    this.cacheRightIconTask ??= null;
    this.cacheRightIconLevelLimit ??= null;
  },
  describe: "v:expblessedIsOpen:Boolean;v:expblessedValue:int;v:vipLvlIsOpen:Boolean;v:kingBlessIsOpen:Boolean;v:wonderFulPlayIsOpen:Boolean;v:everyDayActivityIsOpen:Boolean;v:activityIsOpen:Boolean;v:firstRechargeIsOpen:Boolean;v:cacheRightIconDic:flash.utils::Dictionary;v:cacheRightIconTask:Object;v:cacheRightIconLevelLimit:flash.utils::Dictionary",
});
