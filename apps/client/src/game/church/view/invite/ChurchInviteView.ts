// Gerado de `church/view/invite/ChurchInviteView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $is, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { ChurchInviteModel } from "./ChurchInviteModel";
import { AlertInfo } from "../../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { Event } from "@ddt/flash/events/Event";
import { InvitePlayerInfo } from "../../../invite/data/InvitePlayerInfo";
import { PlayerInfo } from "../../../ddt/data/player/PlayerInfo";
import { ConsortiaPlayerInfo } from "../../../ddt/data/player/ConsortiaPlayerInfo";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ChurchInviteController } from "./ChurchInviteController";
import type { ListPanel } from "../../../com/pickgliss/ui/controls/ListPanel";
import type { ScaleFrameImage } from "../../../com/pickgliss/ui/image/ScaleFrameImage";

export class ChurchInviteView extends BaseAlerFrame {
  declare _bg: Bitmap;
  declare _controller: ChurchInviteController;
  declare _model: ChurchInviteModel;
  declare _alertInfo: AlertInfo;
  declare _currentTab: number;
  declare _refleshCount: number;
  declare _listPanel: ListPanel;
  declare _inviteFriendBtn: ScaleFrameImage;
  declare _inviteConsortiaBtn: ScaleFrameImage;
  declare _currentList: any[];

  constructor() {
    super();
    this.setView();
  }

  setView(): void {
    this._refleshCount = 0;
    this.cancelButtonStyle = "core.simplebt";
    this.submitButtonStyle = "core.simplebt";
    this._alertInfo = new AlertInfo();
    this._alertInfo.title = LanguageMgr.GetTranslation("tank.invite.InviteView.request");
    this._alertInfo.cancelLabel = LanguageMgr.GetTranslation("tank.invite.InviteView.close");
    this._alertInfo.submitLabel = LanguageMgr.GetTranslation("tank.invite.InviteView.list");
    this.info = this._alertInfo;
    this.escEnable = true;
    this._bg = ComponentFactory.Instance.creatBitmap("asset.church.room.guestInviteBgAsset");
    this.addToContent(this._bg);
    this._inviteFriendBtn = ComponentFactory.Instance.creat("church.room.inviteFriendBtnAsset");
    this._inviteFriendBtn.setFrame(1);
    this._inviteFriendBtn.buttonMode = true;
    this.addToContent(this._inviteFriendBtn);
    this._inviteConsortiaBtn = ComponentFactory.Instance.creat("church.room.inviteConsortiaBtnAsset");
    this._inviteConsortiaBtn.setFrame(2);
    this._inviteConsortiaBtn.buttonMode = true;
    this.addToContent(this._inviteConsortiaBtn);
    this._listPanel = ComponentFactory.Instance.creatComponentByStylename("church.room.invitePlayerListAsset");
    this.addToContent(this._listPanel);
  }

  setEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
    this._model.addEventListener(ChurchInviteModel.LIST_UPDATE, $m(this, "listUpdate"));
    this._inviteFriendBtn.addEventListener(MouseEvent.CLICK, $m(this, "onTabClick"));
    this._inviteConsortiaBtn.addEventListener(MouseEvent.CLICK, $m(this, "onTabClick"));
  }

  onFrameResponse(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        SoundManager.instance.play("008");
        this.hide();
        break;
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        this.sumbitConfirm();
    }
  }

  sumbitConfirm(param1: MouseEvent = null): void {
    SoundManager.instance.play("008");
    this._controller.refleshList(this._currentTab);
  }

  onTabClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    switch (param1.currentTarget) {
      case this._inviteFriendBtn:
        if (this._currentTab == 0) {
          return;
        }
        this._currentTab = 0;
        this._inviteFriendBtn.setFrame(1);
        this._inviteConsortiaBtn.setFrame(2);
        break;
      case this._inviteConsortiaBtn:
        if (this._currentTab == 1) {
          return;
        }
        this._currentTab = 1;
        this._inviteFriendBtn.setFrame(2);
        this._inviteConsortiaBtn.setFrame(1);
        break;
    }
    this._controller.refleshList(this._currentTab);
  }

  listUpdate(param1: Event = null): void {
    var _loc4_: InvitePlayerInfo = null;
    var _loc5_: PlayerInfo = null;
    var _loc6_: InvitePlayerInfo = null;
    var _loc7_: ConsortiaPlayerInfo = null;
    this._currentList = [];
    var _loc2_: number = 0;
    while (_loc2_ < this._model.currentList.length) {
      if ($is(this._model.currentList[_loc2_], PlayerInfo)) {
        _loc4_ = new InvitePlayerInfo();
        _loc5_ = $as(this._model.currentList[_loc2_], PlayerInfo);
        _loc4_.NickName = _loc5_.NickName;
        _loc4_.Sex = _loc5_.Sex;
        _loc4_.Grade = _loc5_.Grade;
        _loc4_.Repute = _loc5_.Repute;
        _loc4_.WinCount = _loc5_.WinCount;
        _loc4_.TotalCount = _loc5_.TotalCount;
        _loc4_.FightPower = _loc5_.FightPower;
        _loc4_.ID = _loc5_.ID;
        _loc4_.Offer = _loc5_.Offer;
        _loc4_.typeVIP = _loc5_.typeVIP;
        _loc4_.invited = false;
        this._currentList.push(_loc4_);
      }
      else if ($is(this._model.currentList[_loc2_], ConsortiaPlayerInfo)) {
        _loc6_ = new InvitePlayerInfo();
        _loc7_ = $as(this._model.currentList[_loc2_], ConsortiaPlayerInfo);
        _loc6_.NickName = _loc7_.NickName;
        _loc6_.Sex = _loc7_.Sex;
        _loc6_.Grade = _loc7_.Grade;
        _loc6_.Repute = _loc7_.Repute;
        _loc6_.WinCount = _loc7_.WinCount;
        _loc6_.TotalCount = _loc7_.TotalCount;
        _loc6_.FightPower = _loc7_.FightPower;
        _loc6_.ID = _loc7_.ID;
        _loc6_.Offer = _loc7_.Offer;
        _loc6_.typeVIP = _loc7_.typeVIP;
        _loc6_.invited = false;
        this._currentList.push(_loc6_);
      }
      _loc2_++;
    }
    this._listPanel.vectorListModel.clear();
    var _loc3_: number = 0;
    while (_loc3_ < this._model.currentList.length) {
      this._listPanel.vectorListModel.insertElementAt(this._currentList[_loc3_], _loc3_);
      _loc3_++;
    }
    this._listPanel.list.updateListView();
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true);
    this.setEvent();
    this.listUpdate();
    this._controller.refleshList(this._currentTab);
  }

  hide(): void {
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get model(): ChurchInviteModel {
    return this._model;
  }

  set model(param1: ChurchInviteModel) {
    this._model = param1;
  }

  get controller(): ChurchInviteController {
    return this._controller;
  }

  set controller(param1: ChurchInviteController) {
    this._controller = param1;
  }

  removeEvent(): void {
    if (this._model) {
      this._model.removeEventListener(ChurchInviteModel.LIST_UPDATE, $m(this, "listUpdate"));
    }
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
    if (this._inviteFriendBtn) {
      this._inviteFriendBtn.removeEventListener(MouseEvent.CLICK, $m(this, "onTabClick"));
    }
    if (this._inviteConsortiaBtn) {
      this._inviteConsortiaBtn.removeEventListener(MouseEvent.CLICK, $m(this, "onTabClick"));
    }
  }

  removeView(): void {
    this._controller = null;
    this._model = null;
    this._alertInfo = null;
    ObjectUtils.disposeObject(this._bg);
    this._bg = null;
    ObjectUtils.disposeObject(this._listPanel);
    this._listPanel = null;
    ObjectUtils.disposeObject(this._inviteFriendBtn);
    this._inviteFriendBtn = null;
    ObjectUtils.disposeObject(this._inviteConsortiaBtn);
    this._inviteConsortiaBtn = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    this.dispatchEvent(new Event(Event.CLOSE));
  }

  dispose(): void {
    super.dispose();
    this.removeEvent();
    this.removeView();
  }

}
$class(ChurchInviteView, "church.view.invite.ChurchInviteView", {
  fields(this: ChurchInviteView) {
    this._bg ??= null;
    this._controller ??= null;
    this._model ??= null;
    this._alertInfo ??= null;
    this._currentTab ??= 0;
    this._refleshCount ??= 0;
    this._listPanel ??= null;
    this._inviteFriendBtn ??= null;
    this._inviteConsortiaBtn ??= null;
    this._currentList ??= null;
  },
  describe: "a:model:church.view.invite::ChurchInviteModel:readwrite;a:controller:church.view.invite::ChurchInviteController:readwrite",
});
