// Gerado de `academy/view/AcademyMemberItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { LevelIcon } from "../../ddt/view/common/LevelIcon";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { AcademyManager } from "../../ddt/manager/AcademyManager";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { PlayerState } from "../../ddt/data/player/PlayerState";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { VipController } from "../../vip/VipController";
import { DisplayUtils } from "../../com/pickgliss/utils/DisplayUtils";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { GradientText } from "../../com/pickgliss/ui/text/GradientText";
import type { AcademyPlayerInfo } from "../../ddt/data/player/AcademyPlayerInfo";
import type { SexIcon } from "../../ddt/view/common/SexIcon";
import type { PlayerInfo } from "../../ddt/data/player/PlayerInfo";

export class AcademyMemberItem extends Sprite {
  declare _itemBg: ScaleFrameImage;
  declare _OnlineIcon: ScaleFrameImage;
  declare _nameTxt: FilterFrameText;
  declare _vipName: GradientText;
  declare _fightPowerTxt: FilterFrameText;
  declare _levelIcon: LevelIcon;
  declare _info: AcademyPlayerInfo;
  declare _selected: boolean;
  declare _sexIcon: SexIcon;

  constructor() {
    super();
    $init(this);
    this.init();
    this.initEvent();
  }

  init(): void {
    this.buttonMode = true;
    this._itemBg = ComponentFactory.Instance.creatComponentByStylename("academy.AcademyMemberListView.itemBg");
    this._itemBg.setFrame(1);
    this.addChild(this._itemBg);
    this._nameTxt = ComponentFactory.Instance.creatComponentByStylename("academy.AcademyMemberItem.nameTxt");
    this._fightPowerTxt = ComponentFactory.Instance.creatComponentByStylename("academy.AcademyMemberItem.fightPowerTxt");
    this.addChild(this._fightPowerTxt);
    this._OnlineIcon = ComponentFactory.Instance.creatComponentByStylename("academy.AcademyMemberListView.state_icon");
    this._OnlineIcon.setFrame(2);
    this.addChild(this._OnlineIcon);
    this._levelIcon = ComponentFactory.Instance.creatCustomObject("academy.AcademyMemberItem.levelIcon");
    this._levelIcon.setSize(LevelIcon.SIZE_SMALL);
    this.addChild(this._levelIcon);
    this._sexIcon = ComponentFactory.Instance.creatCustomObject("academy.AcademyMemberItem.SexIcon");
    this.addChild(this._sexIcon);
  }

  initEvent(): void {
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__onMouseOver"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__onMouseClick"));
  }

  __onMouseClick(param1: MouseEvent): void {
    if (!this._selected) {
      this._itemBg.setFrame(1);
    }
  }

  __onMouseOver(param1: MouseEvent): void {
    if (!this._selected) {
      this._itemBg.setFrame(2);
    }
  }

  set isSelect(param1: boolean) {
    this._selected = param1;
    this._itemBg.setFrame(!!this._selected ? int(int(2)) : int(int(1)));
  }

  get isSelect(): boolean {
    return this._selected;
  }

  updateComponentPos(): void {
    if (this._info.info.Grade >= AcademyManager.ACADEMY_LEVEL_MIN) {
      this._fightPowerTxt.x = PositionUtils.creatPoint("academy.AcademyMemberListView").x;
      this._levelIcon.x = PositionUtils.creatPoint("academy.AcademyMemberListViewII").x;
    }
    else {
      this._fightPowerTxt.x = PositionUtils.creatPoint("academy.AcademyMemberListView").y;
      this._levelIcon.x = PositionUtils.creatPoint("academy.AcademyMemberListViewII").y;
    }
  }

  updateInfo(): void {
    var _loc1_: PlayerInfo = this.info.info;
    this._nameTxt.text = _loc1_.NickName;
    this._fightPowerTxt.text = String(_loc1_.FightPower);
    this._levelIcon.setInfo(_loc1_.Grade, _loc1_.Repute, _loc1_.WinCount, _loc1_.TotalCount, _loc1_.FightPower, _loc1_.Offer, true, false);
    if (_loc1_.playerState.StateID != PlayerState.OFFLINE) {
      this._OnlineIcon.setFrame(1);
    }
    else {
      this._OnlineIcon.setFrame(2);
    }
    this._sexIcon.setSex(_loc1_.Sex);
    if (_loc1_.IsVIP) {
      ObjectUtils.disposeObject(this._vipName);
      this._vipName = VipController.instance.getVipNameTxt(142, _loc1_.typeVIP);
      this._vipName.x = this._nameTxt.x;
      this._vipName.y = this._nameTxt.y;
      this._vipName.text = this._nameTxt.text;
      this.addChild(this._vipName);
      DisplayUtils.removeDisplay(this._nameTxt);
    }
    else {
      this.addChild(this._nameTxt);
      DisplayUtils.removeDisplay(this._vipName);
    }
  }

  set info(param1: AcademyPlayerInfo) {
    this._info = param1;
    this.updateInfo();
    this.updateComponentPos();
  }

  get info(): AcademyPlayerInfo {
    return this._info;
  }

  dispose(): void {
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__onMouseOver"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__onMouseClick"));
    if (this._itemBg) {
      ObjectUtils.disposeObject(this._itemBg);
      this._itemBg = null;
    }
    if (this._nameTxt) {
      ObjectUtils.disposeObject(this._nameTxt);
      this._nameTxt = null;
    }
    if (this._vipName) {
      ObjectUtils.disposeObject(this._vipName);
      this._vipName = null;
    }
    if (this._fightPowerTxt) {
      ObjectUtils.disposeObject(this._fightPowerTxt);
      this._fightPowerTxt = null;
    }
    if (this._levelIcon) {
      ObjectUtils.disposeObject(this._levelIcon);
      this._levelIcon = null;
    }
    if (this._sexIcon) {
      ObjectUtils.disposeObject(this._sexIcon);
      this._sexIcon = null;
    }
    if (this._OnlineIcon) {
      ObjectUtils.disposeObject(this._OnlineIcon);
      this._OnlineIcon = null;
    }
  }

}
$class(AcademyMemberItem, "academy.view.AcademyMemberItem", {
  implements: [Disposeable],
  fields(this: AcademyMemberItem) {
    this._itemBg ??= null;
    this._OnlineIcon ??= null;
    this._nameTxt ??= null;
    this._vipName ??= null;
    this._fightPowerTxt ??= null;
    this._levelIcon ??= null;
    this._info ??= null;
    this._selected ??= false;
    this._sexIcon ??= null;
  },
  describe: "a:isSelect:Boolean:readwrite;a:info:ddt.data.player::AcademyPlayerInfo:readwrite",
});
