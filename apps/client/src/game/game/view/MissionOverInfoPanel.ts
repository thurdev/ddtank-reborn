// Gerado de `game/view/MissionOverInfoPanel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";

export class MissionOverInfoPanel extends Sprite {
  declare _bg: Bitmap;
  declare titleTxt1: FilterFrameText;
  declare titleTxt2: FilterFrameText;
  declare titleTxt3: FilterFrameText;
  declare valueTxt1: FilterFrameText;
  declare valueTxt2: FilterFrameText;
  declare valueTxt3: FilterFrameText;

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creatBitmap("asset.game.missionOverInfoPanelAsset");
    this.addChild(this._bg);
    this.titleTxt1 = ComponentFactory.Instance.creatComponentByStylename("asset.game.missionOverInfoTitle1Txt");
    this.addChild(this.titleTxt1);
    this.titleTxt2 = ComponentFactory.Instance.creatComponentByStylename("asset.game.missionOverInfoTitle2Txt");
    this.addChild(this.titleTxt2);
    this.titleTxt3 = ComponentFactory.Instance.creatComponentByStylename("asset.game.missionOverInfoTitle3Txt");
    this.addChild(this.titleTxt3);
    this.valueTxt1 = ComponentFactory.Instance.creatComponentByStylename("asset.game.missionOverInfo1Txt");
    this.addChild(this.valueTxt1);
    this.valueTxt2 = ComponentFactory.Instance.creatComponentByStylename("asset.game.missionOverInfo2Txt");
    this.addChild(this.valueTxt2);
    this.valueTxt3 = ComponentFactory.Instance.creatComponentByStylename("asset.game.missionOverInfo3Txt");
    this.addChild(this.valueTxt3);
  }

  dispose(): void {
    this.removeChild(this._bg);
    this._bg.bitmapData.dispose();
    this._bg = null;
    this.titleTxt1.dispose();
    this.titleTxt1 = null;
    this.titleTxt2.dispose();
    this.titleTxt2 = null;
    this.titleTxt3.dispose();
    this.titleTxt3 = null;
    this.valueTxt1.dispose();
    this.valueTxt1 = null;
    this.valueTxt2.dispose();
    this.valueTxt2 = null;
    this.valueTxt3.dispose();
    this.valueTxt3 = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(MissionOverInfoPanel, "game.view.MissionOverInfoPanel", {
  implements: [Disposeable],
  fields(this: MissionOverInfoPanel) {
    this._bg ??= null;
    this.titleTxt1 ??= null;
    this.titleTxt2 ??= null;
    this.titleTxt3 ??= null;
    this.valueTxt1 ??= null;
    this.valueTxt2 ??= null;
    this.valueTxt3 ??= null;
  },
  describe: "v:titleTxt1:com.pickgliss.ui.text::FilterFrameText;v:titleTxt2:com.pickgliss.ui.text::FilterFrameText;v:titleTxt3:com.pickgliss.ui.text::FilterFrameText;v:valueTxt1:com.pickgliss.ui.text::FilterFrameText;v:valueTxt2:com.pickgliss.ui.text::FilterFrameText;v:valueTxt3:com.pickgliss.ui.text::FilterFrameText",
});
