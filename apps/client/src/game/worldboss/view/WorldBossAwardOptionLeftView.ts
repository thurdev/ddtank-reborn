// Gerado de `worldboss/view/WorldBossAwardOptionLeftView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LoaderManager } from "../../com/pickgliss/loader/LoaderManager";
import { WorldBossManager } from "../WorldBossManager";
import { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";
import { LoaderEvent } from "../../com/pickgliss/loader/LoaderEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { GradientText } from "../../com/pickgliss/ui/text/GradientText";
import type { Scale9CornerImage } from "../../com/pickgliss/ui/image/Scale9CornerImage";
import type { BitmapLoader } from "../../com/pickgliss/loader/BitmapLoader";

export class WorldBossAwardOptionLeftView extends Sprite {
  declare _titleBack: DisplayObject;
  declare _titleField: GradientText;
  declare _bg: Scale9CornerImage;
  declare _previewLoader: BitmapLoader;
  declare _previewMap: Bitmap;

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creatComponentByStylename("littleGame.leftViewBg");
    this.addChild(this._bg);
    this._titleBack = ComponentFactory.Instance.creatBitmap("asset.littleGame.leftTitle");
    this.addChild(this._titleBack);
    this._titleField = ComponentFactory.Instance.creatComponentByStylename("littleGame.HallTitleField");
    this._titleField.text = "Guerra do Deus Dragão";
    this.addChild(this._titleField);
    this._previewLoader = LoaderManager.Instance.creatLoader(WorldBossManager.Instance.getWorldbossResource() + "/preview/previewmap.png", BaseLoader.BITMAP_LOADER);
    this._previewLoader.addEventListener(LoaderEvent.COMPLETE, $m(this, "__previewMapComplete"));
    LoaderManager.Instance.startLoad(this._previewLoader);
  }

  __previewMapComplete(evt: LoaderEvent): void {
    if (evt.loader.isSuccess) {
      evt.loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__previewMapComplete"));
      ObjectUtils.disposeObject(this._previewMap);
      this._previewMap = null;
      this._previewMap = $as(evt.loader.content, Bitmap);
      this.addChild(this._previewMap);
      PositionUtils.setPos(this._previewMap, "littleGame.previewMap.pos");
    }
  }

  dispose(): void {
    if (this._previewLoader) {
      this._previewLoader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__previewMapComplete"));
    }
    this._previewLoader = null;
    ObjectUtils.disposeObject(this._bg);
    this._bg = null;
    ObjectUtils.disposeObject(this._titleField);
    this._titleField = null;
    ObjectUtils.disposeObject(this._titleBack);
    this._titleBack = null;
    ObjectUtils.disposeObject(this._previewMap);
    this._previewMap = null;
  }

}
$class(WorldBossAwardOptionLeftView, "worldboss.view.WorldBossAwardOptionLeftView", {
  implements: [Disposeable],
  fields(this: WorldBossAwardOptionLeftView) {
    this._titleBack ??= null;
    this._titleField ??= null;
    this._bg ??= null;
    this._previewLoader ??= null;
    this._previewMap ??= null;
  },
});
