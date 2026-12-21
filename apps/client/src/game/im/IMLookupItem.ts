// Gerado de `im/IMLookupItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $is, $m, $pre } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { SexIcon } from "../ddt/view/common/SexIcon";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { Point } from "@ddt/flash/geom/Point";
import { CMFriendInfo } from "../ddt/data/CMFriendInfo";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { InteractiveEvent } from "../com/pickgliss/events/InteractiveEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { DoubleClickManager } from "../com/pickgliss/utils/DoubleClickManager";
import { SoundManager } from "../ddt/manager/SoundManager";
import { IMController } from "./IMController";
import { PlayerInfo } from "../ddt/data/player/PlayerInfo";
import { PlayerTipManager } from "../ddt/manager/PlayerTipManager";
import { ConsortiaPlayerInfo } from "../ddt/data/player/ConsortiaPlayerInfo";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { MessageTipManager } from "../ddt/manager/MessageTipManager";
import { ChatManager } from "../ddt/manager/ChatManager";
import type { ScaleFrameImage } from "../com/pickgliss/ui/image/ScaleFrameImage";
import type { FilterFrameText } from "../com/pickgliss/ui/text/FilterFrameText";
import type { SimpleBitmapButton } from "../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { BaseButton } from "../com/pickgliss/ui/controls/BaseButton";
import type { InviteDialogFrame } from "./InviteDialogFrame";

export class IMLookupItem extends Sprite {
  declare _info: any;
  declare _sex_icon: SexIcon;
  declare _selected: boolean;
  declare _bg: ScaleFrameImage;
  declare _name: FilterFrameText;
  declare _privateChatBtn: SimpleBitmapButton;
  declare _deleteBtn: SimpleBitmapButton;
  declare _addFriendBtn: BaseButton;
  declare _inviteBtn: BaseButton;

  static readonly OUT: number = 1;
  static readonly OVER: number = 2;

  constructor(param1: any) {
    var $pre__info: any = null;
    $pre__info = param1;
    super(...$pre(new.target, { "_info": $pre__info }, []) as []);
    $init(this);
    this.init();
    this.initEvent();
  }

  init(): void {
    this._bg = ComponentFactory.Instance.creatComponentByStylename("IM.IMLookup.IMLookupItemBg");
    this._bg.setFrame(IMLookupItem.OUT);
    this.addChild(this._bg);
    this._sex_icon = new SexIcon();
    var _loc1_: Point = ComponentFactory.Instance.creatCustomObject("IM.IMLookup.SexPos");
    this._sex_icon.x = _loc1_.x;
    this._sex_icon.y = _loc1_.y;
    this.addChild(this._sex_icon);
    if ($is(this.info, CMFriendInfo)) {
      this._sex_icon.setSex(this._info.sex);
    }
    else {
      this._sex_icon.setSex(this._info.Sex);
    }
    this._name = ComponentFactory.Instance.creatComponentByStylename("IM.IMLookup.IMLookupItemName");
    if ($is(this.info, CMFriendInfo)) {
      this._name.text = this.info.NickName == "" ? this.info.OtherName : this.info.NickName;
    }
    else {
      this._name.text = this.info.NickName;
    }
    this.addChild(this._name);
    if (!($is(this.info, CMFriendInfo))) {
      this._deleteBtn = ComponentFactory.Instance.creat("IM.LookItem.deleteBtn");
      this._deleteBtn.tipData = LanguageMgr.GetTranslation("tank.view.im.IMFriendItem.delete");
      this.addChild(this._deleteBtn);
      this._privateChatBtn = ComponentFactory.Instance.creat("IM.LookItem.privateChatBtn");
      this._privateChatBtn.tipData = LanguageMgr.GetTranslation("tank.view.chat.ChannelListSelectView.private");
      this.addChild(this._privateChatBtn);
    }
    else if (this.info.IsExist) {
      this._addFriendBtn = ComponentFactory.Instance.creat("IM.IMLookupItem.addFriendBtn");
      this._addFriendBtn.tipData = LanguageMgr.GetTranslation("tank.view.im.IMFriendList.addFriend");
      this.addChild(this._addFriendBtn);
      this._privateChatBtn = ComponentFactory.Instance.creat("IM.LookItem.privateChatBtn");
      this._privateChatBtn.tipData = LanguageMgr.GetTranslation("tank.view.chat.ChannelListSelectView.private");
      this.addChild(this._privateChatBtn);
    }
    else {
      this._inviteBtn = ComponentFactory.Instance.creat("IM.IMLookupItem.inviteBtn");
      this._inviteBtn.tipData = LanguageMgr.GetTranslation("im.IMView.inviteBtnText");
      this.addChild(this._inviteBtn);
    }
  }

  styleForJustName(): void {
    this._privateChatBtn.visible = false;
    this._deleteBtn.visible = false;
    this._sex_icon.visible = false;
    this._name.x = 15;
    this._bg.width = 131;
    this._bg.removeEventListener(InteractiveEvent.CLICK, $m(this, "__bgClick"));
  }

