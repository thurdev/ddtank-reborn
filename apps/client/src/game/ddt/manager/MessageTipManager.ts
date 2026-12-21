// Gerado de `ddt/manager/MessageTipManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { UICreatShortcut } from "../../com/pickgliss/ui/UICreatShortcut";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { AntiAliasType } from "@ddt/flash/text/AntiAliasType";
import { TweenMax } from "../../com/greensock/TweenMax";
import { Quint } from "../../com/greensock/easing/Quint";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { LanguageMgr } from "./LanguageMgr";
import { ItemManager } from "./ItemManager";
import { GameManager } from "../../game/GameManager";
import { BaseCell } from "../../bagAndInfo/cell/BaseCell";
import { Shape } from "@ddt/flash/display/Shape";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { Matrix } from "@ddt/flash/geom/Matrix";
import { ColorMatrixFilter } from "@ddt/flash/filters/ColorMatrixFilter";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { ItemTemplateInfo } from "../data/goods/ItemTemplateInfo";
import type { Living } from "../../game/model/Living";
import type { Graphics } from "@ddt/flash/display/Graphics";

export class MessageTipManager {
  declare _messageTip: Sprite;
  declare _tipString: string;
  declare _tipText: FilterFrameText;
  declare _tipBg: DisplayObject;
  declare _isPlaying: boolean;
  declare _currentType: number;
  declare _ghostPropContent: PropMessageHolder;
  declare _emptyGridContent: EmptyGridMsgHolder;
  declare _autoUsePropContent: AutoUsePropMessage;
  declare _tipContainer: Sprite;
  declare _duration: number;

  static instance: MessageTipManager = null;

  constructor() {
    $init(this);
    this._tipContainer = new Sprite();
    this._tipContainer.mouseChildren = this._tipContainer.mouseEnabled = false;
    this._tipContainer.y = StageReferance.stageHeight >> 1;
    this._messageTip = new Sprite();
    this._tipBg = UICreatShortcut.creatAndAdd("core.Scale9CornerImage23", this._tipContainer);
    this._tipText = UICreatShortcut.creatAndAdd("core.messageTip.TipText", this._messageTip);
    this._tipText.filters = ComponentFactory.Instance.creatFilters("core.messageTip.TipTextFilter_1");
    this._tipText.antiAliasType = AntiAliasType.ADVANCED;
    this._tipText.mouseEnabled = this._messageTip.mouseEnabled = false;
    this._messageTip.mouseChildren = false;
    this._ghostPropContent = new PropMessageHolder();
    this._ghostPropContent.x = 130;
    this._ghostPropContent.y = 10;
    this._emptyGridContent = new EmptyGridMsgHolder();
    this._emptyGridContent.x = 130;
    this._emptyGridContent.y = 10;
    this._autoUsePropContent = new AutoUsePropMessage();
    this._autoUsePropContent.x = 130;
    this._autoUsePropContent.y = 10;
  }

  static getInstance(): MessageTipManager {
    if (MessageTipManager.instance == null) {
      MessageTipManager.instance = new MessageTipManager();
    }
    return MessageTipManager.instance;
  }

  get currentType(): number {
    return this._currentType;
  }

  get isPlaying(): boolean {
    return this._isPlaying;
  }

  setContent(param1: string): DisplayObject {
    this.cleanContent();
    this._tipString = param1;
    this._tipText.autoSize = "center";
    this._tipText.text = this._tipString;
    this._tipBg.width = this._tipText.textWidth + 260;
    this._tipBg.height = this._tipText.textHeight + 20;
    this._tipBg.x = StageReferance.stageWidth - this._tipBg.width >> 1;
    this._tipContainer.addChild(this._tipBg);
    this._tipContainer.addChild(this._messageTip);
    return this._tipContainer;
  }

  setGhostPropContent(param1: string): DisplayObject {
    this.cleanContent();
    this._ghostPropContent.setContent(param1);
    this._tipBg.width = this._ghostPropContent.width + 260;
    this._tipBg.height = this._ghostPropContent.height + 20;
    this._tipBg.x = StageReferance.stageWidth - this._tipBg.width >> 1;
    this._ghostPropContent.x = this._tipBg.x + 130;
    this._tipContainer.addChild(this._tipBg);
    this._tipContainer.addChild(this._ghostPropContent);
    return this._tipContainer;
  }

