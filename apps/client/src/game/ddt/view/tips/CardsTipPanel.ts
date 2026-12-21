// Gerado de `ddt/view/tips/CardsTipPanel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $m, $sort, $statics, $vector, int, uint } from "@ddt/flash/as3";
import { BaseTip } from "../../../com/pickgliss/ui/tip/BaseTip";
import { ITip } from "../../../com/pickgliss/ui/tip/ITip";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { CardInfo } from "../../../cardSystem/data/CardInfo";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../utils/PositionUtils";
import { LanguageMgr } from "../../manager/LanguageMgr";
import { QualityType } from "../../data/goods/QualityType";
import { PlayerManager } from "../../manager/PlayerManager";
import { CardControl } from "../../../cardSystem/CardControl";
import type { ScaleBitmapImage } from "../../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ScaleFrameImage } from "../../../com/pickgliss/ui/image/ScaleFrameImage";
import type { DictionaryData } from "../../../road7th/data/DictionaryData";
import type { SetsInfo } from "../../../cardSystem/data/SetsInfo";
import type { PlayerInfo } from "../../data/player/PlayerInfo";
import type { SetsPropertyInfo } from "../../../cardSystem/data/SetsPropertyInfo";

export class CardsTipPanel extends BaseTip {
  declare _bg: ScaleBitmapImage;
  declare _cardName: FilterFrameText;
  declare _cardType: Bitmap;
  declare _cardTypeDetail: FilterFrameText;
  declare _cardLevel: Bitmap;
  declare _cardLevelDetail: FilterFrameText;
  declare _rule1: ScaleBitmapImage;
  declare _band: ScaleFrameImage;
  declare _propVec: FilterFrameText[];
  declare _rule2: ScaleBitmapImage;
  declare _setsName: FilterFrameText;
  declare _setsPropVec: FilterFrameText[];
  declare _validity: FilterFrameText;
  declare _cardInfo: CardInfo;
  declare _thisHeight: number;

  static readonly THISWIDTH: number = 380;
  declare static CARDTYPE: any[];
  declare static CARDTYPE_VICE_MAIN: any[];

  constructor() {
    super();
  }

