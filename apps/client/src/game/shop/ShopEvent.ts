// Gerado de `shop/ShopEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";
import type { PlayerInfo } from "../ddt/data/player/PlayerInfo";

export class ShopEvent extends Event {
  declare param: any;
  declare model: PlayerInfo;

  static readonly ADD_CAR_EQUIP: string = "addcarequip";
  static readonly REMOVE_CAR_EQUIP: string = "removecarequip";
  static readonly UPDATE_CAR: string = "updateCar";
  static readonly ADD_TEMP_EQUIP: string = "addTempEquip";
  static readonly REMOVE_TEMP_EQUIP: string = "removetempequip";
  static readonly CLEAR_TEMP: string = "cleartemp";
  static readonly FITTINGMODEL_CHANGE: string = "fittingmodelchange";
  static readonly SELECTEDEQUIP_CHANGE: string = "selectedequipchange";
  static readonly STYLE_CHANNGE: string = "stylechannge";
  static readonly COST_UPDATE: string = "costChange";
  static readonly COLOR_SELECTED: string = "colorSelected";
  static readonly ITEMINFO_CHANGE: string = "itemInfoChange";
  static readonly CLOSE_SAVEPANEL: string = "closeSavePanel";
  static readonly ENABLE_SVAEBTN: string = "enableSaveBtn";

  constructor(param1: string, param2: any = null, param3: PlayerInfo = null) {
    var $pre_param: any = null;
    $pre_param = param2;
    var $pre_model: PlayerInfo = null;
    $pre_model = param3;
    super(...$pre(new.target, { "param": $pre_param, "model": $pre_model }, [param1, undefined, undefined]) as [any, any, any]);
    $init(this);
  }

}
$class(ShopEvent, "shop.ShopEvent", {
  fields(this: ShopEvent) {
    this.param ??= null;
    this.model ??= null;
  },
  describe: "v:param:Object;v:model:ddt.data.player::PlayerInfo",
});
