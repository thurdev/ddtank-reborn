// Gerado de `ddt/view/tips/GhostStarContainer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, uint } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class GhostStarContainer extends Sprite {
  declare _maxLv: number;
  declare _mask: Sprite;
  declare _content: Sprite;
  declare _bg: Sprite;

  constructor() {
    super();
    $init(this);
  }

  initContainer(): void {
    var _loc1_: any = undefined;
    var _loc3_: Bitmap = null;
    _loc1_ = 0;
    var _loc2_: Bitmap = null;
    _loc3_ = null;
    var _loc4_: number = uint(Math.ceil(this._maxLv / 2));
    this._content = new Sprite();
    this._bg = new Sprite();
    this.addChild(this._bg);
    this.addChild(this._content);
    _loc1_ = uint(0);
    while (_loc1_ < _loc4_) {
      _loc3_ = ComponentFactory.Instance.creatBitmap("asset.ddtcoreii.ghostGrayStar");
      _loc3_.x = _loc3_.width * _loc1_;
      this._bg.addChild(_loc3_);
      _loc2_ = ComponentFactory.Instance.creatBitmap("asset.ddtcoreii.ghostStar");
      _loc2_.x = _loc2_.width * _loc1_;
      this._content.addChild(_loc2_);
      _loc1_++;
    }
    this._mask = new Sprite();
    this._mask.graphics.beginFill(16777215, 1);
    this._mask.graphics.drawRect(0, 0, this.width, this.height);
    this._mask.graphics.endFill();
    this.cacheAsBitmap = true;
    this._content.mask = this._mask;
    this._content.addChild(this._mask);
  }

  set maxLv(param1: number) {
    param1 >>>= 0;
    this._maxLv = param1;
  }

  set level(param1: number) {
    param1 >>>= 0;
    if (param1 > this._maxLv) {
      return;
    }
    if (this._mask == null) {
      this.initContainer();
    }
    this._mask.width = param1 / this._maxLv * this.width;
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._mask);
    this._mask = null;
    ObjectUtils.disposeObject(this._content);
    this._content = null;
    ObjectUtils.disposeObject(this._bg);
    this._bg = null;
    ObjectUtils.disposeAllChildren(this);
  }

}
$class(GhostStarContainer, "ddt.view.tips.GhostStarContainer", {
  implements: [Disposeable],
  fields(this: GhostStarContainer) {
    this._maxLv = 10;
    this._mask ??= null;
    this._content ??= null;
    this._bg ??= null;
  },
  describe: "a:maxLv:uint:writeonly;a:level:uint:writeonly",
});
