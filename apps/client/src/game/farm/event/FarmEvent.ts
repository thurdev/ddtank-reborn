// Gerado de `farm/event/FarmEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class FarmEvent extends Event {
  static readonly FIELDS_INFO_READY: string = "fieldsInfoReady";
  static readonly FRIEND_INFO_READY: string = "friendInfoReady";
  static readonly ENTER_FRIEND_FARM: string = "enterFriendFarm";
  static readonly HAS_SEEDING: string = "hasSeeding";
  static readonly FRUSH_FIELD: string = "frushField";
  static readonly GAIN_FIELD: string = "gainField";
  static readonly PAY_FIELD: string = "payField";
  static readonly ACCELERATE_FIELD: string = "accelerateField";
  static readonly FOOD_COMPOSE_LISE_READY: string = "accelerateField";
  static readonly HELPER_SWITCH_FIELD: string = "helperSwitchField";
  static readonly HELPER_KEY_FIELD: string = "helperkeyfield";
  static readonly KILLCROP_FIELD: string = "killCropField";
  static readonly UPDATE_HELPERISAUTO: string = "updateHelperIsAuto";
  static readonly NOENOUTHSEED: string = "NoEnoughSeed";
  static readonly BEGIN_HELPER: string = "beginHelper";
  static readonly STOP_HELPER: string = "stopHelper";
  static readonly OUT_SELF_FARM: string = "outSelfFarm";
  static readonly CONFIRM_STOP_HELPER: string = "confirmStopHelper";
  static readonly PAY_HELPER: string = "payHepler";
  static readonly LOADER_SUPER_PET_FOOD_PRICET_LIST: string = "loaderSuperPetFoodPricetList";
  static readonly UPDATE_BUY_EXP_REMAIN_NUM: string = "updateBuyExpRemainNum";
  static readonly FIELDBLOCK_CLICK: string = "fieldblockclick";
  static readonly FRIENDLIST_UPDATESTOLEN: string = "friendList_updateStolen";
  static readonly ARRANGE_FRIEND_FARM: string = "arrangeFriendFarm";

  constructor(param1: string, param2: boolean = false, param3: boolean = false) {
    super(param1, param2, param3);
    $init(this);
  }

}
$class(FarmEvent, "farm.event.FarmEvent");
