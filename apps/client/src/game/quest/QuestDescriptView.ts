// Gerado de `quest/QuestDescriptView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { QuestDescTextAnalyz } from "./QuestDescTextAnalyz";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../com/pickgliss/ui/text/FilterFrameText";
import type { ScrollPanel } from "../com/pickgliss/ui/controls/ScrollPanel";
import type { QuestInfo } from "../ddt/data/quest/QuestInfo";

export class QuestDescriptView extends Sprite {
  declare _descTitle: Bitmap;
  declare descText: FilterFrameText;
  declare panel: ScrollPanel;
  declare container: Sprite;

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  initView(): void {
    this.container = new Sprite();
    this._descTitle = ComponentFactory.Instance.creat("asset.core.quest.QuestInfoDescTitle");
    this.descText = ComponentFactory.Instance.creat("core.quest.QuestInfoDescription");
    this.panel = ComponentFactory.Instance.creatComponentByStylename("core.quest.QuestDescriptPanel");
    this.container.addChild(this._descTitle);
    this.container.addChild(this.descText);
    this.panel.setView(this.container);
    this.addChild(this.panel);
  }

  set info(param1: QuestInfo) {
    this.descText.htmlText = QuestDescTextAnalyz.start(param1.Detail);
    this.panel.invalidateViewport();
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._descTitle);
    this._descTitle = null;
    ObjectUtils.disposeObject(this.descText);
    this.descText = null;
    ObjectUtils.disposeObject(this.panel);
    this.panel = null;
    ObjectUtils.disposeObject(this.container);
    this.container = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(QuestDescriptView, "quest.QuestDescriptView", {
  implements: [Disposeable],
  fields(this: QuestDescriptView) {
    this._descTitle ??= null;
    this.descText ??= null;
    this.panel ??= null;
    this.container ??= null;
  },
  describe: "a:info:ddt.data.quest::QuestInfo:writeonly",
});