  dispose(): void {
    super.dispose();
    ObjectUtils.disposeAllChildren(this);
    this._cardName = null;
    this._cardType = null;
    this._cardTypeDetail = null;
    this._cardLevel = null;
    this._rule1 = null;
    this._band = null;
    var _loc1_: number = 0;
    while (_loc1_ < this._propVec.length) {
      this._propVec[_loc1_] = null;
      _loc1_++;
    }
    this._propVec = null;
    this._rule2 = null;
    this._setsName = null;
    var _loc2_: number = 0;
    while (_loc2_ < this._setsPropVec.length) {
      this._setsPropVec[_loc2_] = null;
      _loc2_++;
    }
    this._setsPropVec = null;
    this._validity = null;
    this._cardInfo = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  init(): void {
    this._bg = ComponentFactory.Instance.creatComponentByStylename("core.GoodsTipBg");
    this._rule1 = ComponentFactory.Instance.creatComponentByStylename("HRuleAsset");
    this._rule2 = ComponentFactory.Instance.creatComponentByStylename("HRuleAsset");
    this._band = ComponentFactory.Instance.creatComponentByStylename("tipPanel.band");
    this._cardName = ComponentFactory.Instance.creatComponentByStylename("CardsTipPanel.name");
    this._cardType = ComponentFactory.Instance.creatBitmap("asset.core.tip.GoodsType");
    PositionUtils.setPos(this._cardType, "CardsTipPanel.typePos");
    this._cardTypeDetail = ComponentFactory.Instance.creatComponentByStylename("CardsTipPanel.typeDetail");
    this._cardLevel = ComponentFactory.Instance.creatBitmap("asset.core.tip.GoodsLevel");
    PositionUtils.setPos(this._cardLevel, "core.cardLevelBmp.pos");
    this._cardLevelDetail = ComponentFactory.Instance.creatComponentByStylename("cardSystem.level.big");
    PositionUtils.setPos(this._cardLevelDetail, "core.cardLevel.pos");
    this._propVec = $vector(4, null);
    var _loc1_: number = 0;
    while (_loc1_ < 4) {
      this._propVec[_loc1_] = ComponentFactory.Instance.creatComponentByStylename("CardsTipPanel.basePropTitle");
      _loc1_++;
    }
    this._setsName = ComponentFactory.Instance.creatComponentByStylename("CardsTipPanel.basePropTitle");
    this._setsPropVec = $vector(4, null);
    var _loc2_: number = 0;
    while (_loc2_ < 4) {
      this._setsPropVec[_loc2_] = ComponentFactory.Instance.creatComponentByStylename("CardsTipPanel.setsPropText");
      _loc2_++;
    }
    this._validity = ComponentFactory.Instance.creatComponentByStylename("CardsTipPanel.basePropTitle");
    super.init();
    super.tipbackgound = this._bg;
  }

  addChildren(): void {
    super.addChildren();
    this.addChild(this._cardName);
    this.addChild(this._cardType);
    this.addChild(this._cardTypeDetail);
    this.addChild(this._cardLevel);
    this.addChild(this._cardLevelDetail);
    this.addChild(this._rule1);
    this.addChild(this._band);
    var _loc1_: number = 0;
    while (_loc1_ < 4) {
      this.addChild(this._propVec[_loc1_]);
      _loc1_++;
    }
    this.addChild(this._rule2);
    this.addChild(this._setsName);
    var _loc2_: number = 0;
    while (_loc2_ < 4) {
      this.addChild(this._setsPropVec[_loc2_]);
      _loc2_++;
    }
    this.addChild(this._validity);
    this.mouseChildren = false;
    this.mouseEnabled = false;
  }

  get tipData(): any {
    return this._tipData;
  }

  set tipData(param1: any) {
    if (param1) {
      this._cardInfo = $as(param1, CardInfo);
      this.visible = true;
      this._tipData = this._cardInfo;
      this.upview();
    }
    else {
      this.visible = false;
      this._tipData = null;
    }
  }

  upview(): void {
    this._thisHeight = 0;
    this.showHeadPart();
    this.showMiddlePart();
    this.showButtomPart();
    this.upBackground();
  }

  showHeadPart(): void {
    this._cardName.text = this._cardInfo.templateInfo.Name;
    this._cardTypeDetail.text = LanguageMgr.GetTranslation("ddt.cardSystem.cardsTipPanel.typeDetail", CardsTipPanel.CARDTYPE[int(this._cardInfo.templateInfo.Property6)], CardsTipPanel.CARDTYPE_VICE_MAIN[this._cardInfo.templateInfo.Property8]);
    this._cardLevelDetail.text = this._cardInfo.Level < 10 ? "0" + this._cardInfo.Level : this._cardInfo.Level.toString();
    this._band.setFrame(this._cardInfo.templateInfo.BindType == 0 ? int(int(2)) : int(int(1)));
    var _loc1_: number = this._cardInfo.Level == 30 ? int(int(3)) : (this._cardInfo.Level >= 20 ? int(int(2)) : (this._cardInfo.Level >= 10 ? int(int(1)) : int(int(0))));
    if (this._cardInfo.Level == 0) {
      this._cardName.textColor = 16777215;
    }
    else {
      this._cardName.textColor = uint(QualityType.QUALITY_COLOR[_loc1_ + 1]);
    }
    this._rule1.x = this._cardName.x;
    this._rule1.y = this._cardLevel.y + this._cardLevelDetail.textHeight + 10;
    this._thisHeight = int(this._rule1.y + this._rule1.height);
  }

  showMiddlePart(): void {
    var _loc2_: number = 0;
    _loc2_ = 0;
    var _loc1_: any[] = new Array();
    if (this._cardInfo.templateInfo.Attack != 0) {
      _loc1_.push(LanguageMgr.GetTranslation("ddt.cardSystem.PropResetFrame.Attack", this._cardInfo.realAttack) + (this._cardInfo.Attack != 0 ? "(" + (this._cardInfo.Attack > 0 ? "+" + this._cardInfo.Attack : this._cardInfo.Attack) + ")" : ""));
    }
    if (this._cardInfo.templateInfo.Defence != 0) {
      _loc1_.push(LanguageMgr.GetTranslation("ddt.cardSystem.PropResetFrame.Defence", this._cardInfo.realDefence) + (this._cardInfo.Defence != 0 ? "(" + (this._cardInfo.Defence > 0 ? "+" + this._cardInfo.Defence : this._cardInfo.Defence) + ")" : ""));
    }
    if (this._cardInfo.templateInfo.Agility != 0) {
      _loc1_.push(LanguageMgr.GetTranslation("ddt.cardSystem.PropResetFrame.Agility", this._cardInfo.realAgility) + (this._cardInfo.Agility != 0 ? "(" + (this._cardInfo.Agility > 0 ? "+" + this._cardInfo.Agility : this._cardInfo.Agility) + ")" : ""));
    }
    if (this._cardInfo.templateInfo.Luck != 0) {
      _loc1_.push(LanguageMgr.GetTranslation("ddt.cardSystem.PropResetFrame.Luck", this._cardInfo.realLuck) + (this._cardInfo.Luck != 0 ? "(" + (this._cardInfo.Luck > 0 ? "+" + this._cardInfo.Luck : this._cardInfo.Luck) + ")" : ""));
    }
    if (parseInt(this._cardInfo.templateInfo.Property4) != 0) {
      _loc1_.push(LanguageMgr.GetTranslation("ddt.cardSystem.PropResetFrame.Gamage", this._cardInfo.realDamage) + (this._cardInfo.Damage != 0 ? "(" + (this._cardInfo.Damage > 0 ? "+" + this._cardInfo.Damage : this._cardInfo.Damage) + ")" : ""));
    }
    if (parseInt(this._cardInfo.templateInfo.Property5) != 0) {
      _loc1_.push(LanguageMgr.GetTranslation("ddt.cardSystem.PropResetFrame.Guard", this._cardInfo.realGuard) + (this._cardInfo.Guard != 0 ? "(" + (this._cardInfo.Guard > 0 ? "+" + this._cardInfo.Guard : this._cardInfo.Guard) + ")" : ""));
    }
    _loc2_ = 0;
    while (_loc2_ < 4) {
      if (_loc2_ < _loc1_.length) {
        this._propVec[_loc2_].visible = true;
        this._propVec[_loc2_].text = _loc1_[_loc2_];
        this._propVec[_loc2_].textColor = uint(QualityType.QUALITY_COLOR[5]);
        this._propVec[_loc2_].y = this._rule1.y + this._rule1.height + 8 + 24 * _loc2_;
        if (_loc2_ == _loc1_.length - 1) {
          this._rule2.x = this._propVec[_loc2_].x;
          this._rule2.y = this._propVec[_loc2_].y + this._propVec[_loc2_].textHeight + 12;
        }
      }
      else {
        this._propVec[_loc2_].visible = false;
      }
      _loc2_++;
    }
    this._thisHeight = int(this._rule2.y + this._rule2.height);
  }

  showButtomPart(): void {
    var _loc4_: CardInfo = null;
    var _loc5_: number[] = null;
    var _loc6_: DictionaryData = null;
    var _loc7_: CardInfo = null;
    var _loc8_: number = 0;
    var _loc9_: SetsInfo[] = null;
    var _loc10_: number = 0;
    var _loc11_: string = null;
    var _loc12_: number = 0;
    var _loc16_: any[] = null;
    var _loc17_: string = null;
    var _loc18_: number = 0;
    var _loc1_: number[] = [];
    var _loc2_: PlayerInfo = PlayerManager.Instance.findPlayer(this._cardInfo.UserID);
    var _loc3_: DictionaryData = _loc2_.cardEquipDic;
    for (_loc4_ of $each(_loc3_)) {
      if (_loc4_.templateInfo.Property7 == this._cardInfo.templateInfo.Property7 && _loc4_.Count > -1) {
        _loc1_.push(_loc4_.Level);
      }
    }
    $sort(_loc1_, $m(this, "compareFun"));
    _loc5_ = [];
    _loc6_ = _loc2_.cardBagDic;
    for (_loc7_ of $each(_loc6_)) {
      if (_loc7_.templateInfo.Property7 == this._cardInfo.templateInfo.Property7) {
        _loc5_.push(_loc7_.Level);
      }
    }
    $sort(_loc5_, $m(this, "compareFun"));
    _loc8_ = 0;
    _loc9_ = CardControl.Instance.model.setsSortRuleVector;
    _loc10_ = _loc9_.length;
    _loc11_ = "";
    _loc12_ = 0;
    while (_loc12_ < _loc10_) {
      if (_loc9_[_loc12_].ID == this._cardInfo.templateInfo.Property7) {
        _loc8_ = _loc9_[_loc12_].cardIdVec.length;
        _loc11_ = _loc9_[_loc12_].name;
        break;
      }
      _loc12_++;
    }
    this._setsName.text = LanguageMgr.GetTranslation("ddt.cardSystem.cardsTipPanel.setsName", _loc11_, _loc1_.length, _loc8_);
    if (_loc1_.length > 0) {
      this._setsName.textColor = 16777215;
    }
    else {
      this._setsName.textColor = 10066329;
    }
    this._setsName.y = this._thisHeight + 5;
    this._thisHeight = int(this._setsName.y + this._setsName.textHeight);
    var _loc13_: SetsPropertyInfo[] = CardControl.Instance.model.setsList.get(this._cardInfo.templateInfo.Property7);
    var _loc14_: number = _loc13_.length;
    var _loc15_: number = 0;
    while (_loc15_ < 4) {
      if (_loc15_ < _loc14_) {
        this._setsPropVec[_loc15_].visible = true;
        _loc16_ = _loc13_[_loc15_].value.split("|");
        _loc17_ = "";
        _loc18_ = _loc13_[_loc15_].condition;
        if (_loc1_.length >= _loc18_) {
          if (_loc16_.length == 4) {
            _loc17_ = _loc1_[_loc18_ - 1] == 30 ? _loc16_[3] : (_loc1_[_loc18_ - 1] >= 20 ? _loc16_[2] : (_loc1_[_loc18_ - 1] >= 10 ? _loc16_[1] : _loc16_[0]));
          }
          else {
            _loc17_ = _loc16_[0];
          }
          this._setsPropVec[_loc15_].text = LanguageMgr.GetTranslation("ddt.cardSystem.cardsTipPanel.equip", _loc18_) + "\n    " + _loc13_[_loc15_].Description.replace("{0}", _loc17_);
          this._setsPropVec[_loc15_].textColor = uint(QualityType.QUALITY_COLOR[2]);
        }
        else {
          if (_loc16_.length == 4) {
            if (_loc5_.length >= _loc18_) {
              _loc17_ = _loc5_[_loc18_ - 1] == 30 ? _loc16_[3] : (_loc5_[_loc18_ - 1] >= 20 ? _loc16_[2] : (_loc5_[_loc18_ - 1] >= 10 ? _loc16_[1] : _loc16_[0]));
            }
            else {
              _loc17_ = _loc16_[0];
            }
          }
          else {
            _loc17_ = _loc16_[0];
          }
          this._setsPropVec[_loc15_].text = LanguageMgr.GetTranslation("ddt.cardSystem.cardsTipPanel.equip", _loc18_) + "\n    " + _loc13_[_loc15_].Description.replace("{0}", _loc17_);
          this._setsPropVec[_loc15_].textColor = 10066329;
        }
        this._setsPropVec[_loc15_].y = this._thisHeight + 4;
        this._thisHeight = int(this._setsPropVec[_loc15_].y + this._setsPropVec[_loc15_].textHeight);
      }
      else {
        this._setsPropVec[_loc15_].visible = false;
      }
      _loc15_++;
    }
    this._validity.text = LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.use");
    this._validity.textColor = 16776960;
    this._validity.y = this._thisHeight + 10;
    this._thisHeight = int(this._validity.y + this._validity.textHeight);
  }

  compareFun(param1: number, param2: number): number {
    param1 |= 0; param2 |= 0;
    if (param1 < param2) {
      return 1;
    }
    if (param1 > param2) {
      return -1;
    }
    return 0;
  }

  upBackground(): void {
    this._bg.height = this._thisHeight + 13;
    this._bg.width = CardsTipPanel.THISWIDTH;
    this.updateWH();
  }

  updateWH(): void {
    this._width = this._bg.width;
    this._height = this._bg.height;
  }

}
$class(CardsTipPanel, "ddt.view.tips.CardsTipPanel", {
  implements: [ITip, Disposeable],
  fields(this: CardsTipPanel) {
    this._bg ??= null;
    this._cardName ??= null;
    this._cardType ??= null;
    this._cardTypeDetail ??= null;
    this._cardLevel ??= null;
    this._cardLevelDetail ??= null;
    this._rule1 ??= null;
    this._band ??= null;
    this._propVec ??= null;
    this._rule2 ??= null;
    this._setsName ??= null;
    this._setsPropVec ??= null;
    this._validity ??= null;
    this._cardInfo ??= null;
    this._thisHeight ??= 0;
  },
  describe: "a:tipData:Object:readwrite",
});
$statics(CardsTipPanel, ["CARDTYPE","CARDTYPE_VICE_MAIN"], () => {
  CardsTipPanel.CARDTYPE = [LanguageMgr.GetTranslation("BrowseLeftMenuView.equipCard"), LanguageMgr.GetTranslation("BrowseLeftMenuView.freakCard")];
  CardsTipPanel.CARDTYPE_VICE_MAIN = [LanguageMgr.GetTranslation("ddt.cardSystem.CardsTipPanel.vice"), LanguageMgr.GetTranslation("ddt.cardSystem.CardsTipPanel.main")];
});
