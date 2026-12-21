// Gerado de `consortion/view/selfConsortia/TakeInMemberItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { LevelIcon } from "../../../ddt/view/common/LevelIcon";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { VipController } from "../../../vip/VipController";
import { DisplayUtils } from "../../../com/pickgliss/utils/DisplayUtils";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { PlayerInfoViewControl } from "../../../bagAndInfo/info/PlayerInfoViewControl";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import type { ConsortiaApplyInfo } from "../../data/ConsortiaApplyInfo";
import type { SelectedCheckButton } from "../../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { GradientText } from "../../../com/pickgliss/ui/text/GradientText";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";

export class TakeInMemberItem extends Sprite {
  declare FightPower: number;
  declare Level: number;
  declare _selected: boolean;
  declare _info: ConsortiaApplyInfo;
  declare _nameSelect: SelectedCheckButton;
  declare _name: FilterFrameText;
  declare _nameForVip: GradientText;
  declare _level: LevelIcon;
  declare _power: FilterFrameText;
  declare _check: BaseButton;
  declare _agree: BaseButton;
  declare _refuse: BaseButton;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
  }

  get height(): number {
    return 30;
  }

  initView(): void {
    this._selected = false;
    this._nameSelect = ComponentFactory.Instance.creatComponentByStylename("consortion.takeInItem.select");
    this._name = ComponentFactory.Instance.creatComponentByStylename("consortion.takeInItem.name");
    this._level = ComponentFactory.Instance.creatCustomObject("consortion.takeIn.levelIcon");
    this._power = ComponentFactory.Instance.creatComponentByStylename("consortion.takeInItem.power");
    this._check = ComponentFactory.Instance.creatComponentByStylename("consortion.takeInItem.check");
    this._agree = ComponentFactory.Instance.creatComponentByStylename("consortion.takeInItem.agree");
    this._refuse = ComponentFactory.Instance.creatComponentByStylename("consortion.takeInItem.refuse");
    this.addChild(this._nameSelect);
    this.addChild(this._level);
    this.addChild(this._power);
    this.addChild(this._check);
    this.addChild(this._agree);
    this.addChild(this._refuse);
    this._level.setSize(LevelIcon.SIZE_SMALL);
  }

  initEvent(): void {
    this._nameSelect.addEventListener(MouseEvent.CLICK, $m(this, "__selectHandler"));
    this._check.addEventListener(MouseEvent.CLICK, $m(this, "__checkHandler"));
    this._agree.addEventListener(MouseEvent.CLICK, $m(this, "__agreeHandler"));
    this._refuse.addEventListener(MouseEvent.CLICK, $m(this, "__refuseHandler"));
  }

  removeEvent(): void {
    this._nameSelect.removeEventListener(MouseEvent.CLICK, $m(this, "__selectHandler"));
    this._check.removeEventListener(MouseEvent.CLICK, $m(this, "__checkHandler"));
    this._agree.removeEventListener(MouseEvent.CLICK, $m(this, "__agreeHandler"));
    this._refuse.removeEventListener(MouseEvent.CLICK, $m(this, "__refuseHandler"));
  }

  set selected(param1: boolean) {
    this._selected = param1;
    this._nameSelect.selected = param1;
  }

  get selected(): boolean {
    return this._nameSelect.selected;
  }

  set info(param1: ConsortiaApplyInfo) {
    this._info = param1;
    if (this._info.IsVIP) {
      ObjectUtils.disposeObject(this._nameForVip);
      this._nameForVip = VipController.instance.getVipNameTxt(113, this._info.typeVIP);
      this._nameForVip.textSize = 16;
      this._nameForVip.x = this._name.x;
      this._nameForVip.y = this._name.y;
      this._nameForVip.text = this._info.UserName;
      this._nameSelect.addChild(this._nameForVip);
      DisplayUtils.removeDisplay(this._name);
    }
    else {
      this._name.text = this._info.UserName;
      this._nameSelect.addChild(this._name);
      DisplayUtils.removeDisplay(this._nameForVip);
    }
    this._level.setInfo(this._info.UserLevel, this._info.Repute, this._info.Win, this._info.Total, this._info.FightPower, this._info.Offer);
    this.Level = this._info.UserLevel;
    this._power.text = String(this._info.FightPower);
    this.FightPower = this._info.FightPower;
  }

  get info(): ConsortiaApplyInfo {
    return this._info;
  }

  __selectHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.selected = this._selected == true ? Boolean(Boolean(false)) : Boolean(Boolean(true));
  }

  __checkHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    PlayerInfoViewControl.viewByID(this._info.UserID, PlayerManager.Instance.Self.ZoneID);
  }

  __agreeHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    SocketManager.Instance.out.sendConsortiaTryinPass(this._info.ID);
  }

  __refuseHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    SocketManager.Instance.out.sendConsortiaTryinDelete(this._info.ID);
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeAllChildren(this);
    this._nameSelect = null;
    this._nameForVip = null;
    this._level = null;
    this._name = null;
    this._power = null;
    this._check = null;
    this._agree = null;
    this._refuse = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  set height(value: any) { super.height = value; }
}
$class(TakeInMemberItem, "consortion.view.selfConsortia.TakeInMemberItem", {
  implements: [Disposeable],
  fields(this: TakeInMemberItem) {
    this.FightPower ??= 0;
    this.Level ??= 0;
    this._selected ??= false;
    this._info ??= null;
    this._nameSelect ??= null;
    this._name ??= null;
    this._nameForVip ??= null;
    this._level ??= null;
    this._power ??= null;
    this._check ??= null;
    this._agree ??= null;
    this._refuse ??= null;
  },
  describe: "v:FightPower:int;v:Level:int;a:height:Number:readonly;a:selected:Boolean:readwrite;a:info:consortion.data::ConsortiaApplyInfo:readwrite",
});
