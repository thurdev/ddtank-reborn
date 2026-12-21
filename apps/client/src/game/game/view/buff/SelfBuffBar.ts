// Gerado de `game/view/buff/SelfBuffBar.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { BuffCell } from "./BuffCell";
import { PropertyWaterBuffBar } from "../propertyWaterBuff/PropertyWaterBuffBar";
import { LivingEvent } from "../../../ddt/events/LivingEvent";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { GameManager } from "../../GameManager";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { Living } from "../../model/Living";
import type { DisplayObjectContainer } from "@ddt/flash/display/DisplayObjectContainer";
import type { SpringArrowView } from "../SpringArrowView";

export class SelfBuffBar extends Sprite {
  declare _buffCells: BuffCell[];
  declare _back: Bitmap;
  declare _living: Living;
  declare _container: DisplayObjectContainer;
  declare _gameArrow: SpringArrowView;
  declare _propertyWaterBuffBar: PropertyWaterBuffBar;
  declare _trueWidth: number;
  declare _propertyWaterBuffBarVisible: boolean;

  constructor(param1: DisplayObjectContainer, param2: SpringArrowView) {
    super();
    $init(this);
    this._gameArrow = param2;
    this._container = param1;
  }

  dispose(): void {
    if (this._living) {
      this._living.removeEventListener(LivingEvent.BUFF_CHANGED, $m(this, "__updateCell"));
    }
    var _loc1_: BuffCell = this._buffCells.shift();
    while (_loc1_) {
      ObjectUtils.disposeObject(_loc1_);
      _loc1_ = this._buffCells.shift();
    }
    this._buffCells = null;
    ObjectUtils.disposeObject(this._propertyWaterBuffBar);
    this._propertyWaterBuffBar = null;
    if (this._back) {
      ObjectUtils.disposeObject(this._back);
    }
    this._back = null;
  }

  drawBuff(param1: Living): void {
    if (this._living) {
      this._living.removeEventListener(LivingEvent.BUFF_CHANGED, $m(this, "__updateCell"));
    }
    this._living = param1;
    if (this._living) {
      this._living.addEventListener(LivingEvent.BUFF_CHANGED, $m(this, "__updateCell"));
    }
    this.__updateCell(null);
  }

  __updateCell(param1: LivingEvent): void {
    var _loc4_: BuffCell = null;
    var _loc5_: number = 0;
    _loc4_ = null;
    _loc5_ = 0;
    var _loc6_: number = 0;
    this.clearBuff();
    var _loc2_: number = this._living == null ? int(int(0)) : int(int(this._living.localBuffs.length));
    var _loc3_: number = this._living == null ? int(int(0)) : int(int(this._living.petBuffs.length));
    this._trueWidth = 0;
    if (_loc2_ + _loc3_ > 0 && this._buffCells) {
      if (_loc2_ > 0) {
        if (!this._back) {
          this._back = ComponentFactory.Instance.creatBitmap("asset.game.selfBuff.back");
          this.addChild(this._back);
        }
        this._trueWidth = this._back.width;
      }
      else if (this._back) {
        if (this._back) {
          ObjectUtils.disposeObject(this._back);
        }
        this._back = null;
      }
      _loc5_ = 0;
      while (_loc5_ < _loc2_) {
        if (_loc5_ + 1 > this._buffCells.length) {
          _loc4_ = new BuffCell(null, null, false, true);
          this._buffCells.push(_loc4_);
        }
        else {
          _loc4_ = this._buffCells[_loc5_];
        }
        _loc4_.x = _loc5_ % 10 * 36 + 8;
        _loc4_.y = -Math.floor(_loc5_ / 10) * 36 + 6;
        this.addChild(_loc4_);
        _loc4_.setInfo(this._living.localBuffs[_loc5_]);
        _loc4_.height = 32;
        _loc4_.width = 32;
        _loc5_++;
      }
      _loc6_ = 0;
      while (_loc6_ < _loc3_) {
        if (_loc6_ + 1 + _loc2_ > this._buffCells.length) {
          _loc4_ = new BuffCell(null, null, false, true);
          this._buffCells.push(_loc4_);
        }
        else {
          _loc4_ = this._buffCells[_loc6_ + _loc2_];
        }
        if (_loc2_ > 0) {
          _loc4_.x = (_loc6_ + _loc2_ > 3 ? _loc6_ + _loc2_ : _loc6_ + 3) % 10 * 36 + 15;
        }
        else {
          _loc4_.x = (_loc6_ + _loc2_) % 10 * 36;
        }
        _loc4_.y = -Math.floor((_loc6_ + _loc2_) / 10) * 36 + 6;
        _loc4_.setInfo(this._living.petBuffs[_loc6_]);
        this.addChild(_loc4_);
        this._trueWidth = _loc4_.x + 32;
        _loc6_++;
      }
      if (this.parent == null && GameManager.Instance.Current.mapIndex != 1405) {
        if (this._container.contains(this._gameArrow)) {
          this._container.addChildAt(this, this._container.getChildIndex(this._gameArrow));
        }
        else {
          this._container.addChild(this);
        }
      }
    }
    else if (this.parent) {
      this.parent.removeChild(this);
    }
    this.createPropertyWaterBuffBar();
  }

