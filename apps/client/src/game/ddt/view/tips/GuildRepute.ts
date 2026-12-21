// Gerado de `ddt/view/tips/GuildRepute.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { Point } from "@ddt/flash/geom/Point";

export class GuildRepute extends Sprite {
  declare _reputeTxt: FilterFrameText;
  declare _reputeBg: Bitmap;

  constructor() {
    super();
    $init(this);
    this._reputeBg = ComponentFactory.Instance.creat("asset.core.leveltip.ReputeBg");
    var _loc1_: Point = ComponentFactory.Instance.creatCustomObject("asset.core.guildReputePos");
    this._reputeBg.x = _loc1_.x;
    this._reputeTxt = ComponentFactory.Instance.creat("core.guildReputeTxt");
    this.addChild(this._reputeBg);
    this.addChild(this._reputeTxt);
  }

  setRepute(param1: number): void {
    param1 |= 0;
    this._reputeTxt.text = String(param1);
  }

  dispose(): void {
    if (this._reputeTxt) {
      ObjectUtils.disposeObject(this._reputeTxt);
    }
    this._reputeTxt = null;
    if (this._reputeBg) {
      ObjectUtils.disposeObject(this._reputeBg);
    }
    this._reputeBg = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(GuildRepute, "ddt.view.tips.GuildRepute", {
  implements: [Disposeable],
  fields(this: GuildRepute) {
    this._reputeTxt ??= null;
    this._reputeBg ??= null;
  },
});
