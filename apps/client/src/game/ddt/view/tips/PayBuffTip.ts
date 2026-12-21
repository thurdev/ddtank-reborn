// Gerado de `ddt/view/tips/PayBuffTip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $m, int } from "@ddt/flash/as3";
import { BuffTip } from "./BuffTip";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { Event } from "@ddt/flash/events/Event";
import { PayBuffListItem } from "./PayBuffListItem";
import type { VBox } from "../../../com/pickgliss/ui/controls/container/VBox";
import type { BuffInfo } from "../../data/BuffInfo";

export class PayBuffTip extends BuffTip {
  declare _buffContainer: VBox;
  declare _describe: string;

  constructor() {
    super();
    this._buffContainer = ComponentFactory.Instance.creatComponentByStylename("asset.core.PayBuffTipContainer");
    this.addChild(this._buffContainer);
    this._activeSp.visible = false;
    this.addEventListener(Event.REMOVED_FROM_STAGE, $m(this, "__leaveStage"));
  }

  __leaveStage(param1: Event): void {
    this._buffContainer.disposeAllChildren();
  }

  drawNameField(): void {
    this.name_txt = ComponentFactory.Instance.creat("core.PayBuffTipNameTxt");
    this.addChild(this.name_txt);
  }

  setShow(param1: boolean, param2: boolean, param3: number, param4: number, param5: number, param6: string): void {
    param3 |= 0; param4 |= 0; param5 |= 0;
    var _loc7_: BuffInfo = null;
    this._active = param1;
    this._describe = param6;
    this._buffContainer.disposeAllChildren();
    if (this._active) {
      for (_loc7_ of $each(this._tempData.linkBuffs)) {
        if (_loc7_.valided) {
          this._buffContainer.addChild(new PayBuffListItem(_loc7_));
        }
      }
    }
    this.updateTxt();
    this.updateWH();
  }

  updateTxt(): void {
    if (this._active) {
      this.name_txt.text = this._tempData.name;
      this.setChildIndex(this.name_txt, this.numChildren - 1);
      this.describe_txt.visible = false;
      this.name_txt.visible = true;
    }
    else {
      this.describe_txt.text = this._describe;
      this.describe_txt.visible = true;
      this.name_txt.visible = false;
    }
  }

  updateWH(): void {
    if (this._active) {
      this._bg.width = this._buffContainer.x + this._buffContainer.width + this._buffContainer.x;
      this._bg.height = this._buffContainer.y + this._buffContainer.height + 16;
    }
    else {
      this._bg.width = int(this.describe_txt.x + this.describe_txt.width);
      this._bg.height = int(this.describe_txt.y + this.describe_txt.height + 10);
    }
    this._width = this._bg.width;
    this._height = this._bg.height;
    this.name_txt.x = this._width - this.name_txt.width >> 1;
  }

}
$class(PayBuffTip, "ddt.view.tips.PayBuffTip", {
  fields(this: PayBuffTip) {
    this._buffContainer ??= null;
    this._describe ??= null;
  },
});
