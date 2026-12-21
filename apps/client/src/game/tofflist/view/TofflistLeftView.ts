// Gerado de `tofflist/view/TofflistLeftView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { TofflistLeftCurrentCharcter } from "./TofflistLeftCurrentCharcter";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ChatManager } from "../../ddt/manager/ChatManager";
import type { TofflistLeftInfoView } from "./TofflistLeftInfoView";

export class TofflistLeftView extends Sprite {
  declare _chatFrame: Sprite;
  declare _currentPlayer: TofflistLeftCurrentCharcter;
  declare _leftInfo: TofflistLeftInfoView;

  constructor() {
    super();
    $init(this);
    this.init();
  }

  dispose(): void {
    ObjectUtils.disposeAllChildren(this);
    this._currentPlayer = null;
    this._leftInfo = null;
    this._chatFrame = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  updateTime(param1: string): void {
    if (param1) {
      this._leftInfo.updateTimeTxt.text = LanguageMgr.GetTranslation("tank.tofflist.view.lastUpdateTime") + param1;
    }
    else {
      this._leftInfo.updateTimeTxt.text = "";
    }
  }

  init(): void {
    this._leftInfo = ComponentFactory.Instance.creatCustomObject("tofflist.leftInfoView");
    this.addChild(this._leftInfo);
    this._currentPlayer = new TofflistLeftCurrentCharcter();
    this.addChild(this._currentPlayer);
    ChatManager.Instance.state = ChatManager.CHAT_TOFFLIST_VIEW;
    this._chatFrame = ChatManager.Instance.view;
    this.addChild(this._chatFrame);
  }

}
$class(TofflistLeftView, "tofflist.view.TofflistLeftView", {
  implements: [Disposeable],
  fields(this: TofflistLeftView) {
    this._chatFrame ??= null;
    this._currentPlayer ??= null;
    this._leftInfo ??= null;
  },
});
