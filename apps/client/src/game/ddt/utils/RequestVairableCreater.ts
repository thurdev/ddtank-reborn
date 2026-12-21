// Gerado de `ddt/utils/RequestVairableCreater.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $init } from "@ddt/flash/as3";
import { URLVariables } from "@ddt/flash/net/URLVariables";
import { PlayerManager } from "../manager/PlayerManager";
import { MD5 } from "../../com/pickgliss/utils/MD5";

export class RequestVairableCreater {
  constructor() {
    $init(this);
  }

  static creatWidthKey(param1: boolean): URLVariables {
    var _loc2_: URLVariables = new URLVariables();
    $dset(_loc2_, "selfid", PlayerManager.Instance.Self.ID);
    $dset(_loc2_, "key", MD5.hash(PlayerManager.Instance.Account.Password));
    if (param1) {
      $dset(_loc2_, "rnd", Math.random());
    }
    return _loc2_;
  }

}
$class(RequestVairableCreater, "ddt.utils.RequestVairableCreater");
