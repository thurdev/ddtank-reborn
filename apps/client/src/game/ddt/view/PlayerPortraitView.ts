// Gerado de `ddt/view/PlayerPortraitView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ShowCharacter } from "./character/ShowCharacter";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { Event } from "@ddt/flash/events/Event";
import { CharactoryFactory } from "./character/CharactoryFactory";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { Point } from "@ddt/flash/geom/Point";
import type { PlayerInfo } from "../data/player/PlayerInfo";

export class PlayerPortraitView extends Sprite {
  declare _character: ShowCharacter;
  declare _figure: Bitmap;
  declare _iconBg: Bitmap;
  declare _directrion: string;
  declare _info: PlayerInfo;

  static readonly LEFT: string = "left";
  static readonly RIGHT: string = "right";

  constructor(param1: string = "left") {
    super();
    $init(this);
    this._directrion = param1;
    this._iconBg = ComponentFactory.Instance.creatBitmap("asset.IM.iconBg");
    this.addChild(this._iconBg);
    this.mouseEnabled = false;
    this.mouseChildren = false;
  }

  set info(param1: PlayerInfo) {
    this.showFigure(param1);
  }

  set isShowFrame(param1: boolean) {
    if (param1) {
      this.addChildAt(this._iconBg, 0);
    }
    else if (this.contains(this._iconBg)) {
      this.removeChild(this._iconBg);
    }
  }

  showFigure(param1: PlayerInfo): void {
    this._info = param1;
    if (this._character) {
      this._character.removeEventListener(Event.COMPLETE, $m(this, "__characterComplete"));
      this._character.dispose();
      this._character = null;
    }
    if (this._figure && this._figure.parent && this._figure.bitmapData) {
      this._figure.parent.removeChild(this._figure);
      this._figure.bitmapData.dispose();
      this._figure = null;
    }
    this._character = $as(CharactoryFactory.createCharacter(param1), ShowCharacter);
    this._character.addEventListener(Event.COMPLETE, $m(this, "__characterComplete"));
    this._character.showGun = false;
    this._character.setShowLight(false, null);
    this._character.stopAnimation();
    this._character.show(true, 1);
    this._character.buttonMode = this._character.mouseEnabled = this._character.mouseEnabled = false;
  }

  __characterComplete(param1: Event): void {
    if (this._figure && this._figure.parent && this._figure.bitmapData) {
      this._figure.parent.removeChild(this._figure);
      this._figure.bitmapData.dispose();
      this._figure = null;
    }
    this._figure = new Bitmap(new BitmapData(200, 150));
    this._figure.bitmapData.copyPixels(this._character.characterBitmapdata, new Rectangle(0, 60, 200, 150), new Point(0, 0));
    this._figure.scaleX = 0.45 * (this._directrion == PlayerPortraitView.LEFT ? 1 : -1);
    this._figure.scaleY = 0.45;
    this._figure.x = this._directrion == PlayerPortraitView.LEFT ? Number(Number(0)) : Number(Number(82));
    this._figure.y = 2;
    this.addChild(this._figure);
  }

  dispose(): void {
    this._info = null;
    if (this._character) {
      this._character.removeEventListener(Event.COMPLETE, $m(this, "__characterComplete"));
      this._character.dispose();
      this._character = null;
    }
    if (this._figure && this._figure.parent && this._figure.bitmapData) {
      this._figure.parent.removeChild(this._figure);
      this._figure.bitmapData.dispose();
      this._figure = null;
    }
    if (this._iconBg && this._iconBg.parent && this._iconBg.bitmapData) {
      this._iconBg.parent.removeChild(this._iconBg);
      this._iconBg.bitmapData.dispose();
      this._iconBg = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(PlayerPortraitView, "ddt.view.PlayerPortraitView", {
  implements: [Disposeable],
  fields(this: PlayerPortraitView) {
    this._character ??= null;
    this._figure ??= null;
    this._iconBg ??= null;
    this._directrion ??= null;
    this._info ??= null;
  },
  describe: "a:info:ddt.data.player::PlayerInfo:writeonly;a:isShowFrame:Boolean:writeonly",
});
