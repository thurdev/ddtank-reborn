// Gerado de `im/CMFriendItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { LevelIcon } from "../ddt/view/common/LevelIcon";
import { SexIcon } from "../ddt/view/common/SexIcon";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { DisplayLoader } from "../com/pickgliss/loader/DisplayLoader";
import { Loader } from "@ddt/flash/display/Loader";
import { LoaderContext } from "@ddt/flash/system/LoaderContext";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { Event } from "@ddt/flash/events/Event";
import { IOErrorEvent } from "@ddt/flash/events/IOErrorEvent";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { URLRequest } from "@ddt/flash/net/URLRequest";
import { LoaderEvent } from "../com/pickgliss/loader/LoaderEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { PathManager } from "../ddt/manager/PathManager";
import { SoundManager } from "../ddt/manager/SoundManager";
import { IMController } from "./IMController";
import { ChatManager } from "../ddt/manager/ChatManager";
import { StringHelper } from "../road7th/utils/StringHelper";
import { ExternalInterface } from "@ddt/flash/external/ExternalInterface";
import { DesktopManager } from "../ddt/manager/DesktopManager";
import { navigateToURL } from "@ddt/flash/net/functions";
import type { CMFriendInfo } from "../ddt/data/CMFriendInfo";
import type { ScaleFrameImage } from "../com/pickgliss/ui/image/ScaleFrameImage";
import type { FilterFrameText } from "../com/pickgliss/ui/text/FilterFrameText";
import type { BaseButton } from "../com/pickgliss/ui/controls/BaseButton";
import type { Point } from "@ddt/flash/geom/Point";
import type { InviteDialogFrame } from "./InviteDialogFrame";

export class CMFriendItem extends Sprite {
  declare _info: CMFriendInfo;
  declare _bg: ScaleFrameImage;
  declare _levelIcon: LevelIcon;
  declare _sexIcon: SexIcon;
  declare _nameText: FilterFrameText;
  declare _CMNameText: FilterFrameText;
  declare _iconBg: Bitmap;
  declare _iconLight: Bitmap;
  declare _loader: DisplayLoader;
  declare _icon: Bitmap;
  declare _iconSprite: Sprite;
  declare _isSelected: boolean;
  declare _privateChatBtn: BaseButton;
  declare _addFriendBtn: BaseButton;
  declare _inviteBtn: BaseButton;
  declare _load: Loader;
  declare _loaderContext: LoaderContext;

  constructor() {
    super();
    $init(this);
    this.init();
    this.initEvent();
  }

  init(): void {
    var _loc1_: Point = null;
    this.graphics.beginFill(0, 0);
    this.graphics.drawRect(0, 0, 235, 44);
    this.graphics.endFill();
    this.buttonMode = true;
    this._bg = ComponentFactory.Instance.creatComponentByStylename("im.item.CMFriendListBG");
    this._bg.setFrame(1);
    this.addChild(this._bg);
    this._levelIcon = ComponentFactory.Instance.creatCustomObject("IM.CMFriendListItem.levelIcon");
    this._levelIcon.setSize(LevelIcon.SIZE_SMALL);
    this.addChild(this._levelIcon);
    this._levelIcon.setInfo(15, 20, 20, 20, 20, 20, false);
    this._sexIcon = new SexIcon();
    _loc1_ = ComponentFactory.Instance.creatCustomObject("IM.CMFriendListItem.sexIconPos");
    this._sexIcon.x = _loc1_.x;
    this._sexIcon.y = _loc1_.y;
    this.addChild(this._sexIcon);
    this._loaderContext = new LoaderContext(true);
    this._CMNameText = ComponentFactory.Instance.creatComponentByStylename("IM.CMFriendListItem.name");
    this.addChild(this._CMNameText);
    this._nameText = ComponentFactory.Instance.creatComponentByStylename("IM.CMFriendListItem.CMname");
    this.addChild(this._nameText);
    this._iconBg = ComponentFactory.Instance.creatBitmap("asset.IM.Noname");
    this.addChild(this._iconBg);
    this._iconLight = ComponentFactory.Instance.creatBitmap("asset.IM.iconLight");
    this.addChild(this._iconLight);
    this._iconSprite = new Sprite();
    this._iconSprite.graphics.beginFill(0, 0);
    this._iconSprite.graphics.drawRect(this._iconBg.x, this._iconBg.y, this._iconBg.width, this._iconBg.height);
    this._iconSprite.graphics.endFill();
    this.addChild(this._iconSprite);
    this._privateChatBtn = ComponentFactory.Instance.creat("IM.CMFriendListItem.privateChatBtn");
    this._privateChatBtn.tipData = LanguageMgr.GetTranslation("tank.view.chat.ChannelListSelectView.private");
    this._privateChatBtn.visible = false;
    this.addChild(this._privateChatBtn);
    this._addFriendBtn = ComponentFactory.Instance.creat("IM.CMFriendListItem.addFriendBtn");
    this._addFriendBtn.tipData = LanguageMgr.GetTranslation("tank.view.im.IMFriendList.addFriend");
    this._addFriendBtn.visible = false;
    this.addChild(this._addFriendBtn);
    this._inviteBtn = ComponentFactory.Instance.creat("IM.CMFriendListItem.inviteBtn");
    this._inviteBtn.tipData = LanguageMgr.GetTranslation("im.IMView.inviteBtnText");
    this._inviteBtn.visible = false;
    this.addChild(this._inviteBtn);
    this._load = new Loader();
    this._load.contentLoaderInfo.addEventListener(Event.COMPLETE, $m(this, "__loadCompleteHandler"));
    this._load.contentLoaderInfo.addEventListener(IOErrorEvent.IO_ERROR, $m(this, "__loadIoErrorHandler"));
  }

