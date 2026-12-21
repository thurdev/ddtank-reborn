// Gerado de `luckStar/view/LuckStarNewAwardItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class LuckStarNewAwardItem extends Sprite {
  declare nameText: FilterFrameText;
  declare awardText: FilterFrameText;
  declare _bg: Bitmap;

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    this.nameText = ComponentFactory.Instance.creat("luckyStar.rankItem.newRankNmaeText");
    this.awardText = ComponentFactory.Instance.creat("luckyStar.rankItem.newRankAwardText");
    this._bg = ComponentFactory.Instance.creat("luckyStar.view.line");
    this.addChild(this._bg);
    this.addChild(this.nameText);
    this.addChild(this.awardText);
  }

  setText(param1: string, param2: number, param3: number): void {
    param2 |= 0; param3 |= 0;
    var _loc4_: string = null;
    if (ItemManager.Instance.getTemplateById(param2)) {
      this.nameText.text = param1;
      _loc4_ = ItemManager.Instance.getTemplateById(param2).Name + " x " + param3.toString();
      if (ItemManager.Instance.getTemplateById(param2).Quality >= 5) {
        _loc4_ = _loc4_.replace(_loc4_, "<font color=\'#ff0000\'>" + _loc4_ + "</font>");
      }
      this.awardText.htmlText = _loc4_;
    }
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._bg);
    this._bg = null;
    ObjectUtils.disposeObject(this.nameText);
    this.nameText = null;
    ObjectUtils.disposeObject(this.awardText);
    this.awardText = null;
  }

}
$class(LuckStarNewAwardItem, "luckStar.view.LuckStarNewAwardItem", {
  implements: [Disposeable],
  fields(this: LuckStarNewAwardItem) {
    this.nameText ??= null;
    this.awardText ??= null;
    this._bg ??= null;
  },
});
