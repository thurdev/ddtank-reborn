// Gerado de `room/view/chooseMap/DungeonMapItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseMapItem } from "./BaseMapItem";
import { Timer } from "@ddt/flash/utils/Timer";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class DungeonMapItem extends BaseMapItem {
  declare _timer: Timer;
  declare _gainReduce: Bitmap;

  static readonly SHINE_DELAY: number = 200;

  constructor() {
    super();
    this._timer = new Timer(DungeonMapItem.SHINE_DELAY);
    this._timer.addEventListener(TimerEvent.TIMER, $m(this, "__onTimer"));
  }

  initView(): void {
    super.initView();
    this._gainReduce = ComponentFactory.Instance.creatBitmap("asset.room.view.item.gainReduce");
    this._gainReduce.visible = false;
    this.addChild(this._gainReduce);
  }

  shine(): void {
    this._timer.start();
  }

  stopShine(): void {
    this._timer.stop();
    this._timer.reset();
    this._selectedBg.visible = this._selected;
  }

  __onTimer(param1: TimerEvent): void {
    this._selectedBg.visible = this._timer.currentCount % 2 == 1;
  }

  set mapId(param1: number) {
    param1 |= 0;
    this._mapId = param1;
    this.updateMapIcon();
    this.buttonMode = this.mapId == -1 ? Boolean(Boolean(false)) : Boolean(Boolean(true));
  }

  updateMapIcon(): void {
    var _loc1_: any = PlayerManager.Instance.Self.dungeonFlag;
    if (_loc1_ && _loc1_[this._mapId] == 0) {
      this._gainReduce.visible = true;
    }
    else {
      this._gainReduce.visible = false;
    }
    if (this._mapId == -1) {
      ObjectUtils.disposeAllChildren(this._mapIconContaioner);
      return;
    }
    super.updateMapIcon();
  }

  dispose(): void {
    this.stopShine();
    super.dispose();
  }

  get mapId(): any { return super.mapId; }
}
$class(DungeonMapItem, "room.view.chooseMap.DungeonMapItem", {
  fields(this: DungeonMapItem) {
    this._timer ??= null;
    this._gainReduce ??= null;
  },
  describe: "a:mapId:int:writeonly",
});
