// Gerado de `road7th/game/view/prompt/CanNotDoView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { TextField } from "@ddt/flash/text/TextField";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { PromptManager } from "./PromptManager";
import { ClassUtils } from "../../../utils/ClassUtils";
import { TextFormat } from "@ddt/flash/text/TextFormat";
import { GlowFilter } from "@ddt/flash/filters/GlowFilter";
import { Global } from "../../../core/Global";
import { TimelineLite } from "../../../../com/greensock/TimelineLite";
import { TweenLite } from "../../../../com/greensock/TweenLite";
import { Event } from "@ddt/flash/events/Event";

export class CanNotDoView extends Sprite {
  declare _tipFeild: TextField;
  declare _bg: Bitmap;

  constructor(str: string) {
    super();
    $init(this);
    this._init(str);
  }

  _init(str: string): void {
    var endY: number = 0;
    PromptManager.Instance.isShowYouCanotDo = false;
    this._bg = new Bitmap(ClassUtils.CreatInstance("asset.core.Scale9CornerImage23"));
    this._tipFeild = new TextField();
    this._tipFeild.defaultTextFormat = new TextFormat("Arial", 28, 16775800, true, null, null, null, null, "center");
    this._tipFeild.filters = [new GlowFilter(0, 1, 6, 6, 6, 1)];
    this._tipFeild.multiline = true;
    this._tipFeild.wordWrap = true;
    this._tipFeild.autoSize = "center";
    this._tipFeild.text = str;
    this._tipFeild.mouseEnabled = false;
    this.addChild(this._bg);
    this.addChild(this._tipFeild);
    this._bg.width = 650;
    this._tipFeild.width = 650;
    this._tipFeild.y = (this._bg.height - this._tipFeild.height) / 2;
    endY = int(Global.stageHeight / 2 - this.height);
    this.x = (Global.stageWidth - this.width) / 2;
    this.y = (Global.stageHeight + this.height) / 2;
    this.alpha = 0;
    var tweenline: TimelineLite = new TimelineLite({ "onComplete": $m(this, "_tweenOver") });
    tweenline.append(TweenLite.to(this, 0.5, { "y": endY, "alpha": 1 }));
    tweenline.append(TweenLite.to(this, 1, {}));
    tweenline.append(TweenLite.to(this, 0.5, { "alpha": 0 }));
  }

  _tweenOver(): void {
    this.dispatchEvent(new Event(Event.COMPLETE));
    PromptManager.Instance.isShowYouCanotDo = true;
  }

  dispose(): void {
    if (Boolean(this._bg) && Boolean(this._bg.bitmapData)) {
      this._bg.bitmapData.dispose();
    }
    if (Boolean(this._bg.parent)) {
      this._bg.parent.removeChild(this._bg);
    }
    if (Boolean(this._tipFeild.parent)) {
      this._tipFeild.parent.removeChild(this._tipFeild);
    }
    this._bg = null;
    this._tipFeild = null;
    if (Boolean(this.parent)) {
      this.parent.removeChild(this);
    }
  }

}
$class(CanNotDoView, "road7th.game.view.prompt.CanNotDoView", {
  fields(this: CanNotDoView) {
    this._tipFeild ??= null;
    this._bg ??= null;
  },
});
