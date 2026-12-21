// Gerado de `ddt/view/tips/CardBoxTipPanel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $is, int, uint } from "@ddt/flash/as3";
import { BaseTip } from "../../../com/pickgliss/ui/tip/BaseTip";
import { ITip } from "../../../com/pickgliss/ui/tip/ITip";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ItemTemplateInfo } from "../../data/goods/ItemTemplateInfo";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../utils/PositionUtils";
import { InventoryItemInfo } from "../../data/goods/InventoryItemInfo";
import { QualityType } from "../../data/goods/QualityType";
import { CardsTipPanel } from "./CardsTipPanel";
import { CardControl } from "../../../cardSystem/CardControl";
import { LanguageMgr } from "../../manager/LanguageMgr";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ScaleBitmapImage } from "../../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { ScaleFrameImage } from "../../../com/pickgliss/ui/image/ScaleFrameImage";
import type { SetsInfo } from "../../../cardSystem/data/SetsInfo";

export class CardBoxTipPanel extends BaseTip {
  declare _cardName: FilterFrameText;
  declare _cardTypeBit: Bitmap;
  declare _cardType: FilterFrameText;
  declare _cardSetsBit: Bitmap;
  declare _cardSets: FilterFrameText;
  declare _cardDescript: FilterFrameText;
  declare _bg: ScaleBitmapImage;
  declare _band: ScaleFrameImage;
  declare _rule: ScaleBitmapImage;
  declare _validity: FilterFrameText;
  declare _templateInfo: ItemTemplateInfo;

  static readonly THISWIDTH: number = 360;

  constructor() {
    super();
  }

  init(): void {
    this._bg = ComponentFactory.Instance.creat("core.GoodsTipBg");
    this._cardName = ComponentFactory.Instance.creatComponentByStylename("CardBoxTipPanel.name");
    this._cardTypeBit = ComponentFactory.Instance.creatBitmap("asset.core.tip.GoodsType");
    PositionUtils.setPos(this._cardTypeBit, "CardBoxTipPanel.typePos");
    this._cardType = ComponentFactory.Instance.creatComponentByStylename("CardBoxTipPanel.cardType");
    this._cardSetsBit = ComponentFactory.Instance.creatBitmap("asset.core.tip.cardsTipPanel.sets");
    PositionUtils.setPos(this._cardSetsBit, "CardBoxTipPanel.setsBitPos");
    this._cardSets = ComponentFactory.Instance.creatComponentByStylename("CardBoxTipPanel.cardSets");
    this._cardDescript = ComponentFactory.Instance.creatComponentByStylename("CardBoxTipPanel.descrip");
    this._band = ComponentFactory.Instance.creatComponentByStylename("tipPanel.band");
    this._rule = ComponentFactory.Instance.creatComponentByStylename("HRuleAsset");
    PositionUtils.setPos(this._rule, "CardBoxTipPanel.rulePos");
    this._rule.width = 160;
    this._validity = ComponentFactory.Instance.creatComponentByStylename("CardsTipPanel.basePropTitle");
    this._validity.x = 10;
    super.init();
    super.tipbackgound = this._bg;
  }

  addChildren(): void {
    super.addChildren();
    this.addChild(this._cardName);
    this.addChild(this._cardTypeBit);
    this.addChild(this._cardType);
    this.addChild(this._cardSetsBit);
    this.addChild(this._cardSets);
    this.addChild(this._cardDescript);
    this.addChild(this._band);
    this.addChild(this._rule);
    this.addChild(this._validity);
    this.mouseChildren = false;
    this.mouseEnabled = false;
  }

  get tipData(): any {
    return this._tipData;
  }

  set tipData(param1: any) {
    if (param1) {
      this._templateInfo = $as(param1, ItemTemplateInfo);
      this.visible = true;
      this._tipData = this._templateInfo;
      this.showTip();
    }
    else {
      this.visible = false;
      this._tipData = null;
    }
  }

  showTip(): void {
    var _loc1_: InventoryItemInfo = $as(this._templateInfo, InventoryItemInfo);
    if ($is(this._templateInfo, InventoryItemInfo)) {
      if (_loc1_.IsVisleBound == true) {
        this._band.visible = true;
        this._band.setFrame(!!($as(this._templateInfo, InventoryItemInfo)).IsBinds ? int(int(1)) : int(int(2)));
      }
      else {
        this._band.visible = false;
      }
    }
    else {
      this._band.visible = false;
    }
    this._cardName.text = this._templateInfo.Name;
    this._cardName.textColor = uint(QualityType.QUALITY_COLOR[4]);
    this._cardType.text = CardsTipPanel.CARDTYPE[int(this._templateInfo.Property6)] + "(" + CardsTipPanel.CARDTYPE_VICE_MAIN[int(this._templateInfo.Property8)] + ")";
    var _loc2_: SetsInfo[] = CardControl.Instance.model.setsSortRuleVector;
    var _loc3_: number = _loc2_.length;
    var _loc4_: string = "";
    var _loc5_: number = 0;
    while (_loc5_ < _loc3_) {
      if (_loc2_[_loc5_].ID == this._templateInfo.Property7) {
        _loc4_ = _loc2_[_loc5_].name;
        break;
      }
      _loc5_++;
    }
    this._cardSets.text = _loc4_;
    this._cardDescript.text = this._templateInfo.Description;
    this._validity.text = LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.use");
    this._validity.textColor = 16776960;
    this._validity.y = this._cardDescript.y + this._cardDescript.textHeight + 10;
    this.upBackground();
  }

  upBackground(): void {
    this._bg.width = CardBoxTipPanel.THISWIDTH;
    this._bg.height = this._validity.y + this._validity.textHeight + 10;
    this.updateWH();
  }

  updateWH(): void {
    this._width = this._bg.width;
    this._height = this._bg.height;
  }

  dispose(): void {
    this._templateInfo = null;
    ObjectUtils.disposeAllChildren(this);
    this._cardName = null;
    this._cardTypeBit = null;
    this._cardType = null;
    this._cardSetsBit = null;
    this._cardSets = null;
    this._cardDescript = null;
    this._bg = null;
    this._band = null;
    this._rule = null;
    this._validity = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    super.dispose();
  }

}
$class(CardBoxTipPanel, "ddt.view.tips.CardBoxTipPanel", {
  implements: [ITip, Disposeable],
  fields(this: CardBoxTipPanel) {
    this._cardName ??= null;
    this._cardTypeBit ??= null;
    this._cardType ??= null;
    this._cardSetsBit ??= null;
    this._cardSets ??= null;
    this._cardDescript ??= null;
    this._bg ??= null;
    this._band ??= null;
    this._rule ??= null;
    this._validity ??= null;
    this._templateInfo ??= null;
  },
  describe: "a:tipData:Object:readwrite",
});
