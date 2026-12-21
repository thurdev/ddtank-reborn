// Gerado de `ddt/view/caddyII/CaddyViewII.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $m, int } from "@ddt/flash/as3";
import { RightView } from "./RightView";
import { CaddyTurn } from "./CaddyTurn";
import { BuffTipInfo } from "../tips/BuffTipInfo";
import { BuffInfo } from "../../data/BuffInfo";
import { EquipType } from "../../data/EquipType";
import { CaddyModel } from "./CaddyModel";
import { PlayerManager } from "../../manager/PlayerManager";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { SharedManager } from "../../manager/SharedManager";
import { LanguageMgr } from "../../manager/LanguageMgr";
import { DictionaryEvent } from "../../../road7th/data/DictionaryEvent";
import { BagEvent } from "../../events/BagEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Event } from "@ddt/flash/events/Event";
import { SoundManager } from "../../manager/SoundManager";
import { ShopCarItemInfo } from "../../data/goods/ShopCarItemInfo";
import { ShopManager } from "../../manager/ShopManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { SetsShopView } from "../../../shop/view/SetsShopView";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { Shape } from "@ddt/flash/display/Shape";
import { CaddyBagView } from "./CaddyBagView";
import { SocketManager } from "../../manager/SocketManager";
import { BagInfo } from "../../data/BagInfo";
import { MessageTipManager } from "../../manager/MessageTipManager";
import { QuickBuyCaddy } from "./QuickBuyCaddy";
import { ChatManager } from "../../manager/ChatManager";
import { CaddyEvent } from "./CaddyEvent";
import { BossBoxManager } from "../../manager/BossBoxManager";
import type { Scale9CornerImage } from "../../../com/pickgliss/ui/image/Scale9CornerImage";
import type { ScaleBitmapImage } from "../../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { LookTrophy } from "./LookTrophy";
import type { InventoryItemInfo } from "../../data/goods/InventoryItemInfo";
import type { SimpleBitmapButton } from "../../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { DictionaryData } from "../../../road7th/data/DictionaryData";
import type { ItemTemplateInfo } from "../../data/goods/ItemTemplateInfo";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { MutipleImage } from "../../../com/pickgliss/ui/image/MutipleImage";
import type { ShopItemInfo } from "../../data/goods/ShopItemInfo";
import type { Point } from "@ddt/flash/geom/Point";
import type { BoxGoodsTempInfo } from "../../data/box/BoxGoodsTempInfo";

export class CaddyViewII extends RightView {
  declare _bg: Scale9CornerImage;
  declare _gridBGI: ScaleBitmapImage;
  declare _gridBGII: ScaleBitmapImage;
  declare _lookBtn: BaseButton;
  declare _openBtn: BaseButton;
  declare _keyBtn: BaseButton;
  declare _boxBtn: BaseButton;
  declare _goodsNameTxt: FilterFrameText;
  declare _keyNumberTxt: FilterFrameText;
  declare _boxNumberTxt: FilterFrameText;
  declare _lookTrophy: LookTrophy;
  declare _keyNumber: number;
  declare _boxNumber: number;
  declare _selectedCount: number;
  declare _selectedGoodsInfo: InventoryItemInfo;
  declare _templateIDList: number[];
  declare _turn: CaddyTurn;
  declare _buff: SimpleBitmapButton;
  declare _buffData: DictionaryData;
  declare _tipData: BuffTipInfo;
  declare _buffs: BuffInfo[];
  declare isActive: boolean;

  static readonly NEED_KEY: number = 4;
  static readonly START_TURN: string = "caddy_start_turn";
  static readonly START_MOVE_AFTER_TURN: string = "start_move_after_turn";
  static readonly GOODSNUMBER: number = 30;

  constructor() {
    super();
    this.initView();
    this.initEvents();
  }

