// Gerado de `cardSystem/elements/CardCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $is, $pre } from "@ddt/flash/as3";
import { BaseCell } from "../../bagAndInfo/cell/BaseCell";
import { CardInfo } from "../data/CardInfo";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { TweenMax } from "../../com/greensock/TweenMax";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { DragManager } from "../../ddt/manager/DragManager";
import { DragEffect } from "../../bagAndInfo/cell/DragEffect";
import { CardControl } from "../CardControl";
import { CellEvent } from "../../ddt/events/CellEvent";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { IEffect } from "../../com/pickgliss/effect/IEffect";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";

export class CardCell extends BaseCell {
  declare _open: boolean;
  declare _cardInfo: CardInfo;
  declare _place: number;
  declare _cardID: number;
  declare _starContainer: Sprite;
  declare _levelBG: Bitmap;
  declare _level: FilterFrameText;
  declare _starVisible: boolean;
  declare _cardName: FilterFrameText;
  declare _shine: IEffect;
  declare _isShine: boolean;
  declare _canShine: boolean;
  declare _tweenMax: TweenMax;

  constructor(param1: DisplayObject, param2: number = -1, param3: CardInfo = null, param4: boolean = false, param5: boolean = true) {
    param2 |= 0;
    var $pre__place: number = 0;
    $pre__place = param2;
    super(...$pre(new.target, { "_place": $pre__place }, [param1, param3 == null ? null : ItemManager.Instance.getTemplateById(param3.TemplateID), param4, param5]) as [any, any, any, any]);
    this.open = true;
    this.cardInfo = param3;
    this.setStar();
  }

  set canShine(param1: boolean) {
    this._canShine = param1;
  }

  get canShine(): boolean {
    return this._canShine;
  }

  showCardName(param1: string): void {
    if (this._cardName == null) {
      this._cardName = ComponentFactory.Instance.creatComponentByStylename("CardBagCell.name");
      this.addChild(this._cardName);
    }
    this._cardName.text = param1;
    this._cardName.y = this._bg.height / 2 - this._cardName.textHeight / 2;
  }

  set cardID(param1: number) {
    param1 |= 0;
    if (this._cardID == param1) {
      return;
    }
    this._cardID = param1;
  }

  get cardID(): number {
    return this._cardID;
  }

  createChildren(): void {
    super.createChildren();
    this.createStar();
  }

  shine(): void {
    if (this._tweenMax != null) {
      TweenMax.killTweensOf(this);
      this._tweenMax.kill();
      this._tweenMax = null;
      this.filters = null;
      if (this.open) {
        this.open = true;
      }
      else {
        this.open = false;
      }
    }
    this._tweenMax = TweenMax.to(this, 0.5, { "repeat": -1, "yoyo": true, "glowFilter": { "color": 16777011, "alpha": 1, "blurX": 8, "blurY": 8, "strength": 3 } });
  }

  stopShine(): void {
    TweenMax.killTweensOf(this);
    this.filters = null;
    if (this.open) {
      this.open = true;
    }
    else {
      this.open = false;
    }
  }

  createStar(): void {
    this._starContainer = new Sprite();
    this.addChild(this._starContainer);
    if (this._place != 0) {
      this._levelBG = ComponentFactory.Instance.creatBitmap("asset.cardBag.cell.smalllevelbg");
      this._level = ComponentFactory.Instance.creatComponentByStylename("cardSystem.level.small");
      PositionUtils.setPos(this._level, "cardSystem.level.small.pos");
      this._starContainer.addChild(this._levelBG);
      this._starContainer.addChild(this._level);
      this._starContainer.x = this._bg.width - this._levelBG.width - 3;
      this._starContainer.y = this._bg.height - this._levelBG.height - 3;
    }
    else {
      this._levelBG = ComponentFactory.Instance.creatBitmap("asset.cardEquipView.cell.levelBg");
      this._level = ComponentFactory.Instance.creatComponentByStylename("cardSystem.level.big");
      PositionUtils.setPos(this._level, "cardSystem.level.big.pos");
      this._starContainer.addChild(this._levelBG);
      this._starContainer.addChild(this._level);
      this._starContainer.x = this._bg.width - this._levelBG.width + 13;
      this._starContainer.y = this._bg.height - this._levelBG.height - 4;
    }
  }

  setStarPos(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    this._starContainer.x = param1;
    this._starContainer.y = param2;
  }

  set cardInfo(param1: CardInfo) {
    if (this._cardInfo == param1 && !this._cardInfo) {
      return;
    }
    this._cardInfo = param1;
    if (this._cardInfo == null) {
      super.info = null;
      if (this._cardName) {
        this._cardName.visible = true;
      }
    }
    else {
      super.info = this._cardInfo.templateInfo;
      this._pic.parent.setChildIndex(this._pic, 1);
      if (this._cardName) {
        this._cardName.visible = false;
      }
    }
    this.tipStyle = "core.CardsTip";
    this.tipData = param1;
    this.setStar();
  }

  get cardInfo(): CardInfo {
    return this._cardInfo;
  }

