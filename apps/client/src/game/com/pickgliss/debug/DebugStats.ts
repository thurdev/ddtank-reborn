// Gerado de `com/pickgliss/debug/DebugStats.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int, uint } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Timer } from "@ddt/flash/utils/Timer";
import { TextFormat } from "@ddt/flash/text/TextFormat";
import { Shape } from "@ddt/flash/display/Shape";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { TextField } from "@ddt/flash/text/TextField";
import { Event } from "@ddt/flash/events/Event";
import { TextFieldAutoSize } from "@ddt/flash/text/TextFieldAutoSize";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { LineScaleMode } from "@ddt/flash/display/LineScaleMode";
import { CapsStyle } from "@ddt/flash/display/CapsStyle";
import { System } from "@ddt/flash/system/System";
import { getTimer } from "@ddt/flash/utils/functions";
import type { Graphics } from "@ddt/flash/display/Graphics";

export class DebugStats extends Sprite {
  declare _timer: Timer;
  declare _last_frame_timestamp: number;
  declare _fps: number;
  declare _ram: number;
  declare _max_ram: number;
  declare _min_fps: number;
  declare _avg_fps: number;
  declare _max_fps: number;
  declare _tfaces: number;
  declare _rfaces: number;
  declare _num_frames: number;
  declare _fps_sum: number;
  declare _top_bar: Sprite;
  declare _btm_bar: Sprite;
  declare _btm_bar_hit: Sprite;
  declare _data_format: TextFormat;
  declare _label_format: TextFormat;
  declare _fps_bar: Shape;
  declare _afps_bar: Shape;
  declare _lfps_bar: Shape;
  declare _hfps_bar: Shape;
  declare _diagram: Sprite;
  declare _dia_bmp: BitmapData;
  declare _mem_points: any[];
  declare _mem_graph: Shape;
  declare _updates: number;
  declare _min_max_btn: Sprite;
  declare _fps_tf: TextField;
  declare _afps_tf: TextField;
  declare _ram_tf: TextField;
  declare _poly_tf: TextField;
  declare _drag_dx: number;
  declare _drag_dy: number;
  declare _dragging: boolean;
  declare _mean_data: any[];
  declare _mean_data_length: number;
  declare _enable_reset: boolean;
  declare _enable_mod_fr: boolean;
  declare _transparent: boolean;
  declare _minimized: boolean;

  static readonly _WIDTH: number = 125;
  static readonly _MAX_HEIGHT: number = 75;
  static readonly _MIN_HEIGHT: number = 41;
  static readonly _UPPER_Y: number = -1;
  static readonly _LOWER_Y: number = 9;
  static readonly _POLY_COL: number = 16763904;
  static readonly _MEM_COL: number = 16711884;
  static _INSTANCE: DebugStats = null;

  constructor(param1: boolean = false, param2: boolean = false, param3: number = 0, param4: boolean = true, param5: boolean = true) {
    param3 >>>= 0;
    super();
    $init(this);
    this._minimized = param1;
    this._transparent = param2;
    this._enable_reset = param4;
    this._enable_mod_fr = param5;
    this._mean_data_length = param3;
    if (DebugStats._INSTANCE) {}
    DebugStats._INSTANCE = this;
    this._fps = 0;
    this._num_frames = 0;
    this._avg_fps = 0;
    this._ram = 0;
    this._max_ram = 0;
    this._tfaces = 0;
    this._rfaces = 0;
    this._init();
  }

  static get instance(): DebugStats {
    return DebugStats._INSTANCE;
  }

  get fps(): number {
    return this._fps;
  }