  setFullPropContent(param1: string): DisplayObject {
    this.cleanContent();
    this._emptyGridContent.setContent(param1);
    this._tipBg.width = this._emptyGridContent.width + 260;
    this._tipBg.height = this._emptyGridContent.height + 20;
    this._tipBg.x = StageReferance.stageWidth - this._tipBg.width >> 1;
    this._emptyGridContent.x = this._tipBg.x + 130;
    this._tipContainer.addChild(this._tipBg);
    this._tipContainer.addChild(this._emptyGridContent);
    return this._tipContainer;
  }

  setAutoUsePropContent(param1: string): DisplayObject {
    this.cleanContent();
    this._autoUsePropContent.setContent(param1);
    this._tipBg.width = this._autoUsePropContent.width + 260;
    this._tipBg.height = this._autoUsePropContent.height + 20;
    this._tipBg.x = StageReferance.stageWidth - this._tipBg.width >> 1;
    this._autoUsePropContent.x = this._tipBg.x + 130;
    this._tipContainer.addChild(this._tipBg);
    this._tipContainer.addChild(this._autoUsePropContent);
    return this._tipContainer;
  }

  cleanContent(): void {
    while (this._tipContainer.numChildren > 0) {
      this._tipContainer.removeChildAt(0);
    }
  }

  showTip(param1: DisplayObject, param2: boolean = false, param3: number = 0.3): void {
    param3 = +param3;
    if (!param2 && this._isPlaying) {
      return;
    }
    if (this._tipContainer.parent && this._isPlaying) {
      TweenMax.killChildTweensOf(this._tipContainer.parent);
    }
    this._isPlaying = true;
    this._duration = param3;
    var _loc4_: number = int((StageReferance.stageHeight - param1.height) / 2 - 10);
    TweenMax.fromTo(param1, 0.3, { "y": StageReferance.stageHeight / 2 + 20, "alpha": 0, "ease": $m(Quint, "easeIn"), "onComplete": $m(this, "onTipToCenter"), "onCompleteParams": [param1] }, { "y": _loc4_, "alpha": 1 });
    LayerManager.Instance.addToLayer(param1, LayerManager.STAGE_DYANMIC_LAYER, false, 0, false);
  }

  show(param1: string, param2: number = 0, param3: boolean = false, param4: number = 0.3): void {
    param2 |= 0; param4 = +param4;
    var _loc5_: DisplayObject = null;
    if (!param3 && this._isPlaying) {
      return;
    }
    this._tipString = param1;
    switch (param2) {
      case 1:
        _loc5_ = this.setGhostPropContent(param1);
        break;
      case 2:
        _loc5_ = this.setFullPropContent(param1);
        break;
      case 3:
        _loc5_ = this.setAutoUsePropContent(param1);
        break;
      default:
        _loc5_ = this.setContent(param1);
    }
    this._currentType = param2;
    this.showTip(_loc5_, param3, param4);
  }

  onTipToCenter(param1: DisplayObject): void {
    TweenMax.to(param1, this._duration, { "alpha": 0, "ease": $m(Quint, "easeOut"), "onComplete": $m(this, "hide"), "onCompleteParams": [param1], "delay": 1.2 });
  }

  kill(): void {
    this._isPlaying = false;
    if (this._tipContainer.parent) {
      this._tipContainer.parent.removeChild(this._tipContainer);
    }
    TweenMax.killTweensOf(this._tipContainer);
  }

  hide(param1: DisplayObject): void {
    this._isPlaying = false;
    this._tipString = null;
    if (param1.parent) {
      param1.parent.removeChild(param1);
    }
    TweenMax.killTweensOf(param1);
  }

}
$class(MessageTipManager, "ddt.manager.MessageTipManager", {
  fields(this: MessageTipManager) {
    this._messageTip ??= null;
    this._tipString ??= null;
    this._tipText ??= null;
    this._tipBg ??= null;
    this._isPlaying ??= false;
    this._currentType ??= 0;
    this._ghostPropContent ??= null;
    this._emptyGridContent ??= null;
    this._autoUsePropContent ??= null;
    this._tipContainer ??= null;
    this._duration ??= NaN;
  },
  describe: "a:currentType:int:readonly;a:isPlaying:Boolean:readonly",
});

