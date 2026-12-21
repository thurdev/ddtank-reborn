// Gerado de `guildMemberWeek/items/AddRankingRecordItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";

export class AddRankingRecordItem extends Sprite {
  declare _bg: ScaleFrameImage;
  declare _countTxt: FilterFrameText;

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creat("asset.guildmemberweek.MainrightRecordBG.png");
    this._countTxt = ComponentFactory.Instance.creatComponentByStylename("guildmemberweek.MainFrame.Right.AddRankingRecordItem.countTxt");
    this.addChild(this._bg);
    this.addChild(this._countTxt);
  }

  initText(param1: string): void {
    this._countTxt.text = param1;
  }

  dispose(): void {
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
      this._bg = null;
    }
    ObjectUtils.disposeObject(this._countTxt);
    this._countTxt = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(AddRankingRecordItem, "guildMemberWeek.items.AddRankingRecordItem", {
  implements: [Disposeable],
  fields(this: AddRankingRecordItem) {
    this._bg ??= null;
    this._countTxt ??= null;
  },
});