  __loadIoErrorHandler(param1: IOErrorEvent): void {
  }

  __loadCompleteHandler(param1: Event): void {
    ObjectUtils.disposeObject(this._icon);
    if (!this._load.content) {
      return;
    }
    this._icon = $as(this._load.content, Bitmap);
    this._icon.scaleX = 35 / this._icon.width;
    this._icon.scaleY = 35 / this._icon.height;
    this._icon.x = this._iconBg.x;
    this._icon.y = this._iconBg.y;
    this.addChild(this._icon);
    this.dispatchEvent(new Event(Event.COMPLETE));
  }

  loadIcon(): void {
    var _loc1_: URLRequest = new URLRequest(this._info.Photo);
    this._load.load(_loc1_, this._loaderContext);
  }

  __complete(param1: LoaderEvent): void {
    this._loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__complete"));
    var _loc2_: DisplayLoader = $as(param1.target, DisplayLoader);
    ObjectUtils.disposeObject(this._icon);
    if (_loc2_.isSuccess) {
      this._icon = $as(_loc2_.content, Bitmap);
      this._icon.scaleX = 35 / this._icon.width;
      this._icon.scaleY = 35 / this._icon.height;
      this._icon.x = this._iconBg.x;
      this._icon.y = this._iconBg.y;
      this.addChild(this._icon);
    }
    this.dispatchEvent(new Event(Event.COMPLETE));
  }

  initEvent(): void {
    this._privateChatBtn.addEventListener(MouseEvent.CLICK, $m(this, "__privateChat"));
    this._addFriendBtn.addEventListener(MouseEvent.CLICK, $m(this, "__addFriend"));
    this._inviteBtn.addEventListener(MouseEvent.CLICK, $m(this, "__invite"));
    if (PathManager.CommnuntyMicroBlog() && PathManager.CommnuntySinaSecondMicroBlog()) {
      this._iconSprite.addEventListener(MouseEvent.CLICK, $m(this, "_iconClick"));
    }
  }

  __invite(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: InviteDialogFrame = ComponentFactory.Instance.creatComponentByStylename("InviteDialogFrame");
    _loc2_.setInfo(this._info.UserName);
    _loc2_.show();
  }

  __addFriend(param1: MouseEvent): void {
    IMController.Instance.addFriend(this._info.NickName);
  }

  __privateChat(param1: MouseEvent): void {
    ChatManager.Instance.privateChatTo(this._info.NickName);
  }

  _iconClick(param1: MouseEvent): void {
    var _loc2_: string = null;
    if (!(PathManager.CommnuntyMicroBlog() && PathManager.CommnuntySinaSecondMicroBlog())) {
      return;
    }
    SoundManager.instance.play("008");
    this.dispatchEvent(new Event(Event.CHANGE));
    if (StringHelper.isNullOrEmpty(this._info.PersonWeb)) {
      return;
    }
    if (ExternalInterface.available && !DesktopManager.Instance.isDesktop) {
      _loc2_ = "function redict () {window.open(\"" + this._info.PersonWeb + "\", \"_blank\")}";
      ExternalInterface.call(_loc2_);
    }
    else {
      navigateToURL(new URLRequest(encodeURI(this._info.PersonWeb)), "_blank");
    }
  }

  __itemOver(param1: MouseEvent): void {
    this._bg.setFrame(2);
    if (this._info && this._info.IsExist) {
      this._privateChatBtn.visible = true;
      this._addFriendBtn.visible = true;
      this._inviteBtn.visible = false;
    }
    else {
      this._privateChatBtn.visible = false;
      this._addFriendBtn.visible = false;
      if (PathManager.CommunityFriendInvitedSwitch()) {
        this._inviteBtn.visible = true;
      }
      else {
        this._inviteBtn.visible = false;
      }
    }
  }

  __itemOut(param1: MouseEvent): void {
    if (this._info && !this._info.isSelected) {
      this._bg.setFrame(1);
    }
    this._privateChatBtn.visible = false;
    this._addFriendBtn.visible = false;
    this._inviteBtn.visible = false;
  }

