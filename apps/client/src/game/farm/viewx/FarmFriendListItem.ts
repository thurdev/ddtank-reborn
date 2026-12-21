// Gerado de `farm/viewx/FarmFriendListItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { IListCell } from "../../com/pickgliss/ui/controls/cell/IListCell";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { LevelIcon } from "../../ddt/view/common/LevelIcon";
import { ColorMatrixFilter } from "@ddt/flash/filters/ColorMatrixFilter";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { StateManager } from "../../ddt/manager/StateManager";
import { StateType } from "../../ddt/states/StateType";
import { FarmModelController } from "../FarmModelController";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { VipController } from "../../vip/VipController";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { FramFriendStateInfo } from "../modelx/FramFriendStateInfo";
import type { GradientText } from "../../com/pickgliss/ui/text/GradientText";
import type { List } from "../../com/pickgliss/ui/controls/list/List";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class FarmFriendListItem extends Sprite {
  declare _itemBG: Bitmap;
  declare _levelIcon: LevelIcon;
  declare _nameText: FilterFrameText;
  declare _stoleIcon: Bitmap;
  declare _info: FramFriendStateInfo;
  declare _myColorMatrix_filter: ColorMatrixFilter;
  declare _vipName: GradientText;

  constructor() {
    super();
    $init(this);
    this.init();
    this.initEvent();
  }

  get info(): FramFriendStateInfo {
    return this._info;
  }

  init(): void {
    this.buttonMode = true;
    this._myColorMatrix_filter = new ColorMatrixFilter([0.3, 0.59, 0.11, 0, 0, 0.3, 0.59, 0.11, 0, 0, 0.3, 0.59, 0.11, 0, 0, 0, 0, 0, 1, 0]);
    this._itemBG = ComponentFactory.Instance.creatBitmap("asset.farm.itemMouseOverBg");
    this._itemBG.visible = false;
    this.addChild(this._itemBG);
    this._levelIcon = ComponentFactory.Instance.creatCustomObject("farm.friendListItem.levelIcon");
    this._levelIcon.setSize(LevelIcon.SIZE_SMALL);
    this.addChild(this._levelIcon);
    this._nameText = ComponentFactory.Instance.creat("farm.friendList.item.name");
    this.addChild(this._nameText);
    this._stoleIcon = ComponentFactory.Instance.creatBitmap("asset.farm.isStolenImage");
    this._stoleIcon.visible = false;
    this.addChild(this._stoleIcon);
  }

  initEvent(): void {
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__itemOver"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__itemOut"));
    this.addEventListener(MouseEvent.CLICK, $m(this, "__itemClick"));
  }

  removeEvent(): void {
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__itemOver"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__itemOut"));
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__itemClick"));
  }

  __itemClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (StateManager.currentStateType == StateType.FARM && FarmModelController.instance.model.currentFarmerId == PlayerManager.Instance.Self.ID) {
      FarmModelController.instance.exitFarm(PlayerManager.Instance.Self.ID);
    }
    FarmModelController.instance.goFarm(this._info.id, this._info.playerinfo.NickName);
  }

  __itemOver(param1: MouseEvent): void {
    this._itemBG.visible = true;
  }

  __itemOut(param1: MouseEvent): void {
    if (!this.isFriendSelected()) {
      this._itemBG.visible = false;
    }
  }

  getCellValue(): any {
    return this._info;
  }

  setCellValue(param1: any): void {
    this._info = param1;
    this.update();
  }

  update(): void {
    this._levelIcon.setInfo(this._info.playerinfo.Grade, this._info.playerinfo.Repute, this._info.playerinfo.WinCount, this._info.playerinfo.TotalCount, this._info.playerinfo.FightPower, this._info.playerinfo.Offer, true);
    if (this._info.playerinfo.IsVIP) {
      if (this._vipName == null) {
        this._vipName = VipController.instance.getVipNameTxt(100);
        this.addChild(this._vipName);
      }
      this._vipName.x = this._nameText.x;
      this._vipName.y = this._nameText.y;
      this._vipName.text = this._info.playerinfo.NickName;
      this._vipName.visible = true;
      this._nameText.visible = false;
    }
    else {
      if (this._vipName) {
        this._vipName.visible = false;
      }
      this._nameText.visible = true;
    }
    this._nameText.text = this._info.playerinfo.NickName;
    this._stoleIcon.visible = this._info.isStolen;
    if (this._info.playerinfo.playerState.StateID == 0) {
      this.filters = [this._myColorMatrix_filter];
    }
    else {
      this.filters = null;
    }
    if (this.isFriendSelected()) {
      this._itemBG.visible = true;
    }
    else {
      this._itemBG.visible = false;
    }
  }

  isFriendSelected(): boolean {
    if (FarmModelController.instance.model.currentFarmerName == this._info.playerinfo.NickName) {
      return true;
    }
    return false;
  }

  setListCellStatus(param1: List, param2: boolean, param3: number): void {
    param3 |= 0;
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeAllChildren(this);
    this._itemBG = null;
    if (this._levelIcon) {
      this._levelIcon.dispose();
    }
    this._levelIcon = null;
    this._nameText = null;
    this._stoleIcon = null;
    this._myColorMatrix_filter = null;
  }

}
$class(FarmFriendListItem, "farm.viewx.FarmFriendListItem", {
  implements: [IListCell, Disposeable],
  fields(this: FarmFriendListItem) {
    this._itemBG ??= null;
    this._levelIcon ??= null;
    this._nameText ??= null;
    this._stoleIcon ??= null;
    this._info ??= null;
    this._myColorMatrix_filter ??= null;
    this._vipName ??= null;
  },
  describe: "a:info:farm.modelx::FramFriendStateInfo:readonly",
});
