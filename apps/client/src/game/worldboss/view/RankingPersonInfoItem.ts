// Gerado de `worldboss/view/RankingPersonInfoItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { RankingPersonInfo } from "../player/RankingPersonInfo";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { MutipleImage } from "../../com/pickgliss/ui/image/MutipleImage";

export class RankingPersonInfoItem extends Sprite {
  declare _txtName: FilterFrameText;
  declare _txtDamage: FilterFrameText;
  declare _ranking: FilterFrameText;
  declare _num: number;
  declare _personInfo: RankingPersonInfo;
  declare _bg: ScaleFrameImage;
  declare _bgLine: MutipleImage;
  declare _longBg: boolean;

  constructor(param1: number, param2: RankingPersonInfo, param3: boolean = false) {
    param1 |= 0;
    super();
    $init(this);
    this._num = param1;
    this._personInfo = param2;
    this._longBg = param3;
    this._init();
  }

  _init(): void {
    if (this._longBg) {
      this._bg = ComponentFactory.Instance.creatComponentByStylename("worldBossAward.rankingItemBg");
    }
    else {
      this._bg = ComponentFactory.Instance.creatComponentByStylename("worldboss.RankingItem.bg");
    }
    this.addChild(this._bg);
    if (this._num % 2 == 0) {
      this._bg.setFrame(1);
    }
    else {
      this._bg.setFrame(2);
    }
    this._bgLine = ComponentFactory.Instance.creatComponentByStylename("worldboss.ranking.ViewItemSeperators");
    this.addChild(this._bgLine);
    this._txtName = ComponentFactory.Instance.creat("worldBoss.ranking.name");
    this.addChild(this._txtName);
    this._txtDamage = ComponentFactory.Instance.creat("worldBoss.ranking.damage");
    this.addChild(this._txtDamage);
    this._ranking = ComponentFactory.Instance.creat("worldBoss.ranking.num");
    this.addChild(this._ranking);
    this.setValue();
  }

  setValue(): void {
    this._txtName.text = this._personInfo.name;
    this._txtDamage.text = this._personInfo.damage.toString();
    this._ranking.text = this._num.toString();
  }

  dispose(): void {
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
    this._bg = null;
    this._bgLine = null;
    this._txtName = null;
    this._txtDamage = null;
    this._ranking = null;
  }

}
$class(RankingPersonInfoItem, "worldboss.view.RankingPersonInfoItem", {
  implements: [Disposeable],
  fields(this: RankingPersonInfoItem) {
    this._txtName ??= null;
    this._txtDamage ??= null;
    this._ranking ??= null;
    this._num ??= 0;
    this._personInfo ??= null;
    this._bg ??= null;
    this._bgLine ??= null;
    this._longBg ??= false;
  },
});
