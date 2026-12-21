// Gerado de `ddt/view/caddyII/badLuck/ReceiveBadLuckAwardFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertInfo } from "../../../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../../manager/LanguageMgr";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { FrameEvent } from "../../../../com/pickgliss/events/FrameEvent";
import { BaseLoader } from "../../../../com/pickgliss/loader/BaseLoader";
import { LoaderManager } from "../../../../com/pickgliss/loader/LoaderManager";
import { PathManager } from "../../../manager/PathManager";
import { InventoryItemAnalyzer } from "../../../data/analyze/InventoryItemAnalyzer";
import { LoaderEvent } from "../../../../com/pickgliss/loader/LoaderEvent";
import { AlertManager } from "../../../../com/pickgliss/ui/AlertManager";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import { RouletteManager } from "../../../manager/RouletteManager";
import { TimeManager } from "../../../manager/TimeManager";
import { SoundManager } from "../../../manager/SoundManager";
import { LayerManager } from "../../../../com/pickgliss/ui/LayerManager";
import type { Scale9CornerImage } from "../../../../com/pickgliss/ui/image/Scale9CornerImage";
import type { ScaleBitmapImage } from "../../../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { MutipleImage } from "../../../../com/pickgliss/ui/image/MutipleImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { VBox } from "../../../../com/pickgliss/ui/controls/container/VBox";
import type { ScrollPanel } from "../../../../com/pickgliss/ui/controls/ScrollPanel";
import type { ReceiveBadLuckItem } from "./ReceiveBadLuckItem";
import type { InventoryItemInfo } from "../../../data/goods/InventoryItemInfo";

export class ReceiveBadLuckAwardFrame extends BaseAlerFrame {
  declare _bg: Scale9CornerImage;
  declare _bg2: Scale9CornerImage;
  declare _bg3: ScaleBitmapImage;
  declare _bg4: ScaleBitmapImage;
  declare _bg5: MutipleImage;
  declare _bg6: Bitmap;
  declare _bg7: Bitmap;
  declare _titleBit: Bitmap;
  declare _list: VBox;
  declare _panel: ScrollPanel;
  declare _itemList: ReceiveBadLuckItem[];
  declare _goodList: InventoryItemInfo[];
  declare _dataList: any[];

  constructor() {
    super();
    this.initView();
    this.initEvents();
  }

  initView(): void {
    var _loc3_: ReceiveBadLuckItem = null;
    var _loc1_: AlertInfo = new AlertInfo();
    _loc1_.submitLabel = LanguageMgr.GetTranslation("ok");
    _loc1_.showCancel = false;
    this.info = _loc1_;
    this._bg = ComponentFactory.Instance.creatComponentByStylename("caddy.RBadLuckBGI");
    this._titleBit = ComponentFactory.Instance.creatBitmap("asset.RBadLuck.FontTitle");
    this._bg2 = ComponentFactory.Instance.creatComponentByStylename("caddy.RBadLuckBGII");
    this._bg3 = ComponentFactory.Instance.creatComponentByStylename("caddy.RBadLuckBGIII");
    this._bg4 = ComponentFactory.Instance.creatComponentByStylename("caddy.RBadLuckBGV");
    this._bg5 = ComponentFactory.Instance.creatComponentByStylename("caddy.RbadLuckTitle");
    this._bg6 = ComponentFactory.Instance.creatBitmap("asset.RBadLuck.FontR");
    this._bg7 = ComponentFactory.Instance.creatBitmap("asset.RBadLuck.FontRbadEx");
    this.addToContent(this._bg);
    this.addToContent(this._titleBit);
    this.addToContent(this._bg2);
    this.addToContent(this._bg3);
    this.addToContent(this._bg4);
    this.addToContent(this._bg5);
    this.addToContent(this._bg6);
    this.addToContent(this._bg7);
    this._list = ComponentFactory.Instance.creatComponentByStylename("caddy.RbadLuckBox");
    this._panel = ComponentFactory.Instance.creatComponentByStylename("caddy.RbadLuckScrollpanel");
    this._panel.setView(this._list);
    this._panel.invalidateViewport();
    this.addToContent(this._panel);
    this._itemList = [];
    var _loc2_: number = 0;
    while (_loc2_ < 10) {
      _loc3_ = ComponentFactory.Instance.creatCustomObject("card.ReceiveBadLuckItem");
      this._list.addChild(_loc3_);
      this._itemList.push(_loc3_);
      _loc2_++;
    }
    this._panel.invalidateViewport();
  }

  initEvents(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__response"));
  }

