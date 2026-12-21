// Gerado de `texpSystem/view/TexpView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $keys, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { SelectedButtonGroup } from "../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { BuffTipInfo } from "../../ddt/view/tips/BuffTipInfo";
import { BuffInfo } from "../../ddt/data/BuffInfo";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { TexpManager } from "../controller/TexpManager";
import { TexpType } from "../data/TexpType";
import { EquipType } from "../../ddt/data/EquipType";
import { PayBuffButton } from "../../ddt/view/buff/buffButton/PayBuffButton";
import { DictionaryEvent } from "../../road7th/data/DictionaryEvent";
import { BagEvent } from "../../ddt/events/BagEvent";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { TexpEvent } from "../TexpEvent";
import { ShopCarItemInfo } from "../../ddt/data/goods/ShopCarItemInfo";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ShopManager } from "../../ddt/manager/ShopManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { SetsShopView } from "../../shop/view/SetsShopView";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { KeyboardShortcutsManager } from "../../ddt/manager/KeyboardShortcutsManager";
import { ShopBugleView } from "../../shop/view/ShopBugleView";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import type { Scale9CornerImage } from "../../com/pickgliss/ui/image/Scale9CornerImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { TexpCell } from "./TexpCell";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { SelectedButton } from "../../com/pickgliss/ui/controls/SelectedButton";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { TexpBuyButton } from "./TexpBuyButton";
import type { Frame } from "../../com/pickgliss/ui/controls/Frame";
import type { DictionaryData } from "../../road7th/data/DictionaryData";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { TextButton } from "../../com/pickgliss/ui/controls/TextButton";
import type { Point } from "@ddt/flash/geom/Point";
import type { ShopItemInfo } from "../../ddt/data/goods/ShopItemInfo";
import type { TexpInfo } from "../data/TexpInfo";

