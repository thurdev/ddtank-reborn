// Gerado de `game/view/VaneView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Shape } from "@ddt/flash/display/Shape";
import { CheckCodeMixedBack } from "./CheckCodeMixedBack";
import { Point } from "@ddt/flash/geom/Point";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ClassUtils } from "../../com/pickgliss/utils/ClassUtils";
import { TextFieldAutoSize } from "@ddt/flash/text/TextFieldAutoSize";
import { Matrix } from "@ddt/flash/geom/Matrix";
import { WindPowerManager } from "./WindPowerManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { GlowFilter } from "@ddt/flash/filters/GlowFilter";
import type { BitmapData } from "@ddt/flash/display/BitmapData";
import type { Graphics } from "@ddt/flash/display/Graphics";

export class VaneView extends Sprite {
  declare _bmVaneTitle: Bitmap;
  declare _bmPreviousDirection: Bitmap;
  declare _bmPrevious: Bitmap;
  declare vane1_mc: MovieClip;
  declare mixedbgAccect: Shape;
  declare _lastWind: number;
  declare mixedBg1: CheckCodeMixedBack;
  declare vane1PosX: number;
  declare vane2PosX: number;
  declare text1PosX: number;
  declare text2PosX: number;
  declare _vanePos: Point;
  declare _vanePos2: Point;
  declare _vaneTitlePos: Point;
  declare _vaneTitlePos2: Point;
  declare _vaneValuePos: Point;
  declare _vaneValuePos2: Point;
  declare _field: FilterFrameText;
  declare _vanePreviousGradientText: FilterFrameText;
  declare textGlowFilter: GlowFilter;
  declare textFilter: any[];
  declare _previousDirectionPos: Point;
  declare _valuePos1: Point;
  declare _valuePos2: Point;
  declare _zeroTxt: FilterFrameText;
  declare _windNumShape: Shape;

  static readonly RandomVaneOffset: number = 6;
  static readonly RANDOW_COLORS: any[] = [1710618, 1514802, 1712150, 2493709, 1713677, 1838339, 1842464, 2170141, 1054500, 2630187];
  static readonly RANDOW_COLORSII: any[] = [[4667276, 2429483], [11785, 5647616], [401937, 608599], [473932, 6492176], [9178527, 1316390], [2360854, 7280322], [2185247, 927056], [8724255, 4076052], [1835158, 4653109], [919557, 7353207], [1644310, 5703976], [149007, 857625], [2499109, 872256], [8519680, 1328498], [5775151, 3355404], [1326929, 7150931]];

  constructor() {
    super();
    $init(this);
    this._vanePos = ComponentFactory.Instance.creatCustomObject("asset.game.vaneAssetPos");
    this._vanePos2 = ComponentFactory.Instance.creatCustomObject("asset.game.vaneAssetPos2");
    this._vaneTitlePos = ComponentFactory.Instance.creatCustomObject("asset.game.vaneTitleAssetPos");
    this._vaneTitlePos2 = ComponentFactory.Instance.creatCustomObject("asset.game.vaneTitleAssetPos2");
    this._vaneValuePos = ComponentFactory.Instance.creatCustomObject("asset.game.vaneValueAssetPos");
    this._vaneValuePos2 = ComponentFactory.Instance.creatCustomObject("asset.game.vaneValueAssetPos2");
    this._bmVaneTitle = ComponentFactory.Instance.creatBitmap("asset.game.vaneTitleAsset");
    this.addChild(this._bmVaneTitle);
    this._bmPrevious = ComponentFactory.Instance.creatBitmap("asset.game.vanePreviousAsset");
    this._bmPrevious.visible = false;
    this.addChild(this._bmPrevious);
    this._bmPreviousDirection = ComponentFactory.Instance.creatBitmap("asset.game.vanePreviousDirectionAsset");
    this._previousDirectionPos = new Point(this._bmPreviousDirection.x, this._bmPreviousDirection.y);
    this._bmPreviousDirection.visible = false;
    this.addChild(this._bmPreviousDirection);
    this._vanePreviousGradientText = ComponentFactory.Instance.creatComponentByStylename("asset.game.vanePreviousGradientTextAsset");
    this._vanePreviousGradientText.visible = false;
    this.addChild(this._vanePreviousGradientText);
    this._zeroTxt = ComponentFactory.Instance.creatComponentByStylename("asset.game.vaneZeroTextAsset");
    this.vane1_mc = ClassUtils.CreatInstance("asset.game.vaneAsset");
    this.vane1_mc.mouseChildren = this.vane1_mc.mouseEnabled = false;
    this.vane1_mc.x = this._vanePos.x;
    this.vane1_mc.y = this._vanePos.y;
    this.addChild(this.vane1_mc);
    this.mixedbgAccect = new Shape();
    this.mixedbgAccect.graphics.beginFill(16777215, 1);
    this.mixedbgAccect.graphics.drawRect(0, 0, 20, 20);
    this.mixedbgAccect.graphics.endFill();
    this.creatGraidenText();
    this.creatMixBg();
    this.mouseChildren = this.mouseEnabled = false;
  }

