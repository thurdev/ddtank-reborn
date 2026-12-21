// Gerado de `quest/TaskPannelStripView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { ClassUtils } from "../com/pickgliss/utils/ClassUtils";
import { PositionUtils } from "../ddt/utils/PositionUtils";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../ddt/manager/SoundManager";
import { TaskManager } from "../ddt/manager/TaskManager";
import { TaskEvent } from "../ddt/events/TaskEvent";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { TaskMainFrame } from "./TaskMainFrame";
import type { ScaleFrameImage } from "../com/pickgliss/ui/image/ScaleFrameImage";
import type { QuestInfo } from "../ddt/data/quest/QuestInfo";
import type { FilterFrameText } from "../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class TaskPannelStripView extends Sprite {
  declare _bg: ScaleFrameImage;
  declare _info: QuestInfo;
  declare _status: string;
  declare titleField: FilterFrameText;
  declare bmpNEW: MovieClip;
  declare bmpOK: Bitmap;
  declare bmpRecommond: Bitmap;
  declare _light: Bitmap;
  declare _style: number;

  static readonly THIS_HEIGHT: number = 37;
  static readonly THIS_WIDTH: number = 214;

  constructor(param1: QuestInfo) {
    super();
    $init(this);
    this._info = param1;
    this.initView();
    this.addEvent();
  }

  set status(param1: string) {
    if (param1 == this._status) {
      return;
    }
    this._status = param1;
    this.update();
  }

  get isHovered(): boolean {
    return this._status == "hover";
  }

  get isSelected(): boolean {
    return this._status == "active";
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creat("core.quest.MCQuestItemBG");
    this._bg.setFrame(1);
    this.addChild(this._bg);
    this._light = ComponentFactory.Instance.creatBitmap("asset.core.quest.QuestItemLight");
    this.addChild(this._light);
    this._light.visible = false;
    this.titleField = ComponentFactory.Instance.creat("core.quest.QuestItemTitleNormal");
    this.addChild(this.titleField);
    this.mouseChildren = false;
    this.buttonMode = true;
    this.bmpNEW = $as(ClassUtils.CreatInstance("asset.quest.newMovie"), MovieClip);
    this.bmpNEW.visible = false;
    this.addChild(this.bmpNEW);
    PositionUtils.setPos(this.bmpNEW, "quest.bmpNEWPosForStrip");
    this.bmpOK = ComponentFactory.Instance.creat("asset.core.quest.textImg.OK");
    this.bmpOK.visible = false;
    this.addChild(this.bmpOK);
    this.bmpRecommond = ComponentFactory.Instance.creatBitmap("asset.core.quest.recommend");
    this.bmpRecommond.rotation = 15;
    this.bmpRecommond.smoothing = true;
    this.bmpRecommond.visible = false;
    this.addChild(this.bmpRecommond);
    this.titleField.text = this._info.Title;
    this.status = "normal";
    this.update();
  }

  set taskStyle(param1: number) {
    param1 |= 0;
    this._style = param1;
  }

  get info(): QuestInfo {
    return this._info;
  }

  addEvent(): void {
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__onRollOver"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__onRollOut"));
    this.addEventListener(MouseEvent.CLICK, $m(this, "__onClick"));
  }

  removeEvent(): void {
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__onRollOver"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__onRollOut"));
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__onClick"));
  }

  update(): void {
    if (this._info.isCompleted) {
      this.bmpOK.visible = true;
    }
    else {
      this.bmpOK.visible = false;
      if (this._info.StarLev == 1) {
        this.bmpRecommond.visible = true;
      }
      else {
        this.bmpRecommond.visible = false;
        if (this._info.data && this._info.data.isNew) {
          if (this.bmpNEW.visible == false) {
            this.bmpNEW.visible = true;
            this.bmpNEW.gotoAndPlay(1);
          }
        }
        else {
          this.bmpNEW.visible = false;
        }
      }
    }
    if (this._info.data && this._info.data.quality > 1) {
      this.titleField.setFrame(3);
    }
    else {
      this.titleField.setFrame(1);
    }
    if (this.isSelected) {
      this._bg.setFrame(3);
      if (this._info.data && this._info.data.quality > 1) {
        this.titleField.setFrame(4);
      }
      else {
        this.titleField.setFrame(2);
      }
      this._light.visible = false;
    }
    else if (this.isHovered) {
      this._light.visible = true;
    }
    else {
      this._bg.setFrame(this._style);
      this._light.visible = false;
    }
  }

  __onRollOver(param1: MouseEvent): void {
    if (this.isSelected) {
      return;
    }
    this.status = "hover";
  }

  __onRollOut(param1: MouseEvent): void {
    if (this.isSelected) {
      return;
    }
    this.status = "normal";
  }

  __onClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    TaskManager.MainFrame.currentNewCateView = null;
    this._info.data.isNew = false;
    this._active();
  }

  _active(): void {
    TaskManager.jumpToQuest(this._info);
    if (this.isSelected) {
      return;
    }
    this.dispatchEvent(new TaskEvent(TaskEvent.CHANGED, this._info, this._info.data));
    this.status = "active";
  }

  _deactive(): void {
    if (this.isSelected) {
      this.status = "normal";
    }
  }

  onShow(): void {
    this.bmpNEW.gotoAndPlay(1);
  }

  active(): void {
    this._active();
  }

  deactive(): void {
    this._deactive();
  }

  get width(): number {
    return TaskPannelStripView.THIS_WIDTH;
  }

  get height(): number {
    return TaskPannelStripView.THIS_HEIGHT;
  }

  dispose(): void {
    this.removeEvent();
    this._info = null;
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this.titleField) {
      ObjectUtils.disposeObject(this.titleField);
    }
    this.titleField = null;
    if (this.bmpNEW) {
      ObjectUtils.disposeObject(this.bmpNEW);
    }
    this.bmpNEW = null;
    if (this.bmpOK) {
      ObjectUtils.disposeObject(this.bmpOK);
    }
    this.bmpOK = null;
    if (this.bmpRecommond) {
      ObjectUtils.disposeObject(this.bmpRecommond);
    }
    this.bmpRecommond = null;
    if (this._light) {
      ObjectUtils.disposeObject(this._light);
    }
    this._light = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  set width(value: any) { super.width = value; }
  set height(value: any) { super.height = value; }
}
$class(TaskPannelStripView, "quest.TaskPannelStripView", {
  fields(this: TaskPannelStripView) {
    this._bg ??= null;
    this._info ??= null;
    this._status ??= null;
    this.titleField ??= null;
    this.bmpNEW ??= null;
    this.bmpOK ??= null;
    this.bmpRecommond ??= null;
    this._light ??= null;
    this._style ??= 0;
    this._style = TaskMainFrame.NORMAL;
  },
  describe: "a:status:String:writeonly;a:taskStyle:int:writeonly;a:info:ddt.data.quest::QuestInfo:readonly;a:width:Number:readonly;a:height:Number:readonly",
});
