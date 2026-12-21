// Gerado de `lottery/LotteryContorller.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $m, $statics, int } from "@ddt/flash/as3";
import { BaseStateView } from "../ddt/states/BaseStateView";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { WaitingResultHandler } from "./contorller/WaitingResultHandler";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { MainToolBar } from "../ddt/view/MainToolBar";
import { SocketManager } from "../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../ddt/events/CrazyTankSocketEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { RequestVairableCreater } from "../ddt/utils/RequestVairableCreater";
import { BaseLoader } from "../com/pickgliss/loader/BaseLoader";
import { LoaderManager } from "../com/pickgliss/loader/LoaderManager";
import { PathManager } from "../ddt/manager/PathManager";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { LotteryWorldWagerAnalyzer } from "./data/LotteryWorldWagerAnalyzer";
import { LoaderEvent } from "../com/pickgliss/loader/LoaderEvent";
import { LotteryResultAnalyzer } from "./data/LotteryResultAnalyzer";
import { LuckyLotteryAwardFrame } from "./view/LuckyLotteryAwardFrame";
import { LuckyLotteryFailureFrame } from "./view/LuckyLotteryFailureFrame";
import { MessageTipManager } from "../ddt/manager/MessageTipManager";
import { LotteryModel } from "./data/LotteryModel";
import { StateManager } from "../ddt/manager/StateManager";
import { StateType } from "../ddt/states/StateType";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import { SoundManager } from "../ddt/manager/SoundManager";
import { LuckyLotteryHelpFrame } from "./view/LuckyLotteryHelpFrame";
import { CardLotteryHelpFrame } from "./view/CardLotteryHelpFrame";
import { Point } from "@ddt/flash/geom/Point";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { CardLotteryResultFrame } from "./view/CardLotteryResultFrame";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { GradientText } from "../com/pickgliss/ui/text/GradientText";
import type { MultipleLineTip } from "../ddt/view/tips/MultipleLineTip";
import type { OneLineTip } from "../ddt/view/tips/OneLineTip";
import type { LotteryCardResultVO } from "./data/LotteryCardResultVO";
import type { URLVariables } from "@ddt/flash/net/URLVariables";

export class LotteryContorller extends BaseStateView {
  declare _hallAsset: MovieClip;
  declare _hallDesc: Bitmap;
  declare _worldWagerBg: Bitmap;
  declare _worldWagerField: GradientText;
  declare _btnMultiTips: MultipleLineTip;
  declare _btnTips: OneLineTip;
  declare _lotteryResultList: LotteryCardResultVO[];
  declare _isShowResultFrame: boolean;
  declare _waitHandler: WaitingResultHandler;
  declare _alphaGound: Sprite;

  static readonly btnArray: any[] = ["luckyLottery_btn", "cardLottery_btn", "luckyHelp_btn", "cardHelp_btn", "cardResult_btn"];
  static readonly mcArray: any[] = ["luckyLottery_mc", "cardLottery_mc", "luckyHelp_mc", "cardHelp_mc", "cardResult_mc"];
  declare static btnTipArray: any[];

  constructor() {
    super();
  }

  enter(param1: BaseStateView, param2: any = null): void {
    this._hallAsset = ComponentFactory.Instance.creat("asset.lotteryHall.hallMainViewAsset");
    this.addChild(this._hallAsset);
    this._worldWagerField = ComponentFactory.Instance.creatComponentByStylename("lottery.worldWagerTxt");
    this.addChild(this._worldWagerField);
    this._worldWagerField.text = "";
    this._btnMultiTips = ComponentFactory.Instance.creatCustomObject("lottery.multipleLineTip");
    this._btnTips = ComponentFactory.Instance.creatCustomObject("lottery.oneLineTip");
    MainToolBar.Instance.show();
    this.loadWorldWager();
    this.loadLotteryResult();
    this.addEvent();
  }