  creatMixBg(): void {
    this.mixedBg1 = new CheckCodeMixedBack(20, 20, 7238008);
    this.mixedBg1.x = 0;
    this.mixedBg1.y = 0;
    this.mixedBg1.mask = this.mixedbgAccect;
  }

  setUpCenter(param1: number, param2: number): void {
    param1 = +param1; param2 = +param2;
    this.x = param1;
    this.y = param2;
  }

  getRandomVaneOffset(): number {
    return Number(Math.random() * VaneView.RandomVaneOffset - VaneView.RandomVaneOffset / 2);
  }

  creatGraidenText(): void {
    this._field = ComponentFactory.Instance.creatComponentByStylename("asset.game.vaneGradientTextAsset");
    this._field.autoSize = TextFieldAutoSize.CENTER;
    this._valuePos1 = ComponentFactory.Instance.creatCustomObject("asset.game.vaneValueAssetPos");
    this._valuePos2 = ComponentFactory.Instance.creatCustomObject("asset.game.vaneValueAssetPos2");
    this._windNumShape = new Shape();
    this.addChildAt(this._windNumShape, this.numChildren);
  }

  initialize(): void {
    this._lastWind = 11;
  }

  update(param1: number, param2: boolean = false, param3: any[] = null): void {
    param1 = +param1;
    if (param3 == null) {
      this._windNumShape.visible = false;
      param3 = new Array();
      param3 = [true, 0, 0, 0];
    }
    else {
      this._windNumShape.visible = true;
    }
    if (this._lastWind != 11) {
      this.lastTurn(this._lastWind);
    }
    if (param2) {
      this._lastWind = param1;
    }
    if (param1 != 0) {
      this._bmVaneTitle.x = param1 > 0 ? Number(Number(this._vaneTitlePos2.x)) : Number(Number(this._vaneTitlePos.x));
    }
    this.vane1_mc.scaleX = param3[0] == true ? Number(Number(1)) : Number(Number(-1));
    this.vane1_mc.x = param3[0] == true ? Number(Number(this._vanePos2.x)) : Number(Number(this._vanePos.x));
    this._windNumShape.x = param3[0] == true ? Number(Number(this._vaneValuePos.x)) : Number(Number(this._vaneValuePos2.x));
    this._windNumShape.y = param3[0] == true ? Number(Number(this._vaneValuePos.y)) : Number(Number(this._vaneValuePos2.y));
    if (param3[1] == 0 && param3[2] == 0 && param3[3] == 0) {
      this._zeroTxt.x = this._windNumShape.x;
      this._zeroTxt.y = this._windNumShape.y;
      this.addChild(this._zeroTxt);
      this._windNumShape.visible = false;
      this._zeroTxt.visible = true;
    }
    else {
      this._windNumShape.visible = true;
      this._zeroTxt.visible = false;
      this.drawNum([param3[1], param3[2], param3[3]]);
    }
  }

