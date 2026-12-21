// Gerado de `cardSystem/elements/CardBagCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { CardCell } from "./CardCell";
import { TimelineMax } from "../../com/greensock/TimelineMax";
import { TweenLite } from "../../com/greensock/TweenLite";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { TweenEvent } from "../../com/greensock/events/TweenEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { CardControl } from "../CardControl";
import { EquipType } from "../../ddt/data/EquipType";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { CardInfo } from "../data/CardInfo";
import type { Sprite } from "@ddt/flash/display/Sprite";

export class CardBagCell extends CardCell {
  declare _upGradeBtn: BaseButton;
  declare _resetGradeBtn: BaseButton;
  declare _buttonAndNumBG: Bitmap;
  declare _count: FilterFrameText;
  declare _timeLine: TimelineMax;
  declare _isMouseOver: boolean;
  declare _tween0: TweenLite;
  declare _tween1: TweenLite;
  declare _tween2: TweenLite;
  declare _tween3: TweenLite;
  declare _mainCardLight: Bitmap;

  constructor(param1: DisplayObject, param2: number = -1, param3: CardInfo = null) {
    param2 |= 0;
    super(param1, param2, param3);
  }

  createChildren(): void {
    super.createChildren();
    this._buttonAndNumBG = ComponentFactory.Instance.creatBitmap("asset.cardBag.cell.buttonbg");
    this._count = ComponentFactory.Instance.creatComponentByStylename("CardBagCell.count");
    this._mainCardLight = ComponentFactory.Instance.creatBitmap("asset.cardBag.mainCardLight");
    this.addChild(this._buttonAndNumBG);
    this.addChild(this._count);
    this.addChild(this._mainCardLight);
    this._mainCardLight.visible = false;
    this._count.alpha = 0;
    this._buttonAndNumBG.alpha = 0;
    this._timeLine = new TimelineMax();
    this._timeLine.addEventListener(TweenEvent.COMPLETE, $m(this, "__timelineComplete"));
    this._tween0 = new TweenLite(this._starContainer, 0.05, { "autoAlpha": 0, "y": "5" });
    this._timeLine.append(this._tween0);
    this._tween1 = new TweenLite(this._buttonAndNumBG, 0.1, { "autoAlpha": 1, "y": "-5" });
    this._timeLine.append(this._tween1);
    this._timeLine.stop();
  }

  onMouseOver(param1: MouseEvent): void {
    super.onMouseOver(param1);
    if (this.cardInfo && this.cardInfo.isFirstGet) {
      this.stopShine();
      if (PlayerManager.Instance.Self.cardBagDic.get(this.cardInfo.Place)) {
        PlayerManager.Instance.Self.cardBagDic.get(this.cardInfo.Place).isFirstGet = false;
      }
    }
    if (this.cardInfo == null) {
      return;
    }
    this._isMouseOver = true;
    this._timeLine.play();
  }

  onMouseOut(param1: MouseEvent): void {
    super.onMouseOut(param1);
    if (this.cardInfo == null) {
      return;
    }
    this._isMouseOver = false;
    this.__timelineComplete();
  }

  __timelineComplete(param1: TweenEvent = null): void {
    if (this._timeLine.currentTime < this._timeLine.totalDuration) {
      return;
    }
    if (this._isMouseOver || this.locked) {
      return;
    }
    this._timeLine.reverse();
  }

  __upGrade(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    param1.stopImmediatePropagation();
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    CardControl.Instance.showUpGradeFrame(this.cardInfo);
  }

  __propReset(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    param1.stopImmediatePropagation();
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    CardControl.Instance.showPropResetFrame(this.cardInfo);
  }

