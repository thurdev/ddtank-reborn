// Gerado de `ddt/view/chat/ChatData.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Helpers } from "../../utils/Helpers";

export class ChatData {
  declare channel: number;
  declare htmlMessage: string;
  declare msg: string;
  declare _receiver: string;
  declare receiverID: number;
  declare sender: string;
  declare isAutoReply: boolean;
  declare senderID: number;
  declare zoneID: number;
  declare zoneName: string;
  declare type: number;
  declare bigBuggleType: number;
  declare link: any[];

  static readonly B_BUGGLE_TYPE_NORMAL: number = 0;
  static readonly BUGLE_ANIMATION: string = "bugleAnimation";

  constructor() {
    $init(this);
  }

  set receiver(param1: string) {
    this._receiver = param1;
  }

  get receiver(): string {
    return this._receiver;
  }

  clone(): ChatData {
    var _loc1_: ChatData = new ChatData();
    Helpers.copyProperty(this, _loc1_, ["channel", "htmlMessage", "msg", "receiver", "receiverID", "sender", "senderID", "zoneID", "type"]);
    _loc1_.link = new Array().concat(this.link);
    return _loc1_;
  }

}
$class(ChatData, "ddt.view.chat.ChatData", {
  fields(this: ChatData) {
    this.channel ??= 0;
    this.htmlMessage = "";
    this.msg = "";
    this._receiver = "";
    this.receiverID ??= 0;
    this.sender = "";
    this.isAutoReply = false;
    this.senderID ??= 0;
    this.zoneID = -1;
    this.zoneName = "";
    this.type = -1;
    this.bigBuggleType = 0;
    this.link ??= null;
  },
  describe: "v:channel:uint;v:htmlMessage:String;v:msg:String;v:receiverID:int;v:sender:String;v:isAutoReply:Boolean;v:senderID:int;v:zoneID:int;v:zoneName:String;v:type:int;v:bigBuggleType:uint;v:link:Array;a:receiver:String:readwrite",
});
