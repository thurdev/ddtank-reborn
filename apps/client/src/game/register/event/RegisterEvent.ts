// Gerado de `register/event/RegisterEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class RegisterEvent extends Event {
  static readonly CheckNickName: string = "chkName";
  static readonly EnterGame: string = "Enter";
  static readonly ChageSex: string = "change";
  static readonly NewEnterGame: string = "NewEnter";
  static readonly OldEnterGame: string = "OldEnter";

  constructor(type: string, bubbles: boolean = false, cancelable: boolean = false) {
    super(type, bubbles, cancelable);
    $init(this);
  }

}
$class(RegisterEvent, "register.event.RegisterEvent");
