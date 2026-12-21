// Gerado de `ddt/view/tips/GoodTip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $is, int, uint } from "@ddt/flash/as3";
import { BaseTip } from "../../../com/pickgliss/ui/tip/BaseTip";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ITip } from "../../../com/pickgliss/ui/tip/ITip";
import { ScaleFrameImage } from "../../../com/pickgliss/ui/image/ScaleFrameImage";
import { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import { Point } from "@ddt/flash/geom/Point";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { LaterEquipmentGoodView } from "./LaterEquipmentGoodView";
import { Sprite } from "@ddt/flash/display/Sprite";
import { GhostStarContainer } from "./GhostStarContainer";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { GoodTipInfo } from "./GoodTipInfo";
import { PathManager } from "../../manager/PathManager";
import { ShopItemInfo } from "../../data/goods/ShopItemInfo";
import { InventoryItemInfo } from "../../data/goods/InventoryItemInfo";
import { BagStore } from "../../bagStore/BagStore";
import { PositionUtils } from "../../utils/PositionUtils";
import { LanguageMgr } from "../../manager/LanguageMgr";
import { PlayerInfoViewControl } from "../../../bagAndInfo/info/PlayerInfoViewControl";
import { EquipType } from "../../data/EquipType";
import { QualityType } from "../../data/goods/QualityType";
import { PlayerManager } from "../../manager/PlayerManager";
import { FineSuitManager } from "../../manager/FineSuitManager";
import { StaticFormula } from "../../utils/StaticFormula";
import { EquipGhostManager } from "../../../store/equipGhost/EquipGhostManager";
import { StoreEquipExperience } from "../../../store/data/StoreEquipExperience";
import { StringHelper } from "../../../road7th/utils/StringHelper";
import { ItemManager } from "../../manager/ItemManager";
import { TimeManager } from "../../manager/TimeManager";
import { DateUtils } from "../../../road7th/utils/DateUtils";
import { LatentEnergyTipItem } from "../../../latentEnergy/LatentEnergyTipItem";
import { GemstonTipItem } from "../../../gemstone/items/GemstonTipItem";
import { GemstoneManager } from "../../../gemstone/GemstoneManager";
import type { MovieImage } from "../../../com/pickgliss/ui/image/MovieImage";
import type { SimpleItem } from "../SimpleItem";
import type { ItemTemplateInfo } from "../../data/goods/ItemTemplateInfo";
import type { Image } from "../../../com/pickgliss/ui/image/Image";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { GhostPropertyData } from "../../../store/equipGhost/data/GhostPropertyData";
import type { TextFormat } from "@ddt/flash/text/TextFormat";
import type { FineSuitVo } from "../../data/store/FineSuitVo";
import type { PlayerInfo } from "../../data/player/PlayerInfo";

export class GoodTip extends BaseTip {
  declare _strengthenLevelImage: MovieImage;
  declare _fusionLevelImage: MovieImage;
  declare _boundImage: ScaleFrameImage;
  declare _nameTxt: FilterFrameText;
  declare _qualityItem: SimpleItem;
  declare _typeItem: SimpleItem;
  declare _mainPropertyItem: SimpleItem;
  declare _armAngleItem: SimpleItem;
  declare _otherHp: SimpleItem;
  declare _necklaceItem: FilterFrameText;
  declare _attackTxt: FilterFrameText;
  declare _defenseTxt: FilterFrameText;
  declare _agilityTxt: FilterFrameText;
  declare _luckTxt: FilterFrameText;
  declare _needLevelTxt: FilterFrameText;
  declare _needSexTxt: FilterFrameText;
  declare _holes: FilterFrameText[];
  declare _upgradeType: FilterFrameText;
  declare _descriptionTxt: FilterFrameText;
  declare _bindTypeTxt: FilterFrameText;
  declare _remainTimeTxt: FilterFrameText;
  declare _goldRemainTimeTxt: FilterFrameText;
  declare _fightPropConsumeTxt: FilterFrameText;
  declare _boxTimeTxt: FilterFrameText;
  declare _info: ItemTemplateInfo;
  declare _bindImageOriginalPos: Point;
  declare _maxWidth: number;
  declare _minWidth: number;
  declare _isArmed: boolean;
  declare _displayList: DisplayObject[];
  declare _displayIdx: number;
  declare _lines: Image[];
  declare _lineIdx: number;
  declare _isReAdd: boolean;
  declare _remainTimeBg: Bitmap;
  declare _gp: FilterFrameText;
  declare _maxGP: FilterFrameText;
  declare _levelTxt: FilterFrameText;
  declare _laterEquipmentView$GoodTip: LaterEquipmentGoodView;
  declare _suitIcon: ScaleFrameImage;
  declare _nameContent: Sprite;
  declare _ghostPropertyData: GhostPropertyData;
  declare _ghostStartsContainer: GhostStarContainer;
  declare _autoGhostWidth: number;

  static readonly BOUND: number = 1;
  static readonly UNBOUND: number = 2;
  static readonly ITEM_NORMAL_COLOR: number = 16777215;
  static readonly ITEM_NECKLACE_COLOR: number = 16750899;
  static readonly ITEM_BADGE_COLOR: number = 65280;
  static readonly ITEM_PROPERTIES_COLOR: number = 16750899;
  static readonly ITEM_HOLES_COLOR: number = 16777215;
  static readonly ITEM_HOLE_RESERVE_COLOR: number = 16776960;
  static readonly ITEM_HOLE_GREY_COLOR: number = 6710886;
  static readonly ITEM_FIGHT_PROP_CONSUME_COLOR: number = 14520832;
  static readonly ITEM_NEED_LEVEL_COLOR: number = 13421772;
  static readonly ITEM_NEED_LEVEL_FAILED_COLOR: number = 16711680;
  static readonly ITEM_UPGRADE_TYPE_COLOR: number = 10092339;
  static readonly ITEM_NEED_SEX_COLOR: number = 10092339;
  static readonly ITEM_NEED_SEX_FAILED_COLOR: number = 16711680;
  static readonly ITEM_ETERNAL_COLOR: number = 16776960;
  static readonly ITEM_PAST_DUE_COLOR: number = 16711680;
  static readonly PET_SPECIAL_FOOD: number = 334100;

  constructor() {
    super();
  }

  init(): void {
    this._lines = [];
    this._displayList = [];
    this._tipbackgound = ComponentFactory.Instance.creat("core.GoodsTipBg");
    this._strengthenLevelImage = ComponentFactory.Instance.creatComponentByStylename("core.GoodsTipItemNameMc");
    this._fusionLevelImage = ComponentFactory.Instance.creatComponentByStylename("core.GoodsTipItemTrinketLevelMc");
    this._boundImage = ComponentFactory.Instance.creatComponentByStylename("core.goodTip.BoundImage");
    this._bindImageOriginalPos = new Point(this._boundImage.x, this._boundImage.y);
    this._nameTxt = ComponentFactory.Instance.creatComponentByStylename("core.GoodsTipItemNameTxt");
    this._qualityItem = ComponentFactory.Instance.creatComponentByStylename("core.goodTip.QualityItem");
    this._typeItem = ComponentFactory.Instance.creatComponentByStylename("core.goodTip.TypeItem");
    this._mainPropertyItem = ComponentFactory.Instance.creatComponentByStylename("core.goodTip.MainPropertyItem");
    this._armAngleItem = ComponentFactory.Instance.creatComponentByStylename("core.goodTip.armAngleItem");
    this._otherHp = ComponentFactory.Instance.creatComponentByStylename("core.goodTip.otherHp");
    this._necklaceItem = ComponentFactory.Instance.creatComponentByStylename("core.GoodsTipItemTxt");
    this._attackTxt = ComponentFactory.Instance.creatComponentByStylename("core.GoodsTipItemTxt");
    this._defenseTxt = ComponentFactory.Instance.creatComponentByStylename("core.GoodsTipItemTxt");
    this._agilityTxt = ComponentFactory.Instance.creatComponentByStylename("core.GoodsTipItemTxt");
    this._luckTxt = ComponentFactory.Instance.creatComponentByStylename("core.GoodsTipItemTxt");
    this._levelTxt = ComponentFactory.Instance.creatComponentByStylename("core.goodTip.LimitGradeTxt");
    this._gp = ComponentFactory.Instance.creatComponentByStylename("core.GoodsTipItemTxt");
    this._maxGP = ComponentFactory.Instance.creatComponentByStylename("core.GoodsTipItemTxt");
    this._holes = [];
    var _loc1_: number = 0;
    while (_loc1_ < 6) {
      this._holes.push(ComponentFactory.Instance.creatComponentByStylename("core.GoodsTipItemTxt"));
      _loc1_++;
    }
    this._needLevelTxt = ComponentFactory.Instance.creatComponentByStylename("core.GoodsTipItemTxt");
    this._needSexTxt = ComponentFactory.Instance.creatComponentByStylename("core.GoodsTipItemTxt");
    this._upgradeType = ComponentFactory.Instance.creatComponentByStylename("core.GoodsTipItemTxt");
    this._descriptionTxt = ComponentFactory.Instance.creatComponentByStylename("core.goodTip.DescriptionTxt");
    this._bindTypeTxt = ComponentFactory.Instance.creatComponentByStylename("core.GoodsTipItemTxt");
    this._remainTimeTxt = ComponentFactory.Instance.creatComponentByStylename("core.GoodsTipItemDateTxt");
    this._goldRemainTimeTxt = ComponentFactory.Instance.creatComponentByStylename("core.GoodsTipGoldItemDateTxt");
    this._remainTimeBg = ComponentFactory.Instance.creatBitmap("asset.core.tip.restTime");
    this._fightPropConsumeTxt = ComponentFactory.Instance.creatComponentByStylename("core.GoodsTipItemTxt");
    this._boxTimeTxt = ComponentFactory.Instance.creatComponentByStylename("core.GoodsTipItemTxt");
    this._laterEquipmentView$GoodTip = new LaterEquipmentGoodView();
    this._laterEquipmentView$GoodTip.visible = false;
    this._nameContent = new Sprite();
    this._suitIcon = ComponentFactory.Instance.creatComponentByStylename("fineSuit.tips.image");
  }

  get tipData(): any {
    return this._tipData;
  }

  set tipData(param1: any) {
    if (param1) {
      if ($is(param1, GoodTipInfo)) {
        this._tipData = $as(param1, GoodTipInfo);
        this.showTip(this._tipData.itemInfo, this._tipData.typeIsSecond);
        if (PathManager.suitEnable) {
          this.showSuitTip(this._tipData.itemInfo);
        }
        else {
          this._laterEquipmentView$GoodTip.visible = false;
        }
      }
      else if ($is(param1, ShopItemInfo)) {
        this._tipData = $as(param1, ShopItemInfo);
        this.showTip(this._tipData.TemplateInfo);
        this._laterEquipmentView$GoodTip.visible = false;
      }
      this.visible = true;
    }
    else {
      this._tipData = null;
      this.visible = false;
      this._laterEquipmentView$GoodTip.visible = false;
    }
  }

  showTip(param1: ItemTemplateInfo, param2: boolean = false): void {
    this._displayIdx = 0;
    this._displayList = [];
    this._lineIdx = 0;
    this._isReAdd = false;
    this._maxWidth = 0;
    this._info = param1;
    this._ghostPropertyData = this.getGhostPropertyData();
    this._autoGhostWidth = 0;
    this.updateView();
  }

  showSuitTip(param1: ItemTemplateInfo): void {
    param1 = this._tipData.itemInfo;
    if ($is(param1, InventoryItemInfo)) {
      if (param1.SuitId != 0) {
        this._laterEquipmentView$GoodTip.visible = true;
        if (param1["Place"] < 20 && param1["Place"] > -1) {
          if (BagStore.instance._isStoreOpen) {
            this._laterEquipmentView$GoodTip.x = -250;
          }
          else {
            this._laterEquipmentView$GoodTip.x = this._width + 5;
          }
        }
        else {
          this._laterEquipmentView$GoodTip.x = -250;
        }
        this.laterEquipment$GoodTip(param1);
      }
      else {
        this._laterEquipmentView$GoodTip.visible = false;
      }
    }
    else {
      this._laterEquipmentView$GoodTip.visible = false;
    }
    this._laterEquipmentView$GoodTip.y = this._tipbackgound.height - this._laterEquipmentView$GoodTip.height;
  }

  updateView(): void {
    if (this._info == null) {
      return;
    }
    this.clear();
    this._isArmed = false;
    this.createItemName();
    this.createQualityItem();
    this.createCategoryItem();
    this.createMainProperty();
    this.seperateLine();
    this.createNecklaceItem();
    this.createProperties();
    this.seperateLine();
    this.creatGemstone();
    this.seperateLine();
    this.creatLevel();
    this.seperateLine();
    this.createLatentEnergy();
    this.seperateLine();
    this.createHoleItem();
    this.createOperationItem();
    this.seperateLine();
    this.createDescript();
    this.createBindType();
    this.createRemainTime();
    this.createGoldRemainTime();
    this.createFightPropConsume();
    this.createBoxTimeItem();
    this.addChildren();
    this.createStrenthLevel();
  }

  laterEquipment$GoodTip(param1: ItemTemplateInfo): void {
    if (!this._laterEquipmentView$GoodTip) {
      this._laterEquipmentView$GoodTip = new LaterEquipmentGoodView();
    }
    this._laterEquipmentView$GoodTip.tipData = param1;
  }

  clear(): void {
    var _loc1_: DisplayObject = null;
    while (this.numChildren > 0) {
      _loc1_ = $as(this.getChildAt(0), DisplayObject);
      if (_loc1_.parent) {
        _loc1_.parent.removeChild(_loc1_);
      }
    }
  }

  addChildren(): void {
    var _loc4_: DisplayObject = null;
    var _loc1_: number = this._displayList.length;
    var _loc2_: Point = new Point(4, 4);
    var _loc5_: number = this._maxWidth;
    var _loc6_: number = 0;
    while (_loc6_ < _loc1_) {
      _loc4_ = $as(this._displayList[_loc6_], DisplayObject);
      if (!this._lines.some(line => line === _loc4_) && _loc4_ != this._descriptionTxt) {
        _loc5_ = int(Math.max(_loc4_.width, _loc5_));
      }
      PositionUtils.setPos(_loc4_, _loc2_);
      this.addChild(_loc4_);
      _loc2_.y = _loc4_.y + _loc4_.height + 6;
      _loc6_++;
    }
    this._maxWidth = int(Math.max(this._minWidth, _loc5_));
    if (this._descriptionTxt.width != this._maxWidth) {
      this._descriptionTxt.width = this._maxWidth;
      this._descriptionTxt.height = this._descriptionTxt.textHeight + 10;
      this.addChildren();
      return;
    }
    if (!this._isReAdd) {
      _loc6_ = 0;
      while (_loc6_ < this._lines.length) {
        this._lines[_loc6_].width = this._maxWidth;
        if (_loc6_ + 1 < this._lines.length && this._lines[_loc6_ + 1].parent != null && Math.abs(this._lines[_loc6_ + 1].y - this._lines[_loc6_].y) <= 10) {
          this._displayList.splice(this._displayList.indexOf(this._lines[_loc6_ + 1]), 1);
          this._lines[_loc6_ + 1].parent.removeChild(this._lines[_loc6_ + 1]);
          this._isReAdd = true;
        }
        _loc6_++;
      }
      if (this._isReAdd) {
        this.addChildren();
        return;
      }
    }
    if (_loc1_ > 0) {
      this._width = this._tipbackgound.width = this._maxWidth + 8;
      this._height = this._tipbackgound.height = _loc4_.y + _loc4_.height + 8;
    }
    if (this._tipbackgound) {
      this.addChildAt(this._tipbackgound, 0);
    }
    if (this._remainTimeBg.parent) {
      this._remainTimeBg.x = this._remainTimeTxt.x + 2;
      this._remainTimeBg.y = this._remainTimeTxt.y + 2;
      this._remainTimeBg.parent.addChildAt(this._remainTimeBg, 1);
    }
    if (this._remainTimeBg.parent) {
      this._goldRemainTimeTxt.x = this._remainTimeTxt.x + 2;
      this._goldRemainTimeTxt.y = this._remainTimeTxt.y + 22;
      this._remainTimeBg.parent.addChildAt(this._goldRemainTimeTxt, 1);
    }
    this.addChild(this._laterEquipmentView$GoodTip);
  }

  createItemName(): void {
    var _loc11_: GoodTipInfo = null;
    var _loc3_: TextFormat = null;
    var _loc22_: number = 0;
    var _loc44_: FineSuitVo = null;
    var _loc55_: number = 0;
    var _loc33_: number = 0;
    var _loc66_: any[] = null;
    var _loc77_: number = 0;
    var _loc88_: number = 0;
    this._nameTxt.text = String(this._info.Name);
    var _loc1_: InventoryItemInfo = $as(this._info, InventoryItemInfo);
    if (_loc1_ && _loc1_.StrengthenLevel > 0) {
      if (_loc1_.isGold) {
        if (_loc1_.StrengthenLevel > PathManager.solveStrengthMax()) {
          this._nameTxt.text += LanguageMgr.GetTranslation("store.view.exalt.goodTips", _loc1_.StrengthenLevel - 12);
        }
        else {
          this._nameTxt.text += LanguageMgr.GetTranslation("wishBead.StrengthenLevel");
        }
      }
      else if (_loc1_.StrengthenLevel <= PathManager.solveStrengthMax()) {
        this._nameTxt.text += "(+" + ($as(this._info, InventoryItemInfo)).StrengthenLevel + ")";
      }
      else if (_loc1_.StrengthenLevel > PathManager.solveStrengthMax()) {
        this._nameTxt.text += LanguageMgr.GetTranslation("store.view.exalt.goodTips", _loc1_.StrengthenLevel - 12);
      }
    }
    var _loc2_: number = this._nameTxt.text.indexOf("+");
    if (_loc2_ > 0) {
      _loc3_ = ComponentFactory.Instance.model.getSet("core.goodTip.ItemNameNumTxtFormat");
      this._nameTxt.setTextFormat(_loc3_, _loc2_, _loc2_ + 1);
    }
    if (PlayerInfoViewControl.currentPlayer) {
      if (_loc1_ && _loc1_.Place == 12 && _loc1_.UserID == PlayerInfoViewControl.currentPlayer.ID && PlayerInfoViewControl.currentPlayer.necklaceLevel > 0 && _loc1_.CategoryID == EquipType.NECKLACE) {
        this._nameTxt.text += LanguageMgr.GetTranslation("bagAndInfo.bag.NecklacePtetrochemicalView.goodTip", PlayerInfoViewControl.currentPlayer.necklaceLevel);
      }
    }
    this._nameTxt.textColor = uint(QualityType.QUALITY_COLOR[this._info.Quality]);
    if ($is(this._tipData, GoodTipInfo) && _loc1_ && _loc1_.UserID) {
      _loc11_ = $as(this._tipData, GoodTipInfo);
      if (_loc11_.suitIcon) {
        if (_loc1_.CategoryID == 1 || _loc1_.CategoryID == 2 || _loc1_.CategoryID == 3 || _loc1_.CategoryID == 4 || _loc1_.CategoryID == 5 || _loc1_.CategoryID == 6 || _loc1_.CategoryID == 8 || _loc1_.CategoryID == 9 || _loc1_.CategoryID == 13 || _loc1_.CategoryID == 14 || _loc1_.CategoryID == 15) {
          _loc22_ = PlayerManager.Instance.findPlayer(_loc1_.UserID).fineSuitExp;
          _loc33_ = FineSuitManager.Instance.getSuitVoByLevel(1).exp;
          _loc44_ = FineSuitManager.Instance.getSuitVoByExp(_loc22_);
          _loc55_ = _loc44_.level;
          if (_loc55_ > 14) {
            _loc55_ = int(_loc55_ % 14) == 0 ? int(int(14)) : int(int(int(_loc55_ % 14)));
          }
          _loc66_ = [0, 1, 2, 3, 4, 5, 11, 13, 12, 16, 9, 10, 7, 8];
          _loc77_ = _loc66_.indexOf(_loc1_.Place) + 1;
          _loc88_ = _loc44_.type;
          if (_loc77_ > _loc55_) {
            _loc88_--;
          }
          if (_loc22_ < _loc33_ || _loc88_ <= 0) {
            var _loc13_: any = this._displayIdx++;
            this._displayList[_loc13_] = this._nameTxt;
            return;
          }
          this._suitIcon.setFrame(_loc88_);
          this._nameContent.addChild(this._suitIcon);
          this._nameContent.addChild(this._nameTxt);
          this._suitIcon.x = 0;
          this._suitIcon.y = 0;
          this._nameTxt.x = 30;
          this._nameTxt.y = 8;
          _loc13_ = this._displayIdx++;
          this._displayList[_loc13_] = this._nameContent;
          return;
        }
      }
    }
    var _loc4_: any = this._displayIdx++;
    this._displayList[_loc4_] = this._nameTxt;
  }

  createQualityItem(): void {
    var _loc1_: FilterFrameText = $as(this._qualityItem.foreItems[0], FilterFrameText);
    _loc1_.text = QualityType.QUALITY_STRING[this._info.Quality];
    _loc1_.textColor = uint(QualityType.QUALITY_COLOR[this._info.Quality]);
    var _loc2_: any = this._displayIdx++;
    this._displayList[_loc2_] = this._qualityItem;
  }

  createCategoryItem(): void {
    var _loc1_: FilterFrameText = $as(this._typeItem.foreItems[0], FilterFrameText);
    var _loc2_: any[] = EquipType.PARTNAME;
    _loc1_.text = EquipType.PARTNAME[this._info.CategoryID];
    var _loc3_: any = this._displayIdx++;
    this._displayList[_loc3_] = this._typeItem;
  }

  createMainProperty(): void {
    var _loc1_: string = "";
    var _loc2_: number = 0;
    var _loc3_: FilterFrameText = $as(this._mainPropertyItem.foreItems[0], FilterFrameText);
    var _loc4_: ScaleFrameImage = $as(this._mainPropertyItem.backItem, ScaleFrameImage);
    var _loc5_: InventoryItemInfo = $as(this._info, InventoryItemInfo);
    (this._mainPropertyItem.foreItems[1] as GhostStarContainer).visible = false;
    (this._armAngleItem.foreItems[1] as GhostStarContainer).visible = false;
    var _loc99_: PlayerInfo = PlayerInfoViewControl.currentPlayer || PlayerManager.Instance.Self;
    var _loc88_: any = NaN;
    this._autoGhostWidth = 0;
    if (EquipType.isArm(this._info)) {
      if (_loc5_ && _loc5_.StrengthenLevel > 0) {
        _loc2_ = !!_loc5_.isGold ? int(int(_loc5_.StrengthenLevel + 1)) : int(int(_loc5_.StrengthenLevel));
        _loc1_ = "(+" + StaticFormula.getHertAddition(int(_loc5_.Property7), _loc2_) + ")";
      }
      _loc4_.setFrame(1);
      _loc1_ = (_loc6_ = uint(_loc7_ + (!!this._ghostPropertyData ? this._ghostPropertyData.mainProperty : 0))) > 0 ? "(+" + _loc6_ + ")" : "";
      _loc3_.text = " " + this._info.Property7.toString() + _loc1_;
      (this._armAngleItem.foreItems[0] as FilterFrameText).text = " " + this._info.Property5 + "°~" + this._info.Property6 + "°";
      var _loc6_: any = this._displayIdx++;
      this._displayList[_loc6_] = this._mainPropertyItem;
      var _loc7_: any = this._displayIdx++;
      this._displayList[_loc7_] = this._armAngleItem;
      if (this._ghostPropertyData != null) {
        this._ghostStartsContainer = $as(this._armAngleItem.foreItems[1], GhostStarContainer);
        this._ghostStartsContainer.x = this._armAngleItem.foreItems[0].width + this._armAngleItem.foreItems[0].x;
        this._ghostStartsContainer.y = this._armAngleItem.foreItems[0].y + 8;
        this._ghostStartsContainer.maxLv = uint(EquipGhostManager.getInstance().model.topLvDic.get(this._info.CategoryID == 27 ? 7 : this._info.CategoryID));
        this._ghostStartsContainer.level = _loc99_.getGhostDataByCategoryID(this._info.CategoryID).level;
        this._ghostStartsContainer.visible = true;
        this._autoGhostWidth = int(this._ghostStartsContainer.x + this._ghostStartsContainer.width);
      }
    }
    else if (EquipType.isHead(this._info) || EquipType.isCloth(this._info)) {
      _loc88_ = 0;
      if (_loc5_ && _loc5_.StrengthenLevel > 0) {
        _loc2_ = !!_loc5_.isGold ? int(int(_loc5_.StrengthenLevel + 1)) : int(int(_loc5_.StrengthenLevel));
        //_loc1_ = "(+" + StaticFormula.getDefenseAddition(int(_loc5_.Property7),_loc2_) + ")";
        _loc88_ = Number(StaticFormula.getDefenseAddition(int(_loc5_.Property7), _loc2_));
      }
      _loc4_.setFrame(2);
      _loc1_ = (_loc6_ = uint(_loc88_ + (this._ghostPropertyData != null ? this._ghostPropertyData.mainProperty : 0))) > 0 ? "(+" + _loc6_ + ")" : "";
      _loc3_.text = " " + this._info.Property7.toString() + _loc1_;
      _loc6_ = this._displayIdx++;
      this._displayList[_loc6_] = this._mainPropertyItem;
      if (_loc5_ && _loc5_.isGold) {
        (this._otherHp.foreItems[0] as FilterFrameText).text = _loc5_.Boold.toString();
        _loc7_ = this._displayIdx++;
        this._displayList[_loc7_] = this._otherHp;
      }
      if (this._ghostPropertyData != null) {
        this._ghostStartsContainer = $as(this._mainPropertyItem.foreItems[1], GhostStarContainer);
        this._ghostStartsContainer.maxLv = uint(EquipGhostManager.getInstance().model.topLvDic.get(this._info.CategoryID == 27 ? 7 : this._info.CategoryID));
        this._ghostStartsContainer.x = this._mainPropertyItem.foreItems[0].width + this._mainPropertyItem.foreItems[0].x;
        this._ghostStartsContainer.y = this._mainPropertyItem.foreItems[0].y + 8;
        this._ghostStartsContainer.level = _loc99_.getGhostDataByCategoryID(this._info.CategoryID).level;
        this._ghostStartsContainer.visible = true;
        this._autoGhostWidth = int(this._ghostStartsContainer.x + this._ghostStartsContainer.width);
      }
    }
    else if (StaticFormula.isDeputyWeapon(this._info)) {
      if (this._info.Property3 == "32") {
        if (_loc5_ && _loc5_.StrengthenLevel > 0) {
          _loc2_ = !!_loc5_.isGold ? int(int(_loc5_.StrengthenLevel + 1)) : int(int(_loc5_.StrengthenLevel));
          _loc1_ = "(+" + StaticFormula.getRecoverHPAddition(int(_loc5_.Property7), _loc2_) + ")";
        }
        _loc4_.setFrame(3);
      }
      else {
        if (_loc5_ && _loc5_.StrengthenLevel > 0) {
          _loc2_ = !!_loc5_.isGold ? int(int(_loc5_.StrengthenLevel + 1)) : int(int(_loc5_.StrengthenLevel));
          _loc1_ = "(+" + StaticFormula.getDefenseAddition(int(_loc5_.Property7), _loc2_) + ")";
        }
        _loc4_.setFrame(4);
      }
      _loc3_.text = " " + this._info.Property7.toString() + _loc1_;
      _loc6_ = this._displayIdx++;
      this._displayList[_loc6_] = this._mainPropertyItem;
    }
  }

  /*private function createNecklaceItem() : void
  {
  if(this._info.CategoryID == 14)
  {
  this._necklaceItem.text = LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.life") + ":" + LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.advance") + this._info.Property1 + "%";
  this._necklaceItem.textColor = ITEM_NECKLACE_COLOR;
  var _loc1_:* = this._displayIdx++;
  this._displayList[_loc1_] = this._necklaceItem;
  }
  else if(this._info.CategoryID == EquipType.HEALSTONE)
  {
  this._necklaceItem.text = LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.life") + ":" + LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.reply") + this._info.Property2;
  this._necklaceItem.textColor = ITEM_NECKLACE_COLOR;
  _loc1_ = this._displayIdx++;
  this._displayList[_loc1_] = this._necklaceItem;
  }
  else if(this._info.CategoryID == EquipType.BADGE)
  {
  this._necklaceItem.text = LanguageMgr.GetTranslation("ddt.BadgeEquip",this._info.Property1);
  this._necklaceItem.textColor = ITEM_BADGE_COLOR;
  _loc1_ = this._displayIdx++;
  this._displayList[_loc1_] = this._necklaceItem;
  }
  }*/
  createNecklaceItem(): void {
    var _loc3_: any = undefined;
    var _loc1_: InventoryItemInfo = null;
    var _loc2_: number = 0;
    if (this._info.CategoryID == 14) {
      this._necklaceItem.text = LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.life") + ":" + LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.advance") + this._info.Property1 + "%";
      _loc1_ = $as(this._info, InventoryItemInfo);
      if (_loc1_ && _loc1_.Place == 12 && _loc1_.UserID == PlayerInfoViewControl.currentPlayer.ID && PlayerInfoViewControl.currentPlayer.necklaceLevel > 0) {
        _loc2_ = StoreEquipExperience.getNecklaceStrengthPlus(PlayerInfoViewControl.currentPlayer.necklaceLevel);
        this._necklaceItem.text += LanguageMgr.GetTranslation("bagAndInfo.bag.NecklacePtetrochemicalView.goodTipII", _loc2_);
      }
      this._necklaceItem.textColor = GoodTip.ITEM_NECKLACE_COLOR;
      _loc3_ = this._displayIdx++;
      this._displayList[_loc3_] = this._necklaceItem;
    }
    else if (this._info.CategoryID == EquipType.HEALSTONE) {
      this._necklaceItem.text = LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.life") + ":" + LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.reply") + this._info.Property2;
      this._necklaceItem.textColor = GoodTip.ITEM_NECKLACE_COLOR;
      _loc3_ = this._displayIdx++;
      this._displayList[_loc3_] = this._necklaceItem;
    }
  }

  createProperties(): void {
    var _loc5_: InventoryItemInfo = null;
    var _loc1_: string = "";
    var _loc2_: string = "";
    var _loc3_: string = "";
    var _loc4_: string = "";
    var _loc66_: string = "";
    var _loc77_: string = "";
    var _loc88_: string = "";
    var _loc99_: string = "";
    if ($is(this._info, InventoryItemInfo)) {
      _loc5_ = $as(this._info, InventoryItemInfo);
      if (_loc5_.AttackCompose > 0) {
        _loc1_ = "(+" + String(_loc5_.AttackCompose) + ")";
      }
      if (_loc5_.DefendCompose > 0) {
        _loc2_ = "(+" + String(_loc5_.DefendCompose) + ")";
      }
      if (_loc5_.AgilityCompose > 0) {
        _loc3_ = "(+" + String(_loc5_.AgilityCompose) + ")";
      }
      if (_loc5_.LuckCompose > 0) {
        _loc4_ = "(+" + String(_loc5_.LuckCompose) + ")";
      }
    }
    if (this._ghostPropertyData != null) {
      if (this._ghostPropertyData.attack > 0) {
        _loc66_ = LanguageMgr.GetTranslation("equipGhost.tip", String(this._ghostPropertyData.attack));
      }
      if (this._ghostPropertyData.defend > 0) {
        _loc77_ = LanguageMgr.GetTranslation("equipGhost.tip", String(this._ghostPropertyData.defend));
      }
      if (this._ghostPropertyData.agility > 0) {
        _loc88_ = LanguageMgr.GetTranslation("equipGhost.tip", String(this._ghostPropertyData.lucky));
      }
      if (this._ghostPropertyData.lucky > 0) {
        _loc99_ = LanguageMgr.GetTranslation("equipGhost.tip", String(this._ghostPropertyData.agility));
      }
    }
    if (this._info.Attack != 0) {
      this._attackTxt.text = (LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.fire") + ":" + String(this._info.Attack) + _loc1_) + _loc66_;
      this._attackTxt.textColor = GoodTip.ITEM_PROPERTIES_COLOR;
      var _loc6_: any = this._displayIdx++;
      this._displayList[_loc6_] = this._attackTxt;
    }
    if (this._info.Defence != 0) {
      this._defenseTxt.text = (LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.recovery") + ":" + String(this._info.Defence) + _loc2_) + _loc77_;
      this._defenseTxt.textColor = GoodTip.ITEM_PROPERTIES_COLOR;
      _loc6_ = this._displayIdx++;
      this._displayList[_loc6_] = this._defenseTxt;
    }
    if (this._info.Agility != 0) {
      this._agilityTxt.text = (LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.agility") + ":" + String(this._info.Agility) + _loc3_) + _loc88_;
      this._agilityTxt.textColor = GoodTip.ITEM_PROPERTIES_COLOR;
      _loc6_ = this._displayIdx++;
      this._displayList[_loc6_] = this._agilityTxt;
    }
    if (this._info.Luck != 0) {
      this._luckTxt.text = (LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.lucky") + ":" + String(this._info.Luck) + _loc4_) + _loc99_;
      this._luckTxt.textColor = GoodTip.ITEM_PROPERTIES_COLOR;
      _loc6_ = this._displayIdx++;
      this._displayList[_loc6_] = this._luckTxt;
    }
    if (this._info.TemplateID == GoodTip.PET_SPECIAL_FOOD) {
      this._gp.text = LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.gp") + ":" + (this._info as InventoryItemInfo).DefendCompose;
      this._gp.textColor = GoodTip.ITEM_PROPERTIES_COLOR;
      _loc6_ = this._displayIdx++;
      this._displayList[_loc6_] = this._gp;
      this._maxGP.text = LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.maxGP") + ":" + (this._info as InventoryItemInfo).AgilityCompose;
      this._maxGP.textColor = GoodTip.ITEM_PROPERTIES_COLOR;
      var _loc7_: any = this._displayIdx++;
      this._displayList[_loc7_] = this._maxGP;
    }
  }

  createHoleItem(): void {
    var _loc1_: any[] = null;
    var _loc2_: any[] = null;
    var _loc3_: InventoryItemInfo = null;
    var _loc4_: number = 0;
    var _loc5_: string = null;
    var _loc6_: any[] = null;
    var _loc7_: FilterFrameText = null;
    var _loc8_: number = 0;
    if (!StringHelper.isNullOrEmpty(this._info.Hole)) {
      _loc1_ = [];
      _loc2_ = this._info.Hole.split("|");
      _loc3_ = $as(this._info, InventoryItemInfo);
      if (_loc2_.length > 0 && String(_loc2_[0]) != "" && _loc3_ != null) {
        _loc4_ = 0;
        while (_loc4_ < _loc2_.length) {
          _loc5_ = String(_loc2_[_loc4_]);
          _loc6_ = _loc5_.split(",");
          if (_loc4_ < 4) {
            if (int(_loc6_[0]) > 0 && int(_loc6_[0]) - _loc3_.StrengthenLevel <= 3 || this.getHole(_loc3_, _loc4_ + 1) >= 0) {
              _loc8_ = int(_loc6_[0]);
              _loc7_ = this.createSingleHole(_loc3_, _loc4_, _loc8_, _loc6_[1]);
              var _loc9_: any = this._displayIdx++;
              this._displayList[_loc9_] = _loc7_;
            }
          }
          else if (_loc3_["Hole" + (_loc4_ + 1) + "Level"] >= 1 || _loc3_["Hole" + (_loc4_ + 1)] > 0) {
            _loc7_ = this.createSingleHole(_loc3_, _loc4_, int.MAX_VALUE, _loc6_[1]);
            _loc9_ = this._displayIdx++;
            this._displayList[_loc9_] = _loc7_;
          }
          _loc4_++;
        }
      }
    }
  }

  creatLevel(): void {
    if (this._info.CategoryID == 50 || this._info.CategoryID == 51 || this._info.CategoryID == 52) {
      this._levelTxt.text = LanguageMgr.GetTranslation("ddt.petEquipLevel", this._info.Property2);
      var _loc1_: any = this._displayIdx++;
      this._displayList[_loc1_] = this._levelTxt;
    }
  }

  createSingleHole(param1: InventoryItemInfo, param2: number, param3: number, param4: number): FilterFrameText {
    param2 |= 0; param3 |= 0; param4 |= 0;
    var _loc6_: ItemTemplateInfo = null;
    var _loc8_: number = 0;
    var _loc5_: FilterFrameText = this._holes[param2];
    var _loc7_: number = this.getHole(param1, param2 + 1);
    if (param1.StrengthenLevel >= param3) {
      if (_loc7_ <= 0) {
        _loc5_.text = this.getHoleType(param4) + ":" + LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.holeenable");
        _loc5_.textColor = GoodTip.ITEM_HOLES_COLOR;
      }
      else {
        _loc6_ = ItemManager.Instance.getTemplateById(_loc7_);
        if (_loc6_) {
          _loc5_.text = _loc6_.Data;
          _loc5_.textColor = GoodTip.ITEM_HOLE_RESERVE_COLOR;
        }
      }
    }
    else if (param2 >= 4) {
      _loc8_ = int(param1["Hole" + (param2 + 1) + "Level"]);
      if (_loc7_ > 0) {
        _loc6_ = ItemManager.Instance.getTemplateById(_loc7_);
        _loc5_.text = _loc6_.Data + LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.holeLv", param1["Hole" + (param2 + 1) + "Level"]);
        if (Math.floor(_loc6_.Level + 1 >> 1) <= _loc8_) {
          _loc5_.textColor = GoodTip.ITEM_HOLE_RESERVE_COLOR;
        }
        else {
          _loc5_.textColor = GoodTip.ITEM_HOLE_GREY_COLOR;
        }
      }
      else {
        _loc5_.text = this.getHoleType(param4) + StringHelper.format(LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.holeLv", param1["Hole" + (param2 + 1) + "Level"]));
        _loc5_.textColor = GoodTip.ITEM_HOLES_COLOR;
      }
    }
    else if (_loc7_ <= 0) {
      _loc5_.text = this.getHoleType(param4) + StringHelper.format(LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.holerequire"), param3.toString());
      _loc5_.textColor = GoodTip.ITEM_HOLE_GREY_COLOR;
    }
    else {
      _loc6_ = ItemManager.Instance.getTemplateById(_loc7_);
      if (_loc6_) {
        _loc5_.text = _loc6_.Data + StringHelper.format(LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.holerequire"), param3.toString());
        _loc5_.textColor = GoodTip.ITEM_HOLE_GREY_COLOR;
      }
    }
    return _loc5_;
  }

  getHole(param1: InventoryItemInfo, param2: number): number {
    param2 |= 0;
    return int(param1["Hole" + param2.toString()]);
  }

  getHoleType(param1: number): string {
    param1 |= 0;
    switch (param1) {
      case 1:
        return LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.trianglehole");
      case 2:
        return LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.recthole");
      case 3:
        return LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.ciclehole");
      default:
        return LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.unknowhole");
    }
  }

  createOperationItem(): void {
    var _loc2_: number = 0;
    if (this._info.NeedLevel > 1) {
      if (PlayerManager.Instance.Self.Grade >= this._info.NeedLevel) {
        _loc2_ = GoodTip.ITEM_NEED_LEVEL_COLOR;
      }
      else {
        _loc2_ = GoodTip.ITEM_NEED_LEVEL_FAILED_COLOR;
      }
      this._needLevelTxt.text = LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.need") + ":" + String(this._info.NeedLevel);
      this._needLevelTxt.textColor = _loc2_;
      var _loc3_: any = this._displayIdx++;
      this._displayList[_loc3_] = this._needLevelTxt;
    }
    if (this._info.NeedSex == 1) {
      this._needSexTxt.text = LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.man");
      this._needSexTxt.textColor = !!PlayerManager.Instance.Self.Sex ? uint(uint(GoodTip.ITEM_NEED_SEX_COLOR)) : uint(uint(GoodTip.ITEM_NEED_SEX_FAILED_COLOR));
      _loc3_ = this._displayIdx++;
      this._displayList[_loc3_] = this._needSexTxt;
    }
    else if (this._info.NeedSex == 2) {
      this._needSexTxt.text = LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.woman");
      this._needSexTxt.textColor = !!PlayerManager.Instance.Self.Sex ? uint(uint(GoodTip.ITEM_NEED_SEX_FAILED_COLOR)) : uint(uint(GoodTip.ITEM_NEED_SEX_COLOR));
      _loc3_ = this._displayIdx++;
      this._displayList[_loc3_] = this._needSexTxt;
    }
    var _loc1_: string = "";
    if (this._info.CanStrengthen && this._info.CanCompose) {
      _loc1_ = LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.may");
      if (EquipType.isRongLing(this._info)) {
        _loc1_ += LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.melting");
      }
      this._upgradeType.text = _loc1_;
      this._upgradeType.textColor = GoodTip.ITEM_UPGRADE_TYPE_COLOR;
      _loc3_ = this._displayIdx++;
      this._displayList[_loc3_] = this._upgradeType;
    }
    else if (this._info.CanCompose) {
      _loc1_ = LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.compose");
      if (EquipType.isRongLing(this._info)) {
        _loc1_ += LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.melting");
      }
      this._upgradeType.text = _loc1_;
      this._upgradeType.textColor = GoodTip.ITEM_UPGRADE_TYPE_COLOR;
      _loc3_ = this._displayIdx++;
      this._displayList[_loc3_] = this._upgradeType;
    }
    else if (this._info.CanStrengthen) {
      _loc1_ = LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.strong");
      if (EquipType.isRongLing(this._info)) {
        _loc1_ += LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.melting");
      }
      this._upgradeType.text = _loc1_;
      this._upgradeType.textColor = GoodTip.ITEM_UPGRADE_TYPE_COLOR;
      _loc3_ = this._displayIdx++;
      this._displayList[_loc3_] = this._upgradeType;
    }
    else if (EquipType.isRongLing(this._info)) {
      _loc1_ += LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.canmelting");
      this._upgradeType.text = _loc1_;
      this._upgradeType.textColor = GoodTip.ITEM_UPGRADE_TYPE_COLOR;
      _loc3_ = this._displayIdx++;
      this._displayList[_loc3_] = this._upgradeType;
    }
  }

  createDescript(): void {
    if (this._info.Description == "") {
      return;
    }
    this._descriptionTxt.text = this._info.Description;
    this._descriptionTxt.height = this._descriptionTxt.textHeight + 10;
    var _loc1_: any = this._displayIdx++;
    this._displayList[_loc1_] = this._descriptionTxt;
  }

  ShowBound(param1: InventoryItemInfo): boolean {
    return param1.CategoryID != EquipType.SEED && param1.CategoryID != EquipType.MANURE && param1.CategoryID != EquipType.VEGETABLE;
  }

  createBindType(): void {
    var _loc1_: InventoryItemInfo = $as(this._info, InventoryItemInfo);
    if (_loc1_ && this.ShowBound(_loc1_)) {
      if (_loc1_.IsVisleBound == true) {
        this._boundImage.setFrame(!!_loc1_.IsBinds ? int(int(GoodTip.BOUND)) : int(int(GoodTip.UNBOUND)));
        PositionUtils.setPos(this._boundImage, this._bindImageOriginalPos);
        this.addChild(this._boundImage);
      }
      if (!_loc1_.IsBinds) {
        if (_loc1_.BindType == 3) {
          this._bindTypeTxt.text = LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.bangding");
          this._bindTypeTxt.textColor = GoodTip.ITEM_NORMAL_COLOR;
          var _loc2_: any = this._displayIdx++;
          this._displayList[_loc2_] = this._bindTypeTxt;
        }
        else if (this._info.BindType == 2) {
          this._bindTypeTxt.text = LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.zhuangbei");
          this._bindTypeTxt.textColor = GoodTip.ITEM_NORMAL_COLOR;
          _loc2_ = this._displayIdx++;
          this._displayList[_loc2_] = this._bindTypeTxt;
        }
        else if (this._info.BindType == 4) {
          if (this._boundImage.parent) {
            this._boundImage.parent.removeChild(this._boundImage);
          }
        }
      }
    }
    else if (this._boundImage.parent) {
      this._boundImage.parent.removeChild(this._boundImage);
    }
  }

  createRemainTime(): void {
    var _loc1_: number = NaN;
    var _loc2_: InventoryItemInfo = null;
    var _loc3_: number = NaN;
    var _loc4_: number = NaN;
    var _loc5_: string = null;
    var _loc6_: number = NaN;
    var _string1: string = null;
    var _string2: string = null;
    var _int1: number = 0;
    if (this._remainTimeBg.parent) {
      this._remainTimeBg.parent.removeChild(this._remainTimeBg);
    }
    if ($is(this._info, InventoryItemInfo)) {
      _loc2_ = $as(this._info, InventoryItemInfo);
      _loc3_ = _loc2_.getRemainDate();
      _loc4_ = _loc2_.getColorValidDate();
      _loc5_ = _loc2_.CategoryID == EquipType.ARM ? LanguageMgr.GetTranslation("bag.changeColor.tips.armName") : "";
      if (_loc4_ > 0 && _loc4_ != int.MAX_VALUE) {
        if (_loc4_ >= 1) {
          this._remainTimeTxt.text = (!!_loc2_.IsUsed ? LanguageMgr.GetTranslation("bag.changeColor.tips.name") + LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.less") : LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.time")) + Math.ceil(_loc4_) + LanguageMgr.GetTranslation("shop.ShopIIShoppingCarItem.day");
          this._remainTimeTxt.textColor = GoodTip.ITEM_NORMAL_COLOR;
          var _loc7_: any = this._displayIdx++;
          this._displayList[_loc7_] = this._remainTimeTxt;
        }
        else {
          _loc6_ = Math.floor(_loc4_ * 24);
          if (_loc6_ < 1) {
            _loc6_ = 1;
          }
          this._remainTimeTxt.text = (!!_loc2_.IsUsed ? LanguageMgr.GetTranslation("bag.changeColor.tips.name") + LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.less") : LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.time")) + _loc6_ + LanguageMgr.GetTranslation("hours");
          this._remainTimeTxt.textColor = GoodTip.ITEM_NORMAL_COLOR;
          _loc7_ = this._displayIdx++;
          this._displayList[_loc7_] = this._remainTimeTxt;
        }
      }
      if (_loc3_ == int.MAX_VALUE) {
        this._remainTimeTxt.text = LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.use");
        this._remainTimeTxt.textColor = GoodTip.ITEM_ETERNAL_COLOR;
        _loc7_ = this._displayIdx++;
        this._displayList[_loc7_] = this._remainTimeTxt;
      }
      else if (_loc3_ > 0) {
        if (_loc3_ > 1) {
          _loc1_ = Math.ceil(_loc3_);
          this._remainTimeTxt.text = (!!_loc2_.IsUsed ? _loc5_ + LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.less") : LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.time")) + "  " + _loc1_ + "  " + LanguageMgr.GetTranslation("shop.ShopIIShoppingCarItem.day");
          this._remainTimeTxt.textColor = GoodTip.ITEM_NORMAL_COLOR;
          _loc7_ = this._displayIdx++;
          this._displayList[_loc7_] = this._remainTimeTxt;
        }
        else {
          _loc1_ = Math.floor(_loc3_ * 24);
          _loc1_ = _loc1_ < 1 ? Number(Number(1)) : Number(Number(_loc1_));
          this._remainTimeTxt.text = (!!_loc2_.IsUsed ? _loc5_ + LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.less") : LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.time")) + "  " + _loc1_ + "  " + LanguageMgr.GetTranslation("hours");
          this._remainTimeTxt.textColor = GoodTip.ITEM_NORMAL_COLOR;
          _loc7_ = this._displayIdx++;
          this._displayList[_loc7_] = this._remainTimeTxt;
        }
        this.addChild(this._remainTimeBg);
      }
      else if (!isNaN(_loc3_)) {
        this._remainTimeTxt.text = LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.over");
        this._remainTimeTxt.textColor = GoodTip.ITEM_PAST_DUE_COLOR;
        _loc7_ = this._displayIdx++;
        this._displayList[_loc7_] = this._remainTimeTxt;
      }
      if (_loc2_.isHasLatentEnergy) {
        _string1 = TimeManager.Instance.getMaxRemainDateStr(_loc2_.latentEnergyEndTime, 2);
        _string2 = this._remainTimeTxt.text;
        _string2 = _string2 + LanguageMgr.GetTranslation("ddt.latentEnergy.tipRemainDateTxt", _string1);
        _int1 = this._remainTimeTxt.textColor;
        this._remainTimeTxt.text = _string2;
        this._remainTimeTxt.textColor = _int1;
      }
    }
  }

  createGoldRemainTime(): void {
    var _loc1_: number = NaN;
    var _loc2_: InventoryItemInfo = null;
    var _loc3_: number = NaN;
    var _loc4_: number = NaN;
    var _loc5_: string = null;
    if (this._remainTimeBg.parent) {
      this._remainTimeBg.parent.removeChild(this._remainTimeBg);
    }
    if ($is(this._info, InventoryItemInfo)) {
      _loc2_ = $as(this._info, InventoryItemInfo);
      _loc3_ = _loc2_.getGoldRemainDate();
      _loc4_ = _loc2_.goldValidDate;
      _loc5_ = _loc2_.goldBeginTime;
      if (($as(this._info, InventoryItemInfo)).isGold) {
        if (_loc3_ >= 1) {
          _loc1_ = Math.ceil(_loc3_);
          this._goldRemainTimeTxt.text = LanguageMgr.GetTranslation("wishBead.GoodsTipPanel.txt1") + _loc1_ + LanguageMgr.GetTranslation("wishBead.GoodsTipPanel.txt2");
        }
        else {
          _loc1_ = Math.floor(_loc3_ * 24);
          _loc1_ = _loc1_ < 1 ? Number(Number(1)) : Number(Number(_loc1_));
          this._goldRemainTimeTxt.text = LanguageMgr.GetTranslation("wishBead.GoodsTipPanel.txt1") + _loc1_ + LanguageMgr.GetTranslation("wishBead.GoodsTipPanel.txt3");
        }
        this.addChild(this._remainTimeBg);
        this._goldRemainTimeTxt.textColor = GoodTip.ITEM_NORMAL_COLOR;
        var _loc6_: any = this._displayIdx++;
        this._displayList[_loc6_] = this._goldRemainTimeTxt;
      }
    }
  }

  createFightPropConsume(): void {
    if (this._info.CategoryID == EquipType.FRIGHTPROP) {
      this._fightPropConsumeTxt.text = " " + LanguageMgr.GetTranslation("tank.view.common.RoomIIPropTip.consume") + this._info.Property4;
      this._fightPropConsumeTxt.textColor = GoodTip.ITEM_FIGHT_PROP_CONSUME_COLOR;
      var _loc1_: any = this._displayIdx++;
      this._displayList[_loc1_] = this._fightPropConsumeTxt;
    }
  }

  createBoxTimeItem(): void {
    var _loc1_: Date = null;
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    if (EquipType.isTimeBox(this._info)) {
      _loc1_ = DateUtils.getDateByStr(($as(this._info, InventoryItemInfo)).BeginDate);
      _loc2_ = int(int(this._info.Property3) * 60 - (TimeManager.Instance.Now().getTime() - _loc1_.getTime()) / 1000);
      if (_loc2_ > 0) {
        _loc3_ = int(_loc2_ / 3600);
        _loc4_ = int(_loc2_ % 3600 / 60);
        _loc4_ = _loc4_ > 0 ? int(int(_loc4_)) : int(int(1));
        this._boxTimeTxt.text = LanguageMgr.GetTranslation("ddt.userGuild.boxTip", _loc3_, _loc4_);
        this._boxTimeTxt.textColor = GoodTip.ITEM_NORMAL_COLOR;
        var _loc5_: any = this._displayIdx++;
        this._displayList[_loc5_] = this._boxTimeTxt;
      }
    }
  }

  createStrenthLevel(): void {
    var _loc1_: InventoryItemInfo = $as(this._info, InventoryItemInfo);
    if (_loc1_ && _loc1_.StrengthenLevel > 0) {
      if (_loc1_.isGold) {
        this._strengthenLevelImage.setFrame(16);
      }
      else {
        this._strengthenLevelImage.setFrame(_loc1_.StrengthenLevel);
      }
      this.addChild(this._strengthenLevelImage);
      if (this._boundImage.parent) {
        this._boundImage.x = this._strengthenLevelImage.x + this._strengthenLevelImage.displayWidth / 2 - this._boundImage.width / 2;
        this._boundImage.y = this._lines[0].y + 4;
      }
      this._maxWidth = int(Math.max(this._strengthenLevelImage.x + this._strengthenLevelImage.displayWidth, this._maxWidth));
      this._width = this._tipbackgound.width = this._maxWidth + 8;
      if (this._ghostStartsContainer) {
        this._ghostStartsContainer.x = this._strengthenLevelImage.x + (this._strengthenLevelImage.displayWidth - this._ghostStartsContainer.width >> 1) - 23;
        this._autoGhostWidth = int(this._ghostStartsContainer.x + this._ghostStartsContainer.width);
      }
    }
  }

  seperateLine(): void {
    var _loc1_: Image = null;
    ++this._lineIdx;
    if (this._lines.length < this._lineIdx) {
      _loc1_ = ComponentFactory.Instance.creatComponentByStylename("HRuleAsset");
      this._lines.push(_loc1_);
    }
    var _loc2_: any = this._displayIdx++;
    this._displayList[_loc2_] = this._lines[this._lineIdx - 1];
  }

  createLatentEnergy(): void {
    var _loc1_: InventoryItemInfo = null;
    var _loc2_: any[] = null;
    var _loc3_: number = 0;
    var _loc4_: LatentEnergyTipItem = null;
    var _loc5_: LatentEnergyTipItem = null;
    if ($is(this._info, InventoryItemInfo)) {
      _loc1_ = $as(this._info, InventoryItemInfo);
      if (_loc1_.isHasLatentEnergy) {
        _loc2_ = _loc1_.latentEnergyCurList;
        _loc3_ = 0;
        while (_loc3_ < 4) {
          _loc4_ = new LatentEnergyTipItem();
          _loc4_.setView(_loc3_, _loc2_[_loc3_]);
          this._displayList[this._displayIdx++] = _loc4_;
          _loc3_++;
        }
      }
    }
  }

  getGhostPropertyData(): GhostPropertyData {
    var _loc1_: GhostPropertyData = null;
    var _loc2_: InventoryItemInfo = $as(this._info, InventoryItemInfo);
    if (_loc2_ == null) {
      return null;
    }
    var _loc3_: PlayerInfo = PlayerInfoViewControl.currentPlayer || PlayerManager.Instance.Self;
    var _loc4_: any = _loc3_.ID != PlayerManager.Instance.Self.ID;
    var _loc5_: boolean = _loc2_.BagType == 0 && _loc2_.Place <= 30;
    if (_loc4_) {
      _loc1_ = !!_loc5_ ? EquipGhostManager.getInstance().getPorpertyData(_loc2_, _loc3_) : null;
    }
    else {
      _loc1_ = _loc2_.fromBag && (_loc5_ || EquipGhostManager.getInstance().isEquipGhosting()) ? EquipGhostManager.getInstance().getPorpertyData(_loc2_, _loc3_) : null;
    }
    return _loc1_;
  }

  creatGemstone(): void {
    var _loc1_: InventoryItemInfo = null;
    var _loc2_: number = 0;
    var _loc3_: FilterFrameText = null;
    var _loc4_: GemstonTipItem = null;
    var _loc5_: number = 0;
    var _loc6_: string = null;
    var _loc7_: number = 0;
    var _loc8_: any = null;
    var _loc9_: string = null;
    var _loc10_: string = null;
    if ($is(this._info, InventoryItemInfo)) {
      _loc1_ = $as(this._info, InventoryItemInfo);
      if (_loc1_.gemstoneList) {
        if (_loc1_.gemstoneList.length == 0) {
          return;
        }
        _loc9_ = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.GoldenAddAttack");
        _loc10_ = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.GoldenReduceDamage");
        _loc2_ = 0;
        while (_loc2_ < 3) {
          if (_loc1_.gemstoneList[_loc2_].level > 0) {
            _loc3_ = ComponentFactory.Instance.creatComponentByStylename("core.GoodsTipItemNameTxtString");
            _loc4_ = new GemstonTipItem();
            this._displayList[this._displayIdx++] = _loc4_;
            _loc5_ = _loc1_.gemstoneList[_loc2_].level;
            if (_loc1_.gemstoneList[_loc2_].fightSpiritId == 100001) {
              if (_loc1_.gemstoneList[_loc2_].level == 6) {
                _loc6_ = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.goldenGemstoneAtc", GemstoneManager.Instance.redInfoList[_loc5_].attack + _loc9_);
              }
              else {
                _loc6_ = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.redGemstoneAtc", _loc5_, GemstoneManager.Instance.redInfoList[_loc5_].attack);
              }
              _loc7_ = GemstoneManager.Instance.redInfoList[_loc5_].attack;
            }
            else if (_loc1_.gemstoneList[_loc2_].fightSpiritId == 100002) {
              if (_loc1_.gemstoneList[_loc2_].level == 6) {
                _loc6_ = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.goldenGemstoneDef", GemstoneManager.Instance.bluInfoList[_loc5_].defence + _loc10_);
              }
              else {
                _loc6_ = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.bluGemstoneDef", _loc5_, GemstoneManager.Instance.bluInfoList[_loc5_].defence);
              }
              _loc7_ = GemstoneManager.Instance.bluInfoList[_loc5_].defence;
            }
            else if (_loc1_.gemstoneList[_loc2_].fightSpiritId == 100003) {
              if (_loc1_.gemstoneList[_loc2_].level == 6) {
                _loc6_ = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.goldenGemstoneAgi", GemstoneManager.Instance.greInfoList[_loc5_].agility + _loc9_);
              }
              else {
                _loc6_ = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.gesGemstoneAgi", _loc5_, GemstoneManager.Instance.greInfoList[_loc5_].agility);
              }
              _loc7_ = GemstoneManager.Instance.greInfoList[_loc5_].agility;
            }
            else if (_loc1_.gemstoneList[_loc2_].fightSpiritId == 100004) {
              if (_loc1_.gemstoneList[_loc2_].level == 6) {
                _loc6_ = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.goldenGemstoneLuk", GemstoneManager.Instance.yelInfoList[_loc5_].luck + _loc10_);
              }
              else {
                _loc6_ = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.yelGemstoneLuk", _loc5_, GemstoneManager.Instance.yelInfoList[_loc5_].luck);
              }
              _loc7_ = GemstoneManager.Instance.yelInfoList[_loc5_].luck;
            }
            else if (_loc1_.gemstoneList[_loc2_].fightSpiritId == 100005) {
              if (_loc1_.gemstoneList[_loc2_].level == 6) {
                _loc6_ = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.goldenGemstoneHp", GemstoneManager.Instance.purpleInfoList[_loc5_].blood + _loc10_);
              }
              else {
                _loc6_ = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.purpleGemstoneLuk", _loc5_, GemstoneManager.Instance.purpleInfoList[_loc5_].blood);
              }
              _loc7_ = GemstoneManager.Instance.purpleInfoList[_loc5_].blood;
            }
            _loc8_ = new Object();
            _loc8_.id = _loc1_.gemstoneList[_loc2_].fightSpiritId;
            _loc8_.str = _loc6_;
            _loc4_.setInfo(_loc8_);
          }
          _loc2_++;
        }
      }
    }
  }

}
$class(GoodTip, "ddt.view.tips.GoodTip", {
  implements: [Disposeable, ITip],
  fields(this: GoodTip) {
    this._strengthenLevelImage ??= null;
    this._fusionLevelImage ??= null;
    this._boundImage ??= null;
    this._nameTxt ??= null;
    this._qualityItem ??= null;
    this._typeItem ??= null;
    this._mainPropertyItem ??= null;
    this._armAngleItem ??= null;
    this._otherHp ??= null;
    this._necklaceItem ??= null;
    this._attackTxt ??= null;
    this._defenseTxt ??= null;
    this._agilityTxt ??= null;
    this._luckTxt ??= null;
    this._needLevelTxt ??= null;
    this._needSexTxt ??= null;
    this._holes ??= null;
    this._upgradeType ??= null;
    this._descriptionTxt ??= null;
    this._bindTypeTxt ??= null;
    this._remainTimeTxt ??= null;
    this._goldRemainTimeTxt ??= null;
    this._fightPropConsumeTxt ??= null;
    this._boxTimeTxt ??= null;
    this._info ??= null;
    this._bindImageOriginalPos ??= null;
    this._maxWidth ??= 0;
    this._minWidth = 196;
    this._isArmed ??= false;
    this._displayList ??= null;
    this._displayIdx ??= 0;
    this._lines ??= null;
    this._lineIdx ??= 0;
    this._isReAdd ??= false;
    this._remainTimeBg ??= null;
    this._gp ??= null;
    this._maxGP ??= null;
    this._levelTxt ??= null;
    this._laterEquipmentView$GoodTip ??= null;
    this._suitIcon ??= null;
    this._nameContent ??= null;
    this._ghostPropertyData ??= null;
    this._ghostStartsContainer = null;
    this._autoGhostWidth ??= 0;
    this._holes = [];
  },
  describe: "a:tipData:Object:readwrite",
});
