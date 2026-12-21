// Gerado de `ddt/manager/PreviewFrameManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import type { PreviewFrame } from "../view/common/PreviewFrame";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class PreviewFrameManager {
  static readonly DEFULT_FRAME_STYLE: string = "view.common.PreviewFrame";
  static readonly DEFULT_SCROLL_STYLE: string = "view.common.PreviewFrame.PreviewScroll";
  static readonly DEFULT_BUILD_FRAME_STYLE: string = "trainer.hall.buildPreviewFrame";
  static readonly DEFULT_BUILD_SCROLL_STYLE: string = "view.common.masterAcademyPreviewFrame.PreviewScroll";
  static _instance: PreviewFrameManager = null;

  constructor() {
    $init(this);
  }

  static get Instance(): PreviewFrameManager {
    if (PreviewFrameManager._instance == null) {
      PreviewFrameManager._instance = new PreviewFrameManager();
    }
    return PreviewFrameManager._instance;
  }

  createsPreviewFrame(param1: string, param2: string, param3: string = "", param4: string = "", param5: Function = null, param6: boolean = true): void {
    var _loc7_: PreviewFrame = null;
    if (param3 == "") {
      _loc7_ = ComponentFactory.Instance.creatComponentByStylename(PreviewFrameManager.DEFULT_FRAME_STYLE);
    }
    else {
      _loc7_ = ComponentFactory.Instance.creatComponentByStylename(param3);
    }
    if (param4 == "") {
      _loc7_.setStyle(param1, param2, PreviewFrameManager.DEFULT_SCROLL_STYLE, param5, param6);
    }
    else {
      _loc7_.setStyle(param1, param2, param4, param5, param6);
    }
    _loc7_.show();
  }

  createBuildPreviewFrame(param1: string, param2: Bitmap): void {
    var _loc3_: PreviewFrame = null;
    _loc3_ = ComponentFactory.Instance.creatComponentByStylename(PreviewFrameManager.DEFULT_BUILD_FRAME_STYLE);
    _loc3_.setStyle(param1, "", PreviewFrameManager.DEFULT_BUILD_SCROLL_STYLE, null, true, param2);
    _loc3_.show();
  }

}
$class(PreviewFrameManager, "ddt.manager.PreviewFrameManager");
