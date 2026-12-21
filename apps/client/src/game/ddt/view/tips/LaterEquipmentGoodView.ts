// Gerado de `ddt/view/tips/LaterEquipmentGoodView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $vector, int, uint } from "@ddt/flash/as3";
import { Component } from "../../../com/pickgliss/ui/core/Component";
import { ItemTemplateInfo } from "../../data/goods/ItemTemplateInfo";
import { ItemManager } from "../../manager/ItemManager";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../../manager/PlayerManager";
import { LanguageMgr } from "../../manager/LanguageMgr";
import { QualityType } from "../../data/goods/QualityType";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { ScaleBitmapImage } from "../../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { SuitTemplateInfo } from "../../data/goods/SuitTemplateInfo";
import type { InventoryItemInfo } from "../../data/goods/InventoryItemInfo";
import type { PlayerInfo } from "../../data/player/PlayerInfo";
import type { EquipSuitTemplateInfo } from "../../data/goods/EquipSuitTemplateInfo";

export class LaterEquipmentGoodView extends Component {
  declare SUITNUM: number;
  declare _bg: ScaleBitmapImage;
  declare _topName: FilterFrameText;
  declare _setNum: FilterFrameText;
  declare _rule1: ScaleBitmapImage;
  declare _rule2: ScaleBitmapImage;
  declare _setsPropVec: FilterFrameText[];
  declare _validity: FilterFrameText[];
  declare _thisHeight: number;
  declare _thisWidht: number;
  declare _info: SuitTemplateInfo;
  declare _itemInfo: ItemTemplateInfo;
  declare _EquipInfo: InventoryItemInfo;
  declare _playerInfo: PlayerInfo;
  declare _suitId: number;
  declare _ContainEquip: any[];

  static readonly THISWIDTH: number = 200;
  static readonly EQUIPNUM: number = 19;
  static isShow: boolean = true;

  constructor() {
    super();
  }

  init(): void {
    super.init();
    this.mouseChildren = false;
    this.mouseEnabled = false;
  }

  initData(): void {
    var _loc2_: any[] = null;
    if (ItemManager.Instance.EquipSuit) {
      _loc2_ = $as(ItemManager.Instance.EquipSuit.get(this._info.SuitId), "Array");
      if (_loc2_) {
        this.SUITNUM = _loc2_.length;
      }
    }
    this._setsPropVec = $vector(this.SUITNUM, null);
    this._validity = $vector(this.SUITNUM, null);
    var _loc1_: number = 0;
    while (_loc1_ < this.SUITNUM) {
      this._setsPropVec[_loc1_] = ComponentFactory.Instance.creatComponentByStylename("CardsTipPanel.setsPropText");
      this._validity[_loc1_] = ComponentFactory.Instance.creatComponentByStylename("CardsTipPanel.setsPropText");
      _loc1_++;
    }
  }

