// Gerado de `room/model/WebSpeedInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $statics } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { WebSpeedEvent } from "../../ddt/events/WebSpeedEvent";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";

export class WebSpeedInfo extends EventDispatcher {
  declare _fps: number;
  declare _delay: number;

  declare static BEST: string;
  declare static BETTER: string;
  declare static WORST: string;

  constructor(param1: number) {
    param1 |= 0;
    super();
    $init(this);
    this._delay = param1;
  }

  get fps(): number {
    return this._fps;
  }

  set fps(param1: number) {
    param1 |= 0;
    if (this._fps == param1) {
      return;
    }
    this._fps = param1;
    this.dispatchEvent(new WebSpeedEvent(WebSpeedEvent.STATE_CHANE));
  }

  get delay(): number {
    return this._delay;
  }

  set delay(param1: number) {
    param1 |= 0;
    if (this._delay == param1) {
      return;
    }
    this._delay = param1;
    this.dispatchEvent(new WebSpeedEvent(WebSpeedEvent.STATE_CHANE));
  }

  get stateId(): number {
    if (this._delay > 600) {
      return 3;
    }
    if (this._delay > 300) {
      return 2;
    }
    return 1;
  }

  get state(): string {
    if (this._delay > 600) {
      return WebSpeedInfo.WORST;
    }
    if (this._delay > 300) {
      return WebSpeedInfo.BETTER;
    }
    return WebSpeedInfo.BEST;
  }

}
$class(WebSpeedInfo, "room.model.WebSpeedInfo", {
  fields(this: WebSpeedInfo) {
    this._fps ??= 0;
    this._delay ??= 0;
  },
  describe: "a:fps:int:readwrite;a:delay:int:readwrite;a:stateId:int:readonly;a:state:String:readonly",
});
$statics(WebSpeedInfo, ["BEST","BETTER","WORST"], () => {
  WebSpeedInfo.BEST = LanguageMgr.GetTranslation("tank.data.WebSpeedInfo.good");
  WebSpeedInfo.BETTER = LanguageMgr.GetTranslation("tank.data.WebSpeedInfo.find");
  WebSpeedInfo.WORST = LanguageMgr.GetTranslation("tank.data.WebSpeedInfo.bad");
});
