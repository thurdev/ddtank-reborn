// Gerado de `game/view/experience/ExpFriendItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { HeadFigure } from "../playerThumbnail/HeadFigure";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { Player } from "../../model/Player";

export class ExpFriendItem extends Sprite {
  declare _head: HeadFigure;
  declare _nameTxt: FilterFrameText;
  declare _expTxt: FilterFrameText;
  declare _exploitTxt: FilterFrameText;

  constructor(param1: Player) {
    super();
    $init(this);
    this.init(param1);
  }

  init(param1: Player): void {
    var _loc2_: number = 0;
    this._head = new HeadFigure(28, 28, param1);
    this._nameTxt = ComponentFactory.Instance.creatComponentByStylename("experience.LeftViewNameTxt");
    this._expTxt = ComponentFactory.Instance.creatComponentByStylename("experience.LeftViewScoreTxt");
    this._exploitTxt = ComponentFactory.Instance.creatComponentByStylename("experience.LeftViewScoreTxt");
    PositionUtils.setPos(this._exploitTxt, "experience.FriendItemTxtPos_3");
    PositionUtils.setPos(this._head, "experience.FriendItemHeadPos");
    this._nameTxt.text = param1.playerInfo.NickName;
    if (this._nameTxt.width > 85) {
      _loc2_ = this._nameTxt.getCharIndexAtPoint(85, 5);
      this._nameTxt.text = this._nameTxt.text.substring(0, _loc2_) + "...";
    }
    this._expTxt.text = "+" + param1.expObj.gainGP;
    if (param1.expObj.gainOffer) {
      if (param1.GainOffer < 0) {
        this._exploitTxt.text = param1.GainOffer.toString();
      }
      else {
        this._exploitTxt.text = "+" + param1.GainOffer.toString();
      }
    }
    else {
      this._exploitTxt.text = "+0";
    }
    this.addChild(this._head);
    this.addChild(this._nameTxt);
    this.addChild(this._expTxt);
    this.addChild(this._exploitTxt);
  }

  dispose(): void {
    if (this._head) {
      this._head.dispose();
      this._head = null;
    }
    if (this._nameTxt) {
      this._nameTxt.dispose();
      this._nameTxt = null;
    }
    if (this._expTxt) {
      this._expTxt.dispose();
      this._expTxt = null;
    }
    if (this._exploitTxt) {
      this._exploitTxt.dispose();
      this._exploitTxt = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ExpFriendItem, "game.view.experience.ExpFriendItem", {
  implements: [Disposeable],
  fields(this: ExpFriendItem) {
    this._head ??= null;
    this._nameTxt ??= null;
    this._expTxt ??= null;
    this._exploitTxt ??= null;
  },
});