class EmptyGridMsgHolder extends Sprite {
  declare _textField: FilterFrameText;
  declare _item: PropHolder;

  constructor() {
    super();
    $init(this);
    this.mouseEnabled = false;
    this.mouseChildren = false;
    this._textField = ComponentFactory.Instance.creatComponentByStylename("MessageTip.TextField");
    this._textField.x = 0;
    this._textField.text = LanguageMgr.GetTranslation("tank.MessageTip.EmptyGrid");
    this.addChild(this._textField);
    this._item = new PropHolder();
    this.addChild(this._item);
  }

  setContent(param1: string): void {
    var _loc2_: ItemTemplateInfo = ItemManager.Instance.getTemplateById(int(param1));
    this._item.setInfo(_loc2_);
    this._item.x = this._textField.x + this._textField.width - 4;
  }

}
$class(EmptyGridMsgHolder, "ddt.manager.EmptyGridMsgHolder", {
  fields(this: EmptyGridMsgHolder) {
    this._textField ??= null;
    this._item ??= null;
  },
});

class PropMessageHolder extends Sprite {
  declare _head: HeadHolder;
  declare _textField: FilterFrameText;
  declare _item: PropHolder;

  constructor() {
    super();
    $init(this);
    this.mouseEnabled = false;
    this.mouseChildren = false;
    this._head = new HeadHolder();
    this.addChild(this._head);
    this._textField = ComponentFactory.Instance.creatComponentByStylename("MessageTip.TextField");
    this._textField.text = LanguageMgr.GetTranslation("tank.MessageTip.GhostProp");
    this.addChild(this._textField);
    this._item = new PropHolder();
    this.addChild(this._item);
  }

  setContent(param1: string): void {
    var _loc2_: any[] = param1.split("|");
    var _loc3_: Living = GameManager.Instance.Current.findLiving(_loc2_[0]);
    this._head.setInfo(_loc3_);
    var _loc4_: ItemTemplateInfo = ItemManager.Instance.getTemplateById(_loc2_[1]);
    this._item.setInfo(_loc4_);
    this._textField.x = this._head.width - 3;
    this._item.x = this._textField.x + this._textField.width - 4;
  }

}
$class(PropMessageHolder, "ddt.manager.PropMessageHolder", {
  fields(this: PropMessageHolder) {
    this._head ??= null;
    this._textField ??= null;
    this._item ??= null;
  },
});

class AutoUsePropMessage extends Sprite {
  declare _head: HeadHolder;
  declare _textField: FilterFrameText;
  declare _item: PropHolder;

  constructor() {
    super();
    $init(this);
    this.mouseEnabled = false;
    this.mouseChildren = false;
    this._head = new HeadHolder(false);
    this.addChild(this._head);
    this._textField = ComponentFactory.Instance.creatComponentByStylename("MessageTip.TextField");
    this.addChild(this._textField);
    this._item = new PropHolder();
    this.addChild(this._item);
  }

  setContent(param1: string): void {
    var _loc2_: Living = null;
    _loc2_ = GameManager.Instance.Current.findLiving(int(param1));
    this._head.setInfo(_loc2_);
    var _loc3_: ItemTemplateInfo = ItemManager.Instance.getTemplateById(10029);
    this._item.setInfo(_loc3_);
    this._textField.x = this._head.width - 3;
    this._textField.text = _loc2_.name + LanguageMgr.GetTranslation("tank.MessageTip.AutoGuide");
    this._item.x = this._textField.x + this._textField.width - 4;
  }

}
$class(AutoUsePropMessage, "ddt.manager.AutoUsePropMessage", {
  fields(this: AutoUsePropMessage) {
    this._head ??= null;
    this._textField ??= null;
    this._item ??= null;
  },
});

class PropHolder extends Sprite {
  declare _itemCell: BaseCell;
  declare _fore: DisplayObject;
  declare _nameField: FilterFrameText;

