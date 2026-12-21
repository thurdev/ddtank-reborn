// Gerado de `ddt/view/academyCommon/academyIcon/AcademyIcon.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../../com/pickgliss/ui/core/Disposeable";
import { ITipedDisplay } from "../../../../com/pickgliss/ui/core/ITipedDisplay";
import { ColorMatrixFilter } from "@ddt/flash/filters/ColorMatrixFilter";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { ShowTipManager } from "../../../../com/pickgliss/ui/ShowTipManager";
import { AcademyManager } from "../../../manager/AcademyManager";
import { PlayerManager } from "../../../manager/PlayerManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { PlayerInfo } from "../../../data/player/PlayerInfo";
import { SoundManager } from "../../../manager/SoundManager";
import { AcademyFrameManager } from "../../../manager/AcademyFrameManager";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import type { ScaleFrameImage } from "../../../../com/pickgliss/ui/image/ScaleFrameImage";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class AcademyIcon extends Sprite {
  declare _icon: ScaleFrameImage;
  declare _tipStyle: string;
  declare _tipDirctions: string;
  declare _tipData: any;
  declare _tipGapH: number;
  declare _tipGapV: number;
  declare _myColorMatrix_filter: ColorMatrixFilter;

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    this._icon = ComponentFactory.Instance.creatComponentByStylename("academyCommon.academyIcon.academyIconBG");
    this._icon.setFrame(1);
    this.addChild(this._icon);
    ShowTipManager.Instance.addTip(this);
    this._myColorMatrix_filter = new ColorMatrixFilter([0.3, 0.59, 0.11, 0, 0, 0.3, 0.59, 0.11, 0, 0, 0.3, 0.59, 0.11, 0, 0, 0, 0, 0, 1, 0]);
  }

  updateIcon(): void {
    if (this._tipData.apprenticeshipState == AcademyManager.NONE_STATE) {
      this.filters = [this._myColorMatrix_filter];
    }
    else {
      this.filters = null;
    }
    if (this._tipData.Grade >= AcademyManager.ACADEMY_LEVEL_MIN) {
      this._icon.setFrame(2);
    }
    else {
      this._icon.setFrame(1);
    }
    if (this._tipData.ID == PlayerManager.Instance.Self.ID) {
      this.buttonMode = true;
      this.addEventListener(MouseEvent.CLICK, $m(this, "__onClick"));
    }
    else {
      this.buttonMode = false;
      this.removeEventListener(MouseEvent.CLICK, $m(this, "__onClick"));
    }
    if (this._tipData.apprenticeshipState == AcademyManager.NONE_STATE && (this._tipData.Grade < AcademyManager.TARGET_PLAYER_MIN_LEVEL || AcademyManager.Instance.isOpenSpace($as(this._tipData, PlayerInfo)))) {
      this._icon.visible = false;
    }
    else {
      this._icon.visible = true;
    }
    if (AcademyManager.Instance.isFighting()) {
      this.buttonMode = false;
    }
    else {
      this.buttonMode = true;
    }
  }

  __onClick(param1: MouseEvent): void {
    if (AcademyManager.Instance.isFighting()) {
      return;
    }
    SoundManager.instance.play("008");
    if (this._tipData.apprenticeshipState == AcademyManager.NONE_STATE) {
      AcademyFrameManager.Instance.showAcademyPreviewFrame();
    }
    else {
      AcademyManager.Instance.myAcademy();
    }
  }

  dispose(): void {
    ShowTipManager.Instance.removeTip(this);
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__onClick"));
    if (this._icon) {
      ObjectUtils.disposeObject(this._icon);
      this._icon = null;
    }
    this._myColorMatrix_filter = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get tipData(): any {
    return this._tipData;
  }

  set tipData(param1: any) {
    this._tipData = param1;
    this.updateIcon();
  }

  get tipDirctions(): string {
    return this._tipDirctions;
  }

  set tipDirctions(param1: string) {
    this._tipDirctions = param1;
  }

  get tipGapH(): number {
    return this._tipGapH;
  }

  set tipGapH(param1: number) {
    param1 |= 0;
    this._tipGapH = param1;
  }

  get tipGapV(): number {
    return this._tipGapV;
  }

  set tipGapV(param1: number) {
    param1 |= 0;
    this._tipGapV = param1;
  }

  get tipStyle(): string {
    return this._tipStyle;
  }

  set tipStyle(param1: string) {
    this._tipStyle = param1;
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

}
$class(AcademyIcon, "ddt.view.academyCommon.academyIcon.AcademyIcon", {
  implements: [Disposeable, ITipedDisplay],
  fields(this: AcademyIcon) {
    this._icon ??= null;
    this._tipStyle ??= null;
    this._tipDirctions ??= null;
    this._tipData ??= null;
    this._tipGapH ??= 0;
    this._tipGapV ??= 0;
    this._myColorMatrix_filter ??= null;
  },
  describe: "a:tipData:Object:readwrite;a:tipDirctions:String:readwrite;a:tipGapH:int:readwrite;a:tipGapV:int:readwrite;a:tipStyle:String:readwrite",
});
