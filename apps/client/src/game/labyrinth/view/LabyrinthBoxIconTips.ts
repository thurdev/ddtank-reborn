// Gerado de `labyrinth/view/LabyrinthBoxIconTips.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ITip } from "../../com/pickgliss/ui/tip/ITip";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { UICreatShortcut } from "../../com/pickgliss/ui/UICreatShortcut";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class LabyrinthBoxIconTips extends Sprite {
  declare _bg: ScaleBitmapImage;
  declare _label: FilterFrameText;
  declare _content: FilterFrameText;
  declare _line: ScaleBitmapImage;

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    this._bg = UICreatShortcut.creatAndAdd("ddt.labyrinth.LabyrinthIconTips.BG", this);
    this._line = UICreatShortcut.creatAndAdd("ddt.labyrinth.LabyrinthIconTips.line", this);
    this._label = UICreatShortcut.creatAndAdd("ddt.labyrinth.LabyrinthIconTips.label", this);
    this._content = UICreatShortcut.creatAndAdd("ddt.labyrinth.LabyrinthIconTips.content", this);
    this._label.text = LanguageMgr.GetTranslation("ddt.labyrinth.LabyrinthBoxIconTips.label");
    this._content.text = LanguageMgr.GetTranslation("ddt.labyrinth.LabyrinthBoxIconTips.content");
  }

  get tipData(): any {
    return null;
  }

  set tipData(param1: any) {
    if (param1) {
      this._label.text = param1["label"];
      this._bg.width = 75;
      this._bg.height = 40;
      this._line.visible = false;
      this._content.visible = false;
    }
    else {
      this._bg.width = 230;
      this._bg.height = 80;
      this._label.text = LanguageMgr.GetTranslation("ddt.labyrinth.LabyrinthBoxIconTips.label");
      this._content.text = LanguageMgr.GetTranslation("ddt.labyrinth.LabyrinthBoxIconTips.content");
      this._line.visible = true;
      this._content.visible = true;
    }
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._bg);
    this._bg = null;
    ObjectUtils.disposeObject(this._label);
    this._label = null;
    ObjectUtils.disposeObject(this._content);
    this._content = null;
    ObjectUtils.disposeObject(this._line);
    this._line = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(LabyrinthBoxIconTips, "labyrinth.view.LabyrinthBoxIconTips", {
  implements: [ITip, Disposeable],
  fields(this: LabyrinthBoxIconTips) {
    this._bg ??= null;
    this._label ??= null;
    this._content ??= null;
    this._line ??= null;
  },
  describe: "a:tipData:Object:readwrite",
});
