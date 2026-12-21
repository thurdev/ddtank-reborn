// Gerado de `ddt/view/buff/buffButton/BuffButton.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../../com/pickgliss/ui/core/Disposeable";
import { ITipedDisplay } from "../../../../com/pickgliss/ui/core/ITipedDisplay";
import { BuffInfo } from "../../../data/BuffInfo";
import { BuffTipInfo } from "../../tips/BuffTipInfo";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { ShowTipManager } from "../../../../com/pickgliss/ui/ShowTipManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../../manager/SoundManager";
import { PlayerManager } from "../../../manager/PlayerManager";
import { BaglockedManager } from "../../../../baglocked/BaglockedManager";
import { SocketManager } from "../../../manager/SocketManager";
import { ShopManager } from "../../../manager/ShopManager";
import { FrameEvent } from "../../../../com/pickgliss/events/FrameEvent";
import { BaseAlerFrame } from "../../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import { TimeManager } from "../../../manager/TimeManager";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { $late, $cls } from "@ddt/flash/as3";
// referências resolvidas depois que todos os módulos carregam (ciclo de import)
import type * as $lazy_DoubExpBuffButton from "./DoubExpBuffButton";
let DoubExpBuffButton!: typeof $lazy_DoubExpBuffButton.DoubExpBuffButton; type DoubExpBuffButton = $lazy_DoubExpBuffButton.DoubExpBuffButton;
$late(() => { DoubExpBuffButton = $cls("ddt.view.buff.buffButton.DoubExpBuffButton"); });
import type * as $lazy_DoubGesteBuffButton from "./DoubGesteBuffButton";
let DoubGesteBuffButton!: typeof $lazy_DoubGesteBuffButton.DoubGesteBuffButton; type DoubGesteBuffButton = $lazy_DoubGesteBuffButton.DoubGesteBuffButton;
$late(() => { DoubGesteBuffButton = $cls("ddt.view.buff.buffButton.DoubGesteBuffButton"); });
import type * as $lazy_PreventKickBuffButton from "./PreventKickBuffButton";
let PreventKickBuffButton!: typeof $lazy_PreventKickBuffButton.PreventKickBuffButton; type PreventKickBuffButton = $lazy_PreventKickBuffButton.PreventKickBuffButton;
$late(() => { PreventKickBuffButton = $cls("ddt.view.buff.buffButton.PreventKickBuffButton"); });
import type * as $lazy_PayBuffButton from "./PayBuffButton";
let PayBuffButton!: typeof $lazy_PayBuffButton.PayBuffButton; type PayBuffButton = $lazy_PayBuffButton.PayBuffButton;
$late(() => { PayBuffButton = $cls("ddt.view.buff.buffButton.PayBuffButton"); });

export class BuffButton extends Sprite {
  declare _info: BuffInfo;
  declare _canClick: boolean;
  declare _tipStyle: string;
  declare _tipData: BuffTipInfo;
  declare _tipDirctions: string;
  declare _tipGapV: number;
  declare _tipGapH: number;

  static Setting: boolean = false;

  constructor(param1: string) {
    super();
    $init(this);
    this.addChild(ComponentFactory.Instance.creatBitmap(param1));
    this._canClick = true;
    this.buttonMode = this._canClick;
    this._tipStyle = "core.buffTip";
    this._tipGapV = 2;
    this._tipGapH = 2;
    this._tipDirctions = "7,6,5,1,6,4";
    ShowTipManager.Instance.addTip(this);
    this.initEvents();
  }

  static createBuffButton(param1: number, param2: string = ""): BuffButton {
    param1 |= 0;
    var _loc3_: BuffButton = null;
    var _loc4_: BuffButton = null;
    var _loc5_: BuffButton = null;
    switch (param1) {
      case 1:
        return new DoubExpBuffButton();
      case 2:
        return new DoubGesteBuffButton();
      case 3:
        return new PreventKickBuffButton();
      case 4:
        return new PayBuffButton(param2);
      default:
        return null;
    }
  }

