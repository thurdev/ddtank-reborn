// Gerado de `consortion/view/selfConsortia/ConsortionSkillFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, int } from "@ddt/flash/as3";
import { Frame } from "../../../com/pickgliss/ui/controls/Frame";
import { SelectedButtonGroup } from "../../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { ConsortionSkillItem } from "./ConsortionSkillItem";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Event } from "@ddt/flash/events/Event";
import { ConsortionModelControl } from "../../ConsortionModelControl";
import { ConsortionEvent } from "../../event/ConsortionEvent";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { PlayerPropertyEvent } from "../../../ddt/events/PlayerPropertyEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { ConsortiaInfo } from "../../../ddt/data/ConsortiaInfo";
import { ConsortionModel } from "../../ConsortionModel";
import type { Scale9CornerImage } from "../../../com/pickgliss/ui/image/Scale9CornerImage";
import type { ScaleFrameImage } from "../../../com/pickgliss/ui/image/ScaleFrameImage";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { SelectedButton } from "../../../com/pickgliss/ui/controls/SelectedButton";
import type { VBox } from "../../../com/pickgliss/ui/controls/container/VBox";
import type { ScrollPanel } from "../../../com/pickgliss/ui/controls/ScrollPanel";

export class ConsortionSkillFrame extends Frame {
  declare _bg: Scale9CornerImage;
  declare _richbg: ScaleFrameImage;
  declare _riches: FilterFrameText;
  declare _manager: BaseButton;
  declare _consortionSkill: SelectedButton;
  declare _personalSkill: SelectedButton;
  declare _btnGroup: SelectedButtonGroup;
  declare _contribute: SelectedButton;
  declare _metal: SelectedButton;
  declare _cmGroup: SelectedButtonGroup;
  declare _scrollbg: Scale9CornerImage;
  declare _vbox: VBox;
  declare _panel: ScrollPanel;
  declare _items: ConsortionSkillItem[];
  declare _oldType: number;

  static readonly CONSORTION_SKILL: number = 0;
  static readonly PERSONAL_SKILL_CON: number = 1;
  static readonly PERSONAL_SKILL_METAL: number = 2;

  constructor() {
    super();
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this.escEnable = true;
    this.disposeChildren = true;
    this.titleText = LanguageMgr.GetTranslation("ddt.consortion.skillFrame.title");
    this._bg = ComponentFactory.Instance.creatComponentByStylename("consortion.skillFrame.bg");
    this._scrollbg = ComponentFactory.Instance.creatComponentByStylename("consortion.SkillItemBtn.scallBG");
    this._richbg = ComponentFactory.Instance.creatComponentByStylename("consortion.skillFrame.richesbg");
    this._riches = ComponentFactory.Instance.creatComponentByStylename("consortion.skillFrame.riches");
    this._manager = ComponentFactory.Instance.creatComponentByStylename("consortion.shop.manager");
    PositionUtils.setPos(this._manager, "consortion.killFrame.managePos");
    this._consortionSkill = ComponentFactory.Instance.creatComponentByStylename("consortion.skillFrame.consortionSkill");
    this._personalSkill = ComponentFactory.Instance.creatComponentByStylename("consortion.skillFrame.personalSkill");
    this._contribute = ComponentFactory.Instance.creatComponentByStylename("consortion.skillFrame.contribute");
    this._metal = ComponentFactory.Instance.creatComponentByStylename("consortion.skillFrame.metal");
    this._vbox = ComponentFactory.Instance.creatComponentByStylename("consortion.skillFrame.vbox");
    this._panel = ComponentFactory.Instance.creatComponentByStylename("consortion.skillFrame.panel");
    this.addToContent(this._bg);
    this.addToContent(this._scrollbg);
    this.addToContent(this._richbg);
    this.addToContent(this._riches);
    this.addToContent(this._manager);
    this.addToContent(this._consortionSkill);
    this.addToContent(this._personalSkill);
    this.addToContent(this._contribute);
    this.addToContent(this._metal);
    this.addToContent(this._panel);
    this._panel.setView(this._vbox);
    this._cmGroup = new SelectedButtonGroup();
    this._cmGroup.addSelectItem(this._contribute);
    this._cmGroup.addSelectItem(this._metal);
    this._btnGroup = new SelectedButtonGroup();
    this._btnGroup.addSelectItem(this._consortionSkill);
    this._btnGroup.addSelectItem(this._personalSkill);
    this._btnGroup.selectIndex = 0;
    this.showContent(this._btnGroup.selectIndex + 1);
  }

  cmGroupVisible(param1: boolean): void {
    this._metal.visible = param1;
    this._contribute.visible = param1;
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._manager.addEventListener(MouseEvent.CLICK, $m(this, "__manageHandler"));
    this._btnGroup.addEventListener(Event.CHANGE, $m(this, "__changeHandler"));
    this._cmGroup.addEventListener(Event.CHANGE, $m(this, "__cmChangeHandler"));
    ConsortionModelControl.Instance.addEventListener(ConsortionEvent.SKILL_STATE_CHANGE, $m(this, "__stateChange"));
    PlayerManager.Instance.Self.consortiaInfo.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__richChangeHandler"));
    PlayerManager.Instance.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__selfRichChangeHandler"));
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._manager.removeEventListener(MouseEvent.CLICK, $m(this, "__manageHandler"));
    this._btnGroup.removeEventListener(Event.CHANGE, $m(this, "__changeHandler"));
    this._cmGroup.removeEventListener(Event.CHANGE, $m(this, "__cmChangeHandler"));
    ConsortionModelControl.Instance.removeEventListener(ConsortionEvent.SKILL_STATE_CHANGE, $m(this, "__stateChange"));
    PlayerManager.Instance.Self.consortiaInfo.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__richChangeHandler"));
    PlayerManager.Instance.Self.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__selfRichChangeHandler"));
  }

