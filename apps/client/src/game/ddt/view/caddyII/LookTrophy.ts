// Gerado de `ddt/view/caddyII/LookTrophy.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, int } from "@ddt/flash/as3";
import { Frame } from "../../../com/pickgliss/ui/controls/Frame";
import { BagCell } from "../../../bagAndInfo/cell/BagCell";
import { InventoryItemInfo } from "../../data/goods/InventoryItemInfo";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../manager/LanguageMgr";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../manager/SoundManager";
import { ItemManager } from "../../manager/ItemManager";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { CaddyFrame } from "./CaddyFrame";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { SimpleTileList } from "../../../com/pickgliss/ui/controls/container/SimpleTileList";
import type { TextButton } from "../../../com/pickgliss/ui/controls/TextButton";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { Scale9CornerImage } from "../../../com/pickgliss/ui/image/Scale9CornerImage";
import type { ScaleBitmapImage } from "../../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class LookTrophy extends Frame {
  declare _list: SimpleTileList;
  declare _items: BagCell[];
  declare _prevBtn: TextButton;
  declare _nextBtn: TextButton;
  declare _pageTxt: FilterFrameText;
  declare _boxTempIDList: InventoryItemInfo[];
  declare _page: number;

  static readonly SUM_NUMBER: number = 20;

  constructor() {
    super();
    this.initView();
    this.initEvents();
  }

  initView(): void {
    var _loc5_: BagCell = null;
    var _loc1_: Scale9CornerImage = ComponentFactory.Instance.creatComponentByStylename("caddy.TrophyBGI");
    var _loc2_: ScaleBitmapImage = ComponentFactory.Instance.creatComponentByStylename("caddy.TrophyBGII");
    var _loc3_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.caddy.lookFont");
    this._list = ComponentFactory.Instance.creatCustomObject("caddy.TrophyList", [5]);
    this._pageTxt = ComponentFactory.Instance.creatComponentByStylename("caddy.pageTxt");
    this._prevBtn = ComponentFactory.Instance.creatComponentByStylename("caddy.prevBtn");
    this._nextBtn = ComponentFactory.Instance.creatComponentByStylename("caddy.nextBtn");
    this._prevBtn.text = LanguageMgr.GetTranslation("prePage");
    this._nextBtn.text = LanguageMgr.GetTranslation("nextPage");
    this._items = [];
    this._list.beginChanges();
    var _loc4_: number = 0;
    while (_loc4_ < LookTrophy.SUM_NUMBER) {
      _loc5_ = new BagCell(_loc4_);
      this._items.push(_loc5_);
      this._list.addChild(_loc5_);
      _loc4_++;
    }
    this._list.commitChanges();
    this.addToContent(_loc1_);
    this.addToContent(_loc2_);
    this.addToContent(_loc3_);
    this.addToContent(this._list);
    this.addToContent(this._pageTxt);
    this.addToContent(this._prevBtn);
    this.addToContent(this._nextBtn);
    this.escEnable = true;
    this.titleText = LanguageMgr.GetTranslation("tank.view.caddy.lookTrophy");
  }

  initEvents(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
    this._prevBtn.addEventListener(MouseEvent.CLICK, $m(this, "_prevClick"));
    this._nextBtn.addEventListener(MouseEvent.CLICK, $m(this, "_nextClick"));
  }

  removeEvents(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
    this._prevBtn.removeEventListener(MouseEvent.CLICK, $m(this, "_prevClick"));
    this._nextBtn.removeEventListener(MouseEvent.CLICK, $m(this, "_nextClick"));
  }

  _response(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      this.hide();
    }
  }

  _nextClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    ++this.page;
    if (this.page > this.pageSum()) {
      this.page = 1;
    }
    this.fillPage();
  }

  _prevClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    --this.page;
    if (this.page < 1) {
      this.page = this.pageSum();
    }
    this.fillPage();
  }

  fillPage(): void {
    var _loc1_: number = (this.page - 1) * LookTrophy.SUM_NUMBER;
    var _loc2_: number = this.page * LookTrophy.SUM_NUMBER;
    var _loc3_: number = 0;
    var _loc4_: number = _loc1_;
    while (_loc4_ < _loc2_) {
      if (_loc3_ < this._items.length && _loc4_ < this._boxTempIDList.length) {
        this._items[_loc3_].info = this._boxTempIDList[_loc4_];
      }
      else {
        this._items[_loc3_].info = null;
      }
      _loc4_++;
      _loc3_++;
    }
  }

  getTemplateInfo(param1: number): InventoryItemInfo {
    param1 |= 0;
    var _loc2_: InventoryItemInfo = new InventoryItemInfo();
    _loc2_.TemplateID = param1;
    ItemManager.fill(_loc2_);
    return _loc2_;
  }

  set page(param1: number) {
    param1 |= 0;
    this._page = param1;
    this._pageTxt.text = this._page + "/" + this.pageSum();
  }

  get page(): number {
    return this._page;
  }

  pageSum(): number {
    return int(Math.ceil(this._boxTempIDList.length / LookTrophy.SUM_NUMBER));
  }

  show(param1: InventoryItemInfo[]): void {
    this._boxTempIDList = param1;
    this.page = 1;
    this.fillPage();
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_TOP_LAYER, true, LayerManager.ALPHA_BLOCKGOUND);
    this.y += CaddyFrame.VerticalOffset;
  }

  hide(): void {
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  dispose(): void {
    this.removeEvents();
    if (this._list) {
      ObjectUtils.disposeObject(this._list);
    }
    this._list = null;
    if (this._prevBtn) {
      ObjectUtils.disposeObject(this._prevBtn);
    }
    this._prevBtn = null;
    if (this._nextBtn) {
      ObjectUtils.disposeObject(this._nextBtn);
    }
    this._nextBtn = null;
    if (this._pageTxt) {
      ObjectUtils.disposeObject(this._pageTxt);
    }
    this._pageTxt = null;
    var _loc1_: number = 0;
    while (_loc1_ < this._items.length) {
      ObjectUtils.disposeObject(this._items[_loc1_]);
      _loc1_++;
    }
    this._items = null;
    this._boxTempIDList = null;
    super.dispose();
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(LookTrophy, "ddt.view.caddyII.LookTrophy", {
  fields(this: LookTrophy) {
    this._list ??= null;
    this._items ??= null;
    this._prevBtn ??= null;
    this._nextBtn ??= null;
    this._pageTxt ??= null;
    this._boxTempIDList ??= null;
    this._page = 1;
  },
  describe: "a:page:int:readwrite",
});
