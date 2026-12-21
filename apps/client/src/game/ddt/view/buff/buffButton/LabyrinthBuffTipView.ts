// Gerado de `ddt/view/buff/buffButton/LabyrinthBuffTipView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { PropertyWaterBuffBar } from "../../../../game/view/propertyWaterBuff/PropertyWaterBuffBar";
import { PlayerManager } from "../../../manager/PlayerManager";
import { LabyrinthBuffItem } from "./LabyrinthBuffItem";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import type { ScaleBitmapImage } from "../../../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { DictionaryData } from "../../../../road7th/data/DictionaryData";
import type { VBox } from "../../../../com/pickgliss/ui/controls/container/VBox";
import type { ScrollPanel } from "../../../../com/pickgliss/ui/controls/ScrollPanel";
import type { BuffInfo } from "../../../data/BuffInfo";
import type { DisplayObjectViewport } from "../../../../com/pickgliss/ui/controls/DisplayObjectViewport";

export class LabyrinthBuffTipView extends Sprite {
  declare _viewBg: ScaleBitmapImage;
  declare _buffList: DictionaryData;
  declare _buffItemVBox: VBox;
  declare _scrollPanel: ScrollPanel;

  constructor() {
    super();
    $init(this);
    this._buffList = PropertyWaterBuffBar.getPropertyWaterBuffList(PlayerManager.Instance.Self.buffInfo);
    this.initView();
    this.createIconList();
  }

  createIconList(): void {
    var _loc1_: BuffInfo = null;
    var _loc2_: LabyrinthBuffItem = null;
    for (_loc1_ of $each(this._buffList)) {
      _loc2_ = new LabyrinthBuffItem(_loc1_);
      this._buffItemVBox.addChild(_loc2_);
    }
    this._scrollPanel.invalidateViewport();
  }

  initView(): void {
    this._viewBg = ComponentFactory.Instance.creatComponentByStylename("bagBuffer.tipView.bg");
    this.addChild(this._viewBg);
    this._viewBg.height = 177;
    this._buffItemVBox = ComponentFactory.Instance.creatComponentByStylename("labyrinthBuff.Vbox");
    this._scrollPanel = ComponentFactory.Instance.creatComponentByStylename("labyrinthBuff.scrollPanel");
    this._scrollPanel.setView(this._buffItemVBox);
    this.addChild(this._scrollPanel);
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._buffItemVBox);
    this._buffItemVBox = null;
    ObjectUtils.disposeObject(this._scrollPanel);
    this._scrollPanel = null;
    if (this._viewBg) {
      this._viewBg.dispose();
      this._viewBg = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get viewBg(): DisplayObjectViewport {
    return this._scrollPanel.displayObjectViewport;
  }

  get buffItemVBox(): VBox {
    return this._buffItemVBox;
  }

}
$class(LabyrinthBuffTipView, "ddt.view.buff.buffButton.LabyrinthBuffTipView", {
  fields(this: LabyrinthBuffTipView) {
    this._viewBg ??= null;
    this._buffList ??= null;
    this._buffItemVBox ??= null;
    this._scrollPanel ??= null;
  },
  describe: "a:viewBg:com.pickgliss.ui.controls::DisplayObjectViewport:readonly;a:buffItemVBox:com.pickgliss.ui.controls.container::VBox:readonly",
});