  constructor() {
    super();
    $init(this);
    this._itemCell = new BaseCell(ComponentFactory.Instance.creatBitmap("asset.game.smallplayer.back"), null, false, false);
    this.addChild(this._itemCell);
    this._fore = ComponentFactory.Instance.creatBitmap("asset.game.smallplayer.fore");
    this._fore.y = 1;
    this._fore.x = 1;
    this.addChild(this._fore);
    this._nameField = ComponentFactory.Instance.creatComponentByStylename("MessageTip.Prop.TextField");
    this.addChild(this._nameField);
  }

  setInfo(param1: ItemTemplateInfo): void {
    this._nameField.text = param1.Name;
    this._itemCell.x = this._nameField.x + this._nameField.textWidth + 4;
    this._fore.x = this._itemCell.x + 1;
    this._itemCell.info = param1;
  }

}
$class(PropHolder, "ddt.manager.PropHolder", {
  fields(this: PropHolder) {
    this._itemCell ??= null;
    this._fore ??= null;
    this._nameField ??= null;
  },
});

class HeadHolder extends Sprite {
  declare _back: DisplayObject;
  declare _fore: DisplayObject;
  declare _headShape: Shape;
  declare _buff: BitmapData;
  declare _drawRect: Rectangle;
  declare _drawMatrix: Matrix;
  declare _nameField: FilterFrameText;

  constructor(param1: boolean = true) {
    super();
    $init(this);
    this._back = ComponentFactory.Instance.creatBitmap("asset.game.smallplayer.back");
    this.addChild(this._back);
    this._buff = new BitmapData(36, 36, true, 0);
    this._headShape = new Shape();
    var _loc2_: Graphics = this._headShape.graphics;
    _loc2_.beginBitmapFill(this._buff);
    _loc2_.drawRect(0, 0, 36, 36);
    _loc2_.endFill();
    if (param1) {
      this._headShape.filters = [new ColorMatrixFilter([0.3086, 0.6094, 0.082, 0, 0, 0.3086, 0.6094, 0.082, 0, 0, 0.3086, 0.6094, 0.082, 0, 0, 0, 0, 0, 1, 0])];
    }
    this.addChild(this._headShape);
    this._fore = ComponentFactory.Instance.creatBitmap("asset.game.smallplayer.fore");
    this._fore.y = 1;
    this._fore.x = 1;
    this.addChild(this._fore);
    this._nameField = ComponentFactory.Instance.creatComponentByStylename("MessageTip.GhostProp.NameField");
    this.addChild(this._nameField);
  }

  setInfo(param1: Living): void {
    this._buff.fillRect(this._drawRect, 0);
    var _loc2_: Rectangle = this.getHeadRect(param1);
    this._drawMatrix.identity();
    this._drawMatrix.scale(this._buff.width / _loc2_.width, this._buff.height / _loc2_.height);
    this._drawMatrix.translate(-_loc2_.x * this._drawMatrix.a + 4, -_loc2_.y * this._drawMatrix.d + 6);
    this._buff.draw(param1.character.characterBitmapdata, this._drawMatrix);
    if (param1.playerInfo != null) {
      this._nameField.text = param1.playerInfo.NickName;
    }
    else {
      this._nameField.text = param1.name;
    }
    this._nameField.setFrame(param1.team);
  }

  getHeadRect(param1: Living): Rectangle {
    if (param1.playerInfo.getShowSuits() && param1.playerInfo.getSuitsType() == 1) {
      return new Rectangle(21, 12, 167, 165);
    }
    return new Rectangle(16, 58, 170, 170);
  }

  hide(): void {
  }

  dispose(): void {
  }

}
$class(HeadHolder, "ddt.manager.HeadHolder", {
  implements: [Disposeable],
  fields(this: HeadHolder) {
    this._back ??= null;
    this._fore ??= null;
    this._headShape ??= null;
    this._buff ??= null;
    this._drawRect ??= null;
    this._drawMatrix ??= null;
    this._nameField ??= null;
    this._drawRect = new Rectangle(0, 0, 36, 36);
    this._drawMatrix = new Matrix();
  },
});
