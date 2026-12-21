// Gerado de `calendar/view/ActivityContentHolder.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { IntPoint } from "../../com/pickgliss/geom/IntPoint";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { TextArea } from "../../com/pickgliss/ui/text/TextArea";
import type { ActiveEventsInfo } from "../../activeEvents/data/ActiveEventsInfo";

export class ActivityContentHolder extends Sprite {
  declare _back: DisplayObject;
  declare _contentArea: TextArea;

  constructor() {
    super();
    $init(this);
    this.configUI();
  }

  configUI(): void {
    this._back = ComponentFactory.Instance.creatComponentByStylename("Calendar.Activity.ContentBack");
    this.addChild(this._back);
    this._contentArea = ComponentFactory.Instance.creatComponentByStylename("Calendar.Activity.ContentArea");
    this.addChild(this._contentArea);
  }

  get height(): number {
    return this._back.height;
  }

  setContent(param1: ActiveEventsInfo): void {
    this._contentArea.text = param1.Content;
    this._contentArea.viewPort.viewPosition = new IntPoint(0, 0);
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._back);
    this._back = null;
    ObjectUtils.disposeObject(this._contentArea);
    this._contentArea = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  set height(value: any) { super.height = value; }
}
$class(ActivityContentHolder, "calendar.view.ActivityContentHolder", {
  implements: [Disposeable],
  fields(this: ActivityContentHolder) {
    this._back ??= null;
    this._contentArea ??= null;
  },
  describe: "a:height:Number:readonly",
});
