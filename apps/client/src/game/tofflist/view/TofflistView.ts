// Gerado de `tofflist/view/TofflistView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, $pre } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { TofflistLeftView } from "./TofflistLeftView";
import { TofflistRightView } from "./TofflistRightView";
import { TofflistModel } from "../TofflistModel";
import { TofflistEvent } from "../TofflistEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { MainToolBar } from "../../ddt/view/MainToolBar";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import type { Image } from "../../com/pickgliss/ui/image/Image";
import type { TofflistController } from "../TofflistController";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { MutipleImage } from "../../com/pickgliss/ui/image/MutipleImage";

export class TofflistView extends Sprite {
  declare _bgImg4: Image;
  declare _contro: TofflistController;
  declare _leftView: TofflistLeftView;
  declare _lightsMc: MovieClip;
  declare _rightView: TofflistRightView;
  declare _toffilistBG: Image;
  declare _toffilistBg2: MutipleImage;
  declare _toffilistImg: Image;

  constructor(param1: TofflistController) {
    var $pre__contro: TofflistController = null;
    $pre__contro = param1;
    super(...$pre(new.target, { "_contro": $pre__contro }, []) as []);
    $init(this);
    this.init();
  }

  get rightView(): TofflistRightView {
    return this._rightView;
  }

  addEvent(): void {
    TofflistModel.addEventListener(TofflistEvent.TOFFLIST_DATA_CHANGER, $m(this, "__tofflistDataChange"));
    TofflistModel.addEventListener(TofflistEvent.CROSS_SEREVR_DATA_CHANGER, $m(this, "__crossServerTofflistDataChange"));
  }

