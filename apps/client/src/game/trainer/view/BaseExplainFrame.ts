// Gerado de `trainer/view/BaseExplainFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ClassUtils } from "../../com/pickgliss/utils/ClassUtils";
import { setTimeout } from "@ddt/flash/utils/functions";
import { KeyboardManager } from "../../org/aswing/KeyboardManager";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { Event } from "@ddt/flash/events/Event";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { Scale9CornerImage } from "../../com/pickgliss/ui/image/Scale9CornerImage";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { Point } from "@ddt/flash/geom/Point";

export class BaseExplainFrame extends Sprite {
  declare _bg: Bitmap;
  declare _bg1: Scale9CornerImage;
  declare _bg2: Scale9CornerImage;
  declare _bg3: ScaleBitmapImage;
  declare _bmpTitle: Bitmap;
  declare _btnEnter: SimpleBitmapButton;
  declare _glow: MovieClip;

  static readonly EXPLAIN_ENTER: string = "explainEnter";

  constructor() {
    super();
    $init(this);
    this.initView$BaseExplainFrame();
  }

  initView$BaseExplainFrame(): void {
    this._bg = ComponentFactory.Instance.creatBitmap("asset.core.bg012");
    this.addChild(this._bg);
    this._bmpTitle = ComponentFactory.Instance.creatBitmap("asset.explain.title");
    this.addChild(this._bmpTitle);
    this._bg1 = ComponentFactory.Instance.creat("trainer.explain.bg1");
    this.addChild(this._bg1);
    this._bg2 = ComponentFactory.Instance.creat("trainer.explain.bg2");
    this.addChild(this._bg2);
    this._bg3 = ComponentFactory.Instance.creat("trainer.explain.bg3");
    this.addChild(this._bg3);
    this._btnEnter = ComponentFactory.Instance.creat("trainer.explain.btnEnter");
    this._btnEnter.addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this.addChild(this._btnEnter);
    this._glow = ClassUtils.CreatInstance("asset.explain.enterGlow");
    this._glow.mouseChildren = false;
    this._glow.mouseEnabled = false;
    setTimeout($m(this, "enterGlow"), 8000);
    KeyboardManager.getInstance().addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDown"), false, 1000);
  }

  __clickHandler(param1: MouseEvent): void {
    this._btnEnter.removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this.dispatchEvent(new Event(BaseExplainFrame.EXPLAIN_ENTER));
    SoundManager.instance.play("008");
  }

  __keyDown(param1: KeyboardEvent): void {
    if (param1.keyCode == Keyboard.ENTER) {
      KeyboardManager.getInstance().removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDown"), false);
      this.__clickHandler(null);
    }
  }

  enterGlow(): void {
    var _loc1_: Point = null;
    if (this.parent) {
      _loc1_ = ComponentFactory.Instance.creatCustomObject("trainer.explain.posGlow");
      this._glow.x = _loc1_.x;
      this._glow.y = _loc1_.y;
      this.addChild(this._glow);
    }
  }

  dispose(): void {
    KeyboardManager.getInstance().removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDown"), false);
    this._btnEnter.removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    ObjectUtils.disposeAllChildren(this);
    this._bg = null;
    this._bg1 = null;
    this._bg2 = null;
    this._bg3 = null;
    this._bmpTitle = null;
    this._btnEnter = null;
    this._glow = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(BaseExplainFrame, "trainer.view.BaseExplainFrame", {
  implements: [Disposeable],
  fields(this: BaseExplainFrame) {
    this._bg ??= null;
    this._bg1 ??= null;
    this._bg2 ??= null;
    this._bg3 ??= null;
    this._bmpTitle ??= null;
    this._btnEnter ??= null;
    this._glow ??= null;
  },
});