  set item(param1: ItemTemplateInfo) {
    if (this._item != param1) {
      this._item = param1;
      if (this._item.TemplateID == EquipType.Gold_Caddy) {
        if (this._turn) {
          this._turn.setCaddyType(CaddyModel.Gold_Caddy);
        }
        this._boxBtn.tipData = this._item.Name;
      }
      else if (this._item.TemplateID == EquipType.Silver_Caddy) {
        if (this._turn) {
          this._turn.setCaddyType(CaddyModel.Silver_Caddy);
        }
        this._boxBtn.tipData = this._item.Name;
      }
      else {
        if (this._turn) {
          this._turn.setCaddyType(CaddyModel.CADDY_TYPE);
        }
        this._boxBtn.tipData = this._item.Name;
      }
      this.boxNumber = PlayerManager.Instance.Self.PropBag.getItemCountByTemplateId(this._item.TemplateID);
    }
  }

  initView(): void {
    var _loc1_: Bitmap = null;
    _loc1_ = ComponentFactory.Instance.creatBitmap("asset.caddy.NodeAsset");
    var _loc2_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.caddy.GoodsNameBG");
    var _loc3_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.caddy.CaddyViewBG");
    var _loc4_: MutipleImage = ComponentFactory.Instance.creatComponentByStylename("caddy.numberBG");
    this._bg = ComponentFactory.Instance.creatComponentByStylename("caddy.rightBG");
    this._gridBGI = ComponentFactory.Instance.creatComponentByStylename("caddy.rightGridBGI");
    this._gridBGII = ComponentFactory.Instance.creatComponentByStylename("caddy.rightGridBGII");
    this._lookBtn = ComponentFactory.Instance.creatComponentByStylename("caddy.LookBtn");
    this._openBtn = ComponentFactory.Instance.creatComponentByStylename("caddy.OpenBtn");
    this._keyBtn = ComponentFactory.Instance.creatComponentByStylename("caddy.KeyBtn");
    this._keyBtn.addChild(this.creatShape());
    this._boxBtn = ComponentFactory.Instance.creatComponentByStylename("caddy.BoxBtn");
    this._boxBtn.addChild(this.creatShape());
    this._goodsNameTxt = ComponentFactory.Instance.creatComponentByStylename("caddy.goodsNameTxt");
    this._keyNumberTxt = ComponentFactory.Instance.creatComponentByStylename("caddy.keyNumberTxt");
    this._boxNumberTxt = ComponentFactory.Instance.creatComponentByStylename("caddy.boxNumberTxt");
    this._turn = ComponentFactory.Instance.creatCustomObject("caddy.CaddyTurn", [this._goodsNameTxt]);
    this._lookTrophy = ComponentFactory.Instance.creatCustomObject("caddyII.LookTrophy");
    this._autoCheck = ComponentFactory.Instance.creatComponentByStylename("AutoOpenButton");
    this._autoCheck.selected = SharedManager.Instance.autoCaddy;
    this._buff = ComponentFactory.Instance.creatComponentByStylename("buybuffBtnI");
    this._buffData = PlayerManager.Instance.Self.buffInfo;
    this._buff.tipData = this.upBuff();
    this.addChild(this._bg);
    this.addChild(this._gridBGI);
    this.addChild(this._gridBGII);
    this.addChild(_loc1_);
    this.addChild(_loc3_);
    this.addChild(_loc2_);
    this.addChild(_loc4_);
    this.addChild(this._lookBtn);
    this.addChild(this._openBtn);
    this.addChild(this._keyBtn);
    this.addChild(this._boxBtn);
    this.addChild(this._goodsNameTxt);
    this.addChild(this._keyNumberTxt);
    this.addChild(this._boxNumberTxt);
    this.addChild(this._turn);
    this.addChild(this._autoCheck);
    this.addChild(this._buff);
    this._keyBtn.tipData = LanguageMgr.GetTranslation("tank.view.caddy.quickBuyKey");
    this._boxBtn.tipData = LanguageMgr.GetTranslation("tank.view.caddy.quickBoxKey");
    this.keyNumber = PlayerManager.Instance.Self.PropBag.getItemCountByTemplateId(EquipType.CADDY_KEY);
    this.boxNumber = PlayerManager.Instance.Self.PropBag.getItemCountByTemplateId(EquipType.CADDY);
  }

  __addBuff(param1: DictionaryEvent): void {
    this.isActive = false;
    this._buff.tipData = this.upBuff();
  }

