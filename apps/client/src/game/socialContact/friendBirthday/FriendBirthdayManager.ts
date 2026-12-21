// Gerado de `socialContact/friendBirthday/FriendBirthdayManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $keys } from "@ddt/flash/as3";
import { FriendListPlayer } from "../../ddt/data/player/FriendListPlayer";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { SharedManager } from "../../ddt/manager/SharedManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import type { DictionaryData } from "../../road7th/data/DictionaryData";

export class FriendBirthdayManager {
  declare INTERVAL: number;
  declare _friendName: string;

  static _instance: FriendBirthdayManager = null;

  constructor() {
    $init(this);
  }

  static get Instance(): FriendBirthdayManager {
    if (FriendBirthdayManager._instance == null) {
      FriendBirthdayManager._instance = new FriendBirthdayManager();
    }
    return FriendBirthdayManager._instance;
  }

  findFriendBirthday(): void {
    var _loc3_: any = null;
    var _loc4_: FriendListPlayer = null;
    var _loc1_: FriendListPlayer[] = [];
    var _loc2_: DictionaryData = PlayerManager.Instance.friendList;
    for (_loc3_ of $keys(_loc2_)) {
      _loc4_ = $as(_loc2_.get(_loc3_), FriendListPlayer);
      if (_loc4_.BirthdayDate && this._countBrithday(_loc4_.BirthdayDate) && this._countNameInShare(_loc4_.NickName)) {
        _loc1_.push(_loc4_);
        SharedManager.Instance.friendBrithdayName = SharedManager.Instance.friendBrithdayName + "," + _loc4_.NickName;
        SharedManager.Instance.save();
      }
    }
    if (_loc1_.length > 0) {
      this._sendMySelfEmail(_loc1_);
    }
  }

  _countBrithday(param1: Date): boolean {
    var _loc2_: Date = new Date();
    var _loc3_: boolean = false;
    if (_loc2_.monthUTC == param1.monthUTC && param1.dateUTC - _loc2_.dateUTC <= 1 && param1.dateUTC - _loc2_.dateUTC > -1) {
      _loc3_ = true;
    }
    return _loc3_;
  }

  _sendMySelfEmail(param1: FriendListPlayer[]): void {
    SocketManager.Instance.out.sendWithBrithday(param1);
  }

  set friendName(param1: string) {
    this._friendName = param1;
  }

  get friendName(): string {
    return this._friendName;
  }

  _countNameInShare(param1: string): boolean {
    var _loc2_: any[] = SharedManager.Instance.friendBrithdayName.split(/,/);
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_.length) {
      if (param1 == _loc2_[_loc3_]) {
        return false;
      }
      _loc3_++;
    }
    return true;
  }

}
$class(FriendBirthdayManager, "socialContact.friendBirthday.FriendBirthdayManager", {
  fields(this: FriendBirthdayManager) {
    this.INTERVAL = 86400;
    this._friendName ??= null;
  },
  describe: "a:friendName:String:readwrite",
});
