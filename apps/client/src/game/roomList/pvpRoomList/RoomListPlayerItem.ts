// Gerado de `roomList/pvpRoomList/RoomListPlayerItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { IListCell } from "../../com/pickgliss/ui/controls/cell/IListCell";
import { LevelIcon } from "../../ddt/view/common/LevelIcon";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { PlayerTipManager } from "../../ddt/manager/PlayerTipManager";
import { Point } from "@ddt/flash/geom/Point";
import type { PlayerInfo } from "../../ddt/data/player/PlayerInfo";
import type { SexIcon } from "../../ddt/view/common/SexIcon";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { GradientText } from "../../com/pickgliss/ui/text/GradientText";
import type { List } from "../../com/pickgliss/ui/controls/list/List";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class RoomListPlayerItem extends Sprite {
  declare _info: PlayerInfo;
  declare _levelIcon: LevelIcon;
  declare _sexIcon: SexIcon;
  declare _name: FilterFrameText;
  declare _BG: Bitmap;
  declare _BGII: Bitmap;
  declare _isSelected: boolean;
  declare _vipName: GradientText;

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    this._BG = ComponentFactory.Instance.creatBitmap("asset.roomList.playerItemBG");
    this._BG.visible = false;
    this._BG.y = 2;
    this.addChild(this._BG);
    this._BGII = ComponentFactory.Instance.creat("asset.roomList.playerItemBG");
    this._BGII.alpha = 0;
    this.addChild(this._BGII);
    this._name = ComponentFactory.Instance.creat("roomList.pvpRoomList.playerItemName");
    this._name.isAutoFitLength = true;
    this.addChild(this._name);
    this._levelIcon = new LevelIcon();
    this._levelIcon.setSize(LevelIcon.SIZE_SMALL);
    this.addChild(this._levelIcon);
    this._sexIcon = ComponentFactory.Instance.creatCustomObject("roomList.roomPlayerItem.SexIcon");
    this.addChild(this._sexIcon);
    this._vipName = PlayerManager.Instance.Self.getVipNameTxt(120);
    this._vipName.x = this._name.x;
    this._vipName.y = this._name.y;
    this.addChild(this._vipName);
    this.addEventListener(MouseEvent.CLICK, $m(this, "itemClick"));
  }

  itemClick(param1: MouseEvent): void {
    PlayerTipManager.show(this._info, this.localToGlobal(new Point(0, 0)).y);
  }

  setListCellStatus(param1: List, param2: boolean, param3: number): void {
    param3 |= 0;
    this._isSelected = param2;
    if (this._BG) {
      this._BG.visible = this._isSelected;
    }
  }

  getCellValue(): any {
    return this._info;
  }

  setCellValue(param1: any): void {
    this._info = param1;
    this.update();
  }

  get isSelected(): boolean {
    return this._isSelected;
  }

  update(): void {
    this._name.text = this._info.NickName;
    if (this._info.IsVIP) {
      this._vipName.text = this._name.text;
      this._vipName.visible = true;
      this._name.visible = false;
    }
    else {
      this._name.visible = true;
      this._vipName.visible = false;
    }
    this._sexIcon.setSex(this._info.Sex);
    this._levelIcon.setInfo(this._info.Grade, this._info.Repute, this._info.WinCount, this._info.TotalCount, this._info.FightPower, this._info.Offer, true, false);
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  dispose(): void {
    this.removeEventListener(MouseEvent.CLICK, $m(this, "itemClick"));
    if (this._vipName) {
      this._vipName.dispose();
    }
    this._vipName = null;
    this._name.dispose();
    this._levelIcon.dispose();
    this._sexIcon.dispose();
  }

}
$class(RoomListPlayerItem, "roomList.pvpRoomList.RoomListPlayerItem", {
  implements: [Disposeable, IListCell],
  fields(this: RoomListPlayerItem) {
    this._info ??= null;
    this._levelIcon ??= null;
    this._sexIcon ??= null;
    this._name ??= null;
    this._BG ??= null;
    this._BGII ??= null;
    this._isSelected ??= false;
    this._vipName ??= null;
  },
  describe: "a:isSelected:Boolean:readonly",
});
