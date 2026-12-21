// Gerado de `ddt/view/chat/ChatFriendListPanel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $is, $m, uint } from "@ddt/flash/as3";
import { ChatBasePanel } from "./ChatBasePanel";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ScaleBitmapImage } from "../../../com/pickgliss/ui/image/ScaleBitmapImage";
import { SelectedButtonGroup } from "../../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import { SoundManager } from "../../manager/SoundManager";
import { ConsortionModelControl } from "../../../consortion/ConsortionModelControl";
import { PlayerManager } from "../../manager/PlayerManager";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ListItemEvent } from "../../../com/pickgliss/events/ListItemEvent";
import { BasePlayer } from "../../data/player/BasePlayer";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { SelectedButton } from "../../../com/pickgliss/ui/controls/SelectedButton";
import type { ListPanel } from "../../../com/pickgliss/ui/controls/ListPanel";
import type { Event } from "@ddt/flash/events/Event";

export class ChatFriendListPanel extends ChatBasePanel {
  declare _bg: ScaleBitmapImage;
  declare _btnGroup: SelectedButtonGroup;
  declare _btnConsortia: SelectedButton;
  declare _btnFriend: SelectedButton;
  declare _func: Function;
  declare _playerList: ListPanel;
  declare _showOffLineList: boolean;
  declare _currentType: number;

  static readonly FRIEND: number = 0;
  static readonly CONSORTIA: number = 1;

  constructor() {
    super();
  }

  setup(param1: Function, param2: boolean = true): void {
    this._func = param1;
    this._showOffLineList = param2;
    this.__onFriendListComplete();
  }

  set currentType(param1: number) {
    param1 |= 0;
    this._currentType = uint(param1);
    this._btnGroup.selectIndex = this._currentType;
    this.updateBtns();
  }

  updateBtns(): void {
    this._btnFriend.buttonMode = this._btnGroup.selectIndex == ChatFriendListPanel.CONSORTIA;
    this._btnConsortia.buttonMode = !this._btnFriend.buttonMode;
  }

  refreshAllList(): void {
    this._btnGroup.selectIndex = ChatFriendListPanel.FRIEND;
    this.__onFriendListComplete();
  }

  set visible(param1: boolean) {
    super.visible = param1;
  }

  __hideThis(param1: MouseEvent): void {
    if (!($is(param1.target, ScaleBitmapImage)) && !($is(param1.target, BaseButton))) {
      SoundManager.instance.play("008");
      this.setVisible = false;
      if (this.parent) {
        this.parent.removeChild(this);
      }
    }
  }

  __btnsClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    param1.stopImmediatePropagation();
    if (param1.currentTarget == this._btnFriend) {
      this.__onFriendListComplete();
      this._currentType = ChatFriendListPanel.FRIEND;
    }
    else {
      if (this._showOffLineList) {
        this.setList(ConsortionModelControl.Instance.model.memberList.list);
      }
      else {
        this.setList(ConsortionModelControl.Instance.model.onlineConsortiaMemberList);
      }
      this._currentType = ChatFriendListPanel.CONSORTIA;
    }
  }

  _scrollClick(param1: MouseEvent): void {
    param1.stopImmediatePropagation();
  }

  __onFriendListComplete(param1: Event = null): void {
    if (this._showOffLineList) {
      this.setList(PlayerManager.Instance.friendList.list);
    }
    else {
      this.setList(PlayerManager.Instance.onlineFriendList);
    }
  }

  __updateConsortiaList(param1: Event): void {
    this.setList(ConsortionModelControl.Instance.model.onlineConsortiaMemberList);
  }

  __updateFriendList(param1: Event): void {
    this.setList(PlayerManager.Instance.onlineFriendList);
  }

  init(): void {
    super.init();
    this._btnGroup = new SelectedButtonGroup();
    this._bg = ComponentFactory.Instance.creatComponentByStylename("chat.FriendListBg");
    this._playerList = ComponentFactory.Instance.creatComponentByStylename("chat.FriendList");
    this._btnFriend = ComponentFactory.Instance.creatComponentByStylename("chat.FriendListFriendBtn");
    this._btnConsortia = ComponentFactory.Instance.creatComponentByStylename("chat.FriendListConsortiaBtn");
    this._btnGroup.addSelectItem(this._btnFriend);
    this._btnGroup.addSelectItem(this._btnConsortia);
    this._btnGroup.selectIndex = ChatFriendListPanel.FRIEND;
    this._btnConsortia.displacement = false;
    this._btnFriend.displacement = false;
    this.addChild(this._bg);
    this.addChild(this._btnFriend);
    this.addChild(this._btnConsortia);
    this.addChild(this._playerList);
  }

  initEvent(): void {
    super.initEvent();
    this._btnFriend.addEventListener(MouseEvent.CLICK, $m(this, "__btnsClick"));
    this._btnConsortia.addEventListener(MouseEvent.CLICK, $m(this, "__btnsClick"));
    this._playerList.list.addEventListener(ListItemEvent.LIST_ITEM_CLICK, $m(this, "__itemClick"));
    PlayerManager.Instance.addEventListener(PlayerManager.FRIENDLIST_COMPLETE, $m(this, "__onFriendListComplete"));
  }

  removeEvent(): void {
    super.removeEvent();
    this._btnFriend.removeEventListener(MouseEvent.CLICK, $m(this, "__btnsClick"));
    this._btnConsortia.removeEventListener(MouseEvent.CLICK, $m(this, "__btnsClick"));
    this._playerList.list.removeEventListener(ListItemEvent.LIST_ITEM_CLICK, $m(this, "__itemClick"));
    PlayerManager.Instance.removeEventListener(PlayerManager.FRIENDLIST_COMPLETE, $m(this, "__onFriendListComplete"));
  }

  setList(param1: any[]): void {
    this._playerList.vectorListModel.clear();
    this._playerList.vectorListModel.appendAll(param1);
    this._playerList.list.updateListView();
    this.updateBtns();
  }

  __itemClick(param1: ListItemEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: BasePlayer = $as(param1.cellValue, BasePlayer);
    this._func(_loc2_.NickName, _loc2_.ID);
  }

  dispose(): void {
    this.removeEvent();
    this._func = null;
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._btnGroup) {
      ObjectUtils.disposeObject(this._btnGroup);
    }
    this._btnGroup = null;
    if (this._btnConsortia) {
      ObjectUtils.disposeObject(this._btnConsortia);
    }
    this._btnConsortia = null;
    if (this._btnFriend) {
      ObjectUtils.disposeObject(this._btnFriend);
    }
    this._btnFriend = null;
    if (this._playerList) {
      ObjectUtils.disposeObject(this._playerList);
    }
    this._playerList = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get visible(): any { return super.visible; }
}
$class(ChatFriendListPanel, "ddt.view.chat.ChatFriendListPanel", {
  implements: [Disposeable],
  fields(this: ChatFriendListPanel) {
    this._bg ??= null;
    this._btnGroup ??= null;
    this._btnConsortia ??= null;
    this._btnFriend ??= null;
    this._func ??= null;
    this._playerList ??= null;
    this._showOffLineList ??= false;
    this._currentType ??= 0;
  },
  describe: "a:currentType:int:writeonly;a:visible:Boolean:writeonly",
});
