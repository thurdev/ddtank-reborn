// Gerado de `quest/QuestConditionView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { QuestCondition } from "../ddt/data/quest/QuestCondition";
import type { FilterFrameText } from "../com/pickgliss/ui/text/FilterFrameText";

export class QuestConditionView extends Sprite {
  declare _bg: Bitmap;
  declare _cond: QuestCondition;
  declare conditionText: FilterFrameText;
  declare statusText: FilterFrameText;

  constructor(param1: QuestCondition) {
    super();
    $init(this);
    this._bg = ComponentFactory.Instance.creat("asset.core.quest.QuestConditionBGHighlight");
    this.addChild(this._bg);
    this.conditionText = ComponentFactory.Instance.creat("core.quest.QuestConditionText");
    this.addChild(this.conditionText);
    this.statusText = ComponentFactory.Instance.creat("core.quest.QuestConditionStatus");
    this.addChild(this.statusText);
    this._cond = param1;
    this.text = this._cond.description;
  }

  set status(param1: string) {
    this.statusText.text = param1;
  }

  set text(param1: string) {
    this.conditionText.text = param1;
    if (this.conditionText.numLines > 1) {
      this.conditionText.y -= 3;
    }
    this.statusText.x = this.conditionText.x + this.conditionText.width - 15;
  }

  set isComplete(param1: boolean) {
    if (param1 == true) {}
  }

  dispose(): void {
    this._cond = null;
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this.conditionText) {
      ObjectUtils.disposeObject(this.conditionText);
    }
    this.conditionText = null;
    if (this.statusText) {
      ObjectUtils.disposeObject(this.statusText);
    }
    this.statusText = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(QuestConditionView, "quest.QuestConditionView", {
  implements: [Disposeable],
  fields(this: QuestConditionView) {
    this._bg ??= null;
    this._cond ??= null;
    this.conditionText ??= null;
    this.statusText ??= null;
  },
  describe: "a:status:String:writeonly;a:text:String:writeonly;a:isComplete:Boolean:writeonly",
});