  initEvents(): void {
    this.addEventListener(MouseEvent.CLICK, $m(this, "__onclick"));
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__onMouseOver"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__onMouseOut"));
  }

  __onclick(param1: MouseEvent): void {
    if (!this.CanClick) {
      return;
    }
    SoundManager.instance.play("008");
  }

  __onMouseOver(param1: MouseEvent): void {
    if (this._info && this._info.IsExist) {
      this.filters = ComponentFactory.Instance.creatFilters("lightFilter");
    }
  }

  __onMouseOut(param1: MouseEvent): void {
    if (this._info && this._info.IsExist) {
      this.filters = null;
    }
  }

  checkBagLocked(): boolean {
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return false;
    }
    return true;
  }

  buyBuff(): void {
    SocketManager.Instance.out.sendUseCard(-1, -1, [ShopManager.Instance.getMoneyShopItemByTemplateID(this._info.buffItemInfo.TemplateID).GoodsID], 1);
  }

  createTipRender(): Sprite {
    return new Sprite();
  }

  setSize(param1: number, param2: number): void {
    param1 = +param1; param2 = +param2;
    param1 = param1;
    param2 = param2;
  }

  updateView(): void {
    if (this._info != null && this._info.IsExist) {
      this.filters = null;
    }
    else {
      this.filters = ComponentFactory.Instance.creatFilters("grayFilter");
    }
  }

  set CanClick(param1: boolean) {
    this._canClick = param1;
    this.buttonMode = this._canClick;
  }

  get CanClick(): boolean {
    return this._canClick;
  }

  set info(param1: BuffInfo) {
    this._info = param1;
    if (this._info.Type != BuffInfo.GROW_HELP && this._info.Type != BuffInfo.LABYRINTH_BUFF) {
      this.updateView();
    }
  }

  get info(): BuffInfo {
    return this._info;
  }

  __onBuyResponse(param1: FrameEvent): void {
    BuffButton.Setting = false;
    SoundManager.instance.play("008");
    ($as(param1.target, BaseAlerFrame)).removeEventListener(FrameEvent.RESPONSE, $m(this, "__onBuyResponse"));
    ($as(param1.target, BaseAlerFrame)).dispose();
    if (param1.responseCode == FrameEvent.ENTER_CLICK || param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      this.buyBuff();
    }
  }

  dispose(): void {
    ObjectUtils.disposeAllChildren(this);
    this._info = null;
    ShowTipManager.Instance.removeTip(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get tipStyle(): string {
    return this._tipStyle;
  }

  set tipStyle(param1: string) {
    this._tipStyle = param1;
  }

  get tipData(): any {
    this._tipData = new BuffTipInfo();
    if (this._info) {
      this._tipData.isActive = this._info.IsExist;
      this._tipData.describe = this._info.description;
      this._tipData.name = this._info.buffName;
      this._tipData.isFree = false;
      this._tipData.day = this._info.getLeftTimeByUnit(TimeManager.DAY_TICKS);
      this._tipData.hour = this._info.getLeftTimeByUnit(TimeManager.HOUR_TICKS);
      this._tipData.min = this._info.getLeftTimeByUnit(TimeManager.Minute_TICKS);
    }
    return this._tipData;
  }

  set tipData(param1: any) {
    this._tipData = $as(param1, BuffTipInfo);
  }

  get tipDirctions(): string {
    return this._tipDirctions;
  }

  set tipDirctions(param1: string) {
    this._tipDirctions = param1;
  }

  get tipGapV(): number {
    return this._tipGapV;
  }

  set tipGapV(param1: number) {
    param1 |= 0;
    this._tipGapV = param1;
  }

  get tipGapH(): number {
    return this._tipGapH;
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  set tipGapH(param1: number) {
    param1 |= 0;
    this._tipGapH = param1;
  }

}
$class(BuffButton, "ddt.view.buff.buffButton.BuffButton", {
  implements: [Disposeable, ITipedDisplay],
  fields(this: BuffButton) {
    this._info ??= null;
    this._canClick ??= false;
    this._tipStyle ??= null;
    this._tipData ??= null;
    this._tipDirctions ??= null;
    this._tipGapV ??= 0;
    this._tipGapH ??= 0;
  },
  describe: "a:CanClick:Boolean:readwrite;a:info:ddt.data::BuffInfo:readwrite;a:tipStyle:String:readwrite;a:tipData:Object:readwrite;a:tipDirctions:String:readwrite;a:tipGapV:int:readwrite;a:tipGapH:int:readwrite",
});
