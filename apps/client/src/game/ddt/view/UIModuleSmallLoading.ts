// Gerado de `ddt/view/UIModuleSmallLoading.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { ClassUtils } from "../../com/pickgliss/utils/ClassUtils";
import { Event } from "@ddt/flash/events/Event";

export class UIModuleSmallLoading extends EventDispatcher {
  static _instance: UIModuleSmallLoading = null;
  static readonly SMALL_LOADING_CLASS: string = "SmallLoading";
  static _loadingInstance: any = undefined;

  constructor() {
    super();
    $init(this);
  }

  static get Instance(): UIModuleSmallLoading {
    if (UIModuleSmallLoading._instance == null) {
      UIModuleSmallLoading._instance = new UIModuleSmallLoading();
      UIModuleSmallLoading._loadingInstance = ClassUtils.getDefinition(UIModuleSmallLoading.SMALL_LOADING_CLASS)["Instance"];
      UIModuleSmallLoading._loadingInstance.addEventListener(Event.CLOSE, $m(UIModuleSmallLoading, "__onCloseClick"));
    }
    return UIModuleSmallLoading._instance;
  }

  static __onCloseClick(param1: Event): void {
    UIModuleSmallLoading._instance.dispatchEvent(new Event(Event.CLOSE));
  }

  show(param1: boolean = true, param2: boolean = true): void {
    UIModuleSmallLoading._loadingInstance.show(param1, param2);
  }

  hide(): void {
    UIModuleSmallLoading._loadingInstance.hide();
  }

  set progress(param1: number) {
    param1 |= 0;
    UIModuleSmallLoading._loadingInstance.progress = param1;
  }

  get progress(): number {
    return int(UIModuleSmallLoading._loadingInstance.progress);
  }

}
$class(UIModuleSmallLoading, "ddt.view.UIModuleSmallLoading", {
  describe: "a:progress:int:readwrite",
});
