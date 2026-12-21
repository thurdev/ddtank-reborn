// Gerado de `ddt/manager/ServerConfigManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, int } from "@ddt/flash/as3";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { PlayerManager } from "./PlayerManager";
import type { DictionaryData } from "../../road7th/data/DictionaryData";
import type { ServerConfigAnalyz } from "../data/analyze/ServerConfigAnalyz";
import type { ServerConfigInfo } from "../data/ServerConfigInfo";

export class ServerConfigManager {
  declare _BindMoneyMax: any[];
  declare _VIPExtraBindMoneyUpper: any[];
  declare _serverConfigInfoList: DictionaryData;

  static _instance: ServerConfigManager = null;
  static readonly MARRT_ROOM_CREATE_MONET: string = "MarryRoomCreateMoney";
  static readonly MISSION_RICHES: string = "MissionRiches";
  static readonly VIP_EXP_NEEDEDFOREACHLV: string = "VIPExpNeededForEachLv";
  static readonly HOT_SPRING_EXP: string = "HotSpringExp";
  static readonly FIRSTRECHARGE_RETURN: string = "FirstChargeReturn";
  static readonly PLAYER_MIN_LEVEL: string = "PlayerMinLevel";
  static readonly WARRIORFAMRAIDPRICEPERMIN: string = "WarriorFamRaidPricePerMin";
  static readonly VIP_PRIVILEGE: string = "VIPPrivilege";
  static readonly PRIVILEGE_CANBUYFERT: string = "8";
  static readonly PET_SCORE_ENABLE: string = "IsOpenPetScore";
  static readonly ISCHICKENACTIVEKEYOPEN: string = "IsChickenActiveKeyOpen";
  static readonly CHICKENACTIVEKEYLVAWARDNEEDPRESTIGE: string = "ChickenActiveKeyLvAwardNeedPrestige";
  static readonly LIGHTROAD_MINLEVEL: string = "GoodsCollectMinLevel";
  static readonly AUCTION_RATE: string = "Cess";
  static readonly TOTEMPROPMONEYOFFSET: string = "TotemPropMoneyOffset";
  static readonly VIPEXTTRA_BIND_MOMEYUPPER: string = "VIPExtraBindMoneyUpper";
  static privileges: Dictionary = null;

  constructor() {
    $init(this);
  }

  static get instance(): ServerConfigManager {
    if (ServerConfigManager._instance == null) {
      ServerConfigManager._instance = new ServerConfigManager();
    }
    return ServerConfigManager._instance;
  }

  getserverConfigInfo(param1: ServerConfigAnalyz): void {
    this._serverConfigInfoList = param1.serverConfigInfoList;
    this._BindMoneyMax = this._serverConfigInfoList.get("BindMoneyMax").Value.split("|");
    this._VIPExtraBindMoneyUpper = this._serverConfigInfoList.get("VIPExtraBindMoneyUpper").Value.split("|");
  }

  get serverConfigInfo(): DictionaryData {
    return this._serverConfigInfoList;
  }

  get weddingMoney(): any[] {
    return this.findInfoByName(ServerConfigManager.MARRT_ROOM_CREATE_MONET).Value.split(",");
  }

  get MissionRiches(): any[] {
    return this.findInfoByName(ServerConfigManager.MISSION_RICHES).Value.split("|");
  }

  get VIPExpNeededForEachLv(): any[] {
    return this.findInfoByName(ServerConfigManager.VIP_EXP_NEEDEDFOREACHLV).Value.split("|");
  }

  get HotSpringExp(): any[] {
    return this.findInfoByName(ServerConfigManager.HOT_SPRING_EXP).Value.split(",");
  }

  findInfoByName(param1: string): ServerConfigInfo {
    return this._serverConfigInfoList.get(param1);
  }

  getPrivilegeString(param1: number): string {
    param1 |= 0;
    var _loc2_: any = this.findInfoByName(ServerConfigManager.VIP_PRIVILEGE);
    if (_loc2_) {
      return String(_loc2_.Value);
    }
    return null;
  }

  getFirstRechargeRebateAndValue(): any[] {
    var _loc1_: any = this.findInfoByName(ServerConfigManager.FIRSTRECHARGE_RETURN);
    if (_loc1_) {
      return this.findInfoByName(ServerConfigManager.FIRSTRECHARGE_RETURN).Value.split("|");
    }
    return [1, 998];
  }

