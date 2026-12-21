// Gerado de `cardSystem/view/cardCollect/CollectPreview.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $vector, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { PreviewCard } from "../../elements/PreviewCard";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { CardControl } from "../../CardControl";
import { TextFormat } from "@ddt/flash/text/TextFormat";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Scale9CornerImage } from "../../../com/pickgliss/ui/image/Scale9CornerImage";
import type { GradientText } from "../../../com/pickgliss/ui/text/GradientText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { SetsInfo } from "../../data/SetsInfo";
import type { TextArea } from "../../../com/pickgliss/ui/text/TextArea";
import type { CardInfo } from "../../data/CardInfo";
import type { SetsPropertyInfo } from "../../data/SetsPropertyInfo";

export class CollectPreview extends Sprite {
  declare _bg: Scale9CornerImage;
  declare _setsName: GradientText;
  declare _stroyBG: Bitmap;
  declare _stroy: FilterFrameText;
  declare _itemInfo: SetsInfo;
  declare _previewCardVec: PreviewCard[];
  declare _setsPropBG: Scale9CornerImage;
  declare _propExplain: GradientText;
  declare _propDescript: TextArea;

  static readonly PREVIEWCARD_ALL_LENGTH: number = 350;
  static readonly PREVIEWCARD_WIDHT: number = 66;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creatComponentByStylename("CollectPreview.BG");
    this._setsName = ComponentFactory.Instance.creatComponentByStylename("CollectPreview.setsName");
    this._stroyBG = ComponentFactory.Instance.creatBitmap("asset.cardCollect.storyBG");
    this._stroy = ComponentFactory.Instance.creatComponentByStylename("CollectPreview.story");
    this._setsPropBG = ComponentFactory.Instance.creatComponentByStylename("CollectPreview.setsPropBG");
    this._propExplain = ComponentFactory.Instance.creatComponentByStylename("CollectPreview.propExplain");
    this._propDescript = ComponentFactory.Instance.creatComponentByStylename("CollectPreview.propArea");
    this.addChild(this._bg);
    this.addChild(this._setsName);
    this.addChild(this._stroyBG);
    this.addChild(this._stroy);
    this.addChild(this._setsPropBG);
    this.addChild(this._propExplain);
    this.addChild(this._propDescript);
    this._previewCardVec = $vector(5, null);
    var _loc1_: number = 0;
    while (_loc1_ < 5) {
      this._previewCardVec[_loc1_] = new PreviewCard();
      this.addChild(this._previewCardVec[_loc1_]);
      this._previewCardVec[_loc1_].y = 148;
      _loc1_++;
    }
    this._propExplain.text = LanguageMgr.GetTranslation("ddt.cardSystem.preview.propExplain");
  }

  set info(param1: SetsInfo) {
    if (this._itemInfo == param1) {
      return;
    }
    this._itemInfo = param1;
    this.upView();
  }

  upView(): void {
    var _loc4_: number = 0;
    var _loc16_: number = 0;
    var _loc17_: any[] = null;
    var _loc18_: string = null;
    var _loc1_: CardInfo[] = CardControl.Instance.model.getSetsCardFromCardBag(this._itemInfo.ID);
    this._setsName.text = this._itemInfo.name;
    this._setsName.x = this._bg.x + this._bg.width / 2 - this._setsName.textWidth / 2;
    this._stroy.text = "    " + this._itemInfo.storyDescript;
    var _loc2_: number = this._itemInfo.cardIdVec.length;
    var _loc3_: number = 0;
    while (_loc3_ < 5) {
      if (_loc3_ < _loc2_) {
        this._previewCardVec[_loc3_].cardId = this._itemInfo.cardIdVec[_loc3_];
        this._previewCardVec[_loc3_].visible = true;
        if (_loc1_.length > 0) {
          _loc16_ = 0;
          while (_loc16_ < _loc1_.length) {
            if (this._previewCardVec[_loc3_].cardId == _loc1_[_loc16_].TemplateID) {
              this._previewCardVec[_loc3_].cardInfo = _loc1_[_loc16_];
              break;
            }
            if (_loc16_ == _loc1_.length - 1) {
              this._previewCardVec[_loc3_].cardInfo = null;
            }
            _loc16_++;
          }
        }
        else {
          this._previewCardVec[_loc3_].cardInfo = null;
        }
      }
      else {
        this._previewCardVec[_loc3_].visible = false;
      }
      _loc3_++;
    }
    _loc4_ = int(CollectPreview.PREVIEWCARD_ALL_LENGTH / _loc2_);
    var _loc5_: number = int(18 + _loc4_ / 2 - CollectPreview.PREVIEWCARD_WIDHT / 2);
    var _loc6_: number = 0;
    while (_loc6_ < _loc2_) {
      this._previewCardVec[_loc6_].x = _loc5_;
      _loc5_ += _loc4_;
      _loc6_++;
    }
    var _loc7_: SetsPropertyInfo[] = CardControl.Instance.model.setsList.get(this._itemInfo.ID);
    var _loc8_: number = _loc7_.length;
    var _loc9_: string = "";
    var _loc10_: number = 0;
    while (_loc10_ < _loc8_) {
      _loc17_ = _loc7_[_loc10_].value.split("|");
      if (_loc17_.length == 4) {
        _loc18_ = _loc17_[0] + "/" + _loc17_[1] + "/" + _loc17_[2] + "/" + _loc17_[3] + LanguageMgr.GetTranslation("cardSystem.preview.descript.level");
        _loc9_ = _loc9_.concat(LanguageMgr.GetTranslation("ddt.cardSystem.preview.setProp1") + _loc7_[_loc10_].condition + LanguageMgr.GetTranslation("ddt.cardSystem.preview.setProp2") + " " + _loc7_[_loc10_].Description.replace("{0}", _loc18_));
      }
      else {
        _loc9_ = _loc9_.concat(LanguageMgr.GetTranslation("ddt.cardSystem.preview.setProp1") + _loc7_[_loc10_].condition + LanguageMgr.GetTranslation("ddt.cardSystem.preview.setProp2") + " " + _loc7_[_loc10_].Description.replace("{0}", _loc17_[0]));
      }
      _loc9_ = _loc9_.concat("\n\n");
      _loc10_++;
    }
    this._propDescript.text = _loc9_;
    var _loc11_: TextFormat = new TextFormat();
    _loc11_.bold = true;
    var _loc12_: number = 0;
    var _loc13_: number = 0;
    var _loc14_: string = LanguageMgr.GetTranslation("ddt.cardSystem.preview.setProp1");
    var _loc15_: string = LanguageMgr.GetTranslation("ddt.cardSystem.preview.setProp2");
    while (_loc9_.indexOf(_loc14_) > -1) {
      if (_loc12_ != 0) {
        _loc13_ += _loc14_.length + _loc15_.length + 1 + _loc9_.indexOf(_loc14_);
      }
      this._propDescript.textField.setTextFormat(_loc11_, _loc13_, _loc13_ + _loc14_.length + _loc15_.length + 2);
      _loc9_ = _loc9_.substr(_loc9_.indexOf(_loc15_) + _loc15_.length + 1, _loc9_.length);
      _loc12_++;
    }
  }

  initEvent(): void {
  }

  removeEvent(): void {
  }

  dispose(): void {
    this.removeEvent();
    this._itemInfo = null;
    ObjectUtils.disposeAllChildren(this);
    this._bg = null;
    this._setsName = null;
    this._stroyBG = null;
    this._stroy = null;
    var _loc1_: number = 0;
    while (_loc1_ < this._previewCardVec.length) {
      this._previewCardVec[_loc1_] = null;
      _loc1_++;
    }
    this._previewCardVec = null;
    this._setsPropBG = null;
    this._propExplain = null;
    this._propDescript = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(CollectPreview, "cardSystem.view.cardCollect.CollectPreview", {
  implements: [Disposeable],
  fields(this: CollectPreview) {
    this._bg ??= null;
    this._setsName ??= null;
    this._stroyBG ??= null;
    this._stroy ??= null;
    this._itemInfo ??= null;
    this._previewCardVec ??= null;
    this._setsPropBG ??= null;
    this._propExplain ??= null;
    this._propDescript ??= null;
  },
  describe: "a:info:cardSystem.data::SetsInfo:writeonly",
});
