// Gerado de `ddt/view/roulette/RouletteBoxPanel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../../com/pickgliss/ui/controls/Frame";
import { BoxGoodsTempInfo } from "../../data/box/BoxGoodsTempInfo";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { SharedManager } from "../../manager/SharedManager";
import { SoundManager } from "../../manager/SoundManager";
import { MessageTipManager } from "../../manager/MessageTipManager";
import { LanguageMgr } from "../../manager/LanguageMgr";
import { AlertManager } from "../../../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import type { RouletteView } from "./RouletteView";
import type { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";

export class RouletteBoxPanel extends Frame {
  declare _view: RouletteView;
  declare _templateIDList: any[];
  declare _keyCount: number;
  declare _oldBjYYVolNum: number;
  declare _oldYxYYVolNum: number;

  constructor() {
    super();
    this.initII();
  }

  initII(): void {
    var _loc2_: BoxGoodsTempInfo = null;
    this._templateIDList = new Array();
    var _loc1_: number = 0;
    while (_loc1_ < 18) {
      _loc2_ = new BoxGoodsTempInfo();
      _loc2_.TemplateId = 11013;
      _loc2_.IsBind = true;
      _loc2_.ItemCount = 2;
      _loc2_.ItemValid = 7;
      this._templateIDList.push(_loc2_);
      _loc1_++;
    }
    this._keyCount = 10;
    this.escEnable = true;
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
    this._oldBjYYVolNum = SharedManager.Instance.musicVolumn;
    this._oldYxYYVolNum = SharedManager.Instance.soundVolumn;
    if (SharedManager.Instance.musicVolumn >= 25) {
      SharedManager.Instance.musicVolumn = 25;
    }
    SharedManager.Instance.soundVolumn = 80;
    SharedManager.Instance.changed();
  }

  _response(param1: FrameEvent): void {
    var _loc2_: BaseAlerFrame = null;
    SoundManager.instance.play("008");
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      if (!this._view.isCanClose && this._view.selectNumber < 8) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.rouletteview.quit"));
      }
      else {
        _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.rouletteview.close"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
        _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "_responseII"));
      }
    }
  }

  _responseII(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    param1.currentTarget.removeEventListener(FrameEvent.RESPONSE, $m(this, "_responseII"));
    ObjectUtils.disposeObject(param1.target);
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      this.dispose();
    }
  }

  set templateIDList(param1: any[]) {
    this._templateIDList = param1;
  }

  set keyCount(param1: number) {
    param1 |= 0;
    this._keyCount = param1;
  }

  show(): void {
    this.titleText = LanguageMgr.GetTranslation("tank.view.rouletteView.title");
    this._view = ComponentFactory.Instance.creat("ddt.view.roulette.RouletteView", [this._templateIDList]);
    this._view.keyCount = this._keyCount;
    this.addToContent(this._view);
  }

  dispose(): void {
    SharedManager.Instance.musicVolumn = this._oldBjYYVolNum;
    SharedManager.Instance.soundVolumn = this._oldYxYYVolNum;
    SharedManager.Instance.changed();
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
    super.dispose();
    this._view = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(RouletteBoxPanel, "ddt.view.roulette.RouletteBoxPanel", {
  fields(this: RouletteBoxPanel) {
    this._view ??= null;
    this._templateIDList ??= null;
    this._keyCount ??= 0;
    this._oldBjYYVolNum ??= 0;
    this._oldYxYYVolNum ??= 0;
  },
  describe: "a:templateIDList:Array:writeonly;a:keyCount:int:writeonly",
});
