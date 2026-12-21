// Gerado de `church/view/weddingRoom/frame/WeddingRoomGuestListItemView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../../com/pickgliss/ui/core/Disposeable";
import { IListCell } from "../../../../com/pickgliss/ui/controls/cell/IListCell";
import { LevelIcon } from "../../../../ddt/view/common/LevelIcon";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ChurchManager } from "../../../../ddt/manager/ChurchManager";
import { MenuView } from "../../menu/MenuView";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import { VipController } from "../../../../vip/VipController";
import { DisplayUtils } from "../../../../com/pickgliss/utils/DisplayUtils";
import type { PlayerInfo } from "../../../../ddt/data/player/PlayerInfo";
import type { FilterFrameText } from "../../../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { SexIcon } from "../../../../ddt/view/common/SexIcon";
import type { GradientText } from "../../../../com/pickgliss/ui/text/GradientText";
import type { List } from "../../../../com/pickgliss/ui/controls/list/List";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class WeddingRoomGuestListItemView extends Sprite {
  declare _playerInfo: PlayerInfo;
  declare _levelIcon: LevelIcon;
  declare _txtItemInfo: FilterFrameText;
  declare _ltemBgAc: Bitmap;
  declare _sexIcon: SexIcon;
  declare _isSelected: boolean;
  declare _vipName: GradientText;

  constructor() {
    super();
    $init(this);
    this.initialize();
  }

  initialize(): void {
    this.setView();
    this.setEvent();
  }

  setView(): void {
    this._ltemBgAc = ComponentFactory.Instance.creatBitmap("asset.church.room.guestListItemBgAcAsset");
    this.addChild(this._ltemBgAc);
    this._txtItemInfo = ComponentFactory.Instance.creat("church.room.listGuestListItemInfoAsset");
    this._txtItemInfo.mouseEnabled = false;
    this._levelIcon = ComponentFactory.Instance.creatCustomObject("church.weddingRoom.frame.WeddingRoomGuestListItemLevelIcon");
    this._levelIcon.setSize(LevelIcon.SIZE_SMALL);
    this.addChild(this._levelIcon);
    this._sexIcon = ComponentFactory.Instance.creatCustomObject("church.weddingRoom.frame.WeddingRoomGuestListItemSexIcon");
    this._sexIcon.size = 0.8;
    this.addChild(this._sexIcon);
  }

  setEvent(): void {
    this.addEventListener(MouseEvent.CLICK, $m(this, "itemClick"));
  }

  itemClick(param1: MouseEvent): void {
    if (this._playerInfo.ID == ChurchManager.instance.currentRoom.brideID || this._playerInfo.ID == ChurchManager.instance.currentRoom.groomID) {
      return;
    }
    MenuView.show(this._playerInfo);
  }

  setListCellStatus(param1: List, param2: boolean, param3: number): void {
    param3 |= 0;
    this._isSelected = param2;
    this._ltemBgAc.visible = this._isSelected;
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
    this._txtItemInfo.text = this._playerInfo.NickName;
    if (this._playerInfo.IsVIP) {
      ObjectUtils.disposeObject(this._vipName);
      this._vipName = VipController.instance.getVipNameTxt(109, this._playerInfo.typeVIP);
      this._vipName.x = this._txtItemInfo.x;
      this._vipName.y = this._txtItemInfo.y;
      this._vipName.text = this._txtItemInfo.text;
      this.addChild(this._vipName);
      DisplayUtils.removeDisplay(this._txtItemInfo);
    }
    else {
      this.addChild(this._txtItemInfo);
      DisplayUtils.removeDisplay(this._vipName);
    }
    this._sexIcon.setSex(this._playerInfo.Sex);
    this._levelIcon.setInfo(this._playerInfo.Grade, this._playerInfo.Repute, this._playerInfo.WinCount, this._playerInfo.TotalCount, this._playerInfo.FightPower, this._playerInfo.Offer, true, false);
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  removeView(): void {
    if (this._levelIcon) {
      if (this._levelIcon.parent) {
        this._levelIcon.parent.removeChild(this._levelIcon);
      }
      this._levelIcon.dispose();
    }
    this._levelIcon = null;
    if (this._txtItemInfo) {
      if (this._txtItemInfo.parent) {
        this._txtItemInfo.parent.removeChild(this._txtItemInfo);
      }
      this._txtItemInfo.dispose();
    }
    this._txtItemInfo = null;
    if (this._vipName) {
      ObjectUtils.disposeObject(this._vipName);
    }
    this._vipName = null;
    if (this._sexIcon) {
      if (this._sexIcon.parent) {
        this._sexIcon.parent.removeChild(this._sexIcon);
      }
      this._sexIcon.dispose();
    }
    this._sexIcon = null;
    if (this._ltemBgAc) {
      if (this._ltemBgAc.parent) {
        this._ltemBgAc.parent.removeChild(this._ltemBgAc);
      }
      this._ltemBgAc.bitmapData.dispose();
      this._ltemBgAc.bitmapData = null;
    }
    this._ltemBgAc = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  removeEvent(): void {
    this.removeEventListener(MouseEvent.CLICK, $m(this, "itemClick"));
  }

  dispose(): void {
    this.removeEvent();
    this.removeView();
  }

}
$class(WeddingRoomGuestListItemView, "church.view.weddingRoom.frame.WeddingRoomGuestListItemView", {
  implements: [Disposeable, IListCell],
  fields(this: WeddingRoomGuestListItemView) {
    this._playerInfo ??= null;
    this._levelIcon ??= null;
    this._txtItemInfo ??= null;
    this._ltemBgAc ??= null;
    this._sexIcon ??= null;
    this._isSelected ??= false;
    this._vipName ??= null;
  },
  describe: "a:isSelected:Boolean:readonly",
});