  addEvent(): void {
    var _loc2_: number = 0;
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.LUCKY_LOTTERY, $m(this, "__onLuckyLottery"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.GOTO_CARD_LOTTERY, $m(this, "__onGotoCardLottery"));
    var _loc1_: number = 0;
    while (_loc1_ < LotteryContorller.btnArray.length) {
      _loc2_ = _loc1_;
      this._hallAsset[LotteryContorller.mcArray[_loc2_]].buttonMode = this._hallAsset[LotteryContorller.mcArray[_loc2_]].mouseEnable = this._hallAsset[LotteryContorller.mcArray[_loc2_]].mouseChildren = false;
      this._hallAsset[LotteryContorller.btnArray[_loc2_]].buttonMode = this._hallAsset[LotteryContorller.btnArray[_loc2_]].mouseEnable = this._hallAsset[LotteryContorller.btnArray[_loc2_]].mouseChildren = true;
      this._hallAsset[LotteryContorller.btnArray[_loc2_]].addEventListener(MouseEvent.CLICK, $m(this, "__onBtnClick"));
      this._hallAsset[LotteryContorller.btnArray[_loc2_]].addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__onBtnOver"));
      this._hallAsset[LotteryContorller.btnArray[_loc2_]].addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__onBtnOut"));
      _loc1_++;
    }
  }

  removeEvent(): void {
    var _loc2_: number = 0;
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.LUCKY_LOTTERY, $m(this, "__onLuckyLottery"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.GOTO_CARD_LOTTERY, $m(this, "__onGotoCardLottery"));
    var _loc1_: number = 0;
    while (_loc1_ < LotteryContorller.btnArray.length) {
      _loc2_ = _loc1_;
      this._hallAsset[LotteryContorller.btnArray[_loc2_]].removeEventListener(MouseEvent.CLICK, $m(this, "__onBtnClick"));
      this._hallAsset[LotteryContorller.btnArray[_loc2_]].removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__onBtnOver"));
      this._hallAsset[LotteryContorller.btnArray[_loc2_]].removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__onBtnOut"));
      _loc1_++;
    }
  }

