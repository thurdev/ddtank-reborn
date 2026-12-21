// Gerado de `farm/viewx/FarmBuyExpFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, int } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { FarmModelController } from "../FarmModelController";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { EquipType } from "../../ddt/data/EquipType";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { FarmEvent } from "../event/FarmEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { LeavePageManager } from "../../ddt/manager/LeavePageManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { SuperPetFoodPriceInfo } from "../modelx/SuperPetFoodPriceInfo";
import type { Event } from "@ddt/flash/events/Event";

export class FarmBuyExpFrame extends BaseAlerFrame {
  declare _bg: Bitmap;
  declare _text: FilterFrameText;
  declare _currentMoney: number;
  declare _currentSuperPetFoodPriceInfo: SuperPetFoodPriceInfo;

  constructor() {
    super();
  }

  init(): void {
    super.init();
    this._currentMoney = FarmModelController.instance.getCurrentMoney();
    this._currentSuperPetFoodPriceInfo = FarmModelController.instance.getCurrentSuperPetFoodPriceInfo();
    this.info = new AlertInfo(LanguageMgr.GetTranslation("farm.viewx.farmBuyExpFrame.title"), LanguageMgr.GetTranslation("farm.viewx.farmBuyExpFrame.title"), "", true, false);
    this._bg = ComponentFactory.Instance.creatBitmap("asset.farm.buyExpFrameGB");
    this.addToContent(this._bg);
    var _loc1_: number = int(ItemManager.Instance.getTemplateById(EquipType.SUPER_PET_EXP_FOOD).Property3);
    this._text = ComponentFactory.Instance.creatComponentByStylename("Farm.FarmMainView.buyExpExplainText");
    this.addToContent(this._text);
    var _loc2_: string = "0";
    if (this._currentSuperPetFoodPriceInfo) {
      _loc2_ = this._currentSuperPetFoodPriceInfo.ItemCount.toString();
    }
    this._text.htmlText = LanguageMgr.GetTranslation("farm.viewx.farmBuyExpFrame.explain", this._currentMoney.toString(), _loc2_, _loc1_);
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__onFrameEvent"));
    FarmModelController.instance.addEventListener(FarmEvent.UPDATE_BUY_EXP_REMAIN_NUM, $m(this, "__updateNum"));
    this._isBand = true;
  }

  __updateNum(param1: Event): void {
    var _loc2_: number = 0;
    if (FarmModelController.instance.model.buyExpRemainNum > 0) {
      this._currentMoney = FarmModelController.instance.getCurrentMoney();
      this._currentSuperPetFoodPriceInfo = FarmModelController.instance.getCurrentSuperPetFoodPriceInfo();
      if (this._currentSuperPetFoodPriceInfo == null) {
        return;
      }
      _loc2_ = int(ItemManager.Instance.getTemplateById(EquipType.SUPER_PET_EXP_FOOD).Property3);
      this._text.htmlText = LanguageMgr.GetTranslation("farm.viewx.farmBuyExpFrame.explain", this._currentMoney.toString(), this._currentSuperPetFoodPriceInfo.ItemCount.toString(), _loc2_);
    }
  }

  __onFrameEvent(param1: FrameEvent): void {
    if (param1.responseCode == FrameEvent.ENTER_CLICK || param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      SoundManager.instance.playButtonSound();
      if (this._isBand) {}
      if (FarmModelController.instance.model.buyExpRemainNum <= 0) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("farm.viewx.FarmBuyExpFrame.warning"));
        return;
      }
      if (PlayerManager.Instance.Self.bagLocked) {
        BaglockedManager.Instance.show();
        return;
      }
      this._currentMoney = FarmModelController.instance.getCurrentMoney();
      if (!(this._isBand && PlayerManager.Instance.Self.Gift >= this._currentMoney)) {
        if (PlayerManager.Instance.Self.Money < this._currentMoney) {
          LeavePageManager.showFillFrame();
          return;
        }
        this._isBand = false;
      }
      SocketManager.Instance.out.sendBuyPetExpItem(this._isBand);
    }
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.ALPHA_BLOCKGOUND);
  }

  dispose(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onFrameEvent"));
    FarmModelController.instance.removeEventListener(FarmEvent.UPDATE_BUY_EXP_REMAIN_NUM, $m(this, "__updateNum"));
    super.dispose();
    ObjectUtils.disposeObject(this._bg);
    this._bg = null;
    ObjectUtils.disposeObject(this._text);
    this._text = null;
  }

}
$class(FarmBuyExpFrame, "farm.viewx.FarmBuyExpFrame", {
  fields(this: FarmBuyExpFrame) {
    this._bg ??= null;
    this._text ??= null;
    this._currentMoney ??= 0;
    this._currentSuperPetFoodPriceInfo ??= null;
  },
});
