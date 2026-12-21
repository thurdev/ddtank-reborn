// Gerado de `ddt/view/caddyII/MoveSprite.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { Point } from "@ddt/flash/geom/Point";
import { CaddyModel } from "./CaddyModel";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { Shape } from "@ddt/flash/display/Shape";
import { Event } from "@ddt/flash/events/Event";
import { EquipType } from "../../data/EquipType";
import { TweenMax } from "../../../com/greensock/TweenMax";
import { CaddyEvent } from "./CaddyEvent";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { InventoryItemInfo } from "../../data/goods/InventoryItemInfo";
import type { BaseCell } from "../../../bagAndInfo/cell/BaseCell";
import type { ItemTemplateInfo } from "../../data/goods/ItemTemplateInfo";

export class MoveSprite extends Sprite {
  declare _selectedGoodsInfo: InventoryItemInfo;
  declare _moveCell: BaseCell;
  declare _moveSprite: Sprite;
  declare _beginPoint: Point;
  declare _src: ItemTemplateInfo;

  static readonly QUEST_CELL_POINT: string = "questCellPoint";
  static readonly MOVE_COMPLETE: string = "move_complete";

  constructor(param1: ItemTemplateInfo) {
    super();
    $init(this);
    this._src = param1;
    this.initView();
  }

  initView(): void {
    this._moveSprite = CaddyModel.instance.moveSprite;
    this.addChild(this._moveSprite);
    var _loc1_: Point = ComponentFactory.Instance.creatCustomObject("caddy.selectCellSize");
    var _loc2_: Shape = new Shape();
    _loc2_.graphics.beginFill(16777215, 0);
    _loc2_.graphics.drawRect(0, 0, 75, 75);
    _loc2_.graphics.endFill();
    this._moveCell = ComponentFactory.Instance.creatCustomObject("caddy.moveCell", [_loc2_]);
    this._moveCell.x = this._moveCell.width / 2 * -1;
    this._moveCell.y = this._moveCell.height / 2 * -1;
    this._moveSprite.addChild(this._moveCell);
    this._beginPoint = new Point(this._moveSprite.x, this._moveSprite.y);
    this._moveSprite.visible = false;
  }

  setInfo(param1: InventoryItemInfo): void {
    this._selectedGoodsInfo = param1;
    this._moveCell.info = param1;
  }

  startMove(): void {
    this.dispatchEvent(new Event(MoveSprite.QUEST_CELL_POINT));
  }

  setMovePoint(param1: Point): void {
    var _loc2_: Point = this.globalToLocal(param1);
    this._moveSprite.visible = true;
    if (this._selectedGoodsInfo && this._selectedGoodsInfo.TemplateID == EquipType.BADLUCK_STONE) {
      TweenMax.to(this._moveSprite, 0.3, { "scaleX": 2, "scaleY": 2, "repeat": 1, "yoyo": true });
      TweenMax.to(this._moveSprite, 0.3, { "delay": 0.5, "x": _loc2_.x + this._moveCell.width / 2 + 7, "y": _loc2_.y + this._moveCell.height / 2 + 15, "scaleX": 0.5, "scaleY": 0.5, "onComplete": $m(this, "_moveOk") });
    }
    else if (this._src && this._src.TemplateID == EquipType.Gold_Caddy) {
      TweenMax.to(this._moveSprite, 0.3, { "x": _loc2_.x + this._moveCell.width / 2 + 7, "y": _loc2_.y + this._moveCell.height / 2 + 15, "onComplete": $m(this, "_moveOk") });
    }
    else {
      TweenMax.to(this._moveSprite, 0.3, { "scaleX": 2, "scaleY": 2, "repeat": 1, "yoyo": true });
      TweenMax.to(this._moveSprite, 0.15, { "delay": 0.7, "x": _loc2_.x + this._moveCell.width / 2 + 7, "y": _loc2_.y + this._moveCell.height / 2 + 15, "onComplete": $m(this, "_moveOk") });
    }
  }

  _moveOk(): void {
    var _loc1_: CaddyEvent = new CaddyEvent(MoveSprite.MOVE_COMPLETE);
    _loc1_.info = this._selectedGoodsInfo;
    this.dispatchEvent(_loc1_);
    if (this._moveSprite) {
      this._moveSprite.visible = false;
      this._moveSprite.x = this._beginPoint.x;
      this._moveSprite.y = this._beginPoint.y;
    }
  }

  dispose(): void {
    if (this._moveCell) {
      ObjectUtils.disposeObject(this._moveCell);
    }
    this._moveCell = null;
    if (this._moveSprite) {
      ObjectUtils.disposeObject(this._moveSprite);
    }
    this._moveSprite = null;
    this._selectedGoodsInfo = null;
    this._beginPoint = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(MoveSprite, "ddt.view.caddyII.MoveSprite", {
  implements: [Disposeable],
  fields(this: MoveSprite) {
    this._selectedGoodsInfo ??= null;
    this._moveCell ??= null;
    this._moveSprite ??= null;
    this._beginPoint ??= null;
    this._src ??= null;
  },
});
