// Gerado de `ddt/view/tips/FineSuitTipsSimple.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, int } from "@ddt/flash/as3";
import { BaseTip } from "../../../com/pickgliss/ui/tip/BaseTip";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../utils/PositionUtils";
import { LanguageMgr } from "../../manager/LanguageMgr";
import { FineSuitManager } from "../../manager/FineSuitManager";
import type { ScaleFrameImage } from "../../../com/pickgliss/ui/image/ScaleFrameImage";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { FineSuitVo } from "../../data/store/FineSuitVo";

export class FineSuitTipsSimple extends BaseTip {
  declare _icon: ScaleFrameImage;
  declare _typeText: FilterFrameText;
  declare _typeNameArr: any[];
  declare _title: FilterFrameText;
  declare _defenceTxt: FilterFrameText;
  declare _luckTxt: FilterFrameText;
  declare _magicDefTxt: FilterFrameText;
  declare _armorTxt: FilterFrameText;
  declare _agilityTxt: FilterFrameText;
  declare _healthTxt: FilterFrameText;
  declare _detail: FilterFrameText;

  constructor() {
    super();
  }

  init(): void {
    super.init();
    this.tipbackgound = ComponentFactory.Instance.creat("core.simpleSuitTipsBg");
    this._icon = ComponentFactory.Instance.creatComponentByStylename("fineSuit.tips.image");
    PositionUtils.setPos(this._icon, "suitTip.iconImg.Pos");
    this.addChild(this._icon);
    this._typeText = ComponentFactory.Instance.creat("storeFine.simpleTip.typeText");
    PositionUtils.setPos(this._typeText, "suitTip.iconTxt.Pos");
    this.addChild(this._typeText);
    this._title = ComponentFactory.Instance.creat("storeFine.simpleTip.titleText");
    PositionUtils.setPos(this._title, "suitTip.title.Pos");
    this._title.text = "Recompensa";
    this.addChild(this._title);
    this._defenceTxt = ComponentFactory.Instance.creat("storeFine.simpleTip.propertyText");
    PositionUtils.setPos(this._defenceTxt, "suitTip.por0.Pos");
    this.addChild(this._defenceTxt);
    this._luckTxt = ComponentFactory.Instance.creat("storeFine.simpleTip.propertyText");
    PositionUtils.setPos(this._luckTxt, "suitTip.por1.Pos");
    this.addChild(this._luckTxt);
    this._magicDefTxt = ComponentFactory.Instance.creat("storeFine.simpleTip.propertyText");
    PositionUtils.setPos(this._magicDefTxt, "suitTip.por2.Pos");
    this.addChild(this._magicDefTxt);
    this._armorTxt = ComponentFactory.Instance.creat("storeFine.simpleTip.propertyText");
    PositionUtils.setPos(this._armorTxt, "suitTip.por3.Pos");
    this.addChild(this._armorTxt);
    this._agilityTxt = ComponentFactory.Instance.creat("storeFine.simpleTip.propertyText");
    PositionUtils.setPos(this._agilityTxt, "suitTip.por4.Pos");
    this.addChild(this._agilityTxt);
    this._healthTxt = ComponentFactory.Instance.creat("storeFine.simpleTip.propertyText");
    PositionUtils.setPos(this._healthTxt, "suitTip.por5.Pos");
    this.addChild(this._healthTxt);
    this._detail = ComponentFactory.Instance.creat("storeFine.simpleTip.propertyText");
    PositionUtils.setPos(this._detail, "storeFine.detailPos");
    this._detail.width = 162;
    this._detail.height = 75;
    this._detail.wordWrap = true;
    this._detail.text = LanguageMgr.GetTranslation("storeFine.forge.detail");
    this.addChild(this._detail);
  }

  set tipData(param1: any) {
    var _loc2_: FineSuitVo = FineSuitManager.Instance.getFineSuitPropertyByExp(int(param1));
    var _loc3_: FineSuitVo = FineSuitManager.Instance.getSuitVoByExp(int(param1));
    var _loc4_: number = int(_loc3_.level / 14);
    var _loc5_: number = _loc3_.level % 14 + 1;
    this._icon.setFrame(Math.min(_loc4_ + 1, 5));
    if (_loc4_ == 5) {
      this._typeText.text = "[" + this._typeNameArr[_loc4_] + "]";
    }
    else {
      this._typeText.text = "[" + this._typeNameArr[_loc4_] + "] " + _loc5_ + "/14";
    }
    this._typeText.textFormatStyle = "finesuit.simpleTip.tf" + _loc4_.toString();
    this._typeText.filterString = "finesuit.simpleTip.gf" + _loc4_.toString();
    this._defenceTxt.htmlText = "Defesa <font color='#76ff80'>+" + _loc2_.Defence + "</font>";
    this._luckTxt.htmlText = "Sorte <font color='#76ff80'>+" + _loc2_.Luck + "</font>";
    this._magicDefTxt.htmlText = "Resist. Mágica <font color='#76ff80'>+" + _loc2_.MagicDefence + "</font>";
    this._armorTxt.htmlText = "Armadura <font color='#76ff80'>+" + _loc2_.Armor + "</font>";
    this._agilityTxt.htmlText = "Agilidade <font color='#76ff80'>+" + _loc2_.Agility + "</font>";
    this._healthTxt.htmlText = "HP <font color=\'#76ff80\'>+" + _loc2_.hp + "</font>";
  }

  get tipData(): any { return super.tipData; }
}
$class(FineSuitTipsSimple, "ddt.view.tips.FineSuitTipsSimple", {
  fields(this: FineSuitTipsSimple) {
    this._icon ??= null;
    this._typeText ??= null;
    this._typeNameArr ??= null;
    this._title ??= null;
    this._defenceTxt ??= null;
    this._luckTxt ??= null;
    this._magicDefTxt ??= null;
    this._armorTxt ??= null;
    this._agilityTxt ??= null;
    this._healthTxt ??= null;
    this._detail ??= null;
    this._typeNameArr = ["Traje de Pedra", "Traje de Bronze", "Traje de Prata", "Traje de Ouro", "Traje de Jade", "Traje de Jade"];
  },
  describe: "a:tipData:Object:writeonly",
});
