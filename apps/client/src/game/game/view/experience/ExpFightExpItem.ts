// Gerado de `game/view/experience/ExpFightExpItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ExpTypeTxt } from "./ExpTypeTxt";
import { ExpCountingTxt } from "./ExpCountingTxt";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { GameManager } from "../../GameManager";
import { RoomInfo } from "../../../room/model/RoomInfo";
import { Event } from "@ddt/flash/events/Event";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { Point } from "@ddt/flash/geom/Point";

export class ExpFightExpItem extends Sprite {
  declare _bg: Bitmap;
  declare _titleBitmap: Bitmap;
  declare _itemType: string;
  declare _typeTxts: ExpTypeTxt[];
  declare _numTxt: ExpCountingTxt;
  declare _step: number;
  declare _value: number;
  declare _valueArr: any[];

  constructor(param1: any[]) {
    super();
    $init(this);
    this._valueArr = param1;
    this.init();
  }

  init(): void {
    this._itemType = ExpTypeTxt.FIGHTING_EXP;
    PositionUtils.setPos(this, "experience.FightingExpItemPos");
    this._bg = ComponentFactory.Instance.creatBitmap("asset.experience.fightExpItemBg");
    this._titleBitmap = ComponentFactory.Instance.creatBitmap("asset.experience.fightExpItemTitle");
  }

  createView(): void {
    var _loc2_: Point = null;
    _loc2_ = null;
    var _loc3_: number = 0;
    var _loc1_: Point = ComponentFactory.Instance.creatCustomObject("experience.txtStartPos");
    _loc2_ = ComponentFactory.Instance.creatCustomObject("experience.txtOffset");
    PositionUtils.setPos(this._bg, "experience.ItemBgPos");
    this._typeTxts = [];
    this.addChild(this._bg);
    this.addChild(this._titleBitmap);
    this._step = 0;
    _loc3_ = 0;
    var _loc4_: number = 0;
    var _loc5_: number = this._itemType == ExpTypeTxt.FIGHTING_EXP ? int(int(4)) : (this._itemType == ExpTypeTxt.ATTATCH_EXP ? int(int(9)) : int(int(6)));
    var _loc6_: number = 0;
    while (_loc6_ < _loc5_) {
      if (this._itemType == ExpTypeTxt.ATTATCH_EXP && (_loc6_ == 1 || _loc6_ == 7) && GameManager.Instance.Current.roomType != RoomInfo.MATCH_ROOM && GameManager.Instance.Current.roomType != RoomInfo.CHALLENGE_ROOM) {
        _loc4_++;
      }
      else {
        this._typeTxts.push(new ExpTypeTxt(this._itemType, _loc6_, this._valueArr[_loc6_ - _loc4_]));
        if (_loc3_ % 2 == 0 && _loc3_ != 8) {
          this._typeTxts[_loc3_].y = _loc1_.y = _loc1_.y + _loc2_.y;
        }
        else {
          this._typeTxts[_loc3_].y = _loc1_.y;
          this._typeTxts[_loc3_].x = _loc1_.x + _loc2_.x;
        }
        this._typeTxts[_loc3_].addEventListener(Event.CHANGE, $m(this, "__updateText"));
        this.addChild(this._typeTxts[_loc3_]);
        _loc3_++;
      }
      _loc6_++;
    }
    this.createNumTxt();
  }

  createNumTxt(): void {
    this._numTxt = new ExpCountingTxt("experience.expCountTxt", "experience.expTxtFilter_1,experience.expTxtFilter_2");
    this._numTxt.addEventListener(Event.CHANGE, $m(this, "__onTextChange"));
    this.addChild(this._numTxt);
  }

  __updateText(param1: Event = null): void {
    this._numTxt.updateNum(param1.currentTarget.value);
  }

  __onTextChange(param1: Event): void {
    this._value = Number(param1.currentTarget.targetValue);
    this.dispatchEvent(new Event(Event.CHANGE));
  }

  get targetValue(): number {
    return this._numTxt.targetValue;
  }

  dispose(): void {
    if (this._numTxt) {
      this._numTxt.removeEventListener(Event.CHANGE, $m(this, "__onTextChange"));
      this._numTxt.dispose();
      this._numTxt = null;
    }
    var _loc1_: number = this._typeTxts.length;
    var _loc2_: number = 0;
    while (_loc2_ < _loc1_) {
      this._typeTxts[_loc2_].removeEventListener(Event.CHANGE, $m(this, "__updateText"));
      this._typeTxts[_loc2_].dispose();
      this._typeTxts[_loc2_] = null;
      _loc2_++;
    }
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
      this._bg = null;
    }
    if (this._titleBitmap) {
      ObjectUtils.disposeObject(this._titleBitmap);
      this._titleBitmap = null;
    }
    this._valueArr = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ExpFightExpItem, "game.view.experience.ExpFightExpItem", {
  implements: [Disposeable],
  fields(this: ExpFightExpItem) {
    this._bg ??= null;
    this._titleBitmap ??= null;
    this._itemType ??= null;
    this._typeTxts ??= null;
    this._numTxt ??= null;
    this._step ??= 0;
    this._value ??= NaN;
    this._valueArr ??= null;
  },
  describe: "a:targetValue:Number:readonly",
});
