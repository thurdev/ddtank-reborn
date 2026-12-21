// Gerado de `hallIcon/view/HallIconPanel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $is, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { HallIconBox } from "./HallIconBox";
import { TweenLite } from "../../com/greensock/TweenLite";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { HallIconManager } from "../HallIconManager";
import { SoundManager } from "../../ddt/manager/SoundManager";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";

export class HallIconPanel extends Sprite {
  declare _mainIcon: DisplayObject;
  declare _mainIconString: string;
  declare _hotNumBg: Bitmap;
  declare _hotNum: FilterFrameText;
  declare _iconArray: any[];
  declare _iconBox: HallIconBox;
  declare direction: string;
  declare vNum: number;
  declare hNum: number;
  declare WHSize: any[];
  declare tweenLiteMax: TweenLite;
  declare tweenLiteSmall: TweenLite;
  declare isExpand: boolean;

  static readonly LEFT: string = "left";
  static readonly RIGHT: string = "right";
  static readonly BOTTOM: string = "bottom";

  constructor($mainIconString: string, $direction: string = "left", $hNum: number = -1, $vNum: number = -1, $WHSize: any[] = null) {
    $hNum |= 0; $vNum |= 0;
    super();
    $init(this);
    this._mainIconString = $mainIconString;
    this.direction = $direction;
    this.hNum = $hNum;
    this.vNum = $vNum;
    if (this.hNum == -1 && this.vNum == -1) {
      this.vNum = 1;
    }
    if ($WHSize == null) {
      $WHSize = [78, 78];
    }
    this.WHSize = $WHSize;
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this._mainIcon = ComponentFactory.Instance.creat(this._mainIconString);
    if ($is(this._mainIcon, Sprite)) {
      (this._mainIcon as Sprite).buttonMode = true;
      (this._mainIcon as Sprite).mouseChildren = false;
    }
    this.addChild(this._mainIcon);
    this._hotNumBg = ComponentFactory.Instance.creatBitmap("assets.hallIcon.hotNumBg");
    this.addChild(this._hotNumBg);
    this._hotNum = ComponentFactory.Instance.creatComponentByStylename("hallicon.hallIconPanel.hotNum");
    this._hotNum.text = "0";
    this.addChild(this._hotNum);
    this.updateHotNum();
    this._iconArray = new Array();
    this._iconBox = new HallIconBox();
    this._iconBox.visible = false;
    this.addChild(this._iconBox);
  }

  initEvent(): void {
    StageReferance.stage.addEventListener(MouseEvent.CLICK, $m(this, "__mainIconHandler"));
  }

  addIcon($icon: DisplayObject, $icontype: string, $orderId: number = 0, flag: boolean = false): DisplayObject {
    $orderId |= 0;
    this._iconBox.addChild($icon);
    var obj: any = {};
    obj.icon = $icon;
    obj.icontype = $icontype;
    obj.orderId = $orderId;
    obj.flag = flag;
    this._iconArray.push(obj);
    this.arrange();
    return $icon;
  }

  getIconByType($icontype: string): DisplayObject {
    var tempChild: DisplayObject = null;
    var tempType: string = null;
    for (var i: number = 0; i < this._iconArray.length; i++) {
      tempType = this._iconArray[i].icontype;
      if (tempType == $icontype) {
        tempChild = this._iconArray[i].icon;
        break;
      }
    }
    return tempChild;
  }

  removeIconByType($icontype: string): void {
    var tempChild: DisplayObject = null;
    var tempIconType: string = null;
    var tempIndex: number = 0;
    for (var i: number = 0; i < this._iconArray.length; i++) {
      tempIconType = this._iconArray[i].icontype;
      if (tempIconType == $icontype) {
        tempChild = this._iconArray[i].icon;
        this._iconArray.splice(i, 1);
        break;
      }
    }
    if (tempChild) {
      tempIndex = this._iconBox.getChildIndex(tempChild);
      if (tempIndex != -1) {
        this._iconBox.removeChildAt(tempIndex);
      }
    }
    if (tempChild) {
      ObjectUtils.disposeObject(tempChild);
    }
    this.arrange();
  }

