// Gerado de `fightLib/view/LessonButton.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, $is, $m, $statics, $vectorOf } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { EffectManager } from "../../com/pickgliss/effect/EffectManager";
import { EffectTypes } from "../../com/pickgliss/effect/EffectTypes";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { AddMovieEffect } from "../../com/pickgliss/effect/AddMovieEffect";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { Event } from "@ddt/flash/events/Event";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { IEffect } from "../../com/pickgliss/effect/IEffect";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { Point } from "@ddt/flash/geom/Point";
import type { Graphics } from "@ddt/flash/display/Graphics";

export class LessonButton extends Sprite {
  declare _type: number;
  declare _enabled: boolean;
  declare _background: DisplayObject;
  declare _icon: DisplayObject;
  declare _label: DisplayObject;
  declare _hitShape: Sprite;
  declare _lastIcon: DisplayObject;
  declare _lastLabel: DisplayObject;
  declare _labelString: string;
  declare _iconString: string;
  declare _shine: boolean;
  declare _selected: boolean;
  declare _shineEffect: IEffect;
  declare _selectedBitmap: Bitmap;
  declare _mesIdx: string;

  declare static hitCommands: number[];
  declare static hitCoords: number[];
  static readonly SelectedLesson: string = "SelectedLesson";

  constructor() {
    super();
    $init(this);
    this.configUI();
    this.addEvent();
  }

  static createShineEffect(param1: LessonButton): IEffect {
    var _loc2_: Point = ComponentFactory.Instance.creatCustomObject("fightLib.Lessons.LessonShinePosition");
    return EffectManager.Instance.creatEffect(EffectTypes.ADD_MOVIE_EFFECT, param1, "fightLib.Lessons.LessonShine", _loc2_);
  }

  dispose(): void {
    this.removeEvent();
    if (this._background) {
      ObjectUtils.disposeObject(this._background);
      this._background = null;
    }
    if (this._hitShape) {
      ObjectUtils.disposeObject(this._hitShape);
      this._hitShape = null;
    }
    if (this._icon) {
      ObjectUtils.disposeObject(this._icon);
      this._icon = null;
    }
    if (this._label) {
      ObjectUtils.disposeObject(this._label);
      this._label = null;
    }
    if (this._lastIcon) {
      ObjectUtils.disposeObject(this._lastIcon);
      this._lastIcon = null;
    }
    if (this._selectedBitmap) {
      ObjectUtils.disposeObject(this._selectedBitmap);
      this._selectedBitmap = null;
    }
    if (this._shineEffect) {
      EffectManager.Instance.removeEffect(this._shineEffect);
      this._shineEffect = null;
    }
  }

  set mesIdx(param1: string) {
    this._mesIdx = param1;
  }

  get mesIdx(): string {
    return this._mesIdx;
  }

  get enabled(): boolean {
    return this._enabled;
  }

  set enabled(param1: boolean) {
    if (this._enabled != param1) {
      this._enabled = param1;
      if (this._enabled) {
        this.setIcon(ComponentFactory.Instance.creatBitmap(this._iconString));
        this.setLabel(ComponentFactory.Instance.creatBitmap(this._labelString));
        this.filters = null;
      }
      else {
        this.filters = ComponentFactory.Instance.creatFilters("grayFilter");
        if (!this._iconString) {
          this.setIcon(ComponentFactory.Instance.creatBitmap("fightLib.Lessons.icon.Disenable"));
          this.setLabel(ComponentFactory.Instance.creatBitmap("fightLib.Lessons.label.Disenable"));
        }
        if (this._shine) {
          this.shine = false;
        }
        if (this._selected) {
          this.selected = false;
        }
      }
      this.drawHit();
    }
  }

  set icon(param1: string) {
    this._iconString = param1;
    this.setIcon(ComponentFactory.Instance.creatBitmap(param1));
  }

  get icon(): string {
    return this._iconString;
  }

  set label(param1: string) {
    this._labelString = param1;
    this.setLabel(ComponentFactory.Instance.creatBitmap(param1));
  }

  get label(): string {
    return this._labelString;
  }

  get type(): number {
    return this._type;
  }

  set type(param1: number) {
    param1 |= 0;
    this._type = param1;
    this.drawHit();
  }

  get selected(): boolean {
    return this._selected;
  }

  set selected(param1: boolean) {
    if (this._selected != param1) {
      this._selected = param1;
      this._selectedBitmap.visible = this._selected;
    }
  }

