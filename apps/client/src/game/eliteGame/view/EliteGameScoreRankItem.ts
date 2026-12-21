// Gerado de `eliteGame/view/EliteGameScoreRankItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { EliteGameScroeRankInfo } from "../info/EliteGameScroeRankInfo";

export class EliteGameScoreRankItem extends Sprite {
  declare _topThree: ScaleFrameImage;
  declare _rank: FilterFrameText;
  declare _name: FilterFrameText;
  declare _score: FilterFrameText;

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  initView(): void {
    this._topThree = ComponentFactory.Instance.creatComponentByStylename("eliteGame.scoreRankView.topThree");
    this._rank = ComponentFactory.Instance.creatComponentByStylename("eliteGame.scoreItem.rank");
    this._name = ComponentFactory.Instance.creatComponentByStylename("eliteGame.scoreItem.name");
    this._score = ComponentFactory.Instance.creatComponentByStylename("eliteGame.scoreItem.score");
    this.addChild(this._topThree);
    this.addChild(this._rank);
    this.addChild(this._name);
    this.addChild(this._score);
    this._topThree.visible = false;
  }

  set info(param1: EliteGameScroeRankInfo) {
    switch (param1.rank) {
      case 1:
        this._topThree.setFrame(1);
        this._topThree.visible = true;
        this._rank.visible = false;
        break;
      case 2:
        this._topThree.setFrame(2);
        this._topThree.visible = true;
        this._rank.visible = false;
        break;
      case 3:
        this._topThree.setFrame(3);
        this._topThree.visible = true;
        this._rank.visible = false;
        break;
      default:
        this._rank.text = param1.rank + "th";
        this._topThree.visible = false;
        this._rank.visible = true;
    }
    this._name.text = param1.nickName;
    this._score.text = param1.scroe.toString();
  }

  dispose(): void {
    if (this._rank) {
      ObjectUtils.disposeObject(this._rank);
    }
    this._rank = null;
    if (this._name) {
      ObjectUtils.disposeObject(this._name);
    }
    this._name = null;
    if (this._score) {
      ObjectUtils.disposeObject(this._score);
    }
    this._score = null;
    if (this._topThree) {
      ObjectUtils.disposeObject(this._topThree);
    }
    this._topThree = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(EliteGameScoreRankItem, "eliteGame.view.EliteGameScoreRankItem", {
  implements: [Disposeable],
  fields(this: EliteGameScoreRankItem) {
    this._topThree ??= null;
    this._rank ??= null;
    this._name ??= null;
    this._score ??= null;
  },
  describe: "a:info:eliteGame.info::EliteGameScroeRankInfo:writeonly",
});
