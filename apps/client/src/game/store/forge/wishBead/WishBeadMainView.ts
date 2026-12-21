// Gerado de `store/forge/wishBead/WishBeadMainView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { WishBeadBagListView } from "./WishBeadBagListView";
import { WishBeadLeftDragSprite } from "./WishBeadLeftDragSprite";
import { WishBeadRightDragSprite } from "./WishBeadRightDragSprite";
import { WishBeadItemCell } from "./WishBeadItemCell";
import { WishBeadEquipCell } from "./WishBeadEquipCell";
import { BagInfo } from "../../../ddt/data/BagInfo";
import { Shape } from "@ddt/flash/display/Shape";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { WishBeadManager } from "./WishBeadManager";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { Point } from "@ddt/flash/geom/Point";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { CellEvent } from "../../../ddt/events/CellEvent";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../../../ddt/events/CrazyTankSocketEvent";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { BagEvent } from "../../../ddt/events/BagEvent";
import { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { BaglockedManager } from "../../../baglocked/BaglockedManager";
import { AlertManager } from "../../../com/pickgliss/ui/AlertManager";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { WishBeadEvent } from "./WishBeadEvent";
import { BagCell } from "../../../bagAndInfo/cell/BagCell";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { SelectedCheckButton } from "../../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { SimpleBitmapButton } from "../../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { WishTips } from "./WishTips";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { ScaleFrameImage } from "../../../com/pickgliss/ui/image/ScaleFrameImage";
import type { StoreBagBgWHPoint } from "../../StoreBagBgWHPoint";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";
import type { HelpPrompt } from "../../HelpPrompt";
import type { HelpFrame } from "../../HelpFrame";

export class WishBeadMainView extends Sprite {
  declare _bg: Bitmap;
  declare _bagList: WishBeadBagListView;
  declare _proBagList: WishBeadBagListView;
  declare _leftDrapSprite: WishBeadLeftDragSprite;
  declare _rightDrapSprite: WishBeadRightDragSprite;
  declare _itemCell: WishBeadItemCell;
  declare _equipCell: WishBeadEquipCell;
  declare _continuousBtn: SelectedCheckButton;
  declare _doBtn: SimpleBitmapButton;
  declare _tip: WishTips;
  declare _helpBtn: BaseButton;
  declare _isDispose: boolean;
  declare _equipBagInfo: BagInfo;
  declare msg_txt: ScaleFrameImage;
  declare bagBg: ScaleFrameImage;
  declare _bgShape: Shape;
  declare _bgPoint: StoreBagBgWHPoint;

  constructor() {
    super();
    $init(this);
    this.mouseEnabled = false;
    this.initView();
    this.initEvent();
    this.createAcceptDragSprite();
  }

  initView(): void {
    this.bagBg = ComponentFactory.Instance.creatComponentByStylename("store.bagBG");
    this._bgPoint = ComponentFactory.Instance.creatCustomObject("store.bagBGWHPoint");
    this._bgShape = new Shape();
    this.bagBg.addChild(this._bgShape);
    this.bagBg.x = 368;
    this.bagBg.y = 15;
    this.addChild(this.bagBg);
    this._bgShape.graphics.clear();
    this._bgShape.graphics.beginFill(int(this._bgPoint.pointArr[0]));
    this._bgShape.graphics.drawRect(Number(this._bgPoint.pointArr[1]), Number(this._bgPoint.pointArr[2]), Number(this._bgPoint.pointArr[3]), Number(this._bgPoint.pointArr[4]));
    this._bgShape.graphics.drawRect(Number(this._bgPoint.pointArr[5]), Number(this._bgPoint.pointArr[6]), Number(this._bgPoint.pointArr[7]), Number(this._bgPoint.pointArr[8]));
    this._bg = ComponentFactory.Instance.creatBitmap("asset.wishBead.leftViewBg");
    this.msg_txt = ComponentFactory.Instance.creatComponentByStylename("store.bagMsg1");
    this.msg_txt.x = 452;
    this.msg_txt.y = 17;
    this.addChild(this.msg_txt);
    this.msg_txt.setFrame(1);
    this._bagList = new WishBeadBagListView(BagInfo.EQUIPBAG, 7, 21);
    PositionUtils.setPos(this._bagList, "wishBeadMainView.bagListPos");
    this.refreshBagList();
    this._proBagList = new WishBeadBagListView(BagInfo.PROPBAG, 7, 21);
    PositionUtils.setPos(this._proBagList, "wishBeadMainView.proBagListPos");
    this._proBagList.setData(WishBeadManager.instance.getWishBeadItemData());
    this._equipCell = new WishBeadEquipCell(0, null, true, new Bitmap(new BitmapData(60, 60, true, 0)), false);
    this._equipCell.BGVisible = false;
    PositionUtils.setPos(this._equipCell, "wishBeadMainView.equipCellPos");
    this._equipCell.setContentSize(68, 68);
    this._equipCell.PicPos = new Point(-3, -5);
    this._itemCell = new WishBeadItemCell(0, null, true, new Bitmap(new BitmapData(60, 60, true, 0)), false);
    PositionUtils.setPos(this._itemCell, "wishBeadMainView.itemCellPos");
    this._itemCell.BGVisible = false;
    this._continuousBtn = ComponentFactory.Instance.creatComponentByStylename("wishBeadMainView.continuousBtn");
    this._doBtn = ComponentFactory.Instance.creatComponentByStylename("wishBeadMainView.doBtn");
    this._doBtn.enable = false;
    var _loc1_: FilterFrameText = ComponentFactory.Instance.creatComponentByStylename("wishBeadMainView.tipTxt");
    _loc1_.text = LanguageMgr.GetTranslation("wishBeadMainView.tipTxt");
    this._helpBtn = ComponentFactory.Instance.creatComponentByStylename("wishBead.NodeBtn");
    this.addChild(this._bg);
    this.addChild(this._bagList);
    this.addChild(this._proBagList);
    this.addChild(this._equipCell);
    this.addChild(this._itemCell);
    this.addChild(_loc1_);
    this.addChild(this._continuousBtn);
    this.addChild(this._doBtn);
    this.addChild(this._helpBtn);
    this._tip = ComponentFactory.Instance.creat("store.forge.wishBead.WishTip");
    LayerManager.Instance.getLayerByType(LayerManager.STAGE_TOP_LAYER).addChild(this._tip);
  }

  hide(): void {
    this.visible = false;
  }

  refreshBagList(): void {
    this._equipBagInfo = WishBeadManager.instance.getCanWishBeadData();
    this._bagList.setData(this._equipBagInfo);
  }

  initEvent(): void {
    this._bagList.addEventListener(CellEvent.ITEM_CLICK, $m(this, "cellClickHandler"), false, 0, true);
    this._bagList.addEventListener(CellEvent.DOUBLE_CLICK, $m(this, "__cellDoubleClick"), false, 0, true);
    this._equipCell.addEventListener(Event.CHANGE, $m(this, "itemEquipChangeHandler"), false, 0, true);
    this._proBagList.addEventListener(CellEvent.ITEM_CLICK, $m(this, "cellClickHandler"), false, 0, true);
    this._proBagList.addEventListener(CellEvent.DOUBLE_CLICK, $m(this, "__cellDoubleClick"), false, 0, true);
    this._itemCell.addEventListener(Event.CHANGE, $m(this, "itemEquipChangeHandler"), false, 0, true);
    this._doBtn.addEventListener(MouseEvent.CLICK, $m(this, "doHandler"), false, 0, true);
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.WISHBEADEQUIP, $m(this, "__showTip"));
    PlayerManager.Instance.Self.PropBag.addEventListener(BagEvent.UPDATE, $m(this, "propInfoChangeHandler"));
    PlayerManager.Instance.Self.Bag.addEventListener(BagEvent.UPDATE, $m(this, "bagInfoChangeHandler"));
    this._helpBtn.addEventListener(MouseEvent.CLICK, $m(this, "__clickHelp"), false, 0, true);
  }

  bagInfoChangeHandler(param1: BagEvent): void {
    var _loc3_: InventoryItemInfo = null;
    var _loc4_: InventoryItemInfo = null;
    var _loc6_: BagInfo = null;
    var _loc2_: Dictionary = param1.changedSlots;
    for (_loc4_ of $each(_loc2_)) {
      _loc3_ = _loc4_;
    }
    if (_loc3_ && !PlayerManager.Instance.Self.Bag.items.get(_loc3_.Place)) {
      if (this._equipCell.info && ($as(this._equipCell.info, InventoryItemInfo)).Place == _loc3_.Place) {
        this._equipCell.info = null;
      }
      else {
        this.refreshBagList();
      }
    }
    else {
      _loc6_ = WishBeadManager.instance.getCanWishBeadData();
      if (_loc6_.items.length != this._equipBagInfo.items.length) {
        this._equipBagInfo = _loc6_;
        this._bagList.setData(this._equipBagInfo);
      }
    }
    var _loc5_: InventoryItemInfo = this._equipCell.itemInfo;
    if (_loc5_ && _loc5_.isGold) {
      this._equipCell.info = null;
      this._equipCell.info = _loc5_;
    }
  }

  __clickHelp(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    param1.stopImmediatePropagation();
    var _loc2_: HelpPrompt = ComponentFactory.Instance.creat("wishBead.wishBeadHelp");
    var _loc3_: HelpFrame = ComponentFactory.Instance.creat("wishBead.helpFrame");
    _loc3_.setView(_loc2_);
    _loc3_.titleText = LanguageMgr.GetTranslation("wishBead.wishBeadHelp.say");
    _loc3_.setButtonPos(174, 442);
    LayerManager.Instance.addToLayer(_loc3_, LayerManager.STAGE_DYANMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  propInfoChangeHandler(param1: BagEvent): void {
    var _loc3_: InventoryItemInfo = null;
    var _loc4_: InventoryItemInfo = null;
    var _loc5_: InventoryItemInfo = null;
    var _loc2_: Dictionary = param1.changedSlots;
    for (_loc4_ of $each(_loc2_)) {
      _loc3_ = _loc4_;
    }
    if (_loc3_ && !PlayerManager.Instance.Self.PropBag.items.get(_loc3_.Place)) {
      if (this._itemCell.info && ($as(this._itemCell.info, InventoryItemInfo)).Place == _loc3_.Place) {
        this._itemCell.info = null;
      }
      else {
        this._proBagList.setData(WishBeadManager.instance.getWishBeadItemData());
      }
    }
    else {
      if (!this._itemCell || !this._itemCell.info) {
        return;
      }
      _loc5_ = $as(this._itemCell.info, InventoryItemInfo);
      if (!PlayerManager.Instance.Self.PropBag.items.get(_loc5_.Place)) {
        this._itemCell.info = null;
      }
      else {
        this._itemCell.setCount(_loc5_.Count);
      }
    }
  }

  __showTip(param1: CrazyTankSocketEvent): void {
    this._tip.isDisplayerTip = true;
    var _loc2_: number = param1.pkg.readInt();
    switch (_loc2_) {
      case 0:
        this._continuousBtn.selected = false;
        this._tip.showSuccess($m(this, "judgeAgain"));
        break;
      case 1:
        this._tip.showFail($m(this, "judgeAgain"));
        break;
      case 5:
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("wishBead.notCanWish"));
        this.judgeDoBtnStatus(false);
        break;
      case 6:
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("wishBead.equipIsGold"));
        this.judgeDoBtnStatus(false);
        break;
      case 8:
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("wishBead.remainTimeShort"));
        this.judgeDoBtnStatus(false);
        break;
      default:
        this.judgeDoBtnStatus(false);
    }
  }

  judgeAgain(): void {
    if (this._isDispose) {
      return;
    }
    if (this._continuousBtn.selected) {
      if (($as(this._itemCell.info, InventoryItemInfo)).Count <= 0) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("wishBead.noBead"));
        return;
      }
      this.sendMess();
    }
    else {
      this.judgeDoBtnStatus(false);
    }
  }

  doHandler(param1: MouseEvent): void {
    var _loc2_: BaseAlerFrame = null;
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    if (!this._equipCell.info) {
      return;
    }
    if (!this._itemCell.info) {
      return;
    }
    if (($as(this._itemCell.info, InventoryItemInfo)).Count <= 0) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("wishBead.noBead"));
      return;
    }
    if (!($as(this._equipCell.info, InventoryItemInfo)).IsBinds) {
      _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.bagII.BagIIView.BindsInfo"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, true, true, LayerManager.BLCAK_BLOCKGOUND);
      _loc2_.moveEnable = false;
      _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "__confirm"), false, 0, true);
    }
    else {
      this.sendMess();
    }
  }

  __confirm(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = $as(param1.currentTarget, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__confirm"));
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      this.sendMess();
    }
  }

  sendMess(): void {
    this._doBtn.enable = false;
    var _loc1_: InventoryItemInfo = $as(this._equipCell.info, InventoryItemInfo);
    var _loc2_: InventoryItemInfo = $as(this._itemCell.info, InventoryItemInfo);
    SocketManager.Instance.out.sendWishBeadEquip(_loc1_.Place, _loc1_.BagType, _loc1_.TemplateID, _loc2_.Place, _loc2_.BagType, _loc2_.TemplateID);
  }

  itemEquipChangeHandler(param1: Event): void {
    this._continuousBtn.selected = false;
    this.judgeDoBtnStatus(true);
  }

  judgeDoBtnStatus(param1: boolean): void {
    if (this._equipCell.info && this._itemCell.info) {
      if (WishBeadManager.instance.getIsEquipMatchWishBead(this._itemCell.info.TemplateID, this._equipCell.info.CategoryID, param1)) {
        this._doBtn.enable = true;
      }
      else {
        this._doBtn.enable = false;
      }
    }
    else {
      this._doBtn.enable = false;
    }
  }

  __cellDoubleClick(param1: CellEvent): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    var _loc2_: string = "";
    if (param1.target == this._proBagList) {
      _loc2_ = WishBeadManager.ITEM_MOVE;
    }
    else {
      _loc2_ = WishBeadManager.EQUIP_MOVE;
    }
    var _loc3_: WishBeadEvent = new WishBeadEvent(_loc2_);
    var _loc4_: BagCell = $as(param1.data, BagCell);
    _loc3_.info = $as(_loc4_.info, InventoryItemInfo);
    _loc3_.moveType = 1;
    WishBeadManager.instance.dispatchEvent(_loc3_);
  }

  cellClickHandler(param1: CellEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: BagCell = $as(param1.data, BagCell);
    _loc2_.dragStart();
  }

  createAcceptDragSprite(): void {
    this._leftDrapSprite = new WishBeadLeftDragSprite();
    this._leftDrapSprite.mouseEnabled = false;
    this._leftDrapSprite.mouseChildren = false;
    this._leftDrapSprite.graphics.beginFill(0, 0);
    this._leftDrapSprite.graphics.drawRect(0, 0, 347, 404);
    this._leftDrapSprite.graphics.endFill();
    PositionUtils.setPos(this._leftDrapSprite, "wishBeadMainView.leftDrapSpritePos");
    this.addChild(this._leftDrapSprite);
    this._rightDrapSprite = new WishBeadRightDragSprite();
    this._rightDrapSprite.mouseEnabled = false;
    this._rightDrapSprite.mouseChildren = false;
    this._rightDrapSprite.graphics.beginFill(0, 0);
    this._rightDrapSprite.graphics.drawRect(0, 0, 374, 407);
    this._rightDrapSprite.graphics.endFill();
    PositionUtils.setPos(this._rightDrapSprite, "wishBeadMainView.rightDrapSpritePos");
    this.addChild(this._rightDrapSprite);
  }

  set visible(param1: boolean) {
    super.visible = param1;
    if (param1) {
      if (!this._isDispose) {
        this.refreshListData();
        PlayerManager.Instance.Self.PropBag.addEventListener(BagEvent.UPDATE, $m(this, "propInfoChangeHandler"));
        PlayerManager.Instance.Self.Bag.addEventListener(BagEvent.UPDATE, $m(this, "bagInfoChangeHandler"));
      }
    }
    else {
      this.clearCellInfo();
      PlayerManager.Instance.Self.PropBag.removeEventListener(BagEvent.UPDATE, $m(this, "propInfoChangeHandler"));
      PlayerManager.Instance.Self.Bag.removeEventListener(BagEvent.UPDATE, $m(this, "bagInfoChangeHandler"));
    }
  }

  clearCellInfo(): void {
    if (this._equipCell) {
      this._equipCell.clearInfo();
    }
    if (this._itemCell) {
      this._itemCell.clearInfo();
    }
  }

  refreshListData(): void {
    if (this._bagList) {
      this.refreshBagList();
    }
    if (this._proBagList) {
      this._proBagList.setData(WishBeadManager.instance.getWishBeadItemData());
    }
  }

  removeEvent(): void {
    this._bagList.removeEventListener(CellEvent.ITEM_CLICK, $m(this, "cellClickHandler"));
    this._bagList.removeEventListener(CellEvent.DOUBLE_CLICK, $m(this, "__cellDoubleClick"));
    this._equipCell.removeEventListener(Event.CHANGE, $m(this, "itemEquipChangeHandler"));
    this._proBagList.removeEventListener(CellEvent.ITEM_CLICK, $m(this, "cellClickHandler"));
    this._proBagList.removeEventListener(CellEvent.DOUBLE_CLICK, $m(this, "__cellDoubleClick"));
    this._itemCell.removeEventListener(Event.CHANGE, $m(this, "itemEquipChangeHandler"));
    this._doBtn.removeEventListener(MouseEvent.CLICK, $m(this, "doHandler"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.WISHBEADEQUIP, $m(this, "__showTip"));
    PlayerManager.Instance.Self.PropBag.removeEventListener(BagEvent.UPDATE, $m(this, "propInfoChangeHandler"));
    PlayerManager.Instance.Self.Bag.removeEventListener(BagEvent.UPDATE, $m(this, "bagInfoChangeHandler"));
    this._helpBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__clickHelp"));
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeAllChildren(this);
    ObjectUtils.disposeObject(this._tip);
    this._tip = null;
    this._bg = null;
    this._bagList = null;
    this._proBagList = null;
    this._leftDrapSprite = null;
    this._rightDrapSprite = null;
    this._itemCell = null;
    this._equipCell = null;
    this._continuousBtn = null;
    this._doBtn = null;
    this._helpBtn = null;
    this._equipBagInfo = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    this._isDispose = true;
  }

  get visible(): any { return super.visible; }
}
$class(WishBeadMainView, "store.forge.wishBead.WishBeadMainView", {
  implements: [Disposeable],
  fields(this: WishBeadMainView) {
    this._bg ??= null;
    this._bagList ??= null;
    this._proBagList ??= null;
    this._leftDrapSprite ??= null;
    this._rightDrapSprite ??= null;
    this._itemCell ??= null;
    this._equipCell ??= null;
    this._continuousBtn ??= null;
    this._doBtn ??= null;
    this._tip ??= null;
    this._helpBtn ??= null;
    this._isDispose = false;
    this._equipBagInfo ??= null;
    this.msg_txt ??= null;
    this.bagBg ??= null;
    this._bgShape ??= null;
    this._bgPoint ??= null;
  },
  describe: "v:msg_txt:com.pickgliss.ui.image::ScaleFrameImage;a:visible:Boolean:writeonly",
});
