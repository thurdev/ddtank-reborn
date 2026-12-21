// Gerado de `com/pickgliss/action/OrderQueueAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m, $pre } from "@ddt/flash/as3";
import { BaseAction } from "./BaseAction";
import { IAction } from "./IAction";

export class OrderQueueAction extends BaseAction {
  declare _actList: any[];
  declare _count: number;

  constructor(param1: any[], param2: number = 0) {
    param2 >>>= 0;
    var $pre__actList: any[] = null;
    $pre__actList = param1;
    super(...$pre(new.target, { "_actList": $pre__actList }, [param2]) as [any]);
  }

  act(): void {
    this.cancel();
    this.startAct();
    super.act();
  }

  startAct(): void {
    this._count = 0;
    if (this._actList.length > 0) {
      this.actOne();
    }
  }

  actOne(): void {
    var _loc1_: IAction = $as(this._actList[this._count], IAction);
    _loc1_.setCompleteFun($m(this, "actOneComplete"));
    _loc1_.act();
  }

  actOneComplete(param1: IAction): void {
    this.actNext();
  }

  actNext(): void {
    ++this._count;
    if (this._count < this._actList.length) {
      this.actOne();
    }
    else {
      this.execComplete();
    }
  }

  cancel(): void {
    var _loc1_: IAction = null;
    if (this._acting) {
      _loc1_ = $as(this._actList[this._count], IAction);
      if (_loc1_) {
        _loc1_.setCompleteFun(null);
        _loc1_.cancel();
      }
    }
    super.cancel();
  }

  getActions(): any[] {
    return this._actList;
  }

}
$class(OrderQueueAction, "com.pickgliss.action.OrderQueueAction", {
  fields(this: OrderQueueAction) {
    this._actList ??= null;
    this._count ??= 0;
  },
});
