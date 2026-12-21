// Gerado de `ddt/view/tips/Battle.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";

export class Battle extends Sprite {
  declare _bg: Bitmap;
  declare _battle_txt: FilterFrameText;

  constructor(param1: number) {
    param1 |= 0;
    super();
    $init(this);
    this.init();
    this.BattleNum = param1;
  }

  init(): void {
    this._bg = ComponentFactory.Instance.creat("asset.core.leveltip.BattleBg");
    this._battle_txt = ComponentFactory.Instance.creat("core.BattleTxt");
    this.addChild(this._bg);
    this.addChild(this._battle_txt);
  }

  set BattleNum(param1: number) {
    param1 |= 0;
    this._battle_txt.text = param1.toString();
  }

  dispose(): void {
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._battle_txt) {
      ObjectUtils.disposeObject(this._battle_txt);
    }
    this._battle_txt = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(Battle, "ddt.view.tips.Battle", {
  implements: [Disposeable],
  fields(this: Battle) {
    this._bg ??= null;
    this._battle_txt ??= null;
  },
  describe: "a:BattleNum:int:writeonly",
});
