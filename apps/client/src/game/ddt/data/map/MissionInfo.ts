// Gerado de `ddt/data/map/MissionInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { RoomEvent } from "../../events/RoomEvent";
import type { BaseSettleInfo } from "../../../game/model/BaseSettleInfo";

export class MissionInfo extends EventDispatcher {
  declare id: number;
  declare missionIndex: number;
  declare nextMissionIndex: number;
  declare totalMissiton: number;
  declare totalCount: number;
  declare currentCount: number;
  declare title1: string;
  declare title2: string;
  declare title3: string;
  declare title4: string;
  declare currentValue1: number;
  declare currentValue2: number;
  declare currentValue3: number;
  declare currentValue4: number;
  declare totalValue1: number;
  declare totalValue2: number;
  declare totalValue3: number;
  declare totalValue4: number;
  declare countAssetPlace: number;
  declare currentTurn: number;
  declare totalTurn: number;
  declare name: string;
  declare success: string;
  declare failure: string;
  declare description: string;
  declare missionOverPlayer: any[];
  declare missionOverNPCMovies: any[];
  declare maxTime: number;
  declare canEnterFinall: boolean;
  declare pic: string;
  declare param1: number;
  declare param2: number;
  declare tackCardType: number;
  declare tryagain: number;
  declare _maxTurnCount: number;
  declare _turnCount: number;

  static readonly BIG_TACK_CARD: number = 2;
  static readonly SMALL_TAKE_CARD: number = 1;
  static readonly HAVE_NO_CARD: number = 0;

  constructor() {
    super();
    $init(this);
  }

  findMissionOverInfo(param1: number): BaseSettleInfo {
    param1 |= 0;
    if (this.missionOverPlayer == null) {
      return null;
    }
    var _loc2_: number = 0;
    while (_loc2_ < this.missionOverPlayer.length) {
      if (this.missionOverPlayer[_loc2_].playerid == param1) {
        return this.missionOverPlayer[_loc2_];
      }
      _loc2_++;
    }
    return null;
  }

  parseString(param1: string): void {
    var _loc2_: any[] = param1.split(",");
    this.title1 = "";
    this.title2 = "";
    this.title3 = "";
    this.title4 = "";
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_.length) {
      if (_loc2_[_loc3_] == null) {
        return;
      }
      $dset(this, "title" + (_loc3_ + 1), _loc2_[_loc3_].toString());
      _loc3_++;
    }
  }

  get maxTurnCount(): number {
    return this._maxTurnCount;
  }

  set maxTurnCount(param1: number) {
    param1 |= 0;
    this._maxTurnCount = param1;
  }

  get turnCount(): number {
    return this._turnCount;
  }

  set turnCount(param1: number) {
    param1 |= 0;
    if (this._turnCount != param1) {
      this._turnCount = param1;
      this.dispatchEvent(new RoomEvent(RoomEvent.TURNCOUNT_CHANGED));
    }
  }

}
$class(MissionInfo, "ddt.data.map.MissionInfo", {
  fields(this: MissionInfo) {
    this.id ??= 0;
    this.missionIndex ??= 0;
    this.nextMissionIndex ??= 0;
    this.totalMissiton ??= 0;
    this.totalCount ??= 0;
    this.currentCount ??= 0;
    this.title1 = "";
    this.title2 = "";
    this.title3 = "";
    this.title4 = "";
    this.currentValue1 ??= 0;
    this.currentValue2 ??= 0;
    this.currentValue3 ??= 0;
    this.currentValue4 ??= 0;
    this.totalValue1 ??= 0;
    this.totalValue2 ??= 0;
    this.totalValue3 ??= 0;
    this.totalValue4 ??= 0;
    this.countAssetPlace = 1;
    this.currentTurn ??= 0;
    this.totalTurn ??= 0;
    this.name ??= null;
    this.success = "";
    this.failure = "";
    this.description = "";
    this.missionOverPlayer ??= null;
    this.missionOverNPCMovies ??= null;
    this.maxTime ??= 0;
    this.canEnterFinall ??= false;
    this.pic ??= null;
    this.param1 ??= 0;
    this.param2 ??= 0;
    this.tackCardType = 0;
    this.tryagain = 0;
    this._maxTurnCount = 0;
    this._turnCount ??= 0;
  },
  describe: "v:id:int;v:missionIndex:int;v:nextMissionIndex:int;v:totalMissiton:int;v:totalCount:int;v:currentCount:int;v:title1:String;v:title2:String;v:title3:String;v:title4:String;v:currentValue1:int;v:currentValue2:int;v:currentValue3:int;v:currentValue4:int;v:totalValue1:int;v:totalValue2:int;v:totalValue3:int;v:totalValue4:int;v:countAssetPlace:int;v:currentTurn:int;v:totalTurn:int;v:name:String;v:success:String;v:failure:String;v:description:String;v:missionOverPlayer:Array;v:missionOverNPCMovies:Array;v:maxTime:int;v:canEnterFinall:Boolean;v:pic:String;v:param1:int;v:param2:int;v:tackCardType:int;v:tryagain:int;a:maxTurnCount:int:readwrite;a:turnCount:int:readwrite",
});
