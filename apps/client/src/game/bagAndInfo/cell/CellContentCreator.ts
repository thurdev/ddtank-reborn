// Gerado de `bagAndInfo/cell/CellContentCreator.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $is, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { Timer } from "@ddt/flash/utils/Timer";
import { LayerFactory } from "../../ddt/view/character/LayerFactory";
import { EquipType } from "../../ddt/data/EquipType";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { BaseLayer } from "../../ddt/view/character/BaseLayer";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { PropItemView } from "../../ddt/view/PropItemView";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { ILayerFactory } from "../../ddt/view/character/ILayerFactory";
import type { ILayer } from "../../ddt/view/character/ILayer";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";

export class CellContentCreator extends Sprite {
  declare _factory: ILayerFactory;
  declare _loader: ILayer;
  declare _callBack: Function;
  declare _timer: Timer;
  declare _info: ItemTemplateInfo;
  declare _w: number;
  declare _h: number;

  constructor() {
    super();
    $init(this);
    this._factory = LayerFactory.instance;
  }

  set info(param1: ItemTemplateInfo) {
    this._info = param1;
  }

  loadSync(param1: Function): void {
    var _loc2_: string = null;
    this._callBack = param1;
    if (this._info.CategoryID == EquipType.FRIGHTPROP) {
      this._timer = new Timer(50, 1);
      this._timer.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__timerComplete"));
      this._timer.start();
    }
    else {
      if ($is(this._info, InventoryItemInfo)) {
        _loc2_ = EquipType.isEditable(this._info) && (this._info as InventoryItemInfo).Color != null ? (this._info as InventoryItemInfo).Color : "";
        this._loader = this._factory.createLayer(this._info, this._info.NeedSex == 1, _loc2_, BaseLayer.ICON);
      }
      else {
        this._loader = this._factory.createLayer(this._info, this._info.NeedSex == 1, "", BaseLayer.ICON);
      }
      this._loader.load($m(this, "loadComplete"));
    }
  }

  clearLoader(): void {
    if (this._loader != null) {
      this._loader.dispose();
      this._loader = null;
    }
  }

  __timerComplete(param1: TimerEvent): void {
    if (this._timer) {
      this._timer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__timerComplete"));
      this._timer.stop();
    }
    this.addChild($as(PropItemView.createView(this._info.Pic), Bitmap));
    this._callBack();
  }

  loadComplete(param1: ILayer): void {
    this.addChild(param1.getContent());
    this._callBack();
  }

  setColor(param1: any): boolean {
    if (this._loader != null) {
      return this._loader.setColor(param1);
    }
    return false;
  }

  get editLayer(): number {
    if (this._loader == null) {
      return 1;
    }
    return this._loader.currentEdit;
  }

  set width(param1: number) {
    param1 = +param1;
    super.width = param1;
    this._w = param1;
  }

  set height(param1: number) {
    param1 = +param1;
    super.height = param1;
    this._h = param1;
  }

  dispose(): void {
    this._factory = null;
    if (this._loader != null) {
      this._loader.dispose();
    }
    this._loader = null;
    if (this._timer != null) {
      this._timer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__timerComplete"));
      this._timer.stop();
      this._timer = null;
    }
    this._callBack = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get width(): any { return super.width; }
  get height(): any { return super.height; }
}
$class(CellContentCreator, "bagAndInfo.cell.CellContentCreator", {
  implements: [Disposeable],
  fields(this: CellContentCreator) {
    this._factory ??= null;
    this._loader ??= null;
    this._callBack ??= null;
    this._timer ??= null;
    this._info ??= null;
    this._w ??= NaN;
    this._h ??= NaN;
  },
  describe: "a:info:ddt.data.goods::ItemTemplateInfo:writeonly;a:editLayer:int:readonly;a:width:Number:writeonly;a:height:Number:writeonly",
});
