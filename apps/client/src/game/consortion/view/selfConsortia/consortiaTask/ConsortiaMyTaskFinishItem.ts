// Gerado de `consortion/view/selfConsortia/consortiaTask/ConsortiaMyTaskFinishItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../../../ddt/manager/SoundManager";
import { PlayerManager } from "../../../../ddt/manager/PlayerManager";
import { ConsortionModelControl } from "../../../ConsortionModelControl";
import { MessageTipManager } from "../../../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../../../ddt/manager/LanguageMgr";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import type { ScaleBitmapImage } from "../../../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { BaseButton } from "../../../../com/pickgliss/ui/controls/BaseButton";
import type { FilterFrameText } from "../../../../com/pickgliss/ui/text/FilterFrameText";
import type { DonateFrame } from "./DonateFrame";

export class ConsortiaMyTaskFinishItem extends Sprite {
  declare _noFinishValue: number;
  declare _bg: ScaleBitmapImage;
  declare _donateBtn: BaseButton;
  declare _finishTxt: FilterFrameText;
  declare _myFinishTxt: FilterFrameText;

  static readonly DONATE_TYPE: number = 5;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvents();
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creatComponentByStylename("consortion.task.bg1");
    this._donateBtn = ComponentFactory.Instance.creatComponentByStylename("consortion.task.donateBtn");
    this._finishTxt = ComponentFactory.Instance.creatComponentByStylename("consortion.task.finishTxt");
    this._myFinishTxt = ComponentFactory.Instance.creatComponentByStylename("consortion.task.finishNumberTxt");
    this.addChild(this._bg);
    this.addChild(this._donateBtn);
    this.addChild(this._finishTxt);
    this.addChild(this._myFinishTxt);
    this._donateBtn.visible = false;
  }

  initEvents(): void {
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__over"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__out"));
    this._donateBtn.addEventListener(MouseEvent.CLICK, $m(this, "__donateClick"));
  }

  removeEvents(): void {
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__over"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__out"));
    this._donateBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__donateClick"));
  }

  __over(param1: MouseEvent): void {
    this._finishTxt.setFrame(2);
    this._myFinishTxt.setFrame(2);
  }

  __out(param1: MouseEvent): void {
    this._finishTxt.setFrame(1);
    this._myFinishTxt.setFrame(1);
  }

  __donateClick(param1: MouseEvent): void {
    var _loc2_: DonateFrame = null;
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.Money > 0) {
      //_loc2_ = ComponentFactory.Instance.creatComponentByStylename("DonateFrame");
      //_loc2_.targetValue = this._noFinishValue;
      //_loc2_.show();
      ConsortionModelControl.Instance.alertTaxFrame();
    }
    else {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.consortiaBattle.buy.noEnoughMoneyTxt"));
    }
  }

  update(param1: number, param2: string, param3: number, param4: number): void {
    param1 |= 0; param3 |= 0; param4 |= 0;
    this._noFinishValue = param4 - param3;
    this._finishTxt.text = param2;
    this._myFinishTxt.text = param3.toString();
    if (param1 == ConsortiaMyTaskFinishItem.DONATE_TYPE) {
      if (param3 < param4) {
        this._donateBtn.visible = true;
        this._finishTxt.x = 45;
      }
      else {
        this._donateBtn.visible = false;
        this._finishTxt.x = 3;
      }
    }
    else {
      this._donateBtn.visible = false;
      this._finishTxt.x = 3;
    }
  }

  get height(): number {
    return this._bg.height;
  }

  dispose(): void {
    this.removeEvents();
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._donateBtn) {
      ObjectUtils.disposeObject(this._donateBtn);
    }
    this._donateBtn = null;
    if (this._finishTxt) {
      ObjectUtils.disposeObject(this._finishTxt);
    }
    this._finishTxt = null;
    if (this._myFinishTxt) {
      ObjectUtils.disposeObject(this._myFinishTxt);
    }
    this._myFinishTxt = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  set height(value: any) { super.height = value; }
}
$class(ConsortiaMyTaskFinishItem, "consortion.view.selfConsortia.consortiaTask.ConsortiaMyTaskFinishItem", {
  implements: [Disposeable],
  fields(this: ConsortiaMyTaskFinishItem) {
    this._noFinishValue ??= 0;
    this._bg ??= null;
    this._donateBtn ??= null;
    this._finishTxt ??= null;
    this._myFinishTxt ??= null;
  },
  describe: "a:height:Number:readonly",
});