export class TexpView extends Sprite {
  declare _bg1: Scale9CornerImage;
  declare _bg2: Scale9CornerImage;
  declare _bg3: Scale9CornerImage;
  declare _bg4: Bitmap;
  declare _txtBg1: Bitmap;
  declare _txtBg2: Bitmap;
  declare _bmpLine: Bitmap;
  declare _texpCell: TexpCell;
  declare _lblTexpName: FilterFrameText;
  declare _lblTexpExp: FilterFrameText;
  declare _lblCurrLv: FilterFrameText;
  declare _lblCurrEffect: FilterFrameText;
  declare _lblUpEffect: FilterFrameText;
  declare _lblCurrExp: FilterFrameText;
  declare _lblUpExp: FilterFrameText;
  declare _txtCurrLv: FilterFrameText;
  declare _txtCurrEffect: FilterFrameText;
  declare _txtUpEffect: FilterFrameText;
  declare _txtCurrExp: FilterFrameText;
  declare _txtUpExp: FilterFrameText;
  declare _sbtnGroup: SelectedButtonGroup;
  declare _sbtnAtt: SelectedButton;
  declare _sbtnHp: SelectedButton;
  declare _sbtnLuk: SelectedButton;
  declare _sbtnDef: SelectedButton;
  declare _sbtnSpd: SelectedButton;
  declare _btnTexp: SimpleBitmapButton;
  declare _btnHelp: BaseButton;
  declare _btnBuy: TexpBuyButton;
  declare _helpFrame: Frame;
  declare _buff: SimpleBitmapButton;
  declare _buffData: DictionaryData;
  declare _tipData: BuffTipInfo;
  declare _buffs: BuffInfo[];
  declare isActive: boolean;
  declare _bgHelp: Scale9CornerImage;
  declare _content: MovieClip;
  declare _btnOk: TextButton;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this._buffData = PlayerManager.Instance.Self.buffInfo;
    this._bg1 = ComponentFactory.Instance.creatComponentByStylename("texpSystem.bg1");
    this.addChild(this._bg1);
    this._bg2 = ComponentFactory.Instance.creatComponentByStylename("texpSystem.bg2");
    this.addChild(this._bg2);
    this._bg3 = ComponentFactory.Instance.creatComponentByStylename("texpSystem.bg3");
    this.addChild(this._bg3);
    this._bg4 = ComponentFactory.Instance.creatBitmap("asset.texpSystem.bg4");
    this.addChild(this._bg4);
    this._txtBg1 = ComponentFactory.Instance.creatBitmap("asset.texpSystem.txtBg");
    PositionUtils.setPos(this._txtBg1, "texpSystem.posTxtBg1");
    this.addChild(this._txtBg1);
    this._txtBg2 = ComponentFactory.Instance.creatBitmap("asset.texpSystem.txtBg");
    PositionUtils.setPos(this._txtBg2, "texpSystem.posTxtBg2");
    this.addChild(this._txtBg2);
    this._bmpLine = ComponentFactory.Instance.creatBitmap("asset.texpSystem.line");
    this.addChild(this._bmpLine);
    this._texpCell = ComponentFactory.Instance.creatCustomObject("texpSystem.texpCell");
    this.addChild(this._texpCell);
    this._lblTexpName = ComponentFactory.Instance.creatComponentByStylename("texpSystem.lblTexpName");
    this.addChild(this._lblTexpName);
    this._lblTexpExp = ComponentFactory.Instance.creatComponentByStylename("texpSystem.lblTexpExp");
    this._lblTexpExp.text = LanguageMgr.GetTranslation("texpSystem.view.TexpView.texpExp");
    this.addChild(this._lblTexpExp);
    this._lblCurrLv = ComponentFactory.Instance.creatComponentByStylename("texpSystem.lblCurrentLv");
    this._lblCurrLv.text = LanguageMgr.GetTranslation("texpSystem.view.TexpView.currLv");
    this.addChild(this._lblCurrLv);
    this._lblCurrEffect = ComponentFactory.Instance.creatComponentByStylename("texpSystem.lblCurrentEffect");
    this._lblCurrEffect.text = LanguageMgr.GetTranslation("texpSystem.view.TexpView.currEffect");
    this.addChild(this._lblCurrEffect);
    this._lblUpEffect = ComponentFactory.Instance.creatComponentByStylename("texpSystem.lblUpEffect");
    this._lblUpEffect.text = LanguageMgr.GetTranslation("texpSystem.view.TexpView.upEffect");
    this.addChild(this._lblUpEffect);
    this._lblCurrExp = ComponentFactory.Instance.creatComponentByStylename("texpSystem.lblCurrentExp");
    this._lblCurrExp.text = LanguageMgr.GetTranslation("texpSystem.view.TexpView.currExp");
    this.addChild(this._lblCurrExp);
    this._lblUpExp = ComponentFactory.Instance.creatComponentByStylename("texpSystem.lblUpExp");
    this._lblUpExp.text = LanguageMgr.GetTranslation("texpSystem.view.TexpView.upExp");
    this.addChild(this._lblUpExp);
    this._txtCurrLv = ComponentFactory.Instance.creatComponentByStylename("texpSystem.txtCurrLv");
    this.addChild(this._txtCurrLv);
    this._txtCurrEffect = ComponentFactory.Instance.creatComponentByStylename("texpSystem.txtCurrEffect");
    this.addChild(this._txtCurrEffect);
    this._txtUpEffect = ComponentFactory.Instance.creatComponentByStylename("texpSystem.txtUpEffect");
    this.addChild(this._txtUpEffect);
    this._txtCurrExp = ComponentFactory.Instance.creatComponentByStylename("texpSystem.txtCurrExp");
    this.addChild(this._txtCurrExp);
    this._txtUpExp = ComponentFactory.Instance.creatComponentByStylename("texpSystem.txtUpExp");
    this.addChild(this._txtUpExp);
    this._sbtnGroup = new SelectedButtonGroup();
    this._sbtnHp = ComponentFactory.Instance.creatComponentByStylename("texpSystem.hp");
    this._sbtnHp.tipData = LanguageMgr.GetTranslation("texpSystem.view.TexpView.texpTip", TexpManager.Instance.getName(TexpType.HP));
    this._sbtnGroup.addSelectItem(this._sbtnHp);
    this.addChild(this._sbtnHp);
    this._sbtnAtt = ComponentFactory.Instance.creatComponentByStylename("texpSystem.att");
    this._sbtnAtt.tipData = LanguageMgr.GetTranslation("texpSystem.view.TexpView.texpTip", TexpManager.Instance.getName(TexpType.ATT));
    this._sbtnGroup.addSelectItem(this._sbtnAtt);
    this.addChild(this._sbtnAtt);
    this._sbtnDef = ComponentFactory.Instance.creatComponentByStylename("texpSystem.def");
    this._sbtnDef.tipData = LanguageMgr.GetTranslation("texpSystem.view.TexpView.texpTip", TexpManager.Instance.getName(TexpType.DEF));
    this._sbtnGroup.addSelectItem(this._sbtnDef);
    this.addChild(this._sbtnDef);
    this._sbtnSpd = ComponentFactory.Instance.creatComponentByStylename("texpSystem.spd");
    this._sbtnSpd.tipData = LanguageMgr.GetTranslation("texpSystem.view.TexpView.texpTip", TexpManager.Instance.getName(TexpType.SPD));
    this._sbtnGroup.addSelectItem(this._sbtnSpd);
    this.addChild(this._sbtnSpd);
    this._sbtnLuk = ComponentFactory.Instance.creatComponentByStylename("texpSystem.luk");
    this._sbtnLuk.tipData = LanguageMgr.GetTranslation("texpSystem.view.TexpView.texpTip", TexpManager.Instance.getName(TexpType.LUK));
    this._sbtnGroup.addSelectItem(this._sbtnLuk);
    this.addChild(this._sbtnLuk);
    this._btnTexp = ComponentFactory.Instance.creatComponentByStylename("texpSystem.btnTexp");
    this.addChild(this._btnTexp);
    this._btnBuy = ComponentFactory.Instance.creat("texpSystem.btnBuy");
    this._btnBuy.setup(EquipType.TEXP_LV_II);
    this.addChild(this._btnBuy);
    this._btnHelp = ComponentFactory.Instance.creatComponentByStylename("texpSystem.btnHelp");
    this.addChild(this._btnHelp);
    this._buff = ComponentFactory.Instance.creatComponentByStylename("buybuffBtnI");
    var _loc1_: Point = ComponentFactory.Instance.creatCustomObject("buybuffBtnPos");
    this.addChild(this._buff);
    this._buff.x = _loc1_.x;
    this._buff.y = _loc1_.y;
    this._sbtnGroup.selectIndex = -1;
  }

  refresh(): void {
    var _loc1_: BuffInfo = null;
    this.upBuff();
    for (_loc1_ of $each(this._buffs)) {
      (this._buff as typeof this._buff & PayBuffButton).addBuff(_loc1_);
    }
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

  initEvent(): void {
    PlayerManager.Instance.Self.StoreBag.addEventListener(BagEvent.UPDATE, $m(this, "__updateStoreBag"));
    this._sbtnGroup.addEventListener(Event.CHANGE, $m(this, "__changeHandler"));
    this._sbtnAtt.addEventListener(MouseEvent.CLICK, $m(this, "__texpTypeClick"));
    this._sbtnHp.addEventListener(MouseEvent.CLICK, $m(this, "__texpTypeClick"));
    this._sbtnLuk.addEventListener(MouseEvent.CLICK, $m(this, "__texpTypeClick"));
    this._sbtnDef.addEventListener(MouseEvent.CLICK, $m(this, "__texpTypeClick"));
    this._sbtnSpd.addEventListener(MouseEvent.CLICK, $m(this, "__texpTypeClick"));
    this._btnTexp.addEventListener(MouseEvent.CLICK, $m(this, "__texpClick"));
    this._btnBuy.addEventListener(MouseEvent.CLICK, $m(this, "__buyClick"));
    this._btnHelp.addEventListener(MouseEvent.CLICK, $m(this, "__helpClick"));
    TexpManager.Instance.addEventListener(TexpEvent.TEXP_HP, $m(this, "__onChange"));
    TexpManager.Instance.addEventListener(TexpEvent.TEXP_ATT, $m(this, "__onChange"));
    TexpManager.Instance.addEventListener(TexpEvent.TEXP_DEF, $m(this, "__onChange"));
    TexpManager.Instance.addEventListener(TexpEvent.TEXP_SPD, $m(this, "__onChange"));
    TexpManager.Instance.addEventListener(TexpEvent.TEXP_LUK, $m(this, "__onChange"));
    this._buff.addEventListener(MouseEvent.CLICK, $m(this, "__buyBuff"));
    this._buffData.addEventListener(DictionaryEvent.ADD, $m(this, "__addBuff"));
    this._buffData.addEventListener(DictionaryEvent.REMOVE, $m(this, "__addBuff"));
    this._buffData.addEventListener(DictionaryEvent.UPDATE, $m(this, "__addBuff"));
  }

  removeEvent(): void {
    PlayerManager.Instance.Self.StoreBag.removeEventListener(BagEvent.UPDATE, $m(this, "__updateStoreBag"));
    this._sbtnGroup.removeEventListener(Event.CHANGE, $m(this, "__changeHandler"));
    this._sbtnAtt.removeEventListener(MouseEvent.CLICK, $m(this, "__texpTypeClick"));
    this._sbtnHp.removeEventListener(MouseEvent.CLICK, $m(this, "__texpTypeClick"));
    this._sbtnLuk.removeEventListener(MouseEvent.CLICK, $m(this, "__texpTypeClick"));
    this._sbtnDef.removeEventListener(MouseEvent.CLICK, $m(this, "__texpTypeClick"));
    this._sbtnSpd.removeEventListener(MouseEvent.CLICK, $m(this, "__texpTypeClick"));
    this._btnTexp.removeEventListener(MouseEvent.CLICK, $m(this, "__texpClick"));
    this._btnBuy.removeEventListener(MouseEvent.CLICK, $m(this, "__buyClick"));
    this._btnHelp.removeEventListener(MouseEvent.CLICK, $m(this, "__helpClick"));
    TexpManager.Instance.removeEventListener(TexpEvent.TEXP_HP, $m(this, "__onChange"));
    TexpManager.Instance.removeEventListener(TexpEvent.TEXP_ATT, $m(this, "__onChange"));
    TexpManager.Instance.removeEventListener(TexpEvent.TEXP_DEF, $m(this, "__onChange"));
    TexpManager.Instance.removeEventListener(TexpEvent.TEXP_SPD, $m(this, "__onChange"));
    TexpManager.Instance.removeEventListener(TexpEvent.TEXP_LUK, $m(this, "__onChange"));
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

  clearInfo(): void {
    SocketManager.Instance.out.sendClearStoreBag();
    this._texpCell.info = null;
  }

  startShine(): void {
    this._texpCell.startShine();
  }

  stopShine(): void {
    this._texpCell.stopShine();
  }

  __updateStoreBag(param1: BagEvent): void {
    var _loc2_: any = null;
    var _loc3_: number = 0;
    for (_loc2_ of $keys(param1.changedSlots)) {
      _loc3_ = int(_loc2_);
      if (_loc3_ == 0) {
        this._texpCell.info = PlayerManager.Instance.Self.StoreBag.items.get(0);
      }
    }
  }

  __onChange(param1: TexpEvent): void {
    switch (param1.type) {
      case TexpEvent.TEXP_HP:
        if (this._sbtnGroup.selectIndex == TexpType.HP) {
          this.setTexpInfo(this._sbtnGroup.selectIndex);
        }
        break;
      case TexpEvent.TEXP_ATT:
        if (this._sbtnGroup.selectIndex == TexpType.ATT) {
          this.setTexpInfo(this._sbtnGroup.selectIndex);
        }
        break;
      case TexpEvent.TEXP_DEF:
        if (this._sbtnGroup.selectIndex == TexpType.DEF) {
          this.setTexpInfo(this._sbtnGroup.selectIndex);
        }
        break;
      case TexpEvent.TEXP_SPD:
        if (this._sbtnGroup.selectIndex == TexpType.SPD) {
          this.setTexpInfo(this._sbtnGroup.selectIndex);
        }
        break;
      case TexpEvent.TEXP_LUK:
        if (this._sbtnGroup.selectIndex == TexpType.LUK) {
          this.setTexpInfo(this._sbtnGroup.selectIndex);
        }
    }
  }

  __changeHandler(param1: Event): void {
    this.setTexpInfo(this._sbtnGroup.selectIndex);
  }

  __texpTypeClick(param1: MouseEvent): void {
    SoundManager.instance.playButtonSound();
  }

  __texpClick(param1: MouseEvent): void {
    SoundManager.instance.playButtonSound();
    var _loc2_: InventoryItemInfo = $as(this._texpCell.info, InventoryItemInfo);
    if (_loc2_) {
      if (_loc2_.CategoryID != EquipType.TEXP) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("texpSystem.view.TexpCell.typeError"));
        return;
      }
      if (this._sbtnGroup.selectIndex == -1) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("texpSystem.view.TexpCell.selectType"));
        return;
      }
      if (TexpManager.Instance.getLv(TexpManager.Instance.getExp(this._sbtnGroup.selectIndex)) >= PlayerManager.Instance.Self.Grade + 5) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("texpSystem.view.TexpCell.lvToplimit"));
        return;
      }
      SocketManager.Instance.out.sendTexp(this._sbtnGroup.selectIndex, _loc2_.TemplateID, _loc2_.Place);
    }
    else {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("texpSystem.view.TexpCell.empty"));
    }
  }

  __buyClick(param1: MouseEvent): void {
    SoundManager.instance.playButtonSound();
    KeyboardShortcutsManager.Instance.prohibitNewHandBag(false);
    var _loc2_: ShopBugleView = new ShopBugleView(EquipType.TEXP_LV_II);
  }

  __helpClick(param1: MouseEvent): void {
    SoundManager.instance.playButtonSound();
    if (!this._helpFrame) {
      this._helpFrame = ComponentFactory.Instance.creatComponentByStylename("texpSystem.help.main");
      this._helpFrame.titleText = LanguageMgr.GetTranslation("texpSystem.view.TexpView.helpTitle");
      this._helpFrame.addEventListener(FrameEvent.RESPONSE, $m(this, "__helpFrameRespose"));
      this._bgHelp = ComponentFactory.Instance.creatComponentByStylename("texpSystem.help.bgHelp");
      this._content = ComponentFactory.Instance.creatCustomObject("texpSystem.help.content");
      this._btnOk = ComponentFactory.Instance.creatComponentByStylename("texpSystem.help.btnOk");
      this._btnOk.text = LanguageMgr.GetTranslation("ok");
      this._btnOk.addEventListener(MouseEvent.CLICK, $m(this, "__closeHelpFrame"));
      this._helpFrame.addToContent(this._bgHelp);
      this._helpFrame.addToContent(this._content);
      this._helpFrame.addToContent(this._btnOk);
    }
    LayerManager.Instance.addToLayer(this._helpFrame, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.ALPHA_BLOCKGOUND);
  }

  __helpFrameRespose(param1: FrameEvent): void {
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      SoundManager.instance.playButtonSound();
      this._helpFrame.parent.removeChild(this._helpFrame);
    }
  }

  __closeHelpFrame(param1: MouseEvent): void {
    SoundManager.instance.playButtonSound();
    this._helpFrame.parent.removeChild(this._helpFrame);
  }

  setTexpInfo(param1: number): void {
    param1 |= 0;
    var _loc2_: TexpInfo = TexpManager.Instance.getInfo(param1, TexpManager.Instance.getExp(param1));
    this._lblTexpName.text = TexpManager.Instance.getName(param1) + LanguageMgr.GetTranslation("texpSystem.view.TexpView.texp");
    this._txtCurrLv.text = _loc2_.lv.toString();
    this._txtCurrEffect.text = _loc2_.currEffect.toString();
    this._txtUpEffect.text = _loc2_.upEffect.toString();
    this._txtCurrExp.text = _loc2_.currExp.toString();
    this._txtUpExp.text = _loc2_.upExp.toString();
  }

  dispose(): void {
    this.removeEvent();
    this.clearInfo();
    ObjectUtils.disposeAllChildren(this);
    this._bg1 = null;
    this._bg2 = null;
    this._bg3 = null;
    this._bg4 = null;
    this._txtBg1 = null;
    this._txtBg2 = null;
    this._bmpLine = null;
    this._texpCell = null;
    this._lblTexpName = null;
    this._lblTexpExp = null;
    this._lblCurrLv = null;
    this._lblCurrEffect = null;
    this._lblUpEffect = null;
    this._lblCurrExp = null;
    this._lblUpExp = null;
    this._txtCurrLv = null;
    this._txtCurrEffect = null;
    this._txtUpEffect = null;
    this._txtCurrExp = null;
    this._txtUpExp = null;
    this._sbtnGroup = null;
    this._sbtnAtt = null;
    this._sbtnHp = null;
    this._sbtnLuk = null;
    this._sbtnDef = null;
    this._sbtnSpd = null;
    this._btnTexp = null;
    this._btnBuy = null;
    this._btnHelp = null;
    this._buff = null;
    if (this._helpFrame) {
      this._helpFrame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__helpFrameRespose"));
      this._btnOk.removeEventListener(MouseEvent.CLICK, $m(this, "__closeHelpFrame"));
      ObjectUtils.disposeObject(this._bgHelp);
      ObjectUtils.disposeObject(this._content);
      ObjectUtils.disposeObject(this._btnOk);
      this._bgHelp = null;
      this._content = null;
      this._btnOk = null;
      this._helpFrame.dispose();
      this._helpFrame = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(TexpView, "texpSystem.view.TexpView", {
  implements: [Disposeable],
  fields(this: TexpView) {
    this._bg1 ??= null;
    this._bg2 ??= null;
    this._bg3 ??= null;
    this._bg4 ??= null;
    this._txtBg1 ??= null;
    this._txtBg2 ??= null;
    this._bmpLine ??= null;
    this._texpCell ??= null;
    this._lblTexpName ??= null;
    this._lblTexpExp ??= null;
    this._lblCurrLv ??= null;
    this._lblCurrEffect ??= null;
    this._lblUpEffect ??= null;
    this._lblCurrExp ??= null;
    this._lblUpExp ??= null;
    this._txtCurrLv ??= null;
    this._txtCurrEffect ??= null;
    this._txtUpEffect ??= null;
    this._txtCurrExp ??= null;
    this._txtUpExp ??= null;
    this._sbtnGroup ??= null;
    this._sbtnAtt ??= null;
    this._sbtnHp ??= null;
    this._sbtnLuk ??= null;
    this._sbtnDef ??= null;
    this._sbtnSpd ??= null;
    this._btnTexp ??= null;
    this._btnHelp ??= null;
    this._btnBuy ??= null;
    this._helpFrame ??= null;
    this._buff ??= null;
    this._buffData ??= null;
    this._tipData ??= null;
    this._buffs ??= null;
    this.isActive = false;
    this._bgHelp ??= null;
    this._content ??= null;
    this._btnOk ??= null;
    this._tipData = new BuffTipInfo();
  },
});
