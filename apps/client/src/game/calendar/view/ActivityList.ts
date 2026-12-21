// Gerado de `calendar/view/ActivityList.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { ScrollPanel } from "../../com/pickgliss/ui/controls/ScrollPanel";
import type { CalendarModel } from "../CalendarModel";
import type { ActivityMenu } from "./ActivityMenu";

export class ActivityList extends Sprite {
  declare _back: DisplayObject;
  declare _list: ScrollPanel;
  declare _model: CalendarModel;
  declare _activityMenu: ActivityMenu;

  constructor(param1: CalendarModel) {
    super();
    $init(this);
    this._model = param1;
    this.configUI();
  }

  configUI(): void {
    this._back = ComponentFactory.Instance.creatComponentByStylename("Calendar.ActivityListBack");
    this.addChild(this._back);
    this._list = ComponentFactory.Instance.creatComponentByStylename("Calendar.ActivityList");
    this.addChild(this._list);
    this._activityMenu = ComponentFactory.Instance.creatCustomObject("ActivityMenu", [this._model]);
    this._list.setView(this._activityMenu);
  }

  setActivityDate(param1: Date): void {
    this._activityMenu.setActivityDate(param1);
    this._list.invalidateViewport();
  }

  showByQQ(param1: number): void {
    param1 |= 0;
    this._activityMenu.showByQQ(param1);
  }

  setBackHeight(param1: number): void {
    param1 |= 0;
    this._back.height = param1;
    this._list.height = param1 - 18;
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._back);
    this._back = null;
    ObjectUtils.disposeObject(this._list);
    this._list = null;
    ObjectUtils.disposeObject(this._activityMenu);
    this._activityMenu = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ActivityList, "calendar.view.ActivityList", {
  implements: [Disposeable],
  fields(this: ActivityList) {
    this._back ??= null;
    this._list ??= null;
    this._model ??= null;
    this._activityMenu ??= null;
  },
});
