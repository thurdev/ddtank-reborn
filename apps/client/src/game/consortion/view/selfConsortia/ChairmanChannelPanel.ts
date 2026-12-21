// Gerado de `consortion/view/selfConsortia/ChairmanChannelPanel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { ConsortionModelControl } from "../../ConsortionModelControl";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { ScaleBitmapImage } from "../../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { ConsortionUpGradeFrame } from "./ConsortionUpGradeFrame";
import type { ConsortionTrasferFrame } from "./ConsortionTrasferFrame";
import type { ConsortionJobManageFrame } from "./ConsortionJobManageFrame";
import type { ConsortionDeclareFrame } from "./ConsortionDeclareFrame";
import type { ConsortionMailFrame } from "./ConsortionMailFrame";

export class ChairmanChannelPanel extends Sprite {
  declare _bg: ScaleBitmapImage;
  declare _declaration: BaseButton;
  declare _jobManage: BaseButton;
  declare _transfer: BaseButton;
  declare _upGrade: BaseButton;
  declare _mail: BaseButton;
  declare _task: BaseButton;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creatComponentByStylename("consortion.chairmanChannel.bg");
    this._declaration = ComponentFactory.Instance.creatComponentByStylename("consortion.chairmanChannel.declaration");
    this._jobManage = ComponentFactory.Instance.creatComponentByStylename("consortion.chairmanChannel.jobManage");
    this._transfer = ComponentFactory.Instance.creatComponentByStylename("consortion.chairmanChannel.transfer");
    this._upGrade = ComponentFactory.Instance.creatComponentByStylename("consortion.chairmanChannel.upGrade");
    this._mail = ComponentFactory.Instance.creatComponentByStylename("consortion.chairmanChannel.mail");
    this._task = ComponentFactory.Instance.creatComponentByStylename("consortion.chairmanChannel.task");
    this.addChild(this._bg);
    this.addChild(this._declaration);
    this.addChild(this._jobManage);
    this.addChild(this._transfer);
    this.addChild(this._upGrade);
    this.addChild(this._mail);
    this.addChild(this._task);
  }

  initEvent(): void {
    this._upGrade.addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._transfer.addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._jobManage.addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._declaration.addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._mail.addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._task.addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
  }

  removeEvent(): void {
    this._upGrade.removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._transfer.removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._jobManage.removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._declaration.removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._mail.removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._task.removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
  }

  __clickHandler(param1: MouseEvent): void {
    var _loc2_: ConsortionUpGradeFrame = null;
    var _loc3_: ConsortionTrasferFrame = null;
    var _loc4_: ConsortionJobManageFrame = null;
    var _loc5_: ConsortionDeclareFrame = null;
    var _loc6_: ConsortionMailFrame = null;
    SoundManager.instance.play("008");
    switch (param1.currentTarget) {
      case this._upGrade:
        _loc2_ = ComponentFactory.Instance.creatComponentByStylename("consortionUpGradeFrame");
        LayerManager.Instance.addToLayer(_loc2_, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
        break;
      case this._transfer:
        _loc3_ = ComponentFactory.Instance.creatComponentByStylename("consortionTrasferFrame");
        LayerManager.Instance.addToLayer(_loc3_, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
        break;
      case this._jobManage:
        _loc4_ = ComponentFactory.Instance.creatComponentByStylename("consortionJobManageFrame");
        LayerManager.Instance.addToLayer(_loc4_, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
        ConsortionModelControl.Instance.loadDutyList($m(ConsortionModelControl.Instance, "dutyListComplete"), PlayerManager.Instance.Self.ConsortiaID);
        break;
      case this._declaration:
        _loc5_ = ComponentFactory.Instance.creatComponentByStylename("consortionDeclareFrame");
        LayerManager.Instance.addToLayer(_loc5_, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
        break;
      case this._mail:
        _loc6_ = ComponentFactory.Instance.creatComponentByStylename("consortionMailFrame");
        LayerManager.Instance.addToLayer(_loc6_, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
        break;
      case this._task:
        ConsortionModelControl.Instance.TaskModel.showReleaseFrame();
    }
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeAllChildren(this);
    this._bg = null;
    this._declaration = null;
    this._jobManage = null;
    this._transfer = null;
    this._upGrade = null;
    this._mail = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ChairmanChannelPanel, "consortion.view.selfConsortia.ChairmanChannelPanel", {
  implements: [Disposeable],
  fields(this: ChairmanChannelPanel) {
    this._bg ??= null;
    this._declaration ??= null;
    this._jobManage ??= null;
    this._transfer ??= null;
    this._upGrade ??= null;
    this._mail ??= null;
    this._task ??= null;
  },
});
