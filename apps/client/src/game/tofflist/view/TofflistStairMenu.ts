// Gerado de `tofflist/view/TofflistStairMenu.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { SelectedButtonGroup } from "../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { Event } from "@ddt/flash/events/Event";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { TofflistModel } from "../TofflistModel";
import { TofflistEvent } from "../TofflistEvent";
import type { SelectedCheckButton } from "../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { SelectedButton } from "../../com/pickgliss/ui/controls/SelectedButton";

export class TofflistStairMenu extends Sprite {
  declare _selectedBtnGroupI: SelectedButtonGroup;
  declare _crossServerBtn: SelectedCheckButton;
  declare _theServerBtn: SelectedCheckButton;
  declare _selectedBtnGroupII: SelectedButtonGroup;
  declare _consortiaBtn: SelectedButton;
  declare _personalBtn: SelectedButton;
  declare _resourceArr: any[];
  declare _selectedButtonGroup: SelectedButtonGroup;
  declare _styleLinkArr: any[];

  static readonly CONSORTIA: string = "consortia";
  static readonly CROSS_SERVER_CONSORTIA: string = "crossServerConsortia";
  static readonly CROSS_SERVER_PERSONAL: string = "crossServerPersonal";
  static readonly PERSONAL: string = "personal";

  constructor() {
    super();
    $init(this);
    this.initView();
    this.addEvent();
  }

  initView(): void {
    this._selectedBtnGroupI = new SelectedButtonGroup(false, 1);
    this._theServerBtn = ComponentFactory.Instance.creatComponentByStylename("tofflist.theServerBtn");
    this._selectedBtnGroupI.addSelectItem(this._theServerBtn);
    this.addChild(this._theServerBtn);
    this._crossServerBtn = ComponentFactory.Instance.creatComponentByStylename("tofflist.crossServerBtn");
    this._selectedBtnGroupI.addSelectItem(this._crossServerBtn);
    this.addChild(this._crossServerBtn);
    this._selectedBtnGroupI.selectIndex = 0;
    this._selectedBtnGroupII = new SelectedButtonGroup(false, 1);
    this._personalBtn = ComponentFactory.Instance.creatComponentByStylename("tofflist.personalBtn");
    this._selectedBtnGroupII.addSelectItem(this._personalBtn);
    this.addChild(this._personalBtn);
    this._consortiaBtn = ComponentFactory.Instance.creatComponentByStylename("tofflist.consortiaBtn");
    this._selectedBtnGroupII.addSelectItem(this._consortiaBtn);
    this.addChild(this._consortiaBtn);
    this._selectedBtnGroupII.selectIndex = 0;
  }

  addEvent(): void {
    this._selectedBtnGroupI.addEventListener(Event.CHANGE, $m(this, "__typeChange"));
    this._selectedBtnGroupII.addEventListener(Event.CHANGE, $m(this, "__typeChange"));
  }

  __typeChange(param1: Event): void {
    SoundManager.instance.play("008");
    if (this._selectedBtnGroupI.selectIndex == 0 && this._selectedBtnGroupII.selectIndex == 0) {
      this.type = TofflistStairMenu.PERSONAL;
    }
    else if (this._selectedBtnGroupI.selectIndex == 1 && this._selectedBtnGroupII.selectIndex == 0) {
      this.type = TofflistStairMenu.CROSS_SERVER_PERSONAL;
    }
    else if (this._selectedBtnGroupI.selectIndex == 0 && this._selectedBtnGroupII.selectIndex == 1) {
      this.type = TofflistStairMenu.CONSORTIA;
    }
    else if (this._selectedBtnGroupI.selectIndex == 1 && this._selectedBtnGroupII.selectIndex == 1) {
      this.type = TofflistStairMenu.CROSS_SERVER_CONSORTIA;
    }
  }

  removeEvent(): void {
    this._selectedBtnGroupI.removeEventListener(Event.CHANGE, $m(this, "__typeChange"));
    this._selectedBtnGroupII.removeEventListener(Event.CHANGE, $m(this, "__typeChange"));
  }

  dispose(): void {
    this.removeEvent();
    if (this._selectedBtnGroupI) {
      this._selectedBtnGroupI.dispose();
    }
    this._selectedBtnGroupI = null;
    if (this._selectedBtnGroupII) {
      this._selectedBtnGroupII.dispose();
    }
    this._selectedBtnGroupII = null;
    if (this._theServerBtn) {
      this._theServerBtn.dispose();
    }
    this._theServerBtn = null;
    if (this._crossServerBtn) {
      this._crossServerBtn.dispose();
    }
    this._crossServerBtn = null;
    if (this._personalBtn) {
      this._personalBtn.dispose();
    }
    this._personalBtn = null;
    if (this._consortiaBtn) {
      this._consortiaBtn.dispose();
    }
    this._consortiaBtn = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get type(): string {
    return TofflistModel.firstMenuType;
  }

  set type(param1: string) {
    TofflistModel.firstMenuType = param1;
    this.dispatchEvent(new TofflistEvent(TofflistEvent.TOFFLIST_TOOL_BAR_SELECT, this.type));
  }

}
$class(TofflistStairMenu, "tofflist.view.TofflistStairMenu", {
  implements: [Disposeable],
  fields(this: TofflistStairMenu) {
    this._selectedBtnGroupI ??= null;
    this._crossServerBtn ??= null;
    this._theServerBtn ??= null;
    this._selectedBtnGroupII ??= null;
    this._consortiaBtn ??= null;
    this._personalBtn ??= null;
    this._resourceArr ??= null;
    this._selectedButtonGroup ??= null;
    this._styleLinkArr ??= null;
  },
  describe: "a:type:String:readwrite",
});
