// Gerado de `im/info/PresentRecordInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { DateUtils } from "../../road7th/utils/DateUtils";
import { PlayerManager } from "../../ddt/manager/PlayerManager";

export class PresentRecordInfo {
  declare id: number;
  declare exist: number;
  declare messages: string[];
  declare recordMessage: any[];

  static readonly SHOW: number = 0;
  static readonly HIDE: number = 1;
  static readonly UNREAD: number = 2;

  constructor() {
    $init(this);
    this.messages = [];
    this.recordMessage = [];
  }

  addMessage(param1: string, param2: Date, param3: string): void {
    var _loc4_: string = DateUtils.dateFormat(param2);
    var _loc5_: string = "";
    if (param1 == PlayerManager.Instance.Self.NickName) {
      _loc5_ += "<FONT COLOR=\'#06f710\'>" + param1 + "   " + _loc4_.split(" ")[1] + "</FONT>\n";
    }
    else {
      _loc5_ += "<FONT COLOR=\'#ffff01\'>" + param1 + "   " + _loc4_.split(" ")[1] + "</FONT>\n";
    }
    _loc5_ += param3;
    this.messages.push(_loc5_);
    var _loc6_: string = "";
    if (param1 == PlayerManager.Instance.Self.NickName) {
      _loc6_ += "<FONT COLOR=\'#06f710\'>" + param1 + "   " + _loc4_ + "</FONT>\n";
    }
    else {
      _loc6_ += "<FONT COLOR=\'#ffff01\'>" + param1 + "   " + _loc4_ + "</FONT>\n";
    }
    _loc6_ += param3;
    this.recordMessage.push(_loc6_);
  }

  get lastMessage(): string {
    return this.messages[this.messages.length - 1];
  }

  get lastRecordMessage(): any {
    return this.recordMessage[this.recordMessage.length - 1];
  }

}
$class(PresentRecordInfo, "im.info.PresentRecordInfo", {
  fields(this: PresentRecordInfo) {
    this.id ??= 0;
    this.exist = 2;
    this.messages ??= null;
    this.recordMessage ??= null;
  },
  describe: "v:id:int;v:exist:int;v:messages:__AS3__.vec::Vector.<String>;v:recordMessage:__AS3__.vec::Vector.<Object>;a:lastMessage:String:readonly;a:lastRecordMessage:Object:readonly",
});
