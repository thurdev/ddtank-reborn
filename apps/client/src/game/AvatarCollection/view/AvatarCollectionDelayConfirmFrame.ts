// Gerado de `AvatarCollection/view/AvatarCollectionDelayConfirmFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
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
import type { NumberSelecter } from "../../com/pickgliss/ui/controls/NumberSelecter";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";

export class AvatarCollectionDelayConfirmFrame extends BaseAlerFrame {
  declare _numberSelecter: NumberSelecter;
  declare _text: FilterFrameText;
  declare _needFoodText: FilterFrameText;

  constructor() {
    super();
    this.initView();
  }

  initView(): void {
    this.cancelButtonStyle = "core.simplebt";
    this.submitButtonStyle = "core.simplebt";
    var _loc1_: AlertInfo = new AlertInfo(LanguageMgr.GetTranslation("avatarCollection.delayConfirmFrame.titleTxt"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"));
    _loc1_.moveEnable = false;
    this.info = _loc1_;
    this.escEnable = true;
    this._text = ComponentFactory.Instance.creatComponentByStylename("avatarColl.delayConfirmFrame.dayNameTxt");
    this._text.text = LanguageMgr.GetTranslation("avatarCollection.delayConfirmFrame.dayNameTxt");
    this._numberSelecter = ComponentFactory.Instance.creatComponentByStylename("core.ddtshop.NumberSelecter");
    this._numberSelecter.addEventListener(Event.CHANGE, $m(this, "__seleterChange"));
    PositionUtils.setPos(this._numberSelecter, "avatarColl.delayConfirmFrame.numberSelecterPos");
    this._needFoodText = ComponentFactory.Instance.creatComponentByStylename("avatarColl.delayConfirmFrame.promptTxt");
    this.addToContent(this._text);
    this.addToContent(this._numberSelecter);
    this.addToContent(this._needFoodText);
  }

  __seleterChange(param1: Event): void {
    SoundManager.instance.play("008");
  }

  show(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    this._needFoodText.htmlText = LanguageMgr.GetTranslation("avatarCollection.delayConfirmFrame.promptTxt", param1);
    this._numberSelecter.valueLimit = "1,99";
  }

  get selectValue(): number {
    return int(this._numberSelecter.currentValue);
  }

  dispose(): void {
    super.dispose();
    this._numberSelecter = null;
    this._text = null;
    this._needFoodText = null;
  }

}
$class(AvatarCollectionDelayConfirmFrame, "AvatarCollection.view.AvatarCollectionDelayConfirmFrame", {
  fields(this: AvatarCollectionDelayConfirmFrame) {
    this._numberSelecter ??= null;
    this._text ??= null;
    this._needFoodText ??= null;
  },
  describe: "a:selectValue:int:readonly",
});