  set cardInfo(param1: CardInfo) {
    super.cardInfo = param1;
    this.setStar();
    if (this.cardInfo) {
      if (this.cardInfo.isFirstGet && this.canShine) {
        this.shine();
      }
      else {
        this.stopShine();
      }
      this._count.text = String(this.cardInfo.Count);
      if (this._tween2) {
        this._tween2.kill();
        this._timeLine.remove(this._tween2);
      }
      if (this.cardInfo.Count == 0) {
        this._count.visible = false;
      }
      else {
        this._count.visible = true;
        this._count.alpha = 0;
        this._tween2 = new TweenLite(this._count, 0.05, { "autoAlpha": 1 });
        this._timeLine.append(this._tween2, -0.1);
      }
      if (this._tween3) {
        this._tween3.kill();
        this._timeLine.remove(this._tween3);
      }
      if (this.cardInfo.Level >= EquipType.CardMaxLv) {
        if (this._resetGradeBtn == null) {
          this._resetGradeBtn = ComponentFactory.Instance.creatComponentByStylename("CardBagCell.propReset");
          this.addChild(this._resetGradeBtn);
          this._resetGradeBtn.alpha = 0;
          this._resetGradeBtn.addEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__propReset"));
        }
        this._resetGradeBtn.visible = true;
        this._resetGradeBtn.alpha = 0;
        if (this._upGradeBtn) {
          this._upGradeBtn.visible = false;
        }
        this._tween3 = new TweenLite(this._resetGradeBtn, 0.05, { "alpha": 1 });
        this._timeLine.append(this._tween3, -0.15);
      }
      else {
        if (this._upGradeBtn == null) {
          this._upGradeBtn = ComponentFactory.Instance.creatComponentByStylename("CardBagCell.upGradeBtn");
          this.addChild(this._upGradeBtn);
          this._upGradeBtn.alpha = 0;
          this._upGradeBtn.addEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__upGrade"));
        }
        this._upGradeBtn.visible = true;
        this._upGradeBtn.alpha = 0;
        if (this._resetGradeBtn) {
          this._resetGradeBtn.visible = false;
        }
        this._tween3 = new TweenLite(this._upGradeBtn, 0.05, { "alpha": 1 });
        this._timeLine.append(this._tween3, -0.15);
      }
      if (CardControl.Instance.signLockedCard == this.cardInfo.TemplateID) {
        this.locked = true;
      }
      if (this.cardInfo.templateInfo.Property8 == "1") {
        this._mainCardLight.visible = true;
      }
      else {
        this._mainCardLight.visible = false;
      }
    }
    else {
      this.stopShine();
      this._count.text = "";
      this._timeLine.restart();
      this._timeLine.stop();
      this._starContainer.visible = false;
      this._mainCardLight.visible = false;
      if (this._upGradeBtn) {
        this._upGradeBtn.visible = false;
      }
      if (this._resetGradeBtn) {
        this._resetGradeBtn.visible = false;
      }
      this._count.visible = false;
      this._buttonAndNumBG.visible = false;
    }
  }

  get width(): number {
    return this._bg.width;
  }

  get height(): number {
    return this._bg.height;
  }

  dispose(): void {
    this._timeLine.removeEventListener(TweenEvent.COMPLETE, $m(this, "__timelineComplete"));
    if (this._upGradeBtn) {
      this._upGradeBtn.removeEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__upGrade"));
    }
    ObjectUtils.disposeObject(this._upGradeBtn);
    this._upGradeBtn = null;
    if (this._resetGradeBtn) {
      this._resetGradeBtn.removeEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__propReset"));
    }
    ObjectUtils.disposeObject(this._resetGradeBtn);
    this._resetGradeBtn = null;
    this._timeLine.kill();
    this._timeLine = null;
    ObjectUtils.disposeAllChildren(this);
    this._count = null;
    this._buttonAndNumBG = null;
    super.dispose();
  }

  updateSize(param1: Sprite): void {
    if (param1) {
      param1.height = this._contentHeight;
      param1.width = this._contentWidth;
      param1.x = (this._bg.width - this._contentWidth) / 2;
      param1.y = (this._bg.height - this._contentHeight) / 2;
    }
  }

  createContentComplete(): void {
    this.clearLoading();
    this.updateSize(this._pic);
  }

  set locked(param1: boolean) {
    super.locked = param1;
    if (param1 == true) {
      this._timeLine.restart();
      this._timeLine.stop();
    }
  }

  get cardInfo(): any { return super.cardInfo; }
  get locked(): any { return super.locked; }
}
$class(CardBagCell, "cardSystem.elements.CardBagCell", {
  fields(this: CardBagCell) {
    this._upGradeBtn ??= null;
    this._resetGradeBtn ??= null;
    this._buttonAndNumBG ??= null;
    this._count ??= null;
    this._timeLine ??= null;
    this._isMouseOver ??= false;
    this._tween0 ??= null;
    this._tween1 ??= null;
    this._tween2 ??= null;
    this._tween3 ??= null;
    this._mainCardLight ??= null;
  },
  describe: "a:cardInfo:cardSystem.data::CardInfo:writeonly;a:width:Number:readonly;a:height:Number:readonly;a:locked:Boolean:writeonly",
});
