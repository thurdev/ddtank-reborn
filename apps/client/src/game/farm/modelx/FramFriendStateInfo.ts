// Gerado de `farm/modelx/FramFriendStateInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import type { SimpleLandStateInfo } from "./SimpleLandStateInfo";
import type { FriendListPlayer } from "../../ddt/data/player/FriendListPlayer";

export class FramFriendStateInfo {
  declare id: number;
  declare landStateVec: SimpleLandStateInfo[];

  constructor() {
    $init(this);
    this.landStateVec = [];
  }

  get playerinfo(): FriendListPlayer {
    return PlayerManager.Instance.friendList.get(this.id);
  }

  get hasGrownLand(): boolean {
    var _loc1_: number = 0;
    while (_loc1_ < this.landStateVec.length) {
      if (this.landStateVec[_loc1_].hasPlantGrown) {
        return true;
      }
      _loc1_++;
    }
    return false;
  }

  get isStolen(): boolean {
    var _loc1_: number = 0;
    if (this.hasGrownLand) {
      _loc1_ = 0;
      while (_loc1_ < this.landStateVec.length) {
        if (this.landStateVec[_loc1_].isStolen) {
          return true;
        }
        _loc1_++;
      }
    }
    return false;
  }

  set setLandStateVec(param1: SimpleLandStateInfo[]) {
    this.landStateVec = param1;
  }

}
$class(FramFriendStateInfo, "farm.modelx.FramFriendStateInfo", {
  fields(this: FramFriendStateInfo) {
    this.id ??= 0;
    this.landStateVec ??= null;
  },
  describe: "v:id:int;v:landStateVec:__AS3__.vec::Vector.<farm.modelx::SimpleLandStateInfo>;a:playerinfo:ddt.data.player::FriendListPlayer:readonly;a:hasGrownLand:Boolean:readonly;a:isStolen:Boolean:readonly;a:setLandStateVec:__AS3__.vec::Vector.<farm.modelx::SimpleLandStateInfo>:writeonly",
});
