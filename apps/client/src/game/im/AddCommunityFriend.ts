// Gerado de `im/AddCommunityFriend.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $init, $m } from "@ddt/flash/as3";
import { StringHelper } from "../road7th/utils/StringHelper";
import { PathManager } from "../ddt/manager/PathManager";
import { URLLoader } from "@ddt/flash/net/URLLoader";
import { Event } from "@ddt/flash/events/Event";
import { IOErrorEvent } from "@ddt/flash/events/IOErrorEvent";
import { URLRequest } from "@ddt/flash/net/URLRequest";
import { URLVariables } from "@ddt/flash/net/URLVariables";
import { PlayerManager } from "../ddt/manager/PlayerManager";

export class AddCommunityFriend {
  constructor(param1: string, param2: string) {
    $init(this);
    if (StringHelper.isNullOrEmpty(PathManager.solveCommunityFriend)) {
      return;
    }
    var _loc3_: URLLoader = new URLLoader();
    _loc3_.addEventListener(Event.COMPLETE, $m(this, "__addFriendComplete"));
    _loc3_.addEventListener(IOErrorEvent.IO_ERROR, $m(this, "__addFriendError"));
    var _loc4_: URLRequest = new URLRequest(PathManager.solveCommunityFriend);
    var _loc5_: URLVariables = new URLVariables();
    $dset(_loc5_, "fuid", PlayerManager.Instance.Self.LoginName);
    $dset(_loc5_, "fnick", PlayerManager.Instance.Self.NickName);
    $dset(_loc5_, "tuid", param1);
    $dset(_loc5_, "tnick", param2);
    _loc4_.data = _loc5_;
    _loc3_.load(_loc4_);
  }

  __addFriendComplete(param1: Event): void {
    if (($as(param1.currentTarget, URLLoader)).data == "0") {}
  }

  __addFriendError(param1: IOErrorEvent): void {
  }

}
$class(AddCommunityFriend, "im.AddCommunityFriend");
