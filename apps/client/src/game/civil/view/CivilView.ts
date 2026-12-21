// Gerado de `civil/view/CivilView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { CivilLeftView } from "./CivilLeftView";
import { CivilRightView } from "./CivilRightView";
import { ChatManager } from "../../ddt/manager/ChatManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { CivilController } from "../CivilController";
import type { CivilModel } from "../CivilModel";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class CivilView extends Sprite {
  declare _civilLeftView: CivilLeftView;
  declare _civilRightView: CivilRightView;
  declare _controller: CivilController;
  declare _model: CivilModel;
  declare _chatFrame: Sprite;
  declare _title: Bitmap;

  constructor(param1: CivilController, param2: CivilModel) {
    super();
    $init(this);
    this._controller = param1;
    this._model = param2;
    this.init();
  }

  init(): void {
    this._civilLeftView = new CivilLeftView(this._controller, this._model);
    this._civilRightView = new CivilRightView(this._controller, this._model);
    ChatManager.Instance.state = ChatManager.CHAT_CIVIL_VIEW;
    this._chatFrame = ChatManager.Instance.view;
    this.addChild(this._civilLeftView);
    this.addChild(this._civilRightView);
    this.addChild(this._chatFrame);
    this._title = ComponentFactory.Instance.creatBitmap("asset.civil.titleAseet");
    this.addChild(this._title);
  }

  dispose(): void {
    if (this._civilLeftView) {
      ObjectUtils.disposeObject(this._civilLeftView);
      this._civilLeftView = null;
    }
    if (this._civilRightView) {
      ObjectUtils.disposeObject(this._civilRightView);
      this._civilRightView = null;
    }
    if (this._title) {
      ObjectUtils.disposeObject(this._title);
      this._title = null;
    }
    this._chatFrame = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(CivilView, "civil.view.CivilView", {
  implements: [Disposeable],
  fields(this: CivilView) {
    this._civilLeftView ??= null;
    this._civilRightView ??= null;
    this._controller ??= null;
    this._model ??= null;
    this._chatFrame ??= null;
    this._title ??= null;
  },
});
