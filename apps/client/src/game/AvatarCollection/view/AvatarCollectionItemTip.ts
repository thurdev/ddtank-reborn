// Gerado de `AvatarCollection/view/AvatarCollectionItemTip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, int } from "@ddt/flash/as3";
import { BaseTip } from "../../com/pickgliss/ui/tip/BaseTip";
import { AvatarCollectionItemVo } from "../data/AvatarCollectionItemVo";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { EquipType } from "../../ddt/data/EquipType";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";

export class AvatarCollectionItemTip extends BaseTip {
  declare _bg: ScaleBitmapImage;
  declare _line: ScaleBitmapImage;
  declare _titleTxt: FilterFrameText;
  declare _typeNameTxt: FilterFrameText;
  declare _typeValueTxt: FilterFrameText;
  declare _activityStatusTxt: FilterFrameText;
  declare _needMoneyTxt: FilterFrameText;
  declare _placeTxt: FilterFrameText;
  declare _notActivityTxt: FilterFrameText;
  declare _tempData: AvatarCollectionItemVo;
  declare _activityTxtList: any[];
  declare _placeTxtList: any[];

  constructor() {
    super();
  }

  init(): void {
    super.init();
    this._activityTxtList = LanguageMgr.GetTranslation("avatarCollection.itemTip.activityTxt").split(",");
    this._placeTxtList = LanguageMgr.GetTranslation("avatarCollection.itemTip.placeValueStrTxt").split(",");
    this._bg = ComponentFactory.Instance.creatComponentByStylename("core.GoodsTipBg");
    this._bg.width = 195;
    this.addChild(this._bg);
    this._line = ComponentFactory.Instance.creatComponentByStylename("HRuleAsset");
    this._line.width = 110;
    this._line.x = 42;
    this._line.y = 51;
    this.addChild(this._line);
    this._titleTxt = ComponentFactory.Instance.creatComponentByStylename("avatarColl.propertyTip.titleTxt");
    this._typeNameTxt = ComponentFactory.Instance.creatComponentByStylename("avatarColl.itemTip.typeNameTxt");
    this._typeNameTxt.text = LanguageMgr.GetTranslation("avatarCollection.itemTip.typeNameTxt");
    this._typeValueTxt = ComponentFactory.Instance.creatComponentByStylename("avatarColl.itemTip.typeValueTxt");
    this._activityStatusTxt = ComponentFactory.Instance.creatComponentByStylename("avatarColl.propertyTip.nameTxt");
    PositionUtils.setPos(this._activityStatusTxt, "avatarColl.itemTip.activityStatusTxtPos");
    this._needMoneyTxt = ComponentFactory.Instance.creatComponentByStylename("avatarColl.propertyTip.nameTxt");
    this._placeTxt = ComponentFactory.Instance.creatComponentByStylename("avatarColl.propertyTip.nameTxt");
    this._notActivityTxt = ComponentFactory.Instance.creatComponentByStylename("avatarColl.itemCellTip.notActivityTxt");
    this._notActivityTxt.text = this._activityTxtList[1];
    this._notActivityTxt.visible = false;
    this.addChild(this._titleTxt);
    this.addChild(this._typeNameTxt);
    this.addChild(this._typeValueTxt);
    this.addChild(this._activityStatusTxt);
    this.addChild(this._needMoneyTxt);
    this.addChild(this._placeTxt);
    this.addChild(this._notActivityTxt);
  }

  get tipData(): any {
    return this._tempData;
  }

  set tipData(param1: any) {
    this._tempData = $as(param1, AvatarCollectionItemVo);
    if (!this._tempData) {
      return;
    }
    var _loc2_: ItemTemplateInfo = this._tempData.itemInfo;
    this._titleTxt.text = _loc2_.Name;
    this._typeValueTxt.text = LanguageMgr.GetTranslation("avatarCollection.itemTip.typeValueTxt", EquipType.PARTNAME[_loc2_.CategoryID]);
    this._placeTxt.text = LanguageMgr.GetTranslation("avatarCollection.itemTip.placeTxt") + this._placeTxtList[int(this._tempData.proArea) - 1];
    if (this._tempData.isActivity) {
      this._activityStatusTxt.text = LanguageMgr.GetTranslation("avatarCollection.itemTip.activityStatusTxt") + this._activityTxtList[0];
      this._notActivityTxt.visible = false;
      this._needMoneyTxt.visible = false;
      PositionUtils.setPos(this._placeTxt, "avatarColl.itemTip.needGoldTxtPos");
    }
    else {
      this._activityStatusTxt.text = LanguageMgr.GetTranslation("avatarCollection.itemTip.activityStatusTxt");
      this._notActivityTxt.visible = true;
      this._needMoneyTxt.visible = true;
      this._needMoneyTxt.text = LanguageMgr.GetTranslation("avatarCollection.itemTip.needGoldTxt", this._tempData.needGold);
      PositionUtils.setPos(this._needMoneyTxt, "avatarColl.itemTip.needGoldTxtPos");
      PositionUtils.setPos(this._placeTxt, "avatarColl.itemTip.placeTxtPos");
    }
    this._bg.height = this._placeTxt.y + 32;
  }

  get width(): number {
    return this._bg.width;
  }

  get height(): number {
    return this._bg.height;
  }

  dispose(): void {
    ObjectUtils.disposeAllChildren(this);
    this._bg = null;
    this._line = null;
    this._titleTxt = null;
    this._typeNameTxt = null;
    this._typeValueTxt = null;
    this._activityStatusTxt = null;
    this._needMoneyTxt = null;
    this._placeTxt = null;
    this._notActivityTxt = null;
    this._tempData = null;
    this._activityTxtList = null;
    super.dispose();
  }

  set width(value: any) { super.width = value; }
  set height(value: any) { super.height = value; }
}
$class(AvatarCollectionItemTip, "AvatarCollection.view.AvatarCollectionItemTip", {
  fields(this: AvatarCollectionItemTip) {
    this._bg ??= null;
    this._line ??= null;
    this._titleTxt ??= null;
    this._typeNameTxt ??= null;
    this._typeValueTxt ??= null;
    this._activityStatusTxt ??= null;
    this._needMoneyTxt ??= null;
    this._placeTxt ??= null;
    this._notActivityTxt ??= null;
    this._tempData ??= null;
    this._activityTxtList ??= null;
    this._placeTxtList ??= null;
  },
  describe: "a:tipData:Object:readwrite;a:width:Number:readonly;a:height:Number:readonly",
});