  loadWorldWager(): void {
    var _loc1_: URLVariables = RequestVairableCreater.creatWidthKey(true);
    var _loc2_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("GetWorldWealth.ashx"), BaseLoader.REQUEST_LOADER, _loc1_);
    _loc2_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.data.analyze.MyAcademyPlayersAnalyze");
    _loc2_.analyzer = new LotteryWorldWagerAnalyzer($m(this, "onLoadWorldWagerComplete"));
    _loc2_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    LoaderManager.Instance.startLoad(_loc2_);
  }

  onLoadWorldWagerComplete(param1: LotteryWorldWagerAnalyzer): void {
    this._worldWagerField.text = String(param1.worldWager);
  }

  loadLotteryResult(): void {
    var _loc1_: URLVariables = RequestVairableCreater.creatWidthKey(true);
    var _loc2_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("QueryWealthDivineNum.ashx"), BaseLoader.REQUEST_LOADER, _loc1_);
    _loc2_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.data.analyze.MyAcademyPlayersAnalyze");
    _loc2_.analyzer = new LotteryResultAnalyzer($m(this, "onLoadLotteryResultComplete"));
    _loc2_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    LoaderManager.Instance.startLoad(_loc2_);
  }

  onLoadLotteryResultComplete(param1: LotteryResultAnalyzer): void {
    this._lotteryResultList = param1.lotteryResultList;
    if (this._isShowResultFrame) {
      this.showLotteryResult();
    }
  }

  __onLoadError(param1: LoaderEvent): void {
  }

  __onLuckyLottery(param1: CrazyTankSocketEvent): void {
    var _loc2_: any = new Object();
    var _loc3_: number = param1.pkg.readInt();
    $dset(_loc2_, "code", _loc3_);
    if (_loc3_ == 1) {
      $dset(_loc2_, "TemplateId", param1.pkg.readInt());
      $dset(_loc2_, "timeLimit", param1.pkg.readInt());
    }
    else if (_loc3_ == 3) {
      $dset(_loc2_, "messageTip", param1.pkg.readUTF());
      this.onWaitResultComplete(_loc2_);
      return;
    }
    if (this._waitHandler) {
      this._waitHandler.setResult(_loc2_);
    }
    else {
      this.onWaitResultComplete(_loc2_);
    }
  }

  onWaitResultComplete(param1: any): void {
    var _loc3_: LuckyLotteryAwardFrame = null;
    if (param1 == null) {
      return;
    }
    var _loc2_: number = int(param1["code"]);
    if (_loc2_ == 1) {
      _loc3_ = new LuckyLotteryAwardFrame();
      _loc3_.setInfo(param1["TemplateId"], param1["timeLimit"]);
      this.popupFrame(_loc3_);
    }
    else if (_loc2_ == 2) {
      this.popupFrame(new LuckyLotteryFailureFrame());
    }
    else {
      MessageTipManager.getInstance().show(param1["messageTip"]);
    }
    (this._hallAsset["luckyLottery_mc"] as MovieClip).gotoAndPlay(1);
    this._hallAsset["luckyLottery_btn"].buttonMode = this._hallAsset["luckyLottery_btn"].mouseEnabled = this._hallAsset["luckyLottery_btn"].mouseChildren = true;
    if (this._alphaGound.parent) {
      this._alphaGound.parent.removeChild(this._alphaGound);
    }
    if (this._waitHandler) {
      this._waitHandler.dispose();
    }
    this._waitHandler = null;
  }

  __onGotoCardLottery(param1: CrazyTankSocketEvent): void {
    var _loc2_: boolean = param1.pkg.readBoolean();
    var _loc3_: number = param1.pkg.readInt();
    LotteryModel.cardLotteryMoney = Number(_loc3_);
    StateManager.setState(StateType.LOTTERY_CARD);
  }

  luckLottery(): void {
    if (this._waitHandler) {
      this._waitHandler.dispose();
    }
    this._waitHandler = new WaitingResultHandler(2000, $m(this, "onWaitResultComplete"));
    this._waitHandler.wait();
    if (this._alphaGound == null) {
      this._alphaGound = new Sprite();
      this._alphaGound.graphics.beginFill(0, 0.001);
      this._alphaGound.graphics.drawRect(50, 50, 50, 50);
      this._alphaGound.graphics.endFill();
    }
    LayerManager.Instance.addToLayer(this._alphaGound, LayerManager.GAME_TOP_LAYER, false, LayerManager.ALPHA_BLOCKGOUND);
    SocketManager.Instance.out.sendLuckLottery();
  }

  __onBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: string = LotteryContorller.mcArray[LotteryContorller.btnArray.indexOf(param1.currentTarget.name)];
    var _loc3_: MovieClip = (this._hallAsset[_loc2_] as MovieClip);
    _loc3_.gotoAndPlay(3);
    switch (param1.currentTarget.name) {
      case "luckyLottery_btn":
        param1.currentTarget.buttonMode = param1.currentTarget.mouseEnabled = param1.currentTarget.mouseChildren = false;
        this.luckLottery();
        _loc3_.gotoAndStop(3);
        break;
      case "cardLottery_btn":
        SocketManager.Instance.out.gotoCardLottery();
        break;
      case "luckyHelp_btn":
        this.popupFrame(new LuckyLotteryHelpFrame());
        break;
      case "cardHelp_btn":
        this.popupFrame(new CardLotteryHelpFrame());
        break;
      case "cardResult_btn":
        this.showLotteryResult();
    }
  }

  __onBtnOver(param1: MouseEvent): void {
    var _loc5_: OneLineTip = null;
    var _loc6_: Point = null;
    var _loc2_: number = LotteryContorller.btnArray.indexOf(param1.currentTarget.name);
    var _loc3_: string = LotteryContorller.mcArray[_loc2_];
    var _loc4_: MovieClip = (this._hallAsset[_loc3_] as MovieClip);
    if (_loc3_ == "luckyLottery_mc") {
      if (_loc4_.currentFrame != 3) {
        _loc4_.gotoAndStop(2);
      }
    }
    else {
      _loc4_.gotoAndStop(2);
    }
    _loc5_ = this._btnTips;
    if (_loc3_ == "cardLottery_mc" || _loc3_ == "luckyLottery_mc") {
      _loc5_ = this._btnMultiTips;
    }
    _loc5_.tipData = LotteryContorller.btnTipArray[_loc2_];
    _loc5_.visible = true;
    LayerManager.Instance.addToLayer(_loc5_, LayerManager.GAME_TOP_LAYER);
    _loc6_ = (param1.currentTarget as DisplayObject).localToGlobal(new Point(0, 0));
    _loc5_.x = _loc6_.x;
    _loc5_.y = _loc6_.y - _loc5_.height;
  }

  __onBtnOut(param1: MouseEvent): void {
    var _loc2_: string = LotteryContorller.mcArray[LotteryContorller.btnArray.indexOf(param1.currentTarget.name)];
    var _loc3_: MovieClip = (this._hallAsset[_loc2_] as MovieClip);
    if (_loc2_ == "luckyLottery_mc") {
      if (_loc3_.currentFrame != 3) {
        _loc3_.gotoAndStop(1);
      }
    }
    else {
      _loc3_.gotoAndStop(1);
    }
    if (this._btnTips.parent) {
      this._btnTips.parent.removeChild(this._btnTips);
    }
    if (this._btnMultiTips.parent) {
      this._btnMultiTips.parent.removeChild(this._btnMultiTips);
    }
  }

  leaving(param1: BaseStateView): void {
    this.removeEvent();
    if (this._hallAsset) {
      ObjectUtils.disposeObject(this._hallAsset);
    }
    this._hallAsset = null;
    if (this._worldWagerField) {
      ObjectUtils.disposeObject(this._worldWagerField);
    }
    this._worldWagerField = null;
    if (this._btnTips) {
      ObjectUtils.disposeObject(this._btnTips);
    }
    this._btnTips = null;
    if (this._btnMultiTips) {
      ObjectUtils.disposeObject(this._btnMultiTips);
    }
    this._btnMultiTips = null;
    super.leaving(param1);
  }

  showLotteryResult(): void {
    if (this._lotteryResultList == null) {
      this.loadLotteryResult();
      this._isShowResultFrame = true;
    }
    else {
      this.popupFrame(new CardLotteryResultFrame(this._lotteryResultList));
    }
  }

  popupFrame(param1: Sprite): void {
    LayerManager.Instance.addToLayer(param1, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  getBackType(): string {
    return StateType.MAIN;
  }

  getType(): string {
    return StateType.LOTTERY_HALL;
  }

}
$class(LotteryContorller, "lottery.LotteryContorller", {
  fields(this: LotteryContorller) {
    this._hallAsset ??= null;
    this._hallDesc ??= null;
    this._worldWagerBg ??= null;
    this._worldWagerField ??= null;
    this._btnMultiTips ??= null;
    this._btnTips ??= null;
    this._lotteryResultList ??= null;
    this._isShowResultFrame ??= false;
    this._waitHandler ??= null;
    this._alphaGound ??= null;
  },
});
$statics(LotteryContorller, ["btnTipArray"], () => {
  LotteryContorller.btnTipArray = [LanguageMgr.GetTranslation("tank.lottery.luckyLottery.btnTip"), LanguageMgr.GetTranslation("tank.lottery.cardLottery.btnTip"), LanguageMgr.GetTranslation("tank.lottery.luckyHelp.btnTip"), LanguageMgr.GetTranslation("tank.lottery.cardHelp.btnTip"), LanguageMgr.GetTranslation("tank.lottery.cardResult.btnTip")];
});
