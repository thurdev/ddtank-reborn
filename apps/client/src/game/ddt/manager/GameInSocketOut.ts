// Gerado de `ddt/manager/GameInSocketOut.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $statics, int } from "@ddt/flash/as3";
import { PackageOut } from "../../road7th/comm/PackageOut";
import { ePackageType } from "../data/socket/ePackageType";
import { PlayerManager } from "./PlayerManager";
import { GameRoomPackageType } from "../data/socket/GameRoomPackageType";
import { CrazyTankPackageType } from "../data/socket/CrazyTankPackageType";
import { SocketManager } from "./SocketManager";
import type { ByteSocket } from "../../road7th/comm/ByteSocket";
import type { Point } from "@ddt/flash/geom/Point";

export class GameInSocketOut {
  declare static _socket: ByteSocket;

  constructor() {
    $init(this);
  }

  static sendGetScenePlayer(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.SCENE_USERS_LIST);
    _loc2_.writeByte(param1);
    _loc2_.writeByte(6);
    GameInSocketOut.sendPackage(_loc2_);
  }

  static sendInviteGame(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.GAME_INVITE);
    _loc2_.writeInt(param1);
    GameInSocketOut.sendPackage(_loc2_);
  }

  static sendBuyProp(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.PROP_BUY);
    _loc2_.writeInt(param1);
    GameInSocketOut.sendPackage(_loc2_);
  }

  static sendSellProp(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.PROP_SELL);
    _loc3_.writeInt(param1);
    _loc3_.writeInt(param2);
    GameInSocketOut.sendPackage(_loc3_);
  }

  static sendGameRoomSetUp(param1: number, param2: number, param3: boolean = false, param4: string = "", param5: string = "", param6: number = 2, param7: number = 0, param8: number = 0, param9: boolean = false, param10: number = 0): void {
    param1 |= 0; param2 |= 0; param6 |= 0; param7 |= 0; param8 |= 0; param10 |= 0;
    var _loc11_: number = PlayerManager.Instance.Self.Grade < 5 ? int(int(4)) : int(int(param6));
    var _loc12_: PackageOut = new PackageOut(ePackageType.GAME_ROOM);
    _loc12_.writeInt(GameRoomPackageType.GAME_ROOM_SETUP_CHANGE);
    _loc12_.writeInt(param1);
    _loc12_.writeByte(param2);
    _loc12_.writeBoolean(param3);
    _loc12_.writeUTF(param4);
    _loc12_.writeUTF(param5);
    _loc12_.writeByte(_loc11_);
    _loc12_.writeByte(param7);
    _loc12_.writeInt(param8);
    _loc12_.writeBoolean(param9);
    _loc12_.writeInt(param10);
    GameInSocketOut.sendPackage(_loc12_);
  }

  static sendCreateRoom(param1: string, param2: number, param3: number = 2, param4: string = ""): void {
    param2 |= 0; param3 |= 0;
    var _loc5_: number = PlayerManager.Instance.Self.Grade < 5 ? int(int(4)) : int(int(param3));
    var _loc6_: PackageOut = new PackageOut(ePackageType.GAME_ROOM);
    _loc6_.writeInt(GameRoomPackageType.GAME_ROOM_CREATE);
    _loc6_.writeByte(param2);
    _loc6_.writeByte(_loc5_);
    _loc6_.writeUTF(param1);
    _loc6_.writeUTF(param4);
    GameInSocketOut.sendPackage(_loc6_);
  }

  static sendGameRoomPlaceState(param1: number, param2: number, param3: boolean = false, param4: number = -100): void {
    param1 |= 0; param2 |= 0; param4 |= 0;
    var _loc5_: PackageOut = new PackageOut(ePackageType.GAME_ROOM);
    _loc5_.writeInt(GameRoomPackageType.GAME_ROOM_UPDATE_PLACE);
    _loc5_.writeByte(param1);
    _loc5_.writeInt(param2);
    _loc5_.writeBoolean(param3);
    _loc5_.writeInt(param4);
    GameInSocketOut.sendPackage(_loc5_);
  }

  static sendGameRoomKick(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.GAME_ROOM);
    _loc2_.writeInt(GameRoomPackageType.GAME_ROOM_KICK);
    _loc2_.writeByte(param1);
    GameInSocketOut.sendPackage(_loc2_);
  }

  static sendExitScene(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.SCENE_REMOVE_USER);
    GameInSocketOut.sendPackage(_loc1_);
  }

  static sendGamePlayerExit(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.GAME_ROOM);
    _loc1_.writeInt(GameRoomPackageType.GAME_ROOM_REMOVEPLAYER);
    GameInSocketOut.sendPackage(_loc1_);
  }

  static sendGameTeam(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.GAME_ROOM);
    _loc2_.writeInt(GameRoomPackageType.GAME_TEAM);
    _loc2_.writeByte(param1);
    GameInSocketOut.sendPackage(_loc2_);
  }

  static sendFlagMode(param1: boolean): void {
    var _loc2_: PackageOut = new PackageOut(ePackageType.GAME_CMD);
    _loc2_.writeByte(CrazyTankPackageType.WANNA_LEADER);
    _loc2_.writeBoolean(param1);
    GameInSocketOut.sendPackage(_loc2_);
  }

  static sendGameStart(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.GAME_ROOM);
    _loc1_.writeInt(GameRoomPackageType.GAME_START);
    GameInSocketOut.sendPackage(_loc1_);
  }

  static sendGameMissionStart(param1: boolean): void {
    var _loc2_: PackageOut = new PackageOut(CrazyTankPackageType.GAME_MISSION_START);
    _loc2_.writeBoolean(param1);
    GameInSocketOut.sendPackage(_loc2_);
  }

  static sendGameMissionPrepare(param1: number, param2: boolean): void {
    param1 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.GAME_CMD);
    _loc3_.writeByte(CrazyTankPackageType.GAME_MISSION_PREPARE);
    _loc3_.writeBoolean(param2);
    GameInSocketOut.sendPackage(_loc3_);
  }

  static sendLoadingProgress(param1: number): void {
    param1 = +param1;
    var _loc2_: PackageOut = new PackageOut(ePackageType.GAME_CMD);
    _loc2_.writeByte(CrazyTankPackageType.LOAD);
    _loc2_.writeInt(param1);
    GameInSocketOut.sendPackage(_loc2_);
  }

  static sendPlayerState(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.GAME_ROOM);
    _loc2_.writeInt(GameRoomPackageType.GAME_PLAYER_STATE_CHANGE);
    _loc2_.writeByte(param1);
    GameInSocketOut.sendPackage(_loc2_);
  }

  static sendGameCMDBlast(param1: number, param2: number, param3: number, param4: number): void {
    param1 |= 0; param2 |= 0; param3 |= 0; param4 |= 0;
    var _loc5_: PackageOut = new PackageOut(ePackageType.GAME_CMD);
    _loc5_.writeByte(CrazyTankPackageType.BLAST);
    _loc5_.writeInt(param1);
    _loc5_.writeInt(param2);
    _loc5_.writeInt(param3);
    _loc5_.writeInt(param4);
    GameInSocketOut.sendPackage(_loc5_);
  }

  static sendGameCMDChange(param1: number, param2: number, param3: number, param4: number, param5: number): void {
    param1 |= 0; param2 |= 0; param3 |= 0; param4 |= 0; param5 |= 0;
    var _loc6_: PackageOut = new PackageOut(ePackageType.GAME_CMD);
    _loc6_.writeByte(CrazyTankPackageType.CHANGEBALL);
    _loc6_.writeInt(param1);
    _loc6_.writeInt(param2);
    _loc6_.writeInt(param3);
    _loc6_.writeInt(param4);
    _loc6_.writeInt(param5);
    GameInSocketOut.sendPackage(_loc6_);
  }

  static sendGameCMDDirection(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.GAME_CMD);
    _loc2_.writeByte(CrazyTankPackageType.DIRECTION);
    _loc2_.writeInt(param1);
    GameInSocketOut.sendPackage(_loc2_);
  }

  static sendGameCMDStunt(param1: number = 0): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.GAME_CMD);
    _loc2_.writeByte(CrazyTankPackageType.STUNT);
    _loc2_.writeByte(param1);
    GameInSocketOut.sendPackage(_loc2_);
  }

  static sendGameCMDShoot(param1: number, param2: number, param3: number, param4: number): void {
    param1 |= 0; param2 |= 0; param3 |= 0; param4 |= 0;
    var _loc5_: PackageOut = new PackageOut(ePackageType.GAME_CMD);
    _loc5_.writeByte(CrazyTankPackageType.FIRE);
    _loc5_.writeInt(int(param1));
    _loc5_.writeInt(int(param2));
    _loc5_.writeInt(int(param3));
    _loc5_.writeInt(int(param4));
    GameInSocketOut.sendPackage(_loc5_);
  }

  static sendGameSkipNext(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.GAME_CMD);
    _loc2_.writeByte(CrazyTankPackageType.SKIPNEXT);
    _loc2_.writeByte(param1);
    GameInSocketOut.sendPackage(_loc2_);
  }

  static sendGameStartMove(param1: number, param2: number, param3: number, param4: number, param5: boolean, param6: number): void {
    param1 = +param1; param2 |= 0; param3 |= 0; param4 = +param4; param6 = +param6;
    var _loc7_: PackageOut = new PackageOut(ePackageType.GAME_CMD);
    _loc7_.writeByte(CrazyTankPackageType.MOVESTART);
    _loc7_.writeBoolean(true);
    _loc7_.writeByte(param1);
    _loc7_.writeInt(param2);
    _loc7_.writeInt(param3);
    _loc7_.writeByte(param4);
    _loc7_.writeBoolean(param5);
    _loc7_.writeShort(param6);
    GameInSocketOut.sendPackage(_loc7_);
  }

  static sendGameStopMove(param1: number, param2: number, param3: boolean): void {
    param1 |= 0; param2 |= 0;
    var _loc4_: PackageOut = new PackageOut(ePackageType.GAME_CMD);
    _loc4_.writeByte(CrazyTankPackageType.MOVESTOP);
    _loc4_.writeInt(param1);
    _loc4_.writeInt(param2);
    _loc4_.writeBoolean(param3);
    GameInSocketOut.sendPackage(_loc4_);
  }

  static sendGameTakeOut(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.GAME_CMD);
    _loc2_.writeByte(CrazyTankPackageType.TAKE_CARD);
    _loc2_.writeByte(param1);
    GameInSocketOut.sendPackage(_loc2_);
  }

  static sendBossTakeOut(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.GAME_CMD);
    _loc2_.writeByte(CrazyTankPackageType.BOSS_TAKE_CARD);
    _loc2_.writeByte(param1);
    GameInSocketOut.sendPackage(_loc2_);
  }

  static sendGetTropToBag(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.GAME_TAKE_TEMP);
    _loc2_.writeInt(param1);
    GameInSocketOut.sendPackage(_loc2_);
  }

  static sendShootTag(param1: boolean, param2: number = 0): void {
    param2 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.GAME_CMD);
    _loc3_.writeByte(CrazyTankPackageType.FIRE_TAG);
    _loc3_.writeBoolean(param1);
    if (param1) {
      _loc3_.writeByte(param2);
    }
    GameInSocketOut.sendPackage(_loc3_);
  }

  static sendBeat(param1: number, param2: number, param3: number): void {
    param1 = +param1; param2 = +param2; param3 = +param3;
    var _loc4_: PackageOut = new PackageOut(ePackageType.GAME_CMD);
    _loc4_.writeByte(CrazyTankPackageType.BEAT);
    _loc4_.writeShort(param1);
    _loc4_.writeShort(param2);
    _loc4_.writeShort(param3);
    GameInSocketOut.sendPackage(_loc4_);
  }

  static sendThrowProp(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(CrazyTankPackageType.PROP_DELETE);
    _loc2_.writeInt(param1);
    GameInSocketOut.sendPackage(_loc2_);
  }

  static sendUseProp(param1: number, param2: number, param3: number): void {
    param1 |= 0; param2 |= 0; param3 |= 0;
    var _loc4_: PackageOut = new PackageOut(ePackageType.GAME_CMD);
    _loc4_.writeByte(CrazyTankPackageType.PROP);
    _loc4_.writeByte(param1);
    _loc4_.writeInt(param2);
    _loc4_.writeInt(param3);
    GameInSocketOut.sendPackage(_loc4_);
  }

  static sendCancelWait(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.GAME_ROOM);
    _loc1_.writeInt(GameRoomPackageType.GAME_PICKUP_CANCEL);
    GameInSocketOut.sendPackage(_loc1_);
  }

  static sendGameStyle(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.GAME_ROOM);
    _loc2_.writeInt(GameRoomPackageType.GAME_PICKUP_STYLE);
    _loc2_.writeInt(param1);
    GameInSocketOut.sendPackage(_loc2_);
  }

  static sendGhostTarget(param1: Point): void {
    var _loc2_: PackageOut = new PackageOut(ePackageType.GAME_CMD);
    _loc2_.writeByte(CrazyTankPackageType.GHOST_TARGET);
    _loc2_.writeInt(param1.x);
    _loc2_.writeInt(param1.y);
    GameInSocketOut.sendPackage(_loc2_);
  }

  static sendPaymentTakeCard(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.GAME_CMD);
    _loc2_.writeByte(CrazyTankPackageType.PAYMENT_TAKE_CARD);
    _loc2_.writeByte(param1);
    GameInSocketOut.sendPackage(_loc2_);
  }

  static sendMissionTryAgain(param1: number, param2: boolean, param3: boolean = true): void {
    param1 |= 0;
    var _loc4_: PackageOut = new PackageOut(91);
    _loc4_.writeByte(119);
    _loc4_.writeInt(param1);
    _loc4_.writeBoolean(param2);
    _loc4_.writeBoolean(param3);
    GameInSocketOut.sendPackage(_loc4_);
  }

  static sendFightLibInfoChange(param1: number, param2: number = -1): void {
    param1 |= 0; param2 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.GAME_CMD);
    _loc3_.writeByte(CrazyTankPackageType.FIGHT_LIB_INFO_CHANGE);
    _loc3_.writeInt(param1);
    _loc3_.writeInt(param2);
    GameInSocketOut.sendPackage(_loc3_);
  }

  static sendPassStory(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.GAME_CMD);
    _loc1_.writeByte(CrazyTankPackageType.PASS_STORY);
    _loc1_.writeBoolean(true);
    GameInSocketOut.sendPackage(_loc1_);
  }

  static sendClientScriptStart(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.GAME_CMD);
    _loc1_.writeByte(CrazyTankPackageType.GENERAL_COMMAND);
    _loc1_.writeInt(3);
    GameInSocketOut.sendPackage(_loc1_);
  }

  static sendClientScriptEnd(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.GAME_CMD);
    _loc1_.writeByte(CrazyTankPackageType.GENERAL_COMMAND);
    _loc1_.writeInt(2);
    GameInSocketOut.sendPackage(_loc1_);
  }

  static sendFightLibAnswer(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.GAME_CMD);
    _loc3_.writeByte(CrazyTankPackageType.GENERAL_COMMAND);
    _loc3_.writeInt(4);
    _loc3_.writeInt(param1);
    _loc3_.writeInt(param2);
    GameInSocketOut.sendPackage(_loc3_);
  }

  static sendFightLibReanswer(): void {
    var _loc1_: PackageOut = new PackageOut(ePackageType.GAME_CMD);
    _loc1_.writeByte(CrazyTankPackageType.GENERAL_COMMAND);
    _loc1_.writeInt(5);
    GameInSocketOut.sendPackage(_loc1_);
  }

  static sendUpdatePlayStep(param1: string): void {
    var _loc2_: PackageOut = new PackageOut(ePackageType.GAME_CMD);
    _loc2_.writeByte(CrazyTankPackageType.MISSION_CMD);
    _loc2_.writeInt(6);
    _loc2_.writeUTF(param1);
    GameInSocketOut.sendPackage(_loc2_);
  }

  static sendPackage(param1: PackageOut): void {
    GameInSocketOut._socket.send(param1);
  }

  static sendFirstRechargeGetAward(param1: number): void {
    param1 |= 0;
    var _loc2_: PackageOut = new PackageOut(ePackageType.FIRSTRECHARGE);
    _loc2_.writeInt(param1);
    GameInSocketOut.sendPackage(_loc2_);
  }

  static sendNoviceActivityGetAward(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc3_: PackageOut = new PackageOut(ePackageType.NOVICEACTIVITY);
    _loc3_.writeInt(param1);
    _loc3_.writeInt(param2);
    GameInSocketOut.sendPackage(_loc3_);
  }

  static sendTransmissionGate(param1: boolean): void {
    var _loc2_: PackageOut = new PackageOut(ePackageType.GAME_CMD);
    _loc2_.writeByte(CrazyTankPackageType.DELIVER);
    _loc2_.writeBoolean(param1);
    GameInSocketOut.sendPackage(_loc2_);
  }

  static sendBringUpEat(param1: number, ...rest: any[]): void {
    param1 |= 0;
    var _loc3_: number = 0;
    var _loc4_: PackageOut = new PackageOut(ePackageType.EQUIP_BRING_UP);
    _loc4_.writeInt(param1);
    if (param1 > 0) {
      rest = rest[0];
      _loc3_ = 0;
      while (_loc3_ < param1) {
        _loc4_.writeInt(rest.shift());
        _loc4_.writeInt(rest.shift());
        _loc3_++;
      }
    }
    else {
      _loc4_.writeInt(rest.shift());
      _loc4_.writeInt(rest.shift());
    }
    GameInSocketOut.sendPackage(_loc4_);
  }

  static sendBringUpLockStatusUpdate(param1: number, param2: number, param3: boolean): void {
    param1 |= 0; param2 |= 0;
    var _loc4_: PackageOut = new PackageOut(ePackageType.ITEM_CELL_IS_LOCKED);
    _loc4_.writeInt(param1);
    _loc4_.writeInt(param2);
    _loc4_.writeBoolean(param3);
    GameInSocketOut.sendPackage(_loc4_);
  }

}
$class(GameInSocketOut, "ddt.manager.GameInSocketOut");
$statics(GameInSocketOut, ["_socket"], () => {
  GameInSocketOut._socket = SocketManager.Instance.socket;
});
