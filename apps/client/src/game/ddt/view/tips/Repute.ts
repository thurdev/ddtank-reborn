// Gerado de `ddt/view/tips/Repute.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../manager/LanguageMgr";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class Repute extends Sprite {
  declare _repute: number;
  declare _level: number;
  declare _reputeTxt: FilterFrameText;
  declare _reputeBg: Bitmap;
  declare _align: string;
  declare dx: number;

  static readonly LEFT: string = "left";
  static readonly RIGHT: string = "right";

  constructor(param1: number = 0, param2: number = 0) {
    param1 |= 0; param2 |= 0;
    super();
    $init(this);
    this._repute = param1;
    this._level = param2;
    this._reputeBg = ComponentFactory.Instance.creat("asset.core.leveltip.ReputeBg");
    this._reputeTxt = ComponentFactory.Instance.creat("core.ReputeTxt");
    this.dx = int(this._reputeTxt.x);
    this.addChild(this._reputeBg);
    this.addChild(this._reputeTxt);
    this.setRepute(this._repute);
  }

  set level(param1: number) {
    param1 |= 0;
    this._level = param1;
  }

  setRepute(param1: number): void {
    param1 |= 0;
    this._repute = param1;
    this._reputeTxt.text = this._level <= 3 || param1 > 9999999 || param1 == 0 ? LanguageMgr.GetTranslation("tank.room.RoomIIPlayerItem.new") : String(param1);
    this._reputeTxt.width = this._reputeTxt.textWidth + 3;
    if (this._align == Repute.LEFT) {
      this._reputeBg.x = 0;
      this._reputeTxt.x = this._reputeBg.x + this.dx;
    }
    else {
      this._reputeTxt.x = -this._reputeTxt.textWidth;
      this._reputeBg.x = this._reputeTxt.x - this.dx;
    }
  }

  set align(param1: string) {
    this._align = param1;
    if (param1 == Repute.LEFT) {
      this._reputeBg.x = 0;
      this._reputeTxt.x = this._reputeBg.x + this.dx;
    }
    else {
      this._reputeTxt.x = -this._reputeTxt.textWidth;
      this._reputeBg.x = this._reputeTxt.x - this.dx;
    }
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
$class(Repute, "ddt.view.tips.Repute", {
  implements: [Disposeable],
  fields(this: Repute) {
    this._repute ??= 0;
    this._level ??= 0;
    this._reputeTxt ??= null;
    this._reputeBg ??= null;
    this._align = "right";
    this.dx ??= 0;
  },
  describe: "a:level:int:writeonly;a:align:String:writeonly",
});
