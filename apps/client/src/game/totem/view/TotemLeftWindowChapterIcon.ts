// Gerado de `totem/view/TotemLeftWindowChapterIcon.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { TotemLeftWindowChapterTipView } from "./TotemLeftWindowChapterTipView";
import { ClassUtils } from "../../com/pickgliss/utils/ClassUtils";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { Point } from "@ddt/flash/geom/Point";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";

export class TotemLeftWindowChapterIcon extends Sprite {
  declare _iconList: Bitmap[];
  declare _iconSprite: Sprite;
  declare _icon: Bitmap;
  declare _tipView: TotemLeftWindowChapterTipView;

  constructor() {
    var _loc1_: Bitmap = null;
    super();
    $init(this);
    this._iconList = [];
    var _loc2_: number = 1;
    while (_loc2_ <= 5) {
      _loc1_ = new Bitmap(ClassUtils.CreatInstance("asset.totem.chapterIcon" + _loc2_), "auto", true);
      this._iconList.push(_loc1_);
      _loc2_++;
    }
    this._iconSprite = new Sprite();
    this._iconSprite.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "showTip"), false, 0, true);
    this._iconSprite.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "hideTip"), false, 0, true);
    this.addChild(this._iconSprite);
    this._tipView = new TotemLeftWindowChapterTipView();
    this._tipView.visible = false;
    LayerManager.Instance.addToLayer(this._tipView, LayerManager.GAME_TOP_LAYER);
  }

  show(param1: number): void {
    param1 |= 0;
    if (this._icon && this._icon.parent) {
      this._icon.parent.removeChild(this._icon);
    }
    this._icon = this._iconList[param1 - 1];
    this._iconSprite.addChild(this._icon);
    this._tipView.show(param1);
  }

  showTip(param1: MouseEvent): void {
    var _loc2_: Point = null;
    _loc2_ = this.localToGlobal(new Point(this._iconSprite.width + 5, this._iconSprite.height / 2));
    this._tipView.x = _loc2_.x;
    this._tipView.y = _loc2_.y;
    this._tipView.visible = true;
  }

  hideTip(param1: MouseEvent): void {
    this._tipView.visible = false;
  }

  dispose(): void {
    if (this._iconSprite) {
      this._iconSprite.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "showTip"));
      this._iconSprite.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "hideTip"));
    }
    ObjectUtils.disposeAllChildren(this);
    this._iconList = null;
    this._iconSprite = null;
    this._icon = null;
    ObjectUtils.disposeObject(this._tipView);
    this._tipView = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(TotemLeftWindowChapterIcon, "totem.view.TotemLeftWindowChapterIcon", {
  implements: [Disposeable],
  fields(this: TotemLeftWindowChapterIcon) {
    this._iconList ??= null;
    this._iconSprite ??= null;
    this._icon ??= null;
    this._tipView ??= null;
  },
});
