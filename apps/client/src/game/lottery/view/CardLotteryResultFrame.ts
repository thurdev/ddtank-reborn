// Gerado de `lottery/view/CardLotteryResultFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, $pre, int } from "@ddt/flash/as3";
import { LotteryPopupFrame } from "./LotteryPopupFrame";
import { SimpleTileList } from "../../com/pickgliss/ui/controls/container/SimpleTileList";
import { BigCardCell } from "../cell/BigCardCell";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { Point } from "@ddt/flash/geom/Point";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { LotteryCardResultVO } from "../data/LotteryCardResultVO";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ScrollPanel } from "../../com/pickgliss/ui/controls/ScrollPanel";
import type { HBox } from "../../com/pickgliss/ui/controls/container/HBox";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";

export class CardLotteryResultFrame extends LotteryPopupFrame {
  declare _lotteryResultList: LotteryCardResultVO[];
  declare _frameAsset: Bitmap;
  declare _panel: ScrollPanel;
  declare _cardContainerAll: SimpleTileList;
  declare _resutlContainer: HBox;
  declare _btnPrev: SimpleBitmapButton;
  declare _btnNext: SimpleBitmapButton;
  declare _currentPhase: number;

  constructor(param1: LotteryCardResultVO[] = null) {
    var $pre__lotteryResultList: LotteryCardResultVO[] = null;
    $pre__lotteryResultList = param1;
    super(...$pre(new.target, { "_lotteryResultList": $pre__lotteryResultList }, []) as []);
    this.addEvent();
  }

  initFrame(): void {
    var _loc2_: BigCardCell = null;
    this._frameAsset = ComponentFactory.Instance.creatBitmap("asset.cardLottery.resultFrameAsset");
    this.addChild(this._frameAsset);
    this._resutlContainer = ComponentFactory.Instance.creatComponentByStylename("lottery.resultFrame.resutlContainer");
    this.addChild(this._resutlContainer);
    var _loc1_: number = 0;
    while (_loc1_ < 5) {
      _loc2_ = new BigCardCell();
      _loc2_.cardId = 25;
      _loc2_.tipDirctions = "0,1,2";
      this._resutlContainer.addChild(_loc2_);
      _loc1_++;
    }
    this._panel = ComponentFactory.Instance.creatComponentByStylename("lottery.resultFrame.previewPanel");
    this._cardContainerAll = new SimpleTileList(5);
    this._cardContainerAll.startPos = new Point(0, 5);
    this._panel.setView(this._cardContainerAll);
    this.addChild(this._panel);
    this._btnPrev = ComponentFactory.Instance.creatComponentByStylename("lottery.cardResultFrame.btnPrev");
    this.addChild(this._btnPrev);
    this._btnNext = ComponentFactory.Instance.creatComponentByStylename("lottery.cardResultFrame.btnNext");
    this.addChild(this._btnNext);
    this._btnNext.enable = false;
    this._btnOk = ComponentFactory.Instance.creatComponentByStylename("lottery.cardResultFrame.btnOk");
    this.addChild(this._btnOk);
    this.viewResult();
  }

  addEvent(): void {
    this._btnNext.addEventListener(MouseEvent.CLICK, $m(this, "__phaseBtnClick"));
    this._btnPrev.addEventListener(MouseEvent.CLICK, $m(this, "__phaseBtnClick"));
    this._btnOk.addEventListener(MouseEvent.CLICK, $m(this, "__btnClick"));
  }

  removeEvent(): void {
    this._btnNext.removeEventListener(MouseEvent.CLICK, $m(this, "__phaseBtnClick"));
    this._btnPrev.removeEventListener(MouseEvent.CLICK, $m(this, "__phaseBtnClick"));
    this._btnOk.removeEventListener(MouseEvent.CLICK, $m(this, "__btnClick"));
  }

  setCardId(param1: any[], param2: any[]): void {
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc6_: BigCardCell = null;
    if (param1.length != 0) {
      _loc4_ = 0;
      while (_loc4_ < param1.length) {
        (this._resutlContainer.getChildAt(_loc4_) as BigCardCell).cardId = int(param1[_loc4_]);
        _loc4_++;
      }
    }
    else if (param1.length == 0) {
      _loc5_ = 0;
      while (_loc5_ < 5) {
        (this._resutlContainer.getChildAt(_loc5_) as BigCardCell).cardId = 25;
        _loc5_++;
      }
    }
    while (this._cardContainerAll.numChildren > 0) {
      this._cardContainerAll.removeChildAt(0);
    }
    var _loc3_: number = 0;
    while (_loc3_ < param2.length) {
      _loc6_ = new BigCardCell();
      _loc6_.tipDirctions = "0,1,2";
      _loc6_.cardId = int(param2[_loc3_]);
      _loc6_.selected = param1.indexOf(param2[_loc3_]) > -1;
      this._cardContainerAll.addChild(_loc6_);
      _loc3_++;
    }
  }

  __phaseBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    switch (param1.currentTarget) {
      case this._btnNext:
        --this._currentPhase;
        break;
      case this._btnPrev:
        ++this._currentPhase;
    }
    this.viewResult();
  }

  viewResult(): void {
    if (this._currentPhase >= this._lotteryResultList.length) {
      this._currentPhase = 0;
    }
    if (this._currentPhase < 0) {
      this._currentPhase = this._lotteryResultList.length - 1;
    }
    this._btnNext.enable = this._currentPhase > 0;
    this._btnPrev.enable = this._currentPhase < this._lotteryResultList.length - 1;
    this.setCardId(this._lotteryResultList[this._currentPhase].resultIds, this._lotteryResultList[this._currentPhase].selfChooseIds);
  }

  dispose(): void {
    if (this._frameAsset) {
      ObjectUtils.disposeObject(this._frameAsset);
    }
    this._frameAsset = null;
    if (this._panel) {
      ObjectUtils.disposeObject(this._panel);
    }
    this._panel = null;
    if (this._cardContainerAll) {
      ObjectUtils.disposeObject(this._cardContainerAll);
    }
    this._cardContainerAll = null;
    if (this._resutlContainer) {
      ObjectUtils.disposeObject(this._resutlContainer);
    }
    this._resutlContainer = null;
    super.dispose();
  }

}
$class(CardLotteryResultFrame, "lottery.view.CardLotteryResultFrame", {
  fields(this: CardLotteryResultFrame) {
    this._lotteryResultList ??= null;
    this._frameAsset ??= null;
    this._panel ??= null;
    this._cardContainerAll ??= null;
    this._resutlContainer ??= null;
    this._btnPrev ??= null;
    this._btnNext ??= null;
    this._currentPhase = 0;
  },
});
