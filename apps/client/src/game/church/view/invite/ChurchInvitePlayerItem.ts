// Gerado de `church/view/invite/ChurchInvitePlayerItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $is, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { IListCell } from "../../../com/pickgliss/ui/controls/cell/IListCell";
import { LevelIcon } from "../../../ddt/view/common/LevelIcon";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { UICreatShortcut } from "../../../com/pickgliss/ui/UICreatShortcut";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { ChurchManager } from "../../../ddt/manager/ChurchManager";
import { ConsortiaPlayerInfo } from "../../../ddt/data/player/ConsortiaPlayerInfo";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { VipController } from "../../../vip/VipController";
import { DisplayUtils } from "../../../com/pickgliss/utils/DisplayUtils";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import type { InvitePlayerInfo } from "../../../invite/data/InvitePlayerInfo";
import type { SexIcon } from "../../../ddt/view/common/SexIcon";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { GradientText } from "../../../com/pickgliss/ui/text/GradientText";
import type { ScaleFrameImage } from "../../../com/pickgliss/ui/image/ScaleFrameImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ChurchRoomInfo } from "../../../ddt/data/ChurchRoomInfo";
import type { List } from "../../../com/pickgliss/ui/controls/list/List";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class ChurchInvitePlayerItem extends Sprite {
  declare _playerInfo: InvitePlayerInfo;
  declare _levelIcon: LevelIcon;
  declare _sexIcon: SexIcon;
  declare _inviteItemInfo: FilterFrameText;
  declare _vipName: GradientText;
  declare _inviteBtn: ScaleFrameImage;
  declare _itemLine: Bitmap;
  declare _isInvite: boolean;
  declare _isSelected: boolean;
  declare _masterIcon: ScaleFrameImage;

  constructor() {
    super();
    $init(this);
    this.init();
    this.initEvent();
  }

  init(): void {
    this._itemLine = ComponentFactory.Instance.creatBitmap("asset.church.room.guestInviteItemLineAsset");
    this._itemLine.height = 2;
    this.addChild(this._itemLine);
    this._levelIcon = ComponentFactory.Instance.creatCustomObject("church.weddingRoom.frame.WeddingRoomInviteItemLevelIcon");
    this._levelIcon.setSize(LevelIcon.SIZE_SMALL);
    this.addChild(this._levelIcon);
    this._sexIcon = ComponentFactory.Instance.creatCustomObject("church.weddingRoom.frame.WeddingRoomInviteItemSexIcon");
    this._sexIcon.size = 0.8;
    this.addChild(this._sexIcon);
    this._masterIcon = UICreatShortcut.creatAndAdd("church.invite.masterRelationIcon", this);
    this._masterIcon.visible = false;
    this._inviteItemInfo = ComponentFactory.Instance.creat("church.room.inviteItemInfoAsset");
    this.addChild(this._inviteItemInfo);
    this._inviteBtn = ComponentFactory.Instance.creat("church.room.inviteItemInviteBtnAsset");
    this._inviteBtn.buttonMode = true;
    this._inviteBtn.setFrame(1);
    this.addChild(this._inviteBtn);
  }

  initEvent(): void {
    this._inviteBtn.addEventListener(MouseEvent.CLICK, $m(this, "__mouseClick"));
  }

  __mouseClick(param1: MouseEvent): void {
    if (this._playerInfo.invited) {
      return;
    }
    SoundManager.instance.play("008");
    var _loc2_: ChurchRoomInfo = ChurchManager.instance.currentRoom;
    if ($is(this._playerInfo, ConsortiaPlayerInfo)) {
      SocketManager.Instance.out.sendChurchInvite(this._playerInfo.ID);
    }
    else {
      SocketManager.Instance.out.sendChurchInvite(this._playerInfo.ID);
    }
    this._playerInfo.invited = true;
  }

  set isInvite(param1: boolean) {
    this._isInvite = param1;
    if (this._playerInfo.invited) {
      this._inviteBtn.setFrame(2);
      this._inviteBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__mouseClick"));
    }
    else {
      this._inviteBtn.setFrame(1);
      this._inviteBtn.addEventListener(MouseEvent.CLICK, $m(this, "__mouseClick"));
    }
  }

  setListCellStatus(param1: List, param2: boolean, param3: number): void {
    param3 |= 0;
    this._isSelected = param2;
  }

  getCellValue(): any {
    return this._playerInfo;
  }

  setCellValue(param1: any): void {
    this._playerInfo = param1;
    this.update();
  }

  get isSelected(): boolean {
    return this._isSelected;
  }

  update(): void {
    this._inviteItemInfo.text = this._playerInfo.NickName;
    if (this._playerInfo.IsVIP) {
      ObjectUtils.disposeObject(this._vipName);
      this._vipName = VipController.instance.getVipNameTxt(134, this._playerInfo.typeVIP);
      this._vipName.x = this._inviteItemInfo.x;
      this._vipName.y = this._inviteItemInfo.y;
      this._vipName.text = this._inviteItemInfo.text;
      this.addChild(this._vipName);
      DisplayUtils.removeDisplay(this._inviteItemInfo);
    }
    else {
      this.addChild(this._inviteItemInfo);
      DisplayUtils.removeDisplay(this._vipName);
    }
    this._sexIcon.setSex(this._playerInfo.Sex);
    this._masterIcon.visible = PlayerManager.Instance.Self.ID != this._playerInfo.ID && (PlayerManager.Instance.Self.isMyApprent(this._playerInfo.ID) || PlayerManager.Instance.Self.isMyMaster(this._playerInfo.ID));
    this._sexIcon.visible = !this._masterIcon.visible;
    this._levelIcon.setInfo(this._playerInfo.Grade, this._playerInfo.Repute, this._playerInfo.WinCount, this._playerInfo.TotalCount, this._playerInfo.FightPower, this._playerInfo.Offer, true, false);
    if (PlayerManager.Instance.Self.isMyMaster(this._playerInfo.ID)) {
      if (this._playerInfo.Sex) {
        this._masterIcon.setFrame(1);
      }
      else {
        this._masterIcon.setFrame(2);
      }
    }
    else if (this._playerInfo.Sex) {
      this._masterIcon.setFrame(3);
    }
    else {
      this._masterIcon.setFrame(4);
    }
    if (this._playerInfo.invited) {
      this._inviteBtn.setFrame(2);
    }
    else {
      this._inviteBtn.setFrame(1);
    }
    this.initEvent();
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  dispose(): void {
    this._inviteBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__mouseClick"));
    this._playerInfo = null;
    ObjectUtils.disposeObject(this._levelIcon);
    this._levelIcon = null;
    ObjectUtils.disposeObject(this._sexIcon);
    this._sexIcon = null;
    ObjectUtils.disposeObject(this._masterIcon);
    this._masterIcon = null;
    ObjectUtils.disposeObject(this._inviteItemInfo);
    this._inviteItemInfo = null;
    if (this._vipName) {
      ObjectUtils.disposeObject(this._vipName);
    }
    this._vipName = null;
    ObjectUtils.disposeObject(this._inviteBtn);
    this._inviteBtn = null;
    ObjectUtils.disposeObject(this._itemLine);
    this._itemLine = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ChurchInvitePlayerItem, "church.view.invite.ChurchInvitePlayerItem", {
  implements: [Disposeable, IListCell],
  fields(this: ChurchInvitePlayerItem) {
    this._playerInfo ??= null;
    this._levelIcon ??= null;
    this._sexIcon ??= null;
    this._inviteItemInfo ??= null;
    this._vipName ??= null;
    this._inviteBtn ??= null;
    this._itemLine ??= null;
    this._isInvite ??= false;
    this._isSelected ??= false;
    this._masterIcon ??= null;
  },
  describe: "a:isInvite:Boolean:writeonly;a:isSelected:Boolean:readonly",
});
