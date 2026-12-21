// Gerado de `ddt/utils/ChatHelper.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import type { ByteArray } from "@ddt/flash/utils/ByteArray";

export class ChatHelper {
  constructor() {
    $init(this);
  }

  static readGoodsLinks(param1: ByteArray, param2: boolean = false, param3: number = 0): any[] {
    param3 |= 0;
    var _loc7_: any = null;
    var _loc4_: any[] = [];
    var _loc5_: number = param1.readUnsignedByte();
    var _loc6_: number = 0;
    while (_loc6_ < _loc5_) {
      _loc7_ = new Object();
      _loc7_.index = param1.readInt();
      _loc7_.TemplateID = param1.readInt();
      _loc7_.ItemID = param1.readInt();
      if (param2) {
        _loc7_.key = param1.readUTF();
      }
      _loc7_.type = param3;
      _loc4_.push(_loc7_);
      _loc6_++;
    }
    return _loc4_;
  }

}
$class(ChatHelper, "ddt.utils.ChatHelper");