  __cmChangeHandler(param1: Event): void {
    SoundManager.instance.play("008");
    this.showContent(this._cmGroup.selectIndex + 2);
  }

  __richChangeHandler(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get(ConsortiaInfo.RICHES) && this._btnGroup.selectIndex == 0) {
      this._riches.text = String(PlayerManager.Instance.Self.consortiaInfo.Riches);
    }
  }

  __selfRichChangeHandler(param1: PlayerPropertyEvent): void {
    if ((param1.changedProperties.get("RichesRob") || param1.changedProperties.get("RichesOffer")) && this._btnGroup.selectIndex == 1) {
      this._riches.text = String(PlayerManager.Instance.Self.Riches);
    }
  }

  __stateChange(param1: ConsortionEvent): void {
    this.showContent(this._oldType);
  }

  __responseHandler(param1: FrameEvent): void {
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      SoundManager.instance.play("008");
      this.dispose();
    }
  }

  __manageHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    ConsortionModelControl.Instance.alertManagerFrame();
  }

  __changeHandler(param1: Event): void {
    SoundManager.instance.play("008");
    this.showContent(this._btnGroup.selectIndex + 1);
  }

  showContent(param1: number): void {
    param1 |= 0;
    var _loc2_: number = 0;
    var _loc3_: boolean = false;
    var _loc4_: boolean = false;
    var _loc5_: ConsortionSkillItem = null;
    var _loc6_: number = 0;
    this._oldType = param1;
    this.clearItem();
    if (param1 == 1) {
      this._scrollbg.height = 446;
      this._scrollbg.y = 87;
      this._panel.height = 422;
      this._panel.y = 100;
      this.cmGroupVisible(false);
    }
    else {
      this._scrollbg.height = 420;
      this._scrollbg.y = 109;
      this._panel.height = 392;
      this._panel.y = 125;
      this.cmGroupVisible(true);
      if (param1 == 2) {
        this._cmGroup.selectIndex = 0;
      }
      else {
        this._cmGroup.selectIndex = 1;
      }
    }
    this._richbg.setFrame(param1);
    this._riches.text = param1 == 1 ? String(PlayerManager.Instance.Self.consortiaInfo.Riches) : (param1 == 2 ? String(PlayerManager.Instance.Self.Riches) : String(PlayerManager.Instance.Self.medal));
    if (this._items && this._items.length == 0) {
      _loc2_ = 0;
      while (_loc2_ < ConsortionModel.SKILL_MAX_LEVEL) {
        _loc3_ = _loc2_ + 1 > PlayerManager.Instance.Self.consortiaInfo.BufferLevel ? Boolean(Boolean(false)) : Boolean(Boolean(true));
        _loc4_ = param1 == 3 ? Boolean(Boolean(true)) : Boolean(Boolean(false));
        _loc5_ = new ConsortionSkillItem(_loc2_ + 1, _loc3_, _loc4_);
        _loc6_ = param1 == 3 ? int(int(2)) : int(int(param1));
        _loc5_.data = ConsortionModelControl.Instance.model.getskillInfoWithTypeAndLevel(_loc6_, _loc2_ + 1);
        this._vbox.addChild(_loc5_);
        this._items.push(_loc5_);
        _loc2_++;
      }
      this._panel.invalidateViewport();
    }
  }

  clearItem(): void {
    var _loc1_: number = 0;
    if (this._items) {
      _loc1_ = 0;
      while (_loc1_ < this._items.length) {
        this._items[_loc1_].dispose();
        this._items[_loc1_] = null;
        _loc1_++;
      }
    }
    this._items = [];
  }

  dispose(): void {
    this.removeEvent();
    this.clearItem();
    this._items = null;
    super.dispose();
    this._bg = null;
    this._metal = null;
    this._cmGroup = null;
    this._richbg = null;
    this._riches = null;
    this._manager = null;
    this._consortionSkill = null;
    this._personalSkill = null;
    this._btnGroup = null;
    this._vbox = null;
    this._panel = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ConsortionSkillFrame, "consortion.view.selfConsortia.ConsortionSkillFrame", {
  fields(this: ConsortionSkillFrame) {
    this._bg ??= null;
    this._richbg ??= null;
    this._riches ??= null;
    this._manager ??= null;
    this._consortionSkill ??= null;
    this._personalSkill ??= null;
    this._btnGroup ??= null;
    this._contribute ??= null;
    this._metal ??= null;
    this._cmGroup ??= null;
    this._scrollbg ??= null;
    this._vbox ??= null;
    this._panel ??= null;
    this._items ??= null;
    this._oldType = 0;
  },
});
