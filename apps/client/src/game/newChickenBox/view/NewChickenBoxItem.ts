// Gerado de `newChickenBox/view/NewChickenBoxItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ClassUtils } from "../../com/pickgliss/utils/ClassUtils";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import type { NewChickenBoxCell } from "./NewChickenBoxCell";
import type { NewChickenBoxGoodsTempInfo } from "../data/NewChickenBoxGoodsTempInfo";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { Event } from "@ddt/flash/events/Event";

export class NewChickenBoxItem extends Sprite {
  declare _bg: MovieClip;
  declare _cell: NewChickenBoxCell;
  declare _position: number;
  declare info: NewChickenBoxGoodsTempInfo;
  declare _filterString: string;
  declare _frameFilter: any[];
  declare _currentFrameIndex: number;
  declare _tbxCount: FilterFrameText;

  constructor(param1: NewChickenBoxCell, param2: MovieClip) {
    super();
    $init(this);
    this._cell = param1;
    this._bg = param2;
    this._bg.addEventListener("showItem", $m(this, "showItem"));
    this._bg.addEventListener("hideItem", $m(this, "hideItem"));
    this._bg.addEventListener("alphaItem", $m(this, "alphaItem"));
    this.addChild(this._bg);
    this.addChild(this._cell);
    this._tbxCount = ComponentFactory.Instance.creatComponentByStylename("newChickenBox.CountText");
    this._tbxCount.mouseEnabled = false;
    this.addChild(this._tbxCount);
    this.updateCount();
    this.buttonMode = true;
    this.filterString = "null,lightFilter,null,grayFilter";
    this.addEvent();
  }

  countTextShowIf(): void {
    if (this.info.IsSelected) {
      this._tbxCount.visible = true;
    }
    else if (this.info.IsSeeded) {
      this._tbxCount.visible = true;
      this._tbxCount.alpha = 0.5;
    }
    else {
      this._tbxCount.visible = false;
    }
  }

  updateCount(): void {
    if (this._tbxCount) {
      if (this.info && this.info.Count > 1) {
        this._tbxCount.text = String(this.info.Count);
        this._tbxCount.visible = true;
        this.addChild(this._tbxCount);
      }
      else {
        this._tbxCount.visible = false;
      }
    }
  }

  setBg(param1: number): void {
    param1 |= 0;
    if (param1 == 0) {
      this.bg = $as(ClassUtils.CreatInstance("asset.newChickenBox.chickenStand"), MovieClip);
      this.cell.visible = true;
    }
    else if (param1 == 1) {
      this.bg = $as(ClassUtils.CreatInstance("asset.newChickenBox.chickenMove"), MovieClip);
      this.cell.visible = true;
    }
    else if (param1 == 2) {
      this.bg = $as(ClassUtils.CreatInstance("asset.newChickenBox.chickenOver"), MovieClip);
      this.cell.visible = true;
    }
    else if (param1 == 3) {
      this.bg = $as(ClassUtils.CreatInstance("asset.newChickenBox.chickenBack"), MovieClip);
      this.cell.visible = false;
    }
    this.setChildIndex(this.cell, 0);
  }

  dispose(): void {
    this.removeEvent();
    if (this._bg) {
      this._bg.removeEventListener("showItem", $m(this, "showItem"));
      this._bg.removeEventListener("hideItem", $m(this, "hideItem"));
      this._bg.removeEventListener("alphaItem", $m(this, "alphaItem"));
      this._bg = null;
    }
    if (this._cell) {
      ObjectUtils.disposeObject(this._cell);
    }
    this._cell = null;
    if (this._tbxCount) {
      ObjectUtils.disposeObject(this._tbxCount);
    }
    this._tbxCount = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  set filterString(param1: string) {
    if (this._filterString == param1) {
      return;
    }
    this._filterString = param1;
    this._frameFilter = ComponentFactory.Instance.creatFrameFilters(this._filterString);
  }

  get frameFilter(): any[] {
    return this._frameFilter;
  }

  set frameFilter(param1: any[]) {
    this._frameFilter = param1;
  }

  alphaItem(param1: Event): void {
    this._cell.visible = true;
    this._cell.alpha = 0.5;
    this.updateCount();
    if (this._tbxCount) {
      this._tbxCount.alpha = 0.5;
    }
  }

  showItem(param1: Event): void {
    this._cell.visible = true;
    this.updateCount();
  }

  hideItem(param1: Event): void {
    this._cell.visible = false;
    if (this._tbxCount) {
      this._tbxCount.visible = false;
    }
  }

  get cell(): NewChickenBoxCell {
    return this._cell;
  }

  set cell(param1: NewChickenBoxCell) {
    if (this._cell != null && this._cell.parent != null) {
      this._cell.parent.removeChild(this._cell);
    }
    this._cell = param1;
    this.addChild(this._cell);
  }

  get bg(): MovieClip {
    return this._bg;
  }

  set bg(param1: MovieClip) {
    if (this._bg != null && this._bg.parent != null) {
      this._bg.removeEventListener("showItem", $m(this, "showItem"));
      this._bg.removeEventListener("hideItem", $m(this, "hideItem"));
      this._bg.removeEventListener("alphaItem", $m(this, "alphaItem"));
      this._bg.parent.removeChild(this._bg);
      this._bg = null;
    }
    this._bg = param1;
    this._bg.addEventListener("showItem", $m(this, "showItem"));
    this._bg.addEventListener("hideItem", $m(this, "hideItem"));
    this._bg.addEventListener("alphaItem", $m(this, "alphaItem"));
    this.addChild(this._bg);
  }

  get position(): number {
    return this._position;
  }

  set position(param1: number) {
    param1 |= 0;
    this._position = param1;
  }

  setFrame(param1: number): void {
    param1 |= 0;
    this.filters = this._frameFilter[param1 - 1];
  }

  __onMouseRollout(param1: MouseEvent): void {
    this.setFrame(1);
  }

  __onMouseRollover(param1: MouseEvent): void {
    this.setFrame(2);
  }

  addEvent(): void {
    this.addEventListener(MouseEvent.ROLL_OVER, $m(this, "__onMouseRollover"));
    this.addEventListener(MouseEvent.ROLL_OUT, $m(this, "__onMouseRollout"));
  }

  removeEvent(): void {
    this.removeEventListener(MouseEvent.ROLL_OVER, $m(this, "__onMouseRollover"));
    this.removeEventListener(MouseEvent.ROLL_OUT, $m(this, "__onMouseRollout"));
  }

}
$class(NewChickenBoxItem, "newChickenBox.view.NewChickenBoxItem", {
  fields(this: NewChickenBoxItem) {
    this._bg ??= null;
    this._cell ??= null;
    this._position ??= 0;
    this.info ??= null;
    this._filterString ??= null;
    this._frameFilter ??= null;
    this._currentFrameIndex = 1;
    this._tbxCount ??= null;
  },
  describe: "v:info:newChickenBox.data::NewChickenBoxGoodsTempInfo;a:filterString:String:writeonly;a:frameFilter:Array:readwrite;a:cell:newChickenBox.view::NewChickenBoxCell:readwrite;a:bg:flash.display::MovieClip:readwrite;a:position:int:readwrite",
});