  arrange(): void {
    this.iconSortOn();
    this.updateIconsPos();
    if (this.isExpand) {
      this.updateDirectionPos();
    }
    this.updateHotNum();
  }

  updateIconsPos(): void {
    var tempChild: DisplayObject = null;
    for (var i: number = 0; i < this._iconArray.length; i++) {
      tempChild = this._iconArray[i].icon;
      if (this.hNum == -1) {
        tempChild.x = i * this.WHSize[0];
      }
      else {
        tempChild.x = int(i % this.hNum) * this.WHSize[0];
      }
      if (this.vNum == -1) {
        tempChild.y = int(i / this.hNum) * this.WHSize[1];
      }
      else {
        tempChild.y = i * this.WHSize[1];
      }
    }
  }

  updateDirectionPos(): void {
    if (this.direction == HallIconPanel.LEFT) {
      this._iconBox.x = -this.getIconSpriteWidth() - 10;
      this._iconBox.y = -(this.getIconSpriteHeight() - this.WHSize[1]) / 2;
    }
    else if (this.direction == HallIconPanel.RIGHT) {
      this._iconBox.x = this._mainIcon.x + this._mainIcon.width + 10;
      this._iconBox.y = -(this.getIconSpriteHeight() - this.WHSize[1]) / 2;
    }
    else if (this.direction == HallIconPanel.BOTTOM) {
      if (HallIconManager.instance.model.firstRechargeIsOpen && this._iconArray[0].flag) {
        this._iconBox.x = -350;
      }
      else {
        this._iconBox.x = -(this.getIconSpriteWidth() - this.WHSize[0]);
      }
      this._iconBox.y = Number(this._mainIcon.y + this.WHSize[1] + 5);
    }
  }

  iconSortOn(): void {
    if (this._iconArray.length > 1) {
      this._iconArray.sort($m(this, "sortFunctin"));
    }
  }

  sortFunctin(a: any, b: any): number {
    if (a.orderId > b.orderId) {
      return 1;
    }
    if (a.orderId < b.orderId) {
      return -1;
    }
    return 0;
  }

  expand($isBool: boolean): void {
    var moveY: number = NaN;
    var moveX: number = NaN;
    moveY = NaN;
    if (this.isExpand != $isBool && this._iconArray && this._iconArray.length > 0) {
      this.isExpand = $isBool;
      if (this.isExpand) {
        moveX = 0;
        moveY = 0;
        if (this.direction == HallIconPanel.LEFT) {
          moveX = -this.getIconSpriteWidth() - 10;
          moveY = -(this.getIconSpriteHeight() - this.WHSize[1]) / 2;
        }
        else if (this.direction == HallIconPanel.RIGHT) {
          moveX = this._mainIcon.x + this._mainIcon.width + 10;
          moveY = -(this.getIconSpriteHeight() - this.WHSize[1]) / 2;
        }
        else if (this.direction == HallIconPanel.BOTTOM) {
          if (HallIconManager.instance.model.firstRechargeIsOpen && this._iconArray[0].flag) {
            moveX = -350;
          }
          else {
            moveX = -(this.getIconSpriteWidth() - this.WHSize[0]);
          }
          moveY = Number(this._mainIcon.y + this.WHSize[1] + 5);
        }
        this._iconBox.x = this._mainIcon.x;
        this._iconBox.y = 0;
        this._iconBox.scaleX = 0;
        this._iconBox.scaleY = 0;
        this._iconBox.alpha = 0;
        this._iconBox.visible = true;
        this.tweenLiteMax = TweenLite.to(this._iconBox, 0.2, { "x": moveX, "y": moveY, "alpha": 1, "scaleX": 1, "scaleY": 1, "onComplete": $m(this, "tweenLiteMaxCloseComplete") });
      }
      else {
        this.tweenLiteSmall = TweenLite.to(this._iconBox, 0.2, { "x": this._mainIcon.x, "y": 0, "alpha": 0, "scaleX": 0, "scaleY": 0, "onComplete": $m(this, "tweenLiteSmallCloseComplete") });
      }
    }
  }

  tweenLiteSmallCloseComplete(): void {
    this.killTweenLiteSmall();
    this._iconBox.visible = false;
  }

  tweenLiteMaxCloseComplete(): void {
    this.killTweenLiteMax();
  }

