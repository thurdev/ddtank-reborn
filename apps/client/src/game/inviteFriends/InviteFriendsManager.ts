// Gerado de `inviteFriends/InviteFriendsManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { SocketManager } from "../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../ddt/events/CrazyTankSocketEvent";
import { InviteFriendPackageType } from "./data/InviteFriendPackageType";
import { MessageTipManager } from "../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { OverSeasCommunController } from "../overSeasCommunity/OverSeasCommunController";
import { UIModuleSmallLoading } from "../ddt/view/UIModuleSmallLoading";
import { Event } from "@ddt/flash/events/Event";
import { UIModuleLoader } from "../com/pickgliss/loader/UIModuleLoader";
import { UIModuleEvent } from "../com/pickgliss/events/UIModuleEvent";
import { UIModuleTypes } from "../ddt/data/UIModuleTypes";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../ddt/utils/PositionUtils";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import { SoundManager } from "../ddt/manager/SoundManager";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { InviteFriendsMainView } from "./view/InviteFriendsMainView";
import type { PackageIn } from "../road7th/comm/PackageIn";

export class InviteFriendsManager extends EventDispatcher {
  declare _inviteFriendsBtn: MovieClip;
  declare loadComplete: boolean;
  declare _inviteFriendsMainView: InviteFriendsMainView;
  declare myInviteNum: string;
  declare nowInviteNum: number;
  declare successNum: number;
  declare lastFB_Time: Date;
  declare successRewardNum1: number;
  declare successRewardNum2: number;
  declare successRewardNum3: number;
  declare successRewardNum4: number;

  static _instance: InviteFriendsManager = null;

  constructor() {
    super();
    $init(this);
  }

  static get Instance(): InviteFriendsManager {
    if (InviteFriendsManager._instance == null) {
      InviteFriendsManager._instance = new InviteFriendsManager();
    }
    return InviteFriendsManager._instance;
  }

  get inviteFriendsBtn(): MovieClip {
    return this._inviteFriendsBtn;
  }

