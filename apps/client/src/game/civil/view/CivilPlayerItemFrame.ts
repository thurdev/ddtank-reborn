// Gerado de `civil/view/CivilPlayerItemFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { LevelIcon } from "../../ddt/view/common/LevelIcon";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { PlayerPropertyEvent } from "../../ddt/events/PlayerPropertyEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { CivilEvent } from "../CivilEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { VipController } from "../../vip/VipController";
import { DisplayUtils } from "../../com/pickgliss/utils/DisplayUtils";
import type { CivilPlayerInfo } from "../../ddt/data/player/CivilPlayerInfo";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { GradientText } from "../../com/pickgliss/ui/text/GradientText";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";

export class CivilPlayerItemFrame extends Sprite {
  declare _info: CivilPlayerInfo;
  declare _level: number;
  declare _levelIcon: LevelIcon;
  declare _isSelect: boolean;
  declare _selectEffect: Bitmap;
  declare _nameTxt: FilterFrameText;
  declare _vipName: GradientText;
  declare _stateIcon: ScaleFrameImage;
  declare _bg: Bitmap;
  declare _selected: boolean;

  constructor() {
    super();
    $init(this);
    this.buttonMode = true;
    this.init();
  }

  init(): void {
    this._bg = ComponentFactory.Instance.creatBitmap("asset.civil.selectBgAsset");
    this.addChild(this._bg);
    this._selectEffect = ComponentFactory.Instance.creatBitmap("asset.civil.selectAsset");
    this.addChild(this._selectEffect);
    this._selectEffect.visible = false;
    this._nameTxt = ComponentFactory.Instance.creatComponentByStylename("civil.SelectBGPlayerName");
    this._levelIcon = ComponentFactory.Instance.creatCustomObject("civil.levelIcon_list");
    this._levelIcon.setSize(LevelIcon.SIZE_SMALL);
    this.addChild(this._levelIcon);
    this._stateIcon = ComponentFactory.Instance.creat("civil.state_icon");
    this.addChild(this._stateIcon);
  }

  set info(param1: CivilPlayerInfo) {
    this._info = param1;
    this.upView();
    this.addEvent();
  }

  get info(): CivilPlayerInfo {
    return this._info;
  }

  addEvent(): void {
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overHandle"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__outHandle"));
    PlayerManager.Instance.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__offerChange"));
  }

  removeEvent(): void {
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overHandle"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__outHandle"));
    PlayerManager.Instance.Self.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__offerChange"));
  }

  __offerChange(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get("isVip")) {
      this.upView();
    }
  }

  __clickHandle(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.dispatchEvent(new CivilEvent(CivilEvent.SELECT_CLICK_ITEM, this));
  }

  __overHandle(param1: MouseEvent): void {
    if (!this._selected) {
      this._selectEffect.visible = true;
    }
  }

  __outHandle(param1: MouseEvent): void {
    if (!this._selected) {
      this._selectEffect.visible = false;
    }
  }

  get selected(): boolean {
    return this._selected;
  }

  set selected(param1: boolean) {
    if (this._selected != param1) {
      this._selected = param1;
      this._selectEffect.visible = this._selected;
    }
  }

  upView(): void {
    this._nameTxt.text = this._info.info.NickName;
    if (this._info.info.IsVIP) {
      ObjectUtils.disposeObject(this._vipName);
      this._vipName = VipController.instance.getVipNameTxt(181, this._info.info.typeVIP);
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
    this._levelIcon.setInfo(this._info.info.Grade, this._info.info.Repute, this._info.info.WinCount, this._info.info.TotalCount, this._info.info.FightPower, this._info.info.Offer, true, false);
    if (this._info.info.Sex) {
      this._stateIcon.setFrame(!!Boolean(this._info.info.playerState.StateID) ? int(int(1)) : int(int(3)));
    }
    else {
      this._stateIcon.setFrame(!!Boolean(this._info.info.playerState.StateID) ? int(int(2)) : int(int(3)));
    }
  }

  get height(): number {
    if (this._bg == null) {
      return 0;
    }
    return this._bg.y + this._bg.height;
  }

  dispose(): void {
    this._info = null;
    if (this._levelIcon) {
      this._levelIcon.dispose();
      this._levelIcon = null;
    }
    ObjectUtils.disposeObject(this._stateIcon);
    this._stateIcon = null;
    ObjectUtils.disposeObject(this._nameTxt);
    this._nameTxt = null;
    if (this._vipName) {
      ObjectUtils.disposeObject(this._vipName);
    }
    this._vipName = null;
    this.removeEvent();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  set height(value: any) { super.height = value; }
}
$class(CivilPlayerItemFrame, "civil.view.CivilPlayerItemFrame", {
  implements: [Disposeable],
  fields(this: CivilPlayerItemFrame) {
    this._info ??= null;
    this._level = 1;
    this._levelIcon ??= null;
    this._isSelect ??= false;
    this._selectEffect ??= null;
    this._nameTxt ??= null;
    this._vipName ??= null;
    this._stateIcon ??= null;
    this._bg ??= null;
    this._selected = false;
  },
  describe: "a:info:ddt.data.player::CivilPlayerInfo:readwrite;a:selected:Boolean:readwrite;a:height:Number:readonly",
});
