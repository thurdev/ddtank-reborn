// Gerado de `totem/view/TotemRightViewTxtTxtCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { TotemManager } from "../TotemManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { TotemAddInfo } from "../data/TotemAddInfo";

export class TotemRightViewTxtTxtCell extends Sprite {
  declare _leftTxt: FilterFrameText;
  declare _rightTxt: FilterFrameText;
  declare _txtArray: any[];
  declare _type: number;

  constructor() {
    super();
    $init(this);
    this._leftTxt = ComponentFactory.Instance.creatComponentByStylename("totem.rightView.txtCell.leftTxt");
    this._rightTxt = ComponentFactory.Instance.creatComponentByStylename("totem.rightView.txtCell.rightTxt");
    var _loc1_: string = LanguageMgr.GetTranslation("ddt.totem.sevenProperty");
    this._txtArray = _loc1_.split(",");
    this.addChild(this._leftTxt);
    this.addChild(this._rightTxt);
  }

  show(param1: number): void {
    param1 |= 0;
    this._leftTxt.text = this._txtArray[param1 - 1] + "：";
    this._type = param1;
    this.refresh();
  }

  refresh(): void {
    var _loc1_: TotemAddInfo = TotemManager.instance.getAddInfo(TotemManager.instance.getTotemPointLevel(PlayerManager.Instance.Self.totemId));
    switch (this._type) {
      case 1:
        this._rightTxt.text = _loc1_.Attack.toString();
        break;
      case 2:
        this._rightTxt.text = _loc1_.Defence.toString();
        break;
      case 3:
        this._rightTxt.text = _loc1_.Agility.toString();
        break;
      case 4:
        this._rightTxt.text = _loc1_.Luck.toString();
        break;
      case 5:
        this._rightTxt.text = _loc1_.Blood.toString();
        break;
      case 6:
        this._rightTxt.text = _loc1_.Damage.toString();
        break;
      case 7:
        this._rightTxt.text = _loc1_.Guard.toString();
    }
  }

  dispose(): void {
    ObjectUtils.disposeAllChildren(this);
    this._leftTxt = null;
    this._rightTxt = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(TotemRightViewTxtTxtCell, "totem.view.TotemRightViewTxtTxtCell", {
  implements: [Disposeable],
  fields(this: TotemRightViewTxtTxtCell) {
    this._leftTxt ??= null;
    this._rightTxt ??= null;
    this._txtArray ??= null;
    this._type ??= 0;
  },
});