  setStar(): void {
    if (this.cardInfo == null) {
      this._starContainer.visible = false;
    }
    else {
      if (this._starVisible) {
        this._starContainer.visible = true;
      }
      this._level.text = this._cardInfo.Level < 10 ? "0" + this._cardInfo.Level : this._cardInfo.Level.toString();
    }
  }

  set starVisible(param1: boolean) {
    this._starVisible = param1;
    this._starContainer.visible = param1;
  }

  set open(param1: boolean) {
    this._open = param1;
    if (param1) {
      this.filters = null;
      this.mouseEnabled = true;
    }
    else {
      this.filters = ComponentFactory.Instance.creatFilters("grayFilter");
      this.mouseEnabled = false;
    }
  }

  get open(): boolean {
    return this._open;
  }

  set place(param1: number) {
    param1 |= 0;
    if (this._place == param1) {
      return;
    }
    this._place = param1;
  }

  get place(): number {
    return this._place;
  }

  dragStart(): void {
    if (this._cardInfo && !this.locked && this.stage && this.allowDrag) {
      if (DragManager.startDrag(this, this._cardInfo, this.createDragImg(), this.stage.mouseX, this.stage.mouseY, DragEffect.MOVE, true, false, false, true)) {
        this.locked = true;
        CardControl.Instance.signLockedCard = this.cardInfo.TemplateID;
      }
    }
    if (this._info && this._pic.numChildren > 0) {
      this.dispatchEvent(new CellEvent(CellEvent.DRAGSTART, this.cardInfo, true));
    }
  }

  dragDrop(param1: DragEffect): void {
    var _loc2_: CardInfo = null;
    if ($is(param1.data, CardInfo)) {
      _loc2_ = $as(param1.data, CardInfo);
      if (this.locked) {
        if (_loc2_ == this.cardInfo) {
          this.locked = false;
          DragManager.acceptDrag(this);
        }
        else {
          DragManager.acceptDrag(this, DragEffect.NONE);
        }
      }
      else {
        if (this._place != -1) {
          if (!this.open) {
            MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.cardSystem.CardCell.notOpen"));
            param1.action = DragEffect.NONE;
          }
          else if (this._place == 0 && _loc2_.templateInfo.Property8 == "0") {
            MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.cardSystem.CardCell.cannotMoveCardMain"));
            param1.action = DragEffect.NONE;
          }
          else if (this._place <= 4 && this._place > 0 && _loc2_.templateInfo.Property8 == "1") {
            MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.cardSystem.CardCell.cannotMoveCardOther"));
            param1.action = DragEffect.NONE;
          }
          else if (this._place > 4 && _loc2_.Place < 5) {
            SocketManager.Instance.out.sendMoveCards(_loc2_.Place, _loc2_.Place);
            param1.action = DragEffect.NONE;
          }
          else {
            SocketManager.Instance.out.sendMoveCards(_loc2_.Place, this._place);
            param1.action = DragEffect.NONE;
          }
        }
        DragManager.acceptDrag(this);
      }
    }
  }

  dragStop(param1: DragEffect): void {
    SoundManager.instance.play("008");
    this.dispatchEvent(new CellEvent(CellEvent.DRAGSTOP, null, true));
    param1.action = DragEffect.NONE;
    this.locked = false;
  }

  dispose(): void {
    TweenMax.killTweensOf(this);
    this._cardInfo = null;
    ObjectUtils.disposeAllChildren(this);
    this._starContainer = null;
    this._levelBG = null;
    this._cardName = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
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

  onMouseOver(param1: MouseEvent): void {
    if (this.open && !this.locked) {
      this.filters = ComponentFactory.Instance.creatFilters("lightFilter");
    }
  }

  onMouseOut(param1: MouseEvent): void {
    if (this.open && !this.locked) {
      this.filters = null;
    }
  }

  createDragImg(): DisplayObject {
    var _loc1_: Bitmap = null;
    if (this._pic && this._pic.width > 0 && this._pic.height > 0) {
      _loc1_ = new Bitmap(new BitmapData(this._pic.width / this._pic.scaleX, this._pic.height / this._pic.scaleY, true, 0), "auto", true);
      _loc1_.bitmapData.draw(this._pic);
      _loc1_.width = 103;
      _loc1_.height = 144;
      return _loc1_;
    }
    return null;
  }

}
$class(CardCell, "cardSystem.elements.CardCell", {
  fields(this: CardCell) {
    this._open ??= false;
    this._cardInfo ??= null;
    this._place ??= 0;
    this._cardID ??= 0;
    this._starContainer ??= null;
    this._levelBG ??= null;
    this._level ??= null;
    this._starVisible = true;
    this._cardName ??= null;
    this._shine ??= null;
    this._isShine ??= false;
    this._canShine ??= false;
    this._tweenMax ??= null;
  },
  describe: "a:canShine:Boolean:readwrite;a:cardID:int:readwrite;a:cardInfo:cardSystem.data::CardInfo:readwrite;a:starVisible:Boolean:writeonly;a:open:Boolean:readwrite;a:place:int:readwrite",
});