  _init(): void {
    this._initMisc();
    this._initTopBar();
    this._initBottomBar();
    this._initDiagrams();
    this._initInteraction();
    this._reset();
    this._redrawWindow();
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "_onAddedToStage"));
    this.addEventListener(Event.REMOVED_FROM_STAGE, $m(this, "_onRemovedFromStage"));
  }

  _initMisc(): void {
    var _loc1_: number = 0;
    this._timer = new Timer(200, 0);
    this._timer.addEventListener("timer", $m(this, "_onTimer"));
    this._label_format = new TextFormat("_sans", 9, 16777215, true);
    this._data_format = new TextFormat("_sans", 9, 16777215, false);
    if (this._mean_data_length > 0) {
      this._mean_data = [];
      _loc1_ = 0;
      while (_loc1_ < this._mean_data_length) {
        this._mean_data[_loc1_] = 0;
        _loc1_++;
      }
    }
  }

  _initTopBar(): void {
    var _loc1_: Shape = null;
    var _loc2_: Shape = null;
    var _loc3_: TextField = null;
    var _loc4_: TextField = null;
    this._top_bar = new Sprite();
    this._top_bar.graphics.beginFill(0, 0);
    this._top_bar.graphics.drawRect(0, 0, DebugStats._WIDTH, 20);
    this.addChild(this._top_bar);
    _loc1_ = new Shape();
    _loc1_.x = 9;
    _loc1_.y = 7.5;
    _loc1_.scaleX = 0.6;
    _loc1_.scaleY = 0.6;
    _loc1_.graphics.beginFill(16777215, 1);
    _loc1_.graphics.moveTo(-0.5, -7);
    _loc1_.graphics.curveTo(-0.5, -7.7, -1, -7);
    _loc1_.graphics.lineTo(-9, 5);
    _loc1_.graphics.curveTo(-9.3, 5.5, -8, 5);
    _loc1_.graphics.curveTo(-1, 1, -0.5, -7);
    _loc1_.graphics.moveTo(0.5, -7);
    _loc1_.graphics.curveTo(0.5, -7.7, 1, -7);
    _loc1_.graphics.lineTo(9, 5);
    _loc1_.graphics.curveTo(9.3, 5.5, 8, 5);
    _loc1_.graphics.curveTo(1, 1, 0.5, -7);
    _loc1_.graphics.moveTo(-8, 7);
    _loc1_.graphics.curveTo(-8.3, 6.7, -7.5, 6.3);
    _loc1_.graphics.curveTo(0, 2, 7.5, 6.3);
    _loc1_.graphics.curveTo(8.3, 6.7, 8, 7);
    _loc1_.graphics.lineTo(-8, 7);
    this._top_bar.addChild(_loc1_);
    _loc2_ = new Shape();
    _loc2_.graphics.beginFill(16777215);
    _loc2_.graphics.drawRect(20, 7, 4, 4);
    _loc2_.graphics.beginFill(3377373);
    _loc2_.graphics.drawRect(77, 7, 4, 4);
    this._top_bar.addChild(_loc2_);
    _loc3_ = new TextField();
    _loc3_.defaultTextFormat = this._label_format;
    _loc3_.autoSize = TextFieldAutoSize.LEFT;
    _loc3_.text = "FR:";
    _loc3_.x = 24;
    _loc3_.y = 2;
    _loc3_.selectable = false;
    this._top_bar.addChild(_loc3_);
    this._fps_tf = new TextField();
    this._fps_tf.defaultTextFormat = this._data_format;
    this._fps_tf.autoSize = TextFieldAutoSize.LEFT;
    this._fps_tf.x = _loc3_.x + 16;
    this._fps_tf.y = _loc3_.y;
    this._fps_tf.selectable = false;
    this._top_bar.addChild(this._fps_tf);
    _loc4_ = new TextField();
    _loc4_.defaultTextFormat = this._label_format;
    _loc4_.autoSize = TextFieldAutoSize.LEFT;
    _loc4_.text = "A:";
    _loc4_.x = 81;
    _loc4_.y = 2;
    _loc4_.selectable = false;
    this._top_bar.addChild(_loc4_);
    this._afps_tf = new TextField();
    this._afps_tf.defaultTextFormat = this._data_format;
    this._afps_tf.autoSize = TextFieldAutoSize.LEFT;
    this._afps_tf.x = _loc4_.x + 12;
    this._afps_tf.y = _loc4_.y;
    this._afps_tf.selectable = false;
    this._top_bar.addChild(this._afps_tf);
    this._min_max_btn = new Sprite();
    this._min_max_btn.x = DebugStats._WIDTH - 8;
    this._min_max_btn.y = 7;
    this._min_max_btn.graphics.beginFill(0, 0);
    this._min_max_btn.graphics.lineStyle(1, 15724527, 1, true);
    this._min_max_btn.graphics.drawRect(-4, -4, 8, 8);
    this._min_max_btn.graphics.moveTo(-3, 2);
    this._min_max_btn.graphics.lineTo(3, 2);
    this._min_max_btn.buttonMode = true;
    this._min_max_btn.addEventListener(MouseEvent.CLICK, $m(this, "_onMinMaxBtnClick"));
    this._top_bar.addChild(this._min_max_btn);
  }

  _initBottomBar(): void {
    var _loc1_: Shape = null;
    var _loc2_: TextField = null;
    var _loc3_: TextField = null;
    this._btm_bar = new Sprite();
    this._btm_bar.graphics.beginFill(0, 0.2);
    this._btm_bar.graphics.drawRect(0, 0, DebugStats._WIDTH, 21);
    this.addChild(this._btm_bar);
    this._btm_bar_hit = new Sprite();
    this._btm_bar_hit.graphics.beginFill(16763904, 0);
    this._btm_bar_hit.graphics.drawRect(0, 1, DebugStats._WIDTH, 20);
    this.addChild(this._btm_bar_hit);
    _loc1_ = new Shape();
    _loc1_.graphics.beginFill(DebugStats._MEM_COL);
    _loc1_.graphics.drawRect(5, 4, 4, 4);
    _loc1_.graphics.beginFill(DebugStats._POLY_COL);
    _loc1_.graphics.drawRect(5, 14, 4, 4);
    this._btm_bar.addChild(_loc1_);
    _loc2_ = new TextField();
    _loc2_.defaultTextFormat = this._label_format;
    _loc2_.autoSize = TextFieldAutoSize.LEFT;
    _loc2_.text = "RAM:";
    _loc2_.x = 10;
    _loc2_.y = DebugStats._UPPER_Y;
    _loc2_.selectable = false;
    _loc2_.mouseEnabled = false;
    this._btm_bar.addChild(_loc2_);
    this._ram_tf = new TextField();
    this._ram_tf.defaultTextFormat = this._data_format;
    this._ram_tf.autoSize = TextFieldAutoSize.LEFT;
    this._ram_tf.x = _loc2_.x + 31;
    this._ram_tf.y = _loc2_.y;
    this._ram_tf.selectable = false;
    this._ram_tf.mouseEnabled = false;
    this._btm_bar.addChild(this._ram_tf);
    _loc3_ = new TextField();
    _loc3_.defaultTextFormat = this._label_format;
    _loc3_.autoSize = TextFieldAutoSize.LEFT;
    _loc3_.text = "POLY:";
    _loc3_.x = 10;
    _loc3_.y = DebugStats._LOWER_Y;
    _loc3_.selectable = false;
    _loc3_.mouseEnabled = false;
    this._btm_bar.addChild(_loc3_);
    this._poly_tf = new TextField();
    this._poly_tf.defaultTextFormat = this._data_format;
    this._poly_tf.autoSize = TextFieldAutoSize.LEFT;
    this._poly_tf.x = _loc3_.x + 31;
    this._poly_tf.y = _loc3_.y;
    this._poly_tf.selectable = false;
    this._poly_tf.mouseEnabled = false;
    this._btm_bar.addChild(this._poly_tf);
  }

  _initDiagrams(): void {
    this._dia_bmp = new BitmapData(DebugStats._WIDTH, DebugStats._MAX_HEIGHT - 40, true, 0);
    this._diagram = new Sprite();
    this._diagram.graphics.beginBitmapFill(this._dia_bmp);
    this._diagram.graphics.drawRect(0, 0, this._dia_bmp.width, this._dia_bmp.height);
    this._diagram.graphics.endFill();
    this._diagram.y = 17;
    this.addChild(this._diagram);
    this._diagram.graphics.lineStyle(1, 16777215, 0.03);
    this._diagram.graphics.moveTo(0, 0);
    this._diagram.graphics.lineTo(DebugStats._WIDTH, 0);
    this._diagram.graphics.moveTo(0, Math.floor(this._dia_bmp.height / 2));
    this._diagram.graphics.lineTo(DebugStats._WIDTH, Math.floor(this._dia_bmp.height / 2));
    this._fps_bar = new Shape();
    this._fps_bar.graphics.beginFill(16777215);
    this._fps_bar.graphics.drawRect(0, 0, DebugStats._WIDTH, 4);
    this._fps_bar.x = 0;
    this._fps_bar.y = 16;
    this.addChild(this._fps_bar);
    this._afps_bar = new Shape();
    this._afps_bar.graphics.lineStyle(1, 3377373, 1, false, LineScaleMode.NORMAL, CapsStyle.SQUARE);
    this._afps_bar.graphics.lineTo(0, 4);
    this._afps_bar.y = this._fps_bar.y;
    this.addChild(this._afps_bar);
    this._lfps_bar = new Shape();
    this._lfps_bar.graphics.lineStyle(1, 16711680, 1, false, LineScaleMode.NORMAL, CapsStyle.SQUARE);
    this._lfps_bar.graphics.lineTo(0, 4);
    this._lfps_bar.y = this._fps_bar.y;
    this.addChild(this._lfps_bar);
    this._hfps_bar = new Shape();
    this._hfps_bar.graphics.lineStyle(1, 65280, 1, false, LineScaleMode.NORMAL, CapsStyle.SQUARE);
    this._hfps_bar.graphics.lineTo(0, 4);
    this._hfps_bar.y = this._fps_bar.y;
    this.addChild(this._hfps_bar);
    this._mem_points = [];
    this._mem_graph = new Shape();
    this._mem_graph.y = this._diagram.y + this._diagram.height;
    this.addChildAt(this._mem_graph, 0);
  }

  _initInteraction(): void {
    this._top_bar.addEventListener(MouseEvent.MOUSE_DOWN, $m(this, "_onTopBarMouseDown"));
    if (this._enable_reset) {
      this._btm_bar.mouseEnabled = false;
      this._btm_bar_hit.addEventListener(MouseEvent.CLICK, $m(this, "_onCountersClick_reset"));
      this._afps_tf.addEventListener(MouseEvent.MOUSE_UP, $m(this, "_onAverageFpsClick_reset"), false, 1);
    }
    if (this._enable_mod_fr) {
      this._diagram.addEventListener(MouseEvent.CLICK, $m(this, "_onDiagramClick"));
    }
  }

  _redrawWindow(): void {
    var _loc1_: number = NaN;
    _loc1_ = !!this._minimized ? Number(Number(DebugStats._MIN_HEIGHT)) : Number(Number(DebugStats._MAX_HEIGHT));
    if (!this._transparent) {
      this.graphics.clear();
      this.graphics.beginFill(0, 0.6);
      this.graphics.drawRect(0, 0, DebugStats._WIDTH, _loc1_);
    }
    this._min_max_btn.rotation = !!this._minimized ? Number(Number(180)) : Number(Number(0));
    this._btm_bar.y = _loc1_ - 21;
    this._btm_bar_hit.y = this._btm_bar.y;
    this._diagram.visible = !this._minimized;
    this._mem_graph.visible = !this._minimized;
    this._fps_bar.visible = this._minimized;
    this._afps_bar.visible = this._minimized;
    this._lfps_bar.visible = this._minimized;
    this._hfps_bar.visible = this._minimized;
    if (!this._minimized) {
      this._redrawMemGraph();
    }
  }

  _redrawStats(): void {
    var _loc1_: number = 0;
    this._fps_tf.text = this._fps.toString().concat("/", this.stage.frameRate);
    this._afps_tf.text = Math.round(this._avg_fps).toString();
    this._ram_tf.text = this._getRamString(this._ram).concat(" / ", this._getRamString(this._max_ram));
    this._dia_bmp.scroll(1, 0);
    this._poly_tf.text = "n/a (no view)";
    _loc1_ = int(this._dia_bmp.height - Math.floor(this._fps / this.stage.frameRate * this._dia_bmp.height));
    this._dia_bmp.setPixel32(1, _loc1_, 4294967295);
    _loc1_ = int(this._dia_bmp.height - Math.floor(this._avg_fps / this.stage.frameRate * this._dia_bmp.height));
    this._dia_bmp.setPixel32(1, _loc1_, 4281580543);
    if (this._minimized) {
      this._fps_bar.scaleX = Math.min(1, this._fps / this.stage.frameRate);
      this._afps_bar.x = Math.min(1, this._avg_fps / this.stage.frameRate) * DebugStats._WIDTH;
      this._lfps_bar.x = Math.min(1, this._min_fps / this.stage.frameRate) * DebugStats._WIDTH;
      this._hfps_bar.x = Math.min(1, this._max_fps / this.stage.frameRate) * DebugStats._WIDTH;
    }
    else if (this._updates % 5 == 0) {
      this._redrawMemGraph();
    }
    this._mem_graph.x = this._updates % 5;
    ++this._updates;
  }

  _redrawMemGraph(): void {
    var _loc1_: number = 0;
    var _loc2_: Graphics = null;
    var _loc3_: number = 0;
    this._mem_graph.scaleY = 1;
    _loc2_ = this._mem_graph.graphics;
    _loc2_.clear();
    _loc2_.lineStyle(0.5, DebugStats._MEM_COL, 1, true, LineScaleMode.NONE);
    _loc2_.moveTo(5 * (this._mem_points.length - 1), -this._mem_points[this._mem_points.length - 1]);
    _loc1_ = this._mem_points.length - 1;
    while (_loc1_ >= 0) {
      if (this._mem_points[_loc1_ + 1] == 0 || this._mem_points[_loc1_] == 0) {
        _loc2_.moveTo(_loc1_ * 5, -this._mem_points[_loc1_]);
      }
      else {
        _loc2_.lineTo(_loc1_ * 5, -this._mem_points[_loc1_]);
        if (this._mem_points[_loc1_] > _loc3_) {
          _loc3_ = Number(this._mem_points[_loc1_]);
        }
      }
      _loc1_--;
    }
    this._mem_graph.scaleY = this._dia_bmp.height / _loc3_;
  }

  _getRamString(param1: number): string {
    param1 = +param1;
    var _loc2_: string = "B";
    if (param1 > 1048576) {
      param1 /= 1048576;
      _loc2_ = "M";
    }
    else if (param1 > 1024) {
      param1 /= 1024;
      _loc2_ = "K";
    }
    return param1.toFixed(1) + _loc2_;
  }

  _reset(): void {
    var _loc1_: number = 0;
    this._updates = 0;
    this._num_frames = 0;
    this._min_fps = uint(int.MAX_VALUE);
    this._max_fps = 0;
    this._avg_fps = 0;
    this._fps_sum = 0;
    this._max_ram = 0;
    _loc1_ = 0;
    while (_loc1_ < DebugStats._WIDTH / 5) {
      this._mem_points[_loc1_] = 0;
      _loc1_++;
    }
    if (this._mean_data) {
      _loc1_ = 0;
      while (_loc1_ < this._mean_data.length) {
        this._mean_data[_loc1_] = 0;
        _loc1_++;
      }
    }
    this._mem_graph.graphics.clear();
    this._dia_bmp.fillRect(this._dia_bmp.rect, 0);
  }

  _endDrag(): void {
    if (this.x < -DebugStats._WIDTH) {
      this.x = -(DebugStats._WIDTH - 20);
    }
    else if (this.x > this.stage.stageWidth) {
      this.x = this.stage.stageWidth - 20;
    }
    if (this.y < 0) {
      this.y = 0;
    }
    else if (this.y > this.stage.stageHeight) {
      this.y = this.stage.stageHeight - 15;
    }
    this.x = Math.round(this.x);
    this.y = Math.round(this.y);
    this._dragging = false;
    this.stage.removeEventListener(Event.MOUSE_LEAVE, $m(this, "_onMouseUpOrLeave"));
    this.stage.removeEventListener(MouseEvent.MOUSE_UP, $m(this, "_onMouseUpOrLeave"));
    this.stage.removeEventListener(MouseEvent.MOUSE_MOVE, $m(this, "_onMouseMove"));
  }

  _onAddedToStage(param1: Event): void {
    this._timer.start();
    this.addEventListener(Event.ENTER_FRAME, $m(this, "_onEnterFrame"));
  }

  _onRemovedFromStage(param1: Event): void {
    this._timer.stop();
    this.removeEventListener(Event.ENTER_FRAME, $m(this, "_onTimer"));
  }

  _onTimer(param1: Event): void {
    this._ram = System.totalMemory;
    if (this._ram > this._max_ram) {
      this._max_ram = this._ram;
    }
    if (this._updates % 5 == 0) {
      this._mem_points.unshift(this._ram / 1024);
      this._mem_points.pop();
    }
    this._redrawStats();
  }

  _onEnterFrame(param1: Event): void {
    var _loc2_: number = getTimer() - this._last_frame_timestamp;
    this._fps = uint(Math.floor(1000 / _loc2_));
    this._fps_sum += this._fps;
    if (this._fps > this._max_fps) {
      this._max_fps = this._fps;
    }
    else if (this._fps != 0 && this._fps < this._min_fps) {
      this._min_fps = this._fps;
    }
    if (this._mean_data) {
      this._mean_data.push(this._fps);
      this._fps_sum = uint(this._fps_sum - Number(this._mean_data.shift()));
      this._avg_fps = this._fps_sum / this._mean_data_length;
    }
    else {
      ++this._num_frames;
      this._avg_fps = this._fps_sum / this._num_frames;
    }
    this._last_frame_timestamp = getTimer();
  }

  _onDiagramClick(param1: MouseEvent): void {
    this.stage.frameRate -= Math.floor((this._diagram.mouseY - this._dia_bmp.height / 2) / 5);
  }

  _onAverageFpsClick_reset(param1: MouseEvent): void {
    var _loc2_: number = 0;
    if (!this._dragging) {
      this._num_frames = 0;
      this._fps_sum = 0;
      if (this._mean_data) {
        _loc2_ = 0;
        while (_loc2_ < this._mean_data.length) {
          this._mean_data[_loc2_] = 0;
          _loc2_++;
        }
      }
    }
  }

  _onCountersClick_reset(param1: MouseEvent): void {
    this._reset();
  }

  _onMinMaxBtnClick(param1: MouseEvent): void {
    this._minimized = !this._minimized;
    this._redrawWindow();
  }

  _onTopBarMouseDown(param1: MouseEvent): void {
    this._drag_dx = this.mouseX;
    this._drag_dy = this.mouseY;
    this.stage.addEventListener(MouseEvent.MOUSE_MOVE, $m(this, "_onMouseMove"));
    this.stage.addEventListener(MouseEvent.MOUSE_UP, $m(this, "_onMouseUpOrLeave"));
    this.stage.addEventListener(Event.MOUSE_LEAVE, $m(this, "_onMouseUpOrLeave"));
  }

  _onMouseMove(param1: MouseEvent): void {
    this._dragging = true;
    this.x = this.stage.mouseX - this._drag_dx;
    this.y = this.stage.mouseY - this._drag_dy;
  }

  _onMouseUpOrLeave(param1: Event): void {
    this._endDrag();
  }

}
$class(DebugStats, "com.pickgliss.debug.DebugStats", {
  fields(this: DebugStats) {
    this._timer ??= null;
    this._last_frame_timestamp ??= NaN;
    this._fps ??= 0;
    this._ram ??= NaN;
    this._max_ram ??= NaN;
    this._min_fps ??= 0;
    this._avg_fps ??= NaN;
    this._max_fps ??= 0;
    this._tfaces ??= 0;
    this._rfaces ??= 0;
    this._num_frames ??= 0;
    this._fps_sum ??= 0;
    this._top_bar ??= null;
    this._btm_bar ??= null;
    this._btm_bar_hit ??= null;
    this._data_format ??= null;
    this._label_format ??= null;
    this._fps_bar ??= null;
    this._afps_bar ??= null;
    this._lfps_bar ??= null;
    this._hfps_bar ??= null;
    this._diagram ??= null;
    this._dia_bmp ??= null;
    this._mem_points ??= null;
    this._mem_graph ??= null;
    this._updates ??= 0;
    this._min_max_btn ??= null;
    this._fps_tf ??= null;
    this._afps_tf ??= null;
    this._ram_tf ??= null;
    this._poly_tf ??= null;
    this._drag_dx ??= NaN;
    this._drag_dy ??= NaN;
    this._dragging ??= false;
    this._mean_data ??= null;
    this._mean_data_length ??= 0;
    this._enable_reset ??= false;
    this._enable_mod_fr ??= false;
    this._transparent ??= false;
    this._minimized ??= false;
  },
  describe: "a:fps:int:readonly",
});
