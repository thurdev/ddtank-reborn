// Gerado de `cardSystem/view/cardCollect/CollectBagItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $vector } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { CardCell } from "../../elements/CardCell";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ItemManager } from "../../../ddt/manager/ItemManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { HBox } from "../../../com/pickgliss/ui/controls/container/HBox";
import type { SetsInfo } from "../../data/SetsInfo";
import type { GradientText } from "../../../com/pickgliss/ui/text/GradientText";
import type { Scale9CornerImage } from "../../../com/pickgliss/ui/image/Scale9CornerImage";
import type { ScaleBitmapImage } from "../../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { DictionaryData } from "../../../road7th/data/DictionaryData";
import type { CardInfo } from "../../data/CardInfo";

export class CollectBagItem extends Sprite {
  declare _container: HBox;
  declare _setsInfo: SetsInfo;
  declare _setsName: GradientText;
  declare _cardsVector: CardCell[];
  declare _seleted: boolean;
  declare _itemBG: Scale9CornerImage;
  declare _light: ScaleBitmapImage;
  declare _itemInfo: DictionaryData;

  static readonly itemCellWidth: number = 78;

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  set seleted(param1: boolean) {
    this._seleted = param1;
    if (this._seleted) {
      this._light.visible = true;
    }
    else {
      this._light.visible = false;
    }
  }

  get seleted(): boolean {
    return this._seleted;
  }

  initView(): void {
    var _loc1_: number = 0;
    _loc1_ = 0;
    this._itemBG = ComponentFactory.Instance.creatComponentByStylename("CollectBagItem.BG");
    this._light = ComponentFactory.Instance.creat("CollectBagItem.light");
    this._setsName = ComponentFactory.Instance.creatComponentByStylename("CollectBagItem.setsName");
    this._container = ComponentFactory.Instance.creatComponentByStylename("CollectBagItem.container");
    this.addChild(this._itemBG);
    this.addChild(this._light);
    this.addChild(this._setsName);
    this.addChild(this._container);
    this._cardsVector = $vector(5, null);
    _loc1_ = 0;
    while (_loc1_ < 5) {
      this._cardsVector[_loc1_] = new CardCell(ComponentFactory.Instance.creatBitmap("asset.cardCollect.cardCellBG"));
      this._cardsVector[_loc1_].setContentSize(67, 92);
      this._cardsVector[_loc1_].starVisible = false;
      this._cardsVector[_loc1_].mouseChildren = false;
      this._cardsVector[_loc1_].mouseEnabled = false;
      this._container.addChild(this._cardsVector[_loc1_]);
      _loc1_++;
    }
  }

  set setsInfo(param1: SetsInfo) {
    this._setsInfo = param1;
    this.upView();
  }

  get setsInfo(): SetsInfo {
    return this._setsInfo;
  }

  upView(): void {
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    this.seleted = false;
    var _loc1_: number = 0;
    if (this._setsInfo) {
      this._setsName.text = this._setsInfo.name;
      _loc1_ = this._setsInfo.cardIdVec.length;
      _loc2_ = 0;
      while (_loc2_ < 5) {
        if (_loc2_ < _loc1_) {
          this._cardsVector[_loc2_].visible = true;
          this._cardsVector[_loc2_].cardID = this._setsInfo.cardIdVec[_loc2_];
          this._cardsVector[_loc2_].filters = null;
        }
        else {
          this._cardsVector[_loc2_].visible = false;
        }
        _loc2_++;
      }
    }
    else {
      _loc1_ = 5;
      this._setsName.text = LanguageMgr.GetTranslation("ddt.cardSyste.bagItem.unkwon");
      _loc3_ = 0;
      while (_loc3_ < 5) {
        this._cardsVector[_loc3_].visible = true;
        this._cardsVector[_loc3_].cardInfo = null;
        this._cardsVector[_loc3_].showCardName(LanguageMgr.GetTranslation("ddt.cardSyste.bagItem.unkwon"));
        this._cardsVector[_loc3_].filters = ComponentFactory.Instance.creatFilters("grayFilter");
        _loc3_++;
      }
    }
    this._itemBG.width = CollectBagItem.itemCellWidth * _loc1_ + 12 + _loc1_ * 2;
    this._light.width = CollectBagItem.itemCellWidth * _loc1_ + 22 + _loc1_ * 2;
  }

  setSetsDate(param1: CardInfo[]): void {
    var _loc5_: number = 0;
    var _loc2_: number = this._setsInfo.cardIdVec.length;
    var _loc3_: number = param1.length;
    var _loc4_: number = 0;
    while (_loc4_ < _loc2_) {
      if (_loc3_ > 0) {
        _loc5_ = 0;
        while (_loc5_ < _loc3_) {
          if (this._cardsVector[_loc4_].cardID == param1[_loc5_].TemplateID) {
            this._cardsVector[_loc4_].cardInfo = param1[_loc5_];
            break;
          }
          if (_loc5_ == _loc3_ - 1) {
            this._cardsVector[_loc4_].cardInfo = null;
            this._cardsVector[_loc4_].showCardName(ItemManager.Instance.getTemplateById(this._cardsVector[_loc4_].cardID).Name);
          }
          _loc5_++;
        }
      }
      else {
        this._cardsVector[_loc4_].cardInfo = null;
        this._cardsVector[_loc4_].showCardName(ItemManager.Instance.getTemplateById(this._cardsVector[_loc4_].cardID).Name);
      }
      _loc4_++;
    }
  }

  dispose(): void {
    this._setsInfo = null;
    this._itemInfo = null;
    ObjectUtils.disposeAllChildren(this);
    this._container = null;
    this._setsName = null;
    var _loc1_: number = 0;
    while (_loc1_ < this._cardsVector.length) {
      this._cardsVector[_loc1_] = null;
      _loc1_++;
    }
    this._cardsVector = null;
    this._itemBG = null;
    this._light = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(CollectBagItem, "cardSystem.view.cardCollect.CollectBagItem", {
  implements: [Disposeable],
  fields(this: CollectBagItem) {
    this._container ??= null;
    this._setsInfo ??= null;
    this._setsName ??= null;
    this._cardsVector ??= null;
    this._seleted ??= false;
    this._itemBG ??= null;
    this._light ??= null;
    this._itemInfo ??= null;
  },
  describe: "a:seleted:Boolean:readwrite;a:setsInfo:cardSystem.data::SetsInfo:readwrite",
});