  drawNum(param1: any[]): void {
    var _loc4_: BitmapData = null;
    var _loc5_: number = 0;
    var _loc2_: Graphics = this._windNumShape.graphics;
    _loc2_.clear();
    var _loc3_: Matrix = new Matrix();
    for (_loc5_ of $each(param1)) {
      _loc4_ = WindPowerManager.Instance.getWindPicById(_loc5_);
      if (_loc4_) {
        _loc3_.tx = this._windNumShape.width;
        _loc2_.beginBitmapFill(_loc4_, _loc3_);
        _loc2_.drawRect(this._windNumShape.width, 0, _loc4_.width, _loc4_.height);
        _loc2_.endFill();
      }
    }
  }

  setRandomPos(): void {
    var _loc1_: number = NaN;
    _loc1_ = NaN;
    _loc1_ = this.getRandomVaneOffset();
    this.vane1_mc.x += _loc1_;
    this._windNumShape.x += _loc1_;
  }

  addZero(param1: number): string {
    param1 = +param1;
    var _loc2_: string = null;
    if (Math.ceil(param1) == param1 || Math.floor(param1) == param1) {
      _loc2_ = Math.abs(param1).toString() + ".0";
    }
    else {
      _loc2_ = Math.abs(param1).toString();
    }
    return _loc2_;
  }

  lastTurn(param1: number): void {
    param1 = +param1;
    this._bmPrevious.visible = true;
    this._bmPreviousDirection.visible = true;
    this._vanePreviousGradientText.visible = true;
    this._bmPreviousDirection.scaleX = param1 > 0 ? Number(Number(1)) : Number(Number(-1));
    this._bmPreviousDirection.x = param1 > 0 ? Number(Number(81)) : Number(Number(this._previousDirectionPos.x));
    this._vanePreviousGradientText.text = Math.abs(param1).toString();
  }

  dispose(): void {
    if (this._bmVaneTitle) {
      if (this._bmVaneTitle.parent) {
        this._bmVaneTitle.parent.removeChild(this._bmVaneTitle);
      }
      this._bmVaneTitle.bitmapData.dispose();
      this._bmVaneTitle = null;
    }
    if (this._bmPreviousDirection) {
      if (this._bmPreviousDirection.parent) {
        this._bmPreviousDirection.parent.removeChild(this._bmPreviousDirection);
      }
      this._bmPreviousDirection.bitmapData.dispose();
      this._bmPreviousDirection = null;
    }
    if (this._bmPrevious) {
      if (this._bmPrevious.parent) {
        this._bmPrevious.parent.removeChild(this._bmPrevious);
      }
      this._bmPrevious.bitmapData.dispose();
      this._bmPrevious = null;
    }
    this.vane1_mc.stop();
    this.removeChild(this.vane1_mc);
    this.vane1_mc = null;
    this.mixedbgAccect = null;
    this.mixedBg1.mask = null;
    this.mixedBg1 = null;
    ObjectUtils.disposeObject(this._windNumShape);
    this._windNumShape = null;
    if (this._zeroTxt) {
      ObjectUtils.disposeObject(this._zeroTxt);
    }
    this._zeroTxt = null;
    ObjectUtils.disposeObject(this._vanePreviousGradientText);
    this._vanePreviousGradientText = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(VaneView, "game.view.VaneView", {
  fields(this: VaneView) {
    this._bmVaneTitle ??= null;
    this._bmPreviousDirection ??= null;
    this._bmPrevious ??= null;
    this.vane1_mc ??= null;
    this.mixedbgAccect ??= null;
    this._lastWind ??= NaN;
    this.mixedBg1 ??= null;
    this.vane1PosX = 0;
    this.vane2PosX = -17.5;
    this.text1PosX = 0;
    this.text2PosX = 0;
    this._vanePos ??= null;
    this._vanePos2 ??= null;
    this._vaneTitlePos ??= null;
    this._vaneTitlePos2 ??= null;
    this._vaneValuePos ??= null;
    this._vaneValuePos2 ??= null;
    this._field ??= null;
    this._vanePreviousGradientText ??= null;
    this.textGlowFilter ??= null;
    this.textFilter ??= null;
    this._previousDirectionPos ??= null;
    this._valuePos1 ??= null;
    this._valuePos2 ??= null;
    this._zeroTxt ??= null;
    this._windNumShape ??= null;
  },
});