  upBuff(): BuffTipInfo {
    var _loc1_: BuffInfo = null;
    this._buffs = [];
    for (_loc1_ of $each(PlayerManager.Instance.Self.buffInfo)) {
      switch (_loc1_.Type) {
        case BuffInfo.Caddy_Good:
        case BuffInfo.Save_Life:
        case BuffInfo.Agility:
        case BuffInfo.ReHealth:
        case BuffInfo.Train_Good:
        case BuffInfo.Level_Try:
        case BuffInfo.Card_Get:
          this._buffs.push(_loc1_);
          this.isActive = true;
          break;
      }
    }
    this._tipData.isActive = this.isActive;
    this._tipData.describe = !!this.isActive ? "" : LanguageMgr.GetTranslation("tank.view.buff.PayBuff.Note");
    this._tipData.name = LanguageMgr.GetTranslation("tank.view.buff.PayBuff.Name");
    this._tipData.isFree = false;
    this._tipData.linkBuffs = this._buffs;
    return this._tipData;
  }

  initEvents(): void {
    PlayerManager.Instance.Self.PropBag.addEventListener(BagEvent.UPDATE, $m(this, "_bagUpdate"));
    this._lookBtn.addEventListener(MouseEvent.CLICK, $m(this, "_look"));
    this._openBtn.addEventListener(MouseEvent.CLICK, $m(this, "__openClick"));
    this._keyBtn.addEventListener(MouseEvent.CLICK, $m(this, "_buyKey"));
    this._keyBtn.addEventListener(MouseEvent.MOUSE_MOVE, $m(this, "__quickBuyMouseOver"));
    this._keyBtn.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__quickBuyMouseOut"));
    this._boxBtn.addEventListener(MouseEvent.CLICK, $m(this, "_buyBox"));
    this._boxBtn.addEventListener(MouseEvent.MOUSE_MOVE, $m(this, "__quickBuyMouseOver"));
    this._boxBtn.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__quickBuyMouseOut"));
    this._turn.addEventListener(CaddyTurn.TURN_COMPLETE, $m(this, "_turnComplete"));
    this._autoCheck.addEventListener(Event.SELECT, $m(this, "__selectedChanged"));
    this._buff.addEventListener(MouseEvent.CLICK, $m(this, "__buyBuff"));
    this._buffData.addEventListener(DictionaryEvent.ADD, $m(this, "__addBuff"));
    this._buffData.addEventListener(DictionaryEvent.REMOVE, $m(this, "__addBuff"));
    this._buffData.addEventListener(DictionaryEvent.UPDATE, $m(this, "__addBuff"));
  }

  __selectedChanged(param1: Event): void {
    SoundManager.instance.play("008");
    SharedManager.Instance.autoCaddy = this._autoCheck.selected;
  }

  __quickBuyMouseOut(param1: MouseEvent): void {
    if (param1.currentTarget != this._keyBtn) {
      if (param1.currentTarget == this._boxBtn) {}
    }
  }

  __quickBuyMouseOver(param1: MouseEvent): void {
    if (param1.currentTarget != this._keyBtn) {
      if (param1.currentTarget == this._boxBtn) {}
    }
  }

  removeEvents(): void {
    PlayerManager.Instance.Self.PropBag.removeEventListener(BagEvent.UPDATE, $m(this, "_bagUpdate"));
    this._lookBtn.removeEventListener(MouseEvent.CLICK, $m(this, "_look"));
    this._openBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__openClick"));
    this._keyBtn.removeEventListener(MouseEvent.CLICK, $m(this, "_buyKey"));
    this._keyBtn.removeEventListener(MouseEvent.MOUSE_MOVE, $m(this, "__quickBuyMouseOver"));
    this._keyBtn.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__quickBuyMouseOut"));
    this._boxBtn.removeEventListener(MouseEvent.MOUSE_MOVE, $m(this, "__quickBuyMouseOver"));
    this._boxBtn.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__quickBuyMouseOut"));
    this._turn.removeEventListener(CaddyTurn.TURN_COMPLETE, $m(this, "_turnComplete"));
    this._autoCheck.removeEventListener(Event.SELECT, $m(this, "__selectedChanged"));
    this._buff.removeEventListener(MouseEvent.CLICK, $m(this, "__buyBuff"));
    if (this._buffData) {
      this._buffData.removeEventListener(DictionaryEvent.ADD, $m(this, "__addBuff"));
      this._buffData.removeEventListener(DictionaryEvent.REMOVE, $m(this, "__addBuff"));
      this._buffData.removeEventListener(DictionaryEvent.UPDATE, $m(this, "__addBuff"));
    }
  }

