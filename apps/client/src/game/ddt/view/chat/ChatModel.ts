// Gerado de `ddt/view/chat/ChatModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { FilterWordManager } from "../../utils/FilterWordManager";
import { ChatEvent } from "./ChatEvent";
import { ChatOutputView } from "./ChatOutputView";
import { ChatInputView } from "./ChatInputView";
import { PlayerManager } from "../../manager/PlayerManager";
import { StringUtils } from "../../../com/pickgliss/utils/StringUtils";
import { ChatManager } from "../../manager/ChatManager";
import type { ChatData } from "./ChatData";
import type { ItemTemplateInfo } from "../../data/goods/ItemTemplateInfo";
import type { CardInfo } from "../../../cardSystem/data/CardInfo";

export class ChatModel extends EventDispatcher {
  declare _clubChats: any[];
  declare _currentChats: any[];
  declare _privateChats: any[];
  declare _resentChats: any[];
  declare _linkInfoMap: Dictionary;
  declare _customFastReply: string[];

  static readonly OVERCOUNT: number = 200;

  constructor() {
    super();
    $init(this);
    this.reset();
  }

  addChat(param1: ChatData): void {
    this.tryAddToCurrentChats(param1);
    this.tryAddToRecent(param1);
    this.tryAddToClubChats(param1);
    this.tryAddToPrivateChats(param1);
    param1.htmlMessage = FilterWordManager.filterWrodFromServer(param1.htmlMessage);
    this.dispatchEvent(new ChatEvent(ChatEvent.ADD_CHAT, param1));
  }

  get customFastReply(): string[] {
    return this._customFastReply;
  }

  addLink(param1: string, param2: ItemTemplateInfo): void {
    this._linkInfoMap.set(param1, param2);
  }

  addLinkCardInfo(param1: string, param2: CardInfo): void {
    this._linkInfoMap.set(param1, param2);
  }

  getLink(param1: string): ItemTemplateInfo {
    return this._linkInfoMap.get(param1);
  }

  getLinkCardInfo(param1: string): CardInfo {
    return this._linkInfoMap.get(param1);
  }

  removeAllLink(): void {
    this._linkInfoMap = new Dictionary();
  }

  getRowsByOutputChangel(param1: number): number {
    param1 |= 0;
    return param1 == ChatOutputView.CHAT_OUPUT_CURRENT ? int(int(this._currentChats.length)) : (param1 == ChatOutputView.CHAT_OUPUT_CLUB ? int(int(this._clubChats.length)) : int(int(this._privateChats.length)));
  }

  getChatsByOutputChannel(param1: number, param2: number, param3: number): any {
    param1 |= 0; param2 |= 0; param3 |= 0;
    param2 = param2 < 0 ? int(int(0)) : int(int(param2));
    var _loc4_: any[] = [];
    if (param1 == ChatOutputView.CHAT_OUPUT_CURRENT) {
      _loc4_ = this._currentChats;
    }
    else if (param1 == ChatOutputView.CHAT_OUPUT_CLUB) {
      _loc4_ = this._clubChats;
    }
    else if (param1 == ChatOutputView.CHAT_OUPUT_PRIVATE) {
      _loc4_ = this._privateChats;
    }
    if (_loc4_.length <= param3) {
      return { "offset": 0, "result": _loc4_ };
    }
    if (_loc4_.length <= param3 + param2) {
      return { "offset": _loc4_.length - param3, "result": _loc4_.slice(0, param3) };
    }
    return { "offset": param2, "result": _loc4_.slice(_loc4_.length - param3 - param2, _loc4_.length - param2) };
  }

  getInputInOutputChannel(param1: number, param2: number): boolean {
    param1 |= 0; param2 |= 0;
    if (param2 == ChatOutputView.CHAT_OUPUT_CLUB) {
      switch (param1) {
        case ChatInputView.CONSORTIA:
        case ChatInputView.SYS_NOTICE:
        case ChatInputView.SYS_TIP:
        case ChatInputView.BIG_BUGLE:
        case ChatInputView.SMALL_BUGLE:
        case ChatInputView.DEFY_AFFICHE:
        case ChatInputView.CROSS_NOTICE:
          return true;
      }
    }
    else if (param2 == ChatOutputView.CHAT_OUPUT_PRIVATE) {
      switch (param1) {
        case ChatInputView.PRIVATE:
        case ChatInputView.SYS_NOTICE:
        case ChatInputView.SYS_TIP:
        case ChatInputView.BIG_BUGLE:
        case ChatInputView.SMALL_BUGLE:
        case ChatInputView.DEFY_AFFICHE:
        case ChatInputView.CROSS_NOTICE:
          return true;
      }
    }
    else if (param2 == ChatOutputView.CHAT_OUPUT_CURRENT) {
      return true;
    }
    return false;
  }

  reset(): void {
    this._currentChats = [];
    this._clubChats = [];
    this._privateChats = [];
    this._resentChats = [];
    this._customFastReply = [];
    this._linkInfoMap = new Dictionary();
  }

  get clubChats(): any[] {
    return this._clubChats;
  }

  get currentChats(): any[] {
    return this._currentChats;
  }

  get privateChats(): any[] {
    return this._privateChats;
  }

  get resentChats(): any[] {
    return this._resentChats;
  }

  checkOverCount(param1: any[]): void {
    if (param1.length > ChatModel.OVERCOUNT) {
      param1.shift();
    }
  }

  tryAddToClubChats(param1: ChatData): void {
    if (this.getInputInOutputChannel(param1.channel, ChatOutputView.CHAT_OUPUT_CLUB)) {
      this._clubChats.push(param1);
    }
    this.checkOverCount(this._clubChats);
  }

  tryAddToCurrentChats(param1: ChatData): void {
    this._currentChats.push(param1);
    this.checkOverCount(this._currentChats);
  }

  tryAddToPrivateChats(param1: ChatData): void {
    if (this.getInputInOutputChannel(param1.channel, ChatOutputView.CHAT_OUPUT_PRIVATE)) {
      this._privateChats.push(param1);
      if (PlayerManager.Instance.Self.playerState.AutoReply != "" && !StringUtils.isEmpty(param1.sender) && param1.receiver == PlayerManager.Instance.Self.NickName && param1.isAutoReply == false) {
        ChatManager.Instance.sendPrivateMessage(param1.sender, FilterWordManager.filterWrod(PlayerManager.Instance.Self.playerState.AutoReply), param1.senderID, true);
      }
    }
    this.checkOverCount(this._privateChats);
  }

  tryAddToRecent(param1: ChatData): void {
    if (param1.sender == PlayerManager.Instance.Self.NickName) {
      this._resentChats.push(param1);
    }
    this.checkOverCount(this._resentChats);
  }

}
$class(ChatModel, "ddt.view.chat.ChatModel", {
  fields(this: ChatModel) {
    this._clubChats ??= null;
    this._currentChats ??= null;
    this._privateChats ??= null;
    this._resentChats ??= null;
    this._linkInfoMap ??= null;
    this._customFastReply ??= null;
  },
  describe: "a:customFastReply:__AS3__.vec::Vector.<String>:readonly;a:clubChats:Array:readonly;a:currentChats:Array:readonly;a:privateChats:Array:readonly;a:resentChats:Array:readonly",
});