  showText(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this.SUITNUM) {
      this.addChild(this._setsPropVec[_loc1_]);
      this.addChild(this._validity[_loc1_]);
      _loc1_++;
    }
  }

  get tipData(): any {
    return this._tipData;
  }

  set tipData(param1: any) {
    if (param1) {
      this._itemInfo = $as(param1, ItemTemplateInfo);
      this.visible = true;
      this._tipData = this._itemInfo;
      this._suitId = this._itemInfo.SuitId;
      if (this._suitId != 0) {
        this._info = ItemManager.Instance.getSuitTemplateByID(String(this._suitId));
        if (this._info) {
          this.showTip();
        }
        else {
          this.visible = false;
        }
      }
      else {
        this.visible = false;
      }
    }
    else {
      this.visible = false;
    }
  }

  showTip(): void {
    this.updateView();
  }

  updateView(): void {
    this.clear();
    this.initData();
    this.showText();
    this.showHeadPart();
    this.showMiddlePart();
    this.showButtomPart();
    this.upBackground();
  }

  addChildren(): void {
    super.addChildren();
    this._bg = ComponentFactory.Instance.creatComponentByStylename("core.GoodsTipBg");
    this._rule1 = ComponentFactory.Instance.creatComponentByStylename("HRuleAsset");
    this._rule2 = ComponentFactory.Instance.creatComponentByStylename("HRuleAsset");
    this._topName = ComponentFactory.Instance.creatComponentByStylename("CardsTipPanel.name");
    this._setNum = ComponentFactory.Instance.creatComponentByStylename("CardsTipPanel.name");
    this.addChild(this._bg);
    this.addChild(this._rule1);
    this.addChild(this._rule2);
    this.addChild(this._topName);
    this.addChild(this._setNum);
  }

  showHeadPart(): void {
    this._topName.text = this._info.SuitName;
    if (!LaterEquipmentGoodView.isShow) {
      this._topName.textColor = 10066329;
    }
    this._rule1.x = this._topName.x;
    this._rule1.y = this._topName.y + this._topName.textHeight + 10;
    this._thisHeight = int(this._rule1.y + this._rule1.height);
    this._thisWidht = this._thisWidht > this._rule1.y + this._rule1.width ? int(int(this._thisWidht)) : int(int(this._rule1.y + this._rule1.width));
  }

  showMiddlePart(): void {
    var _loc6_: number = 0;
    var _loc1_: any[] = null;
    _loc6_ = 0;
    var _loc7_: ItemTemplateInfo = null;
    var _loc8_: EquipSuitTemplateInfo = null;
    var _loc9_: any[] = null;
    var _loc10_: number = 0;
    var _loc11_: number = 0;
    this._playerInfo = !!Boolean(ItemManager.Instance.playerInfo) ? ItemManager.Instance.playerInfo : PlayerManager.Instance.Self;
    this._ContainEquip = $as(ItemManager.Instance.EquipSuit.get(this._info.SuitId), "Array");
    if (this._ContainEquip == null) {
      return;
    }
    _loc1_ = new Array();
    var _loc2_: any[] = new Array();
    var _loc3_: any[] = new Array();
    var _loc4_: number = 0;
    while (_loc4_ < this._ContainEquip.length) {
      if (this._ContainEquip[_loc4_]) {
        _loc7_ = ItemManager.Instance.getTemplateById(int(this._ContainEquip[_loc4_]));
        _loc1_.push(this._ContainEquip[_loc4_].PartName);
      }
      _loc4_++;
    }
    var _loc5_: number = 0;
    while (_loc5_ < LaterEquipmentGoodView.EQUIPNUM) {
      this._EquipInfo = this._playerInfo.Bag.getItemAt(_loc5_);
      if (this._EquipInfo != null) {
        _loc3_.push(this._EquipInfo.TemplateID);
      }
      _loc5_++;
    }
    _loc6_ = 0;
    while (_loc6_ < this._setsPropVec.length) {
      if (_loc6_ < _loc1_.length) {
        this._setsPropVec[_loc6_].visible = true;
        this._setsPropVec[_loc6_].text = _loc1_[_loc6_];
        _loc8_ = ItemManager.Instance.getEquipSuitbyContainEquip(this._setsPropVec[_loc6_].text);
        _loc9_ = _loc8_.ContainEquip.split(",");
        _loc10_ = 0;
        while (_loc10_ < _loc3_.length) {
          _loc11_ = 0;
          while (_loc11_ < _loc9_.length) {
            if (_loc9_[_loc11_] == _loc3_[_loc10_]) {
              this._setsPropVec[_loc6_].textColor = 10092339;
            }
            this._setsPropVec[_loc6_].textColor = 10066329;
            _loc11_++;
          }
          _loc10_++;
        }
        if (!LaterEquipmentGoodView.isShow) {
          this._setsPropVec[_loc6_].textColor = 10066329;
        }
        if (!LaterEquipmentGoodView.isShow) {
          this._setsPropVec[_loc6_].textColor = 10066329;
        }
        this._setsPropVec[_loc6_].y = this._rule1.y + this._rule1.height + 8 + 24 * _loc6_;
        if (_loc6_ == _loc1_.length - 1) {
          this._rule2.x = this._setsPropVec[_loc6_].x;
          this._rule2.y = this._setsPropVec[_loc6_].y + this._setsPropVec[_loc6_].textHeight + 12;
        }
      }
      else {
        this._setsPropVec[_loc6_].visible = false;
      }
      _loc6_++;
    }
    this._thisHeight = int(this._rule2.y + this._rule2.height);
  }

  showButtomPart(): void {
    var _loc5_: number = 0;
    var _loc6_: any[] = null;
    var _loc7_: number = 0;
    var _loc8_: number = 0;
    var _loc9_: number = 0;
    var _loc1_: any[] = new Array();
    var _loc2_: any[] = new Array();
    var _loc3_: number = 0;
    while (_loc3_ < LaterEquipmentGoodView.EQUIPNUM) {
      this._EquipInfo = this._playerInfo.Bag.getItemAt(_loc3_);
      if (this._EquipInfo != null) {
        _loc2_.push(this._EquipInfo.TemplateID);
      }
      _loc3_++;
    }
    var _loc4_: number = 0;
    while (_loc4_ < this._ContainEquip.length) {
      _loc6_ = this._ContainEquip[_loc4_].ContainEquip.split(",");
      _loc7_ = 0;
      while (_loc7_ < _loc6_.length) {
        _loc8_ = 0;
        while (_loc8_ < _loc2_.length) {
          if (_loc2_[_loc8_] == _loc6_[_loc7_]) {
            _loc1_.push(_loc8_);
          }
          _loc8_++;
        }
        _loc7_++;
      }
      _loc4_++;
    }
    _loc5_ = 0;
    while (_loc5_ < this.SUITNUM) {
      if (this._info["SkillDescribe" + (_loc5_ + 1)] != "") {
        this._validity[_loc5_].visible = true;
        _loc9_ = int(this._info["EqipCount" + (_loc5_ + 1)]);
        if (_loc1_.length >= _loc9_) {
          this._validity[_loc5_].text = LanguageMgr.GetTranslation("ddt.cardSystem.cardsTipPanel.equip", _loc9_) + "\n    " + this._info["SkillDescribe" + (_loc5_ + 1)];
          this._validity[_loc5_].textColor = uint(QualityType.QUALITY_COLOR[2]);
          if (!LaterEquipmentGoodView.isShow) {
            this._validity[_loc5_].text = LanguageMgr.GetTranslation("ddt.goodTip.laterEquipmentGoodView.equip", _loc9_) + "\n    " + this._info["SkillDescribe" + (_loc5_ + 1)];
            this._validity[_loc5_].textColor = 10066329;
          }
        }
        else {
          this._validity[_loc5_].text = LanguageMgr.GetTranslation("ddt.cardSystem.cardsTipPanel.equip", _loc9_) + "\n    " + this._info["SkillDescribe" + (_loc5_ + 1)];
          this._validity[_loc5_].textColor = 10066329;
          if (!LaterEquipmentGoodView.isShow) {
            this._validity[_loc5_].text = LanguageMgr.GetTranslation("ddt.goodTip.laterEquipmentGoodView.equip", _loc9_) + "\n    " + this._info["SkillDescribe" + (_loc5_ + 1)];
            this._validity[_loc5_].textColor = 10066329;
          }
        }
      }
      else {
        this._validity[_loc5_].visible = false;
      }
      this._validity[_loc5_].y = this._thisHeight + 4;
      this._thisHeight = int(this._validity[_loc5_].y + this._validity[_loc5_].textHeight);
      this._thisWidht = this._thisWidht > this._validity[_loc5_].x + this._validity[_loc5_].textWidth ? int(int(this._thisWidht)) : int(int(this._validity[_loc5_].x + this._validity[_loc5_].textWidth));
      _loc5_++;
    }
    this._setNum.text = "(" + _loc1_.length + "/" + this._ContainEquip.length + ")";
    this._setNum.x = this._topName.textWidth + 12;
    this._setNum.y = this._topName.y;
  }

  upBackground(): void {
    this._bg.height = this._thisHeight + 13;
    this._bg.width = this._thisWidht + 13;
    this.updateWH();
  }

  updateWH(): void {
    this._width = this._bg.width;
    this._height = this._bg.height;
  }

  clear(): void {
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    this.SUITNUM = 0;
    if (this._setsPropVec && this._setsPropVec.length > 0) {
      _loc1_ = 0;
      while (_loc1_ < this._setsPropVec.length) {
        this._setsPropVec[_loc1_].dispose();
        this._setsPropVec[_loc1_] = null;
        _loc1_++;
      }
      this._setsPropVec = null;
    }
    if (this._validity && this._validity.length > 0) {
      _loc2_ = 0;
      while (_loc2_ < this._validity.length) {
        this._validity[_loc2_].dispose();
        this._validity[_loc2_] = null;
        _loc2_++;
      }
      this._validity = null;
    }
  }

  dispose(): void {
    super.dispose();
    if (this._bg) {
      this._bg.dispose();
      this._bg = null;
    }
    if (this._rule1) {
      this._rule1.dispose();
      this._rule1 = null;
    }
    if (this._rule2) {
      this._rule2.dispose();
      this._rule2 = null;
    }
    if (this._topName) {
      this._topName.dispose();
      this._topName = null;
    }
    if (this._setNum) {
      this._setNum.dispose();
      this._setNum = null;
    }
    this.clear();
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(LaterEquipmentGoodView, "ddt.view.tips.LaterEquipmentGoodView", {
  fields(this: LaterEquipmentGoodView) {
    this.SUITNUM ??= 0;
    this._bg ??= null;
    this._topName ??= null;
    this._setNum ??= null;
    this._rule1 ??= null;
    this._rule2 ??= null;
    this._setsPropVec ??= null;
    this._validity ??= null;
    this._thisHeight ??= 0;
    this._thisWidht ??= 0;
    this._info ??= null;
    this._itemInfo ??= null;
    this._EquipInfo ??= null;
    this._playerInfo ??= null;
    this._suitId ??= 0;
    this._ContainEquip ??= null;
  },
  describe: "a:tipData:Object:readwrite",
});