  __buyBuff(param1: MouseEvent): void {
    var _loc3_: ShopItemInfo = null;
    var _loc4_: ShopCarItemInfo = null;
    SoundManager.instance.play("008");
    var _loc2_: any[] = [];
    _loc3_ = ShopManager.Instance.getGoodsByTemplateID(EquipType.Caddy_Good);
    _loc4_ = new ShopCarItemInfo(_loc3_.ShopID, _loc3_.TemplateID);
    ObjectUtils.copyProperties(_loc4_, _loc3_);
    _loc2_.push(_loc4_);
    _loc3_ = ShopManager.Instance.getGoodsByTemplateID(EquipType.Save_Life);
    _loc4_ = new ShopCarItemInfo(_loc3_.ShopID, _loc3_.TemplateID);
    ObjectUtils.copyProperties(_loc4_, _loc3_);
    _loc2_.push(_loc4_);
    _loc3_ = ShopManager.Instance.getGoodsByTemplateID(EquipType.Agility_Get);
    _loc4_ = new ShopCarItemInfo(_loc3_.ShopID, _loc3_.TemplateID);
    ObjectUtils.copyProperties(_loc4_, _loc3_);
    _loc2_.push(_loc4_);
    _loc3_ = ShopManager.Instance.getGoodsByTemplateID(EquipType.ReHealth);
    _loc4_ = new ShopCarItemInfo(_loc3_.ShopID, _loc3_.TemplateID);
    ObjectUtils.copyProperties(_loc4_, _loc3_);
    _loc2_.push(_loc4_);
    _loc3_ = ShopManager.Instance.getGoodsByTemplateID(EquipType.Train_Good);
    _loc4_ = new ShopCarItemInfo(_loc3_.ShopID, _loc3_.TemplateID);
    ObjectUtils.copyProperties(_loc4_, _loc3_);
    _loc2_.push(_loc4_);
    _loc3_ = ShopManager.Instance.getGoodsByTemplateID(EquipType.Level_Try);
    _loc4_ = new ShopCarItemInfo(_loc3_.ShopID, _loc3_.TemplateID);
    ObjectUtils.copyProperties(_loc4_, _loc3_);
    _loc2_.push(_loc4_);
    _loc3_ = ShopManager.Instance.getGoodsByTemplateID(EquipType.Card_Get);
    _loc4_ = new ShopCarItemInfo(_loc3_.ShopID, _loc3_.TemplateID);
    ObjectUtils.copyProperties(_loc4_, _loc3_);
    _loc2_.push(_loc4_);
    var _loc5_: SetsShopView = new SetsShopView();
    _loc5_.initialize(_loc2_);
    LayerManager.Instance.addToLayer(_loc5_, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  creatShape(param1: number = 100, param2: number = 25): Shape {
    param1 = +param1; param2 = +param2;
    var _loc3_: Point = ComponentFactory.Instance.creatCustomObject("caddy.QuickBuyBtn.ButtonSize");
    var _loc4_: Shape = new Shape();
    _loc4_.graphics.beginFill(16777215, 0);
    _loc4_.graphics.drawRect(0, 0, _loc3_.x, _loc3_.y);
    _loc4_.graphics.endFill();
    return _loc4_;
  }

  _bagUpdate(param1: BagEvent): void {
    this.keyNumber = PlayerManager.Instance.Self.PropBag.getItemCountByTemplateId(EquipType.CADDY_KEY);
    this.boxNumber = PlayerManager.Instance.Self.PropBag.getItemCountByTemplateId(this._item.TemplateID);
  }

  _look(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (EquipType.isCaddy(this._item)) {
      this._lookTrophy.show(CaddyModel.instance.getCaddyTrophy(this._item.TemplateID));
    }
    else if (!EquipType.isBead(this._item)) {
      if (EquipType.isOfferPackage(this._item)) {}
    }
  }

  __openClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.openBoxImp();
  }

  hasKey(): boolean {
    var _loc1_: BuffInfo = PlayerManager.Instance.Self.getBuff(BuffInfo.Caddy_Good);
    if (_loc1_ != null && _loc1_.ValidCount > 0) {
      return this.keyNumber + 1 >= CaddyViewII.NEED_KEY;
    }
    return this.keyNumber >= CaddyViewII.NEED_KEY;
  }

  openBoxImp(): void {
    var _loc1_: boolean = this.hasKey();
    if (this.boxNumber >= 1 && _loc1_) {
      if (CaddyModel.instance.bagInfo.itemNumber < CaddyBagView.SUM_NUMBER) {
        this._openBtn.enable = false;
      }
      this.getRandomTempId();
      SocketManager.Instance.out.sendRouletteBox(BagInfo.CADDYBAG, -1, this._item.TemplateID);
    }
    else if (!_loc1_) {
      this._quickBuy();
    }
    else if (this.boxNumber < 1) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.caddy.EmptyBox", this._item.Name));
    }
  }

