// Gerado de `effortView/completeIcon/EffortCompleteIconTipsView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ITip } from "../../com/pickgliss/ui/tip/ITip";
import { EffortInfo } from "../../ddt/data/effort/EffortInfo";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ChatFormats } from "../../ddt/view/chat/ChatFormats";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { ChatData } from "../../ddt/view/chat/ChatData";
import { EffortManager } from "../../ddt/manager/EffortManager";
import { EffortRewardInfo } from "../../ddt/data/effort/EffortRewardInfo";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { Helpers } from "../../ddt/utils/Helpers";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { Image } from "../../com/pickgliss/ui/image/Image";
import type { TextField } from "@ddt/flash/text/TextField";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class EffortCompleteIconTipsView extends Sprite {
  declare _tipData: EffortInfo;
  declare _title: FilterFrameText;
  declare _detail: FilterFrameText;
  declare _honorTitle: FilterFrameText;
  declare _honor: FilterFrameText;
  declare _date: FilterFrameText;
  declare _achievementPointTitle: FilterFrameText;
  declare _achievementPoint: FilterFrameText;
  declare _bg: ScaleBitmapImage;
  declare _HRule: Image;
  declare _goodsTxt: TextField;

  static TIP_MIN_WIDTH: number = 310;
  static TIP_MAX_HIGHT: number = 140;
  static TIP_CENTER_HIGHT: number = 115;
  static TIP_MIN_HIGHT: number = 90;
  static SPACING: number = 50;
  static OFSET: number = 5;

  constructor() {
    super();
    $init(this);
    this._bg = ComponentFactory.Instance.creatComponentByStylename("effortView.EffortTipBg");
    this.addChild(this._bg);
    this._title = ComponentFactory.Instance.creatComponentByStylename("effortView.EffortCompleteIconTipsView.EffortCompleteIconTipsText_01");
    this.addChild(this._title);
    this._HRule = ComponentFactory.Instance.creatComponentByStylename("HRuleAsset");
    this.addChild(this._HRule);
    this._detail = ComponentFactory.Instance.creatComponentByStylename("effortView.EffortCompleteIconTipsView.EffortCompleteIconTipsText_02");
    this.addChild(this._detail);
    this._honorTitle = ComponentFactory.Instance.creatComponentByStylename("effortView.EffortCompleteIconTipsView.EffortCompleteIconTipsText_01");
    this._honorTitle.text = LanguageMgr.GetTranslation("tank.view.effort.EffortRigthItemView.honorNameV");
    this.addChild(this._honorTitle);
    this._honor = ComponentFactory.Instance.creatComponentByStylename("effortView.EffortCompleteIconTipsView.EffortCompleteIconTipsText_01");
    this.addChild(this._honor);
    this._date = ComponentFactory.Instance.creatComponentByStylename("effortView.EffortCompleteIconTipsView.EffortCompleteIconTipsText_04");
    this.addChild(this._date);
    this._achievementPointTitle = ComponentFactory.Instance.creatComponentByStylename("effortView.EffortCompleteIconTipsView.EffortCompleteIconTipsText_01");
    this._achievementPointTitle.text = LanguageMgr.GetTranslation("tank.view.effort.EffortRigthItemView.achievementPoint");
    this.addChild(this._achievementPointTitle);
    this._achievementPoint = ComponentFactory.Instance.creatComponentByStylename("effortView.EffortCompleteIconTipsView.EffortCompleteIconTipsText_01");
    this.addChild(this._achievementPoint);
    this._goodsTxt = ComponentFactory.Instance.creatCustomObject("effortView.EffortCompleteIconTipsView.EffortCompleteIconTipsText_07I");
    this._goodsTxt.defaultTextFormat = ComponentFactory.Instance.model.getSet("EffortRightItemTextTF_08");
    this._goodsTxt.styleSheet = ChatFormats.styleSheet;
    this._goodsTxt.filters = [ComponentFactory.Instance.model.getSet("GF_7")];
    this.addChild(this._goodsTxt);
    this._goodsTxt.visible = false;
  }

  dispose(): void {
    this._bg.dispose();
    this._bg = null;
    this._title.dispose();
    this._title = null;
    this._detail.dispose();
    this._detail = null;
    this._date.dispose();
    this._date = null;
    this._achievementPoint.dispose();
    this._achievementPoint = null;
    this._achievementPointTitle.dispose();
    this._achievementPointTitle = null;
    this._honor.dispose();
    this._honor = null;
    this._honorTitle.dispose();
    this._honorTitle = null;
    ObjectUtils.disposeObject(this._goodsTxt);
    this._goodsTxt = null;
  }

  get tipData(): any {
    return this._tipData;
  }

  set tipData(param1: any) {
    this._tipData = $as(param1, EffortInfo);
    this.update();
  }

  update(): void {
    var _loc2_: number = 0;
    var _loc3_: ChatData = null;
    var _loc4_: number = 0;
    var _loc5_: ItemTemplateInfo = null;
    var _loc6_: string = null;
    var _loc7_: string = null;
    this._title.text = EffortManager.Instance.splitTitle(this._tipData.Title);
    this._detail.text = this._tipData.Detail;
    var _loc1_: Date = new Date();
    if (this._tipData.CompleteStateInfo) {
      _loc1_ = this._tipData.CompleteStateInfo.CompletedDate;
    }
    if (this._tipData.CompleteStateInfo && EffortManager.Instance.isSelf) {
      this._date.text = String(_loc1_.fullYear) + "/" + String(_loc1_.month + 1) + "/" + String(_loc1_.date);
    }
    else {
      this._date.text = "";
    }
    this._achievementPoint.text = String(this._tipData.AchievementPoint);
    this._goodsTxt.visible = false;
    this._goodsTxt.htmlText = "";
    if (this._tipData && this._tipData.effortRewardArray) {
      _loc2_ = 0;
      while (_loc2_ < this._tipData.effortRewardArray.length) {
        _loc3_ = new ChatData();
        if (($as(this._tipData.effortRewardArray[_loc2_], EffortRewardInfo)).RewardType == 3) {
          _loc3_.htmlMessage += LanguageMgr.GetTranslation("tank.view.effort.EffortRigthItemView.honorNameIV");
          _loc4_ = int(EffortManager.Instance.splitTitle(($as(this._tipData.effortRewardArray[_loc2_], EffortRewardInfo)).RewardPara));
          _loc5_ = ItemManager.Instance.getTemplateById(_loc4_);
          _loc6_ = ChatFormats.creatGoodTag("[" + _loc5_.Name + "]", ChatFormats.CLICK_GOODS, _loc5_.TemplateID, _loc5_.Quality, true, _loc3_);
          _loc3_.htmlMessage += _loc6_;
          _loc7_ = "";
          _loc7_ += Helpers.deCodeString(_loc3_.htmlMessage);
          this._goodsTxt.htmlText = "<a>" + _loc7_ + "</a>";
          this._goodsTxt.visible = true;
        }
        _loc2_++;
      }
    }
    this.honorName();
    this.updateComponent();
  }

  updateComponent(): void {
    this._date.x = this._title.x + this._title.width + EffortCompleteIconTipsView.OFSET;
    this._date.y = this._title.y + this._title.height - this._date.height;
    this._detail.x = this._title.x;
    this._detail.y = this._title.y + 20;
    this._HRule.x = this._detail.x - EffortCompleteIconTipsView.OFSET;
    this._HRule.y = this._detail.y + this._detail.height + EffortCompleteIconTipsView.OFSET;
    if (this._honor.text == "") {
      this._bg.height = EffortCompleteIconTipsView.TIP_MIN_HIGHT;
      this._honorTitle.visible = false;
      this._achievementPointTitle.x = this._title.x;
      this._achievementPointTitle.y = this._HRule.y + this._HRule.height + EffortCompleteIconTipsView.OFSET;
    }
    else {
      this._bg.height = EffortCompleteIconTipsView.TIP_CENTER_HIGHT;
      this._honorTitle.visible = true;
      this._honorTitle.x = this._title.x;
      this._honorTitle.y = this._HRule.y + this._HRule.height + EffortCompleteIconTipsView.OFSET;
      this._achievementPointTitle.x = this._honorTitle.x;
      this._achievementPointTitle.y = this._honorTitle.y + this._honorTitle.height + EffortCompleteIconTipsView.OFSET;
    }
    if (this._goodsTxt.htmlText != "") {
      this._bg.height = this._honor.text == "" ? Number(Number(EffortCompleteIconTipsView.TIP_CENTER_HIGHT)) : Number(Number(EffortCompleteIconTipsView.TIP_MAX_HIGHT));
      this._goodsTxt.visible = true;
      this._goodsTxt.x = this._achievementPointTitle.x;
      this._goodsTxt.y = this._achievementPointTitle.y + this._achievementPointTitle.height + EffortCompleteIconTipsView.OFSET;
    }
    if (this._detail.width + this._detail.x + this._date.width + EffortCompleteIconTipsView.SPACING > EffortCompleteIconTipsView.TIP_MIN_WIDTH) {
      this._bg.width = this._detail.width + this._detail.x + this._date.width + EffortCompleteIconTipsView.SPACING;
      this._HRule.width = this._bg.width - EffortCompleteIconTipsView.OFSET;
    }
    else {
      this._bg.width = EffortCompleteIconTipsView.TIP_MIN_WIDTH;
      this._HRule.width = EffortCompleteIconTipsView.TIP_MIN_WIDTH - 10;
    }
    this._honor.x = this._honorTitle.x + this._honorTitle.width;
    this._honor.y = this._honorTitle.y;
    this._achievementPoint.x = this._achievementPointTitle.x + this._achievementPointTitle.width;
    this._achievementPoint.y = this._achievementPointTitle.y;
  }

  honorName(): void {
    var _loc1_: number = 0;
    if (this._tipData && this._tipData.effortRewardArray) {
      _loc1_ = 0;
      while (_loc1_ < this._tipData.effortRewardArray.length) {
        if (($as(this._tipData.effortRewardArray[_loc1_], EffortRewardInfo)).RewardType == 1) {
          this._honor.text = EffortManager.Instance.splitTitle(($as(this._tipData.effortRewardArray[_loc1_], EffortRewardInfo)).RewardPara);
        }
        _loc1_++;
      }
    }
    else {
      this._honor.text = "";
    }
  }

  get tipWidth(): number {
    return 0;
  }

  set tipWidth(param1: number) {
    param1 |= 0;
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

}
$class(EffortCompleteIconTipsView, "effortView.completeIcon.EffortCompleteIconTipsView", {
  implements: [Disposeable, ITip],
  fields(this: EffortCompleteIconTipsView) {
    this._tipData ??= null;
    this._title ??= null;
    this._detail ??= null;
    this._honorTitle ??= null;
    this._honor ??= null;
    this._date ??= null;
    this._achievementPointTitle ??= null;
    this._achievementPoint ??= null;
    this._bg ??= null;
    this._HRule ??= null;
    this._goodsTxt ??= null;
  },
  describe: "a:tipData:Object:readwrite;a:tipWidth:int:readwrite",
});
