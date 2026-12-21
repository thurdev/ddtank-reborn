// Gerado de `noviceactivity/NoviceActivityLeftView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { ScrollPanel } from "../com/pickgliss/ui/controls/ScrollPanel";
import { VBox } from "../com/pickgliss/ui/controls/container/VBox";
import { NoviceActivityLeftTitleItem } from "./NoviceActivityLeftTitleItem";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { NoviceActivityManager } from "./NoviceActivityManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../ddt/manager/SoundManager";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class NoviceActivityLeftView extends Sprite {
  declare _bg: Bitmap;
  declare _titleBitmap: Bitmap;
  declare _content: ScrollPanel;
  declare _vbox: VBox;
  declare _items: any[];
  declare _selectedItem: NoviceActivityLeftTitleItem;

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creatBitmap("asset.novice.leftview.bg");
    this._titleBitmap = ComponentFactory.Instance.creatBitmap("asset.novice.frame.titlebitmap");
    this.addChild(this._bg);
    this.addChild(this._titleBitmap);
    this._content = ComponentFactory.Instance.creatComponentByStylename("noviceactiviy.leftview.itemlist");
    this._vbox = new VBox();
    this._vbox.spacing = 6;
    this._content.setView(this._vbox);
    this._content.vScrollProxy = ScrollPanel.ON;
    this._content.hScrollProxy = ScrollPanel.OFF;
    this._content.vScrollbar;
    this.addChild(this._content);
    this.addItem();
    if (this._items && this._items[0]) {
      this._items[0].selected = true;
      this._selectedItem = this._items[0];
    }
  }

  addItem(): void {
    var _loc3_: NoviceActivityLeftTitleItem = null;
    this._items = [];
    var _loc1_: any[] = NoviceActivityManager.instance.list;
    var _loc2_: number = 0;
    while (_loc2_ < _loc1_.length) {
      _loc3_ = new NoviceActivityLeftTitleItem();
      _loc3_.setInfo(_loc2_ + 1, _loc1_[_loc2_].activityType);
      _loc3_.addEventListener(MouseEvent.CLICK, $m(this, "__itemHandler"));
      this._items.push(_loc3_);
      this._vbox.addChild(_loc3_);
      _loc2_++;
    }
  }

  __itemHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: NoviceActivityLeftTitleItem = $as(param1.currentTarget, NoviceActivityLeftTitleItem);
    this.setSelectItem(_loc2_);
    NoviceActivityManager.instance.changeRightView(_loc2_.index);
  }

  setSelectItem(param1: NoviceActivityLeftTitleItem): void {
    if (param1 != this._selectedItem) {
      if (this._selectedItem) {
        this._selectedItem.selected = false;
      }
      this._selectedItem = param1;
      this._selectedItem.selected = true;
    }
  }

  dispose(): void {
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._titleBitmap) {
      ObjectUtils.disposeObject(this._titleBitmap);
    }
    this._titleBitmap = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(NoviceActivityLeftView, "noviceactivity.NoviceActivityLeftView", {
  implements: [Disposeable],
  fields(this: NoviceActivityLeftView) {
    this._bg ??= null;
    this._titleBitmap ??= null;
    this._content ??= null;
    this._vbox ??= null;
    this._items ??= null;
    this._selectedItem ??= null;
  },
});
