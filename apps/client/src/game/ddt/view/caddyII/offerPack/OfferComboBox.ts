// Gerado de `ddt/view/caddyII/offerPack/OfferComboBox.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class } from "@ddt/flash/as3";
import { ComboBox } from "../../../../com/pickgliss/ui/controls/ComboBox";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { InteractiveEvent } from "../../../../com/pickgliss/events/InteractiveEvent";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { DisplayUtils } from "../../../../com/pickgliss/utils/DisplayUtils";
import { SoundManager } from "../../../manager/SoundManager";
import type { OfferItem } from "./OfferItem";
import type { ListItemEvent } from "../../../../com/pickgliss/events/ListItemEvent";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";

export class OfferComboBox extends ComboBox {
  declare _offerItemStyle: string;
  declare _offerItem: OfferItem;

  static readonly P_LISTITEM: string = "listItem";

  constructor() {
    super();
  }

  set offerItemStyle(param1: string) {
    if (this._offerItemStyle == param1) {
      return;
    }
    this._offerItemStyle = param1;
    this._offerItem = ComponentFactory.Instance.creat(this._offerItemStyle);
  }

  set offerItem(param1: OfferItem) {
    if (this._offerItem == param1) {
      return;
    }
    this._offerItem = param1;
    this.onPropertiesChanged(ComboBox.P_textField);
  }

  get offerItem(): OfferItem {
    return this._offerItem;
  }

  __onItemChanged(param1: ListItemEvent): void {
    this._currentSelectedItem = param1.cell;
    this._currentSelectedCellValue = param1.cellValue;
    this._currentSelectedIndex = param1.index;
    if (this._selctedPropName != null) {
      this._offerItem.info = param1.cell[this._selctedPropName];
    }
    this.dispatchEvent(new InteractiveEvent(InteractiveEvent.STATE_CHANGED));
  }

  addChildren(): void {
    super.addChildren();
    if (this._offerItem) {
      this.addChild(this._offerItem);
    }
  }

  dispose(): void {
    if (this._offerItem) {
      ObjectUtils.disposeObject(this._offerItem);
    }
    this._offerItem = null;
    super.dispose();
  }

  __onStageClick(param1: MouseEvent): void {
    var _loc2_: DisplayObject = $as(param1.target, DisplayObject);
    if (!DisplayUtils.isTargetOrContain(_loc2_, this) && !DisplayUtils.isTargetOrContain(_loc2_, this._listPanel)) {
      return;
    }
    if (DisplayUtils.isTargetOrContain(_loc2_, this._button) || DisplayUtils.isTargetOrContain(_loc2_, this._listPanel.list) || DisplayUtils.isTargetOrContain(_loc2_, this._offerItem)) {
      if (this._state == ComboBox.HIDE) {
        SoundManager.instance.play("008");
        this.doShow();
      }
      else {
        SoundManager.instance.play("008");
        this.doHide();
      }
    }
  }

}
$class(OfferComboBox, "ddt.view.caddyII.offerPack.OfferComboBox", {
  fields(this: OfferComboBox) {
    this._offerItemStyle ??= null;
    this._offerItem ??= null;
  },
  describe: "a:offerItemStyle:String:writeonly;a:offerItem:ddt.view.caddyII.offerPack::OfferItem:readwrite",
});