  _quickBuy(): void {
    this._buyKey(null);
  }

  _buyKey(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._showQuickBuy(QuickBuyCaddy.CADDYKEY_NUMBER);
  }

  _buyBox(param1: MouseEvent): void {
    if (EquipType.isCaddyCanBay(this._item)) {
      SoundManager.instance.play("008");
      this._showQuickBuy(QuickBuyCaddy.CADDY_NUMBER);
    }
  }

  _showQuickBuy(param1: number): void {
    param1 |= 0;
    var _loc2_: QuickBuyCaddy = ComponentFactory.Instance.creatCustomObject("caddy.QuickBuyCaddy");
    _loc2_.show(param1);
  }

  _turnComplete(param1: Event): void {
    this.dispatchEvent(new Event(CaddyViewII.START_MOVE_AFTER_TURN));
  }

  againImp(): void {
    ChatManager.Instance.sysChatYellow(LanguageMgr.GetTranslation("tank.view.caddy.showChat", this._selectedGoodsInfo.Name + "x" + this._selectedGoodsInfo.Count));
  }

  again(): void {
    this._openBtn.enable = true;
    this._turn.again();
    ChatManager.Instance.sysChatYellow(LanguageMgr.GetTranslation("tank.view.caddy.showChat", this._selectedGoodsInfo.Name + "x" + this._selectedGoodsInfo.Count));
    if (SharedManager.Instance.autoCaddy) {
      if (CaddyModel.instance.bagInfo.itemNumber >= CaddyBagView.SUM_NUMBER) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.caddy.FullBag"));
      }
      else if (this.keyNumber < CaddyViewII.NEED_KEY) {
        this._quickBuy();
      }
      else if (this.boxNumber < 1) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.caddy.EmptyBox", this._item.Name));
      }
      else {
        this.openBoxImp();
      }
    }
  }

  set keyNumber(param1: number) {
    param1 |= 0;
    this._keyNumber = param1;
    this._keyNumberTxt.text = String(this._keyNumber);
  }

  get keyNumber(): number {
    return this._keyNumber;
  }

  set boxNumber(param1: number) {
    param1 |= 0;
    this._boxNumber = param1;
    this._boxNumberTxt.text = String(this._boxNumber);
  }

  get boxNumber(): number {
    return this._boxNumber;
  }

  setSelectGoodsInfo(param1: InventoryItemInfo): void {
    this._openBtn.enable = false;
    this._selectedGoodsInfo = param1;
    this._startTurn();
    this._turn.setTurnInfo(this._selectedGoodsInfo, this._templateIDList);
    this._turn.start(this._item);
  }

  _startTurn(): void {
    var _loc1_: CaddyEvent = new CaddyEvent(CaddyViewII.START_TURN);
    _loc1_.info = this._selectedGoodsInfo;
    this.dispatchEvent(_loc1_);
  }

  getRandomTempId(): void {
    var _loc8_: number = 0;
    var _loc1_: BoxGoodsTempInfo[] = BossBoxManager.instance.caddyBoxGoodsInfo;
    this._templateIDList = [];
    var _loc3_: number = int(Math.floor(_loc1_.length / CaddyViewII.GOODSNUMBER));
    var _loc4_: number = int(Math.floor(Math.random() * _loc3_));
    _loc4_ = _loc4_ == 0 ? int(int(1)) : int(int(_loc4_));
    var _loc5_: number = 1;
    while (_loc5_ <= CaddyViewII.GOODSNUMBER) {
      if (_loc4_ * _loc5_ < _loc1_.length) {
        this._templateIDList.push(_loc1_[_loc4_ * _loc5_].TemplateId);
      }
      _loc5_++;
    }
    var _loc6_: number = 0;
    var _loc7_: number = 0;
    while (_loc7_ < this._templateIDList.length) {
      _loc8_ = int(Math.floor(Math.random() * this._templateIDList.length));
      _loc6_ = this._templateIDList[_loc7_];
      this._templateIDList[_loc7_] = this._templateIDList[_loc8_];
      this._templateIDList[_loc8_] = _loc6_;
      _loc7_++;
    }
  }

  get openBtnEnable(): boolean {
    return this._openBtn.enable;
  }

  dispose(): void {
    this.removeEvents();
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._gridBGI) {
      ObjectUtils.disposeObject(this._gridBGI);
    }
    this._gridBGI = null;
    if (this._gridBGII) {
      ObjectUtils.disposeObject(this._gridBGII);
    }
    this._gridBGII = null;
    if (this._lookBtn) {
      ObjectUtils.disposeObject(this._lookBtn);
    }
    this._lookBtn = null;
    if (this._openBtn) {
      ObjectUtils.disposeObject(this._openBtn);
    }
    this._openBtn = null;
    if (this._goodsNameTxt) {
      ObjectUtils.disposeObject(this._goodsNameTxt);
    }
    this._goodsNameTxt = null;
    if (this._keyNumberTxt) {
      ObjectUtils.disposeObject(this._keyNumberTxt);
    }
    this._keyNumberTxt = null;
    if (this._boxNumberTxt) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._boxNumberTxt = null;
    if (this._lookTrophy) {
      ObjectUtils.disposeObject(this._lookTrophy);
    }
    this._lookTrophy = null;
    if (this._turn) {
      ObjectUtils.disposeObject(this._turn);
    }
    this._turn = null;
    if (this._keyBtn) {
      ObjectUtils.disposeObject(this._keyBtn);
    }
    this._keyBtn = null;
    if (this._boxBtn) {
      ObjectUtils.disposeObject(this._boxBtn);
    }
    this._boxBtn = null;
    if (this._buff) {
      ObjectUtils.disposeObject(this._buff);
    }
    this._buff = null;
    ObjectUtils.disposeObject(this._autoCheck);
    this._autoCheck = null;
    this._item = null;
    this._selectedGoodsInfo = null;
    this._templateIDList = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get item(): any { return super.item; }
}
$class(CaddyViewII, "ddt.view.caddyII.CaddyViewII", {
  fields(this: CaddyViewII) {
    this._bg ??= null;
    this._gridBGI ??= null;
    this._gridBGII ??= null;
    this._lookBtn ??= null;
    this._openBtn ??= null;
    this._keyBtn ??= null;
    this._boxBtn ??= null;
    this._goodsNameTxt ??= null;
    this._keyNumberTxt ??= null;
    this._boxNumberTxt ??= null;
    this._lookTrophy ??= null;
    this._keyNumber ??= 0;
    this._boxNumber ??= 0;
    this._selectedCount ??= 0;
    this._selectedGoodsInfo ??= null;
    this._templateIDList ??= null;
    this._turn ??= null;
    this._buff ??= null;
    this._buffData ??= null;
    this._tipData ??= null;
    this._buffs ??= null;
    this.isActive = false;
    this._tipData = new BuffTipInfo();
  },
  describe: "a:item:ddt.data.goods::ItemTemplateInfo:writeonly;a:keyNumber:int:readwrite;a:boxNumber:int:readwrite;a:openBtnEnable:Boolean:readonly",
});
