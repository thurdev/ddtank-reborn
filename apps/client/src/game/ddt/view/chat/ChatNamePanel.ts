// Gerado de `ddt/view/chat/ChatNamePanel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, int } from "@ddt/flash/as3";
import { ChatBasePanel } from "./ChatBasePanel";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { IMController } from "../../../im/IMController";
import { PlayerInfoViewControl } from "../../../bagAndInfo/info/PlayerInfoViewControl";
import { ChatManager } from "../../manager/ChatManager";
import type { Image } from "../../../com/pickgliss/ui/image/Image";
import type { IconButton } from "../../../com/pickgliss/ui/controls/IconButton";
import type { VBox } from "../../../com/pickgliss/ui/controls/container/VBox";

export class ChatNamePanel extends ChatBasePanel {
  declare playerName: string;
  declare _bg: Image;
  declare _blackListBtn: IconButton;
  declare _viewInfoBtn: IconButton;
  declare _addFriendBtn: IconButton;
  declare _privateChat: IconButton;
  declare _btnContainer: VBox;

  constructor() {
    super();
  }

  init(): void {
    super.init();
    this._bg = ComponentFactory.Instance.creatComponentByStylename("core.commonTipBg");
    this._btnContainer = ComponentFactory.Instance.creatComponentByStylename("chat.NamePanelList");
    this._blackListBtn = ComponentFactory.Instance.creatComponentByStylename("chat.ItemBlackList");
    this._viewInfoBtn = ComponentFactory.Instance.creatComponentByStylename("chat.ItemInfo");
    this._addFriendBtn = ComponentFactory.Instance.creatComponentByStylename("chat.ItemMakeFriend");
    this._privateChat = ComponentFactory.Instance.creatComponentByStylename("chat.ItemPrivateChat");
    this._bg.width = 110;
    this._bg.height = 90;
    this.addChild(this._bg);
    this.addChild(this._btnContainer);
    this._btnContainer.addChild(this._blackListBtn);
    this._btnContainer.addChild(this._viewInfoBtn);
    this._btnContainer.addChild(this._addFriendBtn);
    this._btnContainer.addChild(this._privateChat);
  }

  initEvent(): void {
    super.initEvent();
    this._blackListBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onBtnClicked"));
    this._viewInfoBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onBtnClicked"));
    this._addFriendBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onBtnClicked"));
    this._privateChat.addEventListener(MouseEvent.CLICK, $m(this, "__onBtnClicked"));
  }

  get getHeight(): number {
    return int(this._bg.height);
  }

  __onBtnClicked(param1: MouseEvent): void {
    switch (param1.currentTarget) {
      case this._blackListBtn:
        IMController.Instance.addBlackList(this.playerName);
        break;
      case this._viewInfoBtn:
        PlayerInfoViewControl.viewByNickName(this.playerName);
        PlayerInfoViewControl.isOpenFromBag = false;
        break;
      case this._addFriendBtn:
        IMController.Instance.addFriend(this.playerName);
        break;
      case this._privateChat:
        ChatManager.Instance.privateChatTo(this.playerName);
    }
  }

  removeEvent(): void {
    super.removeEvent();
    this._blackListBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onBtnClicked"));
    this._viewInfoBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onBtnClicked"));
    this._addFriendBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onBtnClicked"));
    this._privateChat.removeEventListener(MouseEvent.CLICK, $m(this, "__onBtnClicked"));
  }

}
$class(ChatNamePanel, "ddt.view.chat.ChatNamePanel", {
  fields(this: ChatNamePanel) {
    this.playerName ??= null;
    this._bg ??= null;
    this._blackListBtn ??= null;
    this._viewInfoBtn ??= null;
    this._addFriendBtn ??= null;
    this._privateChat ??= null;
    this._btnContainer ??= null;
  },
  describe: "v:playerName:String;a:getHeight:int:readonly",
});
