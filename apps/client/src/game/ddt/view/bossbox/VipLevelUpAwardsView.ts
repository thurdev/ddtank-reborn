// Gerado de `ddt/view/bossbox/VipLevelUpAwardsView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../../com/pickgliss/ui/controls/Frame";
import { LanguageMgr } from "../../manager/LanguageMgr";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../manager/SoundManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { AwardsGoodsList } from "./AwardsGoodsList";

export class VipLevelUpAwardsView extends Frame {
  declare viewBG: Bitmap;
  declare _frameLabel: Bitmap;
  declare _button: BaseButton;
  declare list: AwardsGoodsList;

  constructor() {
    super();
    this.initUI();
    this.initEvent();
  }

  initUI(): void {
    this.titleText = LanguageMgr.GetTranslation("tank.timeBox.awardsInfo");
    this.viewBG = ComponentFactory.Instance.creatBitmap("asset.vip.goodsBG2");
    this.addToContent(this.viewBG);
    this._frameLabel = ComponentFactory.Instance.creatBitmap("asset.vip.vipLevelUpTile");
    this.addToContent(this._frameLabel);
    this._button = ComponentFactory.Instance.creat("vip.BoxGetButtonIII");
    this.addToContent(this._button);
  }

  set vipLevelUpGoodsList(param1: any[]) {
    this.list = ComponentFactory.Instance.creatCustomObject("bossbox.AwardsGoodsList");
    this.list.showForVipLevelUpAward(param1);
    this.addChild(this.list);
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_TOP_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    this._button.addEventListener(MouseEvent.CLICK, $m(this, "_click"));
  }

  _click(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.dispose();
  }

  __frameEventHandler(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
        SoundManager.instance.play("008");
        this.dispose();
    }
  }

  dispose(): void {
    super.dispose();
    if (this.viewBG) {
      ObjectUtils.disposeObject(this.viewBG);
    }
    this.viewBG = null;
    if (this._frameLabel) {
      ObjectUtils.disposeObject(this._frameLabel);
    }
    this._frameLabel = null;
    if (this._button) {
      this._button.removeEventListener(MouseEvent.CLICK, $m(this, "_click"));
      ObjectUtils.disposeObject(this._button);
    }
    this._button = null;
    if (this.list) {
      ObjectUtils.disposeObject(this.list);
    }
    this.list = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(VipLevelUpAwardsView, "ddt.view.bossbox.VipLevelUpAwardsView", {
  fields(this: VipLevelUpAwardsView) {
    this.viewBG ??= null;
    this._frameLabel ??= null;
    this._button ??= null;
    this.list ??= null;
  },
  describe: "a:vipLevelUpGoodsList:Array:writeonly",
});