  setup(): void {
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.INVITEFRIEND, $m(this, "pkgHandler"));
  }

  pkgHandler(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: number = _loc2_.readInt();
    switch (_loc3_) {
      case InviteFriendPackageType.INVITE_FRIEND_LOGIN:
        this.login(_loc2_);
        break;
      case InviteFriendPackageType.INVITE_FRIEND_OPENVIEW:
        this.showInviteMainView(_loc2_);
        break;
      case InviteFriendPackageType.INVITE_FRIEND_FRIENDREWARD:
        break;
      case InviteFriendPackageType.INVITE_FRIEND_GETREWARD:
        this.gerRewrd(_loc2_);
        break;
      case InviteFriendPackageType.INVITE_FRIEND_FLUSHFRIENDNUM:
        this.showRewardSuccess(_loc2_);
        break;
      case InviteFriendPackageType.INVITE_FRIEND_FBCLICK:
        this.fbclick(_loc2_);
    }
  }

  fbclick(param1: PackageIn): void {
    this.lastFB_Time = param1.readDate();
    this._inviteFriendsMainView.changeFbStateByTime(this.lastFB_Time);
  }

  gerRewrd(param1: PackageIn): void {
    var _loc2_: number = param1.readInt();
    var _loc3_: boolean = param1.readBoolean();
    this.successRewardNum1 = param1.readInt();
    this.successRewardNum2 = param1.readInt();
    this.successRewardNum3 = param1.readInt();
    this.successRewardNum4 = param1.readInt();
    if (_loc3_) {
      this._inviteFriendsMainView.changeItemState(this.successRewardNum1, this.successRewardNum2, this.successRewardNum3, this.successRewardNum4);
    }
  }

  showRewardSuccess(param1: PackageIn): void {
    this.successNum = param1.readInt();
    if (this.successNum >= 1) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("inviteFriends.inviteFriendsRewardSuccess"));
      this._inviteFriendsMainView.showRewardBnt();
    }
  }

  login(param1: PackageIn): void {
    this.myInviteNum = param1.readUTF();
    this.successNum = param1.readInt();
    this.lastFB_Time = param1.readDate();
    this.successRewardNum1 = param1.readInt();
    this.successRewardNum2 = param1.readInt();
    this.successRewardNum3 = param1.readInt();
    this.successRewardNum4 = param1.readInt();
    OverSeasCommunController.instance().serverID = param1.readInt();
  }

  showInviteMainView(param1: PackageIn): void {
    param1.readInt();
    param1.readInt();
    this.nowInviteNum = param1.readInt();
    if (this.loadComplete) {
      this.showInviteFriendsMainView();
    }
    else {
      UIModuleSmallLoading.Instance.progress = 0;
      UIModuleSmallLoading.Instance.show();
      UIModuleSmallLoading.Instance.addEventListener(Event.CLOSE, $m(this, "__onClose"));
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__progressShow"));
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__completeShow"));
      UIModuleLoader.Instance.addUIModuleImp(UIModuleTypes.INVITEFRIENDS);
    }
  }

  showButton(): void {
    this._inviteFriendsBtn = ComponentFactory.Instance.creat("asset.inviteFriends.inviteFriendsBtnMc");
    this._inviteFriendsBtn.buttonMode = true;
    PositionUtils.setPos(this._inviteFriendsBtn, "inviteFriends.inviteFriendsBtnMcPos");
    this._inviteFriendsBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onBtnClick"));
    if (this.successRewardNum1 == 1 || this.successRewardNum2 == 1 || this.successRewardNum3 == 1 || this.successRewardNum4 == 1) {
      this._inviteFriendsBtn.gotoAndStop("shine");
    }
    else {
      this._inviteFriendsBtn.gotoAndStop("normal");
    }
    LayerManager.Instance.addToLayer(this._inviteFriendsBtn, LayerManager.GAME_DYNAMIC_LAYER, false, 0, false);
  }

  showInviteFriendsMainView(): void {
    this._inviteFriendsMainView = ComponentFactory.Instance.creatComponentByStylename("inviteFriends.inviteFriendsFrame");
    LayerManager.Instance.addToLayer(this._inviteFriendsMainView, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.ALPHA_BLOCKGOUND);
  }

  __onBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    SocketManager.Instance.out.enterInviteFriendView();
  }

  __onClose(param1: Event): void {
    UIModuleSmallLoading.Instance.hide();
    UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__onClose"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__progressShow"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__completeShow"));
  }

  __progressShow(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.INVITEFRIENDS) {
      UIModuleSmallLoading.Instance.progress = int(param1.loader.progress * 100);
    }
  }

  __completeShow(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.INVITEFRIENDS) {
      UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__onClose"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__progressShow"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__completeShow"));
      UIModuleSmallLoading.Instance.hide();
      this.loadComplete = true;
      this.showInviteFriendsMainView();
    }
  }

}
$class(InviteFriendsManager, "inviteFriends.InviteFriendsManager", {
  fields(this: InviteFriendsManager) {
    this._inviteFriendsBtn ??= null;
    this.loadComplete = false;
    this._inviteFriendsMainView ??= null;
    this.myInviteNum = "1223344";
    this.nowInviteNum ??= 0;
    this.successNum ??= 0;
    this.lastFB_Time ??= null;
    this.successRewardNum1 ??= 0;
    this.successRewardNum2 ??= 0;
    this.successRewardNum3 ??= 0;
    this.successRewardNum4 ??= 0;
  },
  describe: "v:myInviteNum:String;v:nowInviteNum:int;v:successNum:int;v:lastFB_Time:Date;v:successRewardNum1:int;v:successRewardNum2:int;v:successRewardNum3:int;v:successRewardNum4:int;a:inviteFriendsBtn:flash.display::MovieClip:readonly",
});