  itemOver(): void {
    this._bg.setFrame(2);
    if (this._info && this._info.IsExist) {
      this._privateChatBtn.visible = true;
      this._addFriendBtn.visible = true;
      this._inviteBtn.visible = false;
    }
    else {
      this._privateChatBtn.visible = false;
      this._addFriendBtn.visible = false;
      if (PathManager.CommunityFriendInvitedSwitch()) {
        this._inviteBtn.visible = true;
      }
      else {
        this._inviteBtn.visible = false;
      }
    }
  }

  itemOut(): void {
    if (this._info && !this._info.isSelected) {
      this._bg.setFrame(1);
    }
    this._privateChatBtn.visible = false;
    this._addFriendBtn.visible = false;
    this._inviteBtn.visible = false;
  }

  update(): void {
    if (this._info && this._info.IsExist) {
      this._sexIcon.visible = this._levelIcon.visible = this._nameText.visible = this._CMNameText.visible = true;
      this._nameText.text = this._info.NickName;
      this._CMNameText.text = this._info.OtherName;
      this._CMNameText.y = 2;
      this._levelIcon.setInfo(this._info.level, 0, 0, 0, 0, 0, false);
      this._sexIcon.setSex(this._info.sex);
    }
    else {
      this._sexIcon.visible = this._levelIcon.visible = this._nameText.visible = false;
      this._CMNameText.text = this._info.OtherName;
      this._CMNameText.y = 15;
    }
    this.loadIcon();
    if (this._info && this._info.isSelected) {
      this._bg.setFrame(2);
    }
    else {
      this._bg.setFrame(1);
    }
  }

  set info(param1: CMFriendInfo) {
    this._info = param1;
    this.update();
  }

  get info(): CMFriendInfo {
    return this._info;
  }

  dispose(): void {
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__itemOver"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__itemOut"));
    this._privateChatBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__privateChat"));
    this._addFriendBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__addFriend"));
    this._inviteBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__invite"));
    if (this._load && this._load.contentLoaderInfo) {
      this._load.contentLoaderInfo.removeEventListener(Event.COMPLETE, $m(this, "__loadCompleteHandler"));
      this._load.contentLoaderInfo.removeEventListener(IOErrorEvent.IO_ERROR, $m(this, "__loadIoErrorHandler"));
    }
    this._load = null;
    this._loaderContext = null;
    if (this._addFriendBtn) {
      this._addFriendBtn.dispose();
      this._addFriendBtn = null;
    }
    if (this._privateChatBtn) {
      this._privateChatBtn.dispose();
      this._privateChatBtn = null;
    }
    if (this._inviteBtn) {
      this._inviteBtn.dispose();
      this._inviteBtn = null;
    }
    if (this._bg && this._bg.parent) {
      this._bg.parent.removeChild(this._bg);
      this._bg.dispose();
      this._bg = null;
    }
    if (this._levelIcon && this._levelIcon.parent) {
      this._levelIcon.parent.removeChild(this._levelIcon);
      this._levelIcon.dispose();
      this._levelIcon = null;
    }
    if (this._sexIcon && this._sexIcon.parent) {
      this._sexIcon.parent.removeChild(this._sexIcon);
      this._sexIcon.dispose();
      this._sexIcon = null;
    }
    if (this._nameText && this._nameText.parent) {
      this._nameText.parent.removeChild(this._nameText);
      this._nameText.dispose();
      this._nameText = null;
    }
    if (this._CMNameText && this._CMNameText.parent) {
      this._CMNameText.parent.removeChild(this._CMNameText);
      this._CMNameText.dispose();
      this._CMNameText = null;
    }
    if (this._iconBg && this._iconBg.bitmapData) {
      this._iconBg.bitmapData.dispose();
      this._iconBg = null;
    }
    if (this._iconLight && this._iconLight.bitmapData) {
      this._iconLight.bitmapData.dispose();
      this._iconLight = null;
    }
    ObjectUtils.disposeObject(this._icon);
    this._icon = null;
    this._loader = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(CMFriendItem, "im.CMFriendItem", {
  implements: [Disposeable],
  fields(this: CMFriendItem) {
    this._info ??= null;
    this._bg ??= null;
    this._levelIcon ??= null;
    this._sexIcon ??= null;
    this._nameText ??= null;
    this._CMNameText ??= null;
    this._iconBg ??= null;
    this._iconLight ??= null;
    this._loader ??= null;
    this._icon ??= null;
    this._iconSprite ??= null;
    this._isSelected ??= false;
    this._privateChatBtn ??= null;
    this._addFriendBtn ??= null;
    this._inviteBtn ??= null;
    this._load ??= null;
    this._loaderContext ??= null;
  },
  describe: "a:info:ddt.data::CMFriendInfo:readwrite",
});
