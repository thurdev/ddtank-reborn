// Gerado de `character/action/ActionSet.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, XML } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import type { BaseAction } from "./BaseAction";

export class ActionSet extends EventDispatcher {
  declare _actions: any[];
  declare _currentAction: BaseAction;

  constructor(actionDefine: XML = null) {
    super();
    $init(this);
    this._actions = [];
    if (actionDefine) {
      this.parseFromXml(actionDefine);
    }
  }

  addAction(action: BaseAction): void {
    if (action) {
      this._actions.push(action);
    }
  }

  getAction(name: string): BaseAction {
    var action: BaseAction = null;
    for (action of $each(this._actions)) {
      if (action.name == name) {
        return action;
      }
    }
    return null;
  }

  get next(): BaseAction {
    var action: BaseAction = null;
    for (action of $each(this._actions)) {
      if (action.name == this._currentAction.name) {
        return action;
      }
    }
    return this._currentAction;
  }

  get currentAction(): BaseAction {
    if (this._currentAction) {
      return this._currentAction;
    }
    if (this._actions.length > 0) {
      this._currentAction = this._actions[0];
    }
    return this._currentAction;
  }

  get stringActions(): any[] {
    var action: BaseAction = null;
    var result: any[] = [];
    for (action of $each(this._actions)) {
      result.push(action.name);
    }
    return result;
  }

  get actions(): any[] {
    return this._actions;
  }

  removeAction(action: string): void {
    var act: BaseAction = null;
    for (act of $each(this._actions)) {
      if (act.name == action) {
        this._actions.splice(this._actions.indexOf(act), 1);
        act.dispose();
      }
    }
  }

  parseFromXml(xml: XML): void {
  }

  toXml(): XML {
    var action: BaseAction = null;
    var result: XML = new XML("<actionSet></actionSet>");
    for (var i: number = 0; i < this._actions.length; i++) {
      action = this._actions[i];
      result.appendChild(action.toXml());
    }
    return result;
  }

  dispose(): void {
    var action: BaseAction = null;
    for (action of $each(this._actions)) {
      action.dispose();
    }
  }

}
$class(ActionSet, "character.action.ActionSet", {
  fields(this: ActionSet) {
    this._actions ??= null;
    this._currentAction ??= null;
  },
  describe: "a:next:character.action::BaseAction:readonly;a:currentAction:character.action::BaseAction:readonly;a:stringActions:Array:readonly;a:actions:Array:readonly",
});
