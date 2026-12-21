// Gerado de `academy/view/AcademyView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { AcademyMemberListView } from "./AcademyMemberListView";
import { AcademyPlayerPanel } from "./AcademyPlayerPanel";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { ClassUtils } from "../../com/pickgliss/utils/ClassUtils";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { AcademyController } from "../AcademyController";

export class AcademyView extends Sprite {
  declare _memberLis: AcademyMemberListView;
  declare _playerPanel: AcademyPlayerPanel;
  declare _controller: AcademyController;
  declare _flowerPatternBg: MovieClip;

  constructor(param1: AcademyController) {
    super();
    $init(this);
    this._controller = param1;
    this.init();
  }

  init(): void {
    this._flowerPatternBg = $as(ClassUtils.CreatInstance("asset.academy.flowerPatternBg"), MovieClip);
    PositionUtils.setPos(this._flowerPatternBg, "academy.view.AcademyView.flowerPatternBgPOS");
    this.addChild(this._flowerPatternBg);
    this._memberLis = new AcademyMemberListView(this._controller);
    PositionUtils.setPos(this._memberLis, "academy.view.AcademyMemberListViewPos");
    this.addChild(this._memberLis);
    this._playerPanel = new AcademyPlayerPanel(this._controller);
    this.addChild(this._playerPanel);
  }

  dispose(): void {
    if (this._memberLis) {
      this._memberLis.dispose();
      this._memberLis = null;
    }
    if (this._playerPanel) {
      this._playerPanel.dispose();
      this._playerPanel = null;
    }
    if (this._flowerPatternBg) {
      ObjectUtils.disposeObject(this._flowerPatternBg);
    }
    this._flowerPatternBg = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(AcademyView, "academy.view.AcademyView", {
  implements: [Disposeable],
  fields(this: AcademyView) {
    this._memberLis ??= null;
    this._playerPanel ??= null;
    this._controller ??= null;
    this._flowerPatternBg ??= null;
  },
});
