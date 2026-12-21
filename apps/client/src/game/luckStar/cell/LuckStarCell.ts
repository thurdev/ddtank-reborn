// Gerado de `luckStar/cell/LuckStarCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseCell } from "../../bagAndInfo/cell/BaseCell";
import { LuckStarAwardAction } from "../view/LuckStarAwardAction";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { LuckStarEvent } from "../event/LuckStarEvent";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";
import type { Sprite } from "@ddt/flash/display/Sprite";
import type { Point } from "@ddt/flash/geom/Point";

export class LuckStarCell extends BaseCell {
  declare _maxAward: Bitmap;
  declare _cellFrame: Bitmap;
  declare _txtCount: FilterFrameText;
  declare _selectMovie: MovieClip;
  declare _isMaxAward: boolean;
  declare _awardAction: LuckStarAwardAction;
  declare _selected: boolean;
  declare _boolCreep: boolean;

  constructor(param1: DisplayObject = null) {
    super(ComponentFactory.Instance.creatComponentByStylename("luckyStar.view.cellBg"));
    this.initView();
  }

  initView(): void {
    this._maxAward = ComponentFactory.Instance.creat("luckyStar.view.MaxAward");
    this._cellFrame = ComponentFactory.Instance.creat("luckyStar.view.CellFrame");
    this._txtCount = ComponentFactory.Instance.creat("luckyStar.view.cellCount");
    this._selectMovie = ComponentFactory.Instance.creat("asset.awardSystem.roulette.SelectGlintAsset");
    this._selectMovie.x = 5;
    this._selectMovie.y = 6;
    this.addChild(this._cellFrame);
    this.addChild(this._maxAward);
    this.addChild(this._selectMovie);
    this._cellFrame.visible = this._maxAward.visible = false;
  }

  set info(param1: ItemTemplateInfo) {
    if (param1 == null) {
      return;
    }
    super.info = param1;
    if (param1.Quality == 1) {
      this._isMaxAward = true;
      this._maxAward.visible = true;
      if (this._pic) {
        this._pic.visible = false;
      }
    }
    else if (param1.Quality == 2) {
      this._cellFrame.visible = true;
    }
  }

  updateSize(param1: Sprite): void {
    if (param1) {
      param1.width = 48;
      param1.height = 48;
      if (this._picPos != null) {
        param1.x = this._picPos.x;
      }
      else {
        param1.x = Math.abs(param1.width - this._contentWidth) / 2;
      }
      if (this._picPos != null) {
        param1.y = this._picPos.y;
      }
      else {
        param1.y = Math.abs(param1.height - this._contentHeight) / 2;
      }
    }
  }

  get isMaxAward(): boolean {
    return this._isMaxAward;
  }

  set count(param1: number) {
    param1 |= 0;
    if (param1 <= 1) {
      this._txtCount.text = "";
      return;
    }
    this._txtCount.text = String(param1);
    this.addChild(this._txtCount);
  }

  playAction(): void {
    if (this._awardAction) {
      this._awardAction.dispose();
      this._awardAction = null;
    }
    this._awardAction = new LuckStarAwardAction();
    this._awardAction.playAction($m(this, "cell"), this.createDragImg(), this.getMove(), this.isMaxAward);
    if (!this.isMaxAward) {
      this.addChild(this._awardAction.actionDisplay);
    }
  }

  getMove(): Point {
    return this.globalToLocal(ComponentFactory.Instance.creatCustomObject("luckyStar.view.goalPos"));
  }

  cell(): void {
    ObjectUtils.disposeObject(this._awardAction);
    this._awardAction = null;
    this.dispatchEvent(new LuckStarEvent(LuckStarEvent.CELL_ACTION_COMPLETE));
  }

  setSparkle(): void {
    this.selected = true;
    this._selectMovie.gotoAndStop(1);
  }

  setGreep(): void {
    if (!this._boolCreep && this._selected) {
      this._selectMovie.gotoAndPlay(2);
      this._boolCreep = true;
    }
  }

  set selected(param1: boolean) {
    this._selected = param1;
    this._selectMovie.visible = this._selected;
    if (this._selected == false) {
      this._boolCreep = false;
    }
  }

  get selected(): boolean {
    return this._selected;
  }

  dispose(): void {
    if (this._awardAction) {
      ObjectUtils.disposeObject(this._awardAction);
      this._awardAction = null;
    }
    ObjectUtils.disposeObject(this._txtCount);
    this._txtCount = null;
    ObjectUtils.disposeObject(this._maxAward);
    this._maxAward = null;
    ObjectUtils.disposeObject(this._cellFrame);
    this._cellFrame = null;
    super.dispose();
  }

  get info(): any { return super.info; }
}
$class(LuckStarCell, "luckStar.cell.LuckStarCell", {
  fields(this: LuckStarCell) {
    this._maxAward ??= null;
    this._cellFrame ??= null;
    this._txtCount ??= null;
    this._selectMovie ??= null;
    this._isMaxAward ??= false;
    this._awardAction ??= null;
    this._selected ??= false;
    this._boolCreep ??= false;
  },
  describe: "v:_isMaxAward:Boolean;a:info:ddt.data.goods::ItemTemplateInfo:writeonly;a:isMaxAward:Boolean:readonly;a:count:int:writeonly;a:selected:Boolean:readwrite",
});