  get minOpenPetSystemLevel(): number {
    var _loc1_: any = this.findInfoByName(ServerConfigManager.PLAYER_MIN_LEVEL);
    return int(_loc1_.Value);
  }

  get WarriorFamRaidPricePerMin(): number {
    return Number(this.findInfoByName(ServerConfigManager.WARRIORFAMRAIDPRICEPERMIN).Value);
  }

  getPrivilegeMinLevel(param1: string): number {
    var _loc2_: any = null;
    var _loc3_: number = 0;
    var _loc4_: any[] = null;
    var _loc5_: string = null;
    var _loc6_: string = null;
    if (ServerConfigManager.privileges == null) {
      _loc2_ = this.findInfoByName(ServerConfigManager.VIP_PRIVILEGE);
      _loc3_ = 1;
      _loc4_ = String(_loc2_.Value).split("|");
      ServerConfigManager.privileges = new Dictionary();
      for (_loc5_ of $each(_loc4_)) {
        for (_loc6_ of $each(_loc5_.split(","))) {
          ServerConfigManager.privileges.set(_loc6_, _loc3_);
        }
        _loc3_++;
      }
    }
    return int(ServerConfigManager.privileges.get(param1));
  }

  get petScoreEnable(): boolean {
    var _loc1_: ServerConfigInfo = this.findInfoByName(ServerConfigManager.PET_SCORE_ENABLE);
    if (_loc1_) {
      return _loc1_.Value.toLowerCase() != "false";
    }
    return false;
  }

  //Code ga hanh
  get chickActivationIsOpen(): boolean {
    var _loc1_: ServerConfigInfo = this.findInfoByName(ServerConfigManager.ISCHICKENACTIVEKEYOPEN);
    if (_loc1_) {
      return _loc1_.Value.toLowerCase() == "true";
    }
    return false;
  }

  get chickenActiveKeyLvAwardNeedPrestige(): any[] {
    var _loc1_: ServerConfigInfo = this.findInfoByName(ServerConfigManager.CHICKENACTIVEKEYLVAWARDNEEDPRESTIGE);
    if (_loc1_) {
      return _loc1_.Value.split("|");
    }
    return null;
  }

  //
  get lightRoadLevel(): number {
    return int(this.findInfoByName(ServerConfigManager.LIGHTROAD_MINLEVEL).Value);
  }

  get AuctionRate(): string {
    return String(Number(this.findInfoByName(ServerConfigManager.AUCTION_RATE).Value) * 100);
  }

  get totemSignDiscount(): number {
    var _loc1_: ServerConfigInfo = this.findInfoByName(ServerConfigManager.TOTEMPROPMONEYOFFSET);
    if (_loc1_) {
      return Number(_loc1_.Value);
    }
    return 40;
  }

  getBindBidLimit(param1: number, param2: number = 0): number {
    param1 |= 0; param2 |= 0;
    var _loc3_: number = param1 % 10 == 0 ? int(int(int(this._BindMoneyMax[int(param1 / 10) - 1]))) : int(int(int(this._BindMoneyMax[int(param1 / 10)])));
    var _loc4_: number = 0;
    if (PlayerManager.Instance.Self.IsVIP && param2 > 0) {
      _loc4_ = int(this._VIPExtraBindMoneyUpper[param2 - 1]);
    }
    return _loc3_ + _loc4_;
  }

  get VIPExtraBindMoneyUpper(): any[] {
    return this.findInfoByName(ServerConfigManager.VIPEXTTRA_BIND_MOMEYUPPER).Value.split("|");
  }

}
$class(ServerConfigManager, "ddt.manager.ServerConfigManager", {
  fields(this: ServerConfigManager) {
    this._BindMoneyMax ??= null;
    this._VIPExtraBindMoneyUpper ??= null;
    this._serverConfigInfoList ??= null;
  },
  describe: "a:serverConfigInfo:road7th.data::DictionaryData:readonly;a:weddingMoney:Array:readonly;a:MissionRiches:Array:readonly;a:VIPExpNeededForEachLv:Array:readonly;a:HotSpringExp:Array:readonly;a:minOpenPetSystemLevel:int:readonly;a:WarriorFamRaidPricePerMin:Number:readonly;a:petScoreEnable:Boolean:readonly;a:chickActivationIsOpen:Boolean:readonly;a:chickenActiveKeyLvAwardNeedPrestige:Array:readonly;a:lightRoadLevel:int:readonly;a:AuctionRate:String:readonly;a:totemSignDiscount:Number:readonly;a:VIPExtraBindMoneyUpper:Array:readonly",
});
