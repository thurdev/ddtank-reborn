// Gerado de `lanternriddles/view/LanternRankItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { LanternRankItemAward } from "./LanternRankItemAward";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { TextFormat } from "@ddt/flash/text/TextFormat";
import { VipController } from "../../vip/VipController";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { GradientText } from "../../com/pickgliss/ui/text/GradientText";
import type { LanternInfo } from "../data/LanternInfo";

export class LanternRankItem extends Sprite {
  declare _id: number;
  declare _topThreeRank: ScaleFrameImage;
  declare _rankNum: FilterFrameText;
  declare _vipName: GradientText;
  declare _nickName: FilterFrameText;
  declare _integral: FilterFrameText;
  declare _award: LanternRankItemAward;
  declare _info: LanternInfo;

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  initView(): void {
    this._topThreeRank = ComponentFactory.Instance.creat("lantern.view.topThreeRank");
    this.addChild(this._topThreeRank);
    this._topThreeRank.visible = false;
    this._rankNum = ComponentFactory.Instance.creatComponentByStylename("lantern.view.rankNum");
    this.addChild(this._rankNum);
    this._nickName = ComponentFactory.Instance.creatComponentByStylename("lantern.view.nickName");
    this.addChild(this._nickName);
    this._integral = ComponentFactory.Instance.creatComponentByStylename("lantern.view.integral");
    this.addChild(this._integral);
    this._award = new LanternRankItemAward();
    PositionUtils.setPos(this._award, "lantern.view.rankAwardPos");
    this.addChild(this._award);
  }

  set info(param1: LanternInfo) {
    this._info = param1;
    this.setRankNum(this._info.Rank);
    this.addNickName();
    this._integral.text = this._info.Integer.toString();
    if (this._info.AwardInfoVec) {
      this._award.info = this._info.AwardInfoVec;
    }
  }

  addNickName(): void {
    var _loc1_: TextFormat = null;
    if (this._vipName) {
      this._vipName.dispose();
      this._vipName = null;
    }
    this._nickName.visible = !this._info.IsVIP;
    if (this._info.IsVIP) {
      this._vipName = VipController.instance.getVipNameTxt(1, 1);
      _loc1_ = new TextFormat();
      _loc1_.align = "center";
      _loc1_.bold = true;
      this._vipName.textField.defaultTextFormat = _loc1_;
      this._vipName.textSize = 16;
      this._vipName.textField.width = this._nickName.width;
      this._vipName.x = this._nickName.x;
      this._vipName.y = this._nickName.y;
      this._vipName.text = this._info.NickName;
      this.addChild(this._vipName);
    }
    else {
      this._nickName.text = this._info.NickName;
    }
  }

  setRankNum(param1: number): void {
    param1 |= 0;
    this._id = param1;
    if (param1 <= 3) {
      this._topThreeRank.visible = true;
      this._topThreeRank.setFrame(param1);
      this._rankNum.visible = false;
    }
    else {
      this._rankNum.text = param1.toString() + "th";
      this._topThreeRank.visible = false;
    }
  }

  dispose(): void {
    if (this._rankNum) {
      this._rankNum.dispose();
      this._rankNum = null;
    }
    if (this._topThreeRank) {
      this._topThreeRank.dispose();
      this._topThreeRank = null;
    }
    if (this._nickName) {
      this._nickName.dispose();
      this._nickName = null;
    }
    if (this._vipName) {
      this._vipName.dispose();
      this._vipName = null;
    }
    if (this._integral) {
      this._integral.dispose();
      this._integral = null;
    }
    if (this._award) {
      this._award.dispose();
      this._award = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get id(): number {
    return this._id;
  }

}
$class(LanternRankItem, "lanternriddles.view.LanternRankItem", {
  fields(this: LanternRankItem) {
    this._id ??= 0;
    this._topThreeRank ??= null;
    this._rankNum ??= null;
    this._vipName ??= null;
    this._nickName ??= null;
    this._integral ??= null;
    this._award ??= null;
    this._info ??= null;
  },
  describe: "a:info:lanternriddles.data::LanternInfo:writeonly;a:id:int:readonly",
});
