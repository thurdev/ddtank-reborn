// Gerado de `game/view/experience/ExpAttatchExpItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { ExpFightExpItem } from "./ExpFightExpItem";
import { ExpTypeTxt } from "./ExpTypeTxt";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ExpCountingTxt } from "./ExpCountingTxt";
import { Event } from "@ddt/flash/events/Event";

export class ExpAttatchExpItem extends ExpFightExpItem {
  constructor(param1: any[]) {
    super(param1);
  }

  init(): void {
    this._itemType = ExpTypeTxt.ATTATCH_EXP;
    PositionUtils.setPos(this, "experience.AttatchExpItemPos");
    this._bg = ComponentFactory.Instance.creatBitmap("asset.experience.attachExpItemBg");
    this._titleBitmap = ComponentFactory.Instance.creatBitmap("asset.experience.attachExpItemTitle");
    this.addChild(this._bg);
    this.addChild(this._titleBitmap);
  }

  createNumTxt(): void {
    this._numTxt = new ExpCountingTxt("experience.expCountTxt1", "experience.expTxtFilter_1,experience.expTxtFilter_2");
    this._numTxt.addEventListener(Event.CHANGE, $m(this, "__onTextChange"));
    this.addChild(this._numTxt);
  }

}
$class(ExpAttatchExpItem, "game.view.experience.ExpAttatchExpItem");