  createPropertyWaterBuffBar(): void {
    if (PropertyWaterBuffBar.getPropertyWaterBuffList(PlayerManager.Instance.Self.buffInfo).length > 0) {
      if (!this._propertyWaterBuffBar) {
        this._propertyWaterBuffBar = new PropertyWaterBuffBar();
        PositionUtils.setPos(this._propertyWaterBuffBar, "game.view.propertyWaterBuff.PropertyWaterBuffBarPos");
        this._propertyWaterBuffBar.visible = this._propertyWaterBuffBarVisible;
        this.addChild(this._propertyWaterBuffBar);
      }
      this._propertyWaterBuffBar.x = this._trueWidth == 0 ? Number(Number(6)) : Number(Number(this._trueWidth + 6));
      if (this.parent == null && GameManager.Instance.Current.mapIndex != 1405) {
        if (this._container.contains(this._gameArrow)) {
          this._container.addChildAt(this, this._container.getChildIndex(this._gameArrow));
        }
        else {
          this._container.addChild(this);
        }
      }
    }
  }

  set propertyWaterBuffBarVisible(param1: boolean) {
    this._propertyWaterBuffBarVisible = param1;
    if (this._propertyWaterBuffBar) {
      this._propertyWaterBuffBar.visible = this._propertyWaterBuffBarVisible;
    }
  }

  get right(): number {
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    if (this._living == null || this._living.localBuffs.length == 0) {
      _loc1_ = this._living == null ? int(int(0)) : int(int(this._living.petBuffs.length));
      _loc2_ = _loc1_ > 8 ? int(int(8)) : int(int(_loc1_));
      return this.x + _loc2_ * 44 + 40;
    }
    _loc3_ = this._living == null ? int(int(0)) : int(int(this._living.localBuffs.length));
    _loc4_ = this._living == null ? int(int(0)) : int(int(this._living.petBuffs.length));
    _loc5_ = _loc3_ + _loc4_ > 8 ? int(int(8)) : int(int(_loc3_ + _loc4_));
    return this.x + _loc5_ * 44 + 40;
  }

  clearBuff(): void {
    var _loc1_: BuffCell = null;
    for (_loc1_ of $each(this._buffCells)) {
      _loc1_.clearSelf();
    }
  }

}
$class(SelfBuffBar, "game.view.buff.SelfBuffBar", {
  implements: [Disposeable],
  fields(this: SelfBuffBar) {
    this._buffCells ??= null;
    this._back ??= null;
    this._living ??= null;
    this._container ??= null;
    this._gameArrow ??= null;
    this._propertyWaterBuffBar ??= null;
    this._trueWidth ??= NaN;
    this._propertyWaterBuffBarVisible ??= false;
    this._buffCells = [];
  },
  describe: "a:propertyWaterBuffBarVisible:Boolean:writeonly;a:right:Number:readonly",
});
