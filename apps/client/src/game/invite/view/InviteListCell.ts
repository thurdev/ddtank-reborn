// Gerado de `invite/view/InviteListCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $is, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { IListCell } from "../../com/pickgliss/ui/controls/cell/IListCell";
import { LevelIcon } from "../../ddt/view/common/LevelIcon";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { UICreatShortcut } from "../../com/pickgliss/ui/UICreatShortcut";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { RoomInfo } from "../../room/model/RoomInfo";
import { RoomManager } from "../../room/RoomManager";
import { GameManager } from "../../game/GameManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ConsortiaPlayerInfo } from "../../ddt/data/player/ConsortiaPlayerInfo";
import { GameInSocketOut } from "../../ddt/manager/GameInSocketOut";
import { VipController } from "../../vip/VipController";
import { DisplayUtils } from "../../com/pickgliss/utils/DisplayUtils";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import type { SexIcon } from "../../ddt/view/common/SexIcon";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { GradientText } from "../../com/pickgliss/ui/text/GradientText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { List } from "../../com/pickgliss/ui/controls/list/List";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class InviteListCell extends Sprite {
  declare roomType: number;
  declare _data: any;
  declare _levelIcon: LevelIcon;
  declare _sexIcon: SexIcon;
  declare _masterIcon: ScaleFrameImage;
  declare _name: FilterFrameText;
  declare _vipName: GradientText;
  declare _BG: Bitmap;
  declare _BGII: Bitmap;
  declare _isSelected: boolean;
  declare _inviteButton: SimpleBitmapButton;
  declare _itembar: Bitmap;

  static readonly LevelLimit: number = 6;
  static readonly RoomTypeLimit: number = 2;

  constructor() {
    super();
    $init(this);
    this.configUi();
    this.addEvent();
    this.mouseEnabled = false;
  }

  dispose(): void {
    this.removeEvent();
    if (this._inviteButton) {
      ObjectUtils.disposeObject(this._inviteButton);
      this._inviteButton = null;
    }
    if (this._sexIcon) {
      ObjectUtils.disposeObject(this._sexIcon);
      this._sexIcon = null;
    }
    if (this._levelIcon) {
      ObjectUtils.disposeObject(this._levelIcon);
      this._levelIcon = null;
    }
    if (this._name) {
      ObjectUtils.disposeObject(this._name);
      this._name = null;
    }
    if (this._vipName) {
      ObjectUtils.disposeObject(this._vipName);
    }
    this._vipName = null;
    if (this._itembar) {
      ObjectUtils.disposeObject(this._itembar);
      this._itembar = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  configUi(): void {
    this._itembar = ComponentFactory.Instance.creatBitmap("invite.cell.itembar");
    this.addChild(this._itembar);
    this._name = ComponentFactory.Instance.creat("invite.cell.playerItemName");
    this._levelIcon = ComponentFactory.Instance.creatCustomObject("invite.cell.LevelIcon");
    this._levelIcon.setSize(LevelIcon.SIZE_SMALL);
    this.addChild(this._levelIcon);
    this._sexIcon = ComponentFactory.Instance.creatCustomObject("invite.cell.SexIcon");
    this.addChild(this._sexIcon);
    this._masterIcon = UICreatShortcut.creatAndAdd("invite.masterRelationIcon", this);
    this._inviteButton = ComponentFactory.Instance.creatComponentByStylename("invite.cell.InviteButton");
    this.addChild(this._inviteButton);
  }

  addEvent(): void {
    this._inviteButton.addEventListener(MouseEvent.CLICK, $m(this, "__onInviteClick"));
  }

  removeEvent(): void {
    this._inviteButton.removeEventListener(MouseEvent.CLICK, $m(this, "__onInviteClick"));
  }

  __onInviteClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._inviteButton.enable = false;
    this._inviteButton.filters = [ComponentFactory.Instance.model.getSet("invite.InviteFrame.DisenableGF")];
    this._data.invited = true;
    var _loc2_: RoomInfo = RoomManager.Instance.current;
    if (_loc2_.type == RoomInfo.MATCH_ROOM) {
      if (this.inviteLvTip(InviteListCell.LevelLimit)) {
        return;
      }
    }
    else if (_loc2_.type == RoomInfo.CHALLENGE_ROOM) {
      if (this.inviteLvTip(12)) {
        return;
      }
    }
    if ((_loc2_.type == RoomInfo.DUNGEON_ROOM || _loc2_.type == RoomInfo.ACADEMY_DUNGEON_ROOM || _loc2_.type == RoomInfo.SPECIAL_ACTIVITY_DUNGEON) && this._data.Grade < GameManager.MinLevelDuplicate) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.manager.PlayerManager.gradeLow", GameManager.MinLevelDuplicate));
      return;
    }
    if ($is(this._data, ConsortiaPlayerInfo)) {
      if (this.checkLevel(this._data.info.Grade)) {
        GameInSocketOut.sendInviteGame(this._data.info.ID);
      }
    }
    else if (this.checkLevel(this._data.Grade)) {
      GameInSocketOut.sendInviteGame(this._data.ID);
    }
  }

  inviteLvTip(param1: number): boolean {
    param1 |= 0;
    if ($is(this._data, ConsortiaPlayerInfo)) {
      if (this._data.info.Grade < param1) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.invite.InvitePlayerItem.cannot", param1));
        return true;
      }
    }
    else if (this._data.Grade < param1) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.invite.InvitePlayerItem.cannot", param1));
      return true;
    }
    return false;
  }

  checkLevel(param1: number): boolean {
    param1 |= 0;
    var _loc2_: RoomInfo = RoomManager.Instance.current;
    if (_loc2_.type > InviteListCell.RoomTypeLimit) {
      if (param1 < GameManager.MinLevelDuplicate) {
        return false;
      }
    }
    else if (_loc2_.type == InviteListCell.RoomTypeLimit) {
      if ((_loc2_.levelLimits - 1) * 10 > param1) {
        return false;
      }
    }
    return true;
  }

  setListCellStatus(param1: List, param2: boolean, param3: number): void {
    param3 |= 0;
  }

  getCellValue(): any {
    return this._data;
  }

  setCellValue(param1: any): void {
    this._data = param1;
    this.update();
  }

  update(): void {
    if (!this._data.invited) {
      this._inviteButton.enable = true;
      this._inviteButton.filters = null;
    }
    this._name.text = this._data.NickName;
    if (this._data.IsVIP) {
      ObjectUtils.disposeObject(this._vipName);
      this._vipName = VipController.instance.getVipNameTxt(121, this._data.typeVIP);
      this._vipName.x = this._name.x;
      this._vipName.y = this._name.y;
      this._vipName.text = this._name.text;
      this.addChild(this._vipName);
      DisplayUtils.removeDisplay(this._name);
    }
    else {
      this.addChild(this._name);
      DisplayUtils.removeDisplay(this._vipName);
    }
    this._sexIcon.setSex(this._data.Sex);
    this._levelIcon.setInfo(this._data.Grade, this._data.Repute, this._data.WinCount, this._data.TotalCount, this._data.FightPower, this._data.Offer, true, false);
    this._masterIcon.visible = PlayerManager.Instance.Self.isMyApprent(this._data.ID) || PlayerManager.Instance.Self.isMyMaster(this._data.ID);
    this._sexIcon.visible = !this._masterIcon.visible;
    if (PlayerManager.Instance.Self.isMyMaster(this._data.ID)) {
      if (this._data.Sex) {
        this._masterIcon.setFrame(1);
      }
      else {
        this._masterIcon.setFrame(2);
      }
    }
    else if (this._data.Sex) {
      this._masterIcon.setFrame(3);
    }
    else {
      this._masterIcon.setFrame(4);
    }
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

}
$class(InviteListCell, "invite.view.InviteListCell", {
  implements: [Disposeable, IListCell],
  fields(this: InviteListCell) {
    this.roomType ??= 0;
    this._data ??= null;
    this._levelIcon ??= null;
    this._sexIcon ??= null;
    this._masterIcon ??= null;
    this._name ??= null;
    this._vipName ??= null;
    this._BG ??= null;
    this._BGII ??= null;
    this._isSelected ??= false;
    this._inviteButton ??= null;
    this._itembar ??= null;
  },
  describe: "v:roomType:int",
});
