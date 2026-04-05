/// <reference types="ts-toolbelt" />
import type { ActionShape, Game, Ctx, PlayerID, State } from '../types';
export type BotAction = ActionShape.GameEvent | ActionShape.MakeMove;
/**
 * Base class that bots can extend.
 */
export declare abstract class Bot {
    private enumerateFn;
    private seed?;
    protected iterationCounter: number;
    private _opts;
    private prngstate?;
    constructor({ enumerate, seed, }: {
        enumerate: Game['ai']['enumerate'];
        seed?: string | number;
    });
    abstract play(state: State, playerID: PlayerID): Promise<{
        action: BotAction;
        metadata?: any;
    }>;
    addOpt({ key, range, initial, }: {
        key: string;
        range?: {
            min: number;
            max: number;
        };
        initial: any;
    }): void;
    getOpt(key: string): any;
    setOpt(key: string, value: any): void;
    opts(): Record<string, {
        range?: {
            min: number;
            max: number;
        };
        value: any;
    }>;
    enumerate(G: any, ctx: Ctx, playerID: PlayerID): ({
        type: "GAME_EVENT";
        payload: import("Object/Omit")._Omit<{
            type: string;
            args: any;
            playerID: string;
            credentials: string;
        }, "credentials">;
    } | {
        type: "MAKE_MOVE";
        payload: import("Object/Omit")._Omit<{
            type: string;
            args: any;
            playerID: string;
            credentials: string;
        }, "credentials">;
    })[];
    random<T extends any = any>(arg: T[]): T;
    random(arg?: number): number;
}
