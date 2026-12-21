// Gerado de `petsBag/view/PetFoodNumberSelectFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, int } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { Event } from "@ddt/flash/events/Event";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { PetExperience } from "../../ddt/data/PetExperience";
import { PetBagController } from "../controller/PetBagController";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { PetconfigAnalyzer } from "../../ddt/data/analyze/PetconfigAnalyzer";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import type { PetInfo } from "../../pet/date/PetInfo";
import type { NumberSelecter } from "../../com/pickgliss/ui/controls/NumberSelecter";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";

export class PetFoodNumberSelectFrame extends BaseAlerFrame {
  declare _foodInfo: InventoryItemInfo;
  declare _alertInfo: AlertInfo;
  declare _petInfo: PetInfo;
  declare _numberSelecter: NumberSelecter;
  declare _text: FilterFrameText;
  declare _needFoodText: FilterFrameText;
  declare maxFood: number;
  declare neededFoodAmount: number;

  constructor() {
    super();
    this.initView();
  }

  set petInfo(param1: PetInfo) {
    this._petInfo = param1;
  }

  set foodInfo(param1: InventoryItemInfo) {
    this._foodInfo = param1;
  }

  get foodInfo(): InventoryItemInfo {
    return this._foodInfo;
  }

  get amount(): number {
    return int(this._numberSelecter.currentValue);
  }

  initView(): void {
    this.cancelButtonStyle = "core.simplebt";
    this.submitButtonStyle = "core.simplebt";
    this._alertInfo = new AlertInfo(LanguageMgr.GetTranslation("ddt.pets.foodAmountSelect"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"));
    this._alertInfo.moveEnable = false;
    this.info = this._alertInfo;
    this.escEnable = true;
    this._text = ComponentFactory.Instance.creatComponentByStylename("petsBag.PetFoodNumberSelectFrame.Text");
    this._text.text = LanguageMgr.GetTranslation("ddt.pets.foodAmountTipText");
    this._numberSelecter = ComponentFactory.Instance.creatComponentByStylename("core.ddtshop.NumberSelecter");
    this._numberSelecter.addEventListener(Event.CHANGE, $m(this, "__seleterChange"));
    PositionUtils.setPos(this._numberSelecter, "petsBag.PetFoodNumberSelectFrame.numberSelecterPos");
    this._needFoodText = ComponentFactory.Instance.creatComponentByStylename("petsBag.PetFoodNumberSelectFrame.NeedFoodText");
    PositionUtils.setPos(this._needFoodText, "petsBag.PetFoodNumberSelectFrame.needFoodTextPos");
    this._needFoodText.visible = false;
    this.addToContent(this._text);
    this.addToContent(this._numberSelecter);
    this.addToContent(this._needFoodText);
  }

  __seleterChange(param1: Event): void {
    SoundManager.instance.play("008");
  }

  show(param1: number, param2: number = 1): void {
    param1 |= 0; param2 |= 0;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    var _loc7_: PetInfo = null;
    var _loc8_: number = 0;
    var _loc9_: number = 0;
    if (this._foodInfo.Count >= param1) {
      _loc3_ = param1;
    }
    else {
      _loc3_ = this._foodInfo.Count;
    }
    this._numberSelecter.valueLimit = param2 + "," + _loc3_;
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    if (this._petInfo) {
      _loc4_ = PetExperience.getLevelByGP(this._petInfo.GP);
      _loc5_ = int(PetExperience.expericence[_loc4_] - this._petInfo.GP);
      this.neededFoodAmount = int(Math.ceil(_loc5_ / Number(this._foodInfo.Property2)));
      _loc6_ = int(this._foodInfo.Property1);
      _loc7_ = PetBagController.instance().petModel.currentPetInfo;
      _loc8_ = _loc7_.Level;
      _loc9_ = PlayerManager.Instance.Self.Grade;
      if (_loc8_ == _loc9_ || _loc8_ == 65) {
        this._needFoodText.htmlText = LanguageMgr.GetTranslation("ddt.pets.hungerNeedFoodAmount", param1);
        this._needFoodText.visible = true;
        if (this._foodInfo.Count >= param1) {
          this._numberSelecter.currentValue = param1;
        }
        else {
          this._numberSelecter.currentValue = this._foodInfo.Count;
        }
        this._numberSelecter.validate();
      }
      else {
        this._needFoodText.htmlText = LanguageMgr.GetTranslation("ddt.pets.upgradeNeedFoodAmount", this.neededFoodAmount);
        this._needFoodText.visible = true;
        this._numberSelecter.currentValue = this.neededFoodAmount;
        this._numberSelecter.validate();
      }
    }
  }

  needMaxFood(param1: number, param2: number): number {
    param1 |= 0; param2 |= 0;
    var _loc3_: number = 0;
    var _loc4_: number = PetconfigAnalyzer.PetCofnig.MaxHunger - param1;
    return int(int(Math.ceil(_loc4_ / Number(param2))));
  }

  dispose(): void {
    super.dispose();
    this._numberSelecter.removeEventListener(Event.CHANGE, $m(this, "__seleterChange"));
    this.removeView();
  }

  removeView(): void {
    ObjectUtils.disposeObject(this._numberSelecter);
    this._numberSelecter = null;
    ObjectUtils.disposeObject(this._text);
    this._text = null;
    ObjectUtils.disposeObject(this._needFoodText);
    this._needFoodText = null;
  }

}
$class(PetFoodNumberSelectFrame, "petsBag.view.PetFoodNumberSelectFrame", {
  fields(this: PetFoodNumberSelectFrame) {
    this._foodInfo ??= null;
    this._alertInfo ??= null;
    this._petInfo ??= null;
    this._numberSelecter ??= null;
    this._text ??= null;
    this._needFoodText ??= null;
    this.maxFood = 0;
    this.neededFoodAmount ??= 0;
  },
  describe: "a:petInfo:pet.date::PetInfo:writeonly;a:foodInfo:ddt.data.goods::InventoryItemInfo:readwrite;a:amount:int:readonly",
});
