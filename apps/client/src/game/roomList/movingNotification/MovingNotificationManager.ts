// Gerado de `roomList/movingNotification/MovingNotificationManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { MovingNotificationView } from "./MovingNotificationView";
import type { MovingNotificationAnalyzer } from "../../ddt/data/analyze/MovingNotificationAnalyzer";
import type { DisplayObjectContainer } from "@ddt/flash/display/DisplayObjectContainer";

export class MovingNotificationManager {
  declare _list: any[];
  declare _view: MovingNotificationView;

  static _instance: MovingNotificationManager = null;

  constructor() {
    $init(this);
    this._list = [];
  }

  static get Instance(): MovingNotificationManager {
    if (!MovingNotificationManager._instance) {
      MovingNotificationManager._instance = new MovingNotificationManager();
    }
    return MovingNotificationManager._instance;
  }

  setup(param1: MovingNotificationAnalyzer): void {
    this._list = param1.list;
  }

  showIn(param1: DisplayObjectContainer): void {
    if (!this._view) {
      this._view = new MovingNotificationView();
    }
    this._view.list = this._list;
    param1.addChild(this._view);
  }

  get view(): MovingNotificationView {
    return this._view;
  }

  hide(): void {
    if (this._view) {
      this._view.dispose();
    }
    this._view = null;
  }

}
$class(MovingNotificationManager, "roomList.movingNotification.MovingNotificationManager", {
  fields(this: MovingNotificationManager) {
    this._list ??= null;
    this._view ??= null;
  },
  describe: "a:view:roomList.movingNotification::MovingNotificationView:readonly",
});
