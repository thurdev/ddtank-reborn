// Gerado de `giftSystem/view/giftAndRecord/MyGiftView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { MyGiftItem } from "../../element/MyGiftItem";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Scale9CornerImage } from "../../../com/pickgliss/ui/image/Scale9CornerImage";
import type { VBox } from "../../../com/pickgliss/ui/controls/container/VBox";
import type { HBox } from "../../../com/pickgliss/ui/controls/container/HBox";
import type { ScrollPanel } from "../../../com/pickgliss/ui/controls/ScrollPanel";
import type { MyGiftCellInfo } from "../../data/MyGiftCellInfo";

export class MyGiftView extends Sprite {
  declare _BG: Scale9CornerImage;
  declare _myGiftItemContainerAll: VBox;
  declare _myGiftItemContainers: HBox[];
  declare _panel: ScrollPanel;
  declare _count: number;
  declare _line: number;
  declare _itemArr: MyGiftItem[];

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this._myGiftItemContainers = [];
    this._itemArr = [];
    this._BG = ComponentFactory.Instance.creatComponentByStylename("MyGiftView.BG");
    this._panel = ComponentFactory.Instance.creatComponentByStylename("MyGiftView.myGiftItemPanel");
    this._myGiftItemContainerAll = ComponentFactory.Instance.creatComponentByStylename("MyGiftView.myGiftItemContainerAll");
    this._panel.setView(this._myGiftItemContainerAll);
    this.addChild(this._BG);
    this.addChild(this._panel);
  }

  setList(param1: MyGiftCellInfo[]): void {
    this.clearList();
    var _loc2_: number = param1.length;
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_) {
      this.addItem(param1[_loc3_]);
      _loc3_++;
    }
  }

  addItem(param1: MyGiftCellInfo): void {
    if (this._count % 3 == 0) {
      this._line = int(this._count / 3);
      this._myGiftItemContainers[this._line] = ComponentFactory.Instance.creatComponentByStylename("MyGiftView.myGiftItemContainer");
      this._myGiftItemContainerAll.addChild(this._myGiftItemContainers[this._line]);
    }
    var _loc2_: MyGiftItem = new MyGiftItem();
    _loc2_.info = param1;
    this._myGiftItemContainers[this._line].addChild(_loc2_);
    this._itemArr.push(_loc2_);
    ++this._count;
    this._myGiftItemContainerAll.height = _loc2_.height * (this._line + 1);
    this._panel.invalidateViewport();
  }

  upItem(param1: MyGiftCellInfo): void {
    var _loc2_: number = this._itemArr.length;
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_) {
      if (this._itemArr[_loc3_].info.TemplateID == param1.TemplateID) {
        this._itemArr[_loc3_].info = param1;
        break;
      }
      _loc3_++;
    }
  }

  clearList(): void {
    ObjectUtils.disposeAllChildren(this._myGiftItemContainerAll);
    var _loc1_: number = 0;
    while (_loc1_ < this._line + 1) {
      this._myGiftItemContainers[_loc1_] = null;
      _loc1_++;
    }
    this._myGiftItemContainers = [];
    this._itemArr = null;
    this._itemArr = [];
    this._count = 0;
    this._line = 0;
    this._panel.invalidateViewport();
  }

  initEvent(): void {
  }

  removeEvent(): void {
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeAllChildren(this);
    this._BG = null;
    var _loc1_: number = 0;
    while (_loc1_ < this._line + 1) {
      this._myGiftItemContainers[_loc1_] = null;
      _loc1_++;
    }
    this._myGiftItemContainerAll = null;
    this._panel = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(MyGiftView, "giftSystem.view.giftAndRecord.MyGiftView", {
  implements: [Disposeable],
  fields(this: MyGiftView) {
    this._BG ??= null;
    this._myGiftItemContainerAll ??= null;
    this._myGiftItemContainers ??= null;
    this._panel ??= null;
    this._count = 0;
    this._line = 0;
    this._itemArr ??= null;
  },
});
