// Gerado de `ddt/view/chat/ChatEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class ChatEvent extends Event {
  declare data: any;

  static readonly ADD_CHAT: string = "addChat";
  static readonly CAN_SHOW_BUGGLE: string = "canShowBuggle";
  static readonly CUSTOM_SET_PRIVATE_CHAT_TO: string = "customSetPrivateChatTo";
  static readonly INPUT_CHANNEL_CHANNGED: string = "inputChannelChanged";
  static readonly INPUT_TEXT_CHANGED: string = "inputTextChanged";
  static readonly NICKNAME_CLICK_TO_OUTSIDE: string = "nicknameClickToOutside";
  static readonly SCROLL_CHANG: string = "scrollChanged";
  static readonly SHOW_FACE: string = "addFace";
  static readonly DELETE: string = "delete";
  static readonly SEND_CONSORTIA: string = "sendConsortia";
  static readonly SET_FACECONTIANER_LOCTION: string = "setFacecontainerLoction";

  constructor(param1: string, param2: any = null, param3: boolean = false, param4: boolean = false) {
    super(param1, param3, param4);
    $init(this);
    this.data = param2;
  }

  clone(): Event {
    return new ChatEvent(this.type, this.data);
  }

}
$class(ChatEvent, "ddt.view.chat.ChatEvent", {
  fields(this: ChatEvent) {
    this.data ??= null;
  },
  describe: "v:data:Object",
});