  getIconSpriteWidth(): number {
    var tempW: number = 0;
    if (this._iconArray.length == 0) {
      tempW = 0;
    }
    else if (this.hNum == -1) {
      tempW = this._iconArray.length * this.WHSize[0];
    }
    else if (this._iconArray.length >= this.hNum) {
      tempW = this.hNum * this.WHSize[0];
    }
    else {
      tempW = this._iconArray.length * this.WHSize[0];
    }
    return tempW;
  }

  getIconSpriteHeight(): number {
    var tempN: number = 0;
    var tempH: number = 0;
    if (this._iconArray.length == 0) {
      tempH = 0;
    }
    else if (this.hNum == -1) {
      tempH = Number(this.WHSize[1]);
    }
    else if (this._iconArray.length >= this.hNum) {
      tempN = int(this._iconArray.length / this.hNum);
      if (this._iconArray.length % this.hNum) {
        tempN += 1;
      }
      tempH = tempN * this.WHSize[1];
    }
    else {
      tempH = Number(this.WHSize[1]);
    }
    return tempH;
  }

  __mainIconHandler(evt: MouseEvent): void {
    if (evt.target == this._mainIcon) {
      SoundManager.instance.play("008");
      if (this._iconArray && this._iconArray.length > 0) {
        if (this._iconBox.visible) {
          this.expand(false);
        }
        else {
          this.expand(true);
        }
      }
    }
    else {
      this.expand(false);
    }
  }

  updateHotNum(): void {
    var isBool: boolean = false;
    if (this._iconArray && this._iconArray.length > 0) {
      isBool = true;
      this._hotNum.text = this._iconArray.length + "";
    }
    else {
      this._hotNum.text = "0";
    }
    this._hotNumBg.visible = this._hotNum.visible = isBool;
  }

  get mainIcon(): DisplayObject {
    return this._mainIcon;
  }

  get count(): number {
    return this._iconArray.length;
  }

  get height(): number {
    if (this._mainIcon) {
      return this._mainIcon.height;
    }
    return 0;
  }

  get width(): number {
    if (this._mainIcon) {
      return this._mainIcon.width;
    }
    return 0;
  }

  killTweenLiteMax(): void {
    if (!this.tweenLiteMax) {
      return;
    }
    this.tweenLiteMax.kill();
    this.tweenLiteMax = null;
  }

  killTweenLiteSmall(): void {
    if (!this.tweenLiteSmall) {
      return;
    }
    this.tweenLiteSmall.kill();
    this.tweenLiteSmall = null;
  }

  removeEvent(): void {
    StageReferance.stage.removeEventListener(MouseEvent.CLICK, $m(this, "__mainIconHandler"));
  }

  dispose(): void {
    this.killTweenLiteMax();
    this.killTweenLiteSmall();
    this.removeEvent();
    ObjectUtils.disposeObject(this._mainIcon);
    this._mainIcon = null;
    ObjectUtils.disposeObject(this._hotNumBg);
    this._hotNumBg = null;
    ObjectUtils.disposeObject(this._hotNum);
    this._hotNum = null;
    ObjectUtils.disposeObject(this._iconBox);
    this._iconBox = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    this._iconArray = null;
    this.WHSize = null;
    this.direction = null;
    this._mainIconString = null;
    this.vNum = 0;
    this.hNum = 0;
  }

  set height(value: any) { super.height = value; }
  set width(value: any) { super.width = value; }
}
$class(HallIconPanel, "hallIcon.view.HallIconPanel", {
  implements: [Disposeable],
  fields(this: HallIconPanel) {
    this._mainIcon ??= null;
    this._mainIconString ??= null;
    this._hotNumBg ??= null;
    this._hotNum ??= null;
    this._iconArray ??= null;
    this._iconBox ??= null;
    this.direction ??= null;
    this.vNum ??= 0;
    this.hNum ??= 0;
    this.WHSize ??= null;
    this.tweenLiteMax ??= null;
    this.tweenLiteSmall ??= null;
    this.isExpand ??= false;
  },
  describe: "a:mainIcon:flash.display::DisplayObject:readonly;a:count:int:readonly;a:height:Number:readonly;a:width:Number:readonly",
});
