// Gerado de `consortion/view/selfConsortia/ConsortionShopFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../../com/pickgliss/ui/controls/Frame";
import { SelectedButtonGroup } from "../../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { Event } from "@ddt/flash/events/Event";
import { ConsortionModelControl } from "../../ConsortionModelControl";
import { ConsortionEvent } from "../../event/ConsortionEvent";
import { PlayerPropertyEvent } from "../../../ddt/events/PlayerPropertyEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { ShopManager } from "../../../ddt/manager/ShopManager";
import type { Scale9CornerImage } from "../../../com/pickgliss/ui/image/Scale9CornerImage";
import type { MutipleImage } from "../../../com/pickgliss/ui/image/MutipleImage";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { SelectedButton } from "../../../com/pickgliss/ui/controls/SelectedButton";
import type { ConsortionShopList } from "./ConsortionShopList";
import type { ConsortiaAssetLevelOffer } from "../../data/ConsortiaAssetLevelOffer";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";

export class ConsortionShopFrame extends Frame {
  declare _bg: Scale9CornerImage;
  declare _bg2: MutipleImage;
  declare _gold: FilterFrameText;
  declare _money: FilterFrameText;
  declare _offer: FilterFrameText;
  declare _ttoffer: FilterFrameText;
  declare _level1: SelectedButton;
  declare _level2: SelectedButton;
  declare _level3: SelectedButton;
  declare _level4: SelectedButton;
  declare _level5: SelectedButton;
  declare _btnGroup: SelectedButtonGroup;
  declare _list: ConsortionShopList;

  constructor() {
    super();
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this.escEnable = true;
    this.disposeChildren = true;
    this.titleText = LanguageMgr.GetTranslation("tank.consortia.consortiashop.ConsortiaShopView.titleText");
    this._bg = ComponentFactory.Instance.creatComponentByStylename("consortion.shop.bg");
    this._bg2 = ComponentFactory.Instance.creatComponentByStylename("consortion.shop.bg2");
    this._gold = ComponentFactory.Instance.creatComponentByStylename("consortion.shop.gold");
    this._money = ComponentFactory.Instance.creatComponentByStylename("consortion.shop.money");
    this._offer = ComponentFactory.Instance.creatComponentByStylename("consortion.shop.offer");
    this._ttoffer = ComponentFactory.Instance.creatComponentByStylename("consortion.shop.ttoffer");
    this._level1 = ComponentFactory.Instance.creatComponentByStylename("consortion.shop.level1");
    this._level2 = ComponentFactory.Instance.creatComponentByStylename("consortion.shop.level2");
    this._level3 = ComponentFactory.Instance.creatComponentByStylename("consortion.shop.level3");
    this._level4 = ComponentFactory.Instance.creatComponentByStylename("consortion.shop.level4");
    this._level5 = ComponentFactory.Instance.creatComponentByStylename("consortion.shop.level5");
    this._btnGroup = new SelectedButtonGroup();
    this._list = ComponentFactory.Instance.creatCustomObject("consortionShopList");
    this.addToContent(this._bg);
    this.addToContent(this._bg2);
    this.addToContent(this._gold);
    this.addToContent(this._money);
    this.addToContent(this._offer);
    this.addToContent(this._ttoffer);
    this.addToContent(this._level1);
    this.addToContent(this._level2);
    this.addToContent(this._level3);
    this.addToContent(this._level4);
    this.addToContent(this._level5);
    this.addToContent(this._list);
    this._btnGroup.addSelectItem(this._level1);
    this._btnGroup.addSelectItem(this._level2);
    this._btnGroup.addSelectItem(this._level3);
    this._btnGroup.addSelectItem(this._level4);
    this._btnGroup.addSelectItem(this._level5);
    this._btnGroup.selectIndex = 0;
    this._gold.text = String(PlayerManager.Instance.Self.Gold);
    this._money.text = String(PlayerManager.Instance.Self.Money);
    this._offer.text = String(PlayerManager.Instance.Self.Offer);
    this._ttoffer.text = String(PlayerManager.Instance.Self.UseOffer);
    this.showLevel(this._btnGroup.selectIndex + 1);
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._btnGroup.addEventListener(Event.CHANGE, $m(this, "__groupChange"));
    ConsortionModelControl.Instance.model.addEventListener(ConsortionEvent.USE_CONDITION_CHANGE, $m(this, "__useChangeHandler"));
    PlayerManager.Instance.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__propChangeHandler"));
  }

  __useChangeHandler(param1: Event): void {
    this.showLevel(this._btnGroup.selectIndex + 1);
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._btnGroup.removeEventListener(Event.CHANGE, $m(this, "__groupChange"));
    ConsortionModelControl.Instance.model.removeEventListener(ConsortionEvent.USE_CONDITION_CHANGE, $m(this, "__useChangeHandler"));
    PlayerManager.Instance.Self.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__propChangeHandler"));
  }

  __propChangeHandler(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get("Offer")) {
      this._offer.text = String(PlayerManager.Instance.Self.Offer);
    }
    if (param1.changedProperties.get("Money")) {
      this._money.text = String(PlayerManager.Instance.Self.Money);
    }
    if (param1.changedProperties.get("Gold")) {
      this._gold.text = String(PlayerManager.Instance.Self.Gold);
    }
  }

  __responseHandler(param1: FrameEvent): void {
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      SoundManager.instance.play("008");
      this.dispose();
    }
  }

  __groupChange(param1: Event): void {
    SoundManager.instance.play("008");
    this.showLevel(this._btnGroup.selectIndex + 1);
  }

  showLevel(param1: number): void {
    param1 |= 0;
    var _loc4_: number = 0;
    var _loc2_: boolean = PlayerManager.Instance.Self.consortiaInfo.ShopLevel >= param1 ? Boolean(Boolean(true)) : Boolean(Boolean(false));
    var _loc3_: ConsortiaAssetLevelOffer[] = ConsortionModelControl.Instance.model.useConditionList;
    if (_loc3_ == null || _loc3_.length == 0) {
      _loc4_ = 100;
    }
    else {
      _loc4_ = ConsortionModelControl.Instance.model.useConditionList[param1 - 1].Riches;
    }
    this._list.list(ShopManager.Instance.consortiaShopLevelTemplates(param1), param1, _loc4_, _loc2_);
  }

  __managerClickHandler(param1: MouseEvent): void {
    ConsortionModelControl.Instance.alertManagerFrame();
  }

  dispose(): void {
    this.removeEvent();
    super.dispose();
    this._bg = null;
    this._bg2 = null;
    this._gold = null;
    this._money = null;
    this._offer = null;
    this._ttoffer = null;
    this._level1 = null;
    this._level2 = null;
    this._level3 = null;
    this._level4 = null;
    this._level5 = null;
    this._btnGroup = null;
    this._list = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ConsortionShopFrame, "consortion.view.selfConsortia.ConsortionShopFrame", {
  fields(this: ConsortionShopFrame) {
    this._bg ??= null;
    this._bg2 ??= null;
    this._gold ??= null;
    this._money ??= null;
    this._offer ??= null;
    this._ttoffer ??= null;
    this._level1 ??= null;
    this._level2 ??= null;
    this._level3 ??= null;
    this._level4 ??= null;
    this._level5 ??= null;
    this._btnGroup ??= null;
    this._list ??= null;
  },
});
