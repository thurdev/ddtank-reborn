// Gerado de `road7th/game/view/blood/ShootPercentView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { Event } from "@ddt/flash/events/Event";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { ClassUtils } from "../../../utils/ClassUtils";
import { GameManager } from "../../../manager/GameManager";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { Point } from "@ddt/flash/geom/Point";

export class ShootPercentView extends Sprite {
  declare _type: number;
  declare _isAdd: boolean;
  declare _picBmp: Bitmap;
  declare add: boolean;
  declare tmp: number;

  constructor(n: number, type: number = 1, isadd: boolean = false) {
    n |= 0; type |= 0;
    super();
    $init(this);
    this._type = type;
    this._isAdd = isadd;
    this._picBmp = this.getPercent(n);
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStage"));
    if (this._picBmp != null) {
      this.addChild(this._picBmp);
    }
  }

  dispose(): void {
    if (Boolean(this._picBmp)) {
      this.removeEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
      this._picBmp.bitmapData.dispose();
      this.removeChild(this._picBmp);
      this._picBmp = null;
    }
    if (Boolean(this.parent)) {
      this.parent.removeChild(this);
    }
  }

  __addToStage(evt: Event): void {
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStage"));
    if (this._picBmp == null) {
      return;
    }
    if (this._type == 1) {
      this._picBmp.x = -70;
      this._picBmp.y = -20;
    }
    else {
      this._picBmp.scaleY = 0.5;
      this._picBmp.scaleX = 0.5;
    }
    this._picBmp.alpha = 0;
    this.addEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
  }

  __enterFrame(evt: Event): void {
    if (this._type == 1) {
      this.doShowType1();
    }
    else {
      this.doShowType2();
    }
  }

  doShowType1(): void {
    if (this._picBmp.alpha > 0.95) {
      ++this.tmp;
      if (this.tmp == 20) {
        this.add = false;
        this._picBmp.alpha = 0.9;
      }
    }
    if (this._picBmp.alpha < 1) {
      if (this.add) {
        this._picBmp.y -= 8;
        this._picBmp.alpha += 0.22;
      }
      else {
        this._picBmp.y -= 6;
        this._picBmp.alpha -= 0.1;
      }
    }
    if (this._picBmp.alpha < 0.05) {
      this.dispose();
    }
  }

  doShowType2(): void {
    var _loc1_: any = undefined;
    if (this._picBmp.alpha > 0.95) {
      ++this.tmp;
      if (this.tmp == 20) {
        this.add = false;
        this._picBmp.alpha = 0.9;
      }
    }
    if (this._picBmp.alpha < 1) {
      if (this.add) {
        _loc1_ = this._picBmp.scaleY + 0.24;
        this._picBmp.scaleY += 0.24;
        this._picBmp.scaleX = Number(_loc1_);
        this._picBmp.alpha += 0.4;
      }
      else {
        _loc1_ = this._picBmp.scaleY + 0.125;
        this._picBmp.scaleY += 0.125;
        this._picBmp.scaleX = Number(_loc1_);
        this._picBmp.alpha -= 0.15;
      }
      this._picBmp.x = -this._picBmp.width / 2 + 10;
      this._picBmp.y = -this._picBmp.height / 2;
    }
    if (this._picBmp.alpha < 0.05) {
      this.dispose();
    }
  }

  getPercent(n: number): Bitmap {
    n |= 0;
    var numberContainer: Sprite = null;
    var bm: any = null;
    var addIcon: any = null;
    var b: any = null;
    if (n > 99999) {
      return null;
    }
    numberContainer = new Sprite();
    var numArr: any = new Array();
    numArr = [0, 0, 0, 0];
    numberContainer.mouseEnabled = false;
    numberContainer.mouseChildren = false;
    numberContainer.scrollRect = null;
    var _rectangle: Rectangle = new Rectangle();
    if (this._type == 2) {
      if (!this._isAdd) {
        bm = new Bitmap(ClassUtils.CreatInstance("asset.game.redNumberBackgoundAsset"));
        bm.x += 5;
        bm.y = -10;
        numArr.push(bm);
      }
    }
    var s: string = String(n);
    var len: number = s.length;
    var xpos: number = 33 + (4 - len) * 10;
    if (this._isAdd) {
      s = " " + s;
      len += 1;
      xpos -= 10;
      addIcon = new Bitmap(ClassUtils.CreatInstance("asset.game.addBloodIconAsset"));
      addIcon.x = xpos;
      addIcon.y = 20;
      numArr.push(addIcon);
    }
    for (var i: number = this._isAdd ? 1 : int(0); i < len; i++) {
      if (this._isAdd) {
        b = GameManager.Instance.numCreater.createGreenNum(int(s.charAt(i)));
      }
      else {
        b = GameManager.Instance.numCreater.createRedNum(int(s.charAt(i)));
      }
      b.smoothing = true;
      b.x = xpos + i * 20;
      b.y = 20;
      numArr.push(b);
    }
    numArr = this.returnNum(numArr);
    var bmpData: BitmapData = new BitmapData(numArr[2], numArr[3], true, 0);
    this._picBmp = new Bitmap(bmpData, "auto", true);
    for (i = 4; i < numArr.length; i++) {
      bmpData.copyPixels(numArr[i].bitmapData, new Rectangle(0, 0, numArr[i].width, numArr[i].height), new Point(numArr[i].x - numArr[0], numArr[i].y - numArr[1]), null, null, true);
    }
    this._picBmp.x = Number(numArr[0]);
    this._picBmp.y = Number(numArr[1]);
    numArr = null;
    return this._picBmp;
  }

  returnNum(arr: any[]): any[] {
    for (var i: number = 4; i < arr.length; i++) {
      arr[0] = arr[0] > arr[i].x ? arr[i].x : arr[0];
      arr[1] = arr[1] > arr[i].y ? arr[i].y : arr[1];
      arr[2] = arr[2] > arr[i].width + arr[i].x ? arr[2] : arr[i].width + arr[i].x;
      arr[3] = arr[3] > arr[i].height + arr[i].y ? arr[3] : arr[i].height + arr[i].y;
    }
    arr[2] -= arr[0];
    arr[3] -= arr[1];
    return arr;
  }

}
$class(ShootPercentView, "road7th.game.view.blood.ShootPercentView", {
  fields(this: ShootPercentView) {
    this._type ??= 0;
    this._isAdd ??= false;
    this._picBmp ??= null;
    this.add = true;
    this.tmp = 0;
  },
});
