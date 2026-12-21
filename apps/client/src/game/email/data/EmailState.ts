// Gerado de `email/data/EmailState.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class EmailState {
  static readonly READ: string = "read";
  static readonly WRITE: string = "write";
  static readonly REPLY: string = "reply";
  static readonly ALL: string = "all mails";
  static readonly NOREAD: string = "no read mails";
  static readonly SENDED: string = "sended mails";

  constructor() {
    $init(this);
  }

}
$class(EmailState, "email.data.EmailState");
