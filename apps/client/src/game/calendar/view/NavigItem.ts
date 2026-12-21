// Gerado de `calendar/view/NavigItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { DisplayUtils } from "../../com/pickgliss/utils/DisplayUtils";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";

export class NavigItem extends Sprite {
  declare _back: DisplayObject;
  declare _textField: FilterFrameText;
  declare _count: number;
  declare _selected: boolean;
  declare _received: boolean;

  constructor(param1: number) {
    param1 |= 0;
    super();
    $init(this);
    this._count = param1;
    this.mouseChildren = false;
    this.buttonMode = true;
    this.configUI();
  }

  configUI(): void {
    this._back = ComponentFactory.Instance.creatComponentByStylename("Calendar.NavigBack");
    DisplayUtils.setFrame(this._back, 1);
    this.addChildAt(this._back, 0);
    this._textField = ComponentFactory.Instance.creatComponentByStylename("Calendar.AwardCountField");
    this._textField.text = this._count.toString() + LanguageMgr.GetTranslation("tank.calendar.award.NagivCount");
    this.addChild(this._textField);
  }

  get selected(): boolean {
    return this._selected;
  }

  set selected(param1: boolean) {
    if (this._selected == param1) {
      return;
    }
    this._selected = param1;
    if (this._selected) {
      DisplayUtils.setFrame(this._back, 2);
    }
    else if (!this._received) {
      DisplayUtils.setFrame(this._back, 1);
    }
  }

  get received(): boolean {
    return this._received;
  }

  set received(param1: boolean) {
    if (this._received == param1) {
      return;
    }
    this._received = param1;
    this.mouseEnabled = !this._received;
    if (this._received) {
      DisplayUtils.setFrame(this._back, 3);
      this._textField.setFrame(2);
    }
    else {
      this._textField.setFrame(1);
      if (this._selected) {
        DisplayUtils.setFrame(this._back, 2);
      }
      else {
        DisplayUtils.setFrame(this._back, 1);
      }
    }
  }

  get count(): number {
    return this._count;
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._back);
    this._back = null;
    ObjectUtils.disposeObject(this._textField);
    this._textField = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(NavigItem, "calendar.view.NavigItem", {
  implements: [Disposeable],
  fields(this: NavigItem) {
    this._back ??= null;
    this._textField ??= null;
    this._count ??= 0;
    this._selected = false;
    this._received = false;
  },
  describe: "a:selected:Boolean:readwrite;a:received:Boolean:readwrite;a:count:int:readonly",
});
