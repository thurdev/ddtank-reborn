// Gerado de `trainer/data/Step.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { SocketManager } from "../../ddt/manager/SocketManager";

export class Step {
  declare FRAME_RATE: number;
  declare delay: number;
  declare _id: number;
  declare _execute: Function;
  declare _prepare: Function;
  declare _finish: Function;
  declare _isKey: boolean;

  static readonly POP_WELCOME: number = 1;
  static readonly POP_MOVE: number = 2;
  static readonly MOVE: number = 3;
  static readonly SPAWN: number = 4;
  static readonly POP_TIP_ONE: number = 5;
  static readonly POP_ENERGY: number = 6;
  static readonly ENERGY: number = 7;
  static readonly BEAT_LIVING_RIGHT: number = 8;
  static readonly BEAT_LIVING_LEFT: number = 9;
  static readonly PICK_ONE: number = 10;
  static readonly POP_EXPLAIN_ONE: number = 11;
  static readonly POP_WIN: number = 12;
  static readonly PLAY_ONE_GLOW: number = 20;
  static readonly POP_ANGLE: number = 21;
  static readonly SPAWN_SMALL_BOGU: number = 22;
  static readonly SPAWN_BIG_BOGU: number = 23;
  static readonly PICK_TEN: number = 24;
  static readonly POP_EXPLAIN_TEN: number = 25;
  static readonly POP_WIN_I: number = 26;
  static readonly PICK_POWER_THREE: number = 30;
  static readonly POP_POWER_THREE: number = 31;
  static readonly POP_WIN_II: number = 32;
  static readonly ARROW_THREE: number = 40;
  static readonly ARROW_POWER: number = 41;
  static readonly PICK_PLANE: number = 42;
  static readonly POP_PLANE: number = 43;
  static readonly POP_WIN_III: number = 44;
  static readonly BEAT_JIANJIAO_BOGU: number = 50;
  static readonly PICK_TWO_TWENTY: number = 51;
  static readonly POP_TWO_TWENTY: number = 52;
  static readonly POP_WIN_IV: number = 53;
  static readonly BEAT_ROBOT: number = 60;
  static readonly PICK_THREE_FOUR_FIVE: number = 61;
  static readonly POP_THREE_FOUR_FIVE: number = 62;
  static readonly POP_WIN_V: number = 63;
  static readonly STRENGTH_WEAPON_TIP: number = 70;
  static readonly STRENGTH_STONE_TIP: number = 71;
  static readonly COMPOSE_WEAPON_TIP: number = 72;
  static readonly COMPOSE_STONE_TIP: number = 73;
  static readonly FUSION_ITEM_TIP: number = 74;
  static readonly POP_LOST: number = 100;
  static readonly GAME_ROOM_OPEN: number = 1;
  static readonly GAIN_ADDONE: number = 2;
  static readonly GAME_ROOM_SHOW_OPEN: number = 3;
  static readonly GAME_ROOM_CLICKED: number = 4;
  static readonly GAIN_TEN_PERSENT: number = 5;
  static readonly USE_TEN_PERSENT_TIP: number = 6;
  static readonly BAG_OPEN: number = 7;
  static readonly BAG_OPEN_SHOW: number = 8;
  static readonly VANE_OPEN: number = 9;
  static readonly POWER_OPEN: number = 10;
  static readonly PLANE_OPEN: number = 11;
  static readonly THREE_OPEN: number = 12;
  static readonly CIVIL_OPEN: number = 13;
  static readonly MASTER_ROOM_OPEN: number = 14;
  static readonly CONSORTIA_OPEN: number = 15;
  static readonly DUNGEON_OPEN: number = 16;
  static readonly STORE_OPEN: number = 17;
  static readonly SHOP_OPEN: number = 18;
  static readonly HP_PROP_OPEN: number = 19;
  static readonly GUILD_PROP_OPEN: number = 20;
  static readonly POWER_PROP_OPEN: number = 21;
  static readonly HIDE_PROP_OPEN: number = 22;
  static readonly THREE_SHOW: number = 23;
  static readonly GET_CARD_GUILD: number = 24;
  static readonly POWER_SHOW: number = 25;
  static readonly POWER_TIP: number = 26;
  static readonly IM_OPEN: number = 27;
  static readonly IM_SHOW: number = 28;
  static readonly FROZE_PROP_OPEN: number = 32;
  static readonly PLANE_PROP_OPEN: number = 33;
  static readonly GET_ZXC_ITEM: number = 34;
  static readonly CHURCH_OPEN: number = 35;
  static readonly CHURCH_SHOW: number = 36;
  static readonly CHURCH_CLICKED: number = 37;
  static readonly CLICK_BAG: number = 38;
  static readonly VANE_TIP: number = 39;
  static readonly CAN_OPEN_MUTI: number = 44;
  static readonly POWER_STRIP_TIP: number = 45;
  static readonly CREATE_ROOM_TIP: number = 46;
  static readonly CREATE_ROOM_SURE_TIP: number = 47;
  static readonly START_GAME_TIP: number = 48;
  static readonly ACHIVED_THREE_QUEST: number = 49;
  static readonly PLANE_SHOW: number = 50;
  static readonly TWO_OPEN: number = 51;
  static readonly TWENTY_OPEN: number = 52;
  static readonly TWO_SHOW: number = 53;
  static readonly ZXC_TIP: number = 54;
  static readonly THIRTY_OPEN: number = 55;
  static readonly FORTY_OPEN: number = 56;
  static readonly FIFTY_OPEN: number = 57;
  static readonly THIRTY_SHOW: number = 58;
  static readonly ROUND_TIME_TIP: number = 59;
  static readonly CIVIL_SHOW: number = 60;
  static readonly CIVIL_CLICKED: number = 61;
  static readonly MASTER_ROOM_SHOW: number = 62;
  static readonly MASTER_ROOM_CLICKED: number = 63;
  static readonly CONSORTIA_SHOW: number = 64;
  static readonly CONSORTIA_CLICKED: number = 65;
  static readonly DUNGEON_SHOW: number = 66;
  static readonly DUNGEON_CLICKED: number = 67;
  static readonly CONSORTIA_CHAT: number = 70;
  static readonly SHOP_SHOW_BAR: number = 71;
  static readonly GUIDE_STRENGTH: number = 72;
  static readonly GUIDE_SHOP: number = 73;
  static readonly VANE_SHOW: number = 74;
  static readonly GUIDE_COMPOSE: number = 75;
  static readonly TOFF_LIST_OPEN: number = 76;
  static readonly TOFF_LIST_SHOW: number = 77;
  static readonly TOFF_LIST_CLICKED: number = 78;
  static readonly HOT_WELL_OPEN: number = 79;
  static readonly HOT_WELL_SHOW: number = 80;
  static readonly HOT_WELL_CLICKED: number = 81;
  static readonly AUCTION_OPEN: number = 82;
  static readonly AUCTION_SHOW: number = 83;
  static readonly AUCTION_CLICKED: number = 84;
  static readonly CAMPAIGN_LAB_OPEN: number = 85;
  static readonly CAMPAIGN_LAB_SHOW: number = 86;
  static readonly CAMPAIGN_LAB_CLICKED: number = 87;
  static readonly GUIDE_FUSION: number = 88;
  static readonly CHALLENGE_TIP: number = 89;
  static readonly VISIT_TOFF_LIST: number = 90;
  static readonly VISIT_AUCTION: number = 91;
  static readonly VISIT_CAMPAIGN_LAB: number = 92;
  static readonly ZXC_TIPII: number = 93;
  static readonly GUIDE_PLANE: number = 94;
  static readonly CHANNEL_OPEN: number = 95;
  static readonly CHANNEL_OPEN_SHOW: number = 96;
  static readonly MAIL_OPEN: number = 97;
  static readonly SIGN_OPEN: number = 99;
  static readonly SIGN_OPEN_SHOW: number = 100;
  static readonly BAGVIEW_WEAPON: number = 101;
  static readonly HALL_GUIDE: number = 102;
  static readonly GHOST_FIRST: number = 300;
  static readonly GHOSTPROP_FIRST: number = 301;
  static readonly OLD_PLAYER: number = 950;
  static readonly AVATAR_COLLECTION_OPEN_SHINE: number = 106;

  constructor(param1: number, param2: Function, param3: Function = null, param4: Function = null, param5: number = 0, param6: boolean = false) {
    param1 |= 0; param5 |= 0;
    $init(this);
    this._id = param1;
    this._execute = param2;
    this._prepare = param3;
    this._finish = param4;
    this._isKey = param6;
    if (param5 != 0) {
      this.delay = int(param5 / (1000 / this.FRAME_RATE));
    }
  }

  get ID(): number {
    return this._id;
  }

  prepare(): void {
    if (this._prepare != null) {
      this._prepare();
    }
  }

  execute(): boolean {
    return this._execute();
  }

  finish(): void {
    if (this._finish != null) {
      this._finish();
    }
    SocketManager.Instance.out.syncStep(this.ID, this._isKey);
  }

  dispose(): void {
    this._execute = null;
    this._prepare = null;
    this._finish = null;
  }

}
$class(Step, "trainer.data.Step", {
  fields(this: Step) {
    this.FRAME_RATE = 25;
    this.delay ??= 0;
    this._id ??= 0;
    this._execute ??= null;
    this._prepare ??= null;
    this._finish ??= null;
    this._isKey ??= false;
  },
  describe: "v:delay:int;a:ID:int:readonly",
});
