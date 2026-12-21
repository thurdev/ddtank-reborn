// Gerado de `road7th/core/Global.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, $statics } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { LoaderContext } from "@ddt/flash/system/LoaderContext";
import { KeyboardManager } from "../../org/aswing/KeyboardManager";
import { LayerManager } from "../manager/LayerManager";
import { Event } from "@ddt/flash/events/Event";
import { KeyManager } from "../manager/KeyManager";
import { ApplicationDomain } from "@ddt/flash/system/ApplicationDomain";
import type { Stage } from "@ddt/flash/display/Stage";
import type { DisplayObjectContainer } from "@ddt/flash/display/DisplayObjectContainer";
import type { BitmapData } from "@ddt/flash/display/BitmapData";
import type { Graphics } from "@ddt/flash/display/Graphics";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class Global {
  static _srcStage: Stage = null;
  static _mainStage: DisplayObjectContainer = null;
  static _block: Sprite = null;
  static _trainOver: Function = null;
  static selfCharacterData: BitmapData = null;
  static _stageWidth: number = 0;
  static _stageHeight: number = 0;
  declare static Context: LoaderContext;

  constructor() {
    $init(this);
  }

  static initailize(stage: DisplayObjectContainer, trainOver: Function): void {
    if (Global._srcStage == null) {
      Global._trainOver = trainOver;
      Global._srcStage = stage.stage;
      KeyboardManager.getInstance().init(Global._srcStage);
      Global._mainStage = new Sprite();
      stage.addChild(Global._mainStage);
      LayerManager.initialize(Global._mainStage);
      Global._srcStage.addEventListener(Event.ENTER_FRAME, $m(Global, "__nextFrame"));
      KeyManager.Instance.start(Global._srcStage);
      Global._block = new Sprite();
    }
  }

  static trainOver(): void {
    if (Global._trainOver != null) {
      Global._trainOver.apply(null);
    }
  }

  static creatBlock(): void {
    var pen: Graphics = Global._block.graphics;
    pen.beginFill(0);
    pen.drawRect(0, 0, Global._stageWidth, Global._stageHeight);
    pen.endFill();
  }

  static __nextFrame(event: Event): void {
    if (Global._srcStage.stageWidth > 0 && Global._srcStage.stageHeight > 0) {
      Global._stageWidth = Global._srcStage.stageWidth;
      Global._stageHeight = Global._srcStage.stageHeight;
      Global._srcStage.removeEventListener(Event.ENTER_FRAME, $m(Global, "__nextFrame"));
      Global.creatBlock();
    }
  }

  static get block(): DisplayObject {
    return Global._block;
  }

  static get mainStage(): DisplayObjectContainer {
    return Global._mainStage;
  }

  static get stageWidth(): number {
    return Global._stageWidth;
  }

  static get stageHeight(): number {
    return Global._stageHeight;
  }

  static get stage(): Stage {
    return Global._srcStage;
  }

}
$class(Global, "road7th.core.Global");
$statics(Global, ["Context"], () => {
  Global.Context = new LoaderContext(false, ApplicationDomain.currentDomain);
});
