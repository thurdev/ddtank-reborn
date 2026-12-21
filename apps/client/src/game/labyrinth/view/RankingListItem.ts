// Gerado de `labyrinth/view/RankingListItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { IListCell } from "../../com/pickgliss/ui/controls/cell/IListCell";
import { RankingInfo } from "../data/RankingInfo";
import { UICreatShortcut } from "../../com/pickgliss/ui/UICreatShortcut";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { List } from "../../com/pickgliss/ui/controls/list/List";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class RankingListItem extends Sprite {
  declare _itemBG: ScaleFrameImage;
  declare _ranking: FilterFrameText;
  declare _name: FilterFrameText;
  declare _number: FilterFrameText;
  declare _info: RankingInfo;

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    this._itemBG = UICreatShortcut.creatAndAdd("labyrinth.RankingListItem.itemBG", this);
    this._ranking = UICreatShortcut.creatTextAndAdd("ddt.labyrinth.RankingListItem.text1", "1", this);
    this._name = UICreatShortcut.creatTextAndAdd("ddt.labyrinth.RankingListItem.text2", "大胖子", this);
    this._number = UICreatShortcut.creatTextAndAdd("ddt.labyrinth.RankingListItem.text3", "23232", this);
  }

  setListCellStatus(param1: List, param2: boolean, param3: number): void {
    param3 |= 0;
    if (param3 % 2 != 0) {
      this._itemBG.setFrame(2);
    }
    else {
      this._itemBG.setFrame(1);
    }
  }

  getCellValue(): any {
    return this._info;
  }

  setCellValue(param1: any): void {
    this._info = $as(param1, RankingInfo);
    this._ranking.text = this._info.PlayerRank.toString();
    this._name.text = this._info.PlayerName.toString();
    this._number.text = this._info.FamLevel.toString();
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._itemBG);
    this._itemBG = null;
    ObjectUtils.disposeObject(this._ranking);
    this._ranking = null;
    ObjectUtils.disposeObject(this._name);
    this._name = null;
    ObjectUtils.disposeObject(this._number);
    this._number = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(RankingListItem, "labyrinth.view.RankingListItem", {
  implements: [Disposeable, IListCell],
  fields(this: RankingListItem) {
    this._itemBG ??= null;
    this._ranking ??= null;
    this._name ??= null;
    this._number ??= null;
    this._info ??= null;
  },
});
