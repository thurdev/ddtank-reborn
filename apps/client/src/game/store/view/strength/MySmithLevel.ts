// Gerado de `store/view/strength/MySmithLevel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Component } from "../../../com/pickgliss/ui/core/Component";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ConsortiaRateManager } from "../ConsortiaRateManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { Event } from "@ddt/flash/events/Event";

export class MySmithLevel extends Component {
  declare _bg: Bitmap;
  declare _smithTxt: FilterFrameText;

  constructor() {
    super();
    this.initView();
    this.initEvents();
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creatBitmap("asset.store.consortiaStoreLevelBG");
    this.addChild(this._bg);
    this._smithTxt = ComponentFactory.Instance.creatComponentByStylename("store.consortiaSmithLevelTxt");
    this.addChild(this._smithTxt);
    this._smithTxt.text = "LV." + ConsortiaRateManager.instance.smithLevel;
    this.tipData = LanguageMgr.GetTranslation("store.StoreIIComposeBG.consortiaSimthLevel");
    if (PlayerManager.Instance.Self.ConsortiaID == 0) {
      this.visible = false;
    }
  }

  initEvents(): void {
    ConsortiaRateManager.instance.addEventListener(ConsortiaRateManager.CHANGE_CONSORTIA, $m(this, "_change"));
  }

  removeEvents(): void {
    ConsortiaRateManager.instance.removeEventListener(ConsortiaRateManager.CHANGE_CONSORTIA, $m(this, "_change"));
  }

  _change(param1: Event): void {
    this._smithTxt.text = "LV." + ConsortiaRateManager.instance.smithLevel;
    this.visible = PlayerManager.Instance.Self.ConsortiaID == 0 ? Boolean(Boolean(false)) : Boolean(Boolean(true));
  }

  dispose(): void {
    super.dispose();
    this.removeEvents();
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._smithTxt) {
      ObjectUtils.disposeObject(this._smithTxt);
    }
    this._smithTxt = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(MySmithLevel, "store.view.strength.MySmithLevel", {
  fields(this: MySmithLevel) {
    this._bg ??= null;
    this._smithTxt ??= null;
  },
});