  initEvent(): void {
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__itemOver"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__itemOut"));
    this._bg.addEventListener(InteractiveEvent.CLICK, $m(this, "__bgClick"));
    this._bg.addEventListener(InteractiveEvent.DOUBLE_CLICK, $m(this, "__privateChatClick"));
    DoubleClickManager.Instance.enableDoubleClick(this._bg);
    if (this._privateChatBtn) {
      this._privateChatBtn.addEventListener(MouseEvent.CLICK, $m(this, "__privateChatBtnClick"));
    }
    if (this._deleteBtn) {
      this._deleteBtn.addEventListener(MouseEvent.CLICK, $m(this, "_deleteBtnClick"));
    }
    if (this._inviteBtn) {
      this._inviteBtn.addEventListener(MouseEvent.CLICK, $m(this, "__invite"));
    }
    if (this._addFriendBtn) {
      this._addFriendBtn.addEventListener(MouseEvent.CLICK, $m(this, "__addFriend"));
    }
  }

  __addFriend(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    IMController.Instance.addFriend(this.info.NickName);
  }

  __invite(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: InviteDialogFrame = ComponentFactory.Instance.creatComponentByStylename("InviteDialogFrame");
    _loc2_.setInfo(this._info.UserName);
    _loc2_.show();
  }

  __bgClick(param1: InteractiveEvent): void {
    SoundManager.instance.play("008");
    if ($is(this.info, PlayerInfo)) {
      PlayerTipManager.show($as(this.info, PlayerInfo), this.localToGlobal(new Point(0, 0)).y);
    }
    if ($is(this.info, ConsortiaPlayerInfo)) {
      PlayerTipManager.show($as(this.info, ConsortiaPlayerInfo), this.localToGlobal(new Point(0, 0)).y);
    }
  }

  _deleteBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (!($is(this.info, CMFriendInfo)) && IMController.Instance.testAlikeName(this.info.NickName)) {
      IMController.Instance.deleteRecentContacts(this.info.ID);
      return;
    }
    if ($is(this.info, PlayerInfo)) {
      if (PlayerManager.Instance.friendList.get(this.info.ID)) {
        IMController.Instance.deleteFriend(this.info.ID);
      }
      else {
        IMController.Instance.deleteFriend(this.info.ID, true);
      }
      return;
    }
    if ($is(this.info, CMFriendInfo)) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("im.IMLookupItem.CMFriendInfo"));
      return;
    }
    if ($is(this.info, ConsortiaPlayerInfo) && IMController.Instance.testIdentical(this.info.ID) != -1) {
      IMController.Instance.deleteRecentContacts(this.info.ID);
      return;
    }
    MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("im.IMLookupItem.ConsortiaPlayerInfo"));
  }

  __privateChatClick(param1: InteractiveEvent): void {
    SoundManager.instance.play("008");
    if ($is(this.info, PlayerInfo) || $is(this.info, ConsortiaPlayerInfo)) {
      ChatManager.Instance.privateChatTo(this.info.NickName, this.info.ID);
      ChatManager.Instance.setFocus();
    }
  }

  __privateChatBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if ($is(this.info, PlayerInfo) || $is(this.info, ConsortiaPlayerInfo)) {
      ChatManager.Instance.privateChatTo(this.info.NickName, this.info.ID);
      ChatManager.Instance.setFocus();
    }
    else if ($is(this.info, CMFriendInfo) && this.info.IsExist) {
      ChatManager.Instance.privateChatTo(this.info.NickName, this.info.UserId);
      ChatManager.Instance.setFocus();
    }
  }

  __itemOut(param1: MouseEvent): void {
    this._bg.setFrame(IMLookupItem.OUT);
  }

  __itemOver(param1: MouseEvent): void {
    this._bg.setFrame(IMLookupItem.OVER);
  }

  get info(): any {
    return this._info;
  }

  get text(): string {
    return this._info.NickName;
  }

  dispose(): void {
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__itemOver"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__itemOut"));
    if (this._privateChatBtn) {
      this._privateChatBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__privateChatBtnClick"));
    }
    if (this._deleteBtn) {
      this._deleteBtn.removeEventListener(MouseEvent.CLICK, $m(this, "_deleteBtnClick"));
    }
    if (this._inviteBtn) {
      this._inviteBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__invite"));
    }
    if (this._addFriendBtn) {
      this._addFriendBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__addFriend"));
    }
    if (this._deleteBtn) {
      this._deleteBtn.removeEventListener(MouseEvent.CLICK, $m(this, "_deleteBtnClick"));
    }
    this._bg.removeEventListener(InteractiveEvent.CLICK, $m(this, "__bgClick"));
    this._bg.removeEventListener(InteractiveEvent.DOUBLE_CLICK, $m(this, "__privateChatClick"));
    DoubleClickManager.Instance.disableDoubleClick(this._bg);
    if (this._sex_icon && this._sex_icon.parent) {
      this._sex_icon.parent.removeChild(this._sex_icon);
      this._sex_icon.dispose();
      this._sex_icon = null;
    }
    if (this._bg && this._bg.parent) {
      this._bg.parent.removeChild(this._bg);
      this._bg.dispose();
      this._bg = null;
    }
    if (this._name && this._name.parent) {
      this._name.parent.removeChild(this._name);
      this._name.dispose();
      this._name = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(IMLookupItem, "im.IMLookupItem", {
  implements: [Disposeable],
  fields(this: IMLookupItem) {
    this._info ??= null;
    this._sex_icon ??= null;
    this._selected ??= false;
    this._bg ??= null;
    this._name ??= null;
    this._privateChatBtn ??= null;
    this._deleteBtn ??= null;
    this._addFriendBtn ??= null;
    this._inviteBtn ??= null;
  },
  describe: "a:info:Object:readonly;a:text:String:readonly",
});