  dispose(): void {
    this._contro = null;
    this.removeEvent();
    ObjectUtils.disposeAllChildren(this);
    this._leftView = null;
    this._rightView = null;
    this._toffilistBG = null;
    this._toffilistBg2 = null;
    this._bgImg4 = null;
    this._toffilistImg = null;
    this._lightsMc = null;
    MainToolBar.Instance.hide();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  removeEvent(): void {
    TofflistModel.removeEventListener(TofflistEvent.TOFFLIST_DATA_CHANGER, $m(this, "__tofflistDataChange"));
    TofflistModel.removeEventListener(TofflistEvent.CROSS_SEREVR_DATA_CHANGER, $m(this, "__crossServerTofflistDataChange"));
  }

  __crossServerTofflistDataChange(param1: TofflistEvent): void {
    this._leftView.updateTime(param1.data.data.lastUpdateTime);
    switch (String(param1.data.flag)) {
      case TofflistEvent.TOFFLIST_INDIVIDUAL_GRADE_DAY:
        this._rightView.orderList(TofflistModel.Instance.crossServerIndividualGradeDay.list);
        break;
      case TofflistEvent.TOFFLIST_INDIVIDUAL_GRADE_WEEK:
        this._rightView.orderList(TofflistModel.Instance.crossServerIndividualGradeWeek.list);
        break;
      case TofflistEvent.TOFFLIST_INDIVIDUAL_GRADE_ACCUMULATE:
        this._rightView.orderList(TofflistModel.Instance.crossServerIndividualGradeAccumulate.list);
        break;
      case TofflistEvent.TOFFLIST_INDIVIDUAL_EXPLOIT_DAY:
        this._rightView.orderList(TofflistModel.Instance.crossServerIndividualExploitDay.list);
        break;
      case TofflistEvent.TOFFLIST_INDIVIDUAL_EXPLOIT_WEEK:
        this._rightView.orderList(TofflistModel.Instance.crossServerIndividualExploitWeek.list);
        break;
      case TofflistEvent.TOFFLIST_INDIVIDUAL_EXPLOIT_ACCUMULATE:
        this._rightView.orderList(TofflistModel.Instance.crossServerIndividualExploitAccumulate.list);
        break;
      case TofflistEvent.TOFFLIST_INDIVIDUAL_CHARMVALUE_DAY:
        this._rightView.orderList(TofflistModel.Instance.crossServerPersonalCharmvalueDay.list);
        break;
      case TofflistEvent.TOFFLIST_INDIVIDUAL_CHARMVALUE_WEEK:
        this._rightView.orderList(TofflistModel.Instance.crossServerPersonalCharmvalueWeek.list);
        break;
      case TofflistEvent.TOFFLIST_INDIVIDUAL_CHARMVALUE_ACCUMULATE:
        this._rightView.orderList(TofflistModel.Instance.crossServerPersonalCharmvalue.list);
        break;
      case TofflistEvent.TOFFLIST_CONSORTIA_GRADE_ACCUMULATE:
        this._rightView.orderList(TofflistModel.Instance.crossServerConsortiaGradeAccumulate.list);
        break;
      case TofflistEvent.TOFFLIST_CONSORTIA_ASSET_DAY:
        this._rightView.orderList(TofflistModel.Instance.crossServerConsortiaAssetDay.list);
        break;
      case TofflistEvent.TOFFLIST_CONSORTIA_ASSET_WEEK:
        this._rightView.orderList(TofflistModel.Instance.crossServerConsortiaAssetWeek.list);
        break;
      case TofflistEvent.TOFFLIST_CONSORTIA_ASSET_ACCUMULATE:
        this._rightView.orderList(TofflistModel.Instance.crossServerConsortiaAssetAccumulate.list);
        break;
      case TofflistEvent.TOFFLIST_CONSORTIA_EXPLOIT_DAY:
        this._rightView.orderList(TofflistModel.Instance.crossServerConsortiaExploitDay.list);
        break;
      case TofflistEvent.TOFFLIST_CONSORTIA_EXPLOIT_WEEK:
        this._rightView.orderList(TofflistModel.Instance.crossServerConsortiaExploitWeek.list);
        break;
      case TofflistEvent.TOFFLIST_CONSORTIA_EXPLOIT_ACCUMULATE:
        this._rightView.orderList(TofflistModel.Instance.crossServerConsortiaExploitAccumulate.list);
        break;
      case TofflistEvent.TOFFLIST_CONSORTIA_BATTLE_ACCUMULATE:
        this._rightView.orderList(TofflistModel.Instance.crossServerConsortiaBattleAccumulate.list);
        break;
      case TofflistEvent.TOFFLIST_PERSONAL_BATTLE_ACCUMULATE:
        this._rightView.orderList(TofflistModel.Instance.crossServerPersonalBattleAccumulate.list);
        break;
      case TofflistEvent.TOFFLIST_CONSORTIA_ACHIEVEMENTPOINT_DAY:
        this._rightView.orderList(TofflistModel.Instance.crossServerPersonalAchievementPointDay.list);
        break;
      case TofflistEvent.TOFFLIST_CONSORTIA_ACHIEVEMENTPOINT_WEEK:
        this._rightView.orderList(TofflistModel.Instance.crossServerPersonalAchievementPointWeek.list);
        break;
      case TofflistEvent.TOFFLIST_CONSORTIA_ACHIEVEMENTPOINT_ACCUMULATE:
        this._rightView.orderList(TofflistModel.Instance.crossServerPersonalAchievementPoint.list);
        break;
      case TofflistEvent.TOFFLIST_CONSORTIA_CHARMVALUE_DAY:
        this._rightView.orderList(TofflistModel.Instance.crossServerConsortiaCharmvalueDay.list);
        break;
      case TofflistEvent.TOFFLIST_CONSORTIA_CHARMVALUE_WEEK:
        this._rightView.orderList(TofflistModel.Instance.crossServerConsortiaCharmvalueWeek.list);
        break;
      case TofflistEvent.TOFFLIST_CONSORTIA_CHARMVALUE_ACCUMULATE:
        this._rightView.orderList(TofflistModel.Instance.crossServerConsortiaCharmvalue.list);
    }
  }

  __tofflistDataChange(param1: TofflistEvent): void {
    this._leftView.updateTime(param1.data.data.lastUpdateTime);
    switch (String(param1.data.flag)) {
      case TofflistEvent.TOFFLIST_INDIVIDUAL_GRADE_DAY:
        this._rightView.orderList(TofflistModel.Instance.individualGradeDay.list);
        break;
      case TofflistEvent.TOFFLIST_INDIVIDUAL_GRADE_WEEK:
        this._rightView.orderList(TofflistModel.Instance.individualGradeWeek.list);
        break;
      case TofflistEvent.TOFFLIST_INDIVIDUAL_GRADE_ACCUMULATE:
        this._rightView.orderList(TofflistModel.Instance.individualGradeAccumulate.list);
        break;
      case TofflistEvent.TOFFLIST_INDIVIDUAL_EXPLOIT_DAY:
        this._rightView.orderList(TofflistModel.Instance.individualExploitDay.list);
        break;
      case TofflistEvent.TOFFLIST_INDIVIDUAL_EXPLOIT_WEEK:
        this._rightView.orderList(TofflistModel.Instance.individualExploitWeek.list);
        break;
      case TofflistEvent.TOFFLIST_INDIVIDUAL_EXPLOIT_ACCUMULATE:
        this._rightView.orderList(TofflistModel.Instance.individualExploitAccumulate.list);
        break;
      case TofflistEvent.TOFFLIST_INDIVIDUAL_CHARMVALUE_DAY:
        this._rightView.orderList(TofflistModel.Instance.PersonalCharmvalueDay.list);
        break;
      case TofflistEvent.TOFFLIST_INDIVIDUAL_CHARMVALUE_WEEK:
        this._rightView.orderList(TofflistModel.Instance.PersonalCharmvalueWeek.list);
        break;
      case TofflistEvent.TOFFLIST_INDIVIDUAL_CHARMVALUE_ACCUMULATE:
        this._rightView.orderList(TofflistModel.Instance.PersonalCharmvalue.list);
        break;
      case TofflistEvent.TOFFLIST_INDIVIDUAL_MATCHES_WEEK:
        this._rightView.orderList(TofflistModel.Instance.personalMatchesWeek.list);
        break;
      case TofflistEvent.TOFFLIST_CONSORTIA_GRADE_ACCUMULATE:
        this._rightView.orderList(TofflistModel.Instance.consortiaGradeAccumulate.list);
        break;
      case TofflistEvent.TOFFLIST_CONSORTIA_ASSET_DAY:
        this._rightView.orderList(TofflistModel.Instance.consortiaAssetDay.list);
        break;
      case TofflistEvent.TOFFLIST_CONSORTIA_ASSET_WEEK:
        this._rightView.orderList(TofflistModel.Instance.consortiaAssetWeek.list);
        break;
      case TofflistEvent.TOFFLIST_CONSORTIA_ASSET_ACCUMULATE:
        this._rightView.orderList(TofflistModel.Instance.consortiaAssetAccumulate.list);
        break;
      case TofflistEvent.TOFFLIST_CONSORTIA_EXPLOIT_DAY:
        this._rightView.orderList(TofflistModel.Instance.consortiaExploitDay.list);
        break;
      case TofflistEvent.TOFFLIST_CONSORTIA_EXPLOIT_WEEK:
        this._rightView.orderList(TofflistModel.Instance.consortiaExploitWeek.list);
        break;
      case TofflistEvent.TOFFLIST_CONSORTIA_EXPLOIT_ACCUMULATE:
        this._rightView.orderList(TofflistModel.Instance.consortiaExploitAccumulate.list);
        break;
      case TofflistEvent.TOFFLIST_CONSORTIA_BATTLE_ACCUMULATE:
        this._rightView.orderList(TofflistModel.Instance.consortiaBattleAccumulate.list);
        break;
      case TofflistEvent.TOFFLIST_PERSONAL_BATTLE_ACCUMULATE:
        this._rightView.orderList(TofflistModel.Instance.personalBattleAccumulate.list);
        break;
      case TofflistEvent.TOFFLIST_INDIVIDUAL_ACHIEVEMENTPOINT_DAY:
        this._rightView.orderList(TofflistModel.Instance.PersonalAchievementPointDay.list);
        break;
      case TofflistEvent.TOFFLIST_INDIVIDUAL_ACHIEVEMENTPOINT_WEEK:
        this._rightView.orderList(TofflistModel.Instance.PersonalAchievementPointWeek.list);
        break;
      case TofflistEvent.TOFFLIST_INDIVIDUAL_ACHIEVEMENTPOINT_ACCUMULATE:
        this._rightView.orderList(TofflistModel.Instance.PersonalAchievementPoint.list);
        break;
      case TofflistEvent.TOFFLIST_CONSORTIA_CHARMVALUE_DAY:
        this._rightView.orderList(TofflistModel.Instance.ConsortiaCharmvalueDay.list);
        break;
      case TofflistEvent.TOFFLIST_CONSORTIA_CHARMVALUE_WEEK:
        this._rightView.orderList(TofflistModel.Instance.ConsortiaCharmvalueWeek.list);
        break;
      case TofflistEvent.TOFFLIST_CONSORTIA_CHARMVALUE_ACCUMULATE:
        this._rightView.orderList(TofflistModel.Instance.ConsortiaCharmvalue.list);
    }
  }

  clearDisplayContent(): void {
    this._rightView.orderList(new Array());
    this._leftView.updateTime(null);
  }

  init(): void {
    this._toffilistBG = ComponentFactory.Instance.creatComponentByStylename("toffilist.toffilistBG");
    this.addChild(this._toffilistBG);
    this._lightsMc = ComponentFactory.Instance.creat("asset.LightsMcAsset");
    this._lightsMc.x = 6;
    this._lightsMc.y = 14;
    this.addChild(this._lightsMc);
    this._toffilistBg2 = ComponentFactory.Instance.creat("toffilist.ToffilistBg2");
    this.addChild(this._toffilistBg2);
    this._bgImg4 = ComponentFactory.Instance.creatComponentByStylename("toffilist.bgImg4");
    this.addChild(this._bgImg4);
    this._toffilistImg = ComponentFactory.Instance.creatComponentByStylename("toffilist.ToffilistImg");
    this.addChild(this._toffilistImg);
    this._leftView = new TofflistLeftView();
    this.addChild(this._leftView);
    this._rightView = new TofflistRightView(this._contro);
    this._rightView.x = 508;
    this.addChild(this._rightView);
    MainToolBar.Instance.show();
  }

}
$class(TofflistView, "tofflist.view.TofflistView", {
  implements: [Disposeable],
  fields(this: TofflistView) {
    this._bgImg4 ??= null;
    this._contro ??= null;
    this._leftView ??= null;
    this._lightsMc ??= null;
    this._rightView ??= null;
    this._toffilistBG ??= null;
    this._toffilistBg2 ??= null;
    this._toffilistImg ??= null;
  },
  describe: "a:rightView:tofflist.view::TofflistRightView:readonly",
});