  get shine(): boolean {
    return this._shine;
  }

  set shine(param1: boolean) {
    var _loc2_: DisplayObject = null;
    if (this._shine != param1) {
      this._shine = param1;
      if (this._shine) {
        if (this._enabled) {
          this._shineEffect.play();
        }
      }
      else {
        this._shineEffect.stop();
        for (_loc2_ of $each((this._shineEffect as AddMovieEffect).movie)) {
          if ($is(_loc2_, MovieClip)) {
            (_loc2_ as MovieClip).gotoAndStop(1);
          }
        }
      }
    }
  }

  setIcon(param1: DisplayObject): void {
    var _loc2_: DisplayObject = this._icon;
    this._icon = param1;
    if (this._icon) {
      this.addChildAt(this._icon, 0);
    }
    if (_loc2_ && _loc2_ != this._icon) {
      ObjectUtils.disposeObject(_loc2_);
    }
  }

  setLabel(param1: DisplayObject): void {
    var _loc2_: DisplayObject = this._label;
    this._label = param1;
    if (this._label) {
      this.addChild(this._label);
    }
    if (this._icon) {
      this._label.x = this._icon.x + this._icon.width - this._label.width;
      this._label.y = this._icon.y + this._icon.height - this._label.height;
    }
    if (_loc2_ && _loc2_ != this._label) {
      ObjectUtils.disposeObject(_loc2_);
    }
  }

  configUI(): void {
    this._hitShape = new Sprite();
    this._hitShape.buttonMode = true;
    this.addChild(this._hitShape);
    this._shineEffect = LessonButton.createShineEffect(this);
    this._selectedBitmap = ComponentFactory.Instance.creatBitmap("fightLib.Lessons.lesson.Selected");
    this.addChildAt(this._selectedBitmap, 0);
    this.drawHit();
  }

  __mouseOver(param1: MouseEvent): void {
    if (!this._selected && this._type > 0) {
      this._selectedBitmap.visible = true;
    }
  }

  __mouseOut(param1: MouseEvent): void {
    if (this._selectedBitmap.visible && !this._selected) {
      this._selectedBitmap.visible = false;
    }
  }

  addEvent(): void {
    this._hitShape.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__mouseOver"));
    this._hitShape.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__mouseOut"));
    this._hitShape.addEventListener(MouseEvent.CLICK, $m(this, "__clicked"));
  }

  removeEvent(): void {
    this._hitShape.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__mouseOver"));
    this._hitShape.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__mouseOut"));
    this._hitShape.removeEventListener(MouseEvent.CLICK, $m(this, "__clicked"));
  }

  drawHit(): void {
    var _loc1_: Graphics = this._hitShape.graphics;
    _loc1_.clear();
    if (this._type > 0) {
      _loc1_.beginFill(16777215 * Math.random(), 0);
      _loc1_.drawPath(LessonButton.hitCommands, LessonButton.hitCoords);
      _loc1_.endFill();
    }
  }

  __clicked(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._enabled) {
      this.dispatchEvent(new Event(LessonButton.SelectedLesson));
    }
    else if (this._mesIdx) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.fightLib.Lesson.Message" + this._mesIdx));
    }
  }

}
$class(LessonButton, "fightLib.view.LessonButton", {
  implements: [Disposeable],
  fields(this: LessonButton) {
    this._type = -1;
    this._enabled = true;
    this._background ??= null;
    this._icon ??= null;
    this._label ??= null;
    this._hitShape ??= null;
    this._lastIcon ??= null;
    this._lastLabel ??= null;
    this._labelString ??= null;
    this._iconString ??= null;
    this._shine ??= false;
    this._selected = false;
    this._shineEffect ??= null;
    this._selectedBitmap ??= null;
    this._mesIdx ??= null;
  },
  describe: "a:mesIdx:String:readwrite;a:enabled:Boolean:readwrite;a:icon:String:readwrite;a:label:String:readwrite;a:type:int:readwrite;a:selected:Boolean:readwrite;a:shine:Boolean:readwrite",
});
$statics(LessonButton, ["hitCommands","hitCoords"], () => {
  LessonButton.hitCommands = $vectorOf([1, 2, 2, 2, 2, 2]);
  LessonButton.hitCoords = $vectorOf([52, 1, 115, 3, 117, 21, 91, 94, 24, 88, 20, 67]);
});
