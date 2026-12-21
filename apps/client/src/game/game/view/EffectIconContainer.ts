// Gerado de `game/view/EffectIconContainer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { DictionaryData } from "../../road7th/data/DictionaryData";
import { DictionaryEvent } from "../../road7th/data/DictionaryEvent";
import { Event } from "@ddt/flash/events/Event";
import type { BaseMirariEffectIcon } from "./effects/BaseMirariEffectIcon";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class EffectIconContainer extends Sprite {
  declare _data: DictionaryData;
  declare _spList: any[];
  declare _list: BaseMirariEffectIcon[];

  constructor() {
    super();
    $init(this);
    this.mouseEnabled = false;
    this.mouseChildren = false;
    this.initialize();
    this.initEvent();
  }

  initialize(): void {
    if (this._spList || this._data) {
      this.release();
    }
    this._data = new DictionaryData();
    this._spList = [];
  }

  release(): void {
    this.clearIcons();
    if (this._data) {
      this.removeEvent();
      this._data.clear();
    }
    this._data = null;
  }

  clearIcons(): void {
    var _loc1_: DisplayObject = null;
    for (_loc1_ of $each(this._spList)) {
      this.removeChild(_loc1_);
    }
    this._spList = [];
  }

  drawIcons(param1: any[]): void {
    var _loc2_: number = 0;
    var _loc3_: DisplayObject = null;
    _loc2_ = 0;
    while (_loc2_ < param1.length) {
      _loc3_ = this._data.list[_loc2_];
      _loc3_.x = (_loc2_ & 3) * 21;
      _loc3_.y = (_loc2_ >> 2) * 21;
      this._spList.push(_loc3_);
      this.addChild(_loc3_);
      _loc2_++;
    }
  }

  initEvent(): void {
    this._data.addEventListener(DictionaryEvent.ADD, $m(this, "__changeEffectHandler"));
    this._data.addEventListener(DictionaryEvent.REMOVE, $m(this, "__changeEffectHandler"));
  }

  removeEvent(): void {
    if (this._data) {
      this._data.removeEventListener(DictionaryEvent.ADD, $m(this, "__changeEffectHandler"));
      this._data.removeEventListener(DictionaryEvent.REMOVE, $m(this, "__changeEffectHandler"));
    }
  }

  __changeEffectHandler(param1: DictionaryEvent): void {
    var _loc2_: Sprite = $as(param1.data, Sprite);
    this._updateList();
  }

  _updateList(): void {
    this.clearIcons();
    this.drawIcons(this._data.list);
    this.dispatchEvent(new Event(Event.CHANGE));
  }

  get width(): number {
    return this._spList.length % 5 * 21;
  }

  get height(): number {
    return (Math.floor(this._spList.length / 5) + 1) * 21;
  }

  handleEffect(param1: number, param2: DisplayObject): void {
    param1 |= 0;
    if (param2) {
      this._data.add(param1, param2);
    }
  }

  removeEffect(param1: number): void {
    param1 |= 0;
    this._data.remove(param1);
  }

  clearEffectIcon(): void {
    this.release();
  }

  dispose(): void {
    this.removeEvent();
    this.release();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  set width(value: any) { super.width = value; }
  set height(value: any) { super.height = value; }
}
$class(EffectIconContainer, "game.view.EffectIconContainer", {
  fields(this: EffectIconContainer) {
    this._data ??= null;
    this._spList ??= null;
    this._list ??= null;
    this._list = [];
  },
  describe: "a:width:Number:readonly;a:height:Number:readonly",
});
