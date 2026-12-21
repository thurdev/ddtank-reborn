// Gerado de `ddt/view/chat/ChatChannelPanel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $m } from "@ddt/flash/as3";
import { ChatBasePanel } from "./ChatBasePanel";
import { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../manager/SoundManager";
import { ChatEvent } from "./ChatEvent";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PathManager } from "../../manager/PathManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class ChatChannelPanel extends ChatBasePanel {
  declare _bg: Bitmap;
  declare _channelBtns: BaseButton[];
  declare _currentChannel: any;
  declare chanelMap: any[];

  constructor() {
    super();
  }

  __itemClickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.dispatchEvent(new ChatEvent(ChatEvent.INPUT_CHANNEL_CHANNGED, this._currentChannel[($as(param1.target, BaseButton)).backStyle]));
  }

  init(): void {
    super.init();
    this._bg = ComponentFactory.Instance.creatBitmap("asset.chat.ChannelPannelBg");
    this._channelBtns.push(ComponentFactory.Instance.creat("chat.ChannelState_BigBuggleBtn"));
    this._channelBtns.push(ComponentFactory.Instance.creat("chat.ChannelState_SmallBuggleBtn"));
    this._channelBtns.push(ComponentFactory.Instance.creat("chat.ChannelState_PrivateBtn"));
    this._channelBtns.push(ComponentFactory.Instance.creat("chat.ChannelState_ConsortiaBtn"));
    this._channelBtns.push(ComponentFactory.Instance.creat("chat.ChannelState_TeamBtn"));
    this._channelBtns.push(ComponentFactory.Instance.creat("chat.ChannelState_CurrentBtn"));
    if (PathManager.CROSSBUGGlLEBTNEnable()) {
      this._channelBtns.push(ComponentFactory.Instance.creat("chat.ChannelState_CrossBuggleBtn"));
    }
    else {
      this._bg.height -= 20;
      this._bg.y += 20;
    }
    this.addChild(this._bg);
    var _loc1_: number = 0;
    while (_loc1_ < this._channelBtns.length) {
      this._channelBtns[_loc1_].addEventListener(MouseEvent.CLICK, $m(this, "__itemClickHandler"));
      $dset(this._currentChannel, this._channelBtns[_loc1_].backStyle, this.chanelMap[_loc1_]);
      this.addChild(this._channelBtns[_loc1_]);
      _loc1_++;
    }
  }

}
$class(ChatChannelPanel, "ddt.view.chat.ChatChannelPanel", {
  fields(this: ChatChannelPanel) {
    this._bg ??= null;
    this._channelBtns ??= null;
    this._currentChannel ??= null;
    this.chanelMap = [0, 1, 2, 3, 4, 5, 15];
    this._channelBtns = [];
    this._currentChannel = new Object();
  },
});
