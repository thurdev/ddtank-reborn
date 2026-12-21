// Gerado de `ddt/view/academyCommon/recommend/RecommendMasterPlayerCellView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { RecommendPlayerCellView } from "./RecommendPlayerCellView";
import { Disposeable } from "../../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { EffectManager } from "../../../../com/pickgliss/effect/EffectManager";
import { EffectTypes } from "../../../../com/pickgliss/effect/EffectTypes";
import { PositionUtils } from "../../../utils/PositionUtils";
import { SoundManager } from "../../../manager/SoundManager";
import { AcademyManager } from "../../../manager/AcademyManager";
import { PlayerManager } from "../../../manager/PlayerManager";
import { AcademyFrameManager } from "../../../manager/AcademyFrameManager";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";

export class RecommendMasterPlayerCellView extends RecommendPlayerCellView {
  constructor() {
    super();
  }

  initRecommendBtn(): void {
    this._recommendBtn = ComponentFactory.Instance.creatComponentByStylename("academyCommon.RecommendPlayerCellView.apprentice");
    this.addChild(this._recommendBtn);
    this._btnLight = EffectManager.Instance.creatEffect(EffectTypes.ADD_MOVIE_EFFECT, this._recommendBtn, "asset.academy.BtnLight", PositionUtils.creatPoint("ddt.view.academyCommon.recommend.BtnlightPint"));
    this._btnLight.stop();
  }

  __recommendBtn(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (!AcademyManager.Instance.compareState(this._info.info, PlayerManager.Instance.Self)) {
      return;
    }
    if (AcademyManager.Instance.isFreezes(false)) {
      AcademyFrameManager.Instance.showAcademyRequestApprenticeFrame(this._info.info);
    }
  }

}
$class(RecommendMasterPlayerCellView, "ddt.view.academyCommon.recommend.RecommendMasterPlayerCellView", {
  implements: [Disposeable],
});
