// Gerado de `ddt/view/chat/ChatViewInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { ChatOutputField } from "./ChatOutputField";

export class ChatViewInfo {
  declare inputVisible: boolean;
  declare inputFaceEnabled: boolean;
  declare inputVisibleSwitchEnabled: boolean;
  declare inputX: number;
  declare inputY: number;
  declare outputIsLock: boolean;
  declare outputLockEnabled: boolean;
  declare outputBackground: number;
  declare outputContentFieldStyle: string;
  declare outputChannel: number;
  declare outputX: number;
  declare outputY: number;

  constructor() {
    $init(this);
  }

}
$class(ChatViewInfo, "ddt.view.chat.ChatViewInfo", {
  fields(this: ChatViewInfo) {
    this.inputVisible = true;
    this.inputFaceEnabled = false;
    this.inputVisibleSwitchEnabled = false;
    this.inputX ??= 0;
    this.inputY ??= 0;
    this.outputIsLock = false;
    this.outputLockEnabled = false;
    this.outputBackground ??= 0;
    this.outputContentFieldStyle ??= null;
    this.outputChannel = -1;
    this.outputX ??= 0;
    this.outputY ??= 0;
    this.outputContentFieldStyle = ChatOutputField.NORMAL_STYLE;
  },
  describe: "v:inputVisible:Boolean;v:inputFaceEnabled:Boolean;v:inputVisibleSwitchEnabled:Boolean;v:inputX:int;v:inputY:int;v:outputIsLock:Boolean;v:outputLockEnabled:Boolean;v:outputBackground:int;v:outputContentFieldStyle:String;v:outputChannel:int;v:outputX:int;v:outputY:int",
});
