// Gerado de `consortion/view/selfConsortia/WeekOfferListItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { IListCell } from "../../../com/pickgliss/ui/controls/cell/IListCell";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { ConsortiaPlayerInfo } from "../../../ddt/data/player/ConsortiaPlayerInfo";
import type { List } from "../../../com/pickgliss/ui/controls/list/List";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class WeekOfferListItem extends Sprite {
  declare _bg: Bitmap;
  declare _rank: FilterFrameText;
  declare _name: FilterFrameText;
  declare _contribute: FilterFrameText;
  declare _playerInfo: ConsortiaPlayerInfo;

  constructor() {
    super();
    $init(this);
    this._bg = ComponentFactory.Instance.creatBitmap("asset.placardAndEvent.weekOfferItemBG");
    this._rank = ComponentFactory.Instance.creatComponentByStylename("eventItem.rank");
    this._name = ComponentFactory.Instance.creatComponentByStylename("eventItem.name");
    this._contribute = ComponentFactory.Instance.creatComponentByStylename("eventItem.contribute");
    this.addChild(this._bg);
    this.addChild(this._rank);
    this.addChild(this._name);
    this.addChild(this._contribute);
  }

  setListCellStatus(param1: List, param2: boolean, param3: number): void {
    param3 |= 0;
    var _loc4_: number = param3 + 1;
    if (_loc4_ == 1) {
      this._rank.text = _loc4_ + "st";
    }
    else if (_loc4_ == 2) {
      this._rank.text = _loc4_ + "nd";
    }
    else if (_loc4_ == 3) {
      this._rank.text = _loc4_ + "rd";
    }
    else {
      this._rank.text = _loc4_ + "th";
    }
  }

  getCellValue(): any {
    return this._playerInfo;
  }

  setCellValue(param1: any): void {
    this._playerInfo = param1;
    this._name.text = this._playerInfo.NickName;
    this._contribute.text = this._playerInfo.LastWeekRichesOffer.toString();
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  dispose(): void {
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._rank) {
      ObjectUtils.disposeObject(this._rank);
    }
    this._rank = null;
    if (this._name) {
      ObjectUtils.disposeObject(this._name);
    }
    this._name = null;
    if (this._contribute) {
      ObjectUtils.disposeObject(this._contribute);
    }
    this._contribute = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(WeekOfferListItem, "consortion.view.selfConsortia.WeekOfferListItem", {
  implements: [IListCell, Disposeable],
  fields(this: WeekOfferListItem) {
    this._bg ??= null;
    this._rank ??= null;
    this._name ??= null;
    this._contribute ??= null;
    this._playerInfo ??= null;
  },
});
