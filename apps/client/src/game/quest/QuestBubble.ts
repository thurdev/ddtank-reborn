// Gerado de `quest/QuestBubble.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { Component } from "../com/pickgliss/ui/core/Component";
import { BubbleItem } from "./BubbleItem";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import type { ScaleBitmapImage } from "../com/pickgliss/ui/image/ScaleBitmapImage";
import type { Timer } from "@ddt/flash/utils/Timer";
import type { Point } from "@ddt/flash/geom/Point";

export class QuestBubble extends Component {
  declare _bg: ScaleBitmapImage;
  declare _itemVec: BubbleItem[];
  declare _time: Timer;
  declare _questModeArr: any[];
  declare ACTISOVER: string;
  declare SHOWTASKTIP: string;
  declare _regularPos: Point;
  declare _basePos: Point;
  declare BASEWIDTH: number;

  constructor() {
    super();
  }

  start(param1: any[]): void {
    this._questModeArr = param1;
  }

  show(): void {
    super.init();
    this._itemVec = [];
    this._bg = ComponentFactory.Instance.creatComponentByStylename("toolbar.bubbleBg");
    this._regularPos = ComponentFactory.Instance.creatCustomObject("toolbar.bubbleRegularPos");
    this._basePos = ComponentFactory.Instance.creatCustomObject("toolbar.bubbleBasePos");
    this.addChild(this._bg);
    this._countInfo();
    this.x = this._regularPos.x;
    this.y = this._regularPos.y - this._bg.height;
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_TOP_LAYER, false, LayerManager.NONE_BLOCKGOUND);
  }

  _countInfo(): void {
    var _loc2_: BubbleItem = null;
    var _loc1_: number = 0;
    while (_loc1_ < this._questModeArr.length) {
      _loc2_ = new BubbleItem();
      this.addChild(_loc2_);
      _loc2_.setTextInfo(this._questModeArr[_loc1_].txtI, this._questModeArr[_loc1_].txtII, this._questModeArr[_loc1_].txtIII);
      _loc2_.y = _loc2_.height * _loc1_ * 5 / 4;
      this._itemVec.push(_loc2_);
      _loc1_++;
    }
    this._bg.height = (1 + this._itemVec.length) * this.BASEWIDTH;
  }

  dispose(): void {
    var _loc1_: number = 0;
    super.dispose();
    ObjectUtils.disposeObject(this._bg);
    this._bg = null;
    if (this._itemVec != null) {
      while (_loc1_ < this._itemVec.length) {
        ObjectUtils.disposeObject(this._itemVec[_loc1_]);
        _loc1_++;
      }
      this._itemVec = null;
    }
  }

}
$class(QuestBubble, "quest.QuestBubble", {
  fields(this: QuestBubble) {
    this._bg ??= null;
    this._itemVec ??= null;
    this._time ??= null;
    this._questModeArr ??= null;
    this.ACTISOVER = "act_is_over";
    this.SHOWTASKTIP = "show_task_tip";
    this._regularPos ??= null;
    this._basePos ??= null;
    this.BASEWIDTH = 25;
  },
  describe: "c:ACTISOVER:String;c:SHOWTASKTIP:String",
});
