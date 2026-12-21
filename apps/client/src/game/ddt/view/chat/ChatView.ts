// Gerado de `ddt/view/chat/ChatView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, XML } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ChatViewInfo } from "./ChatViewInfo";
import { ChatManager } from "../../manager/ChatManager";
import { ChatOutputField } from "./ChatOutputField";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { ChatInputView } from "./ChatInputView";
import type { ChatOutputView } from "./ChatOutputView";

export class ChatView extends Sprite {
  declare _input: ChatInputView;
  declare _output: ChatOutputView;
  declare _state: number;
  declare _stateArr: ChatViewInfo[];

  constructor() {
    super();
    $init(this);
    this.init();
  }

  get input(): ChatInputView {
    return this._input;
  }

  get output(): ChatOutputView {
    return this._output;
  }

  get state(): number {
    return this._state;
  }

  updateViewState(param1: number): void {
    param1 |= 0;
    if (param1 == ChatManager.CHAT_TRAINER_STATE) {
      ChatManager.Instance.view.parent.removeChild(ChatManager.Instance.view);
    }
    if (param1 != ChatManager.CHAT_GAMEOVER_STATE) {
      if (this._stateArr[param1].inputVisible) {
        this.addChild(this._input);
      }
      else if (this._input.parent) {
        this._input.parent.removeChild(this._input);
      }
    }
    this._input.faceEnabled = this._stateArr[param1].inputFaceEnabled;
    this._input.x = this._stateArr[param1].inputX;
    this._input.y = this._stateArr[param1].inputY;
    ChatManager.Instance.visibleSwitchEnable = this._stateArr[param1].inputVisibleSwitchEnabled;
    this._output.isLock = this._stateArr[param1].outputIsLock;
    this._output.lockEnable = this._stateArr[param1].outputLockEnabled;
    this._output.bg = this._stateArr[param1].outputBackground;
    this._output.contentField.style = this._stateArr[param1].outputContentFieldStyle;
    if (this._stateArr[param1].outputChannel != -1) {
      this._output.channel = this._stateArr[param1].outputChannel;
    }
    this._output.x = this._stateArr[param1].outputX;
    this._output.y = this._stateArr[param1].outputY;
    if (this._state == ChatManager.CHAT_GAME_STATE) {
      this._input.enableGameState = true;
      this._output.enableGameState = true;
      this._output.functionEnabled = false;
    }
    else {
      this._output.enableGameState = false;
    }
    this._output.updateCurrnetChannel();
  }

  set state(param1: number) {
    param1 |= 0;
    if (this._state == param1) {
      return;
    }
    if (this._state == ChatManager.CHAT_GAME_STATE) {
      this._input.enableGameState = false;
      this._output.enableGameState = false;
    }
    var _loc2_: number = this._state;
    this._state = param1;
    this._output.contentField.contentWidth = ChatOutputField.NORMAL_WIDTH;
    ChatManager.Instance.setFocus();
    this._input.hidePanel();
    this.updateViewState(this._state);
    this._output.setChannelBtnVisible(!this._output.isLock);
    this._output.setLockBtnTipData(this._output.isLock);
  }

  init(): void {
    var _loc2_: ChatViewInfo = null;
    var _loc3_: XML = null;
    this._input = ComponentFactory.Instance.creatCustomObject("chat.InputView");
    this._output = ComponentFactory.Instance.creatCustomObject("chat.OutputView");
    this._stateArr = [];
    var _loc1_: number = 0;
    while (_loc1_ <= 30) {
      _loc2_ = new ChatViewInfo();
      _loc3_ = ComponentFactory.Instance.getCustomStyle("chatViewInfo.state_" + String(_loc1_));
      if (!_loc3_) {
        this._stateArr.push(_loc2_);
      }
      else {
        ObjectUtils.copyPorpertiesByXML(_loc2_, _loc3_);
        this._stateArr.push(_loc2_);
      }
      _loc1_++;
    }
    this.addChild(this._output);
    this.addChild(this._input);
  }

}
$class(ChatView, "ddt.view.chat.ChatView", {
  fields(this: ChatView) {
    this._input ??= null;
    this._output ??= null;
    this._state = -1;
    this._stateArr ??= null;
  },
  describe: "a:input:ddt.view.chat::ChatInputView:readonly;a:output:ddt.view.chat::ChatOutputView:readonly;a:state:int:readwrite",
});
