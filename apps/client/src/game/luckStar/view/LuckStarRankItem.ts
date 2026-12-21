// Gerado de `luckStar/view/LuckStarRankItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { GradientText } from "../../com/pickgliss/ui/text/GradientText";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { LuckStarPlayerInfo } from "../model/LuckStarPlayerInfo";

export class LuckStarRankItem extends Sprite {
  declare _vipName: GradientText;
  declare _rankName: FilterFrameText;
  declare _rankText: FilterFrameText;
  declare _rankScore: FilterFrameText;
  declare _rankIcon: ScaleFrameImage;
  declare _info: LuckStarPlayerInfo;

  constructor() {
    super();
    $init(this);
    this._rankIcon = ComponentFactory.Instance.creat("luckyStar.rankItem.topThreeRink");
    this._rankText = ComponentFactory.Instance.creat("luckyStar.rankItem.rankText");
    this._rankScore = ComponentFactory.Instance.creat("luckyStar.rankItem.rankScore");
    this._vipName = ComponentFactory.Instance.creat("luckyStar.rankItem.gradueteNumText");
    this._rankName = ComponentFactory.Instance.creat("luckyStar.rankItem.rankNmaeText");
    this.addChild(this._rankIcon);
    this.addChild(this._rankText);
    this.addChild(this._rankScore);
    this.addChild(this._vipName);
    this.addChild(this._rankName);
    this.resetItem();
  }

  set info(param1: LuckStarPlayerInfo) {
    this._info = param1;
    this.updateView();
  }

  updateView(): void {
    this.updateRank();
    this.updateName();
    this.updateScore();
  }

  resetItem(): void {
    this._rankIcon.visible = false;
    this._rankText.visible = false;
    this._rankName.visible = false;
    this._vipName.visible = false;
    this._rankScore.text = "";
  }

  updateRank(): void {
    this._rankIcon.visible = false;
    this._rankText.visible = false;
    if (this._info.rank < 4) {
      this._rankIcon.visible = true;
      this._rankIcon.setFrame(this._info.rank);
      return;
    }
    this._rankText.visible = true;
    this._rankText.text = this._info.rank + "th";
  }

  updateName(): void {
    var _loc1_: number = 133;
    var _loc2_: number = 60;
    this._rankName.visible = false;
    this._vipName.visible = false;
    if (this._info.isVip) {
      this._vipName.visible = true;
      this._vipName.text = this._info.name;
      if (this._vipName.width < _loc1_) {
        this._vipName.x = _loc2_ + (_loc1_ - this._vipName.width) / 2;
      }
      else if (this._vipName.width > _loc1_) {
        this._vipName.width = _loc1_;
        this._vipName.x = _loc2_;
      }
      return;
    }
    this._rankName.visible = true;
    this._rankName.text = this._info.name;
  }

  updateScore(): void {
    this._rankScore.text = this._info.starNum.toString();
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._rankIcon);
    this._rankIcon = null;
    ObjectUtils.disposeObject(this._rankText);
    this._rankText = null;
    ObjectUtils.disposeObject(this._vipName);
    this._vipName = null;
    ObjectUtils.disposeObject(this._rankScore);
    this._rankScore = null;
    ObjectUtils.disposeObject(this._rankName);
    this._rankName = null;
    this._info = null;
  }

}
$class(LuckStarRankItem, "luckStar.view.LuckStarRankItem", {
  implements: [Disposeable],
  fields(this: LuckStarRankItem) {
    this._vipName ??= null;
    this._rankName ??= null;
    this._rankText ??= null;
    this._rankScore ??= null;
    this._rankIcon ??= null;
    this._info ??= null;
  },
  describe: "a:info:luckStar.model::LuckStarPlayerInfo:writeonly",
});
