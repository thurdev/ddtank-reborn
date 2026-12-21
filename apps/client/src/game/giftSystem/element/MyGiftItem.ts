// Gerado de `giftSystem/element/MyGiftItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ShopItemCell } from "../../shop/view/ShopItemCell";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { CellFactory } from "../../bagAndInfo/cell/CellFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { MyGiftCellInfo } from "../data/MyGiftCellInfo";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { ShopItemInfo } from "../../ddt/data/goods/ShopItemInfo";

export class MyGiftItem extends Sprite {
  declare _info: MyGiftCellInfo;
  declare _BG: Bitmap;
  declare _nameBG: Bitmap;
  declare _name: FilterFrameText;
  declare _ownCount: FilterFrameText;
  declare _itemCell: ShopItemCell;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this._BG = ComponentFactory.Instance.creatBitmap("asset.myGiftItem.BG");
    this._nameBG = ComponentFactory.Instance.creatBitmap("asset.myGiftItem.nameBG");
    this._name = ComponentFactory.Instance.creat("MyGiftItem.name");
    this._ownCount = ComponentFactory.Instance.creat("MyGiftItem.ownCount");
    var _loc1_: Sprite = new Sprite();
    _loc1_.graphics.beginFill(16777215, 0);
    _loc1_.graphics.drawRect(0, 0, 59, 59);
    _loc1_.graphics.endFill();
    this._itemCell = $as(CellFactory.instance.createShopItemCell(_loc1_, null, true, true), ShopItemCell);
    this._itemCell.cellSize = 50;
    PositionUtils.setPos(this._itemCell, "MyGiftItem.cellPos");
    this.addChild(this._BG);
    this.addChild(this._nameBG);
    this.addChild(this._name);
    this.addChild(this._ownCount);
    this.addChild(this._itemCell);
  }

  get info(): MyGiftCellInfo {
    return this._info;
  }

  set info(param1: MyGiftCellInfo) {
    this._info = param1;
    this.upView();
  }

  upView(): void {
    if (this._info == null) {
      return;
    }
    var _loc1_: ShopItemInfo = this._info.info;
    if (_loc1_ == null) {
      return;
    }
    this._itemCell.info = _loc1_.TemplateInfo;
    this._name.text = this._itemCell.info.Name;
    this._ownCount.htmlText = LanguageMgr.GetTranslation("ddt.giftSystem.MyGiftItem.own", this._info.amount);
  }

  set ownCount(param1: number) {
    param1 |= 0;
    this._ownCount.htmlText = LanguageMgr.GetTranslation("ddt.giftSystem.MyGiftItem.own", param1);
  }

  get height(): number {
    return this._BG.height;
  }

  initEvent(): void {
  }

  removeEvent(): void {
  }

  dispose(): void {
    this.removeEvent();
    this._info = null;
    if (this._BG) {
      ObjectUtils.disposeObject(this._BG);
    }
    this._BG = null;
    if (this._nameBG) {
      ObjectUtils.disposeObject(this._nameBG);
    }
    this._nameBG = null;
    if (this._name) {
      ObjectUtils.disposeObject(this._name);
    }
    this._name = null;
    if (this._ownCount) {
      ObjectUtils.disposeObject(this._ownCount);
    }
    this._ownCount = null;
    if (this._itemCell) {
      ObjectUtils.disposeObject(this._itemCell);
    }
    this._itemCell = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  set height(value: any) { super.height = value; }
}
$class(MyGiftItem, "giftSystem.element.MyGiftItem", {
  implements: [Disposeable],
  fields(this: MyGiftItem) {
    this._info ??= null;
    this._BG ??= null;
    this._nameBG ??= null;
    this._name ??= null;
    this._ownCount ??= null;
    this._itemCell ??= null;
  },
  describe: "a:info:giftSystem.data::MyGiftCellInfo:readwrite;a:ownCount:int:writeonly;a:height:Number:readonly",
});
