// Gerado de `effortView/rightView/EffortPullComboBox.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, $pre } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ListItemEvent } from "../../com/pickgliss/events/ListItemEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import type { ComboBox } from "../../com/pickgliss/ui/controls/ComboBox";
import type { EffortController } from "../EffortController";
import type { VectorListModel } from "../../com/pickgliss/ui/controls/list/VectorListModel";

export class EffortPullComboBox extends Sprite {
  declare FULL: string;
  declare ACQUIRE: string;
  declare INCOMPLETE: string;
  declare _comboBox: ComboBox;
  declare _controller: EffortController;

  constructor(param1: EffortController) {
    var $pre__controller: EffortController = null;
    $pre__controller = param1;
    super(...$pre(new.target, { "_controller": $pre__controller }, []) as []);
    $init(this);
    this.init();
  }

  init(): void {
    this._comboBox = ComponentFactory.Instance.creatComponentByStylename("effortView.EffortPullDodnMenu.PullDodnMenu");
    this._comboBox.beginChanges();
    this._comboBox.selctedPropName = "text";
    var _loc1_: VectorListModel = this._comboBox.listPanel.vectorListModel;
    _loc1_.append(this.FULL);
    _loc1_.append(this.ACQUIRE);
    _loc1_.append(this.INCOMPLETE);
    this._comboBox.listPanel.list.updateListView();
    this._comboBox.listPanel.list.addEventListener(ListItemEvent.LIST_ITEM_CLICK, $m(this, "__itemClick"));
    this._comboBox.button.addEventListener(MouseEvent.CLICK, $m(this, "__buttonClick"));
    this._comboBox.commitChanges();
    this.addChild(this._comboBox);
    this._comboBox.textField.text = this.FULL;
  }

  __buttonClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
  }

  __itemClick(param1: ListItemEvent): void {
    SoundManager.instance.play("008");
    switch (param1.index) {
      case 0:
        this._controller.currentViewType = 0;
        break;
      case 1:
        this._controller.currentViewType = 1;
        break;
      case 2:
        this._controller.currentViewType = 2;
    }
  }

  dispose(): void {
    if (this._comboBox && this._comboBox.button && this._comboBox.listPanel && this._comboBox.listPanel.list) {
      this._comboBox.button.removeEventListener(MouseEvent.CLICK, $m(this, "__buttonClick"));
      this._comboBox.listPanel.list.removeEventListener(ListItemEvent.LIST_ITEM_CLICK, $m(this, "__itemClick"));
    }
    this._comboBox.dispose();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(EffortPullComboBox, "effortView.rightView.EffortPullComboBox", {
  implements: [Disposeable],
  fields(this: EffortPullComboBox) {
    this.FULL = LanguageMgr.GetTranslation("tank.view.effort.EffortPullDodnMenu.FULL");
    this.ACQUIRE = LanguageMgr.GetTranslation("tank.view.effort.EffortPullDodnMenu.ACQUIRE");
    this.INCOMPLETE = LanguageMgr.GetTranslation("tank.view.effort.EffortPullDodnMenu.INCOMPLETE");
    this._comboBox ??= null;
    this._controller ??= null;
  },
});
