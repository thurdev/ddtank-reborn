// Gerado de `worldboss/view/WorldBossRankingView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each } from "@ddt/flash/as3";
import { Component } from "../../com/pickgliss/ui/core/Component";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { RankingPersonInfoItem } from "./RankingPersonInfoItem";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { VBox } from "../../com/pickgliss/ui/controls/container/VBox";
import type { RankingPersonInfo } from "../player/RankingPersonInfo";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";

export class WorldBossRankingView extends Component {
  declare _titleBg: Bitmap;
  declare _container: VBox;

  constructor() {
    super();
    this.initView();
  }

  initView(): void {
    this._container = ComponentFactory.Instance.creatComponentByStylename("worldBossAward.rankingView.vbox");
    this.addChild(this._container);
  }

  set rankingInfos(param1: RankingPersonInfo[]) {
    var _loc3_: RankingPersonInfo = null;
    var _loc4_: RankingPersonInfoItem = null;
    var _loc5_: Rectangle = null;
    if (param1 == null) {
      return;
    }
    var _loc2_: number = 1;
    for (_loc3_ of $each(param1)) {
      _loc4_ = new RankingPersonInfoItem(_loc2_++, _loc3_, true);
      _loc5_ = ComponentFactory.Instance.creatCustomObject("worldbossAward.rankingItemSize");
      this._container.addChild(_loc4_);
    }
  }

  dispose(): void {
    super.dispose();
    ObjectUtils.disposeObject(this._container);
    this._container = null;
  }

}
$class(WorldBossRankingView, "worldboss.view.WorldBossRankingView", {
  fields(this: WorldBossRankingView) {
    this._titleBg ??= null;
    this._container ??= null;
  },
  describe: "a:rankingInfos:__AS3__.vec::Vector.<worldboss.player::RankingPersonInfo>:writeonly",
});
