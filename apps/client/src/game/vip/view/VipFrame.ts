// Gerado de `vip/view/VipFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { SelectedButtonGroup } from "../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { VipFrameHead } from "./VipFrameHead";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { GiveYourselfOpenView } from "./GiveYourselfOpenView";
import { GiveOthersOpenedView } from "./GiveOthersOpenedView";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { Event } from "@ddt/flash/events/Event";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { VipController } from "../VipController";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { SelectedButton } from "../../com/pickgliss/ui/controls/SelectedButton";
import type { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";

export class VipFrame extends Frame {
  declare _selectedButtonGroup: SelectedButtonGroup;
  declare _giveYourselfOpenBtn: SelectedButton;
  declare _giveOthersOpenedBtn: SelectedButton;
  declare _vipSp: Disposeable;
  declare _head: VipFrameHead;

  static readonly SELF_VIEW: number = 0;
  static readonly OTHER_VIEW: number = 1;

  constructor() {
    super();
    this._init();
  }

  _init(): void {
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this.titleText = LanguageMgr.GetTranslation("ddt.vip.vipFrame.title");
    this._giveYourselfOpenBtn = ComponentFactory.Instance.creatComponentByStylename("vip.giveYourselfOpenBtn");
    this._giveOthersOpenedBtn = ComponentFactory.Instance.creatComponentByStylename("vip.giveOthersOpenedBtn");
    this._head = new VipFrameHead();
    this.addToContent(this._head);
    this.addToContent(this._giveYourselfOpenBtn);
    this.addToContent(this._giveOthersOpenedBtn);
    this._selectedButtonGroup = new SelectedButtonGroup(false, 1);
    this._selectedButtonGroup.addSelectItem(this._giveYourselfOpenBtn);
    this._selectedButtonGroup.addSelectItem(this._giveOthersOpenedBtn);
    this._selectedButtonGroup.selectIndex = 0;
    this.updateView(VipFrame.SELF_VIEW);
  }

  updateView(param1: number): void {
    param1 |= 0;
    if (this._vipSp) {
      this._vipSp.dispose();
    }
    this._vipSp = null;
    switch (param1) {
      case VipFrame.SELF_VIEW:
        this._selectedButtonGroup.selectIndex = 0;
        this._vipSp = new GiveYourselfOpenView();
        break;
      case VipFrame.OTHER_VIEW:
        this._selectedButtonGroup.selectIndex = 1;
        this._vipSp = new GiveOthersOpenedView();
    }
    (this._vipSp as typeof this._vipSp & DisplayObject).y = 130;
    this.addToContent((this._vipSp as typeof this._vipSp & DisplayObject));
    (this._vipSp as typeof this._vipSp & DisplayObject).parent.setChildIndex((this._vipSp as typeof this._vipSp & DisplayObject), 0);
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    this._selectedButtonGroup.addEventListener(Event.CHANGE, $m(this, "__selectedButtonGroupChange"));
  }

  __selectedButtonGroupChange(param1: Event): void {
    SoundManager.instance.play("008");
    this.updateView(this._selectedButtonGroup.selectIndex);
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    this._selectedButtonGroup.removeEventListener(Event.CHANGE, $m(this, "__selectedButtonGroupChange"));
  }

  __frameEventHandler(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
        VipController.instance.hide();
    }
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.ALPHA_BLOCKGOUND);
  }

  dispose(): void {
    super.dispose();
    this.removeEvent();
    if (this._selectedButtonGroup) {
      this._selectedButtonGroup.dispose();
    }
    this._selectedButtonGroup = null;
    if (this._giveYourselfOpenBtn) {
      ObjectUtils.disposeObject(this._giveYourselfOpenBtn);
    }
    this._giveYourselfOpenBtn = null;
    if (this._giveOthersOpenedBtn) {
      ObjectUtils.disposeObject(this._giveOthersOpenedBtn);
    }
    this._giveOthersOpenedBtn = null;
    if (this._head) {
      this._head.dispose();
      this._head = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(VipFrame, "vip.view.VipFrame", {
  fields(this: VipFrame) {
    this._selectedButtonGroup ??= null;
    this._giveYourselfOpenBtn ??= null;
    this._giveOthersOpenedBtn ??= null;
    this._vipSp ??= null;
    this._head ??= null;
  },
});
