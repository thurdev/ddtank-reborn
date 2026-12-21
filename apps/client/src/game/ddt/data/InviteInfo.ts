// Gerado de `ddt/data/InviteInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class InviteInfo {
  declare playerid: number;
  declare roomid: number;
  declare mapid: number;
  declare secondType: number;
  declare gameMode: number;
  declare hardLevel: number;
  declare levelLimits: number;
  declare nickname: string;
  declare IsVip: boolean;
  declare VIPLevel: number;
  declare password: string;
  declare barrierNum: number;
  declare RN: string;
  declare isOpenBoss: boolean;

  constructor() {
    $init(this);
  }

}
$class(InviteInfo, "ddt.data.InviteInfo", {
  fields(this: InviteInfo) {
    this.playerid ??= 0;
    this.roomid ??= 0;
    this.mapid ??= 0;
    this.secondType ??= 0;
    this.gameMode ??= 0;
    this.hardLevel ??= 0;
    this.levelLimits ??= 0;
    this.nickname ??= null;
    this.IsVip = false;
    this.VIPLevel = 1;
    this.password ??= null;
    this.barrierNum ??= 0;
    this.RN ??= null;
    this.isOpenBoss ??= false;
  },
  describe: "v:playerid:int;v:roomid:int;v:mapid:int;v:secondType:int;v:gameMode:int;v:hardLevel:int;v:levelLimits:int;v:nickname:String;v:IsVip:Boolean;v:VIPLevel:int;v:password:String;v:barrierNum:int;v:RN:String;v:isOpenBoss:Boolean",
});