  removeEvents(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__response"));
  }

  creatItemTempleteLoader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("User_LotteryRank.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.LoadingGoodsTemplateFailure");
    _loc1_.analyzer = new InventoryItemAnalyzer($m(this, "__loadComplete"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    LoaderManager.Instance.startLoad(_loc1_);
    return _loc1_;
  }

  __onLoadError(param1: LoaderEvent): void {
    var _loc2_: string = param1.loader.loadErrorMessage;
    if (param1.loader.analyzer) {
      if (param1.loader.analyzer.message != null) {
        _loc2_ = param1.loader.loadErrorMessage + "\n" + param1.loader.analyzer.message;
      }
    }
    var _loc3_: BaseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("alert"), _loc2_, LanguageMgr.GetTranslation("tank.room.RoomIIView2.affirm"));
    _loc3_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponse"));
  }

  __onAlertResponse(param1: FrameEvent): void {
    ObjectUtils.disposeObject(param1.currentTarget);
  }

  __loadComplete(param1: InventoryItemAnalyzer): void {
    RouletteManager.instance.goodList = this._goodList = param1.list;
    this.updateData();
  }

  updateData(): void {
    var _loc2_: InventoryItemInfo = null;
    var _loc3_: number = 0;
    var _loc4_: string = null;
    var _loc1_: Date = TimeManager.Instance.Now();
    for (_loc2_ of $each(this._goodList)) {
      _loc2_.BeginDate = _loc1_.fullYear + "-" + (_loc1_.month + 1) + "-" + _loc1_.date + " " + _loc1_.hours + ":" + _loc1_.minutes + ":" + _loc1_.seconds;
    }
    _loc3_ = 0;
    while (_loc3_ < 10 && _loc3_ < this._goodList.length) {
      if (this._dataList == null || _loc3_ >= this._dataList.length || this._dataList[_loc3_] == null) {
        _loc4_ = "MyName";
      }
      else {
        _loc4_ = this._dataList[_loc3_].Nickname;
      }
      this._itemList[_loc3_].update(_loc3_, _loc4_, this._goodList[_loc3_]);
      _loc3_++;
    }
  }

  __response(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    if (param1.responseCode == FrameEvent.ESC_CLICK || param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      ObjectUtils.disposeObject(this);
    }
  }

  set dataList(param1: any[]) {
    this._dataList = param1;
  }

  show(): void {
    if (RouletteManager.instance.goodList == null) {
      this.creatItemTempleteLoader();
    }
    else {
      this._goodList = RouletteManager.instance.goodList;
      this.updateData();
    }
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  dispose(): void {
    var _loc1_: ReceiveBadLuckItem = null;
    this.removeEvents();
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._bg2) {
      ObjectUtils.disposeObject(this._bg2);
    }
    this._bg2 = null;
    if (this._bg3) {
      ObjectUtils.disposeObject(this._bg3);
    }
    this._bg3 = null;
    if (this._bg4) {
      ObjectUtils.disposeObject(this._bg4);
    }
    this._bg4 = null;
    if (this._bg5) {
      ObjectUtils.disposeObject(this._bg5);
    }
    this._bg5 = null;
    if (this._bg6) {
      ObjectUtils.disposeObject(this._bg6);
    }
    this._bg6 = null;
    if (this._bg7) {
      ObjectUtils.disposeObject(this._bg7);
    }
    this._bg7 = null;
    if (this._titleBit) {
      ObjectUtils.disposeObject(this._titleBit);
    }
    this._titleBit = null;
    for (_loc1_ of $each(this._itemList)) {
      ObjectUtils.disposeObject(_loc1_);
      _loc1_ = null;
    }
    if (this._list) {
      ObjectUtils.disposeObject(this._list);
    }
    this._list = null;
    if (this._panel) {
      ObjectUtils.disposeObject(this._panel);
    }
    this._panel = null;
    super.dispose();
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ReceiveBadLuckAwardFrame, "ddt.view.caddyII.badLuck.ReceiveBadLuckAwardFrame", {
  fields(this: ReceiveBadLuckAwardFrame) {
    this._bg ??= null;
    this._bg2 ??= null;
    this._bg3 ??= null;
    this._bg4 ??= null;
    this._bg5 ??= null;
    this._bg6 ??= null;
    this._bg7 ??= null;
    this._titleBit ??= null;
    this._list ??= null;
    this._panel ??= null;
    this._itemList ??= null;
    this._goodList ??= null;
    this._dataList ??= null;
  },
  describe: "a:dataList:__AS3__.vec::Vector.<Object>:writeonly",
});
