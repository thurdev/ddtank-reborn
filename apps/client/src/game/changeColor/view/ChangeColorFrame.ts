// Gerado de `changeColor/view/ChangeColorFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { ChangeColorLeftView } from "./ChangeColorLeftView";
import { ChangeColorRightView } from "./ChangeColorRightView";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { ChangeColorCellEvent } from "../ChangeColorCellEvent";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import type { ChangeColorController } from "../ChangeColorController";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";

export class ChangeColorFrame extends Frame {
  declare _changeColorController: ChangeColorController;
  declare _changeColorLeftView: ChangeColorLeftView;
  declare _changeColorRightView: ChangeColorRightView;

  constructor() {
    super();
  }

  set changeColorController(param1: ChangeColorController) {
    this._changeColorController = param1;
  }

  dispose(): void {
    this.remvoeEvent();
    ObjectUtils.disposeAllChildren(this);
    this._changeColorLeftView = null;
    this._changeColorRightView = null;
    this._changeColorController.changeColorModel.clear();
    super.dispose();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    this._changeColorLeftView.model = this._changeColorController.changeColorModel;
    this._changeColorRightView.model = this._changeColorController.changeColorModel;
  }

  init(): void {
    var _loc1_: Rectangle = null;
    super.init();
    this._changeColorLeftView = new ChangeColorLeftView();
    this.addToContent(this._changeColorLeftView);
    this._changeColorRightView = new ChangeColorRightView();
    _loc1_ = ComponentFactory.Instance.creatCustomObject("changeColor.rightViewRec");
    ObjectUtils.copyPropertyByRectangle(this._changeColorRightView, _loc1_);
    this.addToContent(this._changeColorRightView);
    this.addEvent();
  }

  addEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    this._changeColorRightView.addEventListener(ChangeColorCellEvent.CLICK, $m(this, "__cellClickHandler"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.USE_COLOR_CARD, $m(this, "__useCardHandler"));
  }

  remvoeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
  }

  __frameEventHandler(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
        SoundManager.instance.play("008");
        this._changeColorController.close();
    }
  }

  __cellClickHandler(param1: ChangeColorCellEvent): void {
    if (param1.data.itemInfo && param1.data.itemInfo.NeedSex != (this._changeColorController.changeColorModel.self.Sex == true ? 1 : 2)) {
      SoundManager.instance.play("008");
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.changeColor.sexAlert"));
    }
    else if (param1.data != null) {
      this._changeColorLeftView.setCurrentItem(param1.data);
    }
  }

  __useCardHandler(param1: CrazyTankSocketEvent): void {
    var _loc2_: boolean = param1.pkg.readBoolean();
    if (_loc2_) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.im.IMController.success"));
    }
    else {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.changeColor.failed"));
    }
  }

}
$class(ChangeColorFrame, "changeColor.view.ChangeColorFrame", {
  fields(this: ChangeColorFrame) {
    this._changeColorController ??= null;
    this._changeColorLeftView ??= null;
    this._changeColorRightView ??= null;
  },
  describe: "a:changeColorController:changeColor::ChangeColorController:writeonly",
});
