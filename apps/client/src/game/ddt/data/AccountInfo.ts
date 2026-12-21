// Gerado de `ddt/data/AccountInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import type { RSAKey } from "../../com/hurlant/crypto/rsa/RSAKey";

export class AccountInfo {
  declare Account: string;
  declare Password: string;
  declare Key: RSAKey;

  constructor() {
    $init(this);
  }

}
$class(AccountInfo, "ddt.data.AccountInfo", {
  fields(this: AccountInfo) {
    this.Account ??= null;
    this.Password ??= null;
    this.Key ??= null;
  },
  describe: "v:Account:String;v:Password:String;v:Key:com.hurlant.crypto.rsa::RSAKey",
});
