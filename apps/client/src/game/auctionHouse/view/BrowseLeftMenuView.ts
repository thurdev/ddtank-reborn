// Gerado de `auctionHouse/view/BrowseLeftMenuView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { VerticalMenu } from "./VerticalMenu";
import { ScrollPanel } from "../../com/pickgliss/ui/controls/ScrollPanel";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { Event } from "@ddt/flash/events/Event";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { CateCoryInfo } from "../../ddt/data/goods/CateCoryInfo";
import { BrowseLeftMenuItem } from "./BrowseLeftMenuItem";
import { BrowserLeftStripAsset } from "./BrowserLeftStripAsset";
import { BrowserLeftSubStripAsset } from "./BrowserLeftSubStripAsset";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { AuctionHouseModel } from "../model/AuctionHouseModel";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { AuctionHouseEvent } from "../event/AuctionHouseEvent";
import { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { SimpleDropListTarget } from "../../com/pickgliss/ui/controls/SimpleDropListTarget";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { Scale9CornerImage } from "../../com/pickgliss/ui/image/Scale9CornerImage";
import type { MutipleImage } from "../../com/pickgliss/ui/image/MutipleImage";

export class BrowseLeftMenuView extends Sprite {
  declare menu: VerticalMenu;
  declare list: ScrollPanel;
  declare _name: SimpleDropListTarget;
  declare searchStatus: boolean;
  declare _searchBtn: BaseButton;
  declare _searchValue: string;
  declare _glowState: boolean;
  declare _dictionary: Dictionary;
  declare _dimListArr: any[];
  declare _isForAll: boolean;

  static readonly ALL: number = -1;
  static readonly WEAPON: number = 25;
  static readonly SUB_WEAPON: number = 7;
  static readonly OFFHAND: number = 17;
  static readonly CLOTH: number = 21;
  static readonly HAT: number = 1;
  static readonly GLASS: number = 2;
  static readonly SUB_CLOTH: number = 5;
  static readonly JEWELRY: number = 24;
  static readonly BEAUTY: number = 22;
  static readonly HAIR: number = 3;
  static readonly ORNAMENT: number = 4;
  static readonly EYES: number = 6;
  static readonly SUITS: number = 13;
  static readonly WINGS: number = 15;
  static readonly STRENTH: number = 1100;
  static readonly STRENTH_1: number = 1101;
  static readonly STRENTH_2: number = 1102;
  static readonly STRENTH_3: number = 1103;
  static readonly STRENTH_4: number = 1104;
  static readonly STRENTH_5: number = 1110;
  static readonly COMPOSE: number = 1105;
  static readonly ZHUQUE: number = 1106;
  static readonly XUANWU: number = 1107;
  static readonly QINGLONG: number = 1108;
  static readonly BAIHU: number = 1109;
  static readonly SPHERE: number = 26;
  static readonly TRIANGLE: number = 27;
  static readonly ROUND: number = 28;
  static readonly SQUERE: number = 29;
  static readonly WISHBEAD: number = 35;
  static readonly Drill: number = 1115;
  static readonly DrillLv1: number = 1116;
  static readonly DrillLv2: number = 1117;
  static readonly DrillLv3: number = 1118;
  static readonly DrillLv4: number = 1119;
  static readonly PATCH: number = 30;
  static readonly WUQISP: number = 1111;
  static readonly FUWUQISP: number = 1112;
  static readonly CARDS: number = 31;
  static readonly FREAKCARD: number = 1113;
  static readonly EQUIPCARD: number = 1114;
  static readonly PROP: number = 23;
  static readonly UNFIGHT_PROP: number = 11;
  static readonly PAOPAO: number = 16;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.addEvent();
  }

  initView(): void {
    var _loc1_: Scale9CornerImage = ComponentFactory.Instance.creatComponentByStylename("auctionHouse.LeftBG1");
    this.addChild(_loc1_);
    var _loc2_: Scale9CornerImage = ComponentFactory.Instance.creatComponentByStylename("auctionHouse.LeftBG2");
    this.addChild(_loc2_);
    var _loc3_: MutipleImage = ComponentFactory.Instance.creat("auctionHouse.LeftBG");
    this.addChild(_loc3_);
    this._searchBtn = ComponentFactory.Instance.creat("auctionHouse.baidu_btn");
    this.addChild(this._searchBtn);
    this._name = ComponentFactory.Instance.creat("auctionHouse.baiduText");
    this._searchValue = "";
    this._name.maxChars = 30;
    this.addChild(this._name);
    this.list = ComponentFactory.Instance.creat("auctionHouse.BrowseLeftScrollpanel");
    this.addChild(this.list);
    this.list.hScrollProxy = ScrollPanel.OFF;
    this.list.vScrollProxy = ScrollPanel.ON;
    this.menu = new VerticalMenu(11, 36, 33);
    this.list.setView(this.menu);
    this._dictionary = new Dictionary();
    this._dimListArr = new Array();
  }

  menuRefrash(param1: Event): void {
    this.list.invalidateViewport();
  }

  addEvent(): void {
    StageReferance.stage.addEventListener(MouseEvent.CLICK, $m(this, "_clickStage"));
    this._name.addEventListener(MouseEvent.MOUSE_DOWN, $m(this, "_clickName"));
    this._name.addEventListener(Event.CHANGE, $m(this, "_nameChange"));
    this._name.addEventListener(KeyboardEvent.KEY_UP, $m(this, "_nameKeyUp"));
    this._name.addEventListener(Event.ADDED_TO_STAGE, $m(this, "setFocus"));
    this._searchBtn.addEventListener(MouseEvent.CLICK, $m(this, "__searchCondition"));
    this.menu.addEventListener(VerticalMenu.MENU_CLICKED, $m(this, "menuItemClick"));
    this.menu.addEventListener(VerticalMenu.MENU_REFRESH, $m(this, "menuRefrash"));
  }

  removeEvent(): void {
    StageReferance.stage.removeEventListener(MouseEvent.CLICK, $m(this, "_clickStage"));
    this._name.removeEventListener(MouseEvent.MOUSE_DOWN, $m(this, "_clickName"));
    this._name.removeEventListener(Event.CHANGE, $m(this, "_nameChange"));
    this._name.removeEventListener(KeyboardEvent.KEY_UP, $m(this, "_nameKeyUp"));
    this._name.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "setFocus"));
    this._searchBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__searchCondition"));
    this.menu.removeEventListener(VerticalMenu.MENU_CLICKED, $m(this, "menuItemClick"));
    this.menu.removeEventListener(VerticalMenu.MENU_REFRESH, $m(this, "menuRefrash"));
  }

  _clickName(param1: MouseEvent): void {
    if (this._name.text == LanguageMgr.GetTranslation("tank.auctionHouse.view.pleaseInputOnThere")) {
      this._name.text = "";
    }
  }

  setFocus(param1: Event): void {
    this._name.text = LanguageMgr.GetTranslation("tank.auctionHouse.view.pleaseInputOnThere");
    this._searchValue = "";
    this._name.setFocus();
    this._name.setCursor(this._name.text.length);
  }

  setFocusName(): void {
    this._name.setFocus();
  }

  getInfo(): CateCoryInfo {
    if (this._isForAll) {
      return this.getMainCateInfo(BrowseLeftMenuView.ALL, LanguageMgr.GetTranslation("tank.auctionHouse.view.BrowseLeftMenuView.All"));
    }
    if (this.menu.currentItem) {
      return $as(this.menu.currentItem.info, CateCoryInfo);
    }
    return this.getMainCateInfo(BrowseLeftMenuView.ALL, LanguageMgr.GetTranslation("tank.auctionHouse.view.BrowseLeftMenuView.All"));
  }

  setSelectType(param1: CateCoryInfo): void {
  }

  getType(): number {
    if (this._isForAll) {
      return -1;
    }
    if (this.menu.currentItem) {
      return int(this.menu.currentItem.info.ID);
    }
    return -1;
  }

  setCategory(param1: CateCoryInfo[]): void {
    var _loc12_: CateCoryInfo = null;
    var _loc13_: CateCoryInfo = null;
    var _loc14_: BrowseLeftMenuItem = null;
    var _loc15_: CateCoryInfo = null;
    var _loc16_: BrowseLeftMenuItem = null;
    var _loc17_: CateCoryInfo = null;
    var _loc18_: BrowseLeftMenuItem = null;
    var _loc19_: BrowseLeftMenuItem = null;
    var _loc20_: BrowseLeftMenuItem = null;
    var _loc21_: BrowseLeftMenuItem = null;
    var _loc22_: BrowseLeftMenuItem = null;
    var _loc23_: BrowseLeftMenuItem = null;
    var _loc24_: BrowseLeftMenuItem = null;
    var _loc25_: BrowseLeftMenuItem = null;
    var _loc26_: BrowseLeftMenuItem = null;
    var _loc27_: BrowseLeftMenuItem = null;
    var _loc28_: BrowseLeftMenuItem = null;
    var _loc29_: BrowseLeftMenuItem = null;
    var _loc30_: BrowseLeftMenuItem = null;
    var _loc31_: BrowseLeftMenuItem = null;
    var _loc32_: BrowseLeftMenuItem = null;
    var _loc33_: BrowseLeftMenuItem = null;
    var _loc34_: BrowseLeftMenuItem = null;
    var _loc35_: BrowseLeftMenuItem = null;
    var _loc36_: CateCoryInfo = null;
    var _loc37_: BrowseLeftMenuItem = null;
    var _loc38_: CateCoryInfo = null;
    var _loc39_: BrowseLeftMenuItem = null;
    var _loc40_: CateCoryInfo = null;
    var _loc41_: BrowseLeftMenuItem = null;
    var _loc42_: CateCoryInfo = null;
    var _loc43_: BrowseLeftMenuItem = null;
    var _loc44_: BrowseLeftMenuItem = null;
    LanguageMgr.GetTranslation("tank.auctionHouse.view.BrowseLeftMenuView.Weapon");
    var _loc2_: BrowseLeftMenuItem = new BrowseLeftMenuItem(new BrowserLeftStripAsset(), this.getMainCateInfo(BrowseLeftMenuView.CLOTH, LanguageMgr.GetTranslation("tank.auctionHouse.view.cloth")));
    var _loc3_: BrowseLeftMenuItem = new BrowseLeftMenuItem(new BrowserLeftStripAsset(), this.getMainCateInfo(BrowseLeftMenuView.BEAUTY, LanguageMgr.GetTranslation("tank.auctionHouse.view.beauty")));
    var _loc4_: BrowseLeftMenuItem = new BrowseLeftMenuItem(new BrowserLeftStripAsset(), this.getMainCateInfo(BrowseLeftMenuView.PROP, LanguageMgr.GetTranslation("tank.auctionHouse.view.prop")));
    var _loc5_: BrowseLeftMenuItem = new BrowseLeftMenuItem(new BrowserLeftStripAsset(), this.getMainCateInfo(BrowseLeftMenuView.WEAPON, LanguageMgr.GetTranslation("tank.auctionHouse.view.BrowseLeftMenuView.Weapon")));
    var _loc6_: BrowseLeftMenuItem = new BrowseLeftMenuItem(new BrowserLeftStripAsset(), this.getMainCateInfo(BrowseLeftMenuView.STRENTH, LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.qianghuashi")));
    var _loc7_: BrowseLeftMenuItem = new BrowseLeftMenuItem(new BrowserLeftStripAsset(), this.getMainCateInfo(BrowseLeftMenuView.COMPOSE, LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.hechengshi")));
    var _loc8_: BrowseLeftMenuItem = new BrowseLeftMenuItem(new BrowserLeftStripAsset(), this.getMainCateInfo(BrowseLeftMenuView.SPHERE, LanguageMgr.GetTranslation("tank.auctionHouse.view.sphere")));
    var _loc9_: BrowseLeftMenuItem = new BrowseLeftMenuItem(new BrowserLeftStripAsset(), this.getMainCateInfo(BrowseLeftMenuView.Drill, LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.drill")));
    var _loc10_: BrowseLeftMenuItem = new BrowseLeftMenuItem(new BrowserLeftStripAsset(), this.getMainCateInfo(BrowseLeftMenuView.PATCH, LanguageMgr.GetTranslation("tank.auctionHouse.view.rarechip")));
    var _loc11_: BrowseLeftMenuItem = new BrowseLeftMenuItem(new BrowserLeftStripAsset(), this.getMainCateInfo(BrowseLeftMenuView.CARDS, LanguageMgr.GetTranslation("tank.auctionHouse.view.cards")));
    this.menu.addItemAt(_loc5_, -1);
    this.menu.addItemAt(_loc2_, -1);
    this.menu.addItemAt(_loc3_, -1);
    this.menu.addItemAt(_loc6_, -1);
    this.menu.addItemAt(_loc7_, -1);
    this.menu.addItemAt(_loc8_, -1);
    this.menu.addItemAt(_loc9_, -1);
    this.menu.addItemAt(_loc10_, -1);
    this.menu.addItemAt(_loc11_, -1);
    this.menu.addItemAt(_loc4_, -1);
    for (_loc12_ of $each(param1)) {
      if (_loc12_.ID == BrowseLeftMenuView.HAT || _loc12_.ID == BrowseLeftMenuView.GLASS || _loc12_.ID == BrowseLeftMenuView.SUB_CLOTH) {
        _loc44_ = new BrowseLeftMenuItem(new BrowserLeftSubStripAsset(), _loc12_);
        this.menu.addItemAt(_loc44_, 1);
      }
      else if (_loc12_.ID == BrowseLeftMenuView.SUITS || _loc12_.ID == BrowseLeftMenuView.WINGS || _loc12_.ID == BrowseLeftMenuView.EYES || _loc12_.ID == BrowseLeftMenuView.ORNAMENT || _loc12_.ID == BrowseLeftMenuView.HAIR) {
        _loc44_ = new BrowseLeftMenuItem(new BrowserLeftSubStripAsset(), _loc12_);
        this.menu.addItemAt(_loc44_, 2);
      }
      else if (_loc12_.ID == BrowseLeftMenuView.UNFIGHT_PROP || _loc12_.ID == BrowseLeftMenuView.PAOPAO) {
        _loc44_ = new BrowseLeftMenuItem(new BrowserLeftSubStripAsset(), _loc12_);
        this.menu.addItemAt(_loc44_, 9);
      }
      else {
        _loc44_ = null;
      }
    }
    _loc13_ = new CateCoryInfo();
    _loc13_.ID = BrowseLeftMenuView.JEWELRY;
    _loc13_.Name = LanguageMgr.GetTranslation("tank.auctionHouse.view.jewelry");
    _loc14_ = new BrowseLeftMenuItem(new BrowserLeftSubStripAsset(), _loc13_);
    this.menu.addItemAt(_loc14_, 1);
    _loc15_ = new CateCoryInfo();
    _loc15_.ID = BrowseLeftMenuView.SUB_WEAPON;
    _loc15_.Name = LanguageMgr.GetTranslation("tank.auctionHouse.view.BrowseLeftMenuView.Weapon");
    _loc16_ = new BrowseLeftMenuItem(new BrowserLeftSubStripAsset(), _loc15_);
    this.menu.addItemAt(_loc16_, 0);
    _loc17_ = new CateCoryInfo();
    _loc17_.ID = BrowseLeftMenuView.OFFHAND;
    _loc17_.Name = LanguageMgr.GetTranslation("tank.auctionHouse.view.offhand");
    _loc18_ = new BrowseLeftMenuItem(new BrowserLeftSubStripAsset(), _loc17_);
    this.menu.addItemAt(_loc18_, 0);
    _loc19_ = new BrowseLeftMenuItem(new BrowserLeftSubStripAsset(), this.getMainCateInfo(BrowseLeftMenuView.STRENTH_1, LanguageMgr.GetTranslation("tank.auctionHouse.view.BrowseLeftMenuView.qianghua1")));
    _loc20_ = new BrowseLeftMenuItem(new BrowserLeftSubStripAsset(), this.getMainCateInfo(BrowseLeftMenuView.STRENTH_2, LanguageMgr.GetTranslation("tank.auctionHouse.view.BrowseLeftMenuView.qianghua2")));
    _loc21_ = new BrowseLeftMenuItem(new BrowserLeftSubStripAsset(), this.getMainCateInfo(BrowseLeftMenuView.STRENTH_3, LanguageMgr.GetTranslation("tank.auctionHouse.view.BrowseLeftMenuView.qianghua3")));
    _loc22_ = new BrowseLeftMenuItem(new BrowserLeftSubStripAsset(), this.getMainCateInfo(BrowseLeftMenuView.STRENTH_4, LanguageMgr.GetTranslation("tank.auctionHouse.view.BrowseLeftMenuView.qianghua4")));
    _loc23_ = new BrowseLeftMenuItem(new BrowserLeftSubStripAsset(), this.getMainCateInfo(BrowseLeftMenuView.STRENTH_5, LanguageMgr.GetTranslation("tank.auctionHouse.view.BrowseLeftMenuView.qianghua5")));
    this.menu.addItemAt(_loc19_, 3);
    this.menu.addItemAt(_loc20_, 3);
    this.menu.addItemAt(_loc21_, 3);
    this.menu.addItemAt(_loc22_, 3);
    this.menu.addItemAt(_loc23_, 3);
    _loc24_ = new BrowseLeftMenuItem(new BrowserLeftSubStripAsset(), this.getMainCateInfo(BrowseLeftMenuView.ZHUQUE, LanguageMgr.GetTranslation("BrowseLeftMenuView.zhuque")));
    _loc25_ = new BrowseLeftMenuItem(new BrowserLeftSubStripAsset(), this.getMainCateInfo(BrowseLeftMenuView.XUANWU, LanguageMgr.GetTranslation("BrowseLeftMenuView.xuanwu")));
    _loc26_ = new BrowseLeftMenuItem(new BrowserLeftSubStripAsset(), this.getMainCateInfo(BrowseLeftMenuView.QINGLONG, LanguageMgr.GetTranslation("BrowseLeftMenuView.qinglong")));
    _loc27_ = new BrowseLeftMenuItem(new BrowserLeftSubStripAsset(), this.getMainCateInfo(BrowseLeftMenuView.BAIHU, LanguageMgr.GetTranslation("BrowseLeftMenuView.baihu")));
    this.menu.addItemAt(_loc24_, 4);
    this.menu.addItemAt(_loc25_, 4);
    this.menu.addItemAt(_loc26_, 4);
    this.menu.addItemAt(_loc27_, 4);
    _loc28_ = new BrowseLeftMenuItem(new BrowserLeftSubStripAsset(), this.getMainCateInfo(BrowseLeftMenuView.WUQISP, LanguageMgr.GetTranslation("BrowseLeftMenuView.wuqisp")));
    _loc29_ = new BrowseLeftMenuItem(new BrowserLeftSubStripAsset(), this.getMainCateInfo(BrowseLeftMenuView.FUWUQISP, LanguageMgr.GetTranslation("BrowseLeftMenuView.fuwuqisp")));
    this.menu.addItemAt(_loc28_, 7);
    this.menu.addItemAt(_loc29_, 7);
    _loc30_ = new BrowseLeftMenuItem(new BrowserLeftSubStripAsset(), this.getMainCateInfo(BrowseLeftMenuView.FREAKCARD, LanguageMgr.GetTranslation("BrowseLeftMenuView.freakCard")));
    _loc31_ = new BrowseLeftMenuItem(new BrowserLeftSubStripAsset(), this.getMainCateInfo(BrowseLeftMenuView.EQUIPCARD, LanguageMgr.GetTranslation("BrowseLeftMenuView.equipCard")));
    this.menu.addItemAt(_loc30_, 8);
    this.menu.addItemAt(_loc31_, 8);
    _loc32_ = new BrowseLeftMenuItem(new BrowserLeftSubStripAsset(), this.getMainCateInfo(BrowseLeftMenuView.DrillLv1, LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.drillnote", BrowseLeftMenuView.DrillLv1 - BrowseLeftMenuView.Drill)));
    _loc33_ = new BrowseLeftMenuItem(new BrowserLeftSubStripAsset(), this.getMainCateInfo(BrowseLeftMenuView.DrillLv2, LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.drillnote", BrowseLeftMenuView.DrillLv2 - BrowseLeftMenuView.Drill)));
    _loc34_ = new BrowseLeftMenuItem(new BrowserLeftSubStripAsset(), this.getMainCateInfo(BrowseLeftMenuView.DrillLv3, LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.drillnote", BrowseLeftMenuView.DrillLv3 - BrowseLeftMenuView.Drill)));
    _loc35_ = new BrowseLeftMenuItem(new BrowserLeftSubStripAsset(), this.getMainCateInfo(BrowseLeftMenuView.DrillLv4, LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.drillnote", BrowseLeftMenuView.DrillLv4 - BrowseLeftMenuView.Drill)));
    this.menu.addItemAt(_loc32_, 6);
    this.menu.addItemAt(_loc33_, 6);
    this.menu.addItemAt(_loc34_, 6);
    this.menu.addItemAt(_loc35_, 6);
    _loc36_ = new CateCoryInfo();
    _loc36_.ID = BrowseLeftMenuView.TRIANGLE;
    _loc36_.Name = LanguageMgr.GetTranslation("tank.auctionHouse.view.triangle");
    _loc37_ = new BrowseLeftMenuItem(new BrowserLeftSubStripAsset(), _loc36_);
    this.menu.addItemAt(_loc37_, 5);
    _loc38_ = new CateCoryInfo();
    _loc38_.ID = BrowseLeftMenuView.ROUND;
    _loc38_.Name = LanguageMgr.GetTranslation("tank.auctionHouse.view.round");
    _loc39_ = new BrowseLeftMenuItem(new BrowserLeftSubStripAsset(), _loc38_);
    this.menu.addItemAt(_loc39_, 5);
    _loc40_ = new CateCoryInfo();
    _loc40_.ID = BrowseLeftMenuView.SQUERE;
    _loc40_.Name = LanguageMgr.GetTranslation("tank.auctionHouse.view.square");
    _loc41_ = new BrowseLeftMenuItem(new BrowserLeftSubStripAsset(), _loc40_);
    this.menu.addItemAt(_loc41_, 5);
    _loc42_ = new CateCoryInfo();
    _loc42_.ID = BrowseLeftMenuView.WISHBEAD;
    _loc42_.Name = LanguageMgr.GetTranslation("tank.auctionHouse.view.wishBead");
    _loc43_ = new BrowseLeftMenuItem(new BrowserLeftSubStripAsset(), _loc42_);
    this.menu.addItemAt(_loc43_, 5);
    this.list.invalidateViewport();
  }

  getMainCateInfo(param1: number, param2: string): CateCoryInfo {
    param1 |= 0;
    var _loc3_: CateCoryInfo = new CateCoryInfo();
    _loc3_.ID = param1;
    _loc3_.Name = param2;
    return _loc3_;
  }

  _nameKeyUp(param1: KeyboardEvent): void {
    if (param1.keyCode == Keyboard.ENTER) {
      AuctionHouseModel._dimBooble = false;
      this.__searchGoods(false);
    }
  }

  _nameChange(param1: Event): void {
    if (this._name.text.indexOf(LanguageMgr.GetTranslation("tank.auctionHouse.view.pleaseInputOnThere")) > -1) {
      this._name.text = this._name.text.replace(LanguageMgr.GetTranslation("tank.auctionHouse.view.pleaseInputOnThere"), "");
    }
  }

  _clickStage(param1: MouseEvent): void {
    var _loc2_: number = this._dimListArr.length - 1;
    while (_loc2_ >= 0) {
      if (this._dimListArr[_loc2_].parent) {
        this._dimListArr[_loc2_].dispose();
      }
      _loc2_--;
    }
    this._dimListArr = new Array();
  }

  __selectedDrop(param1: Event): void {
    AuctionHouseModel._dimBooble = false;
    this.__searchGoods(false);
  }

  get searchText(): string {
    return this._searchValue;
  }

  set setSearchStatus(param1: boolean) {
    this.searchStatus = param1;
  }

  set searchText(param1: string) {
    this._name.text = param1;
    this._searchValue = param1;
  }

  __searchCondition(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    AuctionHouseModel._dimBooble = false;
    this.__searchGoods(false);
  }

  __searchGoods(param1: boolean = false): void {
    this._isForAll = param1;
    AuctionHouseModel._dimBooble = false;
    this._clickStage(new MouseEvent("*"));
    if (this._name.text == LanguageMgr.GetTranslation("tank.auctionHouse.view.pleaseInputOnThere")) {
      this._name.text = "";
    }
    this._dictionary = new Dictionary();
    this._searchValue = "";
    this._name.text = this._trim(this._name.text);
    this._searchValue = this._name.text;
    AuctionHouseModel.searchType = 2;
    this.dispatchEvent(new AuctionHouseEvent(AuctionHouseEvent.SELECT_STRIP));
    this._name.stage.focus = (this._name as FilterFrameText);
    var _loc2_: number = this._dimListArr.length - 1;
    while (_loc2_ >= 0) {
      if (this._dimListArr[_loc2_].parent) {
        this._dimListArr[_loc2_].parent.removeChild(this._dimListArr[_loc2_]);
      }
      _loc2_--;
    }
    this._dimListArr = new Array();
  }

  __searchGoodsII(param1: boolean = false): void {
    this._isForAll = param1;
    AuctionHouseModel._dimBooble = false;
    this._clickStage(new MouseEvent("*"));
    this._dictionary = new Dictionary();
    this._searchValue = "";
    AuctionHouseModel.searchType = 2;
    this.dispatchEvent(new AuctionHouseEvent(AuctionHouseEvent.SELECT_STRIP));
    var _loc2_: number = this._dimListArr.length - 1;
    while (_loc2_ >= 0) {
      if (this._dimListArr[_loc2_].parent) {
        this._dimListArr[_loc2_].parent.removeChild(this._dimListArr[_loc2_]);
      }
      _loc2_--;
    }
    this._dimListArr = new Array();
  }

  _trim(param1: string): string {
    if (!param1) {
      return param1;
    }
    return param1.replace(/(^\s*)|(\s*$)/g, "");
  }

  menuItemClick(param1: Event): void {
    this.list.invalidateViewport();
    if (this.menu.isseach) {
      AuctionHouseModel._dimBooble = false;
      this.__searchGoodsII();
    }
  }

  dispose(): void {
    this.removeEvent();
    if (this._searchBtn) {
      this._searchBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__searchCondition"));
    }
    if (this.menu) {
      this.menu.removeEventListener(VerticalMenu.MENU_CLICKED, $m(this, "menuItemClick"));
      this.menu.dispose();
      this.menu = null;
    }
    if (this.list) {
      ObjectUtils.disposeObject(this.list);
      this.list = null;
    }
    if (this._name) {
      ObjectUtils.disposeObject(this._name);
    }
    this._name = null;
    if (this._searchBtn) {
      ObjectUtils.disposeObject(this._searchBtn);
    }
    this._searchBtn = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(BrowseLeftMenuView, "auctionHouse.view.BrowseLeftMenuView", {
  implements: [Disposeable],
  fields(this: BrowseLeftMenuView) {
    this.menu ??= null;
    this.list ??= null;
    this._name ??= null;
    this.searchStatus ??= false;
    this._searchBtn ??= null;
    this._searchValue ??= null;
    this._glowState ??= false;
    this._dictionary ??= null;
    this._dimListArr ??= null;
    this._isForAll = true;
  },
  describe: "a:searchText:String:readwrite;a:setSearchStatus:Boolean:writeonly",
});
