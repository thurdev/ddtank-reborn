// Gerado de `fightLib/view/FightLibAwardView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, int } from "@ddt/flash/as3";
import { Component } from "../../com/pickgliss/ui/core/Component";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { SimpleTileList } from "../../com/pickgliss/ui/controls/container/SimpleTileList";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ItemManager } from "../../ddt/manager/ItemManager";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { ScrollPanel } from "../../com/pickgliss/ui/controls/ScrollPanel";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { Graphics } from "@ddt/flash/display/Graphics";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";
import type { AwardCell } from "./AwardCell";
import type { Point } from "@ddt/flash/geom/Point";

export class FightLibAwardView extends Component {
  declare _gift: number;
  declare _exp: number;
  declare _medal: number;
  declare _items: any[];
  declare _awardExpField: FilterFrameText;
  declare _awardGiftField: FilterFrameText;
  declare _backColor: number;
  declare _hasGeted: boolean;
  declare _list: SimpleTileList;
  declare _scrollPane: ScrollPanel;
  declare _title: Bitmap;
  declare _geted: Bitmap;
  declare _expShape: Bitmap;
  declare _giftShape: Bitmap;
  declare _maskShape: Sprite;
  declare _TipsText: Bitmap;
  declare _cells: any[];

  static readonly P_backColor: string = "P_backColor";
  static readonly ColumnCount: number = 5;

  constructor() {
    super();
  }

  set backColor(param1: number) {
    param1 |= 0;
    this._backColor = param1;
    this.onPropertiesChanged(FightLibAwardView.P_backColor);
  }

  get backColor(): number {
    return this._backColor;
  }

  draw(): void {
    this.drawBackground();
    super.draw();
  }

  dispose(): void {
    if (this._awardExpField) {
      ObjectUtils.disposeObject(this._awardExpField);
      this._awardExpField = null;
    }
    if (this._awardGiftField) {
      ObjectUtils.disposeObject(this._awardGiftField);
      this._awardGiftField = null;
    }
    if (this._list) {
      ObjectUtils.disposeObject(this._list);
      this._list = null;
    }
    if (this._scrollPane) {
      ObjectUtils.disposeObject(this._scrollPane);
      this._list = null;
    }
    if (this._title) {
      ObjectUtils.disposeObject(this._title);
      this._title = null;
    }
    if (this._geted) {
      ObjectUtils.disposeObject(this._geted);
      this._geted = null;
    }
    if (this._expShape) {
      ObjectUtils.disposeObject(this._expShape);
      this._expShape = null;
    }
    if (this._giftShape) {
      ObjectUtils.disposeObject(this._giftShape);
      this._giftShape = null;
    }
    if (this._TipsText) {
      ObjectUtils.disposeObject(this._TipsText);
      this._TipsText = null;
    }
    super.dispose();
  }

  init(): void {
    super.init();
    this._expShape = ComponentFactory.Instance.creatBitmap("fightLib.Award.Type1");
    this.addChild(this._expShape);
    this._giftShape = ComponentFactory.Instance.creatBitmap("fightLib.Award.Type6");
    this.addChild(this._giftShape);
    this._awardExpField = ComponentFactory.Instance.creatComponentByStylename("fightLib.Award.AwardExpField");
    this.addChild(this._awardExpField);
    this._awardGiftField = ComponentFactory.Instance.creatComponentByStylename("fightLib.Award.AwardGiftField");
    this.addChild(this._awardGiftField);
    this._scrollPane = ComponentFactory.Instance.creatComponentByStylename("fightLib.Award.AwardScrollPanel");
    this.addChild(this._scrollPane);
    this._list = new SimpleTileList(2);
    this._list.hSpace = 112;
    this._list.vSpace = 8;
    this._scrollPane.setView(this._list);
    this._maskShape = new Sprite();
    this._maskShape.graphics.beginFill(0, 0.6);
    this._maskShape.graphics.drawRect(0, 0, 319, 333);
    this._maskShape.graphics.endFill();
    this.addChild(this._maskShape);
    this._maskShape.visible = false;
    this._geted = ComponentFactory.Instance.creatBitmap("fightLib.Award.Geted");
    this.addChild(this._geted);
    this._title = ComponentFactory.Instance.creatBitmap("fightLib.Award.Title");
    this.addChild(this._title);
    this._TipsText = ComponentFactory.Instance.creatBitmap("fightLib.Award.TipsText");
    this.addChild(this._TipsText);
  }

  drawBackground(): void {
    var _loc1_: Graphics = this.graphics;
    _loc1_.clear();
    _loc1_.beginFill(this._backColor);
    _loc1_.drawRect(0, 0, this._width <= 0 ? Number(Number(1)) : Number(Number(this._width)), this._height <= 0 ? Number(Number(1)) : Number(Number(this._height)));
    _loc1_.endFill();
  }

  setGiftAndExpNum(param1: number, param2: number, param3: number): void {
    param1 |= 0; param2 |= 0; param3 |= 0;
    this._gift = param1;
    this._exp = param2;
    this._medal = param3;
    this.updateTxt();
  }

  setAwardItems(param1: any[]): void {
    this._items = param1;
    this.updateList();
  }

  updateTxt(): void {
    if (this._exp > 0) {
      this._awardExpField.text = this._exp.toString() + " ,";
    }
    if (this._gift > 0) {
      this._awardGiftField.text = this._gift.toString() + " ,";
    }
  }

  updateList(): void {
    var _loc4_: any = null;
    var _loc5_: ItemTemplateInfo = null;
    var _loc1_: AwardCell = this._cells.shift();
    while (_loc1_ != null) {
      ObjectUtils.disposeObject(_loc1_);
      _loc1_ = this._cells.shift();
    }
    var _loc2_: Point = ComponentFactory.Instance.creatCustomObject("fightLib.Award.AwardList.cell.PicPos");
    var _loc3_: Point = ComponentFactory.Instance.creatCustomObject("fightLib.Award.AwardList.cell.ContentSize");
    for (_loc4_ of $each(this._items)) {
      _loc5_ = ItemManager.Instance.getTemplateById(_loc4_.id);
      _loc1_ = ComponentFactory.Instance.creatCustomObject("fightLib.Award.AwardList.cell");
      _loc1_.info = _loc5_;
      _loc1_.count = int(_loc4_.count);
      this._list.addChild(_loc1_);
      this._cells.push(_loc1_);
    }
  }

  set geted(param1: boolean) {
    if (this._hasGeted != param1) {
      this._hasGeted = param1;
      this._maskShape.visible = this._geted.visible = this._hasGeted;
    }
  }

  get geted(): boolean {
    return this._hasGeted;
  }

}
$class(FightLibAwardView, "fightLib.view.FightLibAwardView", {
  implements: [Disposeable],
  fields(this: FightLibAwardView) {
    this._gift ??= 0;
    this._exp ??= 0;
    this._medal ??= 0;
    this._items ??= null;
    this._awardExpField ??= null;
    this._awardGiftField ??= null;
    this._backColor = 0;
    this._hasGeted = false;
    this._list ??= null;
    this._scrollPane ??= null;
    this._title ??= null;
    this._geted ??= null;
    this._expShape ??= null;
    this._giftShape ??= null;
    this._maskShape ??= null;
    this._TipsText ??= null;
    this._cells ??= null;
    this._cells = [];
  },
  describe: "a:backColor:int:readwrite;a:geted:Boolean:readwrite",
});
